# Sitemap and page plan

Concept: `docs/CONCEPT.md` (The Turn). Shots: `docs/SHOTS.md`. One action everywhere: **Request access**.
About 25 pages in the first build, of a 45 limit. Never state this, or the number of scents, on the site.

## Menu
Header: BrandMark · The collection · Find yours · About · Journal · The bottle · button "Request access". Mobile: full-screen ink menu, same items at H2 size, button at thumb height.
Footer: the above plus FAQ, Contact, Privacy, Terms, contact@houseofsampea.com, "Launching in Canada and the US". Keep the line saying bottle images are 3D renders. No socials. Link /blog only if the owner publishes there; our essays live at /journal.

## Rules for every page
- Titles fixed by the owner: `/` "Sampéa | A perfume house", `/privacy` "Privacy policy | Sampéa", `/terms` "Terms of use | Sampéa". Exact strings, no template suffix added.
- `displayName(product)` helper, one place only: strips "SAMPÉA · NN ·" and sets French sentence case with accents. Used in headings, metadata, alt text, breadcrumbs, JSON-LD and forms.
- `cleanSlug(product)`: removes the "sampea-NN-" prefix. Scent addresses are `/products/apres-son-passage`. An old numbered address permanently redirects to its clean one, resolved against the live store (never from a query string). Unknown slug: `notFound()`.
- World content (colour, picture, writing) is keyed by clean slug in `src/content/worlds.ts`. A product with no entry falls back to house plum, its store photo and its store description, so a new scent never breaks the site.
- Nothing hints at a count: no numbering, "x of y", "all N", progress count or `numberOfItems` in structured data.
- Pre-launch: no price anywhere, not even 0.00, and no `offers` in JSON-LD while not purchasable.
- The words in the brand kit's list, notes, longevity and liquid colour never appear, alt text included.

## Pages

### 1. Home `/` · signature page · builder A
Feels: someone just noticed you. Action: Request access (hero, after 4, end; always in the header).
| # | Section | Carried by |
|---|---|---|
| 1 | The held second. H1 "They'll ask you where you bought it." one line, Request access | Film `shot-home-turn` + its poster |
| 2 | The reason: the travels, the hundreds tried, why smelling good matters. 110 words | Writing on cream. Links /about |
| 3 | Silence | Full-bleed close-up `shot-collar`, no copy |
| 4 | One room: Après son passage | Its picture + opening paragraph on plum. Links to its page |
| 5 | The linger: a few names | Pictures of those scents. "See the collection" |
| 6 | One bottle for every scent | Owner's wide photo, whole, in its only home use. Links /the-bottle |
| 7 | "What should happen after you walk past?" | Type alone on ochre. Links /find-yours |
| 8 | Reading: two essays | `shot-journal-lift` + typeset titles |
| 9 | The answer | Ink, the gold line, Request access |
Data: live collection, `worlds.ts`, `journal.ts`.

### 2. The collection `/shop` · signature page · builder B
Feels: opening doors along a corridor. Title and H1 "The collection.", label "LE CERCLE SAMPÉA", the owner's introduction word for word. Then the linger with every live scent, and "Not sure? Find yours". No prices, filters or tally. Action: open a scent.

### 3. Scent pages `/products/[slug]` · family, `force-dynamic` · builder C (template) + writer pass per world
Feels: you are inside that evening. Guided path:
1. **The world.** Scent picture at 92svh (film for Mer privée and Passion réservée), name as H1, one line, Request access (anchors to the form).
2. **Is this for me?** The turn at H2, with one sentence on when to wear it.
3. **What is it like?** Write-up, 120 to 220 words, beside the detail picture. Never notes. Where the owner's line exists, use its idea.
4. **What do I get?** One sentence: 30 ml, 40% perfume oil, the same clear bottle as every scent. Small wordmark photo, link to The bottle.
5. **What happens next?** The owner's exact line "Not on sale yet. Leave your name and we'll write to you when it opens." + `LaunchList`. Accordion: trying it first ("the list will hear first"), where it launches, how to write to us.
6. Two neighbouring scents by shared finder tags, then Find yours.
Phone: compact bar with name + Request access once the hero button leaves; clears the consent banner and is hidden while the form is on screen.
Purchasable state (`isPurchasable(await getStoreInfo())`): block 5 becomes price + `AddToCart`, the bar says Add to cart, accordion copy switches. `/cart` exists (noindex) and is unlinked until then.

