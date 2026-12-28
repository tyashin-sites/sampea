'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useRef, type ElementType, type ReactNode, type RefObject } from 'react';
import { isInViewport, prefersReducedMotion } from './env';

export type RevealVariant = 'fade' | 'rise' | 'mask' | 'blur';

type Keyframes = Record<string, string | number>;

const HIDDEN: Record<RevealVariant, Keyframes> = {
  fade: { opacity: 0 },
  rise: { opacity: 0, transform: 'translate3d(0, 2.5rem, 0)' },
  mask: { clipPath: 'inset(0% 0% 100% 0%)', transform: 'translate3d(0, 1.5rem, 0)' },
  blur: { opacity: 0, filter: 'blur(14px)', transform: 'scale(1.03)' },
};

const SHOWN: Record<RevealVariant, Keyframes> = {
  fade: { opacity: 1 },
  rise: { opacity: 1, transform: 'translate3d(0, 0rem, 0)' },
  mask: { clipPath: 'inset(0% 0% 0% 0%)', transform: 'translate3d(0, 0rem, 0)' },
  blur: { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' },
};

const EASE = [0.22, 1, 0.36, 1] as const;

function setStyles(el: HTMLElement, styles: Keyframes) {
  for (const [k, v] of Object.entries(styles))
    el.style.setProperty(k === 'clipPath' ? 'clip-path' : k, String(v));
}

export interface UseRevealOptions {
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
  once?: boolean;
  /** Share of the element that must be visible to trigger (0..1). */
  amount?: number;
}

/**
 * Progressive-enhancement reveal for any element ref. The server HTML is
 * always visible. After mount, and only if the element is NOT already in the
 * viewport and the visitor allows motion, it is put into its start state and
 * animated in when it scrolls into view. Content already on screen (the hero,
 * the LCP element) is never hidden after the fact.
 */
export function useReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  { variant = 'rise', delay = 0, duration = 0.9, once = true, amount = 0.2 }: UseRevealOptions = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isInViewport(el)) return;
    setStyles(el, HIDDEN[variant]);
    const stop = inView(
      el,
      () => {
        animate(el, SHOWN[variant], { duration, delay, ease: EASE });
        if (once) return undefined;
        return () => {
          animate(el, HIDDEN[variant], { duration: duration * 0.5, ease: EASE });
        };
      },
      { amount }
    );
    return () => {
      stop();
      el.style.removeProperty('opacity');
      el.style.removeProperty('transform');
      el.style.removeProperty('clip-path');
      el.style.removeProperty('filter');
    };
  }, [ref, variant, delay, duration, once, amount]);
}

export interface RevealProps extends UseRevealOptions {
  children: ReactNode;
  /** Element to render. Default `div`. */
  as?: ElementType;
  className?: string;
  id?: string;
}

/** Scroll-triggered entrance for a block. See useReveal for the rules. */
export function Reveal({ children, as: Tag = 'div', className, id, ...options }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref, options);
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
