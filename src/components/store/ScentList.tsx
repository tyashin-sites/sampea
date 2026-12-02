import Link from 'next/link';
import { getProducts, plainText } from '@/lib/commerce';

/**
 * Home: the scents by full name, each with its one meaning line (the product's
 * short description), each linking to its own page. Renders nothing when the
 * catalogue is empty or unreachable, so the home page never shows a gap.
 */
export async function ScentList() {
  const products = await getProducts({});
  if (!products.length) return null;
  return (
    <section className="section" aria-labelledby="scents-heading">
      <div className="container-x">
        <h2 id="scents-heading" className="eyebrow mb-10">
          The scents
        </h2>
        <ul className="border-border divide-border divide-y border-y">
          {products.map((p) => (
            <li key={p._id}>
              <Link
                href={`/products/${p.slug}`}
                className="group block py-8 focus-visible:outline-none"
              >
                <span className="font-heading block text-2xl leading-snug group-hover:underline group-focus-visible:underline">
                  {p.name}
                </span>
                {p.shortDescription ? (
                  <span className="text-muted mt-2 block">{plainText(p.shortDescription)}</span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <Link href="/shop" className="btn btn-ghost">
            See the collection
          </Link>
        </p>
      </div>
    </section>
  );
}
