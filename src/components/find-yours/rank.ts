import type { World } from '@/content/worlds';

export type Tags = World['tags'];

/**
 * Best match first. One point for each answer a scent shares; between equals,
 * the one that shares the last answer ("What do they do?"); then the order
 * they came in, which is the store's.
 */
export function rank<T extends { tags: Tags }>(scents: readonly T[], answers: Tags): T[] {
  const score = ({ tags }: T) =>
    Number(tags.where === answers.where) +
    Number(tags.who === answers.who) +
    Number(tags.what === answers.what);
  const last = ({ tags }: T) => Number(tags.what === answers.what);
  // Array.prototype.sort is stable, so equals keep their order.
  return [...scents].sort((a, b) => score(b) - score(a) || last(b) - last(a));
}
