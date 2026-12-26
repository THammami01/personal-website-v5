import type { MetadataRoute } from 'next';
import { locales, pathOf, type Route } from '@/i18n/locales';
import { getCaseStudies } from '@/lib/case-studies';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const studies = await getCaseStudies('en');
  const routes: Route[] = [
    { page: 'home' },
    ...studies.map((study): Route => ({ page: 'work', slug: study.frontmatter.slug })),
    { page: 'cv' },
    { page: 'privacy' },
  ];
  const url = (path: string) => new URL(path, site.url).href;
  return routes.flatMap((route) =>
    locales.map((locale) => ({
      url: url(pathOf(locale, route)),
      alternates: { languages: { en: url(pathOf('en', route)), de: url(pathOf('de', route)) } },
    })),
  );
}
