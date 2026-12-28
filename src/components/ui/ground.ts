import type { CSSProperties } from 'react';

export type HouseGround = 'ink' | 'cream' | 'plum' | 'ochre';
/** A scent's own colour, as worlds.ts holds it. */
export interface WorldGround {
  ground: string;
  on: 'cream' | 'ink';
}
export type Ground = HouseGround | WorldGround;

const ON: Record<HouseGround, 'cream' | 'ink'> = {
  ink: 'cream',
  plum: 'cream',
  cream: 'ink',
  ochre: 'ink',
};

/**
 * The class and style that put an element on a ground: its colour, the text
 * colour on it, and what buttons, links, rules, forms and focus rings use.
 */
export function groundProps(g: Ground): { className: string; style?: CSSProperties } {
  if (typeof g === 'string') return { className: `ground on-${ON[g]} ground-${g}` };
  return { className: `ground on-${g.on}`, style: { '--ground': g.ground } as CSSProperties };
}
