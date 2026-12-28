'use client';

/**
 * Turns any CSS colour a builder passes (hex, rgb(), oklch(), a raw oklch
 * triple like "0.62 0.14 45", or var(--brand-accent)) into an sRGB hex that
 * three.js understands. Resolves variables against `scope` (default <html>)
 * and normalises through a 1x1 canvas, so every syntax the browser knows works.
 */
let ctx: CanvasRenderingContext2D | null = null;

export function resolveColor(input: string, scope?: Element | null, fallback = '#888888'): string {
  if (typeof window === 'undefined') return fallback;
  let value = input.trim();
  const varMatch = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value);
  if (varMatch) {
    const el = scope ?? document.documentElement;
    value = getComputedStyle(el).getPropertyValue(varMatch[1]).trim() || (varMatch[2] ?? '').trim();
  }
  if (!value) return fallback;
  // Raw channel triple (CLAUDE.md §5 brand tokens): "L C H".
  if (/^[\d.]+%?\s+[\d.]+\s+[\d.]+$/.test(value)) value = `oklch(${value})`;
  ctx ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!ctx) return fallback;
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  ctx.fillStyle = value;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  if (a === 0) return fallback;
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}
