import type { Metadata } from 'next';
import { pathOf, type Locale, type Route } from '@/i18n/locales';
import { ogSize } from './og-size';
import { site } from './site';

interface PageMetadataInput {
  locale: Locale;
  route: Route;
  title: string;
  description: string;
}

/** Title, description, canonical URL, hreflang alternates and web app manifest for a page. */
export function pageMetadata({ locale, route, title, description }: PageMetadataInput): Metadata {
  const canonical = pathOf(locale, route);
  // Case studies have their own card; every other page uses the home card of its language.
  const image =
    route.page === 'work' ? `${canonical}og.png` : `${pathOf(locale, { page: 'home' })}og.png`;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    manifest: `${pathOf(locale, { page: 'home' })}manifest.webmanifest`,
    // Setting one icon here makes Next.js skip app/icon.png, so both are named.
    icons: {
      icon: { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      apple: '/icons/apple-180.png',
    },
    alternates: {
      canonical,
      languages: {
        en: pathOf('en', route),
        de: pathOf('de', route),
        'x-default': pathOf('en', route),
      },
    },
    openGraph: {
      type: route.page === 'work' ? 'article' : route.page === 'home' ? 'profile' : 'website',
      siteName: site.name,
      title,
      description,
      url: canonical,
      locale: locale === 'de' ? 'de_DE' : 'en_US',
      alternateLocale: locale === 'de' ? 'en_US' : 'de_DE',
      images: [{ url: image, width: ogSize.width, height: ogSize.height, alt: title }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
