'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState, type ReactNode } from 'react';

let hydrated = false;

/**
 * Subtle fade between pages. Render it from `app/template.tsx`:
 * `export default function Template({ children }) { return <RouteFade>{children}</RouteFade>; }`
 * The first page load is never faded (its content is server HTML and may hold
 * the LCP element); only client-side navigations fade in. Off under reduced motion.
 */
export function RouteFade({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  // False only for a template mounted after the first page finished hydrating.
  const [first] = useState(() => !hydrated);
  useEffect(() => {
    hydrated = true;
  }, []);
  if (first || reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
