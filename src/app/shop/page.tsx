import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';
import { CategoryNav, ProductGrid } from '@/components/store';

export const metadata = pageMetadata({
  title: "The collection.",
  description: "The Sampéa collection: every scent is 40% perfume oil, in the same clear 30 ml bottle. For Canada and the US. Price on release.",
  path: "/shop",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"The collection","path":"/shop"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal">LE CERCLE SAMPÉA</p>
          <h1 className="tt-display reveal mt-4">The collection.</h1>
          <p className="prose-site text-muted reveal mt-6">
            Each scent carries a name, not a list of notes: an invitation, a private sea, an oath. Every one is 40% perfume oil, in the same clear bottle. Choose one for yourself, or for one person you don&apos;t share. Not every scent will be in the first release.
          </p>
        </div>
      </section>
      <Story {...({
        "variant": "stacked",
        "eyebrow": "The list",
        "headline": "The list hears first.",
        "paragraphs": [
          "Request access and we'll write to you when it opens.",
          "Price on release."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <CategoryNav />
      <ProductGrid />
      <CtaBand {...({
        "headline": "Rather write?",
        "body": "Or write to contact@houseofsampea.com.",
        "primaryCta": {
          "label": "Write to us",
          "href": "mailto:contact@houseofsampea.com"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
