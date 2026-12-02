import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "About the house",
  description: "What Sampéa keeps simple: named scents at 40% perfume oil, one 30 ml bottle for all of them, and a private list in Canada and the US.",
  path: "/about",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"About","path":"/about"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">The house</p>
          <h1 className="tt-display reveal">A perfume house that keeps it simple.</h1>
          <p className="lead reveal mt-6">Sampéa makes named perfume oils for people in Canada and the US who want a scent few others wear.</p>
        </div>
      </section>
      <Story {...({
        "variant": "stacked",
        "eyebrow": "What it keeps",
        "headline": "A high concentration. One bottle. A list.",
        "paragraphs": [
          "Every scent is 40% perfume oil. Every bottle is the same 30 ml of clear glass, so the scents are told apart by name.",
          "The house opens to a private list in Canada and the US. The people on it hear first."
        ],
        "imageSide": "right",
        "facts": [
          {
            "label": "Concentration",
            "value": "40% perfume oil"
          },
          {
            "label": "Size",
            "value": "30 ml spray"
          },
          {
            "label": "Where",
            "value": "Canada and the US"
          }
        ]
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Read by name",
        "headline": "A name and one line. Nothing more.",
        "paragraphs": [
          "Each scent is known by its name and a single line of meaning. You read it the way you would read a letter, then decide whether it is yours, or one person's."
        ],
        "imageSide": "left",
        "link": {
          "label": "See the collection",
          "href": "/shop"
        }
      } satisfies StoryProps)} />
      <CtaBand {...({
        "eyebrow": "Request access",
        "headline": "Find the scent that is yours.",
        "body": "Open a scent and leave your name on its page. Or write to the house.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "secondaryCta": {
          "label": "Write to us",
          "href": "mailto:contact@houseofsampea.com"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
