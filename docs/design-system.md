# Design system

Every structural space, text size, color and accent line on the site comes from a named role. Pages never pick
raw numbers for these. To change how the site looks, change a role's value in `app/globals.css`, and every page
follows.

Breakpoints: **phone** (below 768px), **tablet** (`md`, 768px up), **laptop** (`lg`, 1024px up). All structural
values sit on the 24px grid (12px half steps for fine structure); see the grid rule in `CLAUDE.md`.

## Site principles

Eight rules every page follows, then the standing ones. Each ends with what guards it: a lint rule or script that
fails on its own, or a person looking (`npm run review:shots`).

1. **Don't repeat.** Each fact appears once per page, where it does the most work, and each sentence is written once
   in the code. (guard: scripts/design/repeats.mjs, scripts/copy-check.mjs)
2. **Lead with the answer.** A section opens with the number, the name or the result, then explains. (guard: review)
3. **Hierarchy by type first.** Size and weight say what matters. Boxes, picture tiles and color blocks are for
   set pieces (a mosaic, a photo band, a lime band), not for wrapping every paragraph. Nobody should meet a wall of text: intros aim for 45 words and card text for 25, and fail at 60 and 50.
   (guard: scripts/design/word-walls.mjs, scripts/copy-check.mjs, review)
4. **Color by job.** Lime is the main action, and it may fill a whole band or block for a page's biggest point.
   Small lime text on a light ground stays out because it can't be read. (guard: scripts/design/lime.mjs, test:contrast)
5. **Empty is silent.** No dead space, no dead columns, no label or helper text that only fills a gap.
   (guard: scripts/design/dead-space.mjs, review)
6. **Nothing moves.** Hover, focus and reveal change color, opacity or transform, never layout or text.
   (guard: lint `design/no-moving-states`, scripts/design/shift.mjs)
7. **One way per job.** One label style per background, one card style, three link styles.
   (guard: lint `design/link-role`, `design/no-raw-border`)
8. **Keep what works, change what doesn't.** The Book a call button and the Home hero's choreography stay. Nothing
   else is frozen: a section that reads flat next to the sites we are trying to beat gets rebuilt. (guard: review)

Standing rules:

- Lime never carries small text on a light ground (it fails contrast). Lime fills with ink text are fine at any size. (guard: test:contrast)
- Never a colored bar down the left of a block. (guard: lint `design/no-left-accent`)
- No more than two dark sections in a row, and only one before the footer, which is dark too. (guard: scripts/design/dark-runs.mjs)
- Everything that frames the page sits on the 24px grid. (guard: lint `design/no-raw-spacing`)
- Nothing runs out of its box or makes the page scroll sideways. (guard: scripts/design/overflow.mjs)
- Anything you tap is 24px or more each way. (guard: scripts/design/hit-areas.mjs)

The scripts in `scripts/design/` run together as `npm run test:layout`, the first part of `npm run test:design`.

## Tiers

The system is six tiers, each built only from the one below. `npm run lint` enforces the import direction for
`src/components` (pages are not restricted yet).

| Tier          | Where                        | What                                                                               |
| ------------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| 1. Tokens     | `app/globals.css`            | Color, type, spacing, stroke, radius, shadow, stacking, motion                     |
| 2. Primitives | `src/components/primitives/` | Buttons, inputs, links and CTA, logo, social icons, reveal                         |
| 3. Boxes      | `src/components/boxes/`      | Card, LinkCard, StatTile, Callout, Panel, RuledRow/List, Chip                      |
| 4. Patterns   | `src/components/patterns/`   | Section scaffolding, headings, arrow link, tag row, drawings, logo wall, UI pieces |
| 5. Sections   | `src/components/sections/`   | Page-level blocks with named variants and a fixed tone                             |
| 6. Templates  | `src/components/templates/`  | Whole-page layouts that pages render                                               |

## 1. Tokens

### Spacing roles

Defined as `--space-*` in `app/globals.css` (one value per breakpoint) and exposed to Tailwind as `--spacing-*`, so
they work with any spacing utility: `pt-page-start`, `gap-section`, `p-card`, `py-band`, …

