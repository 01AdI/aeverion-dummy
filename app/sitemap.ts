import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { articles } from '@/content/articles';

export const dynamic = 'force-static';

const PAGES = ['/', '/what-we-do', '/land', '/residential-development', '/our-approach', '/about', '/careers', '/connect'];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => (p === '/' ? SITE.url + '/' : `${SITE.url}${p}/`);
  return [
    ...PAGES.map((p) => ({ url: u(p), changeFrequency: 'monthly' as const, priority: p === '/' ? 1 : 0.8 })),
    // articles only enter the sitemap once their text has been supplied
    ...articles.filter((a) => a.body).map((a) => ({ url: u(`/our-approach/${a.slug}`), changeFrequency: 'yearly' as const, priority: 0.6 })),
  ];
}
