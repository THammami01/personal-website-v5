# Design: direction A, Precision

Picked by Tarek on 24.12.2026 from the Step 1 prototypes; this file was approved by him the same day. This file is the source of truth for the design tokens. In Step 2 they become CSS custom properties in the global stylesheet and are mapped into Tailwind's `@theme`, so components use the tokens and never raw values.

The idea: a strict Swiss grid, pure black and white, and one signal colour. Calm and exact. The signal colour appears only in the trace, in one path of each diagram, on focus and on hover. Boldness goes into one place, the condensed display type of the name; everything around it stays quiet.

## Colour

OKLCH, written with `light-dark()` so each token holds both themes. The hex values are the sRGB equivalents, for reference only.

| Token           | Light                          | Dark                          | Use                                                         |
| --------------- | ------------------------------ | ----------------------------- | ----------------------------------------------------------- |
| `--paper`       | `oklch(1 0 0)` #ffffff         | `oklch(0 0 0)` #000000        | Page background                                             |
| `--ink`         | `oklch(0 0 0)` #000000         | `oklch(1 0 0)` #ffffff        | Text, strong rules, button borders                          |
| `--ink-2`       | `oklch(0.46 0 0)` #585858      | `oklch(0.72 0 0)` #a4a4a4     | Secondary text: labels, meta, dates                         |
| `--rule`        | `oklch(0.86 0 0)` #d1d1d1      | `oklch(0.34 0 0)` #383838     | Hairlines between rows, footer trace. Decorative only       |
| `--signal`      | `oklch(0.64 0.214 37)` #f14801 | `oklch(0.7 0.198 42)` #ff6921 | Trace, focus ring, hover underline, selection, progress bar |
| `--signal-text` | `oklch(0.55 0.184 37)` #c53a00 | `oklch(0.7 0.198 42)` #ff6921 | Signal colour used as text (for example "Copied")           |
| `--on-signal`   | `oklch(0 0 0)`                 | `oklch(0 0 0)`                | Text on a signal background, earlier laps on `--backdrop`   |
| `--backdrop`    | `oklch(0.93 0 0)` #e8e8e8      | `oklch(0.93 0 0)` #e8e8e8     | Ground behind the portrait in the hero                      |
| `--mark`        | `oklch(0.88 0 0)` #d7d7d7      | `oklch(0.31 0 0)` #303030     | Crosses on the ground of every page. Decorative only        |

Contrast on `--paper` (WCAG 2.1, computed from the values above):

| Pair                           | Light | Dark  | Needed                                  |
| ------------------------------ | ----- | ----- | --------------------------------------- |
| `--ink`                        | 21.00 | 21.00 | 4.5 (text)                              |
| `--ink-2`                      | 7.13  | 8.46  | 4.5 (text)                              |
| `--signal-text`                | 5.29  | 7.28  | 4.5 (text)                              |
| `--signal` (focus ring, trace) | 3.70  | 7.28  | 3.0 (non-text)                          |
| `--on-signal` on `--signal`    | 5.68  | 7.28  | 4.5 (text)                              |
| `--rule`                       | 1.53  | 1.79  | none: never the only carrier of meaning |

Rules:

- `--signal` is never used for body text on light paper (3.70 is below 4.5). Use `--signal-text`.
- Nothing is grey on grey. Text is `--ink` or `--ink-2`, nothing else.
- Both themes are first-class. The default follows the system setting (see Theme decisions).

## Typography

One family: **Instrument Sans** (variable, weight 400 to 700, width 75% to 100%, SIL OFL). Self-hosted with `next/font/local`, the license file committed next to the font. Two weights only: 400 for text, 600 for names, headings and emphasis. Width is the expressive axis: display sizes are condensed.

`font-variant-numeric: tabular-nums` on the whole page, so dates and numbers line up in the tables.

