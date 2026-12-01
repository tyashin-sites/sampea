import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms for using the Sampéa website, joining the private list and writing to the house. Sampéa is offered in Canada and the US.",
  path: "/terms",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Terms","path":"/terms"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "Using this site",
        "intro": "These terms apply to anyone who uses the Sampéa website.",
        "blocks": [
          {
            "heading": "Agreement",
            "paragraphs": [
              "This site is run by Sampéa. By using it, you agree to these terms. If you do not agree, please do not use the site."
            ]
          },
          {
            "heading": "Product information",
            "paragraphs": [
              "Nothing on this site is a final offer of sale. Details, availability and prices are set when a scent is released, and we may change any description on this site before then."
            ]
          },
          {
            "heading": "Images",
            "paragraphs": [
              "Bottle images on this site are 3D renders of the Sampéa bottle."
            ]
          },
          {
            "heading": "Our name and content",
            "paragraphs": [
              "The Sampéa name, the lotus mark, and the text and images on this site belong to Sampéa. Please don't copy or reuse them without our written permission."
            ]
          },
          {
            "heading": "Limits",
            "paragraphs": [
              "We work to keep the information here accurate, but the site is provided as it is. To the extent the law allows, Sampéa is not liable for losses arising from use of the site."
            ]
          },
          {
            "heading": "Questions",
            "paragraphs": [
              "Write to contact@houseofsampea.com."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
