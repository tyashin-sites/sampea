import { Photo } from '@/components/ui/Photo';
import { Open, Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import type { World } from '@/content/worlds';

/** Is it for me, and what is it like: the turn, when to wear it, the write-up. */
export function ScentStory({ world }: { world: World }) {
  const ground = { ground: world.ground, on: world.on };
  return (
    <>
      <Section ground={ground} className="pt-[88px] pb-12 md:pt-[168px] md:pb-[152px]">
        <Rise className="flex flex-col gap-6 md:gap-10">
          <h2 className="t-turn md:max-w-[12.7em] md:text-wrap">
            {world.heading.map((sentence, i) => (
              <span key={sentence} className="md:block md:text-pretty">
                {i > 0 && ' '}
                {sentence}
              </span>
            ))}
          </h2>
          <p className="t-body-lg md:max-w-[460px]">{world.wear}</p>
        </Rise>
      </Section>
      <Section ground={ground} bleed className="lg:grid lg:grid-cols-[730fr_710fr]">
        <div className="flex items-center px-margin pb-[88px] md:pb-[120px] lg:pr-[clamp(24px,6vw,88px)]">
          <Rise className="t-body-lg flex flex-col gap-5 md:max-w-[500px] md:gap-[26px] md:leading-[33px]">
            {world.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Rise>
        </div>
        {/* Not on phones, as drawn there. */}
        <div className="relative hidden h-[820px] md:block lg:h-auto lg:min-h-[940px]">
          <Open className="absolute inset-0">
            <Photo picture={world.detail} sizes="(min-width: 1024px) 50vw, 100vw" />
          </Open>
        </div>
      </Section>
    </>
  );
}
