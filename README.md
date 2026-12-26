# tarekhammami.com

Personal website of Tarek Hammami, full-stack software engineer in Berlin. A static site in English and German, built with Next.js (static export), React, TypeScript and Tailwind CSS.

## Requirements

- Node.js 26.15.1 (see `.nvmrc`; `nvm use` picks it up) and npm 11

## Commands

| Command                           | What it does                                                                                                                                                                     |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`                     | Development server at http://localhost:3000                                                                                                                                      |
| `npm run build`                   | Preview build into `out/`. Placeholders are visible and labelled, crawlers are asked to stay away                                                                                |
| `npm run build:production`        | Production build. Fails while any placeholder would reach a page, or while Selected work is shown without a published case study                                                 |
| `npm run serve`                   | Serves `out/` at http://127.0.0.1:4174 the way a static host does                                                                                                                |
| `npm run typecheck`               | Route types, then `tsc` in strict mode                                                                                                                                           |
| `npm run lint`                    | ESLint                                                                                                                                                                           |
| `npm run format` / `format:check` | Prettier                                                                                                                                                                         |
| `npm test`                        | Unit tests (Vitest)                                                                                                                                                              |
| `npm run test:e2e`                | Browser tests (Playwright) against `out/`: a smoke test and axe on every route in both themes, a third-party request check, an internal link check, behaviour tests. Build first |
| `npm run lighthouse`              | Lighthouse CI on `out/`, mobile                                                                                                                                                  |
| `npm run crosses`                 | Redraws the random crosses behind every page, `src/images/crosses.svg`                                                                                                           |
| `npm run cv:placeholders`         | Rewrites the two placeholder CV PDFs in `public/cv/`                                                                                                                             |

## How it is built

- **Static output only.** `output: 'export'` with trailing slashes: every route is a folder with an `index.html`. No server code runs in production.
- **Routes.** English at `/`, German at `/de`, as two route groups with their own root layout (`<html lang>`). `src/i18n/locales.ts` maps every route to its path in both languages; the language switch and hreflang use it.
- **Content.**
  - Home page facts: `src/content/home.ts`. UI strings: `src/i18n/ui.ts`.
  - Case studies: `content/work/<slug>/en.mdx` and `de.mdx`, compiled at build time by one typed loader (`src/lib/case-studies.ts`) that validates the frontmatter with zod.
- **Publishing rule.** A production build shows a case study only with `status: "published"` and `confidentialityReviewed: true`. Only Tarek sets the second one.
- **Placeholders.** One mechanism: `{ placeholder: '…' }` in content files and `<Placeholder>` in components and MDX. Preview builds show a dashed box labelled "Placeholder". In a production build, rendering one throws, and a Playwright test scans the output for `Placeholder:`, `TODO` and `lorem`. The CV PDFs carry a placeholder flag in `src/content/cv.ts`.
- **In progress.** Sections listed in `src/content/in-progress.ts` show "In progress" instead of their content. While `work` is listed, production builds leave out the case study routes, which is why their files end in `.work.tsx` (see `next.config.ts`).
- **Design.** Tokens and rules are in `docs/design.md`, implemented as CSS custom properties in `src/app/globals.css` and exposed to Tailwind through `@theme`.
- **The trace.** `src/lib/trace.ts` simulates a made-up lap and draws its speed trace as SVG at build time. Decorative only.
- **Theme.** Follows the system setting. The toggle stores an explicit choice in `localStorage`; nothing else is stored, and there are no cookies.
- **No third-party requests.** Fonts are self-hosted (`src/fonts/`, SIL OFL), Open Graph images are rendered at build time with `next/og`.

## Fonts

`src/fonts/instrument-sans.woff2` is the variable Instrument Sans (weight 400 to 700, width 75 to 100). The static TTF instances in `src/fonts/og/` exist because the Open Graph renderer cannot read WOFF2 or variable fonts. They were made with fontTools:

```sh
python3 -c "from fontTools.ttLib import TTFont; from fontTools.varLib.instancer import instantiateVariableFont as i; f=TTFont('src/fonts/instrument-sans.woff2'); f.flavor=None; i(f, {'wght': 600, 'wdth': 84}).save('src/fonts/og/instrument-sans-600-84.ttf')"
```

## CI

GitHub Actions, every action pinned to a commit SHA:

- `ci.yml`: typecheck, lint, format check, unit tests, preview build, browser tests, Lighthouse. A second job builds and tests the production version.
- `links.yml`: external links checked weekly with lychee.
