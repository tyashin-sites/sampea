import type { Metadata, Viewport } from 'next';
import { siteConfig } from '@/config/site';
import { BrandKitStyle } from '@/components/kit/BrandKitStyle';
import { JsonLd } from '@/components/kit/JsonLd';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { MobileMenu } from '@/components/site/MobileMenu';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SlimBar } from '@/components/site/SlimBar';
import { WorldCurtain } from '@/components/site/WorldCurtain';
import { Grain } from '@/components/ui/Grain';
import { organizationLd, websiteLd } from '@/lib/schema';
import { SITE, siteUrl } from '@/lib/seo';
import { figtree, fraunces, outfit } from './fonts';
import './globals.css';

// No title template: the owner fixed the titles, so every page writes its own in full.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl('/')),
  title: 'Sampéa | A perfume house',
  description: siteConfig.description,
  openGraph: { siteName: SITE.name, locale: SITE.locale, images: [SITE.defaultOgImage] },
};

export const viewport: Viewport = { themeColor: '#1c1a1f' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${fraunces.variable} ${figtree.variable} ${outfit.variable}`}
    >
      <head>
        <BrandKitStyle />
      </head>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider smoothScroll={false}>
          <main id="main">{children}</main>
          <SiteFooter />
          <SlimBar />
          <MobileMenu />
        </MotionProvider>
        <WorldCurtain />
        <Grain fixed opacity={0.05} />
        <JsonLd nodes={[organizationLd(), websiteLd()]} />
      </body>
    </html>
  );
}
