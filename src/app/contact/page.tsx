import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, Contact, CtaBand, JsonLd } from '@/components/kit';
import type { ContactProps, CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Contact",
  description: "Write to Sampéa about a scent, the bottle or access to the private list in Canada and the US. Email is the quiet way to reach the house.",
  path: "/contact",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Contact","path":"/contact"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Contact {...({
        "headline": "By email",
        "body": "Ask about a scent, the bottle or the list.",
        "headingLevel": "h1"
      } satisfies ContactProps)} />
      <CtaBand {...({
        "headline": "Or leave your name on a scent.",
        "body": "Open the collection and request access on the page of the scent you want.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
