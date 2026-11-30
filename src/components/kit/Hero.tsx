import { CtaLink, type CtaProps } from './CtaLink';
import { Placeholder, type ImageBrief } from './Placeholder';

export interface HeroProps {
  /** split: copy left, media right · centered: copy centred, no media ·
   *  editorial: oversized headline, facts strip · stacked: copy over media ·
   *  immersive: full-bleed photo, copy set on it (the luxury style's home hero) */
  variant: 'split' | 'centered' | 'editorial' | 'stacked' | 'immersive';
  eyebrow?: string;
  headline: string;
  sub?: string;
  primaryCta?: CtaProps;
  secondaryCta?: CtaProps;
  image?: ImageBrief;
  /** Short proof points shown under the CTAs ("Since 1998", "Same-day quotes"). */
  facts?: string[];
}

function Ctas({
  primaryCta,
  secondaryCta,
  center,
}: Pick<HeroProps, 'primaryCta' | 'secondaryCta'> & { center?: boolean }) {
  if (!primaryCta && !secondaryCta) return null;
  return (
    <div
      className={`reveal mt-9 flex flex-col gap-3 sm:flex-row ${center ? 'justify-center' : ''}`}
      style={{ animationDelay: '200ms' }}
    >
      {primaryCta ? <CtaLink cta={primaryCta} className="px-7 py-4 text-base" /> : null}
      {secondaryCta ? (
        <CtaLink cta={secondaryCta} variant="ghost" className="px-7 py-4 text-base" />
      ) : null}
    </div>
  );
}

