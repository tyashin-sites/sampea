import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, Contact, CtaBand, JsonLd } from '@/components/kit';
import type { ContactProps, CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Contact: write to Sampéa",
  description: "Write to Sampéa at contact@houseofsampea.com about the perfume oil, the 30 ml bottle or the private list for Canada and the US.",
  path: "/contact",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Contact","path":"/contact"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Contact {...({
        "headline": "One address.",
        "body": "Email is the direct way to reach Sampéa. Write about a scent, the bottle or the list.",
        "headingLevel": "h1"
      } satisfies ContactProps)} />
      <CtaBand {...({
        "headline": "Or leave your name.",
        "body": "Join the list on the collection page and we'll write to you first.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
