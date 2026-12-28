import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site/SiteHeader';
import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';

export const metadata: Metadata = {
  title: 'Page not found | Sampéa',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Section ground="cream" bleed>
      <SiteHeader solidButton />
      <div className="flex min-h-[520px] flex-col items-start gap-6 px-margin pt-16 pb-[88px] md:min-h-[640px] md:gap-10 md:pt-28 md:pb-[136px]">
        <h1 className="t-h1 max-w-[8em]">You’ve just missed it.</h1>
        <p className="t-body-lg max-w-[460px]">
          Whatever was at this address has already left the room. The collection is still here.
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href="/shop">The collection</Button>
          <TextLink href="/find-yours">Find yours</TextLink>
        </div>
      </div>
    </Section>
  );
}
