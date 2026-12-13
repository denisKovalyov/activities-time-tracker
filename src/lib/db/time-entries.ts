import 'server-only';
import { sql, type VercelPoolClient } from '@vercel/postgres';

import { withSnapshot, withUserLock } from '@/lib/db/transaction';
import type {
  DayTotal,
  RunningTimer,
  StoppedTimer,
  TimeTotals,
} from '@/lib/types';

// Calendar days (inclusive) in the user's time zone. A running timer is
// counted up to `now`.
export type DayRange = {
  from: string;
  to: string;
  timeZone: string;
  now: Date;
};

type RunningTimerRow = { activity_id: string; started_at: Date };

const toRunningTimer = (row?: RunningTimerRow): RunningTimer | null =>
  row ? { activityId: row.activity_id, startedAt: row.started_at } : null;

// `requestedAt` (when the user clicked), kept within limits, so entries can't
// overlap even if a clock is wrong
const getSwitchTime = async (
  client: VercelPoolClient,
  userId: string,
  requestedAt: Date,
): Promise<Date> => {
  const result = await client.query<{ at: Date }>(
    `WITH now AS (SELECT clock_timestamp() AS t)
    SELECT GREATEST(
      -- Not in the future
      LEAST($2::timestamptz, now.t),
      -- At most 10 seconds back
      now.t - interval '10 seconds',
      -- Not before the user's latest entry (of any activity) ends: its
      -- ended_at, or started_at while it's still running. Zero-length
      -- entries can share started_at, so the later end wins the tie.
      (SELECT COALESCE(ended_at, started_at) FROM time_entry
        WHERE user_id=$1
        ORDER BY started_at DESC, COALESCE(ended_at, started_at) DESC
        LIMIT 1)
    ) AS at
    FROM now`,
    [userId, requestedAt],
  );
  return result.rows[0].at;
};

// Ends the running entry, if there is one. Returns the stop time, so the next
// entry can start at it, and the stopped timer (null if nothing was running).
const stopRunningEntry = async (
  client: VercelPoolClient,
  userId: string,
  requestedAt: Date,
) => {
  const stoppedAt = await getSwitchTime(client, userId, requestedAt);
  const result = await client.query<RunningTimerRow>(
    `UPDATE time_entry SET ended_at=$2
    WHERE user_id=$1 AND ended_at IS NULL
    RETURNING activity_id, started_at`,
    [userId, stoppedAt],
  );
  return { stoppedAt, stopped: toRunningTimer(result.rows[0]) };
};

const queryRunningTimer = async (client: VercelPoolClient, userId: string) => {
  const result = await client.query<RunningTimerRow>(
    `SELECT activity_id, started_at FROM time_entry
    WHERE user_id=$1 AND ended_at IS NULL`,
    [userId],
  );
  return toRunningTimer(result.rows[0]);
};

const queryLastStopped = async (
  client: VercelPoolClient,
  userId: string,
): Promise<StoppedTimer | null> => {
  const result = await client.query<{ activity_id: string; ended_at: Date }>(
    // Entries don't overlap, so the latest started one also ended last; this
    // order uses the (user_id, started_at) index. Zero-length entries can
    // share started_at, so the later end wins the tie.
    `SELECT activity_id, ended_at FROM time_entry
    WHERE user_id=$1 AND ended_at IS NOT NULL
    ORDER BY started_at DESC, ended_at DESC
    LIMIT 1`,
    [userId],
  );
  const row = result.rows[0];
  return row ? { activityId: row.activity_id, stoppedAt: row.ended_at } : null;
};

// Starting the activity that is already running changes nothing
export async function dbStartTimer(
  userId: string,
  activityId: string,
  requestedAt: Date,
): Promise<RunningTimer> {
  try {
    return await withUserLock(userId, async (client) => {
      const running = await queryRunningTimer(client, userId);
      if (running?.activityId === activityId) return running;

      const { stoppedAt } = await stopRunningEntry(client, userId, requestedAt);
      // The foreign key rejects an activity of another user
      const started = await client.query<RunningTimerRow>(
        `INSERT INTO time_entry(user_id, activity_id, started_at)
        VALUES ($1, $2, $3)
        RETURNING activity_id, started_at`,
        [userId, activityId, stoppedAt],
      );
      return toRunningTimer(started.rows[0])!;
    });
  } catch (error) {
    console.error('DB: Failed to start timer:', error);
    throw new Error('Failed to start timer.');
  }
}

// Returns the stopped timer, or null if nothing was running
export async function dbStopTimer(
  userId: string,
  requestedAt: Date,
): Promise<RunningTimer | null> {
  try {
    return await withUserLock(
      userId,
      async (client) =>
        (await stopRunningEntry(client, userId, requestedAt)).stopped,
    );
  } catch (error) {
    console.error('DB: Failed to stop timer:', error);
    throw new Error('Failed to stop timer.');
  }
}

// Seconds of entry `e` within [range_start, range_end):
// min(end, range_end) - max(start, range_start), but not below 0.
// A running entry ends now ($5). E.g. 23:00-01:00 gives 3600 for the second day.
const SECONDS_IN_RANGE_SQL = `GREATEST(0, EXTRACT(EPOCH FROM
  LEAST(COALESCE(e.ended_at, $5), range_end) - GREATEST(e.started_at, range_start)
))`;

// $1 user id, $2 first day, $3 last day, $4 time zone, $5 now
const rangeParams = (userId: string, range: DayRange) => [
  userId,
  range.from,
  range.to,
  range.timeZone,
  range.now,
];

