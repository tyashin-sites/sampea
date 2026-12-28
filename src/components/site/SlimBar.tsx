import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { BrandMark } from '@/components/kit/BrandMark';
import { Button } from '@/components/ui/Button';
import { getSiteAction } from '@/lib/action';
import { MenuButton } from './MenuButton';
import { SlimBarNav, SlimBarShell } from './SlimBarShell';
import { HeaderCart } from './SiteHeader';

/** A slim ink bar, once, in the layout. Past the first screen, on the way up only. */
export async function SlimBar() {
  const action = await getSiteAction();
  return (
    <SlimBarShell>
      <Link href="/" aria-label={`${siteConfig.name}, home`}>
        <BrandMark />
      </Link>
      <div className="hidden items-center gap-8 lg:flex">
        <SlimBarNav items={siteConfig.nav} />
        {action && (
          <Button
            href={action.cta.href}
            size="small"
            variant="line"
            className="px-4 py-[7px]"
          >
            {action.cta.label}
          </Button>
        )}
        <HeaderCart />
      </div>
      <div className="flex items-center gap-4 lg:hidden">
        <HeaderCart />
        <MenuButton />
      </div>
    </SlimBarShell>
  );
}
