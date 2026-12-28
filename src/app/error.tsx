'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition } from 'react';
import { MAILTO_URL, siteConfig } from '@/config/site';
import { Button } from '@/components/ui/Button';

/** Something broke on our side. No store, no header data: nothing here can fail too. */
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <section className="ground on-ink ground-cream px-margin">
      <header className="py-3 lg:py-5">
        <Link href="/" className="inline-block" aria-label={`${siteConfig.name}, home`}>
          <span className="brand-wordmark">{siteConfig.name}</span>
        </Link>
      </header>
      <div
        id="content"
        tabIndex={-1}
        className="flex min-h-[520px] flex-col items-start gap-6 pt-16 pb-[88px] md:min-h-[640px] md:gap-10 md:pt-28 md:pb-[136px]"
      >
        <h1 className="t-h1 max-w-[8em]">Give us a second.</h1>
        <p className="t-body-lg max-w-[460px]">
          This page didn’t open the way it should have, and that’s on us. Try it once more.
          {MAILTO_URL && (
            <>
              {' '}
              If it still won’t, write to{' '}
              <a href={MAILTO_URL} className="underline underline-offset-4">
                {siteConfig.contact.email}
              </a>
              .
            </>
          )}
        </p>
        <Button
          onClick={() =>
            startTransition(() => {
              router.refresh();
              reset();
            })
          }
        >
          Try again
        </Button>
      </div>
    </section>
  );
}
