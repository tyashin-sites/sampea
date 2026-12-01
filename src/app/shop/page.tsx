import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd } from '@/components/kit';
import type { CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';
import { CategoryNav, ProductGrid } from '@/components/store';

export const metadata = pageMetadata({
  title: "The collection.",
  description: "The Sampéa collection: named scents, each 40% perfume oil in the same 30 ml clear glass bottle. Price on release. Request access to hear first.",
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
          <p className="eyebrow reveal mb-4">LE CERCLE SAMPÉA</p>
          <h1 className="tt-display reveal">The collection.</h1>
          <p className="lead reveal mt-6">Each scent carries a name, not a list of notes: an invitation, a private sea, an oath. Every one is 40% perfume oil, in the same clear bottle. Choose one for yourself, or for one person you don't share. Not every scent will be in the first release.</p>
        </div>
      </section>
      <CategoryNav />
      <ProductGrid />
      <CtaBand {...({
        "headline": "Price on release.",
        "body": "Request access and we'll write to you when it opens.",
        "primaryCta": {
          "label": "Request access",
          "href": "mailto:contact@houseofsampea.com"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
