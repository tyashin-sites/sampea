'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { hasFinePointer, prefersReducedMotion } from './env';
import '../director-kit.css';

export interface CursorProps {
  /** Dot diameter in px. Default 14. */
  size?: number;
  /** Diameter over links and buttons. Default 44. */
  hoverSize?: number;
  /** Colour. With the default difference blend, white reads on any ground. */
  color?: string;
}

const INTERACTIVE = 'a, button, [role="button"], summary, label';
const TEXT_ENTRY = 'input, textarea, select, [contenteditable="true"]';

/**
 * A soft follower dot that trails the pointer and swells over links. It is an
 * addition, never a replacement: the native cursor stays visible everywhere,
 * the dot hides over text fields, and nothing renders for touch / coarse
 * pointers or under reduced motion. Render once, in the layout.
 */
export function Cursor({ size = 14, hoverSize = 44, color = '#fff' }: CursorProps) {
  const [on, setOn] = useState(false);
  const [mode, setMode] = useState<'idle' | 'hover' | 'hidden'>('hidden');
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    setOn(true);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      setMode(t?.closest(TEXT_ENTRY) ? 'hidden' : t?.closest(INTERACTIVE) ? 'hover' : 'idle');
    };
    const leave = () => setMode('hidden');
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, [x, y]);

  if (!on) return null;
  const d = mode === 'hover' ? hoverSize : size;
  return (
    <motion.div
      aria-hidden="true"
      className="dk-cursor"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%', background: color }}
      animate={{ width: d, height: d, opacity: mode === 'hidden' ? 0 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
    />
  );
}
