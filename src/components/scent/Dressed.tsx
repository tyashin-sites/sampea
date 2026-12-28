import type { ReactNode } from 'react';
import s from './Dressed.module.css';

/** Puts the platform's store pieces in the colours of the ground they stand on. */
export function Dressed({ children }: { children: ReactNode }) {
  return <div className={s.dressed}>{children}</div>;
}
