import type { ReactNode } from 'react';
import { cvFiles } from '@/content/cv';
import type { Locale } from '@/i18n/locales';
import { isProduction } from '@/lib/env';

/** A link to a CV PDF. Fails the production build while that PDF is still the placeholder. */
export function CvLink({
  cv,
  className,
  children,
}: {
  cv: Locale;
  className?: string;
  children: ReactNode;
}) {
  const file = cvFiles[cv];
  if (isProduction && file.status === 'placeholder') {
    throw new Error(`The ${cv} CV is still the placeholder PDF (src/content/cv.ts)`);
  }
  return (
    <a href={file.href} className={className} type="application/pdf" hrefLang={cv}>
      {children}
    </a>
  );
}
