# Concept: The Turn

## 1. The idea
**You have just walked past. Every page is set in the seconds that follow, while a stranger turns to ask where you bought it.**

The owner's story ends on that question, so the site begins there. Travel explains how the house knows perfume; the turn is what the customer wants. Neighbours photograph places or bottles. Sampéa photographs what you did to the room.

- **You are the one they noticed.** The wearer is someone the visitor wants to be: at ease, well dressed, amused, enjoying the evening. Seen in motion, over a shoulder or in part-profile, sometimes already gone. In at least half the pictures with people the wearer is clearly present; the other face is the one that turns.
- **It is always a compliment.** People ask, smile, fall quiet, make room, come over. Nobody is followed, watched from the dark or cornered. If a scene could read as a threat to someone walking home alone, it is wrong.
- **Something is still moving:** a curtain, a door, water, a sleeve.
- **Arrive quickly, leave slowly.** Whatever departs the screen takes longer than whatever arrives, as perfume does.

Each scent owns a different reaction, so people can choose without smelling anything. Request access becomes the way to have an answer ready.

## 2. Layout grammar
**1440:** 12 columns, 64 px margins, 24 px gutters. Pictures bleed fully or off the right edge. Text sits in columns 2 to 6 or 7 to 11, never centred, with 160 px above and below.

**390:** 4 columns, 24 px margins, 88 px section padding. Pictures bleed at 4:5, text follows.

- Scale alternates: full screen, narrow page of writing, close-up. No layout repeats in consecutive sections.
- Ground alternates: ink, cream, a scent's world.
- Silence is always a picture, never an empty block.
- Square corners. No cards, shadows, icons or carousels.

## 3. Type
Fraunces 300, mixed case, tracking -0.02em, flush left. Figtree for text: its round, plain letters suit the bottle's wordmark.

| Use | 1440 (size/line) | 390 |
|---|---|---|
| Scent name, own page | 152/140 | 60/58 |
| H1 | 104/102 | 48/50 |
| H2, collection names | 72/76 | 40/44 |
| Lead, Fraunces | 28/40 | 22/32 |
| Body, Figtree 400, 62 characters | 18/31 | 17/28 |
| Labels, buttons, Figtree 500 capitals, 0.14em | 12/16 | 12/16 |

## 4. Colour
Dark first: the owner wants a quiet room after dark.

`bg #1C1A1F`, `surface #2A2029`, `text #F3ECE0`, `text-muted #BDB2A8`, `border #4B3F48`, `primary #F3ECE0`, `primary-contrast #1C1A1F`, `accent #B08D57`, `accent-contrast #1C1A1F`, `ink #1C1A1F`, `paper #F3ECE0`. House plum: `#4A2A3F`.

On cream, text is ink, muted text `#5E5359` (6.2:1). Gold is for 1 px lines, and for labels on ink only (5.6:1). On ochre, rose and sea-glass, lines turn ink.

### The worlds
Text is cream (C) or ink (I), with its contrast; no muted text here. Pace is the picture's reveal time and the rhythm of the writing. **Bold is the turn.** Finder tags: section 7.

| Scent | Ground, text | Light | Hour, pace | Setting, people, turn | Finder |
|---|---|---|---|---|---|
| Sur invitation | `#17352D` C 11.3 | Hall lamp, 2700K | 21:00, 0.9 s, expectant | Green lacquered door ajar; a host, your shoulder going in. **The host forgets to close it.** | room, near, ask |
| Souveraine blanche | `#E4E9EC` I 14.2 | Flat snow light, 6500K | 08:00, 0.7 s, clipped | Bare white room; your back in a white coat, two people far off. **They stop mid-sentence.** | room, far, quiet |
| Après son passage | `#4A2A3F` C 10.5 | One low lamp, 2400K | 23:00, 1.4 s, lingering | Armchair, cushion still dented; nobody. **Someone comes in and asks who was here.** | room, far, ask |
| Hors la règle | `#8E1F1B` C 7.5 | Red tail-lights, 2000K | 02:00, 0.5 s, quick | Street outside a party, friends spilling out laughing; you barefoot, shoes in hand. **Someone laughs and takes their shoes off too.** | street, far, closer |
| Mer privée | `#123C52` C 10.0 | Blue before sunrise, 8000K | 05:00, 1.6 s, tidal | Black rocks, still water; wet shoulders, someone holding a towel. **They stop talking.** | open, one, quiet |
| Désert sans retour | `#C98A4B` I 5.9 | Low raking sun, 3200K | 17:00, 1.2 s, dry | Earth doorway, cloth lifting, footprints; two people resting in the shade. **They get up and come over.** | open, far, closer |
| Île sans carte | `#BFD3C1` I 10.9 | Noon through leaves, 5500K | 12:00, 1.1 s, idle | Table under trees; bare feet, someone tying up a boat. **They ask the way.** | open, near, ask |
| Le serment | `#2A1712` C 14.5 | A single match, 1900K | 00:00, 1.5 s, hushed | Darkness; two hands, sleeves touching. **One leans in and says nothing.** | room, one, quiet |
| Lignée | `#4E4A2A` C 7.6 | Striped sun, 4000K | 15:00, 1.0 s, settled | Green shutters, long table; people of several ages. **They make room without being asked.** | room, near, quiet |
| Passion réservée | `#D9A3A0` I 8.0 | Pink dusk, rain, 3500K | 19:00, 1.3 s, close | Back seat of a car, wet window; two people who came together, close. **The car has stopped. Neither of you gets out.** | street, one, closer |

