'use client';

import { animate, inView } from 'motion/react';
import { useEffect, useRef, type ElementType } from 'react';
import { isInViewport, prefersReducedMotion } from './env';
import '../director-kit.css';

export interface SplitTextProps {
  /** The full text. Rendered whole as the parent's aria-label. */
  text: string;
  /** Heading level or tag. Default `h2`. */
  as?: ElementType;
  className?: string;
  /** `lines` staggers per rendered line (measured), `words` per word. */
  by?: 'lines' | 'words';
  /** Seconds between steps. Default 0.08 (lines) / 0.035 (words). */
  stagger?: number;
  delay?: number;
  duration?: number;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Heading whose words rise out of masks. Server HTML is the plain, visible
 * heading (each word in a mask span, hidden from screen readers; the parent
 * carries the full string as aria-label). The rise only runs for a heading that
 * is below the fold at mount: a heading on screen at load is never hidden.
 */
export function SplitText({
  text,
  as: Tag = 'h2',
  className,
  by = 'lines',
  stagger,
  delay = 0,
  duration = 1,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || isInViewport(el)) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('.dk-split-word'));
    if (!words.length) return;
    // Step index per word: its line number (by offsetTop) or its own index.
    const steps: number[] = [];
    if (by === 'lines') {
      let line = -1;
      let lastTop = Number.NEGATIVE_INFINITY;
      for (const w of words) {
        const top = (w.parentElement as HTMLElement).offsetTop;
        if (top > lastTop + 2) {
          line += 1;
          lastTop = top;
        }
        steps.push(line);
      }
    } else {
      words.forEach((_, i) => steps.push(i));
    }
    const gap = stagger ?? (by === 'lines' ? 0.08 : 0.035);
    for (const w of words) w.style.transform = 'translate3d(0, 110%, 0)';
    const stop = inView(
      el,
      () => {
        words.forEach((w, i) => {
          animate(
            w,
            { transform: 'translate3d(0, 0%, 0)' },
            { duration, delay: delay + steps[i] * gap, ease: EASE }
          );
        });
      },
      { amount: 0.3 }
    );
    return () => {
      stop();
      for (const w of words) w.style.removeProperty('transform');
    };
  }, [text, by, stagger, delay, duration]);

  const parts = text.split(/\s+/).filter(Boolean);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {parts.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="dk-split-mask">
            <span className="dk-split-word">{word}</span>
          </span>
          {i < parts.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}
