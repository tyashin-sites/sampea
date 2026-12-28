import Link from 'next/link';
import type { ComponentProps, CSSProperties } from 'react';
import { cn } from '@/lib/utils';

type Shared = {
  /** A gold line, on ink and plum only. */
  gold?: boolean;
};

export type TextLinkProps = Shared &
  (
    | ({ href: string } & ComponentProps<typeof Link>)
    | ({ href?: undefined } & ComponentProps<'button'>)
  );

/** The quiet link: words on a one pixel line. A button without `href`. */
export function TextLink({ gold, className, style, ...rest }: TextLinkProps) {
  const cls = cn('text-link', className);
  const css = gold ? ({ '--link-line': 'var(--brand-accent)', ...style } as CSSProperties) : style;
  if (rest.href !== undefined) return <Link {...rest} className={cls} style={css} />;
  return <button type="button" {...rest} className={cls} style={css} />;
}
