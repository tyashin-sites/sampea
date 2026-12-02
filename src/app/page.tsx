import { pageMetadata } from '@/lib/seo';
import { CtaBand, Hero, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, HeroProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd } from '@/lib/schema';
import { ScentList } from '@/components/store';

export const metadata = pageMetadata({
  title: "Sampéa | A perfume house",
  description: "Sampéa is a perfume house of named scents, each 40% perfume oil in one clear 30 ml bottle, opening first to a private list in Canada and the US.",
  path: "/",
});

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd()]} />
      <Hero {...({
        "variant": "immersive",
        "eyebrow": "Opening first to a private list in Canada and the US",
        "headline": "A perfume few others wear.",
        "sub": "Named scents, each 40% perfume oil, in one 30 ml bottle. Chosen by name, worn on your own skin or given to one person.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "secondaryCta": {
          "label": "See the collection",
          "href": "mailto:contact@houseofsampea.com"
        },
        "image": {
          "alt": "The clear Sampéa bottle in the right third of the frame on a dark ground",
          "brief": "Use the attached 3D render exactly as supplied: the bottle sits in the right third of the frame, cropped below the cap so no cap shows, on a deep ink ground. Keep the left two thirds dark and quiet so the headline reads there.",
          "aspect": "wide",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/f91b96f78e13bd657e3ed3adeb5ddcd0f92bb73a0dccafe0748ce408ff1ceba6.jpg",
          "focus": "right"
        },
        "facts": [
          "40% perfume oil",
          "30 ml spray",
          "One bottle for every scent"
        ]
      } satisfies HeroProps)} />
      <ScentList />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Concentration",
        "headline": "40% perfume oil, in every scent.",
        "paragraphs": [
          "Every Sampéa scent is 40% perfume oil. For comparison, an eau de parfum is typically around 15%, and a parfum about 20 to 24%.",
          "The number is the same for each scent in the house. The only choice left is which one."
        ],
        "imageSide": "right",
        "facts": [
          {
            "label": "Sampéa",
            "value": "40% perfume oil"
          },
          {
            "label": "Eau de parfum, typically",
            "value": "Around 15%"
          },
          {
            "label": "Parfum, typically",
            "value": "About 20 to 24%"
          }
        ]
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "split",
        "eyebrow": "The bottle",
        "headline": "One bottle. You choose by name.",
        "paragraphs": [
          "Every scent comes in the same clear rectangular glass bottle with a heavy base, marked with SAMPÉA and a lotus in gold.",
          "Nothing on the outside tells one scent from another. Its name does."
        ],
        "image": {
          "alt": "The Sampéa bottle in clear glass with the gold SAMPÉA wordmark and lotus",
          "brief": "Use the attached 3D render of the Sampéa bottle exactly as supplied, cropped below the cap so no cap shows: the gold SAMPÉA wordmark and lotus on clear glass, the heavy base visible, warm low light on a soft plum ground.",
          "aspect": "portrait",
          "src": "https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60/80503cb26fc4d2623ac2f59301a6739bdf30410f648320b695b364f01e984d23.jpg",
          "focus": "top"
        },
        "imageSide": "right",
        "link": {
          "label": "About the bottle",
          "href": "/bottle"
        }
      } satisfies StoryProps)} />
      <Story {...({
        "variant": "stacked",
        "eyebrow": "For one",
        "headline": "Made for you, or for one other.",
        "paragraphs": [
          "Wear it yourself, or give it to one person you don't share.",
          "One size for every scent: a 30 ml spray."
        ],
        "imageSide": "left",
        "link": {
          "label": "Read the collection",
          "href": "/shop"
        }
      } satisfies StoryProps)} />
      <CtaBand {...({
        "eyebrow": "Request access",
        "headline": "Ask to be let in.",
        "body": "Open any scent in the collection and leave your name on its page. Or write to the house.",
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
