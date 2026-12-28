import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { HOME_FILM } from '@/content/media';
import { optimizedSrc } from '@/lib/img';

/** ONE canonical host (addendum §3c). Every canonical, OG URL, JSON-LD @id and the sitemap derive from here. */
export const SITE_URL = (process.env.SITE_URL ?? `https://${siteConfig.domain}`).replace(
  /\/+$/,
  ''
);

export const SITE = {
  name: siteConfig.name,
  locale: siteConfig.locale,
  /** What a shared link shows unless the page has its own: the home film's first frame. */
  defaultOgImage: optimizedSrc(HOME_FILM.poster, 1200),
} as const;

export function siteUrl(path = '/'): string {
  const p = path === '/' ? '' : `/${path.replace(/^\/+/, '')}`;
  return `${SITE_URL}${p}`;
}

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string[];
};

/** The one helper every page's metadata routes through (addendum §3a). */
export function pageMetadata(opts: PageMeta): Metadata {
  const url = siteUrl(opts.path);
  const image = opts.image || SITE.defaultOgImage;
  // Essay pictures come in any shape, so their size is left for the reader to find.
  const size =
    opts.image && opts.type === 'article'
      ? {}
      : { width: 1200, height: opts.image ? 630 : 797 };
  return {
    title: opts.title,
    description: opts.description,
    ...(opts.keywords ? { keywords: opts.keywords } : {}),
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type || 'website',
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      title: opts.title,
      description: opts.description,
      images: [{ url: image, ...size }],
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
      images: [image],
    },
  };
}
