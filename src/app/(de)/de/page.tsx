import type { Metadata } from 'next';
import { meta } from '@/i18n/meta';
import { pageMetadata } from '@/lib/metadata';
import { HomeView } from '@/views/home-view';

export const metadata: Metadata = pageMetadata({
  locale: 'de',
  route: { page: 'home' },
  ...meta.de.home,
});

export default function Page() {
  return <HomeView locale="de" />;
}
