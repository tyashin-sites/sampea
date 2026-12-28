import type { ElementType, ReactNode } from 'react';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';

export interface RiseProps {
  children: ReactNode;
  as?: ElementType;
  /** Seconds. */
  delay?: number;
  className?: string;
  id?: string;
}

/** A block of copy that rises a little, once. Never on the first screen. */
export function Rise(props: RiseProps) {
  return <Reveal variant="rise" duration={1.1} amount={0.15} {...props} />;
}

export interface OpenProps {
  children: ReactNode;
  delay?: number;
  /** Must give the box its size: "h-[820px]", "absolute inset-0". */
  className?: string;
}

/** A photograph that opens from the left, once. Below the fold only. */
export function Open(props: OpenProps) {
  return <ImageReveal from="left" zoom={1.08} duration={1.5} {...props} />;
}
