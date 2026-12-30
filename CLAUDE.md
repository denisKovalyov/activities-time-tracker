# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Workflow

- Features, refactoring, fixes and any other non-trivial changes are done in a separate branch (`feat/…`, `refactor/…`, `fix/…`, `chore/…`), never committed directly to `main`.
- Always start a new branch from an up-to-date `main`: `git checkout main && git pull`, then `git checkout -b <branch>`.
- Never bypass the pre-commit hook (`--no-verify`) and don't auto-fix files in it; fix reported issues manually and commit again.
- PR descriptions are short bullet points of what changed.
- After opening a PR, request a CodeRabbit review with a PR comment `@coderabbitai review` (automatic reviews are off), unless told otherwise.

## Commands

```sh
npm run dev                      # dev server on http://localhost:4000
npm run lint                     # eslint
npm run prettier:check           # formatting check (npm run prettier writes)
npm run typecheck                # next typegen + tsc --noEmit
npm test                         # unit tests (vitest), no database
npm run test:integration:docker  # src/lib/db against Postgres 16 in Docker
```

- Single test: `npx vitest run path/to/file.test.ts` (add `-t "name"` for one case). For an integration test, start the DB with `npm run db:test:start` and run `npx vitest run -c vitest.integration.config.mts path/to/file.integration.test.ts`; stop it with `npm run db:test:stop`.
- Integration tests (`*.integration.test.ts`) drop and recreate all tables and refuse to run against anything but `localhost` (`TEST_DATABASE_URL`, default `postgres://postgres@localhost:54329/postgres`). Unit tests exclude them.
- Unit tests run in Node; tests that need the DOM (hooks, components) set `// @vitest-environment jsdom` at the top of the file.
- The pre-commit hook runs lint-staged (eslint + prettier check), `typecheck` and `npm test`. CI runs the same checks plus the integration tests.
- Landing and README screenshots are taken by `npm run landing:screenshots` (headless Chrome, the demo account from `npm run db:seed-demo`, `DEMO_EMAIL`/`DEMO_PASSWORD` in `.env`, the app running). The README images in `docs/screenshots` are framed and combined by the script, so redo them with it, not by hand.
- DB schema lives in `scripts/db-setup.js` (`npm run db:setup`; `db:restart` drops and recreates everything). There are no real migrations yet: `scripts/db-migrate.js` is an empty stub.

## Architecture

Next.js App Router (Next 16, React 19) app on Vercel Postgres via `@vercel/postgres` with raw SQL, NextAuth v5, Tailwind + shadcn/ui (Radix). Path alias `@/` → `src/`.

### Layers

- `src/app` — routes only. `(auth)` holds the public auth pages, `(content)` the signed-in pages (`dashboard`, `statistics`, `settings`). Pages are server components that read the user id and time zone, query the DB and pass the data to client components in `src/ui`.
- `src/ui` — React components; shadcn primitives live in `ui/common`.
- `src/lib/actions` — server actions (`'use server'`), the only way the client changes data. Actions on a signed-in user's data (activities, timer) take the user id from the session via `getUserId()` (never as an argument), validate input with zod, call the DB layer, call `revalidateUserData()` (revalidates every page under the root layout, since several pages show the same data) and return an `ActionResult`.
- `src/lib/db` — all SQL, `server-only`. Every exported function is prefixed with `db` (`dbStartTimer`, `dbListActivities`, …); import them by that name, no aliases. Writes that must not race for one user use `withUserLock` (transaction with `SELECT … FOR UPDATE` on the user row); reads that must be consistent use `withSnapshot` (repeatable-read transaction).

### Auth

`src/auth.config.ts` holds the edge-safe config used by `src/proxy.ts` (Next 16 replacement for middleware) to protect `PROTECTED_ROUTES` and redirect signed-in users away from sign-in/up (routes in `src/lib/routes.ts`). `src/auth.ts` adds the Credentials (bcrypt, requires a verified email) and Google providers. The session user is a stripped `User` without password/token hashes.

### Time tracking

- `time_entry` has one row per timer run; the running one has `ended_at = NULL`, at most one per user. Starting a timer stops the running one at the same moment, so entries never overlap. That moment is the client's click time (the DB request can come ~0.5 s later), kept by SQL between 10 s ago and now and never before the latest entry.
- Days are `YYYY-MM-DD` strings in the user's time zone (`src/lib/utils/day.ts`). The browser writes its time zone into a cookie (`time-zone-cookie.ts`), the server reads it with `getUserTimeZone()` (falls back to UTC), and SQL turns days into exact boundaries — JS never computes day boundaries. Totals per day/activity are computed in SQL (`src/lib/db/time-entries.ts`), splitting entries across midnight.
- The `(content)` layout reads the running timer and today's totals in one snapshot (`dbReadTimerAndTotals`) along with `now` and wraps every signed-in page in `TimerProvider` (the dashboard and the mini player share it). `src/ui/timer/timer-provider.tsx` keeps that state in `useOptimistic` (reducer in `timer-state.ts`), so a click updates the UI immediately while the action runs; live seconds are the server totals plus the time since `totalsCountedAt`, ticking via `use-now.ts` (every 250 ms). Totals keep fractions of a second all the way to the UI and are rounded down only once, when shown (`calculateTimeValues`); rounding the parts separately makes the timer lag.

### Email

`src/lib/email-api.ts` picks the provider from `EMAIL_PROVIDER`: `console` (default outside production, logs emails so links can be followed locally) or `brevo` (production).

## Conventions

- Keep comments minimal: no comments justifying a change; the rationale goes into the commit message. Comment only what the code can't say: a non-obvious why (library quirks, timing, browser behaviour). No comments that restate a name, prop or type; rename instead.
- Prefer `||` for fallbacks; use `??` only where a falsy value (`0`, `''`, `false`) must be kept.
- UI work follows `DESIGN.md` (colour roles, typography, component and state patterns).
- A `className` that doesn't fit on one line goes into an UPPER_CASE `*_CLASSES` constant at the top of the file, built with `cn()` from short strings (base classes, states, breakpoints, each on its own line); short lists stay plain strings, `cva()` takes arrays. Class order and details: `DEVELOPMENT.md` → Code style.
