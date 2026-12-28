import { JsonLd } from '@/components/kit/JsonLd';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Open, Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { PICTURES } from '@/content/media';
import { WORLDS } from '@/content/worlds';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About | Sampéa',
  description:
    'We’ve travelled the whole world and tried hundreds of perfumes. Sampéa is the one we made so that somebody crosses the room to ask what it is.',
  path: '/about',
});

export default function AboutPage() {
  const oath = WORLDS['le-serment'];
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <Section ground="cream" bleed>
        <SiteHeader current="/about" solidButton />
        <div className="px-margin pt-14 pb-12 md:pt-[112px] md:pb-[120px]">
          <h1 className="t-h1 md:max-w-[9.6em]">
            We’ve tried hundreds of perfumes. Ask us what’s wrong with any of them.
          </h1>
        </div>
        <div className="flex justify-end px-margin pb-[88px] md:pb-[136px]">
          <div className="t-read flex flex-col gap-6 md:mr-[clamp(0px,8vw,116px)] md:max-w-[660px] md:gap-7">
            <p>
              We’ve travelled the whole world. Name a place and we’ll start with how it smelled: the
              rain, the kitchens, the coat of the person standing in front of us.
            </p>
            <p>
              And everywhere, we tried the perfume. The famous ones, the small ones, the ones
              somebody swore by. After a few hundred you stop being impressed by a name. You know
              what each one does well. You also know exactly where it lets you down.
            </p>
            <p>It would have made a dull hobby if it weren’t for the people.</p>
          </div>
        </div>
      </Section>

      <section className="bg-[#3a3020]">
        <Open className="aspect-[4/5] md:aspect-auto md:h-[max(880px,50vw)]">
          <Photo
            picture={{ ...PICTURES.aboutWindow, focusPhone: '92% 50%' }}
            sizes="(min-width: 1320px) 100vw, (min-width: 768px) 1320px, 188vw"
          />
        </Open>
      </section>

      <Section ground="cream" className="py-[88px] md:pt-[144px] md:pb-[136px]">
        <Rise className="flex flex-col gap-6 md:flex-row md:flex-wrap md:gap-x-[7%] md:gap-y-12">
          <h2 className="t-h2 md:max-w-[7em] md:flex-[1_1_440px]">
            Smelling good changes how a day goes.
          </h2>
          <div className="t-read flex flex-col gap-6 md:max-w-[600px] md:flex-[1_1_460px] md:gap-7">
            <p>
              The person at the next table looks up. A stranger lets you through the door first,
              then thinks of something to say. Later on they’ll remember the conversation, and
              they’ll remember it was you.
            </p>
            <p>
              Most good perfumes will get you that far. You smell good, and so does half the room.
            </p>
            <p>
              We wanted the one that makes somebody cross that room to ask what it is. That’s the
              one we made.
            </p>
          </div>
        </Rise>
      </Section>

      <Section
        ground={oath ? { ground: oath.ground, on: oath.on } : 'ink'}
        bleed
        className="flex flex-col md:flex-row md:flex-wrap"
      >
        {oath && (
          <Open className="aspect-[4/5] md:aspect-auto md:h-auto md:min-h-[760px] md:flex-[1_1_560px] md:[&>div]:absolute md:[&>div]:inset-0 md:relative">
            <Photo
              picture={oath.picture}
              sizes="(min-width: 1080px) 1140px, (min-width: 768px) 150vw, 188vw"
            />
          </Open>
        )}
        <Rise className="flex flex-col justify-center gap-6 px-margin pt-14 pb-[88px] md:flex-[1_1_520px] md:gap-7 md:py-[112px] md:pl-[clamp(24px,6vw,88px)]">
          <h2 className="t-h3">We won’t give you a list of notes.</h2>
          <div className="t-body-lg flex flex-col gap-6 md:max-w-[480px] md:leading-[33px]">
            <p>
              Every Sampéa scent is 40% perfume oil, and they all go into the same clear bottle. The
              only thing left to choose by is what happens when you wear one.
            </p>
            <p>
              So that’s what we write down. The host who forgot to close the door. The two people
              who stopped talking. The car that had already parked.
            </p>
          </div>
        </Rise>
      </Section>

      <Section ground="plum" className="py-[88px] md:pt-[136px] md:pb-[144px]">
        <Rise className="flex flex-col items-start gap-6 md:gap-10">
          <h2 className="t-h1 md:max-w-[8em]">“Where did you buy it?”</h2>
          <p className="t-body-lg md:max-w-[480px]">
            Soon you’ll have an answer. The house opens first in Canada and the US, and the people
            on the list hear before anyone.
          </p>
          <Button href="/request-access">Request access</Button>
        </Rise>
      </Section>
    </>
  );
}
