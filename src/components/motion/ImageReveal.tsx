'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { isInViewport, prefersReducedMotion } from './env';

export type ImageRevealFrom = 'center' | 'bottom' | 'top' | 'left' | 'right';

const CLOSED: Record<ImageRevealFrom, string> = {
  center: 'inset(0% 50% 0% 50%)',
  bottom: 'inset(100% 0% 0% 0%)',
  top: 'inset(0% 0% 100% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
};
const EASE = [0.22, 1, 0.36, 1] as const;

export interface ImageRevealProps {
  children: ReactNode;
  /** The edge the image opens from. `center` opens like a door. */
  from?: ImageRevealFrom;
  /** How far the picture settles back while the frame opens (1 = none). */
  zoom?: number;
  duration?: number;
  delay?: number;
  className?: string;
}

/**
 * A photograph that opens: the frame uncovers while the picture inside settles
 * back. For large images below the fold. Server HTML is always visible; it is
 * closed only after mount and only while off screen (same rules as Reveal).
 */
export function ImageReveal({
  children,
  from = 'bottom',
  zoom = 1.14,
  duration = 1.5,
  delay = 0,
  className = '',
}: ImageRevealProps) {
  const frame = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = frame.current;
    const p = picture.current;
    if (!f || !p || prefersReducedMotion() || isInViewport(f)) return;
    // The clip sits on the inner box: a clipped-away frame never "intersects".
    p.style.setProperty('clip-path', CLOSED[from]);
    p.style.setProperty('transform', `scale(${zoom})`);
    const stop = inView(
      f,
      () => {
        animate(
          p,
          { clipPath: 'inset(0% 0% 0% 0%)', transform: 'scale(1)' },
          { duration, delay, ease: EASE }
        );
      },
      { amount: 0.25 }
    );
    return () => {
      stop();
      p.style.removeProperty('clip-path');
      p.style.removeProperty('transform');
    };
  }, [from, zoom, duration, delay]);
  return (
    <div ref={frame} className={className} style={{ overflow: 'clip' }}>
      <div ref={picture} style={{ width: '100%', height: '100%' }}>
        {children}
      </div>
    </div>
  );
}
