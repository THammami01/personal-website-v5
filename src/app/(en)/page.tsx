import type { Metadata } from 'next';
import { meta } from '@/i18n/meta';
import { pageMetadata } from '@/lib/metadata';
import { HomeView } from '@/views/home-view';

export const metadata: Metadata = pageMetadata({
  locale: 'en',
  route: { page: 'home' },
  ...meta.en.home,
});

export default function Page() {
  return <HomeView locale="en" />;
}
