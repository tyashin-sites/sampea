# Design system

The boards (`.tyashin/designs/`) decide sections, words, crops and spacing. This lists the pieces that draw them. Type classes hold the boards' exact sizes at 390 and 1440; spacing you copy from the board as Tailwind arbitrary values (`md:pt-[144px]`). Phone first; `md` = 768 is where the desktop board starts, `lg` = 1024 where the full menu appears.

The layout already renders `<main>`, footer, slim ink bar, phone menu, curtain, grain and Organization/WebSite JSON-LD. **It does not render the header: every page puts `<SiteHeader />` first inside its first section.** No title template: write titles in full through `pageMetadata()`. Any page with `AccessForm`, or that reads the store, is `export const dynamic = 'force-dynamic'`.

## Grounds
`ink #1c1a1f`, `cream #f3ece0`, `plum #4a2a3f`, `ochre #c98a4b`, or a scent's `{ ground, on }`. A ground sets `--on` (text), `--on-invert`, `--on-line`, `--on-muted` and the focus ring; buttons, links, forms and rules follow. Never colour them by hand. Gold (`text-gold`, `border-gold`) is for 1px lines only. On scent grounds and ochre there is no muted text.

`@/components/ui/ground`: `groundProps(ground)` returns `{ className, style }` for any other element.

## Type
| Class | For |
|---|---|
| `t-hero` | Home's H1 |
| `t-name` | Scent name on its page |
| `t-h1` | Page titles, loudest sections |
| `t-h1-form` | Request access H1 |
| `t-turn` | The turn on scent pages, finder answers |
| `t-h2` / `t-h3` | Section headings / "Rooms nearby", form heading |
| `t-answer` | The three answers on ochre |
| `t-lead` | Fraunces 28/40 lines |
| `t-question` | 24/34 |
| `t-body`, `t-body-lg`, `t-read` | 18/31, 19/32, 20/35 (phones 17/28) |
| `t-small`, `t-caps` | 14/20; capitals only for "Le Cercle Sampéa" |

`t-display` is bare Fraunces for a size not listed. The side margin is `px-margin` (also `left-margin`, `pr-margin`). Put board max-widths on `md:` only: phone boards have none.

## Pieces

**Section** `@/components/ui/Section`: `ground`, `className`, `id`, `bleed` (no side margin).

**Button** `@/components/ui/Button`: `href` (or `onClick`), `variant="solid|line"`, `size="normal|small"`, `block`.

**TextLink** `@/components/ui/TextLink`: words on a line. `gold` on ink and plum. A `<button>` without `href`.

**Photo** `@/components/ui/Photo`: `picture` (from `media.ts` / `worlds.ts`), `sizes`, `priority` (first picture only), `whole={[w, h]}` for the bottle: wide `[1600, 626]`, wordmark `[1600, 1460]`, base `[1600, 1850]`. Fills its box, so size the box. When a landscape picture fills a tall box, `sizes` is the drawn width (height x 1.5), not the box width. The platform adds the "AI-generated" tag: keep text 8px clear of the bottom left corner, put scrims *before* the img or inside the same box with no z-index, never over the tag.

**Open / Rise** `@/components/ui/Rise`: `Open` reveals a photograph from the left (give it the size); `Rise` lifts a block of copy (`as`, `delay`). Below the first screen only.

**GoldLine** `@/components/ui/GoldLine`: fills a `relative` parent, draws when reached. `d`, `viewBox`, `at` (percent down the box). Phone boards have none: `className="hidden md:block"`. Put copy in a `relative` element above it.

**Questions** `@/components/ui/Questions`: `items={[{ q, a, open? }]}`.

**SiteHeader** `@/components/site/SiteHeader`: `current="/shop"` (also on scent pages), `solidButton` on cream pages. Takes the section's text colour.

**FilmHero** `@/components/site/Hero`: first screen with film. `film`, `alt`, `focus`, `focusPhone`, `lamp="70% 56%"`, plus the shared props below. Tag, pause button and drift are built in; nothing moves until the film plays, and pause stops all of it. For a scent, pass `world.film` and take alt and focus from `world.picture`.

**PictureHero** (same file): the same with `picture`.
Shared: `ground`, `on`, `header`, `shift` (how far right the picture sits; `world.hero.shift`), `height` (board height at 1440, default 880), `align="bottom|top"`, `phone="fade|full|380px"` (fade: Home; full: scents; a height: words under the picture, Request access), `scrim`.

**AccessForm** `@/components/site/AccessForm` (server): `context` (the scent's name, saved with the lead), `layout="inline|stacked"`, `kind="message"` for Contact. Width comes from its parent.

**Linger** `@/components/site/Linger`: `items` (from `lingerItem(scent)` in `@/components/site/linger-item`), `size="home|collection"`, `children` (what stands above the names), `initial` (slug), `link` (fixed link; without it "Go in" follows the active scent), `header` and `priority` when it is the first section.

**FilmTag** (in Hero): the tag by hand, for any other film.

**Curtain**: automatic. `src/components/site/WorldCurtain.tsx` holds the colour each address opens on: `/shop` must match the `initial` you give the linger. A click that stays on the page needs `data-stay` on its link.

## Recipes

**1. A scent's first screen**
```tsx
<PictureHero picture={world.picture} {...world.hero} align="top" phone="full"
  header={<SiteHeader current="/shop" />}>
  <h1 className="t-name">{name}</h1>
  <p className="t-lead">{world.line}</p>
  <Button href="#ask">Request access</Button>
</PictureHero>
```

**2. Cream writing with the line**
```tsx
<Section ground="cream" className="py-[88px] md:pt-[144px] md:pb-[208px]">
  <GoldLine className="hidden md:block" />
  <Rise className="relative flex flex-col gap-6 md:flex-row md:gap-[7%]">
    <h2 className="t-h2 md:flex-[1_1_520px]">…</h2>
    <div className="t-body-lg md:max-w-[520px] md:flex-[1_1_380px]">…<TextLink href="/about">Read our story</TextLink></div>
  </Rise>
</Section>
```

**3. The collection, and the last section**
```tsx
const items = (await getScents()).map(lingerItem);
<Linger size="collection" items={items} initial="hors-la-regle" priority
  header={<SiteHeader current="/shop" />}>
  <div className="flex flex-col gap-5 md:max-w-[520px]">…</div>
</Linger>

<Section ground="plum" className="py-[88px] md:pt-[152px] md:pb-[160px]">
  <div className="flex flex-col gap-6 md:max-w-[1080px] md:gap-14">
    <h2 className="t-h1">Have your answer ready.</h2>
    <p className="t-lead">…</p>
    <AccessForm />
  </div>
</Section>
```

## Never
Rounded corners, shadows, cards, icons, carousels, a second film on a page, motion on a first-screen headline, a number beside a scent, text over a face.
