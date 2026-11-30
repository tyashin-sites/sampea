import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, Features, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, FeaturesProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "About",
  description: "Why Sampéa keeps it simple: a high concentration of perfume oil, one bottle for every scent, and a private list in Canada and the US first.",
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
          <h1 className="tt-display reveal">About Sampéa</h1>
        </div>
      </section>
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Why",
        "headline": "A perfume house that keeps it simple.",
        "paragraphs": [
          "Sampéa makes perfume oil for people in Canada and the US who want a perfume few others wear.",
          "There are three decisions behind it, and nothing else."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <Features {...({
        "variant": "list",
        "headline": "What the house holds to.",
        "items": [
          {
            "title": "A high concentration",
            "body": "Every scent is 40 percent perfume oil.",
            "icon": "Droplets"
          },
          {
            "title": "One bottle",
            "body": "Every scent goes into the same 30 ml bottle of clear glass. You know them by name.",
            "icon": "Gem",
            "href": "/the-bottle"
          },
          {
            "title": "A private list first",
            "body": "The list hears before the public does, in Canada and the US.",
            "icon": "Lock",
            "href": "/shop"
          }
        ]
      } satisfies FeaturesProps)} />
      <CtaBand {...({
        "eyebrow": "The list",
        "headline": "Put your name down.",
        "body": "We'll write to you first.",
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
