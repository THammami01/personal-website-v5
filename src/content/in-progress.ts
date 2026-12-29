/**
 * Sections of the home page that show "In progress" for now. Remove a name to show its content
 * again. `work` applies to production builds only: they have no case study pages (next.config.ts),
 * while development and preview builds show the case studies with their placeholders.
 */
export const inProgress: ReadonlySet<'work' | 'howIWork'> = new Set(['work', 'howIWork']);

/**
 * Rows of Selected work that are hidden for now, in every build: case studies by their slug, and
 * the side projects. Remove a name to show the row, the page and its links again.
 */
export const hiddenWork: ReadonlySet<string> = new Set([
  'race-engineering-tools',
  'upwork-top-rated-plus',
  'side-projects',
]);
