# The Hemp Alchemist — website v2

A fresh, fully static rebuild of **thehempalchemist.com** — handmade hemp-woven gemstone
jewelry from Wilmington, North Carolina.

- **Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · static export (`out/`)
- **No server needed:** `npm run build` writes plain HTML, CSS, JS and images to `out/`.
  Host it anywhere (Cloudflare Pages, Netlify, GitHub Pages, S3, any static host).
- **Live on GitHub Pages:** <https://aigobuild.github.io/the-hemp-alchemist/> (repo: `aigobuild/the-hemp-alchemist`)
- **Production domain untouched:** `thehempalchemist.com` still serves the old site until you point DNS at the new host.

---

## Quick start

```bash
cd the-hemp-alchemist
npm install          # only needed after a fresh clone
npm run dev          # http://localhost:3000  (hot reload)
npm run build        # static production build -> ./out
npm run preview      # serve ./out at http://localhost:4173
```

Other scripts:

| script | what it does |
| --- | --- |
| `npm run brand` | re-trace the emblem from the booth-card photo and rebuild icons / OG image |
| `npm run images:ai` | re-export responsive images from `assets/ai/*.jpg` (Seedream results) |
| `npm run images:classical` | classical (non-AI) enhancement pass → `assets/classical-images/` |
| `npm run lint` | ESLint |

---

## Editing copy, prices and links

Everything editable lives in **`src/content/`** — the page layouts read from these files:

| file | contents |
| --- | --- |
| `site.ts` | brand info, email, Instagram, nav, hero, holiday feature, shop, craft story, contact, page copy |
| `stones.ts` | the 12 stones: names, meanings, bead-swatch colours |
| `categories.ts` | the 6 shop categories: name, tagline, blurb, status (`available` / `soon`), image, notify subject |
| `products.ts` | featured Rose Quartz bracelet ($30, Square checkout URL) + merch items |

Business links currently wired in:

- **Checkout (Rose Quartz bracelet, $30 + shipping):** `https://square.link/u/y1qjnee4`
- **Email:** `melissa@thehempalchemist.com` (Cloudflare-obfuscated on the old site; decoded and restored as normal `mailto:` links, with pre-filled subjects for *Get Notified* and *Merch Order*)
- **Instagram:** `https://www.instagram.com/the_hemp_alchemist/`

## Pages

| route | what it is |
| --- | --- |
| `/` | Hero · values ticker · Limited Holiday Edition · Shop bento grid · Featured Rose Quartz product · The Stones · The Craft · Contact (business-card lockup) |
| `/bracelets` | The Collection header · product feature + gallery · Holiday feature · The Stones · Contact |
| `/necklaces`, `/anklets` | Coming soon + *Get Notified* mailto + The Stones |
| `/soap`, `/spell-jars` | Coming soon + illustrated tiles + *Get Notified* mailto |
| `/merch` | 4 merch tiles (email-to-order per item) + *Order Merch* band |
| `404` | "This strand came undone." |

SEO extras: per-page metadata, Open Graph/Twitter image, `sitemap.xml`, `robots.txt`,
JSON-LD (`Organization` + `Product`), semantic landmarks, skip link, reduced-motion support.

---

## Project layout

```
assets/
  originals/images/      untouched images scraped from thehempalchemist.com
  originals/source/      booth-card photo (source for the ink emblem)
  ai/                    AI-enhanced masters (Seedream 5.0 Pro, 2048x2048 .jpg)
  classical-images/      optional classical enhancement output (not served)
  fonts/                 Marcellus + Karla TTFs (also bundled by next/font/local)
  enhanced-preview/      classical before/after sheets
  ai-preview/            original vs AI before/after sheets
public/
  images/                responsive derivatives: {name}-{480..2048}.{avif,webp,jpg}
  brand/                 traced emblem SVGs/PNGs, icons, og-image.jpg
scripts/
  trace_logo.py          traces the ink emblem from the photographed booth card -> SVG path
  make_brand_assets.py   favicon, apple-touch-icon, icon-512, og-image (uses emblem + Marcellus)
  enhance_images.py      classical enhancement pipeline (fallback / non-AI)
  process_ai_images.py   exports assets/ai/*.jpg -> public/images + src/generated/images.json
  scripts_preview_helpers.py
src/
  app/                   routes (home, bracelets, necklaces, anklets, soap, spell-jars, merch, 404, sitemap, robots)
  components/            Header, Footer, Hero, Ticker, HolidayFeature, ShopGrid, FeaturedProduct, StoneGrid,
                         CraftSection, ContactBlock, ComingSoon, PageHeader, Picture, Emblem, Seal, Beads,
                         Illustrations, Icons, ScrollReveal
  content/               ALL editable copy + links  ← edit here
  generated/             images.json (manifest) + emblem.ts (SVG path) — generated, don't hand-edit
```

