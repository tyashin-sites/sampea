import { storePhoto, storeWords, type Scent } from '@/content/scents';
import type { On, Picture } from '@/content/worlds';

export interface LingerItem {
  slug: string;
  name: string;
  href: string;
  turn: string;
  ground: string;
  on: On;
  picture: Picture | null;
}

/** What the linger needs of a scent. One without a world gets house plum and its store photo. */
export function lingerItem(scent: Scent): LingerItem {
  const { slug, name, path: href, world } = scent;
  if (world)
    return {
      slug,
      name,
      href,
      turn: world.turn,
      ground: world.ground,
      on: world.on,
      picture: world.picture,
    };
  const photo = storePhoto(scent);
  return {
    slug,
    name,
    href,
    turn: storeWords(scent),
    ground: '#4a2a3f',
    on: 'cream',
    picture: photo ? { src: photo, alt: `The Sampéa bottle, ${name}`, focus: '50% 50%' } : null,
  };
}
