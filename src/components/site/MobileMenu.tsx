import Link from 'next/link';
import { MAILTO_URL, siteConfig } from '@/config/site';
import { BrandMark } from '@/components/kit/BrandMark';
import { Button } from '@/components/ui/Button';
import { getSiteAction } from '@/lib/action';
import { MenuDialog } from './MenuDialog';

/** The full-screen menu, once, in the layout. MenuButton opens it. */
export async function MobileMenu() {
  const action = await getSiteAction();
  return (
    <MenuDialog
      brand={
        <Link href="/" aria-label={`${siteConfig.name}, home`}>
          <BrandMark />
        </Link>
      }
    >
      <nav aria-label="Main" className="flex flex-col px-margin py-8 min-[380px]:py-12">
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="t-display py-1.5 text-[42px] leading-[50px]"
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-6 px-margin pb-10">
        {action && (
          <Button href={action.cta.href} block>
            {action.cta.label}
          </Button>
        )}
        {MAILTO_URL && (
          <a href={MAILTO_URL} className="self-start text-[16px] leading-6">
            {siteConfig.contact.email}
          </a>
        )}
      </div>
    </MenuDialog>
  );
}
