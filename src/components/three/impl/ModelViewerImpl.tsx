'use client';

import { ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { resolveColor } from '../color';
import type { ModelViewerProps } from '../ModelViewer';

export default function ModelViewerImpl({
  src,
  spin = 0.2,
  tilt = 0.5,
  fit = 0.8,
  lightTint = '#ffffff',
  shadow = true,
}: ModelViewerProps) {
  const { scene } = useGLTF(src);
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const scope = useThree((s) => s.gl.domElement.parentElement);
  const light = useMemo(() => resolveColor(lightTint, scope, '#ffffff'), [lightTint, scope]);
  const lean = useRef<THREE.Group>(null);
  const turn = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());

  // Centre on the bounding box and scale so the model's bounding sphere fills
  // `fit` of the camera's vertical view at its current distance.
  const { model, scale, height } = useMemo(() => {
    const model = scene.clone(true);
    const box = new THREE.Box3().setFromObject(model);
    const centre = box.getCenter(new THREE.Vector3());
    const sphere = box.getBoundingSphere(new THREE.Sphere());
    model.position.sub(centre);
    const dist = camera.position.length() || 5;
    const viewH = 2 * dist * Math.tan(THREE.MathUtils.degToRad((camera.fov || 35) / 2));
    const s = sphere.radius > 0 ? (viewH * fit) / (sphere.radius * 2) : 1;
    return { model, scale: s, height: box.getSize(new THREE.Vector3()).y };
  }, [scene, camera, fit]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        (e.clientY / window.innerHeight) * 2 - 1
      );
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (turn.current) turn.current.rotation.y += dt * spin;
    if (lean.current) {
      lean.current.rotation.x = THREE.MathUtils.damp(
        lean.current.rotation.x,
        pointer.current.y * 0.15 * tilt,
        3,
        dt
      );
      lean.current.rotation.z = THREE.MathUtils.damp(
        lean.current.rotation.z,
        -pointer.current.x * 0.1 * tilt,
        3,
        dt
      );
    }
  });

  return (
    <>
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#0a0a0a']} />
        <Lightformer
          form="rect"
          intensity={2.5}
          color={light}
          position={[-3, 1, 2]}
          rotation-y={Math.PI / 3}
          scale={[1.5, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color={light}
          position={[3, 0.5, 2]}
          rotation-y={-Math.PI / 3}
          scale={[1, 6, 1]}
        />
        <Lightformer form="circle" intensity={4} color={light} position={[0, 4, 3]} scale={2} />
        <Lightformer
          form="rect"
          intensity={1}
          color={light}
          position={[0, 0, -4]}
          scale={[8, 4, 1]}
        />
      </Environment>
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 5, 4]} intensity={1.2} color={light} />
      <group ref={lean}>
        <group ref={turn} scale={scale}>
          <primitive object={model} />
        </group>
      </group>
      {shadow ? (
        <ContactShadows
          position={[0, (-height * scale) / 2 - 0.02, 0]}
          opacity={0.45}
          scale={3}
          blur={2.2}
          far={0.8}
          resolution={256}
        />
      ) : null}
    </>
  );
}
