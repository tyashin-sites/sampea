import { SiteHeader } from '@/components/site/SiteHeader';
import { Photo } from '@/components/ui/Photo';
import { Section } from '@/components/ui/Section';
import type { HouseGround } from '@/components/ui/ground';
import type { Essay } from '@/content/journal';

/** The colour an essay without a picture opens on. */
const GROUNDS: Record<string, HouseGround> = {
  'what-hundreds-of-perfumes-taught-us': 'ochre',
  'how-to-leave-a-room': 'plum',
};

export function EssayOpening({ essay }: { essay: Essay }) {
  const { title, intro, picture, slug } = essay;
  if (!picture)
    return (
      <Section
        ground={GROUNDS[slug] ?? 'plum'}
        bleed
        className="flex min-h-[560px] flex-col md:min-h-[760px]"
      >
        <SiteHeader current="/journal" />
        <div className="mt-auto flex flex-col gap-6 px-margin pt-20 pb-14 md:gap-10 md:pt-[120px] md:pb-[88px]">
          <h1 className="t-h1 md:max-w-[9em]">{title}</h1>
          <p className="t-lead md:max-w-[640px]">{intro}</p>
        </div>
      </Section>
    );
  return (
    <Section ground="cream" bleed>
      <SiteHeader current="/journal" solidButton />
      <div className="flex flex-col md:flex-row md:items-stretch md:gap-[4%]">
        <div className="flex flex-col gap-6 px-margin pt-14 pb-10 md:flex-[1_1_620px] md:justify-between md:pt-[72px] md:pr-0 md:pb-0">
          <h1 className="t-h1">{title}</h1>
          <p className="t-lead md:max-w-[460px]">{intro}</p>
        </div>
        <div className="relative h-[488px] overflow-hidden md:h-[820px] md:flex-[1_1_560px]">
          <Photo
            picture={picture}
            sizes="(min-width: 768px) max(48vw, 547px), 100vw"
            priority
          />
        </div>
      </div>
    </Section>
  );
}
