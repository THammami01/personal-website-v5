import type { MetadataRoute } from 'next';
import { isProduction } from '@/lib/env';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

/** Preview builds ask crawlers to stay away; production allows everything. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: isProduction ? { userAgent: '*', allow: '/' } : { userAgent: '*', disallow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
