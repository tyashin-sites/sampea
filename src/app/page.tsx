import { AccessForm } from '@/components/site/AccessForm';
import { FilmHero } from '@/components/site/Hero';
import { Linger } from '@/components/site/Linger';
import { lingerItem } from '@/components/site/linger-item';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { GoldLine } from '@/components/ui/GoldLine';
import { Photo } from '@/components/ui/Photo';
import { Open, Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { siteConfig } from '@/config/site';
import { BOTTLE, HOME_FILM, PICTURES } from '@/content/media';
import { getScentMap } from '@/content/scents';
import { HOME_ROOM, HOME_WORLDS, type What } from '@/content/worlds';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Sampéa | A perfume house',
  description: siteConfig.description,
  path: '/',
});

const ANSWERS: { then: What; label: string }[] = [
  { then: 'ask', label: 'They ask.' },
  { then: 'quiet', label: 'They go quiet.' },
  { then: 'closer', label: 'They come closer.' },
];

/** The approved boards: .tyashin/designs/home*.webp. The phone board has less copy. */
export default async function Home() {
  const scents = await getScentMap();
  const room = scents.get(HOME_ROOM.slug);
  const world = room?.world;
  const items = HOME_WORLDS.flatMap((slug) => {
    const scent = scents.get(slug);
    return scent ? [lingerItem(scent)] : [];
  });

  return (
    <>
      <FilmHero
        film={HOME_FILM}
        alt={HOME_FILM.alt}
        focus="62% 50%"
        focusPhone="60% 50%"
        ground="#2a1318"
        on="cream"
        lamp="70% 56%"
        header={<SiteHeader />}
      >
        <h1 className="t-hero md:max-w-[5.2em]">They’ll ask you where you bought it.</h1>
        <p className="t-body-lg md:max-w-[360px]">
          A perfume house for anyone who has ever turned to see who just walked past.
        </p>
        <Button href="/request-access">Request access</Button>
      </FilmHero>

      {/* The reason */}
      <Section ground="cream" className="py-[88px] md:pt-[144px] md:pb-[208px]">
        <GoldLine className="hidden md:block" />
        <Rise className="relative flex flex-col gap-6 md:flex-row md:items-start md:gap-[7%]">
          <h2 className="t-h2 md:flex-[1_1_520px]">
            We’ve travelled the whole world. Ask us about it and we’ll start with how it smelled.
          </h2>
          <div className="t-body-lg flex flex-col items-start gap-6 md:max-w-[520px] md:flex-[1_1_380px] md:pt-3">
            <p>
              Everywhere we stopped, we tried what people were wearing. Hundreds of perfumes, and we
              can tell you what’s good and what isn’t about every one.
            </p>
            <p>
              What stayed with us was the people.{' '}
              <span className="hidden md:inline">
                Smell good, and a stranger holds your eye a second longer. Someone in line starts
                talking. And now
              </span>
              <span className="md:hidden">Now</span> and then a person you’ve never met leans over
              and asks where you bought it.
              <span className="md:hidden"> We made Sampéa for that question.</span>
            </p>
            <p className="hidden md:block">We made Sampéa for that question.</p>
            <TextLink href="/about" className="md:mt-1">
              Read our story
            </TextLink>
          </div>
        </Rise>
      </Section>

      {/* Silence */}
      <section className="relative bg-[#2b2530]">
        <Open className="relative h-[488px] md:h-[820px]">
          <Photo
            picture={{ ...PICTURES.collar, focusPhone: '52% 50%' }}
            sizes="(min-width: 768px) max(100vw, 1230px), 732px"
            className="drift"
          />
        </Open>
      </section>

      {/* One room */}
      {room && world && (
        <Section
          ground={{ ground: world.ground, on: world.on }}
          bleed
          className="flex flex-col lg:flex-row"
        >
          <div className="relative h-[520px] md:h-[860px] lg:h-auto lg:min-h-[860px] lg:flex-[999_1_620px]">
            <Open className="absolute inset-0">
              <Photo
                // The crop of this band only; the scent's own page has another shape.
                picture={{ ...world.detail, focus: '50% 60%', focusPhone: '50% 75%' }}
                sizes="(min-width: 1024px) 67vw, 100vw"
                className="max-md:drift"
              />
            </Open>
          </div>
          <Rise className="flex flex-col items-start justify-center gap-6 px-margin pt-14 pb-[88px] md:gap-7 md:py-[120px] lg:flex-[1_1_480px] lg:pl-[clamp(24px,6vw,88px)]">
            <h2 className="t-display text-[46px] leading-[1.1] md:text-[clamp(44px,5.6vw,80px)] md:leading-[1.02]">
              {room.name}
            </h2>
            <p className="t-lead md:max-w-[440px]">{world.heading.join(' ')}</p>
            <p className="t-body hidden md:block md:max-w-[420px]">{HOME_ROOM.text}</p>
            <TextLink href={room.path} gold={world.on === 'cream'}>
              Go in<span className="sr-only">: {room.name}</span>
            </TextLink>
          </Rise>
        </Section>
      )}

      {items.length > 0 && (
        <Linger size="home" items={items} link={{ label: 'See the collection', href: '/shop' }}>
          <p className="t-lead md:max-w-[420px]">Every scent opens a different room.</p>
        </Linger>
      )}

      {/* The bottle: the owner's photographs, whole and still */}
      <Section ground="cream" bleed>
        <Photo
          picture={BOTTLE.wide}
          whole={[1600, 626]}
          sizes="100vw"
          className="hidden bg-[#6d4d5c] md:block"
        />
        <Photo picture={BOTTLE.wordmark} whole={[1600, 1460]} sizes="100vw" className="md:hidden" />
        <Rise className="flex flex-col gap-5 px-margin pt-12 pb-[88px] md:flex-row md:items-start md:gap-[7%] md:pt-[88px] md:pb-[120px]">
          <h2 className="t-h2 md:flex-[1_1_520px]">One bottle for every scent.</h2>
          <div className="t-body flex flex-col items-start gap-5 md:max-w-[520px] md:flex-[1_1_380px] md:pt-2">
            <p>
              30 ml of clear glass on a heavy base
              <span className="hidden md:inline">, with SAMPÉA and a lotus in gold</span>. Inside,
              40% perfume oil.
              <span className="hidden md:inline"> An eau de parfum is typically around 15.</span>
            </p>
            <TextLink href="/the-bottle">Look closer</TextLink>
          </div>
        </Rise>
      </Section>

      {/* The question */}
      <Section ground="ochre" className="py-[88px] md:pt-[136px] md:pb-[128px]">
        <Rise className="flex flex-col gap-6 md:gap-16">
          <h2 className="t-h1 md:max-w-[9.4em]">What should happen after you walk past?</h2>
          <ul className="flex flex-col items-start gap-6 md:flex-row md:flex-wrap md:items-baseline md:gap-x-[72px] md:gap-y-4">
            {ANSWERS.map(({ then, label }) => (
              <li key={then}>
                <Link
                  href={`/find-yours?then=${then}`}
                  className="t-answer block border-b border-current py-1 transition-opacity duration-300 hover:opacity-[.78] md:py-1.5"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Rise>
      </Section>

      {/* Reading */}
      <Section
        ground="cream"
        bleed
        className="flex flex-col md:flex-row md:items-stretch md:gap-[6%] md:py-[144px] md:pl-margin"
      >
        <div className="flex flex-col justify-between gap-[88px] px-margin pt-12 pb-[88px] md:flex-[1_1_464px] md:py-0 md:pr-6 md:pl-0">
          <Rise className="flex flex-col items-start gap-6 md:gap-5">
            <h2 className="t-h2 md:max-w-[9em] md:text-[clamp(40px,4.5vw,64px)] md:leading-[1.08]">
              The elevator after someone leaves it
            </h2>
            <p className="t-body md:max-w-[440px]">
              You get in alone. Except you’re not, quite.
              <span className="hidden md:inline">
                {' '}
                On noticing perfume on a person who has already gone.
              </span>
            </p>
            <TextLink href="/journal/the-elevator-after-someone-leaves-it">
              Read<span className="sr-only">: The elevator after someone leaves it</span>
            </TextLink>
          </Rise>
          <Rise className="hidden flex-col items-start gap-4 md:flex">
            <h3 className="t-display text-[40px] leading-[46px]">How to leave a room</h3>
            <p className="t-body md:max-w-[440px]">
              Say goodbye once, and mean it. The rest is up to what you’re wearing.
            </p>
            <TextLink href="/journal/how-to-leave-a-room">
              Read<span className="sr-only">: How to leave a room</span>
            </TextLink>
          </Rise>
        </div>
        <Open className="relative order-first h-[488px] md:order-none md:h-[820px] md:flex-[1_1_560px]">
          <Photo
            picture={{ ...PICTURES.elevator, focusPhone: '50% 70%' }}
            sizes="(min-width: 768px) max(50vw, 547px), 100vw"
            className="max-md:drift"
          />
        </Open>
      </Section>

      {/* The answer */}
      <Section ground="plum" className="py-[88px] md:pt-[152px] md:pb-[160px]">
        <Rise className="flex flex-col gap-6 md:max-w-[1080px] md:gap-14">
          <h2 className="t-h1">Have your answer ready.</h2>
          <p className="t-body md:max-w-[640px] md:font-display md:text-[28px] md:leading-[40px] md:font-light md:tracking-[-0.02em]">
            Leave your name. When the house opens, the list hears before anyone else.
          </p>
          <AccessForm context="Home" />
        </Rise>
      </Section>
    </>
  );
}