| Role         | Phone / Tablet / Laptop | Use                                                                                                                                    |
| ------------ | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `page-top`   | 36 / 48 / 72            | Under the fixed nav to a page's first content (and the home hero)                                                                      |
| `page-start` | nav height + page-top   | `<main>` top padding on every page (the nav is fixed over the page)                                                                    |
| `section`    | 96 / 120 / 192          | Between two sections, content to content; also a page's end (`pb-…`)                                                                   |
| `edge`       | 72 / 96 / 120           | Last content to the closing band; home hero line to sections                                                                           |
| `header`     | 48 / 72 / 96            | A page header to the content in the same section                                                                                       |
| `stack`      | 48 / 48 / 72            | A section's heading group to its cards, list or form                                                                                   |
| `intro`      | 24 / 24 / 36            | A heading group to its intro paragraph                                                                                                 |
| `label`      | 36 / 36 / 48            | A lone label (no heading) to its content, e.g. "Trusted by" → logos                                                                    |
| `eyebrow`    | 24 / 24 / 24            | The small label above a title, to that title                                                                                           |
| `grid-half`  | 12                      | Tight structural pairs                                                                                                                 |
| `card`       | 24 / 24 / 36            | Inner padding of cards and panels                                                                                                      |
| `callout`    | 24 / 48 / 72            | Inner padding of a `Callout`                                                                                                           |
| `band-pad`   | 48 / 60 / 96            | A light or dark `Band`'s own top and bottom padding: half the section gap, so a tone change still puts one section gap between content |
| `band`       | 72 / 96 / 96            | Bottom padding of the audit page                                                                                                       |

Cards in a grid sit `grid-1` (24px) apart. Raw grid tokens (`grid-half` … `grid-8`) stay available for anything
that is not one of these roles.

#### Who owns the space

- **The page owns the gaps between sections.** A page stacks its sections in `flex flex-col gap-section` and ends
  with `pb-edge` before the closing band or `pb-section` before the footer. Sections themselves have no outer
  padding.
- **Text is trimmed to its letters.** Headings, paragraphs and labels use `text-box: trim-both cap alphabetic`, so a
  48px gap is 48px from the baseline above to the cap height below. Firefox does not support this yet and keeps the
  normal leading, which looks a few px looser but never breaks. The home hero headline is untrimmed so its corner
  marks keep their size.

### Type roles

Utilities defined with `@utility` in `app/globals.css`. Size, weight, leading, tracking and color come with the
role; add only layout classes (margins, max-width, `text-balance`, `uppercase`).

| Role                 | Size (phone / tablet up)                   | Weight | Use                                                               |
| -------------------- | ------------------------------------------ | ------ | ----------------------------------------------------------------- |
| `type-closing-title` | 9vw from 44; 7.3vw, 72 to 108, from laptop | Bold   | The closing band's one line, the largest type on the page         |
| `type-time`          | 2.5vw, 28 to 36                            | Bold   | How long a step takes (Home's timeline)                           |
| `type-page-title`    | 36 / 60                                    | Bold   | The `h1` of an inner page                                         |
| `type-section-title` | 36 / 48                                    | Bold   | Section headings                                                  |
| `type-card-title`    | 20                                         | Semi   | Card, panel, step and list-item headings                          |
| `type-intro`         | 16 / 18, muted                             | Normal | The paragraph under a page/section title                          |
| `type-lead`          | 16 / 18, text color                        | Normal | Reading text one step up: blog bodies, statements, quotes in copy |
| `type-stat`          | 48 / 60                                    | Bold   | Big numbers in stat tiles                                         |
| `type-quote`         | 30 / 48                                    | Semi   | Pull quotes                                                       |
| `type-voice`         | 22 (28 from 1280px)                        | Light  | A client's words set large (Home's quotes)                        |
| body (`text-base`)   | 16                                         | Normal | Reading text                                                      |
| `bp-label`           | mono 14, caps, accent                      | Medium | The small label above a heading                                   |
| `type-fine`          | mono 12, caps, muted                       | Normal | Short fine print and tags only                                    |

The home hero headline is the one exception: it is sized to the window.

`type-voice`: people's own words set large, apart from both body text and headings (Plex Sans Light). Use it through
`Quote size='voice'`, one level below a section title; don't pair it with bold item titles or boxes.

Type floor (from `CLAUDE.md`): reading text is 16px, never below 14px; 12px only for short mono lines.

### Colors

