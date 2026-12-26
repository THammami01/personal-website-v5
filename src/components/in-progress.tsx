import type { Locale } from '@/i18n/locales';
import { ui } from '@/i18n/ui';

/** Stands in for content that is not ready yet. Unlike <Placeholder>, it may be public. */
export function InProgress({ locale, className = '' }: { locale: Locale; className?: string }) {
  return <p className={`text-lead text-ink-2 ${className}`.trim()}>{ui[locale].inProgress}</p>;
}
