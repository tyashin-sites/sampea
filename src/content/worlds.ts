/**
 * THE SCENT WORLDS. Everything about a scent that is ours lives in this file
 * and nowhere else: colours, light, pictures, film, focus points, every line
 * of writing, the finder's answers and the neighbours.
 *
 * These ten worlds are stand-ins. HOW TO CHANGE ONE:
 *  1. Find it by its address, e.g. 'mer-privee' for /products/mer-privee.
 *  2. Change what you like: the words, the colours, the picture addresses.
 *     Nothing else on the site has to be touched.
 *  3. `on` says which text colour sits on a ground: 'cream' on dark grounds,
 *     'ink' on light ones. Keep that pair readable when a colour changes.
 *  4. `focus` is the part of a picture that must stay in frame ("75% 50%" is
 *     three quarters across, halfway down).
 *  5. The name itself comes from the store and is not written here.
 *
 * A scent that is in the store but not in this file still gets a decent page:
 * house plum, its store photograph and its store description (see scents.ts).
 */

export type On = 'cream' | 'ink';
export type Where = 'room' | 'street' | 'open';
export type Who = 'far' | 'near' | 'one';
export type What = 'ask' | 'quiet' | 'closer';

export interface Picture {
  src: string;
  alt: string;
  /** object-position on wide screens. */
  focus: string;
  /** object-position on phones, when it differs. */
  focusPhone?: string;
}

export interface World {
  /** The scent's ground colour and the text colour that sits on it. */
  ground: string;
  on: On;
  /** Its hour and light, for whoever makes the next pictures. Not shown on the site. */
  hour: string;
  /** What happens when you walk past, in one short line (collection, finder). */
  turn: string;
  /** Under the name on the scent's own page: the owner's line. */
  line: string;
  /** The turn told at full size on the scent's page. One entry per sentence. */
  heading: string[];
  /** When to wear it. */
  wear: string;
  /** The write-up, one entry per paragraph. */
  story: string[];
  /** The main picture (landscape). */
  picture: Picture;
  /**
   * The first screen of the scent's page: the colour the picture melts into on
   * the left, the text colour on it, and how far the picture is pushed right.
   * `deepMenu`: the ground comes in stronger behind the menu, for a picture
   * that is too bright there (or, under dark words, too dark).
   */
  hero: { ground: string; on: On; shift: string; deepMenu?: boolean };
  /** The close picture beside the write-up (portrait). */
  detail: Picture;
  /** A silent film for the first screen, if there is one. */
  film?: { src: string; phone: string; poster: string };
  /** Find yours: where you are walking, who notices, what they do. */
  tags: { where: Where; who: Who; what: What };
  /** Two scents shown under "Rooms nearby", nearest first. */
  neighbours: [string, string];
}

const AI = 'https://website-api.tyashin.com/api/v1/public/media/ai-images/6af1ee7a2976dd881e839d60';
const LIB = 'https://website-api.tyashin.com/api/v1/public/media/media/6af1ee7a2976dd881e839d60';

