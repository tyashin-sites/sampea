# Director kit — motion and 3D primitives

Read this before composing a director-built site. The kit's `src/` is copied into the site's `src/`, so every import below is `@/components/...`. These are primitives: they carry no copy and no brand colours. Colours come in as props (any CSS colour, `var(--brand-*)`, or a raw oklch triple like `"0.62 0.14 45"`).

Libraries: `motion` (import from `motion/react`, never `framer-motion`), `lenis`, `three`, `@react-three/fiber` v9, `@react-three/drei` v10. No GSAP. Kit CSS lives in `components/director-kit.css`, inside `@layer components`, and is imported by the components themselves; Tailwind utilities on a kit component always win over it.

## Laws (measured on every build)

1. **LCP < 2.5 s, CLS < 0.1 on mobile.** Animation only changes `transform`, `opacity`, `clip-path`, `filter`. Never animate width, height, top or margin.
2. **The hero heading and hero image are plain server HTML.** Never wrap the LCP element in `Reveal` or `SplitText`, never start it at opacity 0. (Both components refuse to hide anything already on screen at load anyway.)
3. **JS off = everything readable.** Reveals hide an element only after hydration and only while it is below the fold.
4. **Reduced motion:** no smooth scroll, no parallax, no scroll-scrub, reveals instant, 3D shows its poster. The kit does this for you; do not add motion that bypasses it.
5. **No `<script>` in `<head>`**, no `suppressHydrationWarning`.
6. **3D only through `<Scene>`.** Every three component lives inside a Scene. Never import `three` or `@react-three/*` yourself; never put 3D in the LCP path; every Scene needs a meaningful `poster`.
7. **Accessibility:** canvases are `aria-hidden` (put meaning in the poster's alt text or nearby copy); `SplitText` keeps the full string as `aria-label`; never remove focus styles; never set `cursor: none`.
8. **Budget:** one Scene above the fold at most; at most three Scenes per page; prefer one Scene holding several objects over several Scenes (each Scene is a WebGL context).

## Setup (layout and template)

```tsx
// app/layout.tsx
import { MotionProvider } from '@/components/motion/MotionProvider';
import { Cursor } from '@/components/motion/Cursor';
import { Grain } from '@/components/ui/Grain';
<body>
  <MotionProvider>{children}</MotionProvider>
  <Cursor /> {/* optional */}
  <Grain fixed opacity={0.05} /> {/* optional */}
</body>;

// app/template.tsx
import { RouteFade } from '@/components/motion/RouteFade';
export default function Template({ children }) {
  return <RouteFade>{children}</RouteFade>;
}
```

## Motion — `@/components/motion/*`

### MotionProvider

`<MotionProvider smoothScroll? anchorOffset?>{children}</MotionProvider>`
The one wrapper a layout renders around `{children}`: `MotionConfig reducedMotion="user"` plus `SmoothScroll`. `smoothScroll={false}` for app-like pages. `anchorOffset` = negative fixed-header height. Cost: tiny; Lenis is ~4 KB.

### SmoothScroll, useLenis

`<SmoothScroll lerp? anchorOffset?>` — Lenis on the document root (already inside MotionProvider; do not nest). Off under reduced motion and for touch (native scroll). Anchor links glide. `useLenis()` returns the instance or `null` (before mount, reduced motion): `lenis?.scrollTo('#id')`, else fall back to `window.scrollTo`. Native scroll stays the source of truth, so sticky, IntersectionObserver and `useScroll` keep working.

### Reveal, useReveal

`<Reveal variant="fade|rise|mask|blur" as? delay? duration? once? amount? className? id?>`
Scroll-triggered entrance for a block below the fold. `rise` for copy (default), `fade` for supporting text, `mask` for images and panels (curtain lifts), `blur` for imagery and big numbers. `delay` in seconds (stagger siblings by 0.08–0.12). `once` default true. `amount` = share visible to trigger (default 0.2). `useReveal(ref, options)` applies the same to your own element ref inside a client component. Cost: one IntersectionObserver per element; no layout work.

### SplitText

`<SplitText text as? by="lines|words" stagger? delay? duration? className?>`
Section headings that rise word by word out of masks, staggered per measured line (default) or per word. Use for H2s below the fold, not for the H1. `text` must be plain text (no markup). Cost: one span pair per word; keep it to headings (< 25 words).

### Parallax

`<Parallax speed? className?>{children}</Parallax>`
Moves its content against the scroll while its box passes through the viewport. `speed` -0.5..0.5 (default 0.15; 0.1–0.25 reads as depth, more reads as broken). Give the inner content extra height (e.g. `h-[120%]`) inside an `overflow-hidden` frame so edges never show. Static under reduced motion. Cost: one scroll-linked transform.

### ScrollScene, useSceneProgress, ScrollLayer

`<ScrollScene length? className? stageClassName? id?>{children | (progress) => …}</ScrollScene>`
Scroll-scrubbed storytelling: a section `length` viewport-heights tall (default 3) whose 100svh stage stays pinned. Progress (a `MotionValue<number>` 0..1) reaches children three ways:

- `ScrollLayer` — usable from server components: `<ScrollLayer range={[0.2, 0.5]} opacity={[0, 1]} y={[40, 0]} x? scale? rotate? className?>`. Styles apply only after hydration; a layer visible at progress 0 must start at opacity 1.
- `useSceneProgress()` inside a client component (null outside a scene).
- A render prop (client components only, since a function cannot cross from a server component).
  `GlassVessel scrub` follows it automatically. Under reduced motion the section collapses to one screen in CSS and progress is held at 1 (final state), so design the end state to be complete. Cost: one scroll listener; length 2–4 is the sweet spot, more feels like a trap.

### Magnetic

`<Magnetic strength? className?><a …>…</a></Magnetic>`
The wrapped button or link leans toward the pointer while hovered (spring). Fine pointers only; off under reduced motion. Use on one or two primary actions per page, not on nav lists. `strength` default 0.35.

### Marquee

`<Marquee duration? reverse? gap? label? className?>{items}</Marquee>`
Endless horizontal strip, CSS only (server component). Content renders twice; the copy is inert and hidden from assistive tech. Pauses on hover and focus; static and wrapped under reduced motion. `duration` = seconds per loop (default 30; slower is more luxurious). Give `label` when the strip carries meaning (stockists, press).

### Cursor

`<Cursor size? hoverSize? color?>` — once, in the layout. A trailing dot that swells over links and buttons and hides over text fields. Additive: the native cursor always stays. Nothing renders for touch, coarse pointers or reduced motion. Default white with `mix-blend-mode: difference` (reads on any ground).

### RouteFade

`<RouteFade>{children}</RouteFade>` from `app/template.tsx`. Fades client-side navigations in (opacity + 8 px). The first page load is never faded (it holds the LCP element). Off under reduced motion.

### FilmBackdrop

`<FilmBackdrop src srcMobile? poster={<img … />} className="absolute inset-0" control? pauseLabel? playLabel?>`
A silent looping film behind content. `className` gives the box its size. `poster` is server HTML (the film's first frame, `fetchPriority="high"` when it is the hero) and stays the LCP element: the film is requested only after load and idle, plays only on screen, and fades in once it moves. Reduced motion, Save-Data and slow connections keep the poster. A pause button appears bottom-left (required: anything moving for over 5 seconds must be stoppable); place text so it stays clear, and translate its labels. Films come only from the media library list in `.tyashin/TYASHIN.md`. At most one film above the fold and two per page. Cost: the film file (keep under 4 MB), nothing before idle.

### ImageReveal

`<ImageReveal from="center|bottom|top|left|right" zoom? duration? delay? className="aspect-[4/5]">{<img … className="h-full w-full object-cover" />}</ImageReveal>`
A large photograph opens while the picture settles back. `center` opens like a door. Below the fold only (never the LCP image). Cost: one IntersectionObserver.

### PageCurtain

`<PageCurtain color? duration?>{children}</PageCurtain>` from `app/template.tsx`, instead of RouteFade. Between routes the new page arrives behind a coloured curtain that lifts. No curtain on the first load; off under reduced motion.

## 3D — `@/components/three/*`

### Scene, useSceneVisible

```tsx
<Scene poster={<Image src=… alt="…" fill />} className="aspect-[4/5] w-full" camera={{ position: [0, 0, 5], fov: 35 }} keepPoster? rootMargin?>
  <GlassVessel … />
</Scene>
```

The only way a site mounts WebGL. `className` must give the box its size (`absolute inset-0`, `aspect-*`, `h-*`). The `poster` is server HTML, always in the layout; the canvas mounts only near the viewport (IntersectionObserver, then an idle callback), renders at DPR 1–1.75, pauses offscreen and in background tabs, and fades in over the poster once drawn. The poster stays for: reduced motion, Save-Data, no WebGL, low-end phones (≤ 4 cores and a coarse pointer), lost WebGL context, or any render error (error boundary). `keepPoster` keeps the poster under the transparent canvas once it draws: use it when the poster is the scene's ground (`GradientPoster`, a colour field), not when it is a still of the object. The default camera looks at the origin from z = 5 (fov 35, about 3.1 units visible vertically). `useSceneVisible()` (inside the Scene) is true while it is on screen. Cost: the 3D chunk (three, fiber, drei, a few hundred KB) loads only when a Scene nears the viewport, never with the page.

### GlassVessel

`<GlassVessel preset? liquidColor? fill? capStyle? labelSrc? labelColor? backdrop? lightTint? spin? tilt? progress? scrub? turns? halo? shadow? scale? position? scaleMobile? positionMobile?>`
A procedural glass product (perfume flacon, vase, jar, bottle) with refracting glass, coloured liquid, metal cap, studio lighting from Lightformers and a soft contact shadow.

- `preset`: `round-flacon` (default) | `tall-cylinder` | `apothecary` (stopper knob) | `square-flacon`.
- `liquidColor` (default amber), `fill` 0..1 (default 0.7; 0 = empty glass).
- `capStyle`: `gold` (default) | `black` | `silver` | `none`; also styles the neck collar.
- `labelSrc`: the customer's label artwork URL; `labelColor`: a plain, text-free label. Omit both for bare glass.
- `backdrop`: what the glass refracts and what tints the studio's surround; set it to the colour behind the Scene (default `var(--brand-surface)`).
- `lightTint`: warm or cool the reflections (default white).
- Motion: idle `spin` (rad/s, default 0.25), pointer `tilt` 0..1 (default 0.6). `progress` (number or MotionValue 0..1) or `scrub` (follow the enclosing ScrollScene) replaces the idle spin with `turns` full turns.
- `halo` 0..1 (default 0.35): soft back-light glow that gives the glass light to bend; lower it on bright grounds.
- `shadow` (default true): turn off when the vessel floats over a LiquidBackdrop.
- `scaleMobile` / `positionMobile`: composition for phones (< 768 px), e.g. centred above the copy.
  The object is about 2.2 units tall at scale 1. Cost: the heaviest kit component (transmission material: extra render pass per frame; fewer samples and smaller buffers on phones). One vessel per Scene; never more than two vessels on screen.

### LiquidBackdrop

`<LiquidBackdrop colors={[ground, a, b, c?]} speed? grain? intensity? pointer?>`
A full-bleed, slowly flowing gradient (domain-warped noise in 2–4 colours) drawn behind everything else in its Scene, bent gently by the pointer. Darkest colour first. `speed` default 0.25 (0.1 is glacial), `intensity` 0..1 fold depth (default 0.6), `grain` 0..1 (default 0.035), `pointer` 0..1 (default 0.35). Pair with `poster={<GradientPoster colors={sameColors} />}` and `keepPoster` is not needed (it covers the canvas). A GlassVessel in the same Scene refracts it. Cost: one full-screen fragment shader; cheap on desktop, keep heroes only.

### ParticleField

`<ParticleField count? colors? size? speed? spread? rise? opacity? blend?>`
Soft drifting motes: scent diffusing, dust in light, mist. `count` clamped 50–3000 and halved on phones (default 600). `colors` 1–4 (each particle picks one). `spread` = half-extent `[x, y, z]` of the volume (default `[4, 3, 2]`), `rise` = upward drift (default 0.15; 0 = still air). `blend`: `additive` glows on dark grounds (default), `normal` on light grounds. Cost: one draw call, GPU-animated.

### ModelViewer

`<ModelViewer src="…/model.glb" spin? tilt? fit? lightTint? shadow?>`
The customer's own `.glb`: loaded with `useGLTF`, centred on its bounding box, scaled so it fills `fit` (default 0.8) of the view, lit by the kit studio, idle spin and pointer tilt. Only the customer's own model URL; never a stock model. Poster = a still of that model. Network: the file itself (and the Draco decoder if the file is Draco-compressed). Cost: depends on the model; keep files under ~5 MB.

## UI — `@/components/ui/*`

### Grain

`<Grain opacity? fixed? size? className?>` — film-grain overlay from an inline SVG noise tile (no request, no JS, `pointer-events: none`). Inside a positioned parent, or once in the layout with `fixed`. 0.04–0.08 reads as film.

### GradientPoster

`<GradientPoster colors={[…]} className?>{children?}</GradientPoster>` — server-rendered layered radial gradients in the given colours (first = ground). The poster for a LiquidBackdrop or any scene on a coloured ground; what reduced-motion and no-WebGL visitors see. Children layer on top (e.g. a product photo).

## Recipes

- **Hero with a product in glass:** `section.relative.h-[100svh]` → `Scene.absolute.inset-0` (poster `GradientPoster`) holding `LiquidBackdrop` + `GlassVessel shadow={false}` (+ `ParticleField`), then the H1 and CTA as plain HTML above it (`relative z-10`). The H1 is never animated.
- **Turn the object as the visitor scrolls:** `ScrollScene length={3}` → `Scene.absolute.inset-0 keepPoster` → `GlassVessel scrub`, captions as `ScrollLayer`s.
- **Film hero:** `section.relative.h-[100svh]` → `FilmBackdrop.absolute.inset-0` → a scrim (a gradient in the brand's ink, enough for 4.5:1 text) → H1 and one action as plain HTML (`relative z-10`).
- **Chapters that dissolve:** `ScrollScene length={n + 1}` with one full-bleed photograph per `ScrollLayer absolute inset-0`, each with an overlapping `opacity` range, and one line of copy per chapter. The first layer starts at opacity 1; the last ends at 1 (that is what reduced motion shows).
- **A list that opens worlds:** a list of names where the focused or hovered name (and, on phones, the one nearest the middle) brings up its own photograph behind the list. Preload nothing: `loading="lazy"`, `optimizedSrc(url, 1080)`.
- **Product cards:** `Scene.aspect-[4/5] keepPoster` with a light `GradientPoster`, `GlassVessel backdrop` set to the same light colour.
