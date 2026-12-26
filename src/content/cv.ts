import type { Locale } from '@/i18n/locales';

/**
 * The two CV files. `status: 'placeholder'` marks the one-page stand-ins from Step 2;
 * the production build fails while either is still a placeholder (see <CvLink>).
 */
export const cvFiles: Record<Locale, { href: string; status: 'placeholder' | 'final' }> = {
  en: { href: '/cv/tarek-hammami-cv-en.pdf', status: 'placeholder' },
  de: { href: '/cv/tarek-hammami-lebenslauf-de.pdf', status: 'placeholder' },
};
