import { WORLDS } from '@/content/worlds';
import { Curtain } from './Curtain';

/** The colour each page opens on. A scent's comes from worlds.ts. */
const GROUNDS: Record<string, string> = {
  '/': '#2a1318',
  '/shop': WORLDS['hors-la-regle']?.ground ?? 'var(--brand-plum)',
  '/find-yours': 'var(--brand-ochre)',
  '/journal/what-hundreds-of-perfumes-taught-us': 'var(--brand-ochre)',
  '/journal/how-to-leave-a-room': 'var(--brand-plum)',
  '/request-access': '#14110f',
  '/products/*': 'var(--brand-plum)',
  '*': 'var(--brand-paper)',
  ...Object.fromEntries(Object.entries(WORLDS).map(([slug, w]) => [`/products/${slug}`, w.ground])),
};

/** Once, in the layout: the next page's colour arrives before the page does. */
export function WorldCurtain() {
  return <Curtain grounds={GROUNDS} />;
}
