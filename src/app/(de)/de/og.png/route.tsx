import { home } from '@/content/home';
import { ogImage } from '@/lib/og-image';

// A route handler instead of opengraph-image.tsx, so the exported file keeps its .png
// extension and any static host serves it as an image.
export const dynamic = 'force-static';

export function GET() {
  const hero = home.de.hero;
  return ogImage({ title: `${hero.first} ${hero.last}`, line: hero.role });
}
