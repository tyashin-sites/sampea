/**
 * The collection's colour fields come in six brand tones (base.css
 * `.showcase-tone`, data-tone 0 to 5). No imports: read by tests as is.
 */
export const TONES = 6;

/**
 * Which tone a product's field takes (0 to 5): the one the owner picked in
 * the product editor (stored 1 to 6), else the tone of its place in the
 * collection, so tones are spaced evenly in the owner's order. A tone is
 * never chosen from a product's name or description: a colour picked that
 * way would read as a claim about the product.
 */
export function toneOf(product: { tone?: number | null }, place: number): number {
  const own = product.tone;
  return typeof own === 'number' && Number.isInteger(own) && own >= 1 && own <= TONES
    ? own - 1
    : ((place % TONES) + TONES) % TONES;
}
