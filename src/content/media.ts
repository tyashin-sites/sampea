/**
 * The pictures and films that belong to the house and not to one scent.
 * (Everything about a scent is in worlds.ts.) The people pictures are tagged
 * "AI-generated" by the platform itself; films are tagged by <FilmTag />.
 */
import type { Picture } from './worlds';

const AI = 'https://website-api.tyashin.com/api/v1/public/media/ai-images/6af1ee7a2976dd881e839d60';
const LIB = 'https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60';

export const PICTURES = {
  collar: {
    src: `${AI}/1798434445361-793a40be.webp`,
    alt: 'Close view of a man turning up the collar of a charcoal coat at dusk.',
    focus: '60% 40%',
  },
  aboutWindow: {
    src: `${AI}/1798434516145-10c61b22.webp`,
    alt: 'A woman in a cream shirt leans at an open window above a street at dusk.',
    focus: '60% 50%',
  },
  access: {
    src: `${AI}/1798434577819-0d07dd67.webp`,
    alt: 'A woman leans in to say something quietly to a man in glasses, in low light.',
    focus: '60% 50%',
  },
  elevator: {
    src: `${AI}/1798434698600-071ed1b9.webp`,
    alt: 'A man in a camel coat leaves an elevator while a woman inside breathes in.',
    focus: '50% 62%',
  },
} satisfies Record<string, Picture>;

/** The owner's bottle photographs: always whole, never cropped. */
export const BOTTLE = {
  wide: {
    src: `${LIB}/f91b96f78e13bd657e3ed3adeb5ddcd0f92bb73a0dccafe0748ce408ff1ceba6.jpg`,
    alt: 'The Sampéa bottle in warm low light, SAMPÉA and a lotus in gold on clear glass.',
  },
  wordmark: {
    src: `${LIB}/80503cb26fc4d2623ac2f59301a6739bdf30410f648320b695b364f01e984d23.jpg`,
    alt: 'SAMPÉA and a gold lotus on the clear rectangular bottle.',
  },
  base: {
    src: `${LIB}/ac757a69226d252af1b068820249bf6771a48001fa4bfd8e9841707f237edf7e.jpg`,
    alt: 'The heavy clear glass base of the Sampéa bottle.',
  },
} as const;

/** The home page's opening film, with its first frame. */
export const HOME_FILM = {
  src: `${LIB}/ed2a9e7b46c34646c40857a5db7525aece53d0634a5b860cf65773a94b3d8ee2.mp4`,
  phone: `${LIB}/154d5afe20093ca3479b6de82573f3ea6884cddb97f278aa091d4a8c1de35328.mp4`,
  poster: `${LIB}/69195ce608f7c8abebf71f7365150ce07c04d743e7b069e3f160b651a5b002ad.jpg`,
  alt: 'A man at a restaurant table turns to look after a woman in a plum dress who has just walked past.',
};
