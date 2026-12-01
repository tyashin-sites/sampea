import { pageMetadata } from '@/lib/seo';
import { CtaBand, Hero, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, HeroProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Sampéa | A perfume house",
  description: "Sampéa perfume oil for Canada and the US. Every scent is 40% perfume oil in the same 30 ml clear glass bottle. Request access to the private list.",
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
          "alt": "The Sampéa bottle in warm low light, SAMPÉA and a lotus in gold on clear glass.",
          "brief": "Use the attached hero render exactly as supplied: the Sampéa bottle in the right third of a dark ink frame, cropped below the cap, SAMPÉA and the gold lotus visible. Leave the left two thirds quiet for the headline.",
          "aspect": "landscape",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/f91b96f78e13bd657e3ed3adeb5ddcd0f92bb73a0dccafe0748ce408ff1ceba6.jpg",
          "focus": "top"
        },
        "facts": [
          "30 ml",
          "40% perfume oil"
        ]
      } satisfies HeroProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "The number",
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
        "image": {
          "alt": "SAMPÉA and a gold lotus on the clear rectangular bottle.",
          "brief": "Use the attached front render as supplied: the bottle straight on, cropped below the cap, SAMPÉA and the gold lotus centred, on a plum or ink ground.",
          "aspect": "portrait",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/80503cb26fc4d2623ac2f59301a6739bdf30410f648320b695b364f01e984d23.jpg",
          "focus": "top"
        },
        "imageSide": "right",
        "link": {
          "label": "See the collection",
          "href": "/shop"
        }
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "headline": "A heavy glass base.",
        "paragraphs": [
          "Thick, clear glass under the perfume. It catches the light from every side."
        ],
        "image": {
          "alt": "The heavy clear glass base of the Sampéa bottle.",
          "brief": "Use the attached render of the lower half of the bottle as supplied: the heavy clear base holding the light, cropped well below the cap, wide and dark around it.",
          "aspect": "wide",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/ac757a69226d252af1b068820249bf6771a48001fa4bfd8e9841707f237edf7e.jpg",
          "focus": "top"
        },
        "imageSide": "left"
      } satisfies StoryProps)} />
      <CtaBand {...({
        "headline": "Before launch, the list hears first.",
        "body": "Names, prices and the release date stay private until launch. Leave your name and we'll write to you first.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