**The roll of film:** 50 and 85 mm, eye level, shallow focus, one source of light, plum shadows, fine grain. Adults of varied ages and skin tones. The wearer exits right; the left stays calm for type. Never: lettering, landmarks, drones, petals, smoke, silk, maps, posing.

## 5. Motion
Easing `cubic-bezier(.22,1,.36,1)`. Arrivals take 0.5 to 1.6 s, departures 1.8 s. First-screen headlines and bottle photographs never move.

| Moment | Behaviour | Reduced motion |
|---|---|---|
| Landing `FilmBackdrop` | 8 s silent loop: curtain sways, lamplight shifts, the stranger holds the turn. Pause button. | First frame |
| `ImageReveal from="left"` | Pictures below the fold open the way you walked. | Already open |
| `PageCurtain`, 0.8 s | Takes the destination's ground: colour arrives before picture. None on first load. | Plain cut |
| `Reveal rise` | Copy blocks, never letters. | Already there |

`Grain` at 0.05. No 3D, `ScrollScene`, `Cursor` or `Marquee`. Two more films, each starting from its still: water in Mer privée, rain in Passion réservée.

## 6. Signature moments
**The linger.** Collection names are stacked large at the left. Hover, focus or, on touch, reaching mid-screen brings up that name's picture and ground in 0.5 s. The previous picture stays as a ghost for 1.8 s: two rooms overlap, one leaving. Built on the kit's "A list that opens worlds". The picture is sticky behind a natively scrolling list, with a scrim of the world's ground over the left 60%. *Fallback:* each name links from above its own still. Reduced motion swaps instantly.

**The line.** The owner's wide photograph contains a fine gold wire. We make it the path you walked: one 1 px SVG per page, running left to right, bending only where someone turns. On the home page it crosses the left margin and meets the wire at the photo's left edge, about 92% down. It draws by `clip-path` in 1.6 s. *Fallback, reduced motion:* the finished line.

## 7. Pages

**Home**
1. **The held second.** Full-screen film: evening restaurant, a stranger at a table on the right looking over a shoulder, curtain moving in the doorway, your blurred figure beyond. Headline lower left, one sentence, Request access. At 390, crop to face and curtain, text below on an ink scrim.
2. **The reason.** Cream. The owner's travels and the hundreds of perfumes tried, 110 words.
3. **Silence.** Full-bleed close-up: a hand turning up a collar. No copy.
4. **One room.** Après son passage: picture left, opening paragraph on plum.
5. **The linger**, a few names, "See the collection".
6. **The bottle.** Cream, "One bottle for every scent." The owner's wide photo, whole, spans columns 3 to 12 and bleeds right; ink headline on its pale left. At 390, wordmark photo, headline above.
7. **The question.** Ochre, type only, linking to the finder.
8. **Reading.** Cream. Two essays, staggered, one with a tall picture.
9. **The answer.** Ink, the line, Request access.

The film replaces the older bottle-first hero: the owner's newest request outranks it.

**Collection (/shop).** Label "LE CERCLE SAMPÉA", H1 "The collection.", the owner's introduction word for word, the linger. No filters, tally or price.

**Scent page.** Picture at 92svh, name across its lower left. The turn, alone, at H2. Then 120 to 220 words beside a small detail of the picture. The facts in one sentence. A 240 px wordmark photo. "Not on sale yet. Leave your name and we'll write to you when it opens." above the form. Two related names.

**Finder.** One question per screen, answers at 72 px:
- Where are you walking? A room, a street, open air.
- Who notices? Everyone (far), whoever is beside you (near), one person (one).
- What do they do? Ask, go quiet, come closer.

The best tag match opens its world, with a runner-up in text. The last answer breaks ties, then store order. No score or progress count.

**About.** A headline about the travels, written plainly. A long cream read in the owner's "we", interrupted by one full-bleed picture: an unnamed street at dusk through an open window. Ends on the stranger's question.

**The bottle.** The only product-led page. Wordmark photo, then base photo, with 30 ml and 40% perfume oil in the writing between.

**Journal.** A typeset contents page, one picture. Essays: "The lift after someone leaves it", "What hundreds of perfumes taught us", "How to leave a room". The second uses only what the owner has told us: it names no brand and invents no memory.

**Access.** H1 "Have your answer ready.", form on the first screen, email beneath. On trying a scent: "The list will hear first."

**FAQ, Contact, Privacy, Terms.** Cream, one column, no pictures.

**Build rules:** strip the store's prefix and number from names, URLs, metadata and structured data; redirect old URLs. Bottle photographs are shown whole, in at most a third of large visuals. Souveraine blanche and Lignée are never translated.

## 8. Voice
Warm, observant, a little amused. Short present-tense scenes about other people's behaviour, told to "you".

- Home headline: **"They'll ask you where you bought it."**
- About: "We've tried hundreds of perfumes. Ask us what's wrong with any of them."
- Après son passage: "The door has closed. Nobody has gone back to what they were saying."
- Finder: "What should happen after you walk past?"
- Le serment: "You said it quietly. They leaned in anyway."

Never: the brand kit's banned words, notes, ingredients, how long it lasts, liquid colour, urgency, gendered scents.

## 9. Never
A centred serif over a dark gradient with a gold button. A bottle in every section. A travel agency. An empty black page.

## 10. After approval
The owner's answers and the approved boards (`.tyashin/designs/`) replace anything above that differs: film opens the home page; the ten worlds are stand-ins until January and live in one file; no text about how the perfume is applied; labels, menu and buttons are Figtree sentence case at 15 to 17 px as drawn, and tracked capitals appear only on "LE CERCLE SAMPÉA"; home ends on plum with the form.
