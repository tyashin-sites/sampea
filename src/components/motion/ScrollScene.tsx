'use client';

import {
  motion,
  motionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import '../director-kit.css';

const SceneProgressContext = createContext<MotionValue<number> | null>(null);

/**
 * Scroll progress (0..1) of the nearest ScrollScene, or null outside one.
 * Under reduced motion it is a constant 1 (the scene's end state).
 */
export function useSceneProgress(): MotionValue<number> | null {
  return useContext(SceneProgressContext);
}

export interface ScrollSceneProps {
  /** Track length in viewport heights (the stage stays pinned for length - 1). Default 3. */
  length?: number;
  className?: string;
  /** Class for the pinned 100svh stage. */
  stageClassName?: string;
  id?: string;
  /** Plain nodes, or a render prop that receives the progress MotionValue. */
  children: ReactNode | ((progress: MotionValue<number>) => ReactNode);
}

/**
 * Scroll-scrubbed storytelling: a tall section whose stage stays pinned while
 * the visitor scrolls through it. Children read progress with
 * useSceneProgress(), the render prop, or ScrollLayer (server-friendly).
 * Under reduced motion the CSS collapses it to one screen, no pinning, and
 * progress is held at 1.
 */
export function ScrollScene({
  length = 3,
  className,
  stageClassName,
  id,
  children,
}: ScrollSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const still = useMemo(() => motionValue(1), []);
  const progress = reduce ? still : scrollYProgress;
  const tracks = Math.max(1, length);
  return (
    <section
      ref={ref}
      id={id}
      className={['dk-scene-track', className].filter(Boolean).join(' ')}
      style={{ height: `${tracks * 100}svh` }}
    >
      <div className={['dk-scene-stage', stageClassName].filter(Boolean).join(' ')}>
        <SceneProgressContext.Provider value={progress}>
          {typeof children === 'function' ? children(progress) : children}
        </SceneProgressContext.Provider>
      </div>
    </section>
  );
}

export interface ScrollLayerProps {
  children: ReactNode;
  className?: string;
  /** Progress window [start, end] the layer animates over. Default [0, 1]. */
  range?: [number, number];
  /** Opacity at start and end of the window. */
  opacity?: [number, number];
  /** Vertical offset (px) at start and end. */
  y?: [number, number];
  /** Horizontal offset (px) at start and end. */
  x?: [number, number];
  /** Scale at start and end. */
  scale?: [number, number];
  /** Rotation (deg) at start and end. */
  rotate?: [number, number];
}

/**
 * A layer inside a ScrollScene whose transform/opacity follow the scene's
 * progress. Usable from server components (no functions to pass). Its styles
 * are applied only after hydration, so with JS off (or reduced motion) the
 * layer shows in its natural, visible state. A layer that is visible at
 * progress 0 must start at opacity 1.
 */
export function ScrollLayer({
  children,
  className,
  range = [0, 1],
  opacity,
  y,
  x,
  scale,
  rotate,
}: ScrollLayerProps) {
  const fallback = useMemo(() => motionValue(1), []);
  const progress = useSceneProgress() ?? fallback;
  const reduce = useReducedMotion();
  const [live, setLive] = useState(false);
  useEffect(() => setLive(true), []);
  const o = useTransform(progress, range, opacity ?? [1, 1]);
  const ty = useTransform(progress, range, y ?? [0, 0]);
  const tx = useTransform(progress, range, x ?? [0, 0]);
  const s = useTransform(progress, range, scale ?? [1, 1]);
  const r = useTransform(progress, range, rotate ?? [0, 0]);
  const style =
    live && !reduce
      ? {
          ...(opacity ? { opacity: o } : {}),
          ...(y ? { y: ty } : {}),
          ...(x ? { x: tx } : {}),
          ...(scale ? { scale: s } : {}),
          ...(rotate ? { rotate: r } : {}),
        }
      : undefined;
  return (
    <motion.div className={className} style={style}>
      {children}
    </motion.div>
  );
}
