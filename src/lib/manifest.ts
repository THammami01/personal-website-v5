import { meta } from '@/i18n/meta';
import { pathOf, type Locale } from '@/i18n/locales';
import { site } from './site';

/**
 * Makes the site installable. Each language has its own manifest, so that the installed app opens
 * in the language it was installed from.
 */
export function manifest(locale: Locale): Response {
  const home = pathOf(locale, { page: 'home' });
  const icon = (src: string, size: number, purpose: 'any' | 'maskable') => ({
    src,
    sizes: `${size}x${size}`,
    type: 'image/png',
    purpose,
  });
  return Response.json({
    id: home,
    name: site.name,
    description: meta[locale].home.description,
    lang: locale,
    start_url: home,
    // Both languages belong to the app, so switching the language stays inside it.
    scope: '/',
    display: 'standalone',
    // No theme_color: it is one fixed colour, but the page can be light or dark.
    background_color: '#ffffff',
    icons: [
      icon('/icon.png', 192, 'any'),
      icon('/icons/app-512.png', 512, 'any'),
      icon('/icons/maskable-512.png', 512, 'maskable'),
    ],
  });
}
