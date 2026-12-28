'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, type ReactNode } from 'react';
import type { SceneCamera } from './Scene';

function Ready({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    // Two frames: the first commit, then the first drawn frame.
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(onReady);
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
  }, [onReady]);
  return null;
}

export interface SceneCanvasProps {
  camera?: SceneCamera;
  active: boolean;
  onReady: () => void;
  onLost: () => void;
  children?: ReactNode;
}

/** Loaded only on the client, only by Scene (next/dynamic, ssr: false). */
export default function SceneCanvas({
  camera,
  active,
  onReady,
  onLost,
  children,
}: SceneCanvasProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: camera?.position ?? [0, 0, 5], fov: camera?.fov ?? 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          onLost();
        });
      }}
    >
      <Suspense fallback={null}>
        {children}
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
