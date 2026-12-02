import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, JsonLd } from '@/components/kit';
import type { CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';
import { CategoryNav, ProductGrid } from '@/components/store';

// The catalogue is read from the live store on every visit. Prerendered, this
// page froze the catalogue as it was at build time (empty: the build has no
// store key), and a fresh preview showed "being prepared" (issue 123).
export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: "The collection.",
  description: "Every Sampéa scent by name and meaning, each 40% perfume oil in the same clear 30 ml bottle. Open a scent to request access.",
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
        "headline": "Leave your name on a scent.",
        "body": "Open the one that is yours and request access on its page. Or write to the house.",
        "primaryCta": {
          "label": "Write to us",
          "href": "mailto:contact@houseofsampea.com"
        },
        "secondaryCta": {
          "label": "Read about the bottle",
          "href": "/bottle"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
