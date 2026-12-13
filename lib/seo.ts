import type { Metadata } from 'next';
import { SITE } from './site';

type Input = { title: string; description: string; path: string; noindex?: boolean; type?: 'website' | 'article' };

/** Builds the full metadata block (title, description, canonical, Open Graph, Twitter) for a page. */
export function pageMeta({ title, description, path, noindex, type = 'website' }: Input): Metadata {
  const url = path === '/' ? '/' : path.replace(/\/?$/, '/');
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      siteName: SITE.name,
      locale: 'en_IN',
      title,
      description,
      url,
      images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Aeverion: building value across the real estate journey' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  };
}

/** Renders a JSON-LD object as the string for a <script type="application/ld+json"> tag. */
export const ld = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');
