// Recreates the demo account used for the landing screenshots: activities,
// the last seven days of time and a running timer.
const bcrypt = require('bcrypt');
const { db } = require('@vercel/postgres');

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

// Days from today back: [activity, started minutes ago, minutes]. Past days
// repeat the offsets a whole number of days earlier, so nothing overlaps at
// any hour; the app splits them into calendar days itself
const DAYS = [
  [
    ['workout', 520, 55],
    ['work', 450, 150],
    ['work', 285, 110],
    ['english', 165, 45],
    ['project', 110, 70],
    ['guitar', 37, 20],
  ],
  [
    ['work', 810, 150],
    ['work', 570, 180],
    ['english', 300, 45],
    ['project', 180, 80],
    ['reading', 45, 40],
  ],
  [
    ['workout', 950, 60],
    ['work', 810, 160],
    ['work', 570, 170],
    ['guitar', 120, 30],
    ['reading', 50, 45],
  ],
  [
    ['work', 800, 140],
    ['work', 570, 150],
    ['english', 300, 45],
    ['reading', 40, 35],
  ],
  [
    ['workout', 950, 55],
    ['work', 810, 170],
    ['work', 560, 190],
    ['reading', 60, 50],
  ],
  [
    ['project', 720, 180],
    ['reading', 90, 60],
  ],
  [
    ['cycling', 810, 120],
    ['guitar', 150, 30],
    ['reading', 60, 40],
  ],
  [
    ['workout', 950, 60],
    ['work', 810, 150],
    ['work', 570, 160],
    ['project', 180, 70],
    ['reading', 45, 40],
  ],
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

    for (const [daysAgo, entries] of DAYS.entries()) {
      for (const [key, minutesAgo, minutes] of entries) {
        const startedAgo = daysAgo * 24 * 60 + minutesAgo;
        await client.sql`
          INSERT INTO time_entry (user_id, activity_id, started_at, ended_at)
          VALUES (${userId}, ${ids[key]},
            now() - ${startedAgo} * interval '1 minute',
            now() - ${startedAgo - minutes} * interval '1 minute')`;
      }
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
