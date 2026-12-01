import { pageMetadata } from '@/lib/seo';
import { Breadcrumbs, CtaBand, Features, JsonLd, Story } from '@/components/kit';
import type { CtaBandProps, FeaturesProps, StoryProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';

export const metadata = pageMetadata({
  title: "About: a perfume oil house for Canada and the US",
  description: "Sampéa keeps it simple: 40% perfume oil, one 30 ml bottle for every scent, and a private list that hears first. For Canada and the US.",
  path: "/about",
});

const CRUMBS = [{"name":"Home","path":"/"},{"name":"About","path":"/about"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("Store"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="section pb-0">
        <div className="container-x max-w-3xl">
          <p className="eyebrow reveal mb-4">About</p>
          <h1 className="tt-display reveal">About Sampéa.</h1>
          <p className="lead reveal mt-6">Sampéa makes perfume oil and keeps the rest simple.</p>
        </div>
      </section>
      <Story {...({
        "variant": "stacked",
        "eyebrow": "Who it is for",
        "headline": "For people who want a perfume few others wear.",
        "paragraphs": [
          "Sampéa makes perfume oil for Canada and the US. Each scent carries a name rather than a list of notes. You choose one for yourself, or for one person you don't share.",
          "The house opens to a private list first. The people on it hear before anyone else."
        ],
        "imageSide": "right"
      } satisfies StoryProps)} />
      <Features {...({
        "variant": "list",
        "eyebrow": "How the house works",
        "headline": "The house keeps it simple.",
        "items": [
          {
            "title": "A high concentration",
            "body": "Every scent is 40% perfume oil. An eau de parfum is typically around 15 percent.",
            "icon": "Droplets"
          },
          {
            "title": "One bottle for every scent",
            "body": "30 ml of clear rectangular glass on a heavy base. You tell the scents apart by name.",
            "icon": "Gem",
            "href": "/the-bottle"
          },
          {
            "title": "The list hears first",
            "body": "Sampéa opens to a private list before a public one. Leave your name and we'll write to you first.",
            "icon": "Mail",
            "href": "/shop"
          }
        ],
        "columns": 3
      } satisfies FeaturesProps)} />
      <CtaBand {...({
        "headline": "Leave your name.",
        "body": "Join the list on the collection page, or write to contact@houseofsampea.com.",
        "primaryCta": {
          "label": "Request access",
          "href": "/shop"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
