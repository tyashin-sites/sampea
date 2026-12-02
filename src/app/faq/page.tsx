import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, Faq, JsonLd } from '@/components/kit';
import type { CtaBandProps, FaqProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd, faqLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "Questions about 40% perfume oil and access",
  description: "Plain answers about Sampéa: what 40% perfume oil means, the 30 ml bottle, telling scents apart, and how to request access in Canada and the US.",
  path: "/faq",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"FAQ","path":"/faq"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), faqLd([{"q":"What does 40% perfume oil mean?","a":"Forty percent of what is in the bottle is perfume oil. For comparison, an eau de parfum is typically around 15%, and a parfum about 20 to 24%. Every Sampéa scent is 40%."},{"q":"What size is the bottle?","a":"30 ml, as a spray. It is the same size for every scent."},{"q":"Do all the scents come in the same bottle?","a":"Yes. One clear rectangular glass bottle with a heavy base, a gold SAMPÉA wordmark and lotus, and a gold cap."},{"q":"How do I tell the scents apart?","a":"By name. Each scent is shown as SAMPÉA · NN · NAME, with one line of meaning."},{"q":"How do I request access?","a":"Open a scent in the collection and leave your name on its page. You can also write to the house from the contact page."},{"q":"Where will Sampéa be available?","a":"In Canada and the US. It opens first to a private list there."},{"q":"What does it cost, and when does it open?","a":"Prices and the release date stay private until launch. The people on the list hear first."},{"q":"Will every scent be in the first release?","a":"No. Not every scent will be in the first release."},{"q":"Can I give it to someone?","a":"Yes. Sampéa is made for wearing yourself or for giving to one person."}]), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">Plain answers</p>
          <h1 className="tt-display reveal">Questions</h1>
        </div>
      </section>
      <Faq {...({
        "items": [
          {
            "q": "What does 40% perfume oil mean?",
            "a": "Forty percent of what is in the bottle is perfume oil. For comparison, an eau de parfum is typically around 15%, and a parfum about 20 to 24%. Every Sampéa scent is 40%."
          },
          {
            "q": "What size is the bottle?",
            "a": "30 ml, as a spray. It is the same size for every scent."
          },
          {
            "q": "Do all the scents come in the same bottle?",
            "a": "Yes. One clear rectangular glass bottle with a heavy base, a gold SAMPÉA wordmark and lotus, and a gold cap."
          },
          {
            "q": "How do I tell the scents apart?",
            "a": "By name. Each scent is shown as SAMPÉA · NN · NAME, with one line of meaning."
          },
          {
            "q": "How do I request access?",
            "a": "Open a scent in the collection and leave your name on its page. You can also write to the house from the contact page."
          },
          {
            "q": "Where will Sampéa be available?",
            "a": "In Canada and the US. It opens first to a private list there."
          },
          {
            "q": "What does it cost, and when does it open?",
            "a": "Prices and the release date stay private until launch. The people on the list hear first."
          },
          {
            "q": "Will every scent be in the first release?",
            "a": "No. Not every scent will be in the first release."
          },
          {
            "q": "Can I give it to someone?",
            "a": "Yes. Sampéa is made for wearing yourself or for giving to one person."
          }
        ]
      } satisfies FaqProps)} />
      <CtaBand {...({
        "headline": "Ask about a scent, or ask to be let in.",
        "body": "Leave your name on a scent's page, or write to the house.",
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
