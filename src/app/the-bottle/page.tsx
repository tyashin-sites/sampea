import { JsonLd } from '@/components/kit/JsonLd';
import { AccessForm } from '@/components/site/AccessForm';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { GoldLine } from '@/components/ui/GoldLine';
import { Photo } from '@/components/ui/Photo';
import { Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { BOTTLE } from '@/content/media';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'The bottle | Sampéa',
  description:
    'SAMPÉA and a lotus in gold, on a rectangle of clear glass with a heavy base. One 30 ml bottle for every scent, each of them 40% perfume oil.',
  path: '/the-bottle',
});

export default function BottlePage() {
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'The bottle', path: '/the-bottle' },
          ]),
        ]}
      />
      <Section ground="cream" bleed>
        <SiteHeader current="/the-bottle" solidButton />
        <div className="flex flex-col gap-10 pt-14 md:flex-row md:items-stretch md:gap-[5%] md:pt-6">
          <div className="flex flex-col items-start gap-6 px-margin md:flex-1 md:justify-between md:pt-[64px] md:pr-0">
            <h1 className="t-h1">The bottle</h1>
            <div className="flex flex-col items-start gap-6 md:gap-8">
              <p className="t-lead md:max-w-[400px]">
                Our name in gold, and a lotus under it. Every scent goes into this one.
              </p>
              <Button href="#ask" data-stay>
                Request access
              </Button>
            </div>
          </div>
          <div className="md:w-[56%]">
            <Photo
              picture={BOTTLE.wordmark}
              whole={[1600, 1460]}
              sizes="(min-width: 768px) 56vw, 100vw"
              priority
            />
          </div>
        </div>
      </Section>

      <Section ground="cream" className="py-[88px] md:pt-[160px] md:pb-[160px]">
        <Rise className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-12">
          <h2 className="t-h2 md:max-w-[7em]">You’ll know yours by name.</h2>
          <div className="t-read flex flex-col items-start gap-6 md:max-w-[600px] md:gap-7 lg:mr-[clamp(0px,8vw,116px)]">
            <p>
              Look at the lotus for a moment and you’ll find an S in the middle of it. It sits on a
              rectangle of clear glass that holds 30 ml and stands on a heavy base.
            </p>
            <p>
              There’s one bottle for the whole house, so you can’t choose by the prettier one. And
              every scent is 40% perfume oil, so there’s no stronger one to hold out for. An eau de
              parfum is typically around 15%.
            </p>
            <p>
              That leaves you one thing to decide, and it’s the interesting one: what you’d like to
              happen after you walk past.
            </p>
            <TextLink href="/find-yours">Find yours</TextLink>
          </div>
        </Rise>
      </Section>

      <Section ground="ink" bleed className="flex flex-col lg:flex-row">
        <div className="lg:w-[58%] lg:shrink-0">
          <Photo
            picture={BOTTLE.base}
            whole={[1600, 1850]}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
        <div className="relative flex-1">
          {/* The gold wire leaves the photograph three quarters down and carries on here. */}
          <GoldLine
            className="hidden xl:block"
            viewBox="0 0 600 1000"
            d="M0 749 C 180 744 330 768 450 752 S 560 712 600 700"
            at={75}
          />
          <Rise className="relative flex flex-col gap-6 px-margin pt-14 pb-[88px] md:gap-8 lg:pt-[112px] lg:pl-[clamp(24px,6vw,88px)]">
            <h2 className="t-h3">The weight is at the bottom.</h2>
            <p className="t-body-lg md:max-w-[440px]">
              Under the perfume the glass keeps going, thick and clear. You notice it when you pick
              the bottle up. The light finds it when the bottle is only standing on a shelf.
            </p>
          </Rise>
        </div>
      </Section>

      <Section id="ask" ground="plum" className="py-[88px] md:pt-[152px] md:pb-[160px]">
        <div className="flex flex-col gap-8 md:max-w-[1080px] md:gap-14">
          <h2 className="t-h2 md:max-w-[11em]">
            Leave your name and we’ll write to you first.
          </h2>
          <AccessForm context="The bottle page" />
        </div>
      </Section>
    </>
  );
}
