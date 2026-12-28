import Link from 'next/link';
import { groundProps } from '@/components/ui/ground';
import { Photo } from '@/components/ui/Photo';
import { Open, Rise } from '@/components/ui/Rise';
import { Section } from '@/components/ui/Section';
import type { Scent } from '@/content/scents';
import type { World } from '@/content/worlds';
import { cn } from '@/lib/utils';

type Room = Scent & { world: World };
const hasWorld = (s: Scent | undefined): s is Room => Boolean(s?.world);

/** Its two neighbours that are live; when one is missing, the next in the owner's order. */
export function roomsNear(scent: Scent, all: Scent[]): Room[] {
  const at = all.findIndex((s) => s.slug === scent.slug);
  const named = (scent.world?.neighbours ?? []).map((n) => all.find((s) => s.slug === n));
  const around = [...all.slice(at + 1), ...all.slice(0, Math.max(at, 0))];
  return [...new Set([...named, ...around])]
    .filter(hasWorld)
    .filter((s) => s.slug !== scent.slug)
    .slice(0, 2);
}

export function RoomsNearby({ rooms }: { rooms: Room[] }) {
  if (!rooms.length) return null;
  return (
    <Section ground="ink" bleed className="pt-[72px] md:pt-[120px]">
      <Rise as="h2" className="t-h3 mb-8 px-margin md:mb-14">
        Rooms nearby
      </Rise>
      <div className="flex">
        {rooms.map(({ slug, path, name, world }, i) => {
          const g = groundProps({ ground: world.hero.ground, on: world.hero.on });
          return (
            <Link
              key={slug}
              href={path}
              style={g.style}
              className={cn(
                g.className,
                'relative block h-[460px] flex-1 overflow-hidden -outline-offset-8 md:h-[620px]',
                i > 0 && 'hidden md:block'
              )}
            >
              <Open className="absolute inset-0">
                <Photo
                  picture={world.picture}
                  sizes="(min-width: 768px) max(930px, 50vw), 690px"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t to-transparent',
                    world.hero.on === 'cream'
                      ? 'top-1/2 from-[color-mix(in_srgb,var(--ground)_78%,transparent)]'
                      : 'top-[42%] from-[color-mix(in_srgb,var(--ground)_90%,transparent)] via-[color-mix(in_srgb,var(--ground)_66%,transparent)]'
                  )}
                />
              </Open>
              <span
                className={cn(
                  't-display absolute bottom-11 z-[3] max-w-[6.5em] text-[40px] leading-[1.05] md:bottom-14 md:text-[clamp(38px,3.9vw,56px)]',
                  i === 0 ? 'left-margin' : 'left-[clamp(24px,3vw,44px)]'
                )}
              >
                {name}
              </span>
            </Link>
          );
        })}
      </div>
    </Section>
  );
}
