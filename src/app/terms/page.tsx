import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms for using the Sampéa website: the content, the Sampéa name, wordmark and images, links, and the limits of what the site promises.",
  path: "/terms",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Terms","path":"/terms"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "",
        "intro": "By using this website you agree to these terms. If you do not agree, please do not use the site.",
        "blocks": [
          {
            "heading": "The content",
            "paragraphs": [
              "We describe our scents and our bottle as accurately as we can. Bottle images are 3D renders of the Sampéa bottle.",
              "Nothing on this site is an offer to sell. Any terms of sale will be shown to you before you buy."
            ]
          },
          {
            "heading": "Our name and images",
            "paragraphs": [
              "The Sampéa name, the wordmark, the lotus, the text and the images on this site belong to Sampéa. You may not copy or use them without our written permission."
            ]
          },
          {
            "heading": "Using the site",
            "paragraphs": [
              "Please use the site lawfully and do not try to interfere with how it works or with other people's use of it."
            ]
          },
          {
            "heading": "Limits",
            "paragraphs": [
              "The site is provided as it is. To the extent the law allows, Sampéa is not liable for any loss arising from its use."
            ]
          },
          {
            "heading": "Changes",
            "paragraphs": [
              "We may update these terms. The current version is always on this page."
            ]
          },
          {
            "heading": "Questions",
            "paragraphs": [
              "Questions about these terms can be sent to Sampéa from the contact page."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
