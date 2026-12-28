import { JsonLd } from '@/components/kit/JsonLd';
import { AccessForm } from '@/components/site/AccessForm';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { MAILTO_URL, siteConfig } from '@/config/site';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Contact | Sampéa',
  description:
    'Write to Sampéa at contact@houseofsampea.com, or send a message from this page. Ask about a scent, the bottle or the list for Canada and the US.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <Section ground="cream" bleed>
        <SiteHeader current="/contact" solidButton />
        <div className="flex flex-col items-start gap-8 px-margin pt-14 pb-[72px] md:gap-12 md:pt-[112px] md:pb-[136px]">
          <h1 className="t-h1">Write to us.</h1>
          {MAILTO_URL && (
            <a
              href={MAILTO_URL}
              className="t-display border-b border-on pb-1 text-[clamp(20px,6.6vw,84px)] leading-[1.3] whitespace-nowrap transition-opacity duration-300 hover:opacity-78"
            >
              {siteConfig.contact.email}
            </a>
          )}
          <p className="t-body-lg md:max-w-[480px]">
            Ask about a scent, the bottle or the list. Or tell us what you wear now and what’s wrong
            with it. We’d enjoy that.
          </p>
        </div>
        <div className="mx-margin flex flex-col gap-10 border-t border-border pt-14 pb-[88px] lg:flex-row lg:justify-between lg:gap-12 lg:pt-[88px] lg:pb-[160px]">
          <div className="flex flex-col items-start gap-4">
            <h2 className="t-h3">Or write it here.</h2>
            <p className="t-body md:max-w-[360px]">
              Only want to know when it opens? You don’t need a message for that.
            </p>
            <TextLink href="/request-access">Request access</TextLink>
          </div>
          <div className="w-full lg:max-w-[660px]">
            <AccessForm kind="message" />
          </div>
        </div>
      </Section>
    </>
  );
}
