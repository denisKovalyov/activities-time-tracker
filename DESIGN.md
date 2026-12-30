# DESIGN.md

The rules behind the UI. Values (colours, sizes) live in code; this file says
where and how to use them. Visual reference: the design canvas
https://claude.ai/artifact/PUNLwEszPfyxjciAjnih7f (boards per page and
dialog; the dark theme is the main one).

## Process

- Anything not on the canvas: show a few variants as a sketch first,
  implement only the picked one.
- Check both themes and mobile (below `sm`, below `xs`) before a PR.

## Colour

- Tokens are HSL variables in `src/globals.css` (light in `:root`, dark in
  `.dark`), mapped to Tailwind colours in `tailwind.config.ts`. Use the
  tokens, never raw colours; add a token if a new role is needed.
- Dark ("night") is the default theme.
- Amber (`accent`) is the brand colour: primary buttons and **the running
  activity** (border + `shadow-running` glow). Amber borders mark only the
  running card and the card being dragged.
- `primary` is the text/link/ring colour: dark amber in the light theme
  (amber on white is unreadable), amber in the dark one.
- Surfaces: `background` (page) → `card` → `raised` (inputs, insets);
  `active` for hover/pressed; `popover` for menus, tooltips and toasts.
- Base rule `* { border-color: border }`, so a plain `border` needs no colour.
- Charts take colours from tokens (`chart-bar`) and activity colours; the
  current day in the 7-day chart is amber.

### Activity colours

An activity has one colour (10 presets + custom). The tile and icon are
computed on the server by `getActivityColorVars`
(`src/lib/utils/activity-color.ts`) as CSS variables for both themes:

- tile = the colour at 18% (dark) / 40% (light) with a faint inner ring;
- icon = the colour if its contrast with the card is ≥ 3:1, otherwise the
  text colour (dark) or the colour mixed toward the ink until 3:1 (light).

Always render it through `ActivityTile`.

## Typography

- One font: Overpass variable (`src/assets/fonts`, Latin + Cyrillic),
  loaded in `src/app/fonts.ts`. Its metric overrides centre capitals in the
  line box; keep them if the font file changes.
- Headings `h1`–`h3`: weight 800, letter-spacing -0.02em (`globals.css`).
- Big numbers (timers, totals): `font-light tabular-nums`, so digits don't
  jump while ticking.
- Inputs are at least 16 px (`text-base`): smaller text makes iOS Safari zoom
  in on focus.

## Shape and spacing

- Radius: cards `rounded-card` (18 px), inputs and tiles `rounded-xl`,
  buttons `rounded-full`, icon buttons 10 px.
- Borders 1 px, `border-1.5` for inputs and outline buttons.
- Breakpoints: Tailwind's plus `xs` = 480 px. Content max width
  `max-w-content` = 1240 px.

## Icons

- Phosphor, **Regular** weight, for both UI and activity icons.
- Activity tiles: 52 px / icon 30 on cards, 48 / 28 in mobile rows.

## Layout

- Desktop: 248 px sidebar (logo, labelled nav, mini player above the user
  block on pages other than the dashboard).
- Mobile: compact header, bottom nav, mini tracker above the bottom nav.
- Dashboard: card grid (`minmax(240px)`) on desktop, one-column rows on
  mobile.

## Components

- **Buttons** (`ui/common/button.tsx`): `default` (amber) for the main
  action, one per view; `outline`/`ghost` for the rest; `destructive` only
  in confirm dialogs and danger zones. `loading` shows a spinner in place of
  the label and keeps the width.
- **Toasts**: popover surface, tinted 34 px status tile (CheckCircle /
  WarningCircle), muted close button. Bottom-right on desktop, top on mobile
  (the bottom has the nav and the mini player).
- **Confirm dialogs** (`ConfirmDialog`): the title is a question, the body
  says what is lost and "This can't be undone.", buttons Cancel + a named
  destructive action ("Delete activity", not "OK").
- **Tooltips and menus**: `bg-popover`, border, `rounded-xl`, `shadow-lg`,
  `text-sm`.
- **Hover-only controls** use `.reveal-on-hover` inside a `.group`: hidden
  until hover or focus on devices that can hover, always visible on touch.

## Forms

- Field errors: the label stays as is; the field gets a red border and a
  faint red fill (`bg-invalid`); the message has an icon before it and opens
  and closes with a 200 ms height + fade (`ease-in-out`). A focused invalid
  field keeps the normal border with the amber ring and the fill.
- A group with an error (like the icon grid) gets no frame: a red fill
  behind its opaque items (`bg-invalid-group`, per theme). A search field
  above a group stays neutral: it holds a query, not the value.
- Errors not tied to a field go to a toast, never into the form.
- While a request runs, the whole form is locked and faded to 50%; the
  clicked button stays bright with a spinner. A dialog can't be closed
  while it saves.

## States

- Loading: page-shaped skeletons that fade in after ~200 ms, static titles
  stay. A skeleton lives next to the component it copies.
- Empty: a real empty state (the first-run card on the dashboard, a short
  text + link on statistics), not a blank page.
- Errors: red triangle icon without a background, "Try again"; mention the
  running timer only if one runs.

## Motion

- Short and calm: 200–350 ms, ease-out (quint for sortable moves). Longer
  only for one-off entrances: statistics bars grow in over 700 ms.
- The running card animates in and out of its amber state (`tracker-start`
  / `tracker-stop`, 300 ms).
- Dragged card: tilted -2°, amber border, `shadow-dialog`.
