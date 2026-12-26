import type { Metadata } from 'next';
import { meta } from '@/i18n/meta';
import { pageMetadata } from '@/lib/metadata';
import { LegalView } from '@/views/legal-view';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  route: { page: 'privacy' },
  ...meta.en.privacy,
});

export default function Page() {
  return <LegalView locale="en" />;
}
