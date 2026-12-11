// Creates (or recreates) the demo account used for the landing and README
// screenshots: activities and six weeks of time entries in its time zone.
// Usage: npm run db:seed-demo [-- --running]
import bcrypt from 'bcrypt';
import { db } from '@vercel/postgres';
import { generateNKeysBetween } from 'fractional-indexing';

const EMAIL = process.env.DEMO_EMAIL;
const PASSWORD = process.env.DEMO_PASSWORD;
const NAME = 'Alex';
const TIME_ZONE = 'Europe/Kyiv';
const WEEKS = 6;
const RUNNING = process.argv.includes('--running');

const ACTIVITIES = [
  { key: 'work', name: 'Deep work', icon: 'Briefcase', color: 'EF5B3A' },
  { key: 'reading', name: 'Reading', icon: 'BookOpen', color: '8FC1D4' },
  { key: 'workout', name: 'Workout', icon: 'Barbell', color: '7FD1A8' },
  { key: 'project', name: 'Side project', icon: 'Code', color: 'B7A6E8' },
  { key: 'english', name: 'English', icon: 'GraduationCap', color: 'F2A3B3' },
  { key: 'guitar', name: 'Guitar', icon: 'Guitar', color: 'F7E36B' },
  { key: 'cycling', name: 'Cycling', icon: 'Bicycle', color: '3F8F5A' },
];

// Today's entries, from the latest back
const TODAY = [
  ['guitar', 25],
  ['project', 70],
  ['english', 45],
  ['work', 110],
  ['work', 150],
  ['workout', 55],
];

