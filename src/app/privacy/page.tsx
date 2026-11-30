import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Privacy",
  description: "How Sampéa handles the details you share when you join the private list or write to us, and how to ask for them to be changed or removed.",
  path: "/privacy",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Privacy","path":"/privacy"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "Privacy policy",
        "intro": "This policy explains how Sampéa handles the personal details you share through this website.",
        "blocks": [
          {
            "heading": "What we collect",
            "paragraphs": [
              "We collect the details you give us: your name and email address when you join the list, and whatever you include when you write to contact@houseofsampea.com. If you buy from us, the details needed to complete and deliver your order are collected at checkout."
            ]
          },
          {
            "heading": "How we use it",
            "paragraphs": [
              "We use your details to write to you about Sampéa, to answer your messages and to handle any order you place. We don't sell your personal details."
            ]
          },
          {
            "heading": "Cookies",
            "paragraphs": [
              "The site uses the cookies it needs to work, for example to keep your cart and checkout running."
            ]
          },
          {
            "heading": "Your choices",
            "paragraphs": [
              "You can ask to see, correct or remove the details we hold about you, or leave the list at any time, by writing to contact@houseofsampea.com."
            ]
          },
          {
            "heading": "Changes",
            "paragraphs": [
              "If this policy changes, the updated version will be published on this page."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
