'use client';

import dynamic from 'next/dynamic';

const Impl = dynamic(() => import('./impl/ParticleFieldImpl'), { ssr: false });

export interface ParticleFieldProps {
  /** Particles; clamped to 50..3000 (halved on phones). Default 600. */
  count?: number;
  /** 1 to 4 colours; each particle picks one. Any CSS colour or var(--brand-*). */
  colors?: string[];
  /** Base point size in px at DPR 1. Default 6. */
  size?: number;
  /** Drift speed. Default 0.3. */
  speed?: number;
  /** Half-extent of the drift volume in world units. Default [4, 3, 2]. */
  spread?: [number, number, number];
  /** Upward rise, like scent or warm dust. 0 = still air. Default 0.15. */
  rise?: number;
  /** `additive` glows on dark grounds; use `normal` on light grounds. Default additive. */
  blend?: 'additive' | 'normal';
  /** 0..1 overall opacity. Default 0.7. */
  opacity?: number;
}

/**
 * Soft drifting motes: scent diffusing, dust in a light beam, mist. Use
 * inside <Scene>, alone or behind a GlassVessel.
 */
export function ParticleField(props: ParticleFieldProps) {
  return <Impl {...props} />;
}
