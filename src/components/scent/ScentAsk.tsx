import { AccessForm } from '@/components/site/AccessForm';
import { Dressed } from '@/components/scent/Dressed';
import { AddToCart } from '@/components/store/AddToCart';
import { Photo } from '@/components/ui/Photo';
import { Questions } from '@/components/ui/Questions';
import { Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import { TextLink } from '@/components/ui/TextLink';
import { MAILTO_URL, siteConfig } from '@/config/site';
import { BOTTLE } from '@/content/media';
import type { Scent } from '@/content/scents';
import { storeClientConfig } from '@/lib/commerce';

export interface Sale {
  /** Already written out: "$120.00". */
  price: string;
  soldOut: boolean;
}

/** What you get and what happens next. `sale` is null until the store can sell this scent. */
export function ScentAsk({ scent, sale }: { scent: Scent; sale: Sale | null }) {
  const { email } = siteConfig.contact;
  const mail = MAILTO_URL ? (
    <a href={MAILTO_URL} className="underline underline-offset-4">
      {email}
    </a>
  ) : (
    email
  );
  const variants = (scent.product.variants ?? [])
    .filter((v) => v.isActive !== false)
    .flatMap((v) => {
      const id = v._id ?? v.id;
      return id ? [{ id, name: v.name }] : [];
    });

  return (
    <Section
      id="ask"
      ground="cream"
      className="flex flex-col gap-7 pt-[72px] pb-[88px] md:gap-[72px] md:pt-[136px] md:pb-[144px] lg:flex-row lg:gap-[8%]"
    >
      <Rise className="flex flex-col items-start gap-7 md:gap-8 lg:max-w-[460px] lg:flex-[1_1_380px]">
        <Photo
          picture={BOTTLE.wordmark}
          whole={[1600, 1460]}
          sizes="280px"
          className="w-[200px] md:w-[280px]"
        />
        <p className="t-body">30 ml, 40% perfume oil, in the same clear bottle as every Sampéa scent.</p>
        <TextLink href="/the-bottle" className="hidden md:inline-block">
          The bottle
        </TextLink>
      </Rise>
      <div className="flex flex-col gap-7 md:max-w-[760px] md:gap-12 lg:flex-[999_1_560px]">
        {sale ? (
          <>
            <h2 className="t-h3">{scent.name} is on sale.</h2>
            <p className="t-lead">{sale.price}</p>
            <Dressed>
              <AddToCart
                client={storeClientConfig()}
                productId={scent.product._id}
                variants={variants}
                soldOut={sale.soldOut}
              />
              <TextLink href="/cart" className="mt-2">
                See your cart
              </TextLink>
            </Dressed>
          </>
        ) : (
          <>
            <h2 className="t-h3">
              Not on sale yet. Leave your name and we’ll write to you when it opens.
            </h2>
            <AccessForm context={scent.name} />
          </>
        )}
        <Questions
          items={[
            {
              q: 'Can I try it first?',
              a: sale ? (
                <>Write to {mail} before you buy and ask us.</>
              ) : (
                'We haven’t settled how yet. The list will hear first.'
              ),
              open: true,
            },
            {
              q: sale ? 'Where is it sold?' : 'Where will it be sold?',
              a: 'Canada and the US to begin with.',
            },
            { q: 'How do I reach you?', a: <>Write to {mail}.</> },
          ]}
        />
      </div>
    </Section>
  );
}
