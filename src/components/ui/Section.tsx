import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { groundProps, type Ground } from './ground';

export interface SectionProps {
  ground: Ground;
  children: ReactNode;
  id?: string;
  /** Vertical padding and layout. The side margin is already there. */
  className?: string;
  /** Let pictures reach the edges: no side margin. */
  bleed?: boolean;
  'aria-labelledby'?: string;
}

/** A band of the page on one ground. */
export function Section({ ground, children, className, bleed, ...rest }: SectionProps) {
  const g = groundProps(ground);
  return (
    <section
      {...rest}
      style={g.style}
      className={cn(g.className, 'relative', !bleed && 'px-margin', className)}
    >
      {children}
    </section>
  );
}
