import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, Faq, JsonLd } from '@/components/kit';
import type { CtaBandProps, FaqProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd, faqLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "FAQ",
  description: "What 40 percent perfume oil means, where Sampéa will be available in Canada and the US, when it opens, and how to reach us by email.",
  path: "/faq",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"FAQ","path":"/faq"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), faqLd([{"q":"What is 40% perfume oil?","a":"It means 40 percent of what is in the bottle is perfume oil. An eau de parfum is typically around 15 percent perfume oil, and a parfum about 20 to 24 percent. Every Sampéa scent is 40 percent."},{"q":"Where will Sampéa be available?","a":"In Canada and the US."},{"q":"When does it launch?","a":"The release date is not public yet, and names and prices stay private until then. Join the list on the Request access page and we'll write to you first."},{"q":"How do I get in touch?","a":"Write to contact@houseofsampea.com."}]), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <h1 className="tt-display reveal">Questions</h1>
        </div>
      </section>
      <Faq {...({
        "items": [
          {
            "q": "What is 40% perfume oil?",
            "a": "It means 40 percent of what is in the bottle is perfume oil. An eau de parfum is typically around 15 percent perfume oil, and a parfum about 20 to 24 percent. Every Sampéa scent is 40 percent."
          },
          {
            "q": "Where will Sampéa be available?",
            "a": "In Canada and the US."
          },
          {
            "q": "When does it launch?",
            "a": "The release date is not public yet, and names and prices stay private until then. Join the list on the Request access page and we'll write to you first."
          },
          {
            "q": "How do I get in touch?",
            "a": "Write to contact@houseofsampea.com."
          }
        ]
      } satisfies FaqProps)} />
      <CtaBand {...({
        "eyebrow": "The list",
        "headline": "Hear first.",
        "body": "Leave your name and we'll write to you.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "secondaryCta": {
          "label": "Write to us",
          "href": "mailto:contact@houseofsampea.com"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
