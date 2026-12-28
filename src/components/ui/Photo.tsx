import type { ComponentProps, CSSProperties } from 'react';
import { optimizedSrc, srcSetFor } from '@/lib/img';
import { cn } from '@/lib/utils';
import type { Picture } from '@/content/worlds';

export interface PhotoProps
  extends Omit<ComponentProps<'img'>, 'src' | 'srcSet' | 'alt' | 'width' | 'height'> {
  picture: Pick<Picture, 'src' | 'alt'> & Partial<Pick<Picture, 'focus' | 'focusPhone'>>;
  /** How wide the picture is drawn. A cropped picture is wider than its box. */
  sizes?: string;
  /** The page's first picture: loaded at once, ahead of everything else. */
  priority?: boolean;
  /** Show the whole picture at its own shape (the bottle). Needs its pixel size. */
  whole?: [width: number, height: number];
}

/**
 * A photograph. Fills its box and keeps `focus` in frame, or with `whole` is
 * shown uncropped. Never put text within 8px of its bottom left corner: the
 * platform's "AI-generated" tag sits there.
 */
export function Photo({
  picture,
  sizes = '100vw',
  priority = false,
  whole,
  className,
  style,
  ...rest
}: PhotoProps) {
  const { src, alt, focus, focusPhone } = picture;
  const focusVars = {
    ...(focus ? { '--focus': focus } : {}),
    ...(focusPhone ? { '--focus-phone': focusPhone } : {}),
  } as CSSProperties;
  return (
    <img
      sizes={sizes}
      srcSet={srcSetFor(src)}
      src={optimizedSrc(src, 1080)}
      alt={alt}
      width={whole?.[0]}
      height={whole?.[1]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      {...rest}
      style={{ ...focusVars, ...style }}
      className={cn('photo', whole ? 'h-auto w-full' : 'h-full w-full object-cover', className)}
    />
  );
}
