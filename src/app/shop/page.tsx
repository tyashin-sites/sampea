import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';
import { CategoryNav, ProductGrid } from '@/components/store';

export const metadata = pageMetadata({
  title: "Request access",
  description: "Request access to Sampéa perfume oil. Join the private list in Canada and the US and hear first. Price on release. Names on release.",
  path: "/shop",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Request access","path":"/shop"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <h1 className="tt-display reveal">Request access</h1>
        </div>
      </section>
      <Story {...({
        "variant": "stacked",
        "eyebrow": "The list",
        "headline": "The list hears first.",
        "paragraphs": [
          "Leave your name below and we'll write to you first.",
          "Price on release. Names on release."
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
