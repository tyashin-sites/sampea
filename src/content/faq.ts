/** The questions on /faq. `link` is shown under the answer. */
import { siteConfig } from '@/config/site';

export interface Question {
  q: string;
  a: string;
  link?: { label: string; href: string };
}

const { email } = siteConfig.contact;

export const QUESTIONS: Question[] = [
  {
    q: 'When can I buy it?',
    a: 'It’s not on sale yet, and the release date isn’t public. Leave your name and we’ll write to you when it opens. Not every scent will be in the first release.',
    link: { label: 'Request access', href: '/request-access' },
  },
  {
    q: 'Does everyone who asks get on the list?',
    a: 'Yes. Leave your name and your email and you’re on it.',
  },
  {
    q: 'Can I try it first?',
    a: 'We haven’t settled how yet. The list will hear first.',
  },
  {
    q: 'What will it cost?',
    a: 'Prices are private until launch.',
  },
  {
    q: 'Where will it be sold?',
    a: 'In Canada and the US.',
  },
  {
    q: 'How do I choose a scent I can’t smell yet?',
    a: 'By what you’d like to happen when you walk past. Find yours asks a few questions about that and gives you a scent to start with.',
    link: { label: 'Find yours', href: '/find-yours' },
  },
  {
    q: 'What does 40% perfume oil mean?',
    a: 'Forty percent of what’s in the bottle is perfume oil. An eau de parfum is typically around 15 percent, and a parfum about 20 to 24 percent. Every Sampéa scent is 40 percent.',
  },
  {
    q: 'How much is in a bottle?',
    a: '30 ml. Every scent comes in the same rectangular clear glass bottle on a heavy base, with SAMPÉA and a lotus in gold.',
    link: { label: 'See the bottle', href: '/the-bottle' },
  },
  {
    q: 'Why does every scent use the same bottle?',
    a: 'There’s one bottle for the whole house. Every scent goes into it, so you know them by name.',
  },
  {
    q: 'Are the pictures photographs?',
    a: 'No. The bottle images are 3D renders of the Sampéa bottle. The pictures and films of people are made with AI, and they’re labelled.',
  },
  ...(email
    ? [
        {
          q: 'How do I reach you?',
          a: `Write to ${email}.`,
          link: { label: 'Contact', href: '/contact' },
        },
      ]
    : []),
];
