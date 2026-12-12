<div align="center">
  <img src="public/logo.svg" alt="Activities Time Tracker logo" width="120" />

  <h1>Activities Time Tracker</h1>

  <p>Track how much time you spend on your activities, with one click.</p>

  <p><a href="https://activities-time-tracker.pp.ua"><strong>Live demo →</strong></a></p>
</div>

## About

Create activities with a name, color and icon, start a timer on one of them, and
switch between them as your day goes. The app keeps the totals for today and
shows charts for the day, the last 7 days, the week and the month.

- **One-click timer.** Starting an activity stops the running one at the same
  moment, so time is never counted twice. The UI updates instantly while the
  server saves the change.
- **Statistics.** Charts per day, last 7 days, week and month, including the
  timer that is still running.
- **Activities.** Name, color and icon, drag-and-drop reordering.
- **Accounts.** Sign up with email and password (with email verification) or
  with Google, reset a forgotten password, change your name and password,
  delete the account with all its data.
- **Time zones.** Days follow the user's time zone, so "today" always means the
  user's today.
- **Responsive.** Works on desktop and mobile, with light and dark themes;
  pick one in the settings or follow the system.

## Screenshots

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/landing/screens/dashboard-desktop-dark.png" />
    <img src="public/landing/screens/dashboard-desktop-light.png" alt="Dashboard with a running timer" width="100%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/today-dark.png" />
    <img src="docs/screenshots/today-light.png" alt="Statistics: today by activity" width="49%" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/landing/screens/last-7-days-dark.png" />
    <img src="public/landing/screens/last-7-days-light.png" alt="Statistics: the last 7 days" width="49%" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/dashboard-phone-dark.png" />
    <img src="docs/screenshots/dashboard-phone-light.png" alt="Dashboard on a phone" width="300" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/landing/screens/statistics-phone-dark.png" />
    <img src="public/landing/screens/statistics-phone-light.png" alt="Statistics on a phone" width="300" />
  </picture>
</p>

## Tech stack

| Area      | Tools                                                                                       |
| --------- | ------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, server actions), React 19, TypeScript         |
| UI        | Tailwind CSS, [shadcn/ui](https://ui.shadcn.com) on Radix UI, Framer Motion, Phosphor Icons |
| Forms     | React Hook Form, Zod (the same schemas validate on the client and the server)               |
| Data      | PostgreSQL via `@vercel/postgres`, raw SQL, no ORM                                          |
| Auth      | Auth.js (NextAuth v5): email and password with bcrypt, Google OAuth                         |
| Email     | React Email templates, sent with Brevo                                                      |
| Testing   | Vitest, Testing Library, integration tests against a real Postgres                          |
| Tooling   | ESLint, Prettier, Husky with lint-staged, GitHub Actions CI, Vercel                         |

## Architecture

```mermaid
flowchart LR
    Browser["Browser<br/>client components,<br/>optimistic UI"]
    Proxy["proxy.ts<br/>route protection"]
    Pages["Server components<br/>(app/)"]
    Actions["Server actions<br/>(lib/actions)<br/>session user, Zod"]
    DB["DB layer<br/>(lib/db)<br/>raw SQL, transactions"]
    PG[("PostgreSQL")]
    Email["Brevo<br/>email"]

    Browser --> Proxy --> Pages
    Browser -- "mutations" --> Actions
    Pages -- "reads" --> DB
    Actions --> DB --> PG
    Actions --> Email
```

- **Pages** are server components. They read the user and their time zone,
  query the database and pass the data to client components.
- **Server actions** are the only way the client changes data. They take the
  user from the session (never from arguments), validate input with Zod, call
  the DB layer and revalidate the pages that show the data.
- **The DB layer** holds all SQL. Writes that must not race for one user run in
  a transaction that locks the user row; reads that must agree with each other
  run in one repeatable-read snapshot.

### A few details worth a look

- **Accurate timer.** The stop time is the moment of the click, not the moment
  the request reaches the database. Totals keep fractions of a second all the
  way to the UI and are rounded once, when shown, so the timer never lags.
- **Time zones in SQL.** Days are `YYYY-MM-DD` strings in the user's time zone,
  and SQL turns them into exact boundaries, splitting entries that run past
  midnight between the two days.
- **Optimistic UI.** Starting, stopping and reordering update the screen
  immediately with `useOptimistic` and roll back if the server fails.
- **Safe auth tokens.** Email verification and password reset tokens are stored
  hashed, expire, and work only once.

## Development

Setup, scripts and tests are described in [DEVELOPMENT.md](DEVELOPMENT.md).