### 4. Find yours `/find-yours` · main guided flow · builder D
Feels: playful, a little flattering. Three questions, one per screen, answers at 72 px:
Where are you walking? (a room, a street, open air) · Who notices? (everyone, whoever is beside you, one person) · What do they do? (ask, go quiet, come closer).
Score: one point per matching tag from `worlds.ts`; ties by the last answer, then store order. Result opens that scent's world: name, turn, the reason in terms of the answers, link; one runner-up in text; "Start again". Then Request access.
Real radio buttons and fieldsets, keyboard and Back both work, focus moves to each new question, result announced. No JavaScript: a plain list of scents with their turns. Scents without tags are left out of scoring and stay in the list.

### 5. About `/about` · builder E
Feels: across a table from someone who has been everywhere. 500 to 700 words in "we": the travels, the hundreds tried, knowing the good and the bad in each, why smelling good changes how people meet you, why one bottle and one strength, who hears first. `shot-about-window` once, full bleed. The owner's own memories go here if they send them; otherwise no place is named. Action: Request access.

### 6. The bottle `/the-bottle` · builder E
The only product-led page. `sampea-dusk-wordmark.jpg`, then `sampea-dusk-base.jpg`, whole, one per section, with the owner's alt texts. Described by the gold SAMPÉA wordmark and lotus first. Closing line kept: "Leave your name and we'll write to you first."

### 7. Journal `/journal` + `/journal/[slug]` · family (3 essays) · builder F
Index: a typeset contents page. Essays, 600 to 900 words, each ending on two scents and Request access:
- **The lift after someone leaves it**: noticing perfume on somebody already gone. → Après son passage, Le serment
- **What hundreds of perfumes taught us**: only the owner's stated experience; no brands, no invented anecdotes. → About, Find yours
- **How to leave a room**: manners, confidence, being remembered. → Hors la règle, Sur invitation
Register the family. More essays only when the owner has more to say.

### 8. Request access `/request-access` · builder D
H1 "Have your answer ready." The form on the first screen at 390 and 1440, then what happens after (we write when it opens, Canada and the US first), then the email. Every Request access button outside a scent page comes here. `shot-access` behind on desktop, still.

### 9 to 12. FAQ, Contact, Privacy, Terms · builder F · routine, lean
Cream, one column, no pictures. FAQ: when, where, price (private until launch), trying it first, the strength, the bottle, how to choose, how to reach us; `faqLd`. Contact: email first, `LeadForm` second. Privacy and Terms: Sampéa and the email only, no legal entity or jurisdiction. Also a designed 404.

## Not built, on purpose
Notes, ingredient or scent-family pages (no facts), "for him / for her", city pages, a page per occasion (the finder does this), 3D viewer.

## Build order
System-builder → A, B, C, D in parallel → E, F → critic → fixes → copy edit.
Until a shot exists, its spot uses the world's colour, light and type; never the bottle as a stand-in.

## Changes after the owner approved the drawn pages (28 December 2026). These win over everything above.
- The boards in `.tyashin/designs/` and their README are the source for `/`, `/shop`, `/products/[slug]`, `/find-yours`, `/about`, `/request-access` and the phone menu.
- Everything about a scent lives in `src/content/worlds.ts` (stand-ins until January). Names, clean addresses and store lookups live in `src/content/scents.ts`. House pictures and films: `src/content/media.ts`. Nothing about a scent is written anywhere else.
- "Elevator", not "lift". The essay is "The elevator after someone leaves it" (`/journal/the-elevator-after-someone-leaves-it`).
- Say nothing about how the perfume is put on: no spray, no dab, no skin advice. Drop "with a spray" from the old FAQ and bottle text.
- Everyone who asks joins the list. Never suggest anyone is chosen, or that entry can be refused.
- "Not every scent will be in the first release." stays, without saying which.
- No named places or memories of travel.
- Pages that read the store or show the form are `force-dynamic` (the store key exists only at runtime).
- Titles are written in full on each page (the layout has no title template): "The collection. | Sampéa", "About | Sampéa".
