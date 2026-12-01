import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, Faq, JsonLd } from '@/components/kit';
import type { CtaBandProps, FaqProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd, faqLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "FAQ: perfume oil, the bottle and the list",
  description: "What 40% perfume oil means, what is in the 30 ml bottle, where Sampéa is offered, how the private list works and how to write to the house.",
  path: "/faq",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"FAQ","path":"/faq"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), faqLd([{"q":"What does 40% perfume oil mean?","a":"Forty percent of what is in the bottle is perfume oil. An eau de parfum is typically around 15 percent perfume oil, and a parfum about 20 to 24 percent. Every Sampéa scent is 40 percent."},{"q":"How much is in a bottle?","a":"30 ml. Every scent comes in the same rectangular clear glass bottle on a heavy base, with a spray."},{"q":"Why does every scent use the same bottle?","a":"There is one bottle for the whole house. Every scent goes into it, so you know them by name."},{"q":"Where is Sampéa offered?","a":"Canada and the US."},{"q":"When can I buy it?","a":"Names, prices and the release date are not public yet. Join the list on the collection page and we'll write to you first."},{"q":"Are the bottle images photographs?","a":"No. They are 3D renders of the Sampéa bottle."},{"q":"How do I get in touch?","a":"Write to contact@houseofsampea.com."}]), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">FAQ</p>
          <h1 className="tt-display reveal">Questions.</h1>
          <p className="lead reveal mt-6">Short answers about the perfume oil, the bottle and the list.</p>
        </div>
      </section>
      <Faq {...({
        "items": [
          {
            "q": "What does 40% perfume oil mean?",
            "a": "Forty percent of what is in the bottle is perfume oil. An eau de parfum is typically around 15 percent perfume oil, and a parfum about 20 to 24 percent. Every Sampéa scent is 40 percent."
          },
          {
            "q": "How much is in a bottle?",
            "a": "30 ml. Every scent comes in the same rectangular clear glass bottle on a heavy base, with a spray."
          },
          {
            "q": "Why does every scent use the same bottle?",
            "a": "There is one bottle for the whole house. Every scent goes into it, so you know them by name."
          },
          {
            "q": "Where is Sampéa offered?",
            "a": "Canada and the US."
          },
          {
            "q": "When can I buy it?",
            "a": "Names, prices and the release date are not public yet. Join the list on the collection page and we'll write to you first."
          },
          {
            "q": "Are the bottle images photographs?",
            "a": "No. They are 3D renders of the Sampéa bottle."
          },
          {
            "q": "How do I get in touch?",
            "a": "Write to contact@houseofsampea.com."
          }
        ]
      } satisfies FaqProps)} />
      <CtaBand {...({
        "headline": "The list hears first.",
        "body": "Leave your name on the collection page and we'll write to you first.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        },
        "note": "Other questions: contact@houseofsampea.com"
      } satisfies CtaBandProps)} />
    </>
  );
}