// Deterministic, so every run draws the same history
const random = (() => {
  let seed = 20261211;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();
const jitter = (minutes) => Math.round((random() * 2 - 1) * minutes);
const chance = (probability) => random() < probability;

// Minutes since the start of the day; may pass 24 h to run past midnight
const block = (key, start, length) => ({ key, start, end: start + length });

// A typical day by weekday (0 = Sunday)
const planDay = (weekday) => {
  const blocks = [];
  const isWeekday = weekday >= 1 && weekday <= 5;

  if (isWeekday) {
    blocks.push(block('work', 9 * 60 + 30 + jitter(20), 150 + jitter(30)));
    if (chance(0.9)) {
      blocks.push(block('work', 13 * 60 + 30 + jitter(15), 180 + jitter(45)));
    }
  }
  if ([1, 3, 5].includes(weekday) && chance(0.85)) {
    blocks.push(block('workout', 7 * 60 + 10 + jitter(10), 60 + jitter(10)));
  }
  if ([2, 4].includes(weekday) && chance(0.85)) {
    blocks.push(block('english', 18 * 60 + jitter(10), 45 + jitter(5)));
  }
  if ([2, 4].includes(weekday) && chance(0.7)) {
    blocks.push(block('project', 20 * 60 + jitter(15), 80 + jitter(25)));
  }
  if (weekday === 0) {
    blocks.push(block('project', 11 * 60 + jitter(20), 170 + jitter(40)));
  }
  if (weekday === 6 && chance(0.8)) {
    blocks.push(block('cycling', 9 * 60 + 30 + jitter(20), 110 + jitter(30)));
  }
  if ([1, 3, 6].includes(weekday) && chance(0.7)) {
    blocks.push(block('guitar', 21 * 60 + jitter(10), 30 + jitter(10)));
  }
  if (weekday === 5 && chance(0.6)) {
    // Past midnight, to show totals split between days
    blocks.push(block('reading', 23 * 60 + 35 + jitter(5), 55 + jitter(10)));
  } else if (chance(0.8)) {
    blocks.push(block('reading', 22 * 60 + 15 + jitter(10), 40 + jitter(15)));
  }

  return blocks.sort((a, b) => a.start - b.start);
};

async function main() {
  if (!EMAIL || !PASSWORD) {
    throw new Error('Set DEMO_EMAIL and DEMO_PASSWORD in .env');
  }
  // As required by the sign-in form, which the screenshots script uses
  if (!EMAIL.includes('@') || PASSWORD.length < 8) {
    throw new Error(
      'DEMO_EMAIL must be an email and DEMO_PASSWORD at least 8 characters',
    );
  }

  const client = await db.connect();
  try {
    await client.sql`BEGIN`;
    await client.sql`DELETE FROM "user" WHERE email = ${EMAIL}`;

    const passwordHash = await bcrypt.hash(PASSWORD, 10);
    const createdAt = new Date(Date.now() - (WEEKS * 7 + 3) * 86400000);
    const user = await client.sql`
      INSERT INTO "user" (name, email, password, email_verified, created_at, updated_at)
      VALUES (${NAME}, ${EMAIL}, ${passwordHash}, ${createdAt.toISOString()},
        ${createdAt.toISOString()}, now())
      RETURNING id`;
    const userId = user.rows[0].id;

    const positions = generateNKeysBetween(null, null, ACTIVITIES.length);
    const activityIds = {};
    for (const [index, activity] of ACTIVITIES.entries()) {
      const result = await client.sql`
        INSERT INTO activity (user_id, name, color, icon, position, created_at)
        VALUES (${userId}, ${activity.name}, ${activity.color}, ${activity.icon},
          ${positions[index]}, ${createdAt.toISOString()})
        RETURNING id`;
      activityIds[activity.key] = result.rows[0].id;
    }

    // Days and times are turned into instants by SQL in the demo time zone
    const rows = { activity: [], day: [], start: [], end: [] };
    // Calendar days back from today, at noon UTC so DST can't repeat one
    const today = new Date().toLocaleDateString('en-CA', {
      timeZone: TIME_ZONE,
    });
    const todayNoon = new Date(`${today}T12:00:00Z`).getTime();
    for (let daysAgo = WEEKS * 7; daysAgo >= 1; daysAgo -= 1) {
      const date = new Date(todayNoon - daysAgo * 86400000);
      const day = date.toISOString().slice(0, 10);
      const weekday = date.getUTCDay();

      for (const { key, start, end } of planDay(weekday)) {
        rows.activity.push(activityIds[key]);
        rows.day.push(day);
        rows.start.push(start);
        rows.end.push(end);
      }
    }

    // Yesterday's entries running past midnight may not have ended yet, and
    // the running timer's last 15 minutes are kept free
    const freeFrom = RUNNING ? "now() - interval '15 minutes'" : 'now()';
    await client.query(
      `INSERT INTO time_entry (user_id, activity_id, started_at, ended_at)
       SELECT $1, entry.activity_id, entry.started_at, entry.ended_at
       FROM (
         SELECT activity_id,
           (day::timestamp + make_interval(mins => start_minute)) AT TIME ZONE $6 AS started_at,
           (day::timestamp + make_interval(mins => end_minute)) AT TIME ZONE $6 AS ended_at
         FROM unnest($2::uuid[], $3::date[], $4::int[], $5::int[])
           AS t(activity_id, day, start_minute, end_minute)
       ) AS entry
       WHERE entry.ended_at <= ${freeFrom}`,
      [userId, rows.activity, rows.day, rows.start, rows.end, TIME_ZONE],
    );

    // Today is laid out back from now, so it looks full at any hour; without
    // a running timer, Reading has just been stopped
    let end = Date.now() - (RUNNING ? 16 : 1) * 60000;
    const todayEntries = RUNNING ? TODAY : [['reading', 14], ...TODAY];
    for (const [key, minutes] of todayEntries) {
      const start = end - minutes * 60000;
      await client.sql`
        INSERT INTO time_entry (user_id, activity_id, started_at, ended_at)
        SELECT ${userId}, ${activityIds[key]}, ${new Date(start).toISOString()},
          ${new Date(end).toISOString()}
        WHERE NOT EXISTS (
          SELECT 1 FROM time_entry
          WHERE user_id = ${userId}
            AND started_at < ${new Date(end).toISOString()}
            AND ended_at > ${new Date(start).toISOString()}
        )`;
      end = start - 12 * 60000;
    }

    if (RUNNING) {
      await client.sql`
        INSERT INTO time_entry (user_id, activity_id, started_at)
        VALUES (${userId}, ${activityIds.reading}, now() - interval '14 minutes')`;
    }

    await client.sql`COMMIT`;

    const count = await client.sql`
      SELECT count(*)::int AS entries FROM time_entry WHERE user_id = ${userId}`;
    console.log(
      `Demo account ${EMAIL}: ${ACTIVITIES.length} activities, ${count.rows[0].entries} time entries`,
    );
  } catch (error) {
    await client.sql`ROLLBACK`;
    throw error;
  } finally {
    client.release();
  }
}

main()
  .then(() => db.end())
  .catch((error) => {
    console.error('Error on seeding the demo account:', error);
    process.exit(1);
  });