---

## Images — how they were made

### 1. Scrape (originals kept untouched)

All 17 images, the cream script logo, favicon, apple-touch-icon, and every line of copy and
link were scraped from `thehempalchemist.com` into `assets/originals/images/`.
Originals are never modified.

### 2. Classical enhancement pass (non-AI, kept as fallback)

`scripts/enhance_images.py` — bright-patch white balance in linear light, luminance levels +
S-curve, vibrance, large-radius local contrast, 2x working upscale + thresholded unsharp,
per-width re-sharpen, AVIF/WebP/JPEG export. Outputs go to `assets/classical-images/`
(preview sheets in `assets/enhanced-preview/`). Merch studio shots use a gentler path with
`paper_kick` for clean cream-white backdrops. Its output directory is `assets/classical-images/`
(created when the script runs) and it never overwrites the live `public/images/` set.

### 3. AI enhancement — Seedream 5.0 Pro via OpenRouter

The 13 product/lifestyle photos were re-rendered with **`bytedance-seed/seedream-5.0-pro`**
(ByteDance's image model, not Seedance — that's the video model), driven through the logged-in
OpenRouter web app (the API key's per-key spend limit was exhausted). Each run: original
attached as the reference image + an "enhance only, keep the exact product/composition" prompt.
Results: 2048x2048 JPG, ~$0.09 per image, ~95–100 s each → saved in `assets/ai/`.

- `product-rose-quartz`, `hero-band`, `cat-bracelets`, `cat-necklaces`, `cat-anklets`,
  `bracelets-hand-black`, `bracelets-hand-white`, `holiday-edition`, `stones-tray`,
  `merch-tee-white`, `merch-tee-sand`, `merch-oversized-white`, `merch-tank-white`
- Before/after sheets: `assets/ai-preview/<name>-original-vs-ai.jpg`

### Screenshots

Final desktop + mobile captures of the built site live in `docs/screenshots/`.

### 4. Final responsive export (served files)

`scripts/process_ai_images.py` turns `assets/ai/*.jpg` into `/public/images/{name}-{w}`
for widths **480 / 800 / 1200 / 1600 / 2048** in **AVIF + WebP + JPEG**, and writes
`src/generated/images.json`. `<Picture>` builds `<picture>` with `<source>` sets, `sizes`
and a JPEG fallback — pre-baked responsive images, no runtime optimizer needed for static export.

### 5. The logo

The ink emblem (hemp leaf + rising sun rays · hanging flask inside an inverted triangle) only
existed printed on her booth cards and hang tags. `scripts/trace_logo.py` crops, normalises,
thresholds and vectorises the photographed card into SVG polygons:

- `src/generated/emblem.ts` → inline `<Emblem />` (header, contact card, footer, 404, seal)
- `public/brand/emblem-ink.svg`, `emblem-cream.svg`, plus transparent PNG exports
- `scripts/make_brand_assets.py` → `icon-64.png` (favicon), `icon-512.png`,
  `apple-touch-icon.png`, `og-image.jpg` (1200×630) — cream emblem + Marcellus wordmark
  on bark with a 10-bead strand

The old cream script wordmark (`logo-light.png`) is preserved in `assets/originals/images/`.

---

## Deployment

**GitHub Pages (preview, live now):** every push to `main` runs `.github/workflows/deploy.yml`,
which builds the site with `NEXT_PUBLIC_BASE_PATH=/the-hemp-alchemist` and
`NEXT_PUBLIC_SITE_URL=https://aigobuild.github.io`, uploads `out/` and deploys it to
<https://aigobuild.github.io/the-hemp-alchemist/>. The build is basePath-aware: `src/lib/urls.ts`
prefixes every image, icon and metadata URL, and `next.config.ts` reads `NEXT_PUBLIC_BASE_PATH`.

**Moving to thehempalchemist.com later:** point DNS at any static host (or GitHub Pages custom
domain) and build with no `NEXT_PUBLIC_*` env vars — links, images, sitemap and OG tags then use
`https://www.thehempalchemist.com` at the root.
