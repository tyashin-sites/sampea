/**
 * The one place where the live store meets our writing. Names and addresses
 * are cleaned here ("SAMPÉA · 03 · APRÈS SON PASSAGE" reads "Après son
 * passage", /products/apres-son-passage) and nowhere else; the store itself is
 * left as it is. Server only.
 */
import { cache } from 'react';
import {
  getCollection,
  getProduct,
  plainText,
  primaryImage,
  type StoreProduct,
} from '@/lib/commerce';
import { WORLDS, type World } from './worlds';

export interface Scent {
  /** Clean address part: apres-son-passage. */
  slug: string;
  /** The store's own slug, needed to read or buy the product. */
  storeSlug: string;
  /** Après son passage. */
  name: string;
  /** /products/apres-son-passage */
  path: string;
  /** null for a scent that has no entry in worlds.ts yet. */
  world: World | null;
  product: StoreProduct;
}

/** "SAMPÉA · 03 · APRÈS SON PASSAGE" → "Après son passage". */
export function displayName(storeName: string): string {
  const bare = storeName
    .replace(/^\s*samp[ée]a\s*[·\-–|:]\s*/i, '')
    .replace(/^\s*\d+\s*[·\-–|:.]\s*/, '')
    .trim();
  const lower = bare.toLocaleLowerCase('fr');
  return lower.charAt(0).toLocaleUpperCase('fr') + lower.slice(1);
}

/** "sampea-03-apres-son-passage" → "apres-son-passage". */
export function cleanSlug(storeSlug: string): string {
  return storeSlug.replace(/^sampea-/, '').replace(/^\d+-/, '');
}

function toScent(product: StoreProduct): Scent {
  const slug = cleanSlug(product.slug);
  return {
    slug,
    storeSlug: product.slug,
    name: displayName(product.name),
    path: `/products/${slug}`,
    world: WORLDS[slug] ?? null,
    product,
  };
}

/** Every live scent, in the owner's order. Empty when the store cannot be read. */
export const getScents = cache(async (): Promise<Scent[]> => {
  const { products } = await getCollection();
  return products.map(toScent);
});

/** Live scents that have a world, as a map by clean slug. */
export async function getScentMap(): Promise<Map<string, Scent>> {
  return new Map((await getScents()).map((s) => [s.slug, s]));
}

export type ScentLookup =
  | { status: 'found'; scent: Scent }
  /** An old address (/products/sampea-03-…) of a live scent: redirect for good. */
  | { status: 'moved'; path: string }
  | { status: 'missing' }
  | { status: 'error' };

export const findScent = cache(async (param: string): Promise<ScentLookup> => {
  const asked = param.toLowerCase();
  const scents = await getScents();
  const hit = scents.find((s) => s.slug === asked);
  if (hit) return { status: 'found', scent: hit };
  const old = scents.find((s) => s.storeSlug === asked || s.slug === cleanSlug(asked));
  if (old) return { status: 'moved', path: old.path };
  // Not in the list we could read: ask the store itself before saying no.
  const direct = await getProduct(asked);
  if (direct.status === 'found') {
    const scent = toScent(direct.product);
    return scent.slug === asked
      ? { status: 'found', scent }
      : { status: 'moved', path: scent.path };
  }
  if (direct.status === 'missing' && scents.length) return { status: 'missing' };
  return direct.status === 'missing' && !WORLDS[asked]
    ? { status: 'missing' }
    : { status: 'error' };
});

/** The one line a scent without a world has: the store's short description. */
export function storeWords(scent: Scent): string {
  return plainText(scent.product.shortDescription || '').trim();
}

/** The store's own photograph of a scent without a world, or null. */
export function storePhoto(scent: Scent): string | null {
  return primaryImage(scent.product)?.url ?? null;
}
