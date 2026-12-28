'use client';

import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from './env';
import '../director-kit.css';

const LenisContext = createContext<Lenis | null>(null);

/** The page's Lenis instance, or null (reduced motion, before mount, SSR). */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}

export interface SmoothScrollProps {
  children: ReactNode;
  /** Lenis lerp (0..1). Lower = heavier glide. Default 0.1. */
  lerp?: number;
  /** Offset for anchor links, e.g. the fixed header height as a negative number. */
  anchorOffset?: number;
}

/**
 * Smooth (inertial) scrolling on the document root with Lenis. Off under
 * prefers-reduced-motion and for touch input (native scrolling there). Anchor
 * links (`href="#id"`) are handled by Lenis so they glide too. Native scroll
 * position stays the source of truth, so `position: sticky`, IntersectionObserver
 * and motion's useScroll keep working.
 */
export function SmoothScroll({ children, lerp = 0.1, anchorOffset = 0 }: SmoothScrollProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let instance: Lenis | null = null;
    const start = () => {
      if (instance || prefersReducedMotion()) return;
      instance = new Lenis({
        lerp,
        autoRaf: true,
        anchors: { offset: anchorOffset },
        syncTouch: false,
      });
      setLenis(instance);
    };
    const stop = () => {
      instance?.destroy();
      instance = null;
      setLenis(null);
    };
    start();
    const onChange = () => (mq.matches ? stop() : start());
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      stop();
    };
  }, [lerp, anchorOffset]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
