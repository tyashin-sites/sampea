import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { JsonLd } from '@/components/kit/JsonLd';
import { RoomsNearby, roomsNear } from '@/components/scent/RoomsNearby';
import { ScentAsk } from '@/components/scent/ScentAsk';
import { ScentBar } from '@/components/scent/ScentBar';
import { HERO_ACTION, ScentHero } from '@/components/scent/ScentHero';
import { ScentStory } from '@/components/scent/ScentStory';
import { siteConfig } from '@/config/site';
import { findScent, getScents, storePhoto, storeWords, type Scent } from '@/content/scents';
import { formatPrice, getStoreInfo, isPurchasable, offerPrice } from '@/lib/commerce';
import { optimizedSrc } from '@/lib/img';
import { breadcrumbLd, productLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

// The store is read, and the form's key exists, only at runtime.
export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

function describe({ world, name, ...scent }: Scent): string {
  if (world) return `${world.turn} ${world.wear}`;
  return storeWords({ world, name, ...scent }) || `${name}, 30 ml, 40% perfume oil, by Sampéa.`;
}

function pictureOf(scent: Scent): string | undefined {
  const src = scent.world?.picture.src ?? storePhoto(scent);
  return src ? optimizedSrc(src, 1200) : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await findScent((await params).slug);
  if (found.status !== 'found') return {};
  const { scent } = found;
  return pageMetadata({
    title: `${scent.name} | Sampéa`,
    description: describe(scent),
    path: scent.path,
    image: pictureOf(scent),
  });
}

export default async function ScentPage({ params }: Props) {
  const found = await findScent((await params).slug);
  if (found.status === 'missing') notFound();
  if (found.status === 'moved') permanentRedirect(found.path);
  if (found.status === 'error') throw new Error('The store could not be read.');

  const { scent } = found;
  const { world, product } = scent;
  const [store, all] = await Promise.all([getStoreInfo(), getScents()]);
  // A scent with no price yet stays on the list, even once the store can sell.
  const onSale = store && isPurchasable(store) && product.price > 0 ? store : null;
  const soldOut = Boolean(product.trackInventory) && (product.stock ?? 0) <= 0;
  const action = onSale ? 'Add to cart' : 'Request access';
  const image = pictureOf(scent);

  return (
    <>
      <ScentHero scent={scent} action={action} />
      {world && <ScentStory world={world} />}
      <ScentAsk
        scent={scent}
        sale={
          onSale && {
            price: formatPrice(product.price, onSale.currency, siteConfig.locale),
            soldOut,
          }
        }
      />
      <RoomsNearby rooms={roomsNear(scent, all)} />
      <ScentBar
        name={scent.name}
        action={action}
        after={HERO_ACTION}
        ground={world?.ground ?? 'var(--brand-plum)'}
        on={world?.on ?? 'cream'}
      />
      <JsonLd
        nodes={[
          productLd({
            name: scent.name,
            description: describe(scent),
            path: scent.path,
            images: image ? [image] : [],
            offer: onSale
              ? {
                  price: offerPrice(product.price, onSale.currency),
                  currency: onSale.currency,
                  inStock: !soldOut,
                }
              : undefined,
          }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'The collection', path: '/shop' },
            { name: scent.name, path: scent.path },
          ]),
        ]}
      />
    </>
  );
}
