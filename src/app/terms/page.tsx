import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Terms",
  description: "The terms for using the Sampéa website, joining the private list and reading what we publish here, for visitors in Canada and the US.",
  path: "/terms",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Terms","path":"/terms"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "Terms of use",
        "intro": "These terms apply when you use the Sampéa website. By using it, you accept them.",
        "blocks": [
          {
            "heading": "The website",
            "paragraphs": [
              "The text, images and marks on this site belong to Sampéa. Bottle images are 3D renders of the Sampéa bottle. Please don't copy or reuse them without our written permission."
            ]
          },
          {
            "heading": "The list",
            "paragraphs": [
              "Joining the list means we may write to you about Sampéa. It does not reserve a product or a price. You can leave the list at any time by writing to contact@houseofsampea.com."
            ]
          },
          {
            "heading": "Orders",
            "paragraphs": [
              "When products are offered for sale, the terms of each sale, including price and delivery, will be shown at checkout before you pay."
            ]
          },
          {
            "heading": "Changes",
            "paragraphs": [
              "We may update these terms. The current version is always the one on this page."
            ]
          },
          {
            "heading": "Contact",
            "paragraphs": [
              "Questions about these terms can go to contact@houseofsampea.com."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
