/**
 * The journal. One entry per essay; the index and the essay pages read it.
 * Essays use only what the house has said about itself: no places, people,
 * brands or dates are named.
 */
import type { Picture } from './worlds';
import { PICTURES } from './media';

/** A paragraph, or a line set large between paragraphs. */
export type Block = string | { heading: string } | { large: string };

export interface Essay {
  slug: string;
  title: string;
  /** One or two sentences, shown on the index, on Home and in search results. */
  intro: string;
  picture?: Picture;
  body: Block[];
  /** Clean slugs of the scents the essay ends on. */
  scents: string[];
  /** Another page the essay leads to. */
  next?: { label: string; href: string };
}

export const ESSAYS: Essay[] = [
  {
    slug: 'the-elevator-after-someone-leaves-it',
    title: 'The elevator after someone leaves it',
    intro:
      'You get in alone. Except you’re not, quite. On noticing perfume on a person who has already gone.',
    picture: PICTURES.elevator,
    body: [
      'You get in alone. The doors close, you press your floor, and somewhere between the first and the second you realise that someone was here before you.',
      'There’s nobody to look at. There’s a mirror, a handrail and a notice about the maximum load. But the air has been worn. A person stood about where you’re standing, on an ordinary errand, and got out, and forgot to take all of themselves with them.',
      'You breathe in again, on purpose this time. Of course you do.',
      { heading: 'What you know about them' },
      'Think how little you have to go on. You don’t know their face. You couldn’t say how old they are, or if they were in a good mood. If they walked back in you’d have no way of recognising them, except for the one way, and that one you’d be sure of.',
      'And still you’ve started. They’re going somewhere, you think, or they’ve come from somewhere better than this. They took some trouble this morning. You give them a coat. By the third floor they have a way of walking.',
      'A photograph doesn’t do this to us. A photograph gives you the person and you decide if you’re interested. Perfume works in the wrong order. It makes you interested first, and then there’s nobody there.',
      { large: 'It makes you interested first, and then there’s nobody there.' },
      'We’ve thought about this a good deal, because it’s the part of perfume that the wearer never gets to see. You choose a scent in front of a mirror. You think about how it feels to have it on. Then you go out, and most of what it does happens behind your back: in the elevator, on the stairs, in the chair you got up from.',
      { heading: 'The second person in' },
      'There’s a moment we like even better, and it needs two people.',
      'The doors open on the ground floor. One person steps out, thinking about lunch. Another steps in, thinking about a meeting. They pass at the distance strangers pass at, and neither of them looks up. Then the doors close, and the one inside lifts their head.',
      'If you’re quick you can see it from the lobby. The face changes. It isn’t dramatic. The eyebrows go up a little, as if somebody had said their name from another room. Some people look at the doors. One or two will actually put a hand out and press the button to open them again.',
      'Nobody holds an elevator for a stranger because of their shoes.',
      'What would you even say? “Excuse me, what are you wearing?” is a strange thing to call across a lobby. It sounds like the start of a complaint, or a proposal. So people mostly don’t. They ride up, they get out at their floor, and they carry it around for the rest of the morning like a tune they can’t place. Around eleven they ask a colleague if they noticed anything.',
      'But sometimes they do ask, and that’s the reason this house exists. Someone gets over the strangeness of it and says it out loud, a bit fast, already half apologising. The person they’ve asked is usually more pleased than they let on. Nobody had told them.',
      { heading: 'You’ll never know' },
      'If you wear perfume, there have been elevators like this after you. You were at your desk by then. Nobody sent a message. You had no idea that a person you’ll never meet stood still for four floors and wondered who you were.',
      'We find that a lovely thing to know about, and a slightly unfair one. You did all the work and missed the whole result.',
      'So here’s a small suggestion for the next time you’re the second person in. If the doors are still open, say it. You don’t need a good sentence. “That’s wonderful, what is it?” does the job. You’ll make somebody’s day, and you’ll get the name.',
      'And if you’re the first person, on your way out with your mind on lunch, there’s nothing for you to do. Keep walking. It’s already happening.',
    ],
    scents: ['apres-son-passage', 'le-serment'],
  },
  {
    slug: 'what-hundreds-of-perfumes-taught-us',
    title: 'What hundreds of perfumes taught us',
    intro:
      'We’ve tried perfumes all over the world and we can tell you what’s good about each of them. We can also tell you the rest.',
    body: [
      'We should say straight away that we liked most of them.',
      'People expect the opposite. Tell someone you’ve tried hundreds of perfumes and can name what’s wrong with every one, and they picture somebody with a small notebook and a permanent wince. But you don’t try hundreds of anything unless you’re enjoying yourself. We tried them wherever we travelled, and we’d do it again tomorrow.',
      'It’s only that after a while you can’t help hearing the second half of the sentence. This one is beautiful, but. That one is clever, and yet.',
      { heading: 'What’s good' },
      'Nearly every perfume has one good idea in it. That surprised us. Even the ones we’d never wear had a moment where you could tell what somebody had been hoping for.',
      'We learned to look for that first. It’s a better way to try things, and it’s better manners. If you begin with what’s wrong you’ll find it in ten seconds and learn nothing. If you begin with what the maker was after, you can say how close they came, and that’s a much more interesting conversation.',
      'It works on people too, but that’s a different essay.',
      { heading: 'What isn’t' },
      'The faults repeat. After the first few hundred you start greeting them like neighbours.',
      'There’s the perfume that makes a wonderful entrance and then has nothing to say. You turn your head, you’re delighted, and by the time you’ve told someone about it you’ve lost interest yourself. There’s the one that’s so eager to be liked that it could belong to anybody, and does. You’ve met it at weddings.',
      'There’s the shouter. It arrives ahead of the person and stays between you and them all evening, so you remember the perfume and couldn’t describe the face. We think that’s the saddest one, because it was bought by someone who wanted to be noticed, and it got noticed instead of them.',
      { large: 'It got noticed instead of them.' },
      'And there’s the perfume that’s really a name. You can admire the name and the story, and the people standing near it in the picture. Then you close your eyes and there isn’t very much there. A few hundred perfumes will cure you of being impressed by a name. We can’t think of a quicker way.',
      { heading: 'What it did' },
      'Here is the odd part. The most useful thing anyone can tell you about a perfume is hardly ever about the perfume.',
      'A list of what’s in it is pleasant to read, and it tells you surprisingly little about what will happen when you walk into a room. For that you need a story about somebody else: the brother-in-law who never says anything and suddenly asked, or the stranger who let you go ahead in line and then blushed. When people love a perfume they tell you what it did.',
      'Listen for it. Nobody says “I like this because of what it contains.” They say “I was stopped twice.”',
      { heading: 'What we did about it' },
      'So when we came to make our own, we kept the question simple. Would somebody ask? They didn’t have to like it in a general way, or be polite about it. We wanted a stranger to get over the awkwardness of speaking to another stranger, and say: where did you buy it?',
      'That’s a hard test and we like it for that. You can’t argue with it, and nobody can pass it for you.',
      'It also explains some things about this house. Every Sampéa scent is 40% perfume oil and goes into the same clear bottle, so there’s no grander one to be talked into. And we don’t publish a list of notes. We write down what happens around you when you wear one, because that’s what we’d want to know, and it’s what you’ll end up telling other people anyway.',
      'You’ll find something wrong with ours too, if you try enough of them. Do write and tell us. We’d be disappointed if you didn’t.',
    ],
    scents: ['hors-la-regle', 'souveraine-blanche'],
    next: { label: 'Read our story', href: '/about' },
  },
  {
    slug: 'how-to-leave-a-room',
    title: 'How to leave a room',
    intro: 'Say goodbye once, and mean it. The rest is up to what you’re wearing.',
    body: [
      'There’s plenty of advice about arriving. Stand up straight, smile, remember names. Very little has been written about going, which is strange, because it’s the last thing people see you do.',
      'Most of us are bad at it. We say we should be going, and then we stand by the door for twenty-five minutes with one arm in a coat. We say goodbye to the same person three times. We start the best conversation of the evening with a hand already on the door handle, and wonder why everyone looks tired.',
      'It can be done well, and it isn’t difficult.',
      { heading: 'Go while it’s good' },
      'The time to leave is a little before you want to. You’ll know it when it comes, because you’ll be having a lovely time and you’ll think: I could stay another hour. That’s the moment. The next hour is almost never as good, and it’s the one they’ll remember you in.',
      'It feels like a waste. You’re giving up the end of something. But you’re also leaving a gap in the room that’s exactly your shape, and people talk about a gap. They hardly ever talk about the person who was still there at two, looking for a charger.',
      '(There are exceptions. If the shoes have come off and somebody knows somewhere that’s still open, ignore all of this and go with them.)',
      { heading: 'Say it once' },
      'Find the person whose evening it is. Thank them for one particular thing, the soup, or the seat they gave you, or the friend of theirs you’d never have met. One thing you really noticed is worth more than a speech about everything.',
      'Then say goodbye, and let it be the only time you say it. You don’t have to tell the whole room. Announcing it makes everyone check the time, and there’s no kinder way to end a party than by not mentioning that it’s late.',
      'If someone tries to keep you, be glad out loud, and go anyway.',
      { large: 'If someone tries to keep you, be glad out loud, and go anyway.' },
      { heading: 'The walk to the door' },
      'This is the part people rush, and it’s the best bit.',
      'You’ve said it. Nobody’s waiting for anything else from you. You have perhaps ten steps, past the backs of chairs and the ends of other conversations, and for those ten steps you’re the only thing in the room that’s moving. Take them at the speed you’d walk if you were alone. Touch a shoulder if there’s a shoulder you’re fond of.',
      'Don’t look back to see how it’s going. If it’s going well, you’ll only interrupt it.',
      'What follows is the thing we made a perfume house about. You go past, and a second later the air you were in arrives where people are sitting. Somebody stops halfway through a word. They look up, and what they get is your back, a sleeve, a door closing. It’s a very good last impression. It leaves them with a question.',
      { heading: 'Afterwards' },
      'You’ll be outside by now, and it’ll be colder than you thought. You won’t have heard any of it. You’ll be wondering if you left too early, or if that joke about the neighbours was a mistake.',
      'It wasn’t. They’ve forgotten the joke. Somebody has moved into your chair and is being asked, a bit accusingly, if it’s them who smells so good, and they’re having to admit that it isn’t.',
      'Tomorrow there’ll be a message. It’ll be about a book you mentioned, or somebody’s number, or a dish you may have left behind, though you both know you didn’t bring one. Read to the end. The question will be in the last line, trying to look like an afterthought.',
      'Answer it when you’re ready. You left well, so you can take your time.',
    ],
    scents: ['hors-la-regle', 'sur-invitation'],
  },
];

export function getEssay(slug: string): Essay | undefined {
  return ESSAYS.find((e) => e.slug === slug);
}
