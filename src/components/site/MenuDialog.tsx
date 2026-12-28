'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { MENU_ID } from './menu-id';
import s from './MenuDialog.module.css';

/**
 * A native modal dialog: the browser keeps focus inside, closes it on Esc,
 * makes the page behind inert and gives focus back to "Menu". globals.css
 * locks the scroll while it is open.
 */
export function MenuDialog({ brand, children }: { brand: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.close();
  }, [pathname]);

  // Turned to landscape on a tablet: the full header is there again.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const close = () => wide.matches && ref.current?.close();
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const onClick = (e: MouseEvent<HTMLDialogElement>) => {
    const link = (e.target as Element).closest('a');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    // Already on that page: just close. Otherwise the curtain covers first.
    const here = link.pathname === window.location.pathname;
    setTimeout(() => ref.current?.close(), here ? 0 : 350);
  };

  return (
    <dialog
      ref={ref}
      id={MENU_ID}
      aria-label="Menu"
      onClick={onClick}
      className={`${s.menu} ground on-cream ground-ink`}
    >
      <div className={s.inner}>
        <div className="flex items-center justify-between px-margin py-3">
          {brand}
          <button
            type="button"
            data-close
            className="py-3 text-[17px] leading-6"
            onClick={() => ref.current?.close()}
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
