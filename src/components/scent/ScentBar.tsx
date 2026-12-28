'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '@/components/ui/Button';
import { groundProps, type WorldGround } from '@/components/ui/ground';
import s from './scent.module.css';

export interface ScentBarProps extends WorldGround {
  name: string;
  action: string;
  /** The first screen's button. The bar takes over once it has gone. */
  after: string;
}

/**
 * How much of the bottom of the screen something else already holds: the
 * platform's consent banner, which we do not render and cannot name.
 */
function heldBelow(bar: HTMLElement): number {
  let held = 0;
  for (const up of [6, 36]) {
    for (const hit of document.elementsFromPoint(window.innerWidth / 2, window.innerHeight - up)) {
      let el: Element | null = hit;
      while (el && getComputedStyle(el).position !== 'fixed') el = el.parentElement;
      if (!el || el === bar || el.closest('main')) continue;
      const { top, height } = el.getBoundingClientRect();
      if (height < window.innerHeight * 0.6) held = Math.max(held, window.innerHeight - top);
    }
  }
  return Math.round(held);
}

/** Phones only: the name and the action, while neither is on the screen. */
export function ScentBar({ name, action, after, ground, on }: ScentBarProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [clear, setClear] = useState(0);

  useEffect(() => {
    const button = document.getElementById(after);
    const rest = [document.getElementById('ask'), document.querySelector('main ~ footer')];
    if (!button) return;
    let gone = false;
    const busy = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === button) gone = !e.isIntersecting && e.boundingClientRect.bottom <= 0;
        else if (e.isIntersecting) busy.add(e.target);
        else busy.delete(e.target);
      }
      setShown(gone && busy.size === 0);
    });
    for (const el of [button, ...rest]) if (el) io.observe(el);
    return () => io.disconnect();
  }, [after]);

  // Only while the bar is up: step above the banner, and down again when it goes.
  useEffect(() => {
    if (!shown) return;
    const read = () => bar.current && setClear(heldBelow(bar.current));
    read();
    const timer = window.setInterval(read, 500);
    window.addEventListener('resize', read);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('resize', read);
    };
  }, [shown]);

  const g = groundProps({ ground, on });
  return (
    <div
      ref={bar}
      inert={!shown}
      data-shown={shown || undefined}
      className={`${g.className} ${s.bar}`}
      style={{ ...g.style, '--clear': `${clear}px` } as CSSProperties}
    >
      <span className="t-display min-w-0 text-[22px] leading-[26px]">{name}</span>
      <Button href="#ask" size="small" className="shrink-0 font-medium">
        {action}
      </Button>
    </div>
  );
}
