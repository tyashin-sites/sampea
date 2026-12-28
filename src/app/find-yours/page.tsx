import Link from 'next/link';
import { Finder, type FinderScent } from '@/components/find-yours/Finder';
import { JsonLd } from '@/components/kit/JsonLd';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { FINDER_QUESTIONS } from '@/content/finder';
import { getScents, storeWords } from '@/content/scents';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Find yours | Sampéa',
  description:
    'Tell us where you’re walking, who notices and what they do. We’ll take you to the Sampéa scent that fits.',
  path: '/find-yours',
});

export default async function FindYours() {
  const all = await getScents();
  // Only scents with a world have answers to match.
  const scents = all.flatMap(({ slug, name, path, world }): FinderScent[] =>
    world
      ? [
          {
            slug,
            name,
            href: path,
            turn: world.turn,
            ground: world.ground,
            on: world.on,
            picture: world.picture,
            tags: world.tags,
          },
        ]
      : []
  );
  const crumbs = (
    <JsonLd
      nodes={[
        breadcrumbLd([
          { name: 'Home', path: '/' },
          { name: 'Find yours', path: '/find-yours' },
        ]),
      ]}
    />
  );

  // The store cannot be read: no names to lead to, so no questions either.
  if (!scents.length)
    return (
      <>
        <Section ground="ochre" bleed className="flex min-h-svh flex-col">
          <SiteHeader current="/find-yours" />
          <div className="mt-auto flex flex-col items-start gap-7 px-margin pt-16 pb-10 md:gap-12 md:pb-[88px]">
            <h1 className="t-h1">Find yours</h1>
            <p className="t-lead md:max-w-[520px]">
              We can’t open the collection just now. Try again in a minute, or leave your name and
              we’ll write to you.
            </p>
            <Button href="/request-access">Request access</Button>
          </div>
        </Section>
        {crumbs}
      </>
    );

  return (
    <>
      <Finder
        questions={FINDER_QUESTIONS}
        scents={scents}
        header={<SiteHeader current="/find-yours" />}
      />
      <noscript>
        <Section ground="ochre" className="pt-10 pb-[88px] md:pt-16">
          {/* The question above is this page's h1, and is hidden when this shows. */}
          <div role="heading" aria-level={1} className="t-h1">
            Find yours
          </div>
          <ul className="flex flex-col gap-8 py-12">
            {all.map((it) => (
              <li key={it.slug}>
                <Link href={it.path} className="t-h3">
                  {it.name}
                </Link>
                <p className="t-body pt-1">{it.world?.turn ?? storeWords(it)}</p>
              </li>
            ))}
          </ul>
          <Button href="/request-access">Request access</Button>
        </Section>
      </noscript>
      {crumbs}
    </>
  );
}
