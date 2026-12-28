'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/components/motion/env';
import s from './Curtain.module.css';

const EASE = 'cubic-bezier(.22,1,.36,1)';
const IN = 350;
const OUT = 700;
/** However slow the next page is, the curtain never covers for longer. */
const LONGEST = 800;

/**
 * Decoration laid over the page: it never takes a pointer, never delays or
 * cancels a click, and always leaves by itself.
 */
export function Curtain({ grounds }: { grounds: Record<string, string> }) {
  const el = useRef<HTMLDivElement>(null);
  const run = useRef<{ from: string; since: number; cover: Animation; leave: () => void } | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const curtain = el.current;
    if (!curtain) return;
    let limit: ReturnType<typeof setTimeout>;

    const clear = () => {
      clearTimeout(limit);
      run.current = null;
      for (const a of curtain.getAnimations()) a.cancel();
      if (curtain.matches(':popover-open')) curtain.hidePopover();
    };

    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;
      // data-stay: a first tap that only brings a name forward (Linger).
      if ('stay' in link.dataset || link.target === '_blank' || link.hasAttribute('download'))
        return;
      if (link.origin !== window.location.origin || link.pathname === window.location.pathname)
        return;
      if (prefersReducedMotion() || typeof curtain.showPopover !== 'function') return;

      clear();
      const path = link.pathname;
      curtain.style.background =
        grounds[path] ?? (path.startsWith('/products/') ? grounds['/products/*'] : grounds['*']);
      curtain.showPopover();
      const cover = curtain.animate(
        { clipPath: ['inset(0 100% 0 0)', 'inset(0 0 0 0)'] },
        { duration: IN, easing: EASE, fill: 'forwards' }
      );
      const leave = () => {
        if (run.current !== mine) return;
        run.current = null;
        clearTimeout(limit);
        const leaving = curtain.animate(
          { clipPath: ['inset(0 0 0 0)', 'inset(0 0 0 100%)'] },
          { duration: OUT, easing: EASE, fill: 'forwards' }
        );
        leaving.finished.then(clear, () => undefined);
      };
      const mine = {
        from: window.location.pathname,
        since: performance.now(),
        cover,
        leave,
      };
      run.current = mine;
      limit = setTimeout(leave, LONGEST);
    };

    // Capture: runs before the link itself, so colour starts on the same frame.
    document.addEventListener('click', onClick, true);
    // Back to a page the browser kept: it may have been frozen mid-curtain.
    const onShow = (e: PageTransitionEvent) => e.persisted && clear();
    window.addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onShow);
      clear();
    };
  }, [grounds]);

  // The new page is in place, before it is painted. If it was faster than the
  // colour, the colour jumps the rest of the way, so the page is never seen
  // first; then it goes, no sooner than it would have finished arriving.
  useLayoutEffect(() => {
    const now = run.current;
    if (!now || now.from === pathname) return;
    now.cover.finish();
    const rest = setTimeout(now.leave, Math.max(60, IN - (performance.now() - now.since)));
    return () => clearTimeout(rest);
  }, [pathname]);

  return <div ref={el} popover="manual" aria-hidden="true" className={s.curtain} />;
}
