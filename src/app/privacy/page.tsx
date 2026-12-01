import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Sampéa handles the details you share when you join the private list or write to contact@houseofsampea.com, and how to ask about them.",
  path: "/privacy",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Privacy","path":"/privacy"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "How we handle your details",
        "intro": "This policy explains what Sampéa collects through this site and what we do with it.",
        "blocks": [
          {
            "heading": "Who we are",
            "paragraphs": [
              "This site belongs to Sampéa, a perfume oil house offering its scents in Canada and the US. You can reach us at contact@houseofsampea.com."
            ]
          },
          {
            "heading": "What we collect",
            "paragraphs": [
              "We collect only what you give us and what the site needs to work."
            ],
            "bullets": [
              "Your name and email address, when you join the private list or request access",
              "Anything you write to us by email",
              "Basic technical information your browser sends when you load a page, used to run and secure the site"
            ]
          },
          {
            "heading": "How we use it",
            "paragraphs": [
              "We use your name and email to write to you about Sampéa, including when the collection opens, and to answer messages you send. We do not sell your details."
            ]
          },
          {
            "heading": "Who else sees it",
            "paragraphs": [
              "The companies that host this site and run the store and the list process your details on our behalf, only to provide those services."
            ]
          },
          {
            "heading": "Your choices",
            "paragraphs": [
              "You can leave the list at any time. You can also ask to see, correct or delete the details we hold about you. Write to contact@houseofsampea.com."
            ]
          },
          {
            "heading": "Changes",
            "paragraphs": [
              "If this policy changes, we will update this page."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
