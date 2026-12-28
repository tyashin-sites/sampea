import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface Look {
  children: ReactNode;
  /** `solid` is the one action; `line` is the outlined button in the header. */
  variant?: 'solid' | 'line';
  size?: 'normal' | 'small';
  /** Full width. */
  block?: boolean;
  className?: string;
}

export type ButtonProps = Look &
  (
    | ({ href: string } & Omit<ComponentProps<typeof Link>, keyof Look | 'href'>)
    | ({ href?: undefined } & Omit<ComponentProps<'button'>, keyof Look>)
  );

/** A square button in the colours of the ground it stands on. A link with `href`. */
export function Button({
  variant = 'solid',
  size = 'normal',
  block,
  className,
  children,
  ...rest
}: ButtonProps) {
  const cls = cn(
    'btn',
    variant === 'solid' ? 'btn-solid' : 'btn-line',
    size === 'small' && 'btn-small',
    block && 'block w-full',
    className
  );
  if (rest.href !== undefined)
    return (
      <Link {...rest} className={cls}>
        {children}
      </Link>
    );
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}
