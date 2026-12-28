import '../director-kit.css';

export interface GrainProps {
  /** 0..1. 0.04 to 0.08 reads as film; above 0.12 as dirt. Default 0.06. */
  opacity?: number;
  /** Cover the viewport (fixed, above everything) instead of the parent box. */
  fixed?: boolean;
  /** Noise tile size in px. Default 180. */
  size?: number;
  className?: string;
}

const NOISE =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1.6 -0.3'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
  );

/**
 * Film-grain overlay from an inline SVG noise tile: static, no JS, no
 * request, never intercepts the pointer. Place inside a positioned parent, or
 * once in the layout with `fixed`.
 */
export function Grain({ opacity = 0.06, fixed = false, size = 180, className }: GrainProps) {
  return (
    <div
      aria-hidden="true"
      className={['dk-grain', className].filter(Boolean).join(' ')}
      data-fixed={fixed ? 'true' : undefined}
      style={{
        opacity,
        backgroundImage: `url("${NOISE}")`,
        backgroundSize: `${size}px ${size}px`,
        mixBlendMode: 'overlay',
      }}
    />
  );
}
