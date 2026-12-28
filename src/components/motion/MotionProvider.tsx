'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { SmoothScroll } from './SmoothScroll';
import '../director-kit.css';

export interface MotionProviderProps {
  children: ReactNode;
  /** Turn smooth scrolling off for this site. Default on. */
  smoothScroll?: boolean;
  /** Anchor-link offset passed to SmoothScroll (negative header height). */
  anchorOffset?: number;
}

/**
 * The one wrapper a layout renders around `{children}`: motion respects the
 * visitor's reduced-motion setting everywhere, and the page scrolls with Lenis.
 */
export function MotionProvider({
  children,
  smoothScroll = true,
  anchorOffset,
}: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      {smoothScroll ? (
        <SmoothScroll anchorOffset={anchorOffset}>{children}</SmoothScroll>
      ) : (
        children
      )}
    </MotionConfig>
  );
}
