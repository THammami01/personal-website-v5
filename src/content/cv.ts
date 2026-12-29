import type { Locale } from '@/i18n/locales';

/**
 * The two CV files. While a CV is a placeholder, its buttons are disabled (see <CvLink>).
 * The PDFs are not in the repo: they are in Vercel Blob, and `vercel.json` serves them at these
 * addresses. To update one, replace the file there under the same name.
 */
export const cvFiles: Record<Locale, { href: string; status: 'placeholder' | 'final' }> = {
  en: { href: '/cv/tarek-hammami-cv-en.pdf', status: 'final' },
  de: { href: '/cv/tarek-hammami-lebenslauf-de.pdf', status: 'final' },
};
