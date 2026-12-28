import type { ReactNode } from 'react';

export interface QuestionsProps {
  items: { q: string; a: ReactNode; open?: boolean }[];
  className?: string;
}

/** Questions that open, each under a thin line. Works without JavaScript. */
export function Questions({ items, className }: QuestionsProps) {
  return (
    <div className={className}>
      {items.map((it) => (
        <details key={it.q} open={it.open} className="border-t border-border py-5">
          <summary className="t-question list-none [&::-webkit-details-marker]:hidden">
            {it.q}
          </summary>
          <div className="mt-3 mb-1 max-w-[460px] text-[17px] leading-[29px]">{it.a}</div>
        </details>
      ))}
    </div>
  );
}
