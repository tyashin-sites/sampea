import type { What, Where, Who } from '@/content/worlds';

/**
 * The finder's state is its address, so Back, reload and a shared link all
 * work: /find-yours?where=room&who=far&what=ask. From the home page the last
 * answer comes first, as ?then=ask, and is not asked again.
 */
export interface Answers {
  where?: Where;
  who?: Who;
  what?: What;
  /** The last answer was given on the home page. */
  then?: What;
}

const WHERE: readonly Where[] = ['room', 'street', 'open'];
const WHO: readonly Who[] = ['far', 'near', 'one'];
const WHAT: readonly What[] = ['ask', 'quiet', 'closer'];

const oneOf = <T extends string>(allowed: readonly T[], value: string | null): T | undefined =>
  allowed.find((a) => a === value);

/** Anything unknown, or an answer whose question has not been reached, is left out. */
export function readAnswers(params: { get(name: string): string | null }): Answers {
  const then = oneOf(WHAT, params.get('then'));
  const where = oneOf(WHERE, params.get('where'));
  const who = where && oneOf(WHO, params.get('who'));
  const what = who && (then ?? oneOf(WHAT, params.get('what')));
  return { then, where, who, what };
}

/** How many questions are behind us; 3 is the result. */
export function stepOf(a: Answers): 0 | 1 | 2 | 3 {
  if (!a.where) return 0;
  if (!a.who) return 1;
  return a.what ? 3 : 2;
}

export function addressOf(a: Answers): string {
  const q = new URLSearchParams();
  if (a.then) q.set('then', a.then);
  if (a.where) q.set('where', a.where);
  if (a.who) q.set('who', a.who);
  if (a.what && !a.then) q.set('what', a.what);
  const s = q.toString();
  return s ? `/find-yours?${s}` : '/find-yours';
}

/** The same run with one more answer. */
export function withAnswer(a: Answers, id: 'where' | 'who' | 'what', tag: string): Answers {
  const q = new URLSearchParams(addressOf(a).split('?')[1]);
  q.set(id, tag);
  return readAnswers(q);
}

/** The same run with its last answer taken back. */
export function withoutLast({ then, where, who, what }: Answers): Answers {
  if (what && !then) return { where, who };
  return who ? { then, where } : { then };
}
