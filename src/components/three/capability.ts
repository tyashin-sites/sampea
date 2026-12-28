'use client';

/**
 * Decides whether this visitor gets WebGL at all. Any "no" means the scene's
 * poster stays: reduced motion, Save-Data, no WebGL, or a low-end phone
 * (4 cores or fewer AND a coarse pointer).
 */
export type FallbackReason = 'reduced-motion' | 'save-data' | 'no-webgl' | 'low-end' | 'error';

export function webglFallbackReason(): FallbackReason | null {
  if (typeof window === 'undefined') return 'no-webgl';
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'reduced-motion';
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return 'save-data';
  const cores = navigator.hardwareConcurrency || 8;
  if (cores <= 4 && window.matchMedia?.('(pointer: coarse)').matches) return 'low-end';
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (!gl) return 'no-webgl';
    (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return 'no-webgl';
  }
  return null;
}

/** Fewer samples / smaller buffers on phones. */
export function isSmallScreen(): boolean {
  return typeof window !== 'undefined' && window.matchMedia?.('(max-width: 767px)').matches;
}
