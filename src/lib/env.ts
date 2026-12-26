/**
 * Build target. `preview` (the default) shows placeholders, visibly labelled.
 * `production` fails the build when a placeholder would reach a page and hides
 * case studies that are not published and confidentiality-reviewed.
 */
export const siteEnv: 'preview' | 'production' =
  process.env.SITE_ENV === 'production' ? 'production' : 'preview';

export const isProduction = siteEnv === 'production';
