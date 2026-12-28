import localFont from 'next/font/local';

/** Headlines. Variable in weight and optical size; the site only uses 300. */
export const fraunces = localFont({
  src: '../fonts/fraunces.woff2',
  variable: '--font-fraunces',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

/** Text, labels, menus and buttons. */
export const figtree = localFont({
  src: '../fonts/figtree.woff2',
  variable: '--font-figtree',
  weight: '300 900',
  display: 'swap',
});

/** The wordmark only. The boards draw it in Jost; Outfit is the closest we hold. */
export const outfit = localFont({
  src: '../fonts/outfit.woff2',
  variable: '--font-outfit',
  weight: '100 900',
  display: 'swap',
});
