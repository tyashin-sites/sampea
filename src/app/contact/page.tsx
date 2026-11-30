import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, Contact, CtaBand, JsonLd } from '@/components/kit';
import type { ContactProps, CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Contact",
  description: "Write to Sampéa at contact@houseofsampea.com with questions about the bottle, the perfume oil or the private list for Canada and the US.",
  path: "/contact",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Contact","path":"/contact"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Contact {...({
        "headline": "Write to us.",
        "body": "Questions about the bottle, the perfume oil or the list: email is the way to reach us.",
        "headingLevel": "h1"
      } satisfies ContactProps)} />
      <CtaBand {...({
        "eyebrow": "The list",
        "headline": "Hear first.",
        "body": "Leave your name and we'll write to you.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
