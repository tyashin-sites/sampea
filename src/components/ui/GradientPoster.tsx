import type { ReactNode } from 'react';

export interface GradientPosterProps {
  /** Same colours you give LiquidBackdrop (CSS colours or var(--brand-*)). First = ground. */
  colors: string[];
  className?: string;
  /** Optional content layered on top (e.g. a product photo). */
  children?: ReactNode;
}

/**
 * A server-rendered, zero-JS stand-in for a LiquidBackdrop (or any scene on a
 * coloured ground): soft layered radial gradients in the same colours. Use it
 * as a Scene's `poster`; it is also what reduced-motion and no-WebGL visitors see.
 */
export function GradientPoster({ colors, className, children }: GradientPosterProps) {
  const [c0 = '#111', c1 = c0, c2 = c1, c3 = c2] = colors;
  const background = [
    `radial-gradient(60% 55% at 22% 30%, ${c1} 0%, transparent 70%)`,
    `radial-gradient(50% 60% at 78% 68%, ${c2} 0%, transparent 72%)`,
    `radial-gradient(40% 40% at 60% 20%, ${c3} 0%, transparent 70%)`,
    c0,
  ].join(', ');
  return (
    <div
      className={className}
      style={{ position: 'relative', width: '100%', height: '100%', background }}
    >
      {children}
    </div>
  );
}
