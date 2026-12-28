'use client';

import dynamic from 'next/dynamic';

const Impl = dynamic(() => import('./impl/ModelViewerImpl'), { ssr: false });

export interface ModelViewerProps {
  /** URL of the customer's own .glb (media library). */
  src: string;
  /** Idle turn speed (radians/s). 0 = still. Default 0.2. */
  spin?: number;
  /** Lean toward the pointer, 0..1. Default 0.5. */
  tilt?: number;
  /** Share of the view the model fills after fitting, 0..1. Default 0.8. */
  fit?: number;
  /** Tint of the studio light. Default white. */
  lightTint?: string;
  /** Soft contact shadow. Default true. */
  shadow?: boolean;
}

/**
 * The customer's own 3D model: loaded with useGLTF, centred on its bounding
 * box and scaled to fit the view, lit by the kit's Lightformer studio (no
 * network environment maps). Use inside <Scene> with a still of the model as
 * the poster. Never fetches anything except `src` (and the Draco decoder if
 * the file is Draco-compressed).
 */
export function ModelViewer(props: ModelViewerProps) {
  return <Impl {...props} />;
}
