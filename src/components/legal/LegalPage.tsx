import { JsonLd } from '@/components/kit/JsonLd';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Section } from '@/components/ui/Section';
import { breadcrumbLd } from '@/lib/schema';

export interface LegalPageProps {
  /** The page's name in the breadcrumb, and its address. */
  name: string;
  path: string;
  headline: string;
  intro: string;
  blocks: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

/** Privacy and Terms: cream, one reading column. */
export function LegalPage({ name, path, headline, intro, blocks }: LegalPageProps) {
  return (
    <>
      <JsonLd nodes={[breadcrumbLd([{ name: 'Home', path: '/' }, { name, path }])]} />
      <Section ground="cream" bleed>
        <SiteHeader current={path} solidButton />
        <div className="px-margin pt-14 pb-12 md:pt-[112px] md:pb-[104px]">
          <h1 className="t-h1 md:max-w-[8em]">{headline}</h1>
        </div>
        <div className="flex justify-end px-margin pb-[88px] md:pb-[160px]">
          <div className="flex w-full flex-col gap-12 md:mr-[clamp(0px,8vw,116px)] md:max-w-[660px] md:gap-14">
            <p className="t-lead">{intro}</p>
            {blocks.map(({ heading, paragraphs, bullets }) => (
              <section key={heading} className="t-body flex flex-col gap-4">
                <h2 className="t-lead">{heading}</h2>
                {paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {bullets && (
                  <ul className="flex flex-col">
                    {bullets.map((b) => (
                      <li key={b} className="border-t border-border py-3">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
