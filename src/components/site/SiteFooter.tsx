import Link from 'next/link';
import { MAILTO_URL, siteConfig } from '@/config/site';
import { getSiteAction } from '@/lib/action';

const HELP = [
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export async function SiteFooter() {
  const action = await getSiteAction();
  const columns = [
    siteConfig.nav,
    [...(action ? [action.cta] : []), ...HELP, ...siteConfig.legalNav],
  ];
  return (
    <footer className="ground on-cream ground-ink flex flex-col gap-8 px-margin pt-[72px] pb-10 text-[17px] leading-6 md:flex-row md:flex-wrap md:justify-between md:gap-x-24 md:gap-y-12 md:pt-20 md:text-[16px]">
      <div className="flex flex-col items-start gap-8 md:max-w-[460px] md:flex-[1_1_320px] md:gap-5">
        <span className="brand-wordmark hidden leading-6! md:block">{siteConfig.name}</span>
        <p className="t-display text-[26px] leading-[34px] md:text-[28px] md:leading-[38px]">
          Launching in Canada and the US.
        </p>
        {MAILTO_URL && <a href={MAILTO_URL}>{siteConfig.contact.email}</a>}
      </div>
      <nav
        id="footer-menu"
        aria-label="Footer"
        className="grid grid-cols-2 gap-x-6 md:flex md:gap-x-20"
      >
        {columns.map((items, i) => (
          <div key={i} className="flex flex-col items-start">
            {items.map((it) => (
              <Link
                key={it.href}
                href={it.href}
                className="py-2.5 transition-opacity duration-300 hover:opacity-78 md:py-2"
              >
                {it.label}
              </Link>
            ))}
          </div>
        ))}
      </nav>
      <p className="t-small text-muted md:basis-full">
        © 2026 Sampéa. Bottle images are 3D renders of the Sampéa bottle.
      </p>
    </footer>
  );
}
