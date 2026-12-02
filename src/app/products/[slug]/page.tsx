import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { siteConfig } from '@/config/site';
import { Breadcrumbs, JsonLd } from '@/components/kit';
import { BuyBox, ProductGallery, RelatedProducts, Reviews } from '@/components/store';
import {
  breadcrumbLd,
  organizationLd,
  productLd,
  websiteLd,
  ORG_ID,
  WEBSITE_ID,
} from '@/lib/schema';
import {
  getCategories,
  getProduct,
  detailItems,
  getStoreInfo,
  isPurchasable,
  offerPrice,
  plainText,
  primaryImage,
  productDetails,
  sortedImages,
  type StoreProduct,
} from '@/lib/commerce';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

async function load(slug: string): Promise<StoreProduct | null> {
  const r = await getProduct(slug);
  if (r.status === 'error') throw new Error('The store could not be reached.');
  return r.status === 'found' ? r.product : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await load(slug);
  if (!p) return {};
  return pageMetadata({
    title: (p.seo?.metaTitle || p.name).slice(0, 60),
    description: (p.seo?.metaDescription || plainText(p.shortDescription || p.description)).slice(0, 155),
    path: `/products/${p.slug}`,
    image: p.seo?.ogImage || primaryImage(p)?.url,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await load(slug);
  if (!product) notFound();
  const [store, categories] = await Promise.all([getStoreInfo(), getCategories()]);
  const category = product.categoryId
    ? (categories.find((c) => c._id === String(product.categoryId)) ?? null)
    : null;
  const path = `/products/${product.slug}`;
  // The shop crumb carries the shop page's own name, and a category with the
  // same name is not repeated after it ("Home › Shop › The collection" on a
  // shop renamed "The collection", issue 123).
  const shopLabel = siteConfig.commerce?.shopLabel || 'Shop';
  const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: shopLabel, path: '/shop' },
    ...(category && !sameName(category.name, shopLabel)
      ? [{ name: category.name, path: `/shop/${category.slug}` }]
      : []),
    { name: product.name, path },
  ];
  const seller = store && isPurchasable(store) && product.price > 0 ? store : null;
  const inStock = product.trackInventory === false || (product.stock ?? 0) > 0 || Boolean(product.variants?.length);
  const paragraphs = (product.description ?? '')
    .split(/<\/p>|\n\s*\n/)
    .map(plainText)
    .filter(Boolean);
  // What the owner wrote for this product in the fields the site's strategy
  // planned (issue 124). Stored order is the order to read them in.
  const details = productDetails(product);
  return (
    <>
      <JsonLd
        nodes={[
          organizationLd('Store'),
          websiteLd(),
          breadcrumbLd(crumbs),
          // Search engines treat a Product with no offer, review or rating as
          // an error, and a pre-launch product has no price: until the store
          // can sell, the page describes the product as an ItemPage instead.
          seller
            ? productLd({
                name: product.name,
                description: plainText(product.shortDescription || product.description).slice(0, 500),
                path,
                images: sortedImages(product).map((i) => i.url),
                sku: product.sku,
                offer: { price: offerPrice(product.price, seller.currency), currency: seller.currency, inStock },
              })
            : {
                '@type': 'ItemPage',
                '@id': `${siteUrl(path)}#webpage`,
                url: siteUrl(path),
                name: product.name,
                description: plainText(product.shortDescription || product.description).slice(0, 500),
                inLanguage: siteConfig.language,
                isPartOf: { '@id': WEBSITE_ID },
                about: { '@id': ORG_ID },
                ...(primaryImage(product)
                  ? { primaryImageOfPage: { '@type': 'ImageObject', url: primaryImage(product)!.url } }
                  : {}),
              },
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <ProductGallery product={product} />
          <div className="lg:pt-6">
            <h1 className="tt-display">{product.name}</h1>
            {product.shortDescription ? (
              <p className="lead mt-5">{plainText(product.shortDescription)}</p>
            ) : null}
            <div className="mt-8">
              <BuyBox product={product} store={store} />
            </div>
            {paragraphs.length ? (
              <div className="mt-10 grid gap-4 leading-relaxed">
                {paragraphs.map((t, i) => (
                  <p key={i}>{t}</p>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
      {details.length ? (
        <section className="section" aria-label={`About ${product.name}`}>
          <div className="container-x">
            <div className="rule" />
            <dl className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
              {details.map((d) => (
                <div key={d.key || d.label} className={d.kind === 'text' ? 'lg:col-span-2 max-w-3xl' : undefined}>
                  <dt className="eyebrow">{d.label}</dt>
                  <dd className="mt-4">
                    {d.kind === 'list' ? (
                      <ul className="grid gap-2 leading-relaxed">
                        {detailItems(d.value).map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    ) : d.kind === 'line' ? (
                      <p className="tt-2">{plainText(d.value)}</p>
                    ) : (
                      <div className="grid gap-4 leading-relaxed">
                        {d.value
                          .split(/<\/p>|\n\s*\n/)
                          .map(plainText)
                          .filter(Boolean)
                          .map((t, i) => (
                            <p key={i}>{t}</p>
                          ))}
                      </div>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
      <Reviews productId={product._id} />
      <RelatedProducts slug={product.slug} />
    </>
  );
}
