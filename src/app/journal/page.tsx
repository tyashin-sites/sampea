import Link from 'next/link';
import { JsonLd } from '@/components/kit/JsonLd';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { ESSAYS } from '@/content/journal';
import { PICTURES } from '@/content/media';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Journal | Sampéa',
  description:
    'Essays from Sampéa about perfume and the people who notice it: an elevator somebody has just left, hundreds of perfumes tried, and how to leave a room.',
  path: '/journal',
});

export default function JournalPage() {
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/journal' },
          ]),
        ]}
      />
      <Section ground="cream" bleed className="pb-[88px] md:pb-[160px]">
        <SiteHeader current="/journal" solidButton />
        <div className="flex flex-col gap-5 px-margin pt-14 pb-12 md:pt-[88px] md:pb-[88px]">
          <h1 className="t-h1">Journal</h1>
          <p className="t-lead md:max-w-[520px]">
            About perfume, and mostly about the people standing near it.
          </p>
        </div>
        <div className="flex flex-col gap-14 md:flex-row md:items-start md:gap-[6%]">
          <div className="flex flex-col gap-14 px-margin md:flex-[1_1_600px] md:gap-[72px] md:pr-0">
            {ESSAYS.map((essay) => (
              <article key={essay.slug} className="group relative flex flex-col items-start gap-4 md:gap-5">
                <h2 className="t-display text-[40px] leading-[44px] text-balance md:max-w-[9em] md:text-[clamp(40px,4.5vw,64px)] md:leading-[1.08]">
                  <Link href={`/journal/${essay.slug}`} className="after:absolute after:inset-0">
                    {essay.title}
                  </Link>
                </h2>
                <p className="t-body md:max-w-[440px]">{essay.intro}</p>
                <span aria-hidden="true" className="text-link">
                  Read
                </span>
              </article>
            ))}
          </div>
          <div className="relative order-first h-[488px] overflow-hidden md:order-none md:h-[960px] md:flex-[1_1_560px]">
            <Photo
              picture={{ ...PICTURES.elevator, focusPhone: '50% 62%' }}
              sizes="(min-width: 768px) max(50vw, 640px), 100vw"
              priority
            />
          </div>
        </div>
      </Section>

      <Section ground="plum" className="py-[88px] md:pt-[136px] md:pb-[144px]">
        <Rise className="flex flex-col items-start gap-6 md:gap-10">
          <h2 className="t-h1 md:max-w-[8em]">You can’t smell a page.</h2>
          <p className="t-body-lg md:max-w-[480px]">
            Leave your name. When the house opens, first in Canada and the US, we’ll write to you.
          </p>
          <Button href="/request-access">Request access</Button>
        </Rise>
      </Section>
    </>
  );
}
