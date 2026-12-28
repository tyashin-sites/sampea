/**
 * Find yours: the three questions, in order. The tags they are matched with,
 * and whose picture stands behind each answer, are in worlds.ts.
 */
import type { WorldGround } from '@/components/ui/ground';
import {
  FINDER_PICTURES,
  WORLDS,
  type On,
  type Picture,
  type What,
  type Where,
  type Who,
} from './worlds';

export interface FinderAnswer<T extends string = Where | Who | What> {
  tag: T;
  text: string;
  picture: Picture | null;
}

export interface FinderQuestion {
  /** The tag it asks for, and its name in the address (?where=room). */
  id: 'where' | 'who' | 'what';
  text: string;
  ground: string;
  on: On;
  answers: FinderAnswer[];
}

const answer = <T extends Where | Who | What>(tag: T, text: string): FinderAnswer<T> => ({
  tag,
  text,
  picture: WORLDS[FINDER_PICTURES[tag]]?.picture ?? null,
});

const PLUM: WorldGround = { ground: '#4a2a3f', on: 'cream' };
/** The last question stands on the sea's blue. */
const SEA: WorldGround = WORLDS['mer-privee'] ?? PLUM;

export const FINDER_QUESTIONS: FinderQuestion[] = [
  {
    id: 'where',
    text: 'Where are you walking?',
    ground: '#c98a4b',
    on: 'ink',
    answers: [
      answer('room', 'Into a room'),
      answer('street', 'Down a street'),
      answer('open', 'In open air'),
    ],
  },
  {
    id: 'who',
    text: 'Who notices?',
    ...PLUM,
    answers: [
      answer('far', 'Everyone'),
      answer('near', 'Whoever is beside you'),
      answer('one', 'One person'),
    ],
  },
  {
    id: 'what',
    text: 'What do they do?',
    ground: SEA.ground,
    on: SEA.on,
    answers: [
      answer('ask', 'Ask'),
      answer('quiet', 'Go quiet'),
      answer('closer', 'Come closer'),
    ],
  },
];
