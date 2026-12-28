'use client';

import dynamic from 'next/dynamic';

const Impl = dynamic(() => import('./impl/LiquidBackdropImpl'), { ssr: false });

export interface LiquidBackdropProps {
  /** 2 to 4 colours, darkest/ground first. Any CSS colour or var(--brand-*). */
  colors: string[];
  /** Flow speed. 0.1 = glacial, 1 = lively. Default 0.25. */
  speed?: number;
  /** Film grain strength 0..1. Default 0.035. */
  grain?: number;
  /** How far the colours fold into each other, 0..1. Default 0.6. */
  intensity?: number;
  /** How much the pointer bends the flow, 0..1. Default 0.35. */
  pointer?: number;
}

/**
 * A full-bleed flowing gradient drawn as a screen-filling shader behind
 * everything else in the Scene. Use inside <Scene>, with a <GradientPoster>
 * of the same colours as the poster.
 */
export function LiquidBackdrop(props: LiquidBackdropProps) {
  return <Impl {...props} />;
}
