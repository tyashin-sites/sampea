import type { Metadata } from 'next';
import { Dressed } from '@/components/scent/Dressed';
import { SiteHeader } from '@/components/site/SiteHeader';
import { CartView } from '@/components/store/CartView';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { siteConfig } from '@/config/site';
import { getStoreInfo, isPurchasable, storeClientConfig } from '@/lib/commerce';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Your cart | Sampéa',
    description: 'The scents you have chosen.',
    path: '/cart',
  }),
  robots: { index: false, follow: true },
};

export default async function CartPage() {
  const open = isPurchasable(await getStoreInfo());
  return (
    <Section ground="cream" bleed className="min-h-[72svh]">
      <SiteHeader solidButton />
      <div className="flex flex-col gap-10 px-margin pt-12 pb-[88px] md:gap-14 md:pt-[88px] md:pb-[144px]">
        <h1 className="t-h1">Your cart</h1>
        {open ? (
          <Dressed>
            <CartView client={storeClientConfig()} locale={siteConfig.locale} />
          </Dressed>
        ) : (
          // No prices and no checkout before the store can sell.
          <div className="flex flex-col items-start gap-8">
            <p className="t-lead md:max-w-[520px]">
              Nothing is on sale yet. Leave your name and we’ll write to you when it opens.
            </p>
            <Button href="/request-access">Request access</Button>
          </div>
        )}
      </div>
    </Section>
  );
}
