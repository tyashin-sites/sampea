import { pageMetadata } from '@/lib/seo';
import { CtaBand, Features, Hero, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, FeaturesProps, HeroProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Sampéa | A perfume house",
  description: "Sampéa perfume oil: 40 percent perfume oil in every scent, 30 ml in clear glass. Opening first to a private list in Canada and the US.",
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd()]} />
      <Hero {...({
        "variant": "immersive",
        "eyebrow": "Sampéa · Not yet launched",
        "headline": "Forty percent perfume oil.",
        "sub": "Thirty millilitres in clear glass. Opening first to a private list in Canada and the US.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "secondaryCta": {
          "label": "The bottle",
          "href": "/the-bottle"
        },
        "image": {
          "alt": "The clear rectangular Sampéa bottle on a dark ground",
          "brief": "Use the supplied hero render exactly as attached: the Sampéa bottle in the right third of the frame on a dark ground, cropped below the cap so no cap shows. Leave the left two thirds quiet for the headline.",
          "aspect": "wide",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/b783cd1ba1eeaf0bac0f194fbee826b31ec39513061220e9ea4f2c1509673dac.jpg",
          "focus": "right"
        }
      } satisfies HeroProps)} />
      <Story {...({
        "variant": "stacked",
        "headline": "40%",
        "paragraphs": [
          "An eau de parfum is typically around 15 percent perfume oil. A parfum, about 20 to 24 percent. Every Sampéa scent is 40 percent."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "split",
        "eyebrow": "The bottle",
        "headline": "One bottle for every scent.",
        "paragraphs": [
          "Rectangular clear glass on a heavy base, with SAMPÉA and a lotus in gold. Every scent goes into the same bottle, so you know them by name."
        ],
        "link": {
          "label": "See the collection",
          "href": "/shop"
        },
        "image": {
          "alt": "Front of the Sampéa bottle showing the gold SAMPÉA wordmark and lotus",
          "brief": "Use the supplied front render exactly as attached, cropped below the cap so no cap shows. The gold SAMPÉA wordmark and lotus should sit clearly in frame.",
          "aspect": "portrait",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/b66bc404a132fa39430960425cd3da981c2a808e0d02f39a7b9738e2a7084158.jpg"
        },
        "imageSide": "right"
      } satisfies StoryProps)} />
      <Features {...({
        "variant": "list",
        "headline": "A heavy glass base.",
        "intro": "Thick, clear glass under the perfume. It catches the light from every side.",
        "items": [],
        "dark": true
      } satisfies FeaturesProps)} />
      <CtaBand {...({
        "eyebrow": "The list",
        "headline": "Before launch, the list hears first.",
        "body": "Names, prices and the release date stay private until launch. Leave your name and we'll write to you first.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "note": "Or write to contact@houseofsampea.com."
      } satisfies CtaBandProps)} />
    </>
  );
}