function Facts({ facts, center }: { facts?: string[]; center?: boolean }) {
  if (!facts?.length) return null;
  return (
    <ul
      className={`reveal text-muted mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm ${center ? 'justify-center' : ''}`}
      style={{ animationDelay: '280ms' }}
    >
      {facts.map((f) => (
        <li key={f} className="flex items-center gap-2">
          <span className="bg-accent h-1.5 w-1.5 rounded-full" aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

export function Hero(props: HeroProps) {
  const { variant, eyebrow, headline, sub, image } = props;

  // Full-bleed photo with the copy on a bottom scrim. The frame has a fixed
  // height (svh) so the photo never shifts layout (CLS law); the photo loads
  // eagerly at high priority (LCP law); the scrim keeps text at AA contrast.
  if (variant === 'immersive' && image) {
    // Phones get the whole photo first, then the copy: a landscape photo
    // cropped to a portrait full-bleed frame zooms into one detail (on
    // Sampéa, the cap the counsel hold keeps out of close-ups) and puts copy
    // over the busiest part. md+ is full-bleed with the copy on a scrim.
    //
    // A photo whose subject sits to one side (focus left/right) keeps that
    // side clear: the copy takes the opposite 40%, and the frame is short
    // and wide (about 46vw) so a wide photo is not cropped down to its
    // subject (a 2400×810 render in an 86svh frame showed only the bottle,
    // with the headline on top of it: Sampéa, 2026-11-30). "On the right"
    // rarely means against the edge, so the crop is anchored three quarters
    // of the way across, not at the edge. This needs room, so it starts at
    // lg; below it the photo sits above the copy, as on phones.
    const side = image.focus === 'left' || image.focus === 'right' ? image.focus : null;
    const copySide = side === 'right' ? 'left' : side === 'left' ? 'right' : undefined;
    const L = side
      ? {
          media: 'relative lg:absolute lg:inset-0 lg:-z-10',
          photo: 'aspect-video w-full rounded-none lg:absolute lg:inset-0 lg:aspect-auto lg:h-full',
          img: side === 'right' ? 'lg:object-[75%_50%]' : 'lg:object-[25%_50%]',
          scrim: 'hero-immersive-scrim absolute inset-0 hidden lg:block',
          frame:
            'container-x flex flex-col justify-end pb-14 pt-10 lg:min-h-[min(86svh,46vw)] lg:justify-center lg:py-16',
          copy:
            side === 'left' ? 'max-w-3xl lg:ml-auto lg:max-w-[40%]' : 'max-w-3xl lg:max-w-[40%]',
        }
      : {
          media: 'relative md:absolute md:inset-0 md:-z-10',
          photo: 'aspect-video w-full rounded-none md:absolute md:inset-0 md:aspect-auto md:h-full',
          img: undefined,
          scrim: 'hero-immersive-scrim absolute inset-0 hidden md:block',
          frame:
            'container-x flex flex-col justify-end pb-14 pt-10 md:min-h-[86svh] md:pb-24 md:pt-40',
          copy: 'max-w-3xl',
        };
    return (
      <section
        className="hero-immersive on-dark ink relative isolate overflow-hidden"
        data-focus={side ?? undefined}
      >
        <div className={L.media}>
          <Placeholder
            image={image}
            priority
            className={L.photo}
            imgClassName={L.img}
            sizes="100vw"
          />
          <div className={L.scrim} data-copy={copySide} aria-hidden />
        </div>
        <div className={L.frame}>
          <div className={L.copy}>
            {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
            <h1 className="tt-display reveal" style={{ animationDelay: '80ms' }}>
              {headline}
            </h1>
            {sub ? (
              <p className="lead reveal mt-6" style={{ animationDelay: '140ms' }}>
                {sub}
              </p>
            ) : null}
            <Ctas {...props} />
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'centered') {
    return (
      <section className="section relative overflow-hidden">
        <div className="container-x text-center">
          {eyebrow ? <p className="eyebrow eyebrow-center reveal">{eyebrow}</p> : null}
          <h1 className="tt-display reveal mx-auto max-w-4xl" style={{ animationDelay: '80ms' }}>
            {headline}
          </h1>
          {sub ? (
            <p className="lead reveal mx-auto mt-6" style={{ animationDelay: '140ms' }}>
              {sub}
            </p>
          ) : null}
          <Ctas {...props} center />
          <Facts facts={props.facts} center />
        </div>
      </section>
    );
  }

  if (variant === 'editorial') {
    return (
      <section className="section relative overflow-hidden">
        <div className="container-x">
          {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
          <h1 className="tt-display reveal max-w-5xl" style={{ animationDelay: '80ms' }}>
            {headline}
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              {sub ? (
                <p className="lead reveal" style={{ animationDelay: '140ms' }}>
                  {sub}
                </p>
              ) : null}
              <Ctas {...props} />
              <Facts facts={props.facts} />
            </div>
            {image ? (
              <div className="reveal lg:col-span-7" style={{ animationDelay: '220ms' }}>
                <Placeholder image={image} priority />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 'stacked') {
    return (
      <section className="section relative overflow-hidden pb-0">
        <div className="container-x">
          <div className="max-w-3xl">
            {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
            <h1 className="tt-display reveal" style={{ animationDelay: '80ms' }}>
              {headline}
            </h1>
            {sub ? (
              <p className="lead reveal mt-6" style={{ animationDelay: '140ms' }}>
                {sub}
              </p>
            ) : null}
            <Ctas {...props} />
            <Facts facts={props.facts} />
          </div>
          {image ? (
            <div className="reveal mt-14" style={{ animationDelay: '260ms' }}>
              <Placeholder
                image={{ ...image, aspect: 'wide' }}
                priority
                sizes="(min-width: 1216px) 1216px, 100vw"
              />
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className="section relative overflow-hidden">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {eyebrow ? <p className="eyebrow reveal">{eyebrow}</p> : null}
          <h1 className="tt-display reveal" style={{ animationDelay: '80ms' }}>
            {headline}
          </h1>
          {sub ? (
            <p className="lead reveal mt-6" style={{ animationDelay: '140ms' }}>
              {sub}
            </p>
          ) : null}
          <Ctas {...props} />
          <Facts facts={props.facts} />
        </div>
        <div className="reveal lg:col-span-6" style={{ animationDelay: '220ms' }}>
          {image ? (
            <Placeholder image={image} priority />
          ) : (
            <div className="placeholder aspect-[4/3]" aria-hidden />
          )}
        </div>
      </div>
    </section>
  );
}
