// Recreates the demo account used for the landing screenshots: activities,
// the last seven days of time and a running timer.
const bcrypt = require('bcrypt');
const { db } = require('@vercel/postgres');

const TIME_ZONE = 'Europe/Kyiv';

// [key, name, icon, color, position]
const ACTIVITIES = [
  ['work', 'Deep work', 'Briefcase', 'EF5B3A', 'a0'],
  ['reading', 'Reading', 'BookOpen', '8FC1D4', 'a1'],
  ['workout', 'Workout', 'Barbell', '7FD1A8', 'a2'],
  ['project', 'Side project', 'Code', 'B7A6E8', 'a3'],
  ['english', 'English', 'GraduationCap', 'F2A3B3', 'a4'],
  ['guitar', 'Guitar', 'Guitar', 'F7E36B', 'a5'],
  ['cycling', 'Cycling', 'Bicycle', '3F8F5A', 'a6'],
];

// Past days, from yesterday back: [activity, start time, minutes]
const DAYS = [
  [
    ['work', '09:30', 150],
    ['work', '13:30', 180],
    ['english', '18:00', 45],
    ['project', '20:00', 80],
    ['reading', '22:15', 40],
  ],
  [
    ['workout', '07:10', 60],
    ['work', '09:30', 160],
    ['work', '13:30', 170],
    ['guitar', '21:00', 30],
    ['reading', '22:10', 45],
  ],
  [
    ['work', '09:40', 140],
    ['work', '13:30', 150],
    ['english', '18:00', 45],
    ['reading', '22:20', 35],
  ],
  [
    ['workout', '07:10', 55],
    ['work', '09:30', 170],
    ['work', '13:40', 190],
    ['reading', '22:00', 50],
  ],
  [
    ['project', '11:00', 180],
    ['reading', '21:30', 60],
  ],
  [
    ['cycling', '09:30', 120],
    ['guitar', '20:30', 30],
    ['reading', '22:00', 40],
  ],
  [
    ['workout', '07:10', 60],
    ['work', '09:30', 150],
    ['work', '13:30', 160],
    ['project', '20:00', 70],
    ['reading', '22:15', 40],
  ],
];

// Today, back from now so it looks full at any hour (run it in the daytime):
// [activity, started minutes ago, minutes]
const TODAY = [
  ['workout', 520, 55],
  ['work', 450, 150],
  ['work', 285, 110],
  ['english', 165, 45],
  ['project', 110, 70],
  ['guitar', 37, 20],
];

async function main() {
  const { DEMO_EMAIL, DEMO_PASSWORD } = process.env;
  if (!DEMO_EMAIL || !DEMO_PASSWORD) {
    throw new Error('Set DEMO_EMAIL and DEMO_PASSWORD in .env');
  }

  const client = await db.connect();
  try {
    await client.sql`BEGIN`;
    await client.sql`DELETE FROM "user" WHERE email = ${DEMO_EMAIL}`;

    const password = await bcrypt.hash(DEMO_PASSWORD, 10);
    const user = await client.sql`
      INSERT INTO "user" (name, email, password, email_verified, created_at, updated_at)
      VALUES ('Alex', ${DEMO_EMAIL}, ${password}, now() - interval '30 days',
        now() - interval '30 days', now())
      RETURNING id`;
    const userId = user.rows[0].id;

    const ids = {};
    for (const [key, name, icon, color, position] of ACTIVITIES) {
      const activity = await client.sql`
        INSERT INTO activity (user_id, name, icon, color, position)
        VALUES (${userId}, ${name}, ${icon}, ${color}, ${position})
        RETURNING id`;
      ids[key] = activity.rows[0].id;
    }

    for (const [index, entries] of DAYS.entries()) {
      const daysAgo = index + 1;
      for (const [key, time, minutes] of entries) {
        await client.sql`
          INSERT INTO time_entry (user_id, activity_id, started_at, ended_at)
          SELECT ${userId}, ${ids[key]}, start, start + ${minutes} * interval '1 minute'
          FROM (
            SELECT ((now() AT TIME ZONE ${TIME_ZONE})::date - ${daysAgo}::int
              + ${time}::time) AT TIME ZONE ${TIME_ZONE} AS start
          ) AS day`;
      }
    }

    for (const [key, minutesAgo, minutes] of TODAY) {
      await client.sql`
        INSERT INTO time_entry (user_id, activity_id, started_at, ended_at)
        VALUES (${userId}, ${ids[key]},
          now() - ${minutesAgo} * interval '1 minute',
          now() - ${minutesAgo - minutes} * interval '1 minute')`;
    }

    await client.sql`
      INSERT INTO time_entry (user_id, activity_id, started_at)
      VALUES (${userId}, ${ids.reading}, now() - interval '14 minutes')`;

    await client.sql`COMMIT`;
    console.log(`Demo account ${DEMO_EMAIL} is ready`);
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