export const WORLDS: Record<string, World> = {
  'sur-invitation': {
    ground: '#17352D',
    on: 'cream',
    hour: 'Nine at night, hall light',
    turn: 'The host forgets to close the door.',
    line: 'Entry is by request.',
    heading: ['The host opens the door to you,', 'and forgets to close it.'],
    wear: 'For other people’s houses, and for arriving on your own.',
    story: [
      'You have the right house. You checked the number twice on the way up, and then the door opens before you can knock.',
      'The host has a way of doing this. Coat, name, what can I get you, who have you met. Tonight they get as far as the coat. They’re holding it, and they’re still looking at you, and the whole street is coming in behind you.',
      '“Sorry,” they say. “Come in. You are in.”',
      'People look round to see where the draft is coming from. By the time you’ve reached the end of the hall, two of them have moved over so there’s a place to stand.',
      'Sur invitation is for that minute, when you don’t know anyone and the evening hasn’t made up its mind about you. Wear it to the party you nearly didn’t go to.',
      'The host will find you again before eleven, your coat still over one arm, to ask what you’re wearing.',
    ],
    picture: {
      src: `${AI}/1798434707590-34ec018f.webp`,
      alt: 'A host holds a green door open and looks after her guest.',
      focus: '70% 50%',
      focusPhone: '66% 50%',
    },
    hero: { ground: '#0C1C13', on: 'cream', shift: '12%', deepMenu: true },
    detail: {
      src: `${AI}/1798457021381-bd9de446.webp`,
      alt: 'A woman in bronze satin rests her hand on the edge of a green door and looks after someone who has passed.',
      focus: '50% 35%',
    },
    tags: { where: 'room', who: 'near', what: 'ask' },
    neighbours: ['lignee', 'apres-son-passage'],
  },

  'souveraine-blanche': {
    ground: '#E4E9EC',
    on: 'ink',
    hour: 'Eight in the morning, snow light',
    turn: 'Two people stop in the middle of a sentence.',
    line: 'White, and answerable to no one.',
    heading: ['Two people stop in the middle of a sentence.', 'Neither of them finishes it.'],
    wear: 'For cold mornings, and for rooms where you’ll be the one deciding.',
    story: [
      'Eight o’clock. Snow on the sills, and the heating hasn’t caught up.',
      'The room is so bare that your footsteps get there first. At the far end two people are talking with their heads together. You don’t rush and you don’t wave. You cross the floor with your collar up, thinking about something else.',
      'The talking stops.',
      'It’s a small thing. He straightens his jacket. She says good morning, a little more carefully than she’d say it to a friend, then can’t remember what they were arguing about. You say good morning back. That’s all you say.',
      'Some people walk into a room and check how it’s going. Souveraine blanche is for the mornings when you don’t check.',
      'Keep your coat on for a while. Let them wonder if you’re staying.',
    ],
    picture: {
      src: `${AI}/1798434576955-6176c3ee.webp`,
      alt: 'A silver-haired woman in an ivory coat walks past as two people stop talking.',
      focus: '75% 0%',
      focusPhone: '66% 50%',
    },
    hero: { ground: '#C3C9CC', on: 'ink', shift: '12%' },
    detail: {
      src: `${AI}/1798457021971-7e1cceff.webp`,
      alt: 'A silver-haired woman raises the collar of her ivory coat in window light.',
      focus: '50% 30%',
    },
    tags: { where: 'room', who: 'far', what: 'quiet' },
    neighbours: ['apres-son-passage', 'le-serment'],
  },

  'apres-son-passage': {
    ground: '#4A2A3F',
    on: 'cream',
    hour: 'Eleven at night, one lamp',
    turn: 'Someone comes in and asks who was here.',
    line: 'The room still remembers.',
    heading: ['The door has closed.', 'Nobody has gone back to what they were saying.'],
    wear: 'For leaving early, and for houses where you don’t know everyone yet.',
    story: [
      'It’s late. The lamp by the chair is the only one still on, and your wrap is over the arm where you left it.',
      'There was a coat, a hand on a shoulder, the front door. After that nobody quite picked up where they’d been. Somebody poured a little more into a glass and didn’t drink it. Somebody else sat down near the chair, but not in it.',
      'Then a man who came late walks in from the hall, stops, and asks who was here.',
      'Après son passage is for the part of the evening you won’t see, the part that carries on once you’ve gone. Wear it on a night when you plan to leave before the others.',
      'Somebody will write to you tomorrow about something else entirely, and mention it in the last line.',
    ],
    picture: {
      src: `${AI}/1798434437924-3c03649b.webp`,
      alt: 'A plum velvet armchair with a cream wrap left over its arm, lit by one lamp.',
      focus: '70% 40%',
      focusPhone: '66% 50%',
    },
    hero: { ground: '#241D15', on: 'cream', shift: '15%' },
    detail: {
      src: `${AI}/1798434573101-c867338f.webp`,
      alt: 'A man lifts the edge of a wrap left on a velvet chair, his eyes closed.',
      focus: '50% 70%',
    },
    tags: { where: 'room', who: 'far', what: 'ask' },
    neighbours: ['sur-invitation', 'souveraine-blanche'],
  },

  'hors-la-regle': {
    ground: '#8E1F1B',
    on: 'cream',
    hour: 'Two in the morning, tail-lights',
    turn: 'Someone laughs, and takes their shoes off too.',
    line: 'For the one who never asked permission.',
    heading: ['You took your shoes off in the street.', 'Now someone else is doing it too.'],
    wear: 'For the end of a party, and for dinners with a dress code.',
    story: [
      'There were rules. Black tie, said the card, and speeches at ten. You were good until almost one.',
      'Now it’s two and you’re standing in the road with your shoes in your hand, because the night is warm and the pavement feels wonderful. A taxi waits at the corner and its lights turn everyone red.',
      'A woman you haven’t spoken to all evening looks at your bare feet. She looks at your face. Then she starts laughing, puts a hand on your shoulder for balance and pulls off her left shoe.',
      'After that it goes quickly. Somebody knows somewhere that’s still open. Somebody else loses a bow tie and doesn’t go back for it.',
      'If you’ve ever been asked to keep it down and been secretly pleased, Hors la règle is yours.',
      'Breakfast is your idea. They all come.',
    ],
    picture: {
      src: `${AI}/1798434513019-493ca687.webp`,
      alt: 'A man in a dinner jacket carries his shoes down a red-lit street as a woman takes hers off.',
      focus: '72% 0%',
      focusPhone: '74% 50%',
    },
    hero: { ground: '#1E0705', on: 'cream', shift: '10%' },
    detail: {
      src: `${AI}/1798457026746-c11dcca2.webp`,
      alt: 'Two pairs of bare feet on a red-lit street beside a pair of black evening shoes.',
      focus: '55% 60%',
    },
    tags: { where: 'street', who: 'far', what: 'closer' },
    neighbours: ['passion-reservee', 'desert-sans-retour'],
  },

  'mer-privee': {
    ground: '#123C52',
    on: 'cream',
    hour: 'Five in the morning, blue',
    turn: 'They stop talking.',
    line: 'Most people will never reach it.',
    heading: ['They were in the middle of a story.', 'Then you came out of the water.'],
    wear: 'For mornings, for the coast, and for the one person you’d like to go quiet.',
    story: [
      'Five in the morning, before anyone sensible is up. The water is so flat that you walk in without quite deciding to.',
      'Someone is waiting on the rocks with a towel. They were talking about the drive, and about coffee. They stop.',
      'Nothing’s wrong. They’ve only forgotten the rest of the sentence.',
      'Mer privée is for one person at a time. Wear it when you don’t need the whole room.',
    ],
    picture: {
      src: `${AI}/1798434442869-6dd81a00.webp`,
      alt: 'A woman wrapped in a cream towel by a dark sea, a hand on her shoulder.',
      focus: '75% 50%',
      focusPhone: '82% 50%',
    },
    hero: { ground: '#0F2634', on: 'cream', shift: '10%' },
    detail: {
      src: `${AI}/1798457021278-f1fa2613.webp`,
      alt: 'Seawater on a bare shoulder above a cream towel, before sunrise.',
      focus: '50% 35%',
    },
    film: {
      src: `${LIB}/2e2cf5121a5cf722c422e0f2c8c511868d12a6addcc34f0b98226b431be3d6a9.mp4`,
      phone: `${LIB}/ca68209b7a5237767e3bdefaa8b09fb04cce1a50065a9170c472f5e0ff54924e.mp4`,
      poster: `${LIB}/eb24bcbd8b1e072aeebf61769e7ed0755bb6633768f9ff7280e09a4bf5f3b8b3.jpg`,
    },
    tags: { where: 'open', who: 'one', what: 'quiet' },
    neighbours: ['le-serment', 'ile-sans-carte'],
  },

  'desert-sans-retour': {
    ground: '#C98A4B',
    on: 'ink',
    hour: 'Late afternoon, low sun',
    turn: 'They get up and come over.',
    line: 'A desert of no return.',
    heading: ['They were resting in the shade.', 'They get up and come over.'],
    wear: 'For long afternoons, and for places where nobody knows you.',
    story: [
      'Nobody moves at this hour. The two on the bench sat down after lunch and have no plans.',
      'Then the wooden door swings and it’s you, with the sun behind you and dust to the ankles.',
      'They don’t call out. She says something low to him. He puts his cup on the ground, slowly, as you do when you’ve already decided. And then they’re both on their feet in the heat, coming towards you like people who have just remembered your name.',
      'They haven’t. They’ve never seen you before. They’d like to know how far you’ve come, and they’d like you to sit down before you answer.',
      'You meant to pass through. That’s the trouble with Désert sans retour: people make it hard to go.',
      'Wear it somewhere you have no reason to come back to, and see if you’re given one.',
    ],
    picture: {
      src: `${AI}/1798434588107-a35f6b0f.webp`,
      alt: 'A woman turns towards a man stepping through a doorway into low sun.',
      focus: '70% 50%',
      focusPhone: '80% 50%',
    },
    hero: { ground: '#C98A4B', on: 'ink', shift: '18%', deepMenu: true },
    detail: {
      src: `${AI}/1798457094610-d8d0b52a.webp`,
      alt: 'A woman in rust cotton rests against a man in sand-coloured linen in low sun.',
      focus: '50% 30%',
    },
    tags: { where: 'open', who: 'far', what: 'closer' },
    neighbours: ['ile-sans-carte', 'hors-la-regle'],
  },

  'ile-sans-carte': {
    ground: '#BFD3C1',
    on: 'ink',
    hour: 'Noon, under leaves',
    turn: 'They ask you the way.',
    line: 'You can’t book it.',
    heading: ['Someone ties up a boat and asks you the way.', 'You’ve no idea either.'],
    wear: 'For days off, and for sitting in the shade on purpose.',
    story: [
      '“Excuse me. Is this the right place?”',
      'It’s noon. You’ve been listening to the leaves with your eyes closed, and now there’s a man at the water’s edge with a wet rope in his hand and no clue where he is.',
      '“For what?” you say.',
      'He thinks about it. He had an answer when he tied up. There was a lunch, possibly, a little further along. He looks at the table, and at the light moving on the water.',
      '“This, probably,” he says, and sits down at the other end.',
      'You don’t talk much. He asks if you live here. You tell him you got lost, and that it went very well.',
      'We’d say where Île sans carte is if we knew. Wear it on a day with nothing written in it, and leave your phone in the other bag.',
      'Around three he asks you something else. He’s been saving it.',
    ],
    picture: {
      src: `${AI}/1798434699810-af0ceeb9.webp`,
      alt: 'A woman sits by the water with her eyes closed while a man with a rope looks at her.',
      focus: '70% 0%',
      focusPhone: '68% 50%',
    },
    hero: { ground: '#BFD3C1', on: 'ink', shift: '14%' },
    detail: {
      src: `${AI}/1798457090602-5539d3ee.webp`,
      alt: 'Leaf shadows move over a woman’s shoulder and closed eyes at a wooden table.',
      focus: '50% 60%',
    },
    tags: { where: 'open', who: 'near', what: 'ask' },
    neighbours: ['sur-invitation', 'mer-privee'],
  },

  'le-serment': {
    ground: '#2A1712',
    on: 'cream',
    hour: 'Midnight, one match',
    turn: 'One leans in and says nothing.',
    line: 'A promise kept close.',
    heading: ['You said it quietly.', 'They leaned in anyway.'],
    wear: 'For a table for two, and for something you’ll say once.',
    story: [
      'The power’s out, and neither of you has got up to see about it.',
      'You find a match. While it burns there’s a table, two sleeves and one face, much nearer than you’d thought.',
      'You’ve been meaning to say this for weeks. You practised it in the car, in better words. What comes out is shorter, and so low that it hardly leaves your side of the table.',
      'They could ask you to repeat it. They lean in until their forehead is almost against yours, and stay there.',
      'The match goes out. By then your hands have met on the wood, little fingers linked, the way children promise.',
      'Le serment isn’t for company. Wear it for the person who already knows, and tell them anyway.',
      'In the morning the lights are back on. Nobody has moved the matches.',
    ],
    picture: {
      src: `${AI}/1798434509738-09605c9d.webp`,
      alt: 'A man and a woman lean together over one lit match.',
      focus: '72% 50%',
      focusPhone: '78% 50%',
    },
    hero: { ground: '#0E0A06', on: 'cream', shift: '12%' },
    detail: {
      src: `${AI}/1798457089563-e3aaea77.webp`,
      alt: 'Two hands with little fingers linked on a dark table in the light of a match.',
      focus: '50% 75%',
    },
    tags: { where: 'room', who: 'one', what: 'quiet' },
    neighbours: ['passion-reservee', 'mer-privee'],
  },

  lignee: {
    ground: '#4E4A2A',
    on: 'cream',
    hour: 'After lunch, striped sun',
    turn: 'They make room without being asked.',
    line: 'Not for everyone. Only for the ones already inside.',
    heading: ['The table was full.', 'They make room without being asked.'],
    wear: 'For Sundays, and for meeting somebody’s family.',
    story: [
      'Lunch finished long ago and no one has left the table. The shutters are half closed. There’s a stripe of sun across the cloth and another down the old man’s sleeve, and they’ve reached the story everyone knows.',
      'You’re late, and you’ve prepared an apology.',
      'You don’t get to use it. The youngest pulls his chair in without looking up. His grandmother moves her glass two inches to the left. There’s suddenly a space exactly your width, with a hand on the back of the chair, and the story hasn’t even paused.',
      'Some people marry into a family and wait years for that chair.',
      'The bread reaches you before you ask. Lignée is for the table where you belong, or the one where you’d like to.',
      'When the laughing stops they all turn to you. It’s your turn to tell one.',
    ],
    picture: {
      src: `${AI}/1798434703726-55e80f74.webp`,
      alt: 'A woman takes a chair at a long table as two men make room for her.',
      focus: '65% 50%',
      focusPhone: '58% 50%',
    },
    hero: { ground: '#363119', on: 'cream', shift: '14%', deepMenu: true },
    detail: {
      src: `${AI}/1798434357612-7937bc90.webp`,
      alt: 'A hand pulls back a wooden chair as another touches his arm, striped by sunlight.',
      focus: '60% 45%',
    },
    tags: { where: 'room', who: 'near', what: 'quiet' },
    neighbours: ['sur-invitation', 'souveraine-blanche'],
  },

  'passion-reservee': {
    ground: '#D9A3A0',
    on: 'ink',
    hour: 'Seven in the evening, rain',
    turn: 'The car has stopped. Neither of you gets out.',
    line: 'Kept for one.',
    heading: ['The car stopped a while ago.', 'Neither of you has mentioned it.'],
    wear: 'For the ride home, and for one person in particular.',
    story: [
      'The engine’s off. That’s the first thing you both pretend not to notice.',
      'The driver has gone to stand under an awning, which is kind of him. Rain drums on the roof. The street has turned pink at the edges, and the windows are fogging from the bottom up. You could run for it. It’s ten steps to the door and you have a perfectly good coat.',
      'You start a story about your sister instead, a long one. Nobody is listening to it, including you. Somewhere in the middle a hand has come to rest on the seat, next to yours.',
      'Passion réservée is wasted on a crowd. Other people may well like it. They’re not who it’s for.',
      'Sooner or later somebody has to open a door. Give it five more minutes.',
    ],
    picture: {
      src: `${AI}/1798434526160-e87dd2da.webp`,
      alt: 'A couple in the back seat of a parked car, rain on the windows.',
      focus: '55% 50%',
      focusPhone: '62% 50%',
    },
    hero: { ground: '#D9A3A0', on: 'ink', shift: '26%' },
    detail: {
      src: `${AI}/1798457090047-f59d95f4.webp`,
      alt: 'Two hands meet on the back seat of a car in pink, rain-lit dusk.',
      focus: '50% 55%',
    },
    film: {
      src: `${LIB}/815ffe978514f6487ca46f7369d2ed08e985d8674ea1a6685f90899776bb808d.mp4`,
      phone: `${LIB}/fd61b40fbda925bb589323408492c679e8bbec8372f482edc723062c6708e92a.mp4`,
      poster: `${LIB}/ac13d1565ae6242768b20db4b4fbdf15709c13ad66722dc64abebc5eec2f1159.jpg`,
    },
    tags: { where: 'street', who: 'one', what: 'closer' },
    neighbours: ['le-serment', 'hors-la-regle'],
  },
};

/** The names shown in the linger on the home page, in order. The first one opens it. */
export const HOME_WORLDS = [
  'mer-privee',
  'hors-la-regle',
  'le-serment',
  'passion-reservee',
  'ile-sans-carte',
];

/** The scent told on the home page, with its shorter write-up. */
export const HOME_ROOM = {
  slug: 'apres-son-passage',
  text: 'You said goodnight a while ago. Your wrap is still over the arm of the chair, and someone has sat down beside it. The room still remembers.',
};

/** Whose picture shows behind each answer in Find yours. */
export const FINDER_PICTURES: Record<Where | Who | What, string> = {
  room: 'sur-invitation',
  street: 'hors-la-regle',
  open: 'desert-sans-retour',
  far: 'souveraine-blanche',
  near: 'lignee',
  one: 'le-serment',
  ask: 'ile-sans-carte',
  quiet: 'mer-privee',
  closer: 'passion-reservee',
};
