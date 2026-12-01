import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "The bottle: 30 ml of 40% perfume oil",
  description: "One bottle for every Sampéa scent: 30 ml of 40% perfume oil in rectangular clear glass on a heavy base, with SAMPÉA and a lotus in gold.",
  path: "/the-bottle",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"The bottle","path":"/the-bottle"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">30 ml · 40% perfume oil</p>
          <h1 className="tt-display reveal">The bottle.</h1>
          <p className="lead reveal mt-6">Every Sampéa scent goes into this one bottle. Here is what it is made of.</p>
        </div>
      </section>
      <Story {...({
        "variant": "split",
        "eyebrow": "The glass",
        "headline": "Clear rectangular glass, marked in gold.",
        "paragraphs": [
          "The bottle is a clear glass rectangle, so the perfume oil shows through. It holds 30 ml and has a spray.",
          "SAMPÉA and a lotus are marked on it in gold. Nothing else is written on the glass."
        ],
        "image": {
          "alt": "SAMPÉA and a gold lotus on the clear rectangular bottle.",
          "brief": "Use the attached front render as supplied: the bottle straight on, cropped below the cap, on an ink ground with soft side light.",
          "aspect": "portrait",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/80503cb26fc4d2623ac2f59301a6739bdf30410f648320b695b364f01e984d23.jpg",
          "focus": "top"
        },
        "imageSide": "right",
        "facts": [
          {
            "label": "Volume",
            "value": "30 ml"
          },
          {
            "label": "Perfume oil",
            "value": "40%"
          },
          {
            "label": "Glass",
            "value": "Clear, rectangular"
          },
          {
            "label": "Base",
            "value": "Heavy, thick glass"
          },
          {
            "label": "Marks",
            "value": "SAMPÉA and a lotus in gold"
          },
          {
            "label": "Dispenser",
            "value": "Spray"
          }
        ]
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "split",
        "eyebrow": "The base",
        "headline": "Thick glass under the perfume.",
        "paragraphs": [
          "The bottle stands on a heavy base of thick, clear glass. It catches the light from every side."
        ],
        "imageSide": "left"
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "split",
        "eyebrow": "One bottle",
        "headline": "Every scent, the same bottle.",
        "paragraphs": [
          "There is one bottle for the whole house. Every scent goes into it, so you know them by name.",
          "And every one inside is 40% perfume oil."
        ],
        "imageSide": "right",
        "link": {
          "label": "See the collection",
          "href": "/shop"
        }
      } satisfies StoryProps)} />
      <CtaBand {...({
        "headline": "Request access.",
        "body": "Leave your name and we'll write to you first.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
