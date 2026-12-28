'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

let hydrated = false;

export interface PageCurtainProps {
  children: ReactNode;
  /** Any CSS colour or gradient, e.g. `var(--brand-ink)`. */
  color?: string;
  duration?: number;
}

/**
 * A page turn between routes: the new page arrives behind a coloured curtain
 * that lifts. Use from `app/template.tsx` INSTEAD of RouteFade. The first page
 * load has no curtain (it holds the LCP element); off under reduced motion.
 */
export function PageCurtain({
  children,
  color = 'var(--brand-ink)',
  duration = 0.9,
}: PageCurtainProps) {
  const reduce = useReducedMotion();
  const [first] = useState(() => !hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);
  if (first || reduce) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 60,
          background: color,
          transformOrigin: 'top',
          pointerEvents: 'none',
        }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration, ease: [0.76, 0, 0.24, 1] }}
      />
      {children}
    </>
  );
}
