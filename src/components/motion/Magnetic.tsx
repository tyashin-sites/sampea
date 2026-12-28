'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { hasFinePointer, prefersReducedMotion } from './env';

export interface MagneticProps {
  children: ReactNode;
  /** How far the content follows the pointer (0..1 of the offset). Default 0.35. */
  strength?: number;
  className?: string;
}

/**
 * Wrap a button or link so it leans toward the pointer while hovered. Fine
 * pointers only (mouse/trackpad), off under reduced motion; the wrapped
 * element keeps its own focus style and click target.
 */
export function Magnetic({ children, strength = 0.35, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  useEffect(() => {
    setOn(hasFinePointer() && !prefersReducedMotion());
  }, []);

  return (
    <motion.span
      ref={ref}
      className={className}
      style={{ display: 'inline-block', ...(on ? { x: sx, y: sy } : {}) }}
      onPointerMove={
        on
          ? (e) => {
              const r = ref.current?.getBoundingClientRect();
              if (!r) return;
              x.set((e.clientX - (r.left + r.width / 2)) * strength);
              y.set((e.clientY - (r.top + r.height / 2)) * strength);
            }
          : undefined
      }
      onPointerLeave={
        on
          ? () => {
              x.set(0);
              y.set(0);
            }
          : undefined
      }
    >
      {children}
    </motion.span>
  );
}
