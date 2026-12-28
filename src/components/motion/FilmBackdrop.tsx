'use client';

import '../director-kit.css';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from './env';

export interface FilmBackdropProps {
  /** MP4 (H.264) or WebM from the site's own media library. Silent, short, looping. */
  src: string;
  /** Upright cut for phones. Without it phones get `src`. */
  srcMobile?: string;
  /** Server HTML shown first and whenever the film does not play. Usually the film's first frame. */
  poster: ReactNode;
  className?: string;
  /** Hide the pause button only when the film runs under 5 seconds and does not loop. */
  control?: boolean;
  controlClassName?: string;
  pauseLabel?: string;
  playLabel?: string;
}

interface Connection {
  saveData?: boolean;
  effectiveType?: string;
}

function mayPlay(): boolean {
  if (prefersReducedMotion()) return false;
  const c = (navigator as Navigator & { connection?: Connection }).connection;
  return !c?.saveData && !/(^|-)[23]g$/.test(c?.effectiveType ?? '');
}

/**
 * A film behind content. The poster is server HTML and stays the LCP element:
 * the film is requested only after the page has loaded and is idle, plays only
 * while on screen, and fades in over the poster once frames are moving.
 * Reduced motion, Save-Data and slow connections keep the poster. Visitors can
 * always stop it (WCAG 2.2.2).
 */
export function FilmBackdrop({
  src,
  srcMobile,
  poster,
  className = '',
  control = true,
  controlClassName = '',
  pauseLabel = 'Pause film',
  playLabel = 'Play film',
}: FilmBackdropProps) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string | null>(null);
  const [moving, setMoving] = useState(false);
  const [stopped, setStopped] = useState(false);

  // Choose and request the film late: after load, when idle, when near the screen.
  useEffect(() => {
    const el = box.current;
    if (!el || !mayPlay()) return;
    let cancelled = false;
    let near: IntersectionObserver | undefined;
    const pick = () => {
      if (cancelled) return;
      const phone = window.matchMedia('(max-width: 767px)').matches;
      near = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          near?.disconnect();
          setSource(phone && srcMobile ? srcMobile : src);
        },
        { rootMargin: '40% 0px' }
      );
      near.observe(el);
    };
    const idle = () =>
      'requestIdleCallback' in window
        ? window.requestIdleCallback(pick, { timeout: 2000 })
        : setTimeout(pick, 300);
    if (document.readyState === 'complete') idle();
    else window.addEventListener('load', idle, { once: true });
    return () => {
      cancelled = true;
      near?.disconnect();
      window.removeEventListener('load', idle);
    };
  }, [src, srcMobile]);

  // Play on screen, rest off screen and in background tabs.
  useEffect(() => {
    const v = video.current;
    if (!v || !source) return;
    let visible = false;
    const sync = () => {
      if (visible && !stopped && !document.hidden) void v.play().catch(() => undefined);
      else v.pause();
    };
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    seen.observe(v);
    document.addEventListener('visibilitychange', sync);
    return () => {
      seen.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [source, stopped]);

  return (
    <div ref={box} className={`dk-film ${className}`}>
      <div className="dk-film-poster">{poster}</div>
      {source && (
        <video
          ref={video}
          className="dk-film-video"
          data-moving={moving || undefined}
          src={source}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          onPlaying={() => setMoving(true)}
          onError={() => setMoving(false)}
        />
      )}
      {control && moving && (
        <button
          type="button"
          className={`dk-film-control ${controlClassName}`}
          aria-label={stopped ? playLabel : pauseLabel}
          onClick={() => setStopped((s) => !s)}
        >
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor">
            {stopped ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M4 3h3v10H4zM9 3h3v10H9z" />}
          </svg>
        </button>
      )}
    </div>
  );
}
