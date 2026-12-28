import type { ReactNode } from 'react';
import { FilmHero, PictureHero } from '@/components/site/Hero';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import { storePhoto, storeWords, type Scent } from '@/content/scents';
import { cn } from '@/lib/utils';
import s from './scent.module.css';

/** The first screen's button: the phone bar waits for it to leave. */
export const HERO_ACTION = 'hero-action';

/** The scent's own world, or its store photograph on house plum until it has one. */
export function ScentHero({ scent, action }: { scent: Scent; action: string }) {
  const { world, name } = scent;
  const header = <SiteHeader current="/shop" />;
  const words = (line: string): ReactNode => (
    <>
      <h1 className="t-name md:max-w-[4.7em]">{name}</h1>
      {line && <p className="t-lead md:max-w-[420px] md:leading-[38px]">{line}</p>}
      <Button href="#ask" id={HERO_ACTION}>
        {action}
      </Button>
    </>
  );

  if (!world) {
    const photo = storePhoto(scent);
    return (
      <Section ground="plum" bleed className="flex flex-col md:min-h-[min(100svh,880px)]">
        {header}
        <div className="flex flex-col gap-12 px-margin pt-10 pb-[72px] md:flex-row md:justify-between md:gap-[6%] md:pt-[88px]">
          <div className="flex flex-col items-start gap-5 md:flex-[1_1_620px] md:gap-8">
            {words(storeWords(scent))}
          </div>
          {photo && (
            // Whole, whatever its shape: the bottle is never cropped.
            <div className="aspect-[4/5] md:max-w-[480px] md:flex-[0_1_40%]">
              <Photo
                picture={{ src: photo, alt: `The Sampéa bottle, for ${name}.` }}
                sizes="(min-width: 768px) 40vw, 100vw"
                priority
                className="object-contain object-top"
              />
            </div>
          )}
        </div>
      </Section>
    );
  }

  const { deepMenu, ...hero } = world.hero;
  const light = cn(hero.on === 'ink' && s.light, deepMenu && s.deep);
  const shared = { ...hero, align: 'top', phone: 'full', header } as const;
  if (world.film)
    return (
      <FilmHero
        {...shared}
        className={light}
        film={world.film}
        alt={world.picture.alt}
        focus={world.picture.focus}
        focusPhone={world.picture.focusPhone}
      >
        {words(world.line)}
      </FilmHero>
    );
  return (
    <PictureHero {...shared} picture={world.picture} className={cn(s.drift, light)}>
      {words(world.line)}
    </PictureHero>
  );
}
