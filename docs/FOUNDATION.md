# Foundation (already in this workspace; do not rewrite these files)

| Import | What it is |
| --- | --- |
| `@/config/site` | `siteConfig` (name, tagline, description, domain, locale, contact, address, hours, nav, legalNav, socials, commerce), `TEL_URL`, `WHATSAPP_URL`, `MAILTO_URL`, `FULL_ADDRESS`, `PRIMARY_CTA`, `TYASHIN_API_ORIGIN`, `TYASHIN_PROJECT_ID`. Facts only. You MAY edit `nav`, `tagline`, `description` and `PRIMARY_CTA`; never contact facts. |
| `@/lib/seo` | `pageMetadata({ title, description, path, image?, type?, keywords? })` for EVERY page's `metadata` / `generateMetadata`; `SITE_URL`, `siteUrl(path)`. |
| `@/lib/schema` | JSON-LD builders: `organizationLd(kind)`, `websiteLd()`, `breadcrumbLd(items)`, `faqLd(items)`, `productLd(p)`. Render with `<JsonLd nodes={[...]} />` from `@/components/kit/JsonLd`. |
| `@/lib/commerce` | Store reads (server): `getCollection({category?,limit?})`, `getProducts`, `getProduct(slug)` → `{status:'found',product}` / `{status:'missing'}`, `getRelatedProducts(slug, n)`, `getCategories()`, `getReviews(productId)`, `getStoreInfo()`, `isPurchasable(store)`, `formatPrice(minor, currency, locale)`, `primaryImage(p)`, `sortedImages(p)`, `productDetails(p)`, `storeClientConfig()`. |
| `@/lib/img` | `optimizedSrc(url, width)`, `srcSetFor(url)`: serve every photo through these. |
| `@/lib/brand-kit` | `getBrandKit()` (runtime logo/colours). |
| `@/lib/action` | `getSiteAction()`: the site's one primary action resolved at runtime. |
| `@/lib/site-routes` | The sitemap list. The runner rewrites it from your finished route tree: do not edit. |
| `@/components/kit/BrandMark` | Async server component: the brand-kit logo, monogram fallback. REQUIRED in the header. |
| `@/components/kit/BrandKitStyle` | Async server component for `<head>`: brand-kit colours over your `--brand-*` tokens. REQUIRED in `src/app/layout.tsx`. |
| `@/components/kit/LeadForm` | Enquiry / launch-list form posting to Tyashin's CRM. |
| `@/components/store/AddToCart`, `CartLink`, `CartView`, `LaunchList` | Cart and pre-launch behaviour (restyle with className/wrappers, keep the logic). |
| `src/fonts/*.woff2` | Self-hosted fonts: `cormorant-garamond, dm-sans, dm-serif-display, figtree, fraunces, jetbrains-mono, lora, manrope, outfit, playfair-display, sora, source-sans-3, space-grotesk, syne`. Load with `next/font/local` in `src/app/fonts.ts` (`src: '../fonts/<name>.woff2'`). No Google Fonts link, no font CDN. |
| `@/components/motion/*`, `@/components/three/*`, `@/components/ui/*` | The motion and 3D primitives: read docs/DIRECTOR-KIT.md. |

## Tokens contract (globals.css)
Tailwind v4 (`@import "tailwindcss";` + `@theme`). Define colour tokens as plain hex or `color-mix()` in `:root` with these names (the brand kit and the contrast gate read them): `--brand-bg`, `--brand-surface`, `--brand-text`, `--brand-text-muted`, `--brand-border`, `--brand-primary`, `--brand-primary-contrast`, `--brand-accent`, `--brand-accent-contrast`, `--brand-ink` (the darkest band), `--brand-paper` (text on ink). Never `oklch(...)` inside a variable that Tailwind wraps again. Body text on its ground must reach 4.5:1 in every colour scheme you ship.
