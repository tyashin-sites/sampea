import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { BrandMark } from '@/components/kit/BrandMark';
import { CartLink } from '@/components/store/CartLink';
import { Button } from '@/components/ui/Button';
import { getSiteAction } from '@/lib/action';
import { getStoreInfo, isPurchasable, storeClientConfig } from '@/lib/commerce';
import { cn } from '@/lib/utils';
import { MenuButton } from './MenuButton';

export interface SiteHeaderProps {
  /** The menu item this page belongs to: '/shop' on the collection and on every scent. */
  current?: string;
  /** Fill the "Request access" button. On cream pages. */
  solidButton?: boolean;
  className?: string;
}

/** The cart appears only once the store can take a payment. */
export async function HeaderCart() {
  if (!isPurchasable(await getStoreInfo())) return null;
  return <CartLink client={storeClientConfig()} />;
}

/**
 * The header. It has no ground of its own: each page renders it first inside
 * its first section and it takes that section's text colour.
 */
export async function SiteHeader({ current, solidButton, className }: SiteHeaderProps) {
  const action = await getSiteAction();
  return (
    <header
      className={cn(
        'relative z-[5] flex items-center justify-between gap-8 px-margin py-3 lg:py-5',
        className
      )}
    >
      <Link href="/" aria-label={`${siteConfig.name}, home`}>
        <BrandMark />
      </Link>
      <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link"
            aria-current={item.href === current ? 'true' : undefined}
          >
            {item.label}
          </Link>
        ))}
        {action && (
          <Button
            href={action.cta.href}
            size="small"
            variant={solidButton ? 'solid' : 'line'}
            aria-current={action.cta.href === current ? 'true' : undefined}
          >
            {action.cta.label}
          </Button>
        )}
        <HeaderCart />
      </nav>
      <div className="flex items-center gap-4 lg:hidden">
        <HeaderCart />
        <MenuButton />
      </div>
      {/* Where "Skip to content" lands: after the menu. */}
      <span id="content" tabIndex={-1} className="absolute bottom-0 left-0" />
    </header>
  );
}
