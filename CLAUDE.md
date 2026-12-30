# Place To Stand — Project Guide

## Grid alignment design rule (site-wide)

The site uses a **24px blueprint grid** (the dot/line background on `<body>` in `app/globals.css`).
Structural elements must line up with this grid so the architectural/schematic metaphor reads as intentional.

### How the grid is anchored

- Base unit: `--grid: 24px` (defined in `app/globals.css :root`).
- The background is a **centered** (`background-position: 50% 0`) 24px dot grid.
- Because the grid is centered, a centered container snaps its edges to grid lines **only if its width is an
  even multiple of 24px**. The one approved container width is `max-w-content` (1440px = 60 cells).

### Rules

1. **Container width:** use `max-w-content`. Do not introduce `max-w-7xl`/`max-w-6xl` or other widths — they
   break edge alignment.
2. **Gutters:** `px-6` (24px) on small screens, `lg:px-12` (48px) on large. Never `lg:px-10` (40px, off-grid).
3. **Structural spacing** (section padding, page-top clearance, gaps between major blocks, the main column gap
   of a section) must be a multiple of 24px. Prefer the grid tokens below over raw Tailwind values.
4. **Grid spacing tokens** (`app/globals.css → @theme`, `--spacing-grid-*`):
   `grid-half` (12) · `grid-1` (24) · `grid-2` (48) · `grid-3` (72) · `grid-4` (96) · `grid-5` (120) ·
   `grid-6` (144) · `grid-8` (192). Use as `p-grid-2`, `gap-grid-3`, `pt-grid-4`, etc.
5. **`grid-half` (12px)** is allowed for finer structural spacing. Component **micro-spacing** (icon↔label
   gaps, tight inline spacing) may sit sub-grid — but anything that defines the page frame must be on-grid.

### Honest limitation

Spacing bands and container edges align exactly. Arbitrary-height text/content blocks between bands will not
each terminate on a grid line — that's expected.

## Design system

Spacing, type, colors and accent lines all come from named roles: see **`docs/design-system.md`**. Use the
spacing roles (`pt-page-start`, `gap-section`, `pb-edge`, `gap-header`, `gap-stack`, `gap-intro`, `p-card`,
`p-callout`, `py-band`), the type roles (`type-page-title`, `type-section-title`, `type-card-title`, `type-intro`,
`type-fine`, `bp-label`), and the `Section`, `PageHeader` and `CtaBand` components instead of raw sizes. Pages own
the gaps between sections; sections have no outer padding. Accent lines use `accent-subtle` or `accent` only.

## Design changes

Before a push that changes layout: `npm run test:design` passes, and you have looked at every picture from
`npm run review:shots`. The pull request comment or report lists what was checked. The rules are in
`docs/design-system.md` (Site principles); the steps are the skill in `.claude/skills/site-design-review/SKILL.md`.

## Type size floor

Reading text is 16px (`text-base`) and never below 14px (`text-sm`). 12px (`text-xs`) is only for short mono
labels, dates and badges, used sparingly. Nothing under 12px.

## Design tokens

- The site is on **Tailwind CSS v4** (CSS-first config; there is no `tailwind.config.ts`). All design tokens
  — colors, grid spacing, `max-w-content`, fonts — live in the `@theme` block in `app/globals.css`. Tailwind
  generates both the utility classes (`text-text-muted`, `bg-bg-card`, `p-grid-2`, …) and the `:root` CSS
  variables from that single block, so a token change there updates everything.
- Fills are solid. A fade is allowed only over a photo (so text on it reads) and at the edge of a screenshot; no gradient as decoration.
- Mix alignments for visual variety; avoid center-justifying everything.

## Checks and CI

- **CI** (`.github/workflows/ci.yml`) runs `npm run format`, `npm run lint`, `npm run type-check` and
  `npm run build`, then the design checks (`test:layout`, `test:contrast`, `test:a11y`) on every pull request and push to `main`, on the Node version in `.nvmrc`, with
  `node_modules` and Next's `.next/cache` restored from the cache.
- **Formatting is oxfmt** (`.oxfmtrc.json`, migrated from the old Prettier config). It sorts Tailwind classes
  against `app/globals.css` (`sortTailwindcss.stylesheet`), as prettier-plugin-tailwindcss did, and checks the
  whole repo in well under a second. `npm run format` checks, `npm run format:write` fixes.
- **Lint is Oxlint.** Rules live in `lint/config.mjs` (ESLint's flat format: Next's recommended presets from
  `lint/presets.json`, then the design rules in `lint/rules/design.mjs`); `lint/to-oxlint.mjs` turns it into
  Oxlint's config. Rules Oxlint implements identically run natively; the rest run from their original ESLint
  plugins under an alias (`ts-js/`, `react-compiler/`, `react-js/`, `next-js/`, `jsx-a11y-js/`). A disable
  comment names the rule as lint prints it (`// oxlint-disable-next-line next-js/no-img-element -- why`); a
  stale one fails lint. Start comments that only mention a directive with other words: Oxlint reads
  `// eslint-disable …` and `// oxlint-disable …` line comments as directives.
- **Type-check is TypeScript 7** (`typescript-7`). TypeScript 6 stays installed as `typescript` for Next.js,
  so run `npm run type-check`, not `npx tsc`.
- **Pre-push hook** (`.githooks/pre-push`, set up by `npm install`): a push that changes what visitors see builds the
  site and runs `test:layout` first, about a minute.
