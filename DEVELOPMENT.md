# Development

## Prerequisites

- Node.js 22
- A PostgreSQL database (for example [Neon](https://neon.tech) or Vercel
  Postgres)
- Docker, only for the integration tests

## Setup

```sh
npm install
cp .env.example .env   # then fill in the values
npm run db:setup       # create the tables
npm run dev            # http://localhost:4000
```

The essential variables are `POSTGRES_URL` and `AUTH_SECRET`
(`openssl rand -base64 32`). Google sign-in needs `GOOGLE_CLIENT_ID` and
`GOOGLE_CLIENT_SECRET`. Outside production, emails are not sent but printed to
the server console, so you can follow the verification and reset links locally.

## Scripts

```sh
npm run dev               # dev server on http://localhost:4000
npm run build             # production build
npm run lint              # ESLint
npm run prettier:check    # formatting check (npm run prettier writes)
npm run typecheck         # TypeScript
npm run db:setup          # create the tables
npm run db:restart        # drop and recreate everything
```

### Landing screenshots

The screenshots on the landing (`public/landing/screens`) come from a demo
account. Set `DEMO_EMAIL` and `DEMO_PASSWORD` in `.env`, then:

```sh
npm run db:seed-demo -- --running      # (re)create the demo account and its history
npm run landing:screenshots -- <url>   # sign in as it and save the screenshots
```

`db:seed-demo` deletes the demo user and creates it again with six weeks of
entries; today is laid out back from the current time, so the screenshots
look full at any hour. `--running` also leaves a timer running. The
screenshots script needs Google Chrome (`CHROME` overrides its path) and
takes them from `<url>`, `http://localhost:4000` by default; use the
production URL to avoid the dev-mode indicator.

## Tests

```sh
npm test                         # unit tests, no database needed
npm run test:integration:docker  # integration tests in Docker
```

Unit tests cover the timer state, reordering, statistics, date handling and
hooks. A pre-commit hook runs lint, formatting, type and unit test checks, and
CI runs the same checks plus the integration tests.

### Integration tests

They test the data layer (`src/lib/db`) against a real Postgres. The tests
drop and recreate all tables, so they refuse to run against anything but a
database on `localhost`.

`npm run test:integration:docker` needs a running Docker. It starts Postgres 16
in a container on port 54329, runs the tests and removes the container, also
when the tests fail.

To run the tests several times against the same container:

```sh
npm run db:test:start      # start Postgres
npm run test:integration   # run as often as needed
npm run db:test:stop       # stop and remove the container
```

To use another local database, set `TEST_DATABASE_URL` (by default
`postgres://postgres@localhost:54329/postgres`).

In CI the tests run against a Postgres service container.

## Code style

### Tailwind classes

Prettier (`prettier-plugin-tailwindcss`) sorts classes in `className`, `cn()`
and `cva()` in Tailwind's own order
([how classes are sorted](https://tailwindcss.com/blog/automatic-class-sorting-with-prettier#how-classes-are-sorted)).
Write other class strings (a short constant, a value in an object) in the
same order:

1. Own classes, not from Tailwind: `group`, `toast-tile`
2. Layout: position, margin, display, size, flex and grid
   (`absolute z-10 mt-2 flex h-10 w-full flex-1 items-center gap-2`)
3. Overflow and wrapping: `overflow-hidden truncate`
4. Box: border, background, padding (`rounded-xl border bg-card p-4`)
5. Text: alignment, size, weight, line height, then colour
   (`text-sm font-bold leading-tight text-muted-foreground`)
6. Effects and animation: `opacity-*`, `shadow-*`, `transition-*`,
   `animate-in`
7. States (`hover:`, `focus-visible:`, `data-[…]:`), then breakpoints from
   the smallest (`xs:` … `xl:`)

When unsure, put the string in a `className` and run `npm run prettier`.

A class list that doesn't fit on one line goes into an UPPER_CASE
`*_CLASSES` constant at the top of the file, built with `cn()` from short
strings: base classes, then states, then breakpoints, each group on its own
line. Short lists stay plain strings, without `cn()`. In `cva()` a long list
is an array of strings instead of `cn()`. Prettier sorts each string on its
own and never moves a class to another line, so put a new class into its
group's line by hand.

```ts
const CARD_CLASSES = cn(
  'flex flex-col gap-3.5 rounded-card border bg-card p-4',
  'hover:border-foreground/40',
  'sm:gap-5 sm:p-6',
);
```
