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
and `cva()`. Class strings anywhere else (a short constant, a value in an
object) are not sorted, so write them in the same order by hand. It is
Tailwind's own order:

1. Own classes, not from Tailwind: `group`, `dark`, `toast-tile`
2. Position: `sr-only`, `pointer-events-none`, `absolute`, `inset-0`, `z-10`
3. Margin: `m-*`, `mt-*`
4. Display: `flex`, `grid`, `hidden`, `block`
5. Size: `aspect-*`, `h-*`, `min-h-*`, `w-*`, `max-w-*`
6. Flex item, transform, cursor: `flex-1`, `shrink-0`, `translate-*`,
   `animate-pulse`, `cursor-pointer`
7. Flex and grid container: `grid-cols-*`, `flex-col`, `items-*`,
   `justify-*`, `gap-*`
8. Overflow and wrapping: `overflow-hidden`, `truncate`, `whitespace-nowrap`
9. Border and background: `rounded-*`, `border`, `border-*`, `bg-*`,
   `object-*`
10. Padding: `p-*`, `px-*`
11. Text: `text-center`, `text-sm`, `font-bold`, `tabular-nums`, `leading-*`,
    `tracking-*`, then the colour `text-muted-foreground`
12. Effects: `opacity-*`, `shadow-*`, `ring-*`, `transition-*`, `duration-*`
13. Classes from plugins: `animate-in`, `fade-in-0`
14. States: `hover:`, `focus-visible:`, `disabled:`, `group-hover:`,
    `aria-*:`, `data-[…]:`, `motion-reduce:`, `dark:`
15. Breakpoints, from the smallest: `xs:`, `sm:`, `md:`, `lg:`, `xl:`

Within a state or a breakpoint the classes follow the same order. When unsure,
put the string in a `className` and run `npm run prettier`.

A class list that doesn't fit on one line goes into an UPPER_CASE
`*_CLASSES` constant at the top of the file, built with `cn()` from short
strings: base classes, then states, then breakpoints, each group on its own
line. Short lists stay plain strings, without `cn()`. In `cva()` a long list
is an array of strings instead of `cn()`.

```ts
const CARD_CLASSES = cn(
  'flex flex-col gap-3.5 rounded-card border bg-card p-4',
  'hover:border-foreground/40',
  'sm:gap-5 sm:p-6',
);
```
