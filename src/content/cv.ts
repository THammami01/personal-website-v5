import type { Locale } from '@/i18n/locales';

/**
 * The two CV files. While a CV is a placeholder, its buttons are disabled (see <CvLink>).
 * To publish it, put the PDF at this address in `public` and set the status to `final`.
 */
export const cvFiles: Record<Locale, { href: string; status: 'placeholder' | 'final' }> = {
  en: { href: '/cv/tarek-hammami-cv-en.pdf', status: 'placeholder' },
  de: { href: '/cv/tarek-hammami-lebenslauf-de.pdf', status: 'placeholder' },
};
