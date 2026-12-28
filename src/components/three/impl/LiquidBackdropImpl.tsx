'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { resolveColor } from '../color';
import type { LiquidBackdropProps } from '../LiquidBackdrop';

const vertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`;

const fragment = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uRes;
uniform vec2 uPointer;
uniform float uPointerAmt;
uniform float uIntensity;
uniform float uGrain;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uCount;

vec3 hash3(vec2 p) {
  vec3 q = vec3(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)), dot(p, vec2(419.2, 371.9)));
  return fract(sin(q) * 43758.5453);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash3(i).x;
  float b = hash3(i + vec2(1.0, 0.0)).x;
  float c = hash3(i + vec2(0.0, 1.0)).x;
  float d = hash3(i + vec2(1.0, 1.0)).x;
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.02 + 3.1;
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0) * 1.6;
  vec2 m = (uPointer - 0.5) * vec2(aspect, 1.0) * 1.6;
  float t = uTime;

  // Pointer bends the field gently around it.
  vec2 d = p - m;
  p += uPointerAmt * 0.18 * d * exp(-dot(d, d) * 1.8);

  // Domain warping: flowing, silky folds.
  vec2 q = vec2(fbm(p + vec2(0.0, t * 0.6)), fbm(p + vec2(5.2, 1.3) - t * 0.5));
  vec2 r = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + t * 0.3), fbm(p + 3.0 * q + vec2(8.3, 2.8) - t * 0.35));
  float f = fbm(p + (1.5 + 2.5 * uIntensity) * r);

  vec3 col = mix(uC0, uC1, smoothstep(0.15, 0.85, f));
  if (uCount > 2.5) col = mix(col, uC2, smoothstep(0.35, 1.0, length(q)) * 0.85);
  if (uCount > 3.5) col = mix(col, uC3, smoothstep(0.55, 1.1, r.x * f * 1.6) * 0.7);

  // Soft sheen along the folds, then a vignette that keeps edges calm.
  col += (f * f * f) * 0.12 * uIntensity;
  float vig = smoothstep(1.35, 0.2, length((vUv - 0.5) * vec2(aspect * 0.8, 1.0)));
  col *= mix(0.82, 1.0, vig);

  // Grain (animated, per-pixel) and a touch of dithering against banding.
  float g = hash3(gl_FragCoord.xy + fract(t * 7.0) * 100.0).x - 0.5;
  col += g * uGrain;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;

export default function LiquidBackdropImpl({
  colors,
  speed = 0.25,
  grain = 0.035,
  intensity = 0.6,
  pointer = 0.35,
}: LiquidBackdropProps) {
  const size = useThree((s) => s.size);
  const gl = useThree((s) => s.gl);
  const target = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uPointerAmt: { value: pointer },
      uIntensity: { value: intensity },
      uGrain: { value: grain },
      uC0: { value: new THREE.Color() },
      uC1: { value: new THREE.Color() },
      uC2: { value: new THREE.Color() },
      uC3: { value: new THREE.Color() },
      uCount: { value: 2 },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useEffect(() => {
    const scope = gl.domElement.parentElement;
    const list = colors.slice(0, 4).map((c) => resolveColor(c, scope));
    while (list.length < 2) list.push(list[0] ?? '#222222');
    [uniforms.uC0, uniforms.uC1, uniforms.uC2, uniforms.uC3].forEach((u, i) =>
      u.value.set(list[Math.min(i, list.length - 1)])
    );
    uniforms.uCount.value = list.length;
    uniforms.uGrain.value = grain;
    uniforms.uIntensity.value = intensity;
    uniforms.uPointerAmt.value = pointer;
  }, [colors, grain, intensity, pointer, uniforms, gl]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      target.current.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [gl]);

  useFrame((_, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05) * speed;
    uniforms.uRes.value.set(size.width, size.height);
    uniforms.uPointer.value.lerp(target.current, 0.04);
  });

  return (
    <mesh renderOrder={-10} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
        depthTest={false}
      />
    </mesh>
  );
}
