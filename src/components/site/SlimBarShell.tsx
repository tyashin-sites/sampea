'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { NavItem } from '@/lib/site-config';
import s from './SlimBar.module.css';

export function SlimBarShell({ children }: { children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setShown(false);
    let last = window.scrollY;
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const moved = y - last;
      if (y < window.innerHeight) setShown(false);
      else if (moved < -8) setShown(true);
      // Someone tabbing through the bar keeps it.
      else if (moved > 8 && !bar.current?.contains(document.activeElement)) setShown(false);
      if (Math.abs(moved) > 8) last = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return (
    <div
      ref={bar}
      inert={!shown}
      data-shown={shown || undefined}
      className={`${s.bar} ground on-cream ground-ink px-margin`}
    >
      {children}
    </div>
  );
}

export function SlimBarNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const at = pathname.startsWith('/products/') ? '/shop' : pathname;
  return (
    <nav aria-label="Menu bar" className="flex items-center gap-8">
      {items.map((it) => (
        <Link
          key={it.href}
          href={it.href}
          className="nav-link !py-2"
          aria-current={
            at === it.href || at.startsWith(`${it.href}/`) ? 'true' : undefined
          }
        >
          {it.label}
        </Link>
      ))}
    </nav>
  );
}
