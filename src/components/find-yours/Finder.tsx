'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Photo } from '@/components/ui/Photo';
import { TextLink } from '@/components/ui/TextLink';
import { groundProps } from '@/components/ui/ground';
import type { FinderQuestion } from '@/content/finder';
import type { On, Picture } from '@/content/worlds';
import { cn } from '@/lib/utils';
import { addressOf, readAnswers, stepOf, withAnswer, withoutLast, type Answers } from './address';
import { rank, type Tags } from './rank';
import s from './Finder.module.css';

export interface FinderScent {
  slug: string;
  name: string;
  href: string;
  turn: string;
  ground: string;
  on: On;
  picture: Picture;
  tags: Tags;
}

interface Layer {
  key: string;
  picture: Picture;
}

/** The best match and the one close behind, once every question is answered. */
function outcome(scents: FinderScent[], { where, who, what }: Answers) {
  if (!where || !who || !what) return null;
  const [best, second] = rank(scents, { where, who, what });
  return best ? { best, second } : null;
}

const answerLayer = (q: FinderQuestion, i: number): Layer[] => {
  const a = q.answers[i];
  return a?.picture ? [{ key: a.tag, picture: a.picture }] : [];
};
const scentLayer = (it: FinderScent): Layer => ({ key: `scent-${it.slug}`, picture: it.picture });

/**
 * One question per screen, then the scent. The address holds the answers; this
 * only draws them. `scents` are the live ones that have a world, in store order.
 */
export function Finder({
  questions,
  scents,
  header,
}: {
  questions: FinderQuestion[];
  scents: FinderScent[];
  header: ReactNode;
}) {
  const answers = readAnswers(useSearchParams());
  const step = stepOf(answers);
  const address = addressOf(answers);
  const found = outcome(scents, answers);
  const question = found ? undefined : questions[Math.min(step, questions.length - 1)];

  /** The answer last pointed at, for each question. */
  const [looks, setLooks] = useState<Partial<Record<FinderQuestion['id'], number>>>({});
  const [near, setNear] = useState(false);
  const id = useId();
  const title = useRef<HTMLHeadingElement>(null);

  // The other pictures are asked for once the first one is in place.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const go = () => (timer = setTimeout(() => setNear(true), 300));
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      clearTimeout(timer);
    };
  }, []);

  // A new question or the result: the reader is taken to its heading.
  const drawn = useRef(address);
  useEffect(() => {
    if (drawn.current === address) return;
    drawn.current = address;
    title.current?.focus();
  }, [address]);

  const looked = question ? (looks[question.id] ?? 0) : 0;
  const active = found ? [scentLayer(found.best)] : question ? answerLayer(question, looked) : [];
  const activeKey = active[0]?.key;

  // What may be shown next is fetched ahead: the other answers, then the
  // pictures one answer away.
  const ahead: Layer[] = [];
  if (question && near) {
    question.answers.forEach((a, i) => {
      ahead.push(...answerLayer(question, i));
      const next = withAnswer(answers, question.id, a.tag);
      const end = outcome(scents, next);
      const then = questions[stepOf(next)];
      if (end) ahead.push(scentLayer(end.best));
      else if (then) ahead.push(...answerLayer(then, 0));
    });
  }

  // Once here, a picture stays: it may still be fading.
  const [first] = useState(activeKey);
  const [kept, setKept] = useState<Layer[]>(active);
  const layers = [...new Map([...kept, ...active, ...ahead].map((l) => [l.key, l])).values()];
  if (layers.length > kept.length) setKept(layers);

  const go = (next: Answers) => {
    const to = addressOf(next);
    if (to !== window.location.pathname + window.location.search)
      window.history.pushState({ finder: true }, '', to);
  };
  const choose = (e: MouseEvent, q: FinderQuestion, i: number) => {
    const a = q.answers[i];
    // The second half of a double click would answer the next question too.
    if (!a || e.detail > 1) return;
    setLooks((old) => ({ ...old, [q.id]: i }));
    go(withAnswer(answers, q.id, a.tag));
  };
  const back = () => {
    // The browser's own Back, unless the visitor arrived in the middle.
    if (window.history.state?.finder) window.history.back();
    else window.history.replaceState(null, '', addressOf(withoutLast(answers)));
  };
  const again = () => {
    setLooks({});
    go({});
  };

  const ground = groundProps(found?.best ?? question ?? 'ochre');

  return (
    <section
      className={cn(ground.className, s.stage)}
      style={ground.style}
      data-found={found ? '' : undefined}
      aria-labelledby={`${id}-title`}
    >
      <div className={s.header}>{header}</div>
      <div className={s.pictures}>
        {layers.map((l) => (
          <Still key={l.key} picture={l.picture} active={l.key === activeKey} first={l.key === first} />
        ))}
      </div>
      {found ? (
        <div key={address} className={s.words}>
          <p id={`${id}-turn`} className="t-lead md:max-w-[420px]">
            {found.best.turn}
          </p>
          <h1
            ref={title}
            id={`${id}-title`}
            tabIndex={-1}
            aria-describedby={`${id}-turn`}
            className={s.name}
          >
            {found.best.name}
          </h1>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button href={found.best.href}>
              Go in<span className="sr-only">: {found.best.name}</span>
            </Button>
            <TextLink onClick={again}>Start again</TextLink>
          </div>
          {found.second && (
            <p className="text-[17px] leading-7">
              Close behind:{' '}
              <Link href={found.second.href} className={s.second}>
                {found.second.name}
              </Link>
            </p>
          )}
        </div>
      ) : question ? (
        <div key={address} className={s.words}>
          <h1 ref={title} id={`${id}-title`} tabIndex={-1} className={s.question}>
            {question.text}
          </h1>
          <div role="group" aria-labelledby={`${id}-title`} className={s.answers}>
            {question.answers.map((a, i) => {
              const look = () => setLooks((old) => ({ ...old, [question.id]: i }));
              return (
                <button
                  key={a.tag}
                  type="button"
                  className={s.answer}
                  data-on={i === looked || undefined}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && look()}
                  onFocus={look}
                  onClick={(e) => choose(e, question, i)}
                >
                  {a.text}
                </button>
              );
            })}
          </div>
          <div className="min-h-12">{step > 0 && <TextLink onClick={back}>Back</TextLink>}</div>
        </div>
      ) : null}
    </section>
  );
}

/** One picture of the stack. It waits for its file, so it never pops in half way. */
function Still({ picture, active, first }: { picture: Picture; active: boolean; first: boolean }) {
  const [loaded, setLoaded] = useState(first);
  const img = useRef<HTMLImageElement>(null);

  // Already in the browser's cache: settle it as hidden first, so it still fades in.
  useEffect(() => {
    if (!img.current?.complete || !img.current.naturalWidth) return;
    img.current.getBoundingClientRect();
    setLoaded(true);
  }, []);

  const shown = active && loaded;
  return (
    <div className={s.picture} data-on={shown || undefined}>
      <Photo
        ref={img}
        picture={picture}
        sizes="(min-width: 768px) 100vw, 150vw"
        priority={first}
        // The box is hidden until it is wanted; "lazy" would never fetch it.
        loading="eager"
        onLoad={() => setLoaded(true)}
      />
      {/* As in Linger: a new element makes the platform's tag script look again at once. */}
      {shown && <i hidden />}
    </div>
  );
}
