export const locales = ['en', 'de'] as const;
export type Locale = (typeof locales)[number];

/** A value in both languages. */
export type Localized<T> = Record<Locale, T>;

export type Route = { page: 'home' | 'cv' | 'privacy' } | { page: 'work'; slug: string };

const fixed = {
  en: { home: '/', cv: '/cv/', privacy: '/privacy/' },
  de: { home: '/de/', cv: '/de/cv/', privacy: '/de/datenschutz/' },
} as const satisfies Localized<Record<string, string>>;

/** The path of a route in a language. Paths end with a slash (static export with trailingSlash). */
export function pathOf(locale: Locale, route: Route): string {
  if (route.page === 'work') return `${locale === 'de' ? '/de' : ''}/work/${route.slug}/`;
  return fixed[locale][route.page];
}

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'de' : 'en');
