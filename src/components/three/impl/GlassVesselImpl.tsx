'use client';

import {
  ContactShadows,
  Environment,
  Lightformer,
  MeshTransmissionMaterial,
  RoundedBox,
  useTexture,
} from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useSceneProgress } from '../../motion/ScrollScene';
import { isSmallScreen } from '../capability';
import { resolveColor } from '../color';
import type { CapStyle, GlassVesselProps, VesselPreset } from '../GlassVessel';

type P = [number, number];

interface Shape {
  /** Outer silhouette (radius, y) from the base centre up to the neck top. */
  outer: P[];
  /** Body range the liquid can fill. */
  bodyBottom: number;
  bodyTop: number;
  neckRadius: number;
  neckTop: number;
  /** Label band centre y and height; radius at that height. */
  label: { y: number; h: number; r: number; arc: number };
}

function arc(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  from: number,
  to: number,
  steps: number
): P[] {
  const out: P[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = from + ((to - from) * i) / steps;
    out.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
  }
  return out;
}

const D = Math.PI / 180;

function shapeFor(preset: Exclude<VesselPreset, 'square-flacon'>): Shape {
  if (preset === 'tall-cylinder') {
    return {
      outer: [
        [0, -1.1],
        ...arc(0.44, -1.04, 0.06, 0.06, -90 * D, 0, 6),
        [0.5, 0.62],
        ...arc(0.2, 0.62, 0.3, 0.26, 0, 90 * D, 14).map(([r, y]) => [Math.max(r, 0.17), y] as P),
        [0.17, 0.98],
        [0.17, 1.0],
      ],
      bodyBottom: -1.04,
      bodyTop: 0.66,
      neckRadius: 0.17,
      neckTop: 1.0,
      label: { y: -0.2, h: 0.62, r: 0.505, arc: 1.25 },
    };
  }
  if (preset === 'apothecary') {
    return {
      outer: [
        [0, -0.95],
        ...arc(0.58, -0.87, 0.08, 0.08, -90 * D, 0, 6),
        [0.66, 0.3],
        ...arc(0.28, 0.3, 0.38, 0.36, 0, 90 * D, 16).map(([r, y]) => [Math.max(r, 0.28), y] as P),
        [0.28, 0.78],
        [0.33, 0.8],
        [0.34, 0.86],
        [0.3, 0.88],
      ],
      bodyBottom: -0.88,
      bodyTop: 0.42,
      neckRadius: 0.28,
      neckTop: 0.88,
      label: { y: -0.28, h: 0.5, r: 0.665, arc: 1.1 },
    };
  }
  // round-flacon: a squashed sphere with a slim neck.
  return {
    outer: [
      [0, -0.92],
      ...arc(0, -0.17, 0.86, 0.75, -78 * D, 62 * D, 36),
      [0.26, 0.56],
      [0.19, 0.6],
      [0.19, 0.8],
    ],
    bodyBottom: -0.88,
    bodyTop: 0.4,
    neckRadius: 0.19,
    neckTop: 0.8,
    label: { y: -0.22, h: 0.36, r: 0.87, arc: 0.85 },
  };
}