| Token                 | Size                                                                                                                                      | Line height | Tracking | Width | Weight    | Use                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------- | -------- | ----- | --------- | -------------------------------------------------------------------------------------- |
| `--t-small`           | 0.8125rem (13px)                                                                                                                          | 1.45        | 0        | 100%  | 400       | Labels, meta, footer, header controls                                                  |
| `--t-body`            | 1.0625rem (17px)                                                                                                                          | 1.45        | 0        | 100%  | 400       | Body text, section headings                                                            |
| `--t-lead`            | 1.25rem (20px)                                                                                                                            | 1.4         | 0        | 100%  | 400 / 600 | Hero lead, case study summary, employer names, prose h2                                |
| `--t-title`           | clamp(1.75rem, 2.6vw, 2.5rem) (28 to 40px)                                                                                                | 1.02        | -0.025em | 90%   | 600       | Case study card title                                                                  |
| `--t-display-2`       | clamp(2.5rem, 6.2vw, 5.75rem) (40 to 92px)                                                                                                | 0.93        | -0.04em  | 84%   | 600       | Case study page title                                                                  |
| `--t-display-contact` | clamp(1.75rem, 6.6vw, 6.5rem) (28 to 104px)                                                                                               | 0.95        | -0.04em  | 84%   | 600       | Email address in the contact section                                                   |
| `--t-display-1`       | min(100cqi / 7.4, 3.75rem) in two lines below 48rem, max(4rem, (41.667cqi - 7 / 12 gutter) / 5.74) in one line from there up (38 to 93px) | 0.84        | -0.045em | 84%   | 600       | The name in the hero, once per site. From 64rem up as wide as the lead, columns 4 to 8 |

Changes from the prototype: the case study page title moves from 86% width to 84%, so all display sizes share one width. Everything else is as prototyped.

Rules:

- Headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`. Below 48rem, words of 16 letters or more in headings may break with a hyphen, for long German compounds.
- Measure: body text at most 66ch (prose), summaries 46 to 52ch, hero lead 36ch below 48rem, 46ch below 64rem and columns 4 to 8 from there up.
- No all caps, no tracked-out labels, no italics for emphasis.
- German runs about 20 to 30 percent longer. Every heading and label is checked in DE at 390px before a step is done.

## Layout and grid

- 12 columns, `--gutter: clamp(16px, 1.8vw, 24px)`, `--margin: clamp(20px, 4.4vw, 64px)`, content max width 90rem.
- Three fixed column roles, used by every section from 64rem up:
  - columns 1 to 3: labels, dates, meta
  - columns 4 to 8: content (titles, descriptions)
  - columns 9 to 12: actions and secondary facts
- The hero is a masthead: portrait, name and trace stand together on one 1px `--ink` rule. The portrait is in columns 1 to 3, the name in one line in columns 4 to 8, as wide as the lead, and the trace runs behind the portrait and under the name across the full width. Below the rule follow the three column roles: availability, lead, buttons. Below 64rem these become one column, and below 48rem the name stands in two lines beside the portrait.
- Lists (case studies, experience, contact facts) use `subgrid`, so every row lines up with the page grid.
- Experience carries the full text of the CV. Date and place, employer and role keep the three column roles; intro, bullets and technologies stand below the employer and run on into the action columns, at most 76 characters wide. Below 64rem the role stands directly under the employer.
- Volunteering follows Experience as a section of its own, in the same rows, with one short text per entry.
- Testimonials are the exception to the column roles: three equal columns (four grid columns each), three lines per quote, with "Read more" where the text is longer. Below 64rem the first three show, and a toggle opens the rest.
- How I work: the rule and its reason keep columns 4 to 9. Below them the graph runs across the full width, and its four steps are four equal columns (three grid columns each), so that each step stands under its point on the graph. The AI part follows the same columns, with one text per step. Below 64rem the steps become rows and their names stand under the graph as well, except below 22.5rem, where there is no room for them.
- "Worked with" shows logos in three columns, one per engagement (equal from 80rem, 1:1:2 from 64rem), with the setup below. Logos are drawn in ink only, never in brand colours, so they stay quiet and work in both themes. No other section gets logos. The certificates show their badges instead (see Components).
- Breakpoints: 48rem (header on one row, name in one line, contact facts as two columns) and 64rem (the three column roles). Below 48rem everything is one column, in reading order: content first, actions directly after the thing they act on. Below 22.5rem (360px) the language and theme controls get their own header row.
- Rules carry structure: a 2px `--ink` rule opens a section, 1px `--ink` opens a table or panel, 1px `--rule` separates rows. No boxes, no shadows, no rounded corners (radius 0 everywhere).

## Spacing

A 4px base. The prototype used some in-between values (6, 10, 14, 18, 22px); in Step 2 they round to the nearest step below.

| Token         | Value                    | Typical use                       |
| ------------- | ------------------------ | --------------------------------- |
| `--s-1`       | 4px                      | Label to value                    |
| `--s-2`       | 8px                      | Inside a row, between short lines |
| `--s-3`       | 12px                     | Section heading padding, row gaps |
| `--s-4`       | 16px                     | Gaps between inline items         |
| `--s-5`       | 20px                     | Row padding                       |
| `--s-6`       | 28px                     | Block gaps (lead, facts, actions) |
| `--s-7`       | 40px                     | Between a block and its table     |
| `--s-8`       | 56px                     | Before the case study body        |
| `--s-section` | clamp(72px, 13vh, 150px) | Between home page sections        |
| `--s-hero`    | clamp(40px, 9vh, 112px)  | Above the hero (36px below 48rem) |

In code the scale is Tailwind's 4px spacing unit: `--s-1` is `1` (`p-1`), `--s-6` is `7`, `--s-7` is `10`, `--s-8` is `14`; the two named values are `section` and `hero` (`mt-section`, `pt-hero`).

Touch targets: buttons and the copy control are at least 44px high.

## Components (visual rules only)

- **Links:** underlined, 1px, `--rule` colour, offset 0.22em. On hover the underline turns `--signal` and 2px. A link that leaves the site ends with a small arrow to the top right (0.6em, text colour, not underlined, with a little extra space after it so that it belongs to the link and not to the next word), and screen readers hear "external link". It opens in the same tab.
- **Case study card:** the whole row is one link. Its visible part is "Read case study" below the summary, 600 weight with an `--ink` underline, so the row reads as clickable without hovering.
- **Photos in case studies:** as wide as the text, in black and white, with place and date below in `--t-small`. No people who can be recognised, no screens.
- **Diagrams in case studies:** inline SVG as wide as the text, on plain `--paper` (`clear-ground`). Boxes with a 1px `--ink` border, the name in 600 weight, the technology below in `--ink-2`. One path through the system is drawn in `--signal` (2px), all other lines in `--ink` (1px). A dashed frame in `--ink-2` groups boxes that belong together. Below 48rem a second drawing in one column takes its place, so that the text stays readable.
- **Side projects:** the last card of Selected work, without a page of its own: a title, a short text and one link to builtby.tarekhammami.com, where the projects are shown.
- **Portrait in the hero:** square, in colour, cut out, on `--backdrop`. The ground is the same light grey in both themes, because dark hair and a dark shirt disappear on a dark one. The trace and 13 earlier laps pass behind the head. The portrait sets the height of the masthead: 16.3% of the content width (214px from 1440px up), on phones 36% (127px at 393px).
- **Ground:** on every page, small 1px crosses in `--mark` stand on `--paper`, scattered at random on a 48px grid, like the marks on a technical drawing. They scroll with the page and stay behind everything. Badges, logos and buttons stand on plain `--paper`, so that no cross runs through them: around badges and logos the crosses fade out (`clear-ground`). The tile (1152px) comes from a seeded script (`npm run crosses`) and serves as a CSS mask, so one file works in both themes. Text keeps AA contrast where it crosses a mark.
- **Testimonial portraits:** 48px, square, in greyscale, so that the signal colour, the portrait in the hero and the certificate badges stay the only colour: what belongs to Tarek is in colour, other people and companies are in black and white.
- **Certificate badges:** the issuer's own artwork in its own colours, never recoloured or redrawn, cut to its edges. 64px high, directly on the page background in both themes, with plain `--paper` around them, because issuers do not allow patterns behind their badges. Five in a row, three below 64rem, two below 48rem, each with name, date and verification link below. The link covers the whole item. One exception: the Upwork badge is our own drawing. It combines the hexagon, colour and star of Upwork's Top Rated Plus badge with the Upwork logo on a white band, because the original does not name its issuer. Its outer size, star, letters and band follow the sizes in the other four badges.
- **Buttons:** square, 1.5px `--ink` border, 600 weight, 0 18px padding, min height 44px. Solid variant: `--ink` fill; hover fills `--signal` with `--on-signal` text. Outline variant: `--paper` fill; hover fills `--ink`.
- **Focus:** 2px `--signal` outline, 3px offset, on every interactive element. A whole-card link shows the outline around the card (6px offset).
- **Selection:** `--signal` background, `--on-signal` text.
- **In progress:** a section or page without finished content says so in one line of `text-lead`, in `--ink-2`. No box, no icon.
- **Disabled buttons:** `--rule` border and `--ink-2` text on paper, never filled, no change on hover.
- **App icon:** the "t" of the browser tab icon, #0a0a0a on white, in both themes. The Android and iPhone versions draw it at 80%, because those systems cut or round the edges.
- **Placeholders:** dashed 1px border in the current text colour, the word "Placeholder" always visible. The only placeholder style.
- **Theme and language controls:** in the header, right column, `--t-small`. The active language is 600 weight with a 2px `--signal` underline. The theme toggle is a small square that fills when dark is on, with `aria-pressed`.

## Signature motif: the trace

A thin speed trace from a made-up lap simulation (seeded, so it looks the same on every build). Decorative only: `aria-hidden`, no real data, no track or brand references. The stroke stays the same width however the SVG is stretched (`vector-effect: non-scaling-stroke`).

| Place                                        | Height                                      | Stroke             | Colour                                                | Motion                                              |
| -------------------------------------------- | ------------------------------------------- | ------------------ | ----------------------------------------------------- | --------------------------------------------------- |
| Hero, behind the portrait and under the name | 30% of the portrait (64px), 20% below 48rem | 2px                | `--signal`                                            | Draws in once on load                               |
| Hero, 13 earlier laps behind the portrait    | Same                                        | 1px                | `--on-signal`, 44% to 13% opacity                     | None                                                |
| Case study card                              | 64px                                        | 1.25px             | `--ink`, `--signal` on hover and focus                | Colour change 0.2s                                  |
| Case study page header                       | clamp(96px, 17vh, 168px)                    | 2px                | `--signal`                                            | Draws in once on load; morphs from the card's trace |
| How I work, one corner driven two ways       | clamp(136px, 22vh, 200px)                   | 2px, grey line 1px | `--signal`, dotted for "With AI"; grey line `--ink-2` | Draws in with the scroll position                   |
| Footer divider                               | 36px                                        | 1px                | `--rule`                                              | None                                                |

Every trace but one comes from the same simulated lap: the hero and the case study header show the whole lap, the card and the footer show sections of it. In the hero the lap starts at 0.875, so that a braking zone shows to the left of the head and a straight to the right of it.

The exception is the corner in How I work, a small simulation of its own (`src/lib/corner.ts`): braked early, braked early with more power on the way out (dotted, the only second signal line in a drawing), and braked late (grey). It is as made up as the lap and shows no measurements. The steps below it say the same in words, so it is `aria-hidden` too.

## Motion

All motion is progressive enhancement, CSS first, and is off under `prefers-reduced-motion: reduce` (the page is complete without it).

| What                            | How                                                                                                                                                                             | Duration and easing                                                                              |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Trace draws in                  | `clip-path: inset()` from left to right                                                                                                                                         | 2.2s (hero), 1.8s otherwise, 0.2s delay, `cubic-bezier(0.3, 0.55, 0.15, 1)`                      |
| Card to case study page         | View transition: title (`cs-title`) and trace (`cs-trace`) move into place. Same-origin cross-document `@view-transition` in the prototype; React `<ViewTransition>` in Next.js | 0.42s, `cubic-bezier(0.3, 0.6, 0.15, 1)`                                                         |
| Theme switch                    | Same-document view transition (crossfade)                                                                                                                                       | 0.42s, same easing                                                                               |
| Reading progress (case studies) | 3px `--signal` bar, scroll-driven animation (`animation-timeline: scroll()`); hidden where unsupported                                                                          | Linked to scroll                                                                                 |
| Corner in How I work            | `clip-path: inset()` from left to right, scroll-driven animation (`animation-timeline: view()`); complete from the start where unsupported                                      | Linked to scroll, `ease-in`, complete when the top of the graph reaches the middle of the window |
| Copied feedback                 | Check mark enters from `@starting-style`; label changes to "Copied", announced in a live region                                                                                 | 0.2s                                                                                             |
| In-page jumps                   | Smooth scroll only for clicks within the page; a direct link to `#section` jumps instantly                                                                                      | Browser default                                                                                  |

Nothing else moves: no entrance animations on sections, no parallax, no hover lifts.

## Theme decisions (approved by Tarek on 24.12.2026)

1. **Default theme follows the system setting** (`prefers-color-scheme`). The theme toggle overrides it.
2. **The theme choice is remembered in `localStorage`**: no cookie, nothing leaves the browser. The privacy page mentions it.
