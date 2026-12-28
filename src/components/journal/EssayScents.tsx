import Link from 'next/link';
import { lingerItem } from '@/components/site/linger-item';
import { groundProps } from '@/components/ui/ground';
import { getScentMap } from '@/content/scents';
import { cn } from '@/lib/utils';

/** The scents an essay ends on, each in its own colour. Nothing if the store has none of them. */
export async function EssayScents({ slugs }: { slugs: string[] }) {
  const live = await getScentMap();
  const items = slugs.flatMap((slug) => {
    const scent = live.get(slug);
    return scent ? [lingerItem(scent)] : [];
  });
  if (!items.length) return null;
  return (
    <section aria-label="Scents for this essay" className="flex flex-col md:flex-row">
      {items.map((it) => {
        const g = groundProps({ ground: it.ground, on: it.on });
        return (
          <Link
            key={it.slug}
            href={it.href}
            style={g.style}
            className={cn(
              g.className,
              'group flex min-h-[340px] flex-1 flex-col justify-between gap-16 px-margin py-14 -outline-offset-8 md:min-h-[520px] md:py-[72px]'
            )}
          >
            <h2 className="t-turn">{it.name}</h2>
            <span className="flex flex-col items-start gap-4">
              {it.turn && <span className="t-lead md:max-w-[420px]">{it.turn}</span>}
              <span className="text-link">Go in</span>
            </span>
          </Link>
        );
      })}
    </section>
  );
}
