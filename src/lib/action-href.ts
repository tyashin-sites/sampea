/**
 * Where the site's one action lands from a given page. Shared by server and
 * client code, so it imports nothing.
 */
export const ACTION_ANCHOR = 'action';

/**
 * On a product page of a store the action does not leave the page: it lands
 * on that product's own form or buy button (BuyBox carries the anchor).
 * Everywhere else it is the action's own address.
 */
export function actionHref(href: string, store: boolean, pathname: string | null): string {
  return store && pathname?.startsWith('/products/') ? `#${ACTION_ANCHOR}` : href;
}
