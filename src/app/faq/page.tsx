import { JsonLd } from '@/components/kit/JsonLd';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Questions } from '@/components/ui/Questions';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { QUESTIONS } from '@/content/faq';
import { breadcrumbLd, faqLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'FAQ | Sampéa',
  description:
    'When Sampéa opens and where, trying a scent first, what 40% perfume oil means, what’s in the 30 ml bottle and how to choose a scent before you can smell it.',
  path: '/faq',
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        nodes={[
          faqLd(QUESTIONS.map(({ q, a }) => ({ q, a }))),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
        ]}
      />
      <Section ground="cream" bleed>
        <SiteHeader current="/faq" solidButton />
        <div className="px-margin pt-14 pb-12 md:pt-[112px] md:pb-[104px]">
          <h1 className="t-h1 md:max-w-[8em]">Fair questions.</h1>
        </div>
        <div className="flex justify-end px-margin pb-[88px] md:pb-[160px]">
          <Questions
            className="w-full border-b border-border md:max-w-[760px]"
            items={QUESTIONS.map(({ q, a, link }, i) => ({
              q,
              open: i === 0,
              a: (
                <>
                  <p>{a}</p>
                  {link && (
                    <TextLink href={link.href} className="mt-2">
                      {link.label}
                    </TextLink>
                  )}
                </>
              ),
            }))}
          />
        </div>
      </Section>
    </>
  );
}
