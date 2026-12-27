import type { ReactNode } from 'react';
import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

interface ExternalLinkProps {
  href: string;
  locale: Locale;
  className?: string;
  children: ReactNode;
}

/** A link that leaves the site: an arrow shows it, and screen readers hear it. */
export function ExternalLink({ href, locale, className, children }: ExternalLinkProps) {
  return (
    <a href={href} className={className}>
      {children}
      {/* The word joiner and nowrap keep the arrow on the line of the last word. Copied text leaves
          both out. */}
      <span aria-hidden="true" className="whitespace-nowrap select-none">
        {'\u2060'}
        <svg
          viewBox="0 0 10 10"
          fill="none"
          stroke="currentColor"
          className="mr-[0.15em] ml-[0.3em] inline size-[0.6em] stroke-[1.4] align-baseline in-[.btn]:mr-0 in-[.btn]:stroke-2"
        >
          <path d="M1 9 9 1M2.5 1H9v6.5" />
        </svg>
      </span>
      <span className="sr-only select-none">{` (${ui[locale].externalLink})`}</span>
    </a>
  );
}