/** The liquid's profile: the outer silhouette pulled in, cut at the fill line. */
function liquidProfile(shape: Shape, fill: number, inset: number): P[] {
  const yb = shape.bodyBottom + 0.07;
  const yf = yb + (shape.bodyTop - yb) * Math.max(0.02, Math.min(1, fill));
  const radiusAt = (y: number) => {
    const pts = shape.outer;
    for (let i = 1; i < pts.length; i++) {
      const [r0, y0] = pts[i - 1];
      const [r1, y1] = pts[i];
      if ((y >= y0 && y <= y1) || (y <= y0 && y >= y1)) {
        const t = y1 === y0 ? 0 : (y - y0) / (y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return 0;
  };
  const out: P[] = [[0, yb]];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const y = yb + ((yf - yb) * i) / steps;
    out.push([Math.max(0.001, radiusAt(y) * inset - 0.02), y]);
  }
  out.push([0, yf]);
  return out;
}

const CAP: Record<
  Exclude<CapStyle, 'none'>,
  { color: string; metalness: number; roughness: number; clearcoat: number }
> = {
  gold: { color: '#c9a46a', metalness: 1, roughness: 0.2, clearcoat: 0.3 },
  silver: { color: '#dfe1e6', metalness: 1, roughness: 0.16, clearcoat: 0.3 },
  black: { color: '#0c0c0e', metalness: 0.1, roughness: 0.32, clearcoat: 1 },
};

function CapMaterial({ style }: { style: Exclude<CapStyle, 'none'> }) {
  const c = CAP[style];
  return (
    <meshPhysicalMaterial
      color={c.color}
      metalness={c.metalness}
      roughness={c.roughness}
      clearcoat={c.clearcoat}
      clearcoatRoughness={0.1}
      envMapIntensity={1.4}
    />
  );
}

function Label({
  src,
  color,
  shape,
  square,
}: {
  src?: string;
  color?: string;
  shape?: Shape;
  square?: { w: number; h: number; z: number; y: number };
}) {
  const scope = useThree((s) => s.gl.domElement.parentElement);
  const tint = useMemo(
    () => (color ? resolveColor(color, scope, '#f3efe6') : '#ffffff'),
    [color, scope]
  );
  const material = src ? (
    <LabelTexture src={src} />
  ) : (
    <meshPhysicalMaterial
      color={tint}
      emissive={tint}
      emissiveIntensity={0.22}
      roughness={0.8}
      sheen={0.5}
      sheenColor={tint}
      side={THREE.DoubleSide}
    />
  );
  if (square) {
    return (
      <mesh position={[0, square.y, square.z]}>
        <planeGeometry args={[square.w, square.h]} />
        {material}
      </mesh>
    );
  }
  if (!shape) return null;
  const { y, h, r, arc: a } = shape.label;
  return (
    <mesh position={[0, y, 0]}>
      <cylinderGeometry args={[r + 0.006, r + 0.006, h, 48, 1, true, -a / 2, a]} />
      {material}
    </mesh>
  );
}

function LabelTexture({ src }: { src: string }) {
  const tex = useTexture(src);
  useEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.needsUpdate = true;
  }, [tex]);
  return <meshPhysicalMaterial map={tex} roughness={0.5} transparent side={THREE.DoubleSide} />;
}

function readProgress(p: GlassVesselProps['progress'] | null | undefined): number | null {
  if (p == null) return null;
  if (typeof p === 'number') return p;
  return p.get();
}

