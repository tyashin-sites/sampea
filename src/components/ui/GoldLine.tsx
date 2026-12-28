'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useRef } from 'react';
import { isInViewport, prefersReducedMotion } from '@/components/motion/env';
import { cn } from '@/lib/utils';

export interface GoldLineProps {
  /** The path, drawn left to right in a 1440 wide box. */
  d?: string;
  viewBox?: string;
  /** How far down the box the line runs, in percent: it draws when that point is reached. */
  at?: number;
  className?: string;
}

/**
 * The gold line, one pixel or so, drawing itself from left to right as you
 * reach it. Fills its positioned parent; the default is the path on Home's
 * first cream section.
 */
export function GoldLine({
  d = 'M0 560 C 200 548 380 590 620 612 S 960 664 1120 632 S 1340 560 1440 584',
  viewBox = '0 0 1440 700',
  at = 85,
  className,
}: GoldLineProps) {
  const line = useRef<SVGSVGElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const l = line.current;
    const m = mark.current;
    if (!l || !m || prefersReducedMotion() || isInViewport(m)) return;
    l.style.clipPath = 'inset(0 100% 0 0)';
    const stop = inView(
      m,
      () => {
        animate(
          l,
          { clipPath: ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)'] },
          { duration: 1.6, ease: [0.22, 1, 0.36, 1] }
        );
      },
      { margin: '0px 0px -12% 0px' }
    );
    return () => {
      stop();
      l.style.removeProperty('clip-path');
    };
  }, []);
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0', className)}>
      <span ref={mark} className="absolute left-0 h-px w-full" style={{ top: `${at}%` }} />
      <svg
        ref={line}
        viewBox={viewBox}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d={d}
          fill="none"
          stroke="var(--brand-accent)"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