| Token              | Value                                                | Use                                                            |
| ------------------ | ---------------------------------------------------- | -------------------------------------------------------------- |
| `bg`               | `#0e0f11`                                            | Page background                                                |
| `bg-card`          | `#1a1b1f`                                            | Cards, callouts, accordion rows, the footer                    |
| `bg-elevated`      | `#242529`                                            | Hover state of cards                                           |
| `bg-panel`         | `rgba(22, 24, 28, 0.88)`                             | Translucent panels over the dot grid (audit)                   |
| `text`             | `#e8e6e3`                                            | Headings and primary text                                      |
| `text-muted`       | `#a8a8ac`                                            | Secondary text, intros                                         |
| `accent`           | `#b5f542`                                            | Section labels on dark, primary buttons, one highlight         |
| `accent-subtle`    | accent at 60% (#b5f54299; ink at 40% on light bands) | Subtle accent lines: borders, rings, underlines                |
| `accent-line`      | lime, ink on light bands                             | Link bars and underlines, hover strokes, quote marks and stars |
| `accent-muted`     | accent at 15%                                        | Accent-tinted backgrounds                                      |
| `accent-secondary` | `#b4b4b4`                                            | Pillar card text                                               |
| `border`           | `#2a2b30`                                            | Dividers and card borders                                      |
| `border-light`     | `#3a3b40`                                            | Lighter dividers                                               |
| `line`             | `#6e7078`                                            | Schematic line-work in drawings                                |

Fills are solid. A fade is allowed in two places only: over a photo so text on it can be read, and at the edge of a screenshot that runs off its frame. No gradient as decoration.

#### Light bands

Pages mix dark and light bands. Wrap reading sections in `<Band tone='light'>` (and proof or set pieces in
`<Band tone='dark'>`). The light band redefines the color tokens above (`bg` #f4f3ef, `bg-card` white, `text` #0e0f11,
`text-muted` #55565c, light borders), so components need no light variants. Lime never carries text on
light: labels get a lime marker with black text, and accent-colored text turns black with a lime underline. A
band pads itself by the `band-pad` role top and bottom.

#### Accent on light bands

Lime appears on light bands as a fill behind dark text: the label marker, the primary button, and whole lime bands or blocks (Imagery, 8). Link bars and underlines use `accent-line`, which is lime on dark bands and ink on light ones, so a component never needs a light variant.

#### Accent on dark bands

Lime is for the main action (the primary button), section labels, and the thing a section wants seen first: a result number, the active step. Body text, bullets and links at rest are `text` or `text-muted`.

#### Mono caps

Mono caps are for small labels and numbers only: section labels, group names, captions, dates, step times. Header and footer links, links in the page and reading text are in the body face.

#### Accent lines

Two strengths only: **`accent-subtle`** for borders, focus rings and link underlines, and **`accent`** (strong) for
active states and highlighted panels. Corner marks (`BlueprintCorners`, 2px) sit around the Home hero headline and nowhere else. Never a colored bar down the left of a block. Do not use other opacities (`border-accent/50` etc.).

### Motion

Durations and easings are tokens by role in `app/globals.css`. Every animation and transition uses them, and
every one has a `prefers-reduced-motion` end state.

| Token             | Value                          | Role                                              |
| ----------------- | ------------------------------ | ------------------------------------------------- |
| `--motion-fast`   | 180ms                          | Links (`--link-dur`)                              |
| `--motion-base`   | 250ms                          | Hovers: button fill, outline draw (`--hover-dur`) |
| `--motion-enter`  | 500ms                          | One element arriving                              |
| `--motion-slow`   | 900ms                          | A drawing building                                |
| `--motion-spin`   | 550ms                          | The logo spin (`--spin-dur`)                      |
| `--ease-standard` | ease-out                       | Hovers (`--hover-ease`)                           |
| `--ease-enter`    | cubic-bezier(0.16, 1, 0.3, 1)  | Things arriving: fast start, long settle          |
| `--ease-in-out`   | cubic-bezier(0.65, 0, 0.35, 1) | Loops                                             |
| `--ease-exit`     | cubic-bezier(0.7, 0, 0.84, 0)  | Things leaving                                    |

#### Reference choreography: the Home hero intro

The hero intro is the site's motion reference (`sections/hero-section.tsx`, `.hero-*` in `globals.css`). New
page-load motion should follow its shape: decoration first, content in short staged steps, the drawing after.

| When           | What                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------- |
| 0s             | Corner marks snap in (0.4s, ease-enter).                                                       |
| 0s             | The headline settles 10px while a curtain slides off it (0.5s); text is opaque from frame one. |
| 0.85s          | The description rises 14px and fades in (0.6s).                                                |
| 1s             | The buttons rise and fade in (0.6s).                                                           |
| 0.8s on        | The drawing builds group by group (to 1.75s), bars grow from 1.9s, live detail at 3.2s.        |
| up to 3s       | Sections already in view under the hero wait for the intro before revealing.                   |
| reduced motion | Every step shows its end state.                                                                |

Scroll reveals (`Reveal`, `AnimatedSection`) slide sections in once as they enter the window.

### Strokes and drawings

Line drawings use two stroke weights and nothing else: `--stroke-structure` (1px) for line-work and `--stroke-emphasis` (2px) for what the eye should land on. Round caps, square corners, schematic lines in the `line` color, lime only on the result.

## 2. Primitives

### Calls to action

One shared definition in `src/components/primitives/cta.tsx`, so every place matches:

- **`BookCallButton`**: the lime "Book a call" button. Goes to the calendar embedded on Contact (`/contact#call`). Header uses the small size, everywhere else large.
- **Buttons** (`Button`, approved Nov 14): two kinds, both sized to their words (32px side padding at large size, no minimum width; full width only where a phone layout stacks them).
  - **Edges.** 2px at rest on every button (buttons are controls, so they take the emphasis stroke): the primary's is lime on dark and ink on light (`border-primary-edge`); the outline button's is the control gray on dark and ink on light (`border-button-edge`). Labels: ink on lime; the outline button's label is the text color on both bands, never lime on light.
  - **Hover and keyboard focus.** One left-to-right motion, in the button hover timing (250ms, ease-out): a 2px accent-line stroke draws over the edge (left side from its middle out, top and bottom left to right together, right side closing), and the primary's dark fill grows in from the left at the same time. On light bands the drawn ink stroke would land on an ink edge, so the outline button also fills ink from the left and its label turns light.
  - **Reduced motion** shows the end state at once.
- **`AuditLink`**: the "Take the free audit" action link, never a button.
- **`NoteLink`**: the "send us a note" action link, to the Contact message form (`/contact#message`).
- **`BookCallGroup`**: the button with one line of body text under it, or after it with `beside` (24px gap, "or" muted). `secondary` picks the line: `audit` ("or Take the free audit", the default), `note` ("or send us a note", the closing bands) or `none` (when a second button stands beside it).

### Links

Every text link is one of three roles, defined once in `app/globals.css`:

| Role        | Class                                        | Looks like                                                                                                                                                                                                                                            | Use                                                                                                    |
| ----------- | -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Nav link    | `link-nav`                                   | Body text, 16px, muted; on hover the text lightens and an accent bar slides in under it; the current page keeps the bar                                                                                                                               | Header, footer, phone menu Login                                                                       |
| Action link | `link-action` (or `ArrowLink` / `AuditLink`) | Body text, 16px medium, in the text color, no line at rest, the same sliding bar as nav links on hover with the arrow nudging 3px right (an outbound ↗ marked `link-out` nudges 2px up and right instead; no nudge under reduced motion), never wraps | Standalone links: "See the platform →", "Read the case study →", "Visit site ↗", "Take the free audit" |
| Inline link | `link-inline`                                | Text-color words with a thin, quiet underline (text color at 35%), turning to the accent line on hover; wraps with the sentence                                                                                                                       | Links inside paragraphs: body copy, blog posts, legal pages, fine print under forms                    |

Profile icons (LinkedIn, GitHub, Clutch, X, Instagram) are the nav link role's icon variant: `SocialIcon` with the `link-icon` class, a 16px monochrome glyph in a 24px hit area, muted, turning to the accent line on hover. Used on the About founder rows and the footer bar.

Cards that are links (client photos, stat tiles, blog rows) are not text links: they react as a whole and keep their own hover. The phone menu's page list uses large headline type for touch.

### Logo

`LogoLockup` (`src/components/primitives/logo-mark.tsx`) is the mark + name, used in the header (a link home) and footer. The outer square uses the emphasis stroke (2px) in solid `accent`, the same lime as the inner square, so the mark follows the drawing rule. On hover or keyboard focus the outline and the inner square each turn 180° in opposite directions with a small overshoot, always finishing the turn.

## 3. Boxes

Every box on the site is one of the components in `src/components/boxes`, and each one owns its stroke. Box lines are 1px; 2px is only for selected and focus states. Pages never draw a border themselves: `design/no-raw-border` fails lint outside the boxes, site chrome (header, footer, hero rule, logo), form controls, the audit tool and /design.

| Component              | Stroke                                                                     | Fill       | Use for                                                   |
| ---------------------- | -------------------------------------------------------------------------- | ---------- | --------------------------------------------------------- |
| `Card`                 | 1px `border`                                                               | `bg-card`  | What you own, facets, anything compared                   |
| `LinkCard`             | 1px `border`; hover changes fill only                                      | `bg-card`  | A whole card that is one link (Contact options)           |
| `StatTile`             | a `RuledRow` (1px top rule)                                                | none       | A number in the text color and what it counts, everywhere |
| `Callout`              | none                                                                       | `bg-card`  | A quote or a form set apart from the text around it       |
| `Panel`                | none                                                                       | `bg-panel` | Holds a form or a tool (contact form, audit results)      |
| `RuledRow`/`RuledList` | 1px top rule in `rule`; `strong` (Portal's ownership lines): 2px in `line` | none       | Lists of rows: steps, FAQ, posts, legal clauses, founders |
| `Chip`                 | 1px `border`                                                               | none       | Short tags: a rank                                        |

`rule` is one color per tone: `#2a2b30` on dark, `#cbcac4` on light.

## 4. Patterns

The page scaffolding in `patterns/section.tsx`:

- **`Section`** (`section.tsx`): a page section with no outer padding. Takes everything `AnimatedSection` does.
- **`PageHeader`** (`section.tsx`): label, title, optional intro and `meta` line, with the blueprint dots behind it
  (a `Hero` with a button or anything else under the intro draws the dots to its own end instead).
  Put it first in the page's first section, followed by `gap-header`.
- **`Band`** and **`SectionHeading`** (`section.tsx`): a full-width light or dark band of sections, and a
  section's label + h2 + intro group. The intro's place follows one rule, by the room the heading has: in a slot 56rem or wider (a heading that runs the width of its section on a laptop) it sits in the right half, level with the title's last line, so no half sits empty; in a narrower slot (a column beside a picture) it sits under the title. No section sets this by hand.
- **`ClosingBand`** (`sections/cta-band.tsx`): how every page ends. A full-width band of blueprint dots under a thin
  rule, one line in `type-closing-title` (the largest type on the page) and the action right under it. No box, no corner
  marks. Referral and the audit pass it their own action.
- **`CtaBand`** (`sections/cta-band.tsx`): the `ClosingBand` most pages use. Default title "Tell us where it hurts most."
  with Book a call and "or send us a note" beside it. Put it last in `<main>`, after a block ending in `pb-edge`. Takes `location`
  (analytics) and optional `title`, `description`, and `secondary` (`{ label, href }`): a second outline button beside
  Book a call in place of the note line (Portal: "See the code").

Other patterns:

- **`UiPiece`** (`patterns/ui-piece.tsx`): one piece of real UI lifted out of a screen, enlarged and layered on the
  blueprint (Guidelines > Imagery). Takes `alt`, `caption`, `width` (`sm`, `md`, `lg`, `full`) and `compact`; the
  children are the piece's HTML. The pieces themselves live in `patterns/pieces/`, one file per source
  (`heatonist.tsx`, `heatonist-live.tsx`): plain HTML made of site tokens, sample data only, no links,
  buttons or headings inside. Lime only on the app's own button; what to look at is solid ink.
- **`ItemGrid`**, **`NamedRows`**, **`BulletRows`** (`patterns/item-grid.tsx`): lists with no boxes. `ItemGrid` sets
  short, even items side by side, each open on a rule, with at most one quiet note ("Instead of HubSpot or Pipedrive")
  and, with `numbered`, its step number (Platform's modules, Portal's smaller modules, How it starts). `NamedRows` puts
  the name beside its text, for items whose lengths differ (What you get, After launch). `BulletRows` is one line per row.
- **`MediaFrame`** (`patterns/media-frame.tsx`): the one frame for photos (Guidelines > Imagery).
- **`Quote`** (`patterns/quote.tsx`): a client in their own words. A large opening quote mark (Space Grotesk, the
  item-title size) sits about 12px above the quote's first line, which is regular body text (`text-base`, 400) with no quote
  marks of its own and no closing mark. Then a credit line: the name in `type-fine` in the text color (the strongest part of the line), optional `rating` (that many
  small solid stars, read out once as "N out of 5 stars") and an optional `source` (e.g. a muted `link-action` "Read on
  Google ↗", words in `link-label` so the bar runs under them only and the arrow nudges on hover). The mark and stars use `accent-line`: ink on light bands, lime on dark. No box, bar or rule; stack
  quotes `gap-grid-1` apart. `size='voice'` sets the words large and light with 24px between the parts (Home's "What Clients Say").
- **`RuledLabel`** (`patterns/ruled-label.tsx`): a blueprint-style annotation that names a group inside a section,
  such as a group of quotes (shown on /design). A mono caps label (`type-fine` in the text color, an `h3` by
  default) and a 1px hairline in the `border` color running from the label's end to the group's right edge, centered
  on the text, `grid-half` apart. Not a section label (that's the lime `bp-label`).
- **`MessageCard`** (`patterns/message-card.tsx`): one thing somebody at work says, standing on its own: a geometric
  portrait (`block-avatars.tsx`), name and role, the words, and optional reactions on the card's bottom edge that a
  visitor can add to. Set cards side by side (a sideways row on phones), one person each, with no window, times or
  order, so they never read as a conversation. Used by Home's warning signs.
- **`SplitSection`** (`patterns/split-section.tsx`, shown on /design): the asymmetric
  split. The aside (usually a `SectionHeading`) takes columns 1-5 and sticks under the nav; the content takes columns
  7-12, with column 6 left as air (at 1440: 546px, a 138px gap, 636px). Below `lg` they stack and nothing sticks.
  Use it for one statement plus a long run of content, not for equal pieces (a grid of `Card`s).
- **`ALT_ROW`** (`patterns/alt-row.ts`): the shared grid for a big image beside its text, switching sides each row
  (About's founders).

A typical inner page:

```tsx
<main className='flex-1 pt-page-start'>
  <div className='flex flex-col gap-section pb-edge'>
    <Hero
      variant='page'
      sectionClassName='flex flex-col gap-header'
      label='Services'
      title='What we build'
      intro='…'
    >
      {/* content */}
    </Hero>
    <Section>{/* another section */}</Section>
  </div>
  <CtaBand location='services-cta-block' />
</main>
```

## 5. Sections

Each section has named variants and a fixed tone (light or dark), so a page picks a section instead of composing
raw pieces. The tone is exported on the component (`StepsSection.tone`).

| Section                 | Variants                                                                                                            | Tone                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| `Hero`                  | `home` (the Home hero), `page` (an inner page title)                                                                | dark                                      |
| `ClientLogosSection`    | the hero's foot on Home, on the hero's own background; a strip under the audit's hero                               | dark                                      |
| `ProofSection`          | one layout (Home, `#results`): heading, the three Heatonist numbers, then the black panel of lifted-out pieces      | light                                     |
| `ClientQuotesSection`   | one layout (Home, after the proof): two clients' words set large                                                    | light                                     |
| `SoundFamiliarSection`  | one layout (Home): per place, three separate message cards and what we build for it                                 | dark                                      |
| `WhoYouWorkWithSection` | one layout (Home): heading with its intro beside it, then the two founders side by side                             | light                                     |
| Offers (`offers.tsx`)   | detail only: `OfferDetail` (Run, Sell), `SeniorHelpSection`, `DataHomeSection`, each its own Platform band          | the band it sits in (Platform alternates) |
| `ResultsSection`        | one layout: the Heatonist case study, featured at the top of Clients                                                | dark                                      |
| `StepsSection`          | `timeline` (Home, with `showBilling`): steps on one line, down the left or across the top from xl; `rows` (Process) | dark on Home, light on Process            |
| `AfterLaunchSection`    | one layout (Platform, `#after-launch`)                                                                              | light                                     |
| `OwnershipSection`      | `full` (six plain cards, a promise each; Home and Services `#own`), `short` (unused)                                | light on Home, dark on Platform           |
| `ClientsSection`        | one layout (Clients): grouped ruled rows, the group title in the left third                                         | light                                     |
| `CtaBand`               | `call` (Book a call + note line, or a `secondary` button), `audit` (audit link only)                                | dark                                      |

Header, footer and the audit tool also live in `sections/`.

The footer keeps four even columns from top to bottom. The logo, the one-line description (`type-voice`), phone and
address take the left half, the newsletter the right. The page links follow, Explore split over two columns so no
list runs long. One line of copyright, legal links and profiles closes it, under a hairline. Phones stack it all, with the
links in two columns.

## 6. Templates

| Template                     | Page           | Layout                                                                                   |
| ---------------------------- | -------------- | ---------------------------------------------------------------------------------------- |
| `HomeTemplate`               | Home           | Hero with the client logos at its foot, then light and dark bands by turns, closing band |
| `OfferPageTemplate`          | Platform       | Hero, Run, Sell, Senior help, data and ownership, after launch, closing band             |
| `CaseStudyTemplate`          | Heatonist      | Hero with the numbers, the story with its result and quote, the work, closing band       |
| `ArticleShell`/`ArticleBody` | Blog posts     | A shell shared by every post, and the post that streams into it                          |
| `LegalPage`                  | Privacy, Terms | Dark title, then the numbered clauses on a light band, title beside text                 |
| `ContactTemplate`            | Contact        | Hero with three ways in, the calendar, what the call is, the audit, the message form     |

Not templated yet: Process, About, Clients, Portal (`/services/portal`), Referral, the blog list, the audit and 404. They compose sections directly.

## Guidelines

Voice and Imagery are agreed. The others are not yet defined: each lists what the site does today, and the rules come once they are agreed.

### Imagery

Approved Nov 10:

1. **Color.** Client work, screenshots and founder photos keep natural color. Stock photos are treated (rule 7). Logos keep their one-color treatment.
2. **Shapes.** Through MediaFrame: 16:10 for work, 1:1 for people, 4:5 for people shown large, 21:9 for full-width moments, and `fill` for a tile in a mosaic or a photo behind a band, which takes its size from the layout.
3. **What goes where.** Every screen of a page has one big thing on it: a product screen, a photo, a large number or a block of color. Photos show the client’s world or the kind of place they work. Screenshots show software we built. Drawings and illustration may set a mood as well as explain, as long as they say something about the section they sit in.
4. **Founder photos.** Matching light and background.
5. **Alt text.** Describe what the work shows; alt="" only for pure texture.

Approved Nov 13:

6. **Lifted-out pieces.** Client work is shown as lifted-out pieces of real UI (UiPiece): one piece of the screen, enlarged and layered on the blueprint, sample data only. The portal uses dark crops of its redesign (Dec 21, `pieces/portal-shots.tsx`, files in `public/portal/`), made-up data, no dollar amounts.

Dec 30 (rules audit against Runpoint and Realm; rules 1 to 3 and 6 were rewritten the same day):

7. **Stock photos.** Documentary photos of the places clients work (offices, stockrooms, warehouses), always through `StockPhoto` or `PhotoBand` (`patterns/stock-photo.tsx`): black and white with a touch more contrast, so lime stays the only color. People at work are fine as part of a scene; never a stock person beside a client's name or quote, or passed off as us. No other company's logo. Files and credits in `public/stock/`. Client and founder photos keep their natural color.
8. **The lime band.** `<Band tone='lime'>` fills one band with the accent, ink text on it, for a page's biggest promise. One per page at most, so it stays loud. Small lime text, lines and bullets on light bands are still out: they are hard to read.

Every photo, screenshot and video sits in `MediaFrame` (`patterns/media-frame.tsx`): `shape='work'` (16:10), `'person'` (1:1), `'portrait'` (4:5) or `'wide'` (21:9), with `wideFrom` to switch to 21:9 from a breakpoint up. `design/no-raw-aspect` fails any other aspect ratio; drawings that need their own box say so in a disable comment.

### Icons

Approved Nov 10.

1. **One set.** Lucide, through the `Icon` primitive (`primitives/icon.tsx`). Lint (`no-restricted-imports`) keeps `lucide-react` inside it.
2. **Sizes.** 16 beside text, 24 for a button that is only an icon (the menu). 48 for a rare feature spot. `<Icon icon={ArrowRight} size={24} />`; the default is 16.
3. **Lines.** A fixed width at every size (Lucide's `absoluteStrokeWidth`): 2px at 16 and 24 so small icons stay legible, 1px at 48 to match the drawings' structure lines.
4. **Where.** Working parts (forms, the audit, arrows, the menu), and large in a set piece when the icon says what the section is about.
5. **Brand and social marks.** Their real shapes, in one color (`currentColor`): `SocialIcon` at 16px, `vendorIcons` in the stack. Vendor marks in the stack row are logos, not icons, and keep their 36px size.

Icons are `aria-hidden` by default; a button that is only an icon carries an `sr-only` label.

### Interaction states

Approved Nov 10.

1. **Focus.** One ring: 2px with a 2px gap, on keyboard focus only (`:focus-visible`). `--color-focus` is accent-subtle on dark bands and solid ink on light ones (`.theme-light`), so it reaches 3:1 on both (`npm run test:contrast`). The `focus-ring` utility is applied to every element by one base `:focus-visible` rule in `app/globals.css`; components don't set their own.
2. **Pressed.** Buttons move down 1px while pressed (`active:translate-y-px` in `Button`), nothing else.
3. **Disabled.** One look for every button variant and field: muted text (`text-text-muted`) on the muted line (`border-border`), no fill, `cursor-not-allowed`. Never faded with opacity.
4. **Loading.** `<Button loading={isPending} loadingLabel='Sending…'>`: the button disables itself and shows a 16px Lucide spinner in front of the loading label. The audit keeps its progress bar.
5. **Errors and success.** `FieldError` (`primitives/field-error.tsx`): one plain sentence right under its field, in `text-danger`, with `role='alert'`. Success replaces the form in place.

Lint: `design/no-raw-focus` fails `ring-*` and `outline-*` classes and `disabled:opacity-*` anywhere. An element focused only by script (the audit moves focus to each new question) says so in a disable comment.

### Accessibility

Approved Nov 10.

1. **The bar.** WCAG 2.2 AA on every page.
2. **Focus.** The one focus ring from Interaction states, 3:1 on dark and light bands.
3. **Skip to content.** `SkipLink` (`primitives/skip-link.tsx`) is the first element in `<body>`: the first Tab stop on every page, shown only on keyboard focus, jumping to `<main id='main'>`. Every page's `<main>` carries that id.
4. **Checked, not hoped.** `npm run test:a11y` (`scripts/a11y.mjs`) runs axe-core (WCAG 2.2 A and AA) on every page at 390 and 1440 and fails on serious or critical issues. It also fails a page without exactly one h1, a skipped heading level, an id used twice, or a skip link that isn't the first Tab stop.
5. **Lines that matter.** Decorative lines (`border`, `rule`) stay soft. The edge of anything you click or type into (`Input`, `Textarea`, `Select`, `Checkbox`, the audit's check boxes) uses `border-control`, and buttons use their 2px edges (Calls to action), which reaches 3:1 against the page and the field fill on both bands; `npm run test:contrast` requires it. Disabled controls drop back to `border-border`.

Also: reading text never under 14px (lint); every animation has a reduced-motion end state.

### Voice

How the site sounds (approved Nov 10):

1. **Say what we do.** Describe the work plainly. AI is a tool we use, not who we are. Never “small business” or “Next.js agency”.
2. **Short and active.** Short words, active verbs. Cut any word that can go.
3. **Concrete or nothing.** Name tools, times and numbers. Only claim what we can prove; client numbers only with the client’s OK.
4. **Sound like the engineers you’ll meet.** “We” and “you”, no hype, no stock phrases.
5. **Our own words.** Never borrow phrasing from another site.
6. **House style.** US spelling, sentence case for headings and buttons, no prices except the Managed services plans.

`npm run lint` fails on the banned phrases and British spellings (`scripts/voice.mjs`).

## Checks

`npm run lint` runs the design rules in `lint/rules/design.mjs` (tests in `lint/tests/`): no raw spacing above 8px micro-spacing, no raw text sizes outside the type roles (12px mono labels allowed), no raw colors, no raw borders outside the boxes, every text link on a link role, pages build sections from `Section` / `PageHeader` / `Band` / `CtaBand`, and each component tier imports only from the tiers below. Deliberate exceptions carry an `oxlint-disable-next-line` comment saying why. It also runs the voice check (`scripts/voice.mjs`) and the copy check (`scripts/copy-check.mjs`: no sentence written twice, no field over its word limit).

Five more checks run against a production build (`npm run build && npm start`), together as
`npm run test:design`, using the Chrome on the machine:

- `npm run test:layout`: every page at 390, 834, 1024 and 1440 against the Site principles, about half a minute. Each
  failure prints the check, page, element, reason and widths. One check per file in `scripts/design/`.
  It ends with `scripts/design/transitions.mjs`, which clicks from page to page through every page and fails on a
  move with no cross-fade. A new page goes in its `WALK`.
- `npm run test:contrast`: WCAG AA for text on every background, dark and light bands, plus the focus ring and
  control edges (3:1). Decorative lines are reported as advisory.
- `npm run test:a11y`: axe-core on 15 pages at 390 and 1440, plus headings, repeated ids and the skip link
  (Guidelines > Accessibility).
- `npm run test:visual`: full-page screenshots of 15 pages at 390, 768, 1024 and 1440 against the baselines in
  `tests/visual/baselines`, with reduced motion on so every animation sits at its end state (photos and video are
  hidden; their frames stay). `npm run test:visual:update` accepts the current pages.
- `npm run test:budget`: Home's FCP, LCP, CLS and JS, CSS, font and image weight on desktop and a throttled phone,
  against the limits in `scripts/budget.json`.

CI runs `test:layout`, `test:contrast` and `test:a11y` on every pull request. The pre-push hook (`.githooks/pre-push`)
runs `test:layout` before a push that changes what visitors see. `npm run review:shots` is the part no script can do:
every page at three widths in `review/<date>/`, with a checklist to fill in.

See every token and component live at `/design`. It is public so it can be shared with clients, but it is `noindex` and left out of the sitemap and `llms.txt`. It is deliberately not disallowed in `robots.txt`: crawlers have to fetch the page to see the noindex.
