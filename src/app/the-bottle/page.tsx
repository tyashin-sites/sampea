import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "The bottle",
  description: "A 30 ml rectangular bottle in clear glass on a heavy base, with SAMPÉA and a lotus in gold. Every scent is 40 percent perfume oil.",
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
          <h1 className="tt-display reveal">The bottle</h1>
        </div>
      </section>
      <Story {...({
        "variant": "split",
        "eyebrow": "The mark",
        "headline": "SAMPÉA and a lotus, in gold.",
        "paragraphs": [
          "The bottle carries the SAMPÉA wordmark and a lotus in gold, with a gold cap. The glass is clear and rectangular, so the perfume shows through it."
        ],
        "image": {
          "alt": "The gold SAMPÉA wordmark and lotus on clear glass",
          "brief": "Use the supplied front render exactly as attached, cropped below the cap so no cap shows. Frame the gold wordmark and lotus as the subject.",
          "aspect": "portrait"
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
            "label": "Use",
            "value": "Spray"
          }
        ]
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Concentration",
        "headline": "Forty percent in every scent.",
        "paragraphs": [
          "Every Sampéa scent is 40 percent perfume oil. An eau de parfum is typically around 15 percent, and a parfum about 20 to 24 percent.",
          "It sprays like any perfume. Each bottle holds 30 ml."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "split",
        "eyebrow": "The base",
        "headline": "A heavy glass base.",
        "paragraphs": [
          "Thick, clear glass sits under the perfume and catches the light from every side. It is the heaviest part of the bottle."
        ],
        "image": {
          "alt": "The thick clear glass base of the Sampéa bottle",
          "brief": "Use the supplied base render exactly as attached: the lower part of the bottle and its thick glass base, cropped well below the cap so no cap shows.",
          "aspect": "landscape"
        },
        "imageSide": "left"
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "By name",
        "headline": "The same bottle, every time.",
        "paragraphs": [
          "Every scent goes into this one bottle. You tell them apart by name, not by shape or colour."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <CtaBand {...({
        "eyebrow": "The list",
        "headline": "Hear first.",
        "body": "Leave your name and we'll write to you before anyone else.",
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
