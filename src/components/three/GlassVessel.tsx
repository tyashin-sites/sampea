'use client';

import dynamic from 'next/dynamic';
import type { MotionValue } from 'motion/react';

const Impl = dynamic(() => import('./impl/GlassVesselImpl'), { ssr: false });

export type VesselPreset = 'round-flacon' | 'tall-cylinder' | 'apothecary' | 'square-flacon';
export type CapStyle = 'gold' | 'black' | 'silver' | 'none';

export interface GlassVesselProps {
  /** Silhouette. Default "round-flacon". */
  preset?: VesselPreset;
  /** Colour of the liquid inside. Any CSS colour or var(--brand-*). Default amber. */
  liquidColor?: string;
  /** How full, 0..1. 0 = empty glass. Default 0.7. */
  fill?: number;
  /** Cap finish. Default "gold". */
  capStyle?: CapStyle;
  /** Image URL for a front label (the customer's own artwork). */
  labelSrc?: string;
  /** Plain, text-free label colour when there is no labelSrc. Omit for no label. */
  labelColor?: string;
  /** What the glass refracts when nothing else is behind it. Default var(--brand-surface). */
  backdrop?: string;
  /** Tint of the studio light (reflections). Default white. */
  lightTint?: string;
  /** Idle turn speed (radians/s). 0 = still. Default 0.25. */
  spin?: number;
  /** Lean toward the pointer, 0..1. Default 0.6. */
  tilt?: number;
  /**
   * Drives rotation instead of the idle spin: a number or MotionValue 0..1.
   * Inside a ScrollScene pass `scrub` instead to follow the scene.
   */
  progress?: number | MotionValue<number>;
  /** Follow the surrounding ScrollScene's progress. */
  scrub?: boolean;
  /** Full turns across progress 0..1. Default 1. */
  turns?: number;
  /** Soft back-light glow behind the vessel, 0..1 (gives the glass light to bend). Default 0.35. */
  halo?: number;
  /** Soft contact shadow under the vessel. Default true. */
  shadow?: boolean;
  /** Uniform scale. Default 1. */
  scale?: number;
  position?: [number, number, number];
  /** Scale on phones (< 768px wide). Default: same as scale. */
  scaleMobile?: number;
  /** Position on phones (< 768px wide), e.g. centred above the copy. Default: same as position. */
  positionMobile?: [number, number, number];
}

/**
 * A premium procedural glass object (perfume flacon, vase, jar, bottle) with
 * refracting glass, liquid, metal cap and studio lighting built from
 * Lightformers (no network). Use inside <Scene> with a photo or a
 * GradientPoster as the poster.
 */
export function GlassVessel(props: GlassVesselProps) {
  return <Impl {...props} />;
}
