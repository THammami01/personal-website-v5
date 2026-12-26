/**
 * Sections of the home page that show "In progress" for now. Remove a name to show its content
 * again. While `work` is listed, a production build has no case study pages (next.config.ts).
 */
export const inProgress: ReadonlySet<'work' | 'howIWork'> = new Set(['work', 'howIWork']);
