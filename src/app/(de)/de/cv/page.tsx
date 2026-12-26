import type { Metadata } from 'next';
import { meta } from '@/i18n/meta';
import { pageMetadata } from '@/lib/metadata';
import { CvView } from '@/views/cv-view';

export const metadata: Metadata = pageMetadata({
  locale: 'de',
  route: { page: 'cv' },
  ...meta.de.cv,
});

export default function Page() {
  return <CvView locale="de" />;
}
