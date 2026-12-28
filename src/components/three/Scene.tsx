'use client';

import dynamic from 'next/dynamic';
import {
  Component,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { webglFallbackReason } from './capability';
import '../director-kit.css';

const SceneCanvas = dynamic(() => import('./SceneCanvas'), { ssr: false });

const VisibleContext = createContext(true);

/** True while the scene's box is on screen (rendering is paused otherwise). */
export function useSceneVisible(): boolean {
  return useContext(VisibleContext);
}

export interface SceneCamera {
  position?: [number, number, number];
  fov?: number;
}

export interface SceneProps {
  /**
   * What everyone sees first, and what stays for visitors who get no WebGL
   * (reduced motion, Save-Data, low-end phone, no WebGL, render error). Server
   * rendered: an <Image>, a GradientPoster, or any styled element.
   */
  poster: ReactNode;
  /** Must give the box its size (e.g. "absolute inset-0", "aspect-[4/5] w-full"). */
  className?: string;
  camera?: SceneCamera;
  /** Three.js children: GlassVessel, LiquidBackdrop, ParticleField, ModelViewer, lights... */
  children?: ReactNode;
  /** IntersectionObserver margin for starting the mount early. Default "200px". */
  rootMargin?: string;
  /**
   * Keep the poster under the canvas once WebGL has drawn (the canvas is
   * transparent). Use when the poster is the scene's GROUND (a GradientPoster,
   * a colour field); leave false when it is a still of the 3D object itself.
   */
  keepPoster?: boolean;
}

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn('[director-kit] 3D scene fell back to its poster:', error);
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * The ONLY way a site mounts WebGL. The poster is server HTML and stays in
 * place underneath; the canvas mounts lazily (near the viewport, then on an
 * idle callback), fades in over the poster once it has drawn, renders at DPR
 * 1..1.75 and pauses while offscreen. Every no-WebGL case keeps the poster.
 * The canvas is decorative (aria-hidden): put meaning in the poster's alt text.
 */
export function Scene({
  poster,
  className,
  camera,
  children,
  rootMargin = '200px',
  keepPoster = false,
}: SceneProps) {
  const box = useRef<HTMLDivElement>(null);
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = box.current;
    if (!el || webglFallbackReason()) return;
    const hasIdle = typeof window.requestIdleCallback === 'function';
    let idle: number | undefined;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        const go = () => setMount(true);
        idle = hasIdle
          ? window.requestIdleCallback(go, { timeout: 1500 })
          : window.setTimeout(go, 200);
      },
      { rootMargin }
    );
    near.observe(el);
    const onScreen = new IntersectionObserver((entries) => {
      for (const e of entries)
        setVisible(e.isIntersecting && document.visibilityState === 'visible');
    });
    onScreen.observe(el);
    const onVis = () =>
      setVisible(document.visibilityState === 'visible' && el.getBoundingClientRect().bottom > 0);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      near.disconnect();
      onScreen.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      if (idle !== undefined) {
        if (hasIdle) window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
      }
    };
  }, [rootMargin]);

  const fail = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);

  return (
    <div
      ref={box}
      className={['dk-scene', className].filter(Boolean).join(' ')}
      data-ready={ready && !failed ? 'true' : 'false'}
      data-keep-poster={keepPoster ? 'true' : undefined}
    >
      <div className="dk-scene-poster" data-dk-poster="">
        {poster}
      </div>
      {mount && !failed ? (
        <div className="dk-scene-canvas" aria-hidden="true">
          <SceneBoundary onError={fail}>
            <VisibleContext.Provider value={visible}>
              <SceneCanvas
                camera={camera}
                active={visible}
                onReady={() => setReady(true)}
                onLost={fail}
              >
                {children}
              </SceneCanvas>
            </VisibleContext.Provider>
          </SceneBoundary>
        </div>
      ) : null}
    </div>
  );
}
