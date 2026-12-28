import { siteConfig, PRIMARY_CTA } from '@/config/site';
import type { Cta } from '@/lib/site-config';
import { getStoreInfo, isPurchasable } from '@/lib/commerce';

export interface SiteAction {
  cta: Cta;
  /** The action is the store's own (it points at /shop): product pages take it in place. */
  store: boolean;
}

/**
 * The site's ONE action, as the header, the menu, the footer and the phone
 * action bar show it. A site built before its store could sell asks for
 * sign-ups; once the store can take a payment the same button reads as the
 * shop, with no rebuild (same cached store read as the header's cart icon).
 */
export async function getSiteAction(): Promise<SiteAction | null> {
  if (!PRIMARY_CTA) return null;
  const c = siteConfig.commerce;
  const store = Boolean(c?.enabled) && PRIMARY_CTA.href === '/shop';
  if (store && c?.prelaunch && isPurchasable(await getStoreInfo()))
    return { cta: { label: c.shopLabel || 'Shop', href: '/shop' }, store };
  return { cta: PRIMARY_CTA, store };
}
