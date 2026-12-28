import type { CSSProperties, ReactNode } from 'react';
import { FilmBackdrop } from '@/components/motion/FilmBackdrop';
import { groundProps, type WorldGround } from '@/components/ui/ground';
import { Photo } from '@/components/ui/Photo';
import type { Picture } from '@/content/worlds';
import { cn } from '@/lib/utils';
import s from './Hero.module.css';

export interface HeroProps extends WorldGround {
  /** `<SiteHeader current="…" />`. */
  header: ReactNode;
  /** The h1, a line and the action. Plain HTML, never animated. */
  children: ReactNode;
  /** How far the picture is pushed right on wide screens. The ground fills the gap. */
  shift?: string;
  /** Height on the 1440 board; it grows with the screen and never passes it. */
  height?: number;
  /** Where the words sit on wide screens. On phones they are always at the bottom. */
  align?: 'bottom' | 'top';
  /**
   * The phone picture. `fade`: the upper part, melting into the ground.
   * `full`: the whole screen, darkened below. Or a height such as '380px',
   * with the words under it.
   */
  phone?: 'fade' | 'full' | `${number}px`;
  /** Replaces the side gradient on wide screens when a picture needs its own. */
  scrim?: string;
  className?: string;
}

const clear = (ground: string, pct: number) =>
  `color-mix(in srgb, ${ground} ${pct}%, transparent)`;

function Frame({
  ground,
  on,
  header,
  children,
  shift = '9%',
  height = 880,
  align = 'bottom',
  phone = 'fade',
  scrim,
  className,
  media,
  lamp,
}: HeroProps & { media: ReactNode; lamp?: string }) {
  const g = groundProps({ ground, on });
  const c = (pct: number) => clear(ground, pct);
  const below = phone !== 'fade' && phone !== 'full';
  const picture = phone === 'fade' ? '71.25%' : phone === 'full' ? '100%' : phone;
  // Percentages of the whole section, so that nothing of the picture shows
  // under the point where it has melted away.
  // A page can bring the ground in stronger behind its menu by setting --menu.
  const menu = (pct: number) => `var(--menu, ${c(pct)} 0%, ${c(0)} 18%)`;
  const phoneScrim = below
    ? `linear-gradient(180deg, ${c(55)} 0, ${c(0)} calc(${phone} * .26), ${c(0)} calc(${phone} * .62), ${ground} ${phone})`
    : phone === 'full'
      ? `linear-gradient(180deg, ${menu(55)}, ${c(0)} 48%, ${c(88)} 86%)`
      : `linear-gradient(180deg, ${c(55)} 0%, ${c(0)} 14%, ${c(0)} 42%, ${ground} 71%)`;
  const vars = {
    ...g.style,
    '--h': `${height}px`,
    '--h-wide': `${((height / 1440) * 100).toFixed(2)}vw`,
    '--h-phone': below ? '844px' : '800px',
    '--shift': shift,
    '--picture': picture,
    '--scrim':
      scrim ??
      `linear-gradient(90deg, ${ground} 0%, ${ground} ${shift}, ${c(58)} calc(${shift} + 15%), ${c(0)} calc(${shift} + 40%)), linear-gradient(180deg, ${menu(50)})`,
    '--scrim-phone': phoneScrim,
    ...(lamp ? { '--lamp': lamp } : {}),
  } as CSSProperties;
  return (
    <section
      style={vars}
      className={cn(
        g.className,
        s.hero,
        align === 'top' && s.top,
        below && s.below,
        className
      )}
    >
      {media}
      <div className={s.header}>{header}</div>
      <div className={s.content}>{children}</div>
    </section>
  );
}

const SIZES = '(min-width: 768px) 100vw, 150vw';

export interface FilmHeroProps extends HeroProps {
  film: { src: string; phone: string; poster: string };
  /** What the film shows. */
  alt: string;
  /** Kept in frame. The same for the poster and the film, so nothing jumps. */
  focus: string;
  focusPhone?: string;
  /** Lamplight that breathes, at this point of the screen: '70% 56%'. */
  lamp?: string;
}

/**
 * A first screen with a silent film. The poster is the page's first picture;
 * the film fades in over it when it can play, and only then do the slow drift
 * and the lamplight start. One button stops all three. Reduced motion, data
 * saver or a failed load: the poster stays.
 */
export function FilmHero({ film, alt, focus, focusPhone, lamp, ...hero }: FilmHeroProps) {
  const vars = {
    '--focus': focus,
    ...(focusPhone ? { '--focus-phone': focusPhone } : {}),
  } as CSSProperties;
  return (
    <Frame
      {...hero}
      lamp={lamp}
      media={
        <>
          <div className={s.media} style={vars}>
            {/* absolute: over the kit's own position, which sits in a lower layer */}
            <FilmBackdrop
              className="absolute! inset-0"
              src={film.src}
              srcMobile={film.phone}
              pauseLabel="Pause the film"
              playLabel="Play the film"
              poster={
                <Photo picture={{ src: film.poster, alt, focus, focusPhone }} sizes={SIZES} priority />
              }
            />
          </div>
          <div aria-hidden="true" className={s.scrim} />
          {lamp && <div aria-hidden="true" className={s.lamp} />}
          <FilmTag />
        </>
      }
    />
  );
}

export interface PictureHeroProps extends HeroProps {
  picture: Picture;
}

/** The same first screen with a photograph, still. */
export function PictureHero({ picture, ...hero }: PictureHeroProps) {
  const vars = {
    '--focus': picture.focus,
    ...(picture.focusPhone ? { '--focus-phone': picture.focusPhone } : {}),
  } as CSSProperties;
  return (
    <Frame
      {...hero}
      media={
        <div className={s.media} style={vars}>
          <Photo picture={picture} sizes={SIZES} priority />
          {/* Beside the picture, so the platform's tag lands on top of it. */}
          <div aria-hidden="true" className={s.scrim} />
        </div>
      }
    />
  );
}

/** The platform tags photographs itself but not films: this is its tag, by hand. */
export function FilmTag() {
  return <span className="film-tag">AI-generated</span>;
}
