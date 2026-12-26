import type { ReactNode } from 'react';
import { cvFiles } from '@/content/cv';
import type { Locale } from '@/i18n/locales';

/** A link to a CV PDF, or a disabled button until that PDF exists. */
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
  if (file.status === 'placeholder') {
    return (
      <button type="button" disabled className={className}>
        {children}
      </button>
    );
  }
  return (
    <a href={file.href} className={className} type="application/pdf" hrefLang={cv}>
      {children}
    </a>
  );
}