// Activities without time in the range are left out
const queryTotalsByActivity = async (
  client: VercelPoolClient,
  userId: string,
  range: DayRange,
): Promise<TimeTotals> => {
  const result = await client.query<{ activity_id: string; seconds: number }>(
    `-- The range as exact moments: from midnight of the first day to midnight
      -- after the last day, in the user's time zone
      WITH bounds AS (
        SELECT
          ($2::date::timestamp AT TIME ZONE $4) AS range_start,
          (($3::date + 1)::timestamp AT TIME ZONE $4) AS range_end
      )
      SELECT e.activity_id, SUM(${SECONDS_IN_RANGE_SQL})::float8 AS seconds
      FROM time_entry e, bounds
      -- Entries that overlap the range: started before its end and ended (or
      -- are still running) after its start
      WHERE e.user_id=$1
        AND e.started_at < range_end
        AND COALESCE(e.ended_at, $5) > range_start
      GROUP BY e.activity_id`,
    rangeParams(userId, range),
  );

  return Object.fromEntries(
    result.rows.map(({ activity_id, seconds }) => [activity_id, seconds]),
  );
};

// Every day of the range, including days without time
const queryTotalsByDay = async (
  client: VercelPoolClient,
  userId: string,
  range: DayRange,
): Promise<DayTotal[]> => {
  const result = await client.query<DayTotal>(
    `-- A row per day of the range, with its midnights as exact moments in the
    -- user's time zone
    WITH days AS (
      SELECT
        day::date AS day,
        (day AT TIME ZONE $4) AS range_start,
        ((day + interval '1 day') AT TIME ZONE $4) AS range_end
      FROM generate_series(
        $2::date::timestamp, $3::date::timestamp, interval '1 day'
      ) AS day
    )
    SELECT
      to_char(days.day, 'YYYY-MM-DD') AS day,
      -- Without FILTER, the empty row of LEFT JOIN would count the whole
      -- day: GREATEST/LEAST ignore NULLs
      COALESCE(
        SUM(${SECONDS_IN_RANGE_SQL}) FILTER (WHERE e.id IS NOT NULL),
        0
      )::float8 AS seconds
    FROM days
    -- Each day joins the entries that overlap it. LEFT JOIN keeps days without
    -- entries, they get 0.
    LEFT JOIN time_entry e
      ON e.user_id=$1
      AND e.started_at < range_end
      AND COALESCE(e.ended_at, $5) > range_start
    GROUP BY days.day
    ORDER BY days.day`,
    rangeParams(userId, range),
  );
  return result.rows;
};

// The running timer and totals are read from one snapshot of the database, so
// the live time added on top of the totals can't count a switch twice
async function readFromSnapshot<T>(
  read: (client: VercelPoolClient) => Promise<T>,
): Promise<T> {
  try {
    return await withSnapshot(read);
  } catch (error) {
    console.error('DB: Failed to read time snapshot:', error);
    throw new Error('Failed to read time snapshot.');
  }
}

export const dbReadTimerAndTotals = (
  userId: string,
  range: DayRange,
): Promise<{
  timer: RunningTimer | null;
  lastStopped: StoppedTimer | null;
  totals: TimeTotals;
}> =>
  readFromSnapshot(async (client) => ({
    timer: await queryRunningTimer(client, userId),
    lastStopped: await queryLastStopped(client, userId),
    totals: await queryTotalsByActivity(client, userId, range),
  }));

export type StatisticsRanges = {
  days: DayRange;
  today: DayRange;
  week: DayRange;
  month: DayRange;
};

export type Statistics = {
  timer: RunningTimer | null;
  days: DayTotal[];
  todayTotals: TimeTotals;
  weekTotals: TimeTotals;
  monthTotals: TimeTotals;
};

export const dbReadTimerAndStatistics = (
  userId: string,
  ranges: StatisticsRanges,
): Promise<Statistics> =>
  readFromSnapshot(async (client) => ({
    timer: await queryRunningTimer(client, userId),
    days: await queryTotalsByDay(client, userId, ranges.days),
    todayTotals: await queryTotalsByActivity(client, userId, ranges.today),
    weekTotals: await queryTotalsByActivity(client, userId, ranges.week),
    monthTotals: await queryTotalsByActivity(client, userId, ranges.month),
  }));

// Whether the statistics page has time to show: the days of its ranges, the
// last 7 days and the month, up to now
export async function dbHasStatistics(
  userId: string,
  { today, timeZone, now }: { today: string; timeZone: string; now: Date },
): Promise<boolean> {
  try {
    const result = await sql.query<{ has_time: boolean }>(
      `WITH bounds AS (
        -- Today and the 6 days before it, or the month if it started earlier
        SELECT (
          LEAST(date_trunc('month', $2::date)::date, $2::date - 6)::timestamp
          AT TIME ZONE $3
        ) AS range_start
      )
      SELECT EXISTS (
        SELECT 1 FROM time_entry e, bounds
        WHERE e.user_id=$1
          AND COALESCE(e.ended_at, $4) > range_start
          AND COALESCE(e.ended_at, $4) > e.started_at
      ) AS has_time`,
      [userId, today, timeZone, now],
    );
    return result.rows[0].has_time;
  } catch (error) {
    console.error('DB: Failed to check statistics:', error);
    throw new Error('Failed to check statistics.');
  }
}
