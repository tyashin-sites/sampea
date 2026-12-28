'use client';

/**
 * Browser checks shared by the motion primitives. Every function is safe to
 * call during SSR (it answers the "do nothing" value there).
 */

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function hasFinePointer(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

/**
 * True when any part of the element is inside the viewport right now. Used to
 * decide whether an element may be put into its hidden start state: content
 * the visitor can already see is never hidden after the fact.
 */
export function isInViewport(el: Element): boolean {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const vw = window.innerWidth || document.documentElement.clientWidth;
  return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
}
