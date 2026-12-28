import type { CSSProperties, ReactNode } from 'react';
import '../director-kit.css';

export interface MarqueeProps {
  children: ReactNode;
  /** Seconds for one full loop. Default 30. */
  duration?: number;
  reverse?: boolean;
  /** CSS length between items and copies. Default 3rem. */
  gap?: string;
  className?: string;
  /** Accessible name for the strip (e.g. "Stockists"). */
  label?: string;
}

/**
 * An endless horizontal strip, CSS only (a server component: no JS). The
 * content is rendered twice; the copy is inert and hidden from assistive
 * tech. Pauses on hover and keyboard focus; static and wrapped under reduced
 * motion.
 */
export function Marquee({
  children,
  duration = 30,
  reverse = false,
  gap = '3rem',
  className,
  label,
}: MarqueeProps) {
  const style = {
    '--dk-marquee-duration': `${duration}s`,
    '--dk-marquee-direction': reverse ? 'reverse' : 'normal',
    '--dk-marquee-gap': gap,
  } as CSSProperties;
  return (
    <div
      className={['dk-marquee', className].filter(Boolean).join(' ')}
      style={style}
      role="region"
      aria-label={label}
    >
      <div className="dk-marquee-track">{children}</div>
      <div className="dk-marquee-track" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}
