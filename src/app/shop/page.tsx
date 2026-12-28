import { JsonLd } from '@/components/kit/JsonLd';
import { Linger } from '@/components/site/Linger';
import { lingerItem } from '@/components/site/linger-item';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { getScents } from '@/content/scents';
import { WORLDS } from '@/content/worlds';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'The collection. | Sampéa',
  description:
    'Each Sampéa scent carries a name, not a list of notes: an invitation, a private sea, an oath. Every one is 40% perfume oil, in the same clear bottle.',
  path: '/shop',
});

/** The scent that is open at first. WorldCurtain.tsx opens /shop on its colour. */
const OPEN = 'hors-la-regle';

/** The owner's own words. Not to be shortened, on phones either. */
function Introduction() {
  return (
    <div className="flex flex-col gap-6 md:max-w-[520px] md:gap-5">
      <p className="t-caps hidden md:block">Le Cercle Sampéa</p>
      <h1 className="t-display text-[44px] leading-[1.05] md:text-[clamp(44px,5vw,72px)]">
        The collection.
      </h1>
      <p className="t-body md:leading-[30px]">
        Each scent carries a name, not a list of notes: an invitation, a private sea, an oath. Every
        one is 40% perfume oil, in the same clear bottle. Choose one for yourself, or for one person
        you don’t share. Not every scent will be in the first release.
      </p>
    </div>
  );
}

export default async function CollectionPage() {
  const items = (await getScents()).map(lingerItem);
  const world = WORLDS[OPEN];
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'The collection', path: '/shop' },
          ]),
        ]}
      />
      {items.length > 0 ? (
        <Linger
          size="collection"
          items={items}
          initial={OPEN}
          priority
          header={<SiteHeader current="/shop" />}
        >
          <Introduction />
        </Linger>
      ) : (
        // The store cannot be read: the words stay, and both ways on.
        <Section ground={world ? { ground: world.ground, on: world.on } : 'plum'} bleed>
          <SiteHeader current="/shop" />
          <div className="flex flex-col items-start gap-10 px-margin pt-10 pb-[88px] md:pt-14 md:pb-[152px]">
            <Introduction />
            <Button href="/request-access">Request access</Button>
          </div>
        </Section>
      )}

      <Section ground="cream" className="py-[88px] md:py-[104px]">
        <Rise className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-x-[7%] md:gap-y-8">
          <h2 className="t-h2 md:max-w-[9em] md:flex-[1_1_520px]">Not sure which one is yours?</h2>
          <div className="flex flex-col items-start gap-6 md:max-w-[420px] md:gap-5">
            <p className="t-body md:leading-[30px]">
              Three questions about where you’re going and what you’d like to happen there.
            </p>
            <Button href="/find-yours">Find yours</Button>
          </div>
        </Rise>
      </Section>
    </>
  );
}
