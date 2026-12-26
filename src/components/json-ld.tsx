import { pathOf, type Locale } from '@/i18n/locales';
import { site } from '@/lib/site';

/** ProfilePage with the Person as its main entity, for search engines and AI assistants. */
export function personJsonLd(locale: Locale) {
  const url = new URL(pathOf(locale, { page: 'home' }), site.url).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      '@id': `${site.url}/#person`,
      name: site.name,
      jobTitle: locale === 'de' ? 'Full-Stack-Entwickler' : 'Full-stack engineer',
      email: `mailto:${site.email}`,
      url: site.url,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'DE' },
      knowsLanguage: ['en', 'fr', 'ar', 'de'],
      sameAs: [site.github.url, site.linkedin.url],
    },
  };
}

export function JsonLd({ data }: { data: object }) {
  // JSON.stringify output is safe in a script element once "<" is escaped.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
