import type { Block } from '@/content/journal';
import { cn } from '@/lib/utils';

type Part = { kind: 'text'; heading?: string; text: string[] } | { kind: 'large'; line: string };

/** Paragraphs gathered under the heading they belong to; large lines on their own. */
function parts(body: Block[]): Part[] {
  const out: Part[] = [];
  for (const block of body) {
    const last = out.at(-1);
    if (typeof block === 'string') {
      if (last?.kind === 'text') last.text.push(block);
      else out.push({ kind: 'text', text: [block] });
    } else if ('heading' in block) out.push({ kind: 'text', heading: block.heading, text: [] });
    else out.push({ kind: 'large', line: block.large });
  }
  return out;
}

/** The essay: headings in the left margin on a wide screen, reading column at the right. */
export function EssayBody({ body }: { body: Block[] }) {
  return (
    <div className="flex flex-col gap-14 md:gap-[88px]">
      {parts(body).map((part, i) =>
        part.kind === 'large' ? (
          // The sentence is already in the text next to it: read it out once.
          <p key={i} aria-hidden="true" className="t-turn text-balance md:max-w-[11em]">
            {part.line}
          </p>
        ) : (
          <div key={i} className="flex flex-col gap-5 lg:flex-row lg:justify-between lg:gap-12">
            {part.heading && (
              <h2 className="t-display text-[30px] leading-[38px] md:text-[36px] md:leading-[44px] lg:max-w-[9em]">
                {part.heading}
              </h2>
            )}
            <div className="t-read flex w-full flex-col gap-6 md:max-w-[660px] md:gap-7 lg:mr-[clamp(0px,8vw,116px)] lg:ml-auto lg:shrink-0 lg:basis-[min(660px,56%)]">
              {part.text.map((p, j) => (
                <p key={j} className={cn(i === 0 && j === 0 && 't-lead')}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        )
      )}
    </div>
  );
}
