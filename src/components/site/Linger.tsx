'use client';

import Link from 'next/link';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { Photo } from '@/components/ui/Photo';
import { cn } from '@/lib/utils';
import type { LingerItem } from './linger-item';
import s from './Linger.module.css';

export interface LingerProps {
  items: LingerItem[];
  /** The drawn size: five names on Home, all of them on the collection. */
  size: 'home' | 'collection';
  /** `<SiteHeader />` when this is the page's first section: it takes each scent's colours. */
  header?: ReactNode;
  /** What stands above the names. */
  children?: ReactNode;
  /** Slug of the scent that is open at first. Default: the first one. */
  initial?: string;
  /** A fixed link below the names. Without it, "Go in" leads to the active scent. */
  link?: { label: string; href: string };
  /** This is the page's first picture: load it ahead of everything else. */
  priority?: boolean;
  id?: string;
}

const PHONE = '(max-width: 767px)';

/**
 * The linger: names stacked large; hover, focus or tap one and its picture and
 * colour arrive while the last one is still leaving. On touch screens the name
 * nearest the middle of the free part of the screen is the active one.
 */
export function Linger({
  items,
  size,
  header,
  children,
  initial,
  link,
  priority = false,
  id,
}: LingerProps) {
  const start = Math.max(
    0,
    items.findIndex((it) => it.slug === initial)
  );
  const [on, setOn] = useState(start);
  const [near, setNear] = useState(false);
  const [touch, setTouch] = useState(false);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([start]));
  const root = useRef<HTMLElement>(null);
  const pictures = useRef<HTMLDivElement>(null);
  const names = useRef<(HTMLAnchorElement | null)[]>([]);
  /** Where the page was when a name was tapped; scrolling away hands over again. */
  const tapped = useRef<number | null>(null);
  /** The tap in progress only brings a name forward. */
  const firstTap = useRef(false);

  const pick = (i: number) => {
    setOn(i);
    setSeen((old) => (old.has(i) ? old : new Set(old).add(i)));
  };

  // The other pictures are asked for only when the visitor comes near.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    setTouch(window.matchMedia('(hover: none)').matches);
    let timer: ReturnType<typeof setTimeout>;
    const seer = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        seer.disconnect();
        const go = () => (timer = setTimeout(() => setNear(true), 300));
        if (document.readyState === 'complete') go();
        else window.addEventListener('load', go, { once: true });
      },
      { rootMargin: '50% 0px' }
    );
    seer.observe(el);
    return () => {
      seer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  // Touch: the name nearest the middle leads as the page scrolls.
  useEffect(() => {
    if (!touch && !window.matchMedia(PHONE).matches) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      if (tapped.current !== null) {
        if (Math.abs(window.scrollY - tapped.current) < 48) return;
        tapped.current = null;
      }
      const vh = window.innerHeight;
      const spots = names.current.map((n) => {
        const r = n?.getBoundingClientRect();
        return r ? (r.top + r.bottom) / 2 : Infinity;
      });
      const first = spots[0] ?? Infinity;
      const last = spots[spots.length - 1] ?? -Infinity;
      if (first > vh || last < 0) return;
      // Under the picture on phones: half of what the picture leaves free.
      const covered = window.matchMedia(PHONE).matches
        ? Math.max(0, pictures.current?.getBoundingClientRect().bottom ?? 0)
        : 0;
      const middle = (Math.min(covered, vh) + vh) / 2;
      let best = 0;
      spots.forEach((y, i) => {
        if (Math.abs(y - middle) < Math.abs((spots[best] ?? Infinity) - middle)) best = i;
      });
      pick(best);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [touch]);

  const current = items[on] ?? items[0];
  if (!current) return null;

  const onPointerDown = (e: PointerEvent<HTMLAnchorElement>, i: number) => {
    firstTap.current = e.pointerType !== 'mouse' && i !== on;
    // Tells the page curtain that this click stays here.
    if (firstTap.current) e.currentTarget.dataset.stay = '';
    else delete e.currentTarget.dataset.stay;
  };
  const onClick = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    delete e.currentTarget.dataset.stay;
    if (!firstTap.current) return;
    firstTap.current = false;
    e.preventDefault();
    tapped.current = window.scrollY;
    pick(i);
  };

  return (
    <section
      ref={root}
      id={id}
      className={cn(s.root, s[size], `on-${current.on}`)}
      style={{ '--ground': current.ground } as CSSProperties}
    >
      {header}
      <div className={s.stage}>
        <div ref={pictures} className={s.pictures}>
          {items.map((it, i) =>
            it.picture && (seen.has(i) || (near && (!touch || Math.abs(i - on) <= 2))) ? (
              <Still
                key={it.slug}
                item={it}
                active={i === on}
                priority={priority && i === start}
                ready={i === start}
                sizes={
                  size === 'home'
                    ? '(min-width: 768px) 100vw, 170vw'
                    : '(min-width: 768px) 130vw, 162vw'
                }
              />
            ) : null
          )}
        </div>
        <div className={s.words}>
          {children}
          <ul className={s.names}>
            {items.map((it, i) => (
              <li key={it.slug}>
                <Link
                  ref={(el) => {
                    names.current[i] = el;
                  }}
                  href={it.href}
                  className={s.name}
                  data-on={i === on || undefined}
                  aria-describedby={it.turn ? `turn-${it.slug}` : undefined}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
                  onPointerDown={(e) => onPointerDown(e, i)}
                  onFocus={() => pick(i)}
                  onClick={(e) => onClick(e, i)}
                >
                  {it.name}
                </Link>
                <div className={s.plain}>
                  {it.turn && (
                    <p id={`turn-${it.slug}`} className="t-body">
                      {it.turn}
                    </p>
                  )}
                  {it.picture && (
                    <noscript>
                      <Photo picture={it.picture} sizes="560px" />
                    </noscript>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div className={s.foot}>
            <div aria-hidden="true" className={s.turns}>
              {items.map((it, i) => (
                <p
                  key={it.slug}
                  data-on={i === on || undefined}
                  className={cn(
                    s.turn,
                    size === 'home'
                      ? 't-body'
                      : 't-body md:font-display md:text-[26px] md:leading-9 md:font-light md:tracking-[-0.02em]'
                  )}
                >
                  {it.turn}
                </p>
              ))}
            </div>
            <Link href={link?.href ?? current.href} className="text-link">
              {link?.label ?? (
                <>
                  Go in<span className="sr-only">: {current.name}</span>
                </>
              )}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** One picture of the stack. It waits for its file, so it never pops in half way. */
function Still({
  item,
  active,
  priority,
  ready,
  sizes,
}: {
  item: LingerItem;
  active: boolean;
  priority: boolean;
  ready: boolean;
  sizes: string;
}) {
  const [loaded, setLoaded] = useState(ready);
  if (!item.picture) return null;
  const shown = active && loaded;
  return (
    <div
      className={s.picture}
      data-on={shown || undefined}
      style={{ '--own': item.ground } as CSSProperties}
    >
      <Photo
        picture={item.picture}
        sizes={sizes}
        priority={priority}
        // The box is hidden until it is wanted; "lazy" would never fetch it.
        loading={ready && !priority ? 'lazy' : 'eager'}
        ref={(img) => {
          if (img?.complete && img.naturalWidth) setLoaded(true);
        }}
        onLoad={() => setLoaded(true)}
      />
      {/* A new element is what makes the platform's tag script look again at
          once; otherwise a picture that just appeared waits 2s for its tag. */}
      {shown && <i hidden />}
    </div>
  );
}
