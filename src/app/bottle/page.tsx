import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "The bottle: one for every scent",
  description: "One clear rectangular glass bottle with a heavy base, a gold SAMPÉA wordmark and lotus, for every scent. You choose by name.",
  path: "/bottle",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"The bottle","path":"/bottle"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">One for every scent</p>
          <h1 className="tt-display reveal">The bottle</h1>
          <p className="lead reveal mt-6">Every Sampéa scent comes in the same bottle. You tell them apart by name.</p>
        </div>
      </section>
      <Story {...({
        "variant": "split",
        "eyebrow": "Clear glass",
        "headline": "A gold wordmark, a lotus, a heavy base.",
        "paragraphs": [
          "The bottle carries SAMPÉA and a lotus in gold. The glass is clear and rectangular, set on a heavy base, and closed with a gold cap.",
          "It holds 30 ml, as a spray. Every scent in the house wears it."
        ],
        "image": {
          "alt": "The heavy clear glass base of the Sampéa bottle",
          "brief": "Use the attached 3D render of the bottle from the front exactly as supplied, cropped below the cap so no cap shows: rectangular clear glass, the heavy base, the gold wordmark and lotus centred, on a deep ink ground.",
          "aspect": "portrait",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/ac757a69226d252af1b068820249bf6771a48001fa4bfd8e9841707f237edf7e.jpg",
          "focus": "bottom"
        },
        "imageSide": "left",
        "facts": [
          {
            "label": "Glass",
            "value": "Clear, rectangular, heavy base"
          },
          {
            "label": "Marks",
            "value": "SAMPÉA and a lotus, in gold"
          },
          {
            "label": "Size",
            "value": "30 ml spray"
          }
        ]
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Why one",
        "headline": "The glass stays the same. The name changes.",
        "paragraphs": [
          "When every bottle looks alike, packaging stops making the choice for you. You read the name and its one line of meaning, and you decide.",
          "Each scent is shown only as SAMPÉA · NN · NAME."
        ],
        "imageSide": "right",
        "link": {
          "label": "Read the names",
          "href": "/shop"
        }
      } satisfies StoryProps)} />
      <CtaBand {...({
        "eyebrow": "Request access",
        "headline": "Choose the scent. The bottle is chosen.",
        "body": "Leave your name and we'll write to you first.",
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
