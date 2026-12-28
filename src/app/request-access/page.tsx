import { JsonLd } from '@/components/kit/JsonLd';
import { AccessForm } from '@/components/site/AccessForm';
import { PictureHero } from '@/components/site/Hero';
import { SiteHeader } from '@/components/site/SiteHeader';
import { siteConfig } from '@/config/site';
import { PICTURES } from '@/content/media';
import { breadcrumbLd } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata = pageMetadata({
  title: 'Request access | Sampéa',
  description:
    'Leave your name. When Sampéa opens, first in Canada and the US, the list hears before anyone. That includes how to try a scent.',
  path: '/request-access',
});

const GROUND = '#14110f';
const SCRIM =
  'linear-gradient(90deg, #14110f 0%, #14110f 16%, rgb(20 17 15 / 0.8) 36%, rgb(20 17 15 / 0) 62%), linear-gradient(180deg, rgb(20 17 15 / 0.6), rgb(20 17 15 / 0) 18%)';

export default function RequestAccessPage() {
  const { email } = siteConfig.contact;
  return (
    <>
      <JsonLd
        nodes={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Request access', path: '/request-access' },
          ]),
        ]}
      />
      <PictureHero
        picture={{ ...PICTURES.access, focus: '50% 40%', focusPhone: '82% 20%' }}
        ground={GROUND}
        on="cream"
        shift="14%"
        height={900}
        phone="380px"
        scrim={SCRIM}
        header={<SiteHeader current="/request-access" />}
      >
        <div className="flex w-full flex-col gap-6 md:max-w-[640px] md:gap-9 md:pb-4">
          <h1 className="t-h1-form">Have your answer ready.</h1>
          <p className="t-body-lg md:max-w-[460px]">
            <span className="hidden md:inline">Leave your name. </span>
            When the house opens, first in Canada and the US, the list hears before anyone. That
            includes how to try a scent.
          </p>
          <AccessForm context="Request access page" />
          {email && (
            <p className="hidden text-[16px] leading-[26px] text-[#d8cec0] md:block">
              Or write to{' '}
              <a href={`mailto:${email}`} className="text-on underline">
                {email}
              </a>
            </p>
          )}
        </div>
      </PictureHero>
    </>
  );
}
