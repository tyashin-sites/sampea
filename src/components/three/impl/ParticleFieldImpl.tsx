'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { isSmallScreen } from '../capability';
import { resolveColor } from '../color';
import type { ParticleFieldProps } from '../ParticleField';

const vertex = /* glsl */ `
uniform float uTime;
uniform float uSize;
uniform float uRise;
uniform float uPixelRatio;
uniform vec3 uSpread;
attribute vec3 aColor;
attribute vec4 aSeed;
varying vec3 vColor;
varying float vFade;
void main() {
  vec3 p = position;
  float t = uTime * (0.6 + aSeed.x * 0.8);
  p.x += sin(t * 0.7 + aSeed.y * 6.28) * 0.35 + sin(t * 0.23 + aSeed.z * 12.0) * 0.2;
  p.z += cos(t * 0.5 + aSeed.z * 6.28) * 0.3;
  float span = uSpread.y * 2.0;
  p.y = mod(p.y + uSpread.y + uTime * uRise * (0.5 + aSeed.w), span) - uSpread.y;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixelRatio * (0.4 + aSeed.w) * (4.0 / -mv.z);
  float edge = 1.0 - smoothstep(0.7, 1.0, abs(p.y) / uSpread.y);
  vFade = edge * (0.35 + 0.65 * aSeed.x);
  vColor = aColor;
}
`;

const fragment = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
varying float vFade;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  float a = smoothstep(0.5, 0.0, d);
  a *= a;
  gl_FragColor = vec4(vColor, a * vFade * uOpacity);
  #include <colorspace_fragment>
}
`;

export default function ParticleFieldImpl({
  count = 600,
  colors = ['#ffffff'],
  size = 6,
  speed = 0.3,
  spread = [4, 3, 2],
  rise = 0.15,
  opacity = 0.7,
  blend = 'additive',
}: ParticleFieldProps) {
  const gl = useThree((s) => s.gl);
  const n = Math.round(Math.max(50, Math.min(3000, count)) * (isSmallScreen() ? 0.5 : 1));
  const [sx, sy, sz] = spread;

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(n * 3);
    const seed = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * sx;
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * sy;
      pos[i * 3 + 2] = (Math.random() * 2 - 1) * sz;
      for (let k = 0; k < 4; k++) seed[i * 4 + k] = Math.random();
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 4));
    g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    return g;
  }, [n, sx, sy, sz]);

  useEffect(() => {
    const scope = gl.domElement.parentElement;
    const palette = (colors.length ? colors : ['#ffffff'])
      .slice(0, 4)
      .map((c) => new THREE.Color(resolveColor(c, scope, '#ffffff')));
    const attr = geometry.getAttribute('aColor') as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) {
      const c = palette[i % palette.length];
      attr.setXYZ(i, c.r, c.g, c.b);
    }
    attr.needsUpdate = true;
  }, [colors, geometry, gl, n]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: size },
      uRise: { value: rise },
      uOpacity: { value: opacity },
      uPixelRatio: { value: 1 },
      uSpread: { value: new THREE.Vector3(sx, sy, sz) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  useFrame((state, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.05) * speed * 3;
    uniforms.uSize.value = size;
    uniforms.uRise.value = rise;
    uniforms.uOpacity.value = opacity;
    uniforms.uPixelRatio.value = state.viewport.dpr;
    uniforms.uSpread.value.set(sx, sy, sz);
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={blend === 'normal' ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </points>
  );
}
