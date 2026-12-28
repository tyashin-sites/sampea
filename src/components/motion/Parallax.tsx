'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';

export interface ParallaxProps {
  children: ReactNode;
  /**
   * Movement per scroll, as a share of the element's own travel through the
   * viewport. 0.2 drifts gently against the scroll; negative moves with it.
   * Keep within -0.5..0.5. Default 0.15.
   */
  speed?: number;
  className?: string;
}

/**
 * Translates its content while its box passes through the viewport. The box
 * itself never moves (only a transform on the inner layer), so there is no
 * layout shift. Static under reduced motion and before hydration.
 */
export function Parallax({ children, speed = 0.15, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clamped = Math.max(-0.5, Math.min(0.5, speed));
  const y = useTransform(scrollYProgress, [0, 1], [`${clamped * 100}%`, `${-clamped * 100}%`]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduce ? undefined : { y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  );
}
