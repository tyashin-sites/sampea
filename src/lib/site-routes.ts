/**
 * SINGLE SOURCE OF TRUTH for the indexable URL tree. Written by Tyashin
 * Website Studio from the finished route tree; /sitemap-pages.xml renders it.
 * Blog posts are platform-owned and live in the platform's content sitemap.
 */
export type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';

export interface SiteRoute {
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
  lastModified?: string;
}

const STATIC_ROUTES: SiteRoute[] = [
  { path: "/", priority: 1.0, changeFrequency: 'weekly' },
  { path: "/about", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/contact", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/faq", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/find-yours", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/journal", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/privacy", priority: 0.2, changeFrequency: 'yearly' },
  { path: "/request-access", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/shop", priority: 0.8, changeFrequency: 'monthly' },
  { path: "/terms", priority: 0.2, changeFrequency: 'yearly' },
  { path: "/the-bottle", priority: 0.8, changeFrequency: 'monthly' },
];

export function getSiteRoutes(): SiteRoute[] {
  return STATIC_ROUTES;
}