export default function GlassVesselImpl({
  preset = 'round-flacon',
  liquidColor = '#c7782e',
  fill = 0.7,
  capStyle = 'gold',
  labelSrc,
  labelColor,
  backdrop = 'var(--brand-surface)',
  lightTint = '#ffffff',
  spin = 0.25,
  tilt = 0.6,
  progress,
  scrub = false,
  turns = 1,
  shadow = true,
  halo = 0.35,
  scale = 1,
  position = [0, 0, 0],
  scaleMobile,
  positionMobile,
}: GlassVesselProps) {
  const scope = useThree((s) => s.gl.domElement.parentElement);
  const sceneProgress = useSceneProgress();
  const lean = useRef<THREE.Group>(null);
  const turn = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());
  const [small] = useState(isSmallScreen);

  const square = preset === 'square-flacon';
  const shape = useMemo(() => (square ? null : shapeFor(preset)), [preset, square]);
  const glassGeo = useMemo(
    () =>
      shape
        ? new THREE.LatheGeometry(
            shape.outer.map(([r, y]) => new THREE.Vector2(r, y)),
            96
          )
        : null,
    [shape]
  );
  const liquidGeo = useMemo(
    () =>
      shape && fill > 0
        ? new THREE.LatheGeometry(
            liquidProfile(shape, fill, 0.9).map(([r, y]) => new THREE.Vector2(r, y)),
            64
          )
        : null,
    [shape, fill]
  );
  useEffect(() => () => glassGeo?.dispose(), [glassGeo]);
  useEffect(() => () => liquidGeo?.dispose(), [liquidGeo]);

  const colors = useMemo(
    () => ({
      liquid: resolveColor(liquidColor, scope, '#c7782e'),
      back: new THREE.Color(resolveColor(backdrop, scope, '#efe9df')),
      light: resolveColor(lightTint, scope, '#ffffff'),
      // The studio's dark surround follows the ground, so metals and glass
      // reflect a room that belongs to the page (silver stays silver on cream).
      envGround: new THREE.Color(resolveColor(backdrop, scope, '#efe9df')).multiplyScalar(0.38),
    }),
    [liquidColor, backdrop, lightTint, scope]
  );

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

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = turn.current;
    const l = lean.current;
    if (!t || !l) return;
    const p = scrub ? readProgress(sceneProgress) : readProgress(progress);
    if (p == null) t.rotation.y += dt * spin;
    else t.rotation.y = THREE.MathUtils.damp(t.rotation.y, -0.35 + p * turns * Math.PI * 2, 6, dt);
    l.rotation.x = THREE.MathUtils.damp(l.rotation.x, pointer.current.y * 0.18 * tilt, 3, dt);
    l.rotation.z = THREE.MathUtils.damp(l.rotation.z, -pointer.current.x * 0.12 * tilt, 3, dt);
    l.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.03;
  });

  const glass = (
    <MeshTransmissionMaterial
      samples={small ? 4 : 8}
      resolution={small ? 256 : 768}
      backside={!small}
      backsideThickness={0.25}
      thickness={square ? 0.35 : 0.35}
      transmission={1}
      roughness={0.03}
      ior={1.48}
      chromaticAberration={0.06}
      anisotropicBlur={0.1}
      distortion={square ? 0.03 : 0.08}
      distortionScale={0.25}
      temporalDistortion={0}
      clearcoat={1}
      clearcoatRoughness={0.05}
      attenuationDistance={2.5}
      attenuationColor="#ffffff"
      color="#ffffff"
      background={colors.back}
      envMapIntensity={1.2}
    />
  );
  const liquid = <LiquidMaterial color={colors.liquid} />;

  const baseY = square ? -0.95 : (shape?.outer[0][1] ?? -1);

  return (
    <group
      position={small && positionMobile ? positionMobile : position}
      scale={small && scaleMobile ? scaleMobile : scale}
    >
      <Environment resolution={256} frames={1}>
        <color attach="background" args={[colors.envGround]} />
        <Lightformer
          form="rect"
          intensity={3.2}
          color={colors.light}
          position={[-3.2, 0.8, 1.4]}
          rotation-y={Math.PI / 2.6}
          scale={[1.1, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color={colors.light}
          position={[3.2, 0.4, 1]}
          rotation-y={-Math.PI / 2.6}
          scale={[0.7, 7, 1]}
        />
        <Lightformer
          form="circle"
          intensity={6}
          color={colors.light}
          position={[1.8, 3.6, 3.2]}
          scale={1.4}
        />
        <Lightformer
          form="ring"
          intensity={1.6}
          color={colors.light}
          position={[0, 4.5, -2]}
          scale={3.2}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color={colors.light}
          position={[0, -2.6, 2.4]}
          rotation-x={-Math.PI / 2.5}
          scale={[7, 0.8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.8}
          color={colors.light}
          position={[0, 1, -4]}
          scale={[8, 4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color={colors.light}
          position={[-2.2, 1.6, 4]}
          rotation-y={-0.4}
          scale={[2.4, 1.6, 1]}
        />
      </Environment>
      <ambientLight intensity={0.25} />
      <directionalLight position={[2.5, 4, 3]} intensity={1.1} color={colors.light} />
      {halo > 0 ? <Halo color={colors.light} strength={halo} y={square ? -0.05 : -0.1} /> : null}
      <group ref={lean}>
        <group ref={turn} rotation-y={-0.35}>
          {square ? (
            <>
              <RoundedBox
                args={[1.25, 1.55, 0.62]}
                radius={0.14}
                smoothness={6}
                position={[0, -0.17, 0]}
              >
                {glass}
              </RoundedBox>
              {fill > 0 ? (
                <RoundedBox
                  args={[1.02, Math.max(0.05, 1.3 * Math.min(1, fill)), 0.42]}
                  radius={0.08}
                  smoothness={4}
                  position={[0, -0.86 + (1.3 * Math.min(1, fill)) / 2, 0]}
                >
                  {liquid}
                </RoundedBox>
              ) : null}
              <mesh position={[0, 0.72, 0]}>
                <cylinderGeometry args={[0.16, 0.18, 0.18, 48]} />
                {glass}
              </mesh>
              {capStyle !== 'none' ? (
                <>
                  <mesh position={[0, 0.68, 0]}>
                    <cylinderGeometry args={[0.21, 0.21, 0.06, 48]} />
                    <CapMaterial style={capStyle} />
                  </mesh>
                  <RoundedBox
                    args={[0.56, 0.5, 0.56]}
                    radius={0.06}
                    smoothness={4}
                    position={[0, 1.0, 0]}
                  >
                    <CapMaterial style={capStyle} />
                  </RoundedBox>
                </>
              ) : null}
              {labelSrc || labelColor ? (
                <Label
                  src={labelSrc}
                  color={labelColor}
                  square={{ w: 0.62, h: 0.5, z: 0.313, y: -0.3 }}
                />
              ) : null}
            </>
          ) : shape && glassGeo ? (
            <>
              <mesh geometry={glassGeo}>{glass}</mesh>
              {liquidGeo ? <mesh geometry={liquidGeo}>{liquid}</mesh> : null}
              {capStyle !== 'none' ? (
                <>
                  <mesh position={[0, shape.neckTop - 0.17, 0]}>
                    <torusGeometry args={[shape.neckRadius + 0.012, 0.022, 16, 64]} />
                    <CapMaterial style={capStyle} />
                  </mesh>
                  <CapBody preset={preset} shape={shape} style={capStyle} />
                </>
              ) : null}
              {labelSrc || labelColor ? (
                <Label src={labelSrc} color={labelColor} shape={shape} />
              ) : null}
            </>
          ) : null}
          {shadow ? (
            <ContactShadows
              position={[0, baseY - 0.005, 0]}
              opacity={0.55}
              scale={4}
              blur={2.6}
              far={1.6}
              resolution={512}
              frames={1}
              color="#000000"
            />
          ) : null}
        </group>
      </group>
    </group>
  );
}

function CapBody({
  preset,
  shape,
  style,
}: {
  preset: VesselPreset;
  shape: Shape;
  style: Exclude<CapStyle, 'none'>;
}) {
  const geo = useMemo(() => {
    const r =
      preset === 'apothecary' ? shape.neckRadius + 0.08 : preset === 'tall-cylinder' ? 0.3 : 0.34;
    const h = preset === 'apothecary' ? 0.16 : preset === 'tall-cylinder' ? 0.42 : 0.5;
    const bevel = 0.035;
    const pts: P[] = [
      [0, 0],
      [r - bevel, 0],
      ...arc(r - bevel, bevel, bevel, bevel, -90 * D, 0, 6),
      [r, h - bevel],
      ...arc(r - bevel, h - bevel, bevel, bevel, 0, 90 * D, 6),
      [0, h],
    ];
    return new THREE.LatheGeometry(
      pts.map(([x, y]) => new THREE.Vector2(x, y)),
      preset === 'round-flacon' ? 8 : 64
    );
  }, [preset, shape]);
  useEffect(() => () => geo.dispose(), [geo]);
  const knob = preset === 'apothecary';
  return (
    <group position={[0, shape.neckTop - 0.12, 0]}>
      <mesh geometry={geo} rotation-y={Math.PI / 8}>
        <CapMaterial style={style} />
      </mesh>
      {knob ? (
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.2, 48, 32]} />
          <CapMaterial style={style} />
        </mesh>
      ) : null}
    </group>
  );
}

/**
 * Liquid: opaque physical material whose shade deepens toward the silhouette
 * (where the light path through a real liquid is longest) and lifts in the
 * middle, with a little self-glow. Reads as a coloured liquid under glass on
 * any ground, without a second transmission pass.
 */
function LiquidMaterial({ color }: { color: string }) {
  const material = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({
      roughness: 0.1,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      sheen: 0.6,
      envMapIntensity: 0.8,
    });
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `#include <dithering_fragment>
        float dkFacing = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
        gl_FragColor.rgb *= mix(0.42, 1.25, pow(dkFacing, 0.9));`
      );
    };
    m.customProgramCacheKey = () => 'dk-liquid';
    return m;
  }, []);
  useEffect(() => {
    const c = new THREE.Color(color);
    material.color.copy(c);
    material.sheenColor.copy(c).lerp(new THREE.Color('#ffffff'), 0.5);
    material.emissive.copy(c);
    material.emissiveIntensity = 0.28;
  }, [color, material]);
  useEffect(() => () => material.dispose(), [material]);
  return <primitive object={material} attach="material" />;
}

/** A soft back-light glow behind the vessel, so the glass has light to bend. */
function Halo({ color, strength, y }: { color: string; strength: number; y: number }) {
  const uniforms = useMemo(
    () => ({ uColor: { value: new THREE.Color(color) }, uStrength: { value: strength } }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  useEffect(() => {
    uniforms.uColor.value.set(color);
    uniforms.uStrength.value = strength;
  }, [color, strength, uniforms]);
  return (
    <mesh position={[0, y, -1.6]} renderOrder={-5}>
      <planeGeometry args={[5, 5]} />
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}
        fragmentShader={`uniform vec3 uColor; uniform float uStrength; varying vec2 vUv;
          void main(){ vec2 d = (vUv - 0.5) * vec2(1.0, 0.8); float r = length(d) * 2.0; float a = pow(1.0 - smoothstep(0.0, 1.0, r), 2.2) * uStrength;
          gl_FragColor = vec4(uColor, a);
          #include <colorspace_fragment>
          }`}
      />
    </mesh>
  );
}
