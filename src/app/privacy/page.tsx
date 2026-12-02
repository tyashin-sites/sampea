import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, JsonLd, Prose } from '@/components/kit';
import type { ProseProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Sampéa handles the names and email addresses you give when you request access or write to us, and how to ask for them to be removed.",
  path: "/privacy",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Privacy","path":"/privacy"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Prose {...({
        "headline": "",
        "intro": "This policy explains what Sampéa does with the details you give us through this website.",
        "blocks": [
          {
            "heading": "What we collect",
            "paragraphs": [
              "When you request access on a scent's page, we ask for your name and email address. When you write to us, we receive your email address and what you put in your message.",
              "The site may also record basic technical information, such as the pages visited and the type of device, to keep it working and to understand how it is used."
            ]
          },
          {
            "heading": "How we use it",
            "paragraphs": [
              "We use your name and email address to write to you about Sampéa opening and to answer the messages you send. We do not use them for anything else without asking you first."
            ]
          },
          {
            "heading": "Who sees it",
            "paragraphs": [
              "We do not sell your details. They are handled by the service providers that host this site and send our email, and only so they can do that work."
            ]
          },
          {
            "heading": "How long we keep it",
            "paragraphs": [
              "We keep your details while you are on the list or while we are answering you. You can ask to leave the list, or to see, correct or delete what we hold about you, at any time by writing to us from the contact page."
            ]
          },
          {
            "heading": "Changes",
            "paragraphs": [
              "If this policy changes, the new version will be posted on this page."
            ]
          },
          {
            "heading": "Questions",
            "paragraphs": [
              "Questions about this policy can be sent to Sampéa from the contact page."
            ]
          }
        ],
        "headingLevel": "h1"
      } satisfies ProseProps)} />
    </>
  );
}
