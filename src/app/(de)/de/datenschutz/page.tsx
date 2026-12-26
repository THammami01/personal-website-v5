import type { Metadata } from 'next';
import { meta } from '@/i18n/meta';
import { pageMetadata } from '@/lib/metadata';
import { LegalView } from '@/views/legal-view';

export const metadata: Metadata = pageMetadata({
  locale: 'de',
  route: { page: 'privacy' },
  ...meta.de.privacy,
});

export default function Page() {
  return <LegalView locale="de" />;
}
