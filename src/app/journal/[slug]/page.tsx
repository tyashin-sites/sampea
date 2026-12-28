import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { EssayBody } from '@/components/journal/EssayBody';
import { EssayOpening } from '@/components/journal/EssayOpening';
import { EssayScents } from '@/components/journal/EssayScents';
import { JsonLd } from '@/components/kit/JsonLd';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { ESSAYS, getEssay, type Essay } from '@/content/journal';
import { optimizedSrc } from '@/lib/img';
import { ORG_ID, breadcrumbLd } from '@/lib/schema';
import { pageMetadata, siteUrl } from '@/lib/seo';

/** The two scents at the end are read from the store. */
export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ESSAYS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const essay = getEssay((await params).slug);
  if (!essay) notFound();
  return pageMetadata({
    title: `${essay.title} | Sampéa`,
    description: essay.intro,
    path: `/journal/${essay.slug}`,
    type: 'article',
    image: essay.picture && optimizedSrc(essay.picture.src, 1200),
  });
}

function articleLd({ slug, title, intro, picture }: Essay) {
  const url = siteUrl(`/journal/${slug}`);
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: title,
    description: intro,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
    ...(picture ? { image: picture.src } : {}),
  };
}

export default async function EssayPage({ params }: Props) {
  const essay = getEssay((await params).slug);
  if (!essay) notFound();
  return (
    <>
      <JsonLd
        nodes={[
          articleLd(essay),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Journal', path: '/journal' },
            { name: essay.title, path: `/journal/${essay.slug}` },
          ]),
        ]}
      />
      <article>
        <EssayOpening essay={essay} />
        <Section ground="cream" className="py-[72px] md:pt-[120px] md:pb-[160px]">
          <EssayBody body={essay.body} />
        </Section>
      </article>

      <EssayScents slugs={essay.scents} />

      <Section ground="cream" className="py-[88px] md:pt-[120px] md:pb-[136px]">
        <div className="flex flex-col items-start gap-14 md:gap-[88px]">
          {essay.next && <TextLink href={essay.next.href}>{essay.next.label}</TextLink>}
          <div className="flex flex-col items-start gap-6 md:gap-8">
            <h2 className="t-h2 md:max-w-[9em]">We’ll write when the house opens.</h2>
            <p className="t-body-lg md:max-w-[460px]">
              Leave your name and you’re on the list. Canada and the US come first.
            </p>
            <Button href="/request-access">Request access</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
