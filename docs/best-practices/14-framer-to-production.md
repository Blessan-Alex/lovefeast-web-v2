> Promoted from read-only archive: plans/v2/best-practices/framer-to-production.md (do not edit v2).

# Framer → production (Love Feast v2)

Treat Framer as a **visual and behavioral specification**, never as a code donor. Framer exports are built for a React canvas runtime — copying its HTML structure, hash classes, or pixel-locked wrappers into a production PHP site creates brittle layouts, accessibility failures, and slow mobile performance.

Use this guide when porting sections, components, and pages from Framer into clean production code. **Home hero** has a dedicated playbook: [../plans/framer-to-code/hero/README.md](../plans/framer-to-code/hero/README.md) (one application of §8 below).

---

## 0. Read-only export snapshot

**Do not clean up, refactor, or reorganize the Framer export folder.** Treat it as a **read-only reference snapshot**: cherry-pick raw assets and measurements **out** of it, and build clean files in the PHP/CSS/R2 stack.

**For `html-with-runtime` exports** (large inline HTML, `scripts/vendor/`, Wayfare `trips`/`journal` leftovers): follow the nine bundle-specific rules in [15-framer-html-with-runtime-traps.md](15-framer-html-with-runtime-traps.md).

**Snapshot location:** a single **repo-root** Framer code export (e.g. [`framer-renewed-party-523768-swift-bundle-pwjf/`](../framer-renewed-party-523768-swift-bundle-pwjf/)) — never under `public/` or Plesk `httpdocs/`. When design refreshes, replace that folder with a new export; do not maintain a “cleaned” copy inside the bundle. [`design/reference/framer-wayfare-2026-12/`](../design/reference/framer-wayfare-2026-12/) holds **derived** extracts (purified CSS, token JSON) in the real codebase — not a substitute for the serveable export.

### Why cleaning the export folder is a trap

- **Wiped on the next export** — any hour spent organizing or fixing files inside the tree disappears when Framer ships a new bundle.
- **Breaks visual truth** — inline CSS, hashed classes, and JS runtime chunks are coupled. Deleting or editing files can break `serve.js`, responsive variants, or appear animations, destroying the baseline you compare against.
- **Wrong architecture** — stripping minified React output into semantic PHP takes more effort than writing target markup from a spec, and still leaves fixed-canvas quirks.

### Hard rules

- **Do not** rename, delete, minify-fix, SVGO-in-place, or “organize” files **inside** the export tree.
- **Do not** copy export HTML, Framer CSS, `.framer-*` classes, or `.mjs` chunks into `public/`, `templates/`, or `lib/`.
- **Do** serve the bundle locally only for Playwright truth and screenshots ([../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md)).
- **Do** copy **out** and clean on ingest: SVGO’d SVGs → `public/assets/images/…`, tokens → [`design/design-settings.json`](../design/design-settings.json), geometry → [`../plans/framer-to-code/hero/artifacts/hero-truth.json`](../plans/framer-to-code/hero/artifacts/hero-truth.json).

### Cherry-pick vs leave behind

| Take (extract; clean on the way in) | Leave behind (never copy into the codebase) |
| --- | --- |
| **Raw SVGs and brand vectors** — SVGO, semantic filenames, prefixed `<defs>` ids → `public/assets/images/…` | **HTML `<div>` trees** → semantic `<section>`, `<h1>`, `<button>`, `<details>`, `<dialog>` in PHP partials |
| **Typography tokens** — map families/weights to **Adobe Fonts** kits in `design-settings.json` (§4) — **not** Framer `assets/fonts/*.woff2` into production | **Framer CSS and `.framer-*` hash classes** → scoped semantic CSS on your tokens |
| **Design tokens** — hex, type scale, radii, shadows, spacing → `design-settings.json` / CSS custom properties | **`.mjs` / React runtime** and `serve.js` |
| **Motion parameters** — `#__framer__appearAnimationsContent` springs, delays → audit, spec, CSS `linear()` | **`.hidden-*` duplicate DOM** → one DOM + responsive CSS |
| **Visual baselines** — cropped screenshots and computed geometry JSON (Playwright) | **Framer CDN media URLs** → [R2 bytes policy](../plans/14-original-bytes-policy.md) + [13-media-r2/09](../plans/13-media-r2/09-original-bytes-policy.md) |

### Site workflow (four steps)

1. **Quarantine** — Keep the export at repo root, read-only. Shield agents via repo [`.cursorignore`](../.cursorignore): `framer-*/scripts/**`, `framer-*/**/*.mjs`, `framer-*/assets/fonts/**`, `framer-*/export.log`, `framer-*/subpages/trips*.html`, `framer-*/subpages/journal*.html` (full rationale: [15-framer-html-with-runtime-traps.md Rule 1](15-framer-html-with-runtime-traps.md#rule-1--quarantine-the-bundle-and-shield-coding-agents)). Open the bundle only for Playwright extraction — not during general PHP/CSS work.
2. **Extract global primitives once** — Before individual pages: §1 tokens, Adobe kits (§4), shared SVGs in `public/assets/`, `components.css`, z-index ladder.
3. **Convert in dependency order** — One slice at a time:
   - **Global shell:** sticky header/nav, mobile drawer, footer ([../plans/framer-to-code/hero/02-nav-deep-audit.md](../plans/framer-to-code/hero/02-nav-deep-audit.md) → step 7).
   - **Bespoke anchors:** home hero ([../plans/framer-to-code/hero/README.md](../plans/framer-to-code/hero/README.md)).
   - **Dynamic CMS:** events, activities, resources (MySQL + R2, not Framer placeholders).
   - **Secondary pages:** about, contact, detail views reusing primitives from above.
4. **Replace cleanly on re-export** — Drop the new export at repo root (replacing the old bundle). Re-run hero step 0 / [../plans/framer-to-code/hero/06-reexport-delta.md](../plans/framer-to-code/hero/06-reexport-delta.md); patch only affected partials. After a verified milestone, archive or delete the heavy bundle outside git if you choose.

---

## 1. Extract shared design tokens before porting individual sections

If you port five sections independently, you will end up with five slightly different button styles, four shadow formulas, and duplicate font rules. Extract global primitives once, then build sections.

**Love Feast sources of truth:**

- [`design/design-settings.json`](../design/design-settings.json) → [`lib/design.php`](../lib/design.php) → inline `#design-tokens` + [`public/assets/css/tokens.css`](../public/assets/css/tokens.css) + `components.css`

**Extract once:**

| Category | What to centralize |
|----------|-------------------|
| **Color tokens** | Brand palette, surfaces, borders, ink/text hierarchy, focus ring colors |
| **Typography scale** | Font families from tokens (Adobe kit names — see §4), weights actually used, fluid sizes in `typography.scale`, unitless `line-height`, `letter-spacing` |
| **Spacing and containers** | Section vertical padding, grid gaps, `--container-narrow` / `--container-default` / `--container-wide` |
| **Elevation and radii** | `--radius-*`, shadows, glass/backdrop blur |
| **Breakpoints** | `tokens.css` Framer Wayfare vars: `--bp-mobile-max`, `--bp-tablet-min`, `--bp-desktop-min`, `--bp-desktop-xl-min` |

**Global z-index ladder** — Framer assigns arbitrary `z-index: 1` or `10` per frame. Define one strict scale so ported sections never fight the sticky header or mobile drawer:

| Layer | Typical value |
|-------|----------------|
| Base content | `0` |
| Decorative shapes | `1` |
| Local overlays | `10` |
| Sticky header | `100` |
| Dropdowns | `200` |
| Modals / drawers | `300` |
| Toasts | `400` |

When porting, reconcile with [`templates/header.php`](../templates/header.php) stacking so hero panels and nav never trap each other.

---

## 2. Translate fixed artboards to fluid production layouts

Framer designs on discrete canvas widths (`1440`, `1200`, `810`, `390`). Production browsers run at every width in between and beyond.

| Framer export pattern | Why it breaks in production | Production replacement |
| --- | --- | --- |
| Fixed widths (`width: 1440px`) and fixed heights (`height: 760px`) | Clips text when copy wraps or fonts load wider; empty space on 1920px screens | `width: 100%; max-width: …` and `min-height` with real padding |
| `width: 100vw` | Horizontal scrollbar on Windows (`100vw` includes scrollbar gutter) | `width: 100%` |
| `height: 100vh` | CTAs hidden under mobile Safari/Chrome chrome | `min-height: 100svh` for stable above-the-fold sections |
| `overflow: hidden` on section wrappers | Breaks `position: sticky`; clips `:focus-visible` rings | `overflow-x: clip` when only cropping decor or preventing horizontal scroll |
| Framer flex hacks (`flex: 1 0 0px; width: 1px;`) and `display: contents` | Bloated DOM; unpredictable collapse when CMS copy changes | CSS Grid + `flex: 1; min-width: 0;` |
| `position: absolute` pinned to artboard edge | Detaches at 1366px or 1920px | Anchor to **nearest logical component** (`position: relative`), not the full-page wrapper |

**Stress viewports** (in addition to Framer’s four canonical widths) — same set as [../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md):

1. **1920×1080** — ultrawide: max-width alignment, decorative edges, stretched grids
2. **1440×700** — short laptop: above-the-fold CTAs
3. **1024×768** — tablet boundary: nav wrap, 3-column cramping
4. **360×740** — small Android: `document.documentElement.scrollWidth <= window.innerWidth`

---

## 3. Replace Framer “div soup” with real semantics and missing states

Framer renders nested `<div>` elements with click handlers. Do not carry that over.

### Semantic HTML mapping

- **Headings:** One `<h1>` per page; logical `<h2>` / `<h3>` without skipping levels. `text-wrap: balance` on display headings where supported.
- **Actions vs navigation:** `<a href="...">` for navigation; `<button type="button">` for in-page actions (menu, lightbox, carousel).
- **Native primitives:** `<details>` / `<summary>` for FAQs; `<dialog>` for modals/drawers (or focus trap + `aria-modal="true"`); icon-only controls need `aria-label`.
- **Output safety:** Escape dynamic text with `e()` in PHP templates per stack guardrails.

### States Framer prototypes often omit

- **Keyboard:** Visible `:focus-visible` (never `outline: none` without replacement); ensure parents do not clip rings with `overflow: hidden`.
- **Touch targets:** Minimum **44×44px** for links, carousel controls, pill buttons on mobile.
- **Hover vs touch:** Wrap hover-only effects in `@media (hover: hover) and (pointer: fine)`.
- **Empty / loading / error:** Card grids with 0 DB rows, broken images, submitting forms — design explicit UI.

---

## 4. Assets, SVGs, fonts, and media hygiene

### SVGs and decorative graphics

- **Clean before commit:** Framer SVGs often have duplicate `<defs>` ids (`clip0`, `a`). Two inline SVGs with the same id break rendering. Run SVGO; prefix ids per file.
- **Inline `<svg>` vs `<img>`:**
  - Inline when styling with CSS (`currentColor`) or animating paths.
  - `<img>` for complex illustrations and wordmarks (cache-friendly, lean HTML).
- **A11y:** Decorative SVGs — `aria-hidden="true"` (inline) or `alt=""` (`<img>`).

### Photos and videos

Production media is **not** served from Framer `assets/` URLs. Follow [../plans/14-original-bytes-policy.md](../plans/14-original-bytes-policy.md) and [../plans/13-media-r2/09-original-bytes-policy.md](../plans/13-media-r2/09-original-bytes-policy.md): offline prep, R2 original bytes, `r2PublicUrl()`.

- **CLS:** Explicit `width` / `height` or `aspect-ratio` on every `<img>` and `<video>`.
- **Loading:** Hero LCP — `loading="eager"` + `fetchpriority="high"` where appropriate; below fold — `loading="lazy"` + `decoding="async"`.
- **Video:** `preload="none"`, `muted`, `playsinline`, `loop`, uploaded poster, `IntersectionObserver` playback; respect `prefers-reduced-motion` and `saveData`.

### Web fonts — Adobe Fonts (Typekit), not Framer bundle files

Love Feast **does not** self-host WOFF2 for brand fonts in v2 Framer porting work. Use **Adobe Fonts** kits already wired in the app. **Full licensing, go-live checklist, and fallback policy:** [13-adobe-fonts-typography.md](13-adobe-fonts-typography.md).

| Source | Role |
|--------|------|
| `design-settings.json` → `typography.externalStylesheet` / `displayDharmaStylesheet` | `https://use.typekit.net/...` kit URLs |
| [`lib/design.php`](../lib/design.php) | Validates host `use.typekit.net`; exposes href helpers |
| [`templates/header.php`](../templates/header.php) | `preconnect` to `use.typekit.net` and `p.typekit.net`; `<link rel="stylesheet">` for each allowed kit |

**Do:** Map Framer names → token keys (`fontDisplay`, `fontSans`, `fontDharma`); prune Adobe kit weights to match CSS; set **Font Display = swap** in Adobe Web Projects (see adobe-fonts doc).

**Do not:** Copy Framer `assets/fonts/*.woff2` or embedded `@font-face` into `public/`; hot-link Framer CDN font URLs.

> Note: [`plans/00-architecture.md`](../plans/00-architecture.md) still describes self-hosted `.woff2` as an IMP direction. **v2 Framer porting follows Adobe kits** until a deliberate font migration wave.

---

## 5. Motion, springs, and Core Web Vitals

Framer uses JS-driven springs (`stiffness`, `damping`, `mass`). Naive JS replication hurts LCP and can leave blank heroes if script is slow.

- **Never trap first paint behind JS:** No base `opacity: 0` on above-the-fold hero waiting for a bundle. Use CSS `@keyframes`, or a tiny inline head script + `.js` class with a no-JS fallback. See [../plans/framer-to-code/hero/policy.md](../plans/framer-to-code/hero/policy.md) and hero audit §4.
- **CSS `linear()`:** Bake spring curves into custom properties with `cubic-bezier(...)` fallback above for older browsers.
- **Compositor-friendly properties only:** Animate `transform`, `opacity`, `clip-path` — not `top`, `left`, `height`, `box-shadow`.
- **Scroll reveals:** One shared `IntersectionObserver`, unobserve after reveal, threshold ~0.1–0.15; modest offsets (16–32px).
- **`prefers-reduced-motion: reduce`:** Snap to final state; disable marquees/parallax.
- **Stacking contexts:** `transform` / `opacity` / `filter` on wrappers can trap dropdowns — check z-index ladder (§1).

---

## 6. Stress-test dynamic content (prototype vs live database)

Framer uses hand-tuned copy. PHP/MySQL and volunteer admins do not.

Before shipping a ported section, test:

1. **Short vs long copy** — 2-word and 14-word headings; `overflow-wrap: anywhere` on titles and URLs.
2. **Uneven card heights** — Grid `align-items: stretch`; `margin-top: auto` on card footers.
3. **Odd counts** — 3-column grid with 0, 1, 2, 4, or 7 items; empty-state message when 0.
4. **Missing optional media** — No broken image icons when cover/poster/subtitle omitted.
5. **Admin hints** — Recommended character counts in admin copy (same pattern as [../plans/13-media-r2/04-admin-upload-and-warnings.md](../plans/13-media-r2/04-admin-upload-and-warnings.md) slot warnings).

---

## 7. Codebase and CSS hygiene

- **Section prefixes:** e.g. `.home-events__*`, `.activity-grid__*` — no style leakage across pages.
- **No `.hidden-{hash}` carryover:** Use responsive layout, not duplicate DOM for mobile/desktop.
- **Read-only export (§0):** Never edit, clean, or refactor files inside the repo-root Framer bundle. Production code lives only under `public/`, `templates/`, `lib/`, `design/`.
- **Reference artifacts off production:** `hero-truth.json`, Playwright screenshots → [`../plans/framer-to-code/hero/artifacts/`](../plans/framer-to-code/hero/artifacts/) — never under `public/` / `httpdocs/`.
- **Rule of three:** Unique layout first; promote to shared partial + `components.css` after the third repeat (card shell, pill badge, CTA, section header).

---

## 8. Repeatable per-section porting loop

Run **after** §0 steps 2–3 (global primitives extracted; follow site dependency order for which section you are on). Use for every Framer slice (manual or agent-driven):

| Step | Action |
|------|--------|
| **1. Extract computed truth** | Playwright against served Framer export at canonical + stress widths — assert correct page (`<title>` / `data-framer-name`) before measure ([traps Rule 1](15-framer-html-with-runtime-traps.md#rule-1--quarantine-the-bundle-and-shield-coding-agents)); filter **visible** duplicate breakpoint nodes ([traps Rule 3](15-framer-html-with-runtime-traps.md#rule-3--collapse-duplicate-breakpoint-dom-into-one-semantic-tree)). Computed styles, rects, appear JSON, cropped screenshots. **Never** transcribe minified HTML by hand. Hero: [../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md). |
| **2. Map to tokens and partials** | Reuse colors, type, buttons, containers from §1 before new rules. |
| **3. Write a tight spec** | Semantic DOM, coordinate anchors for absolutes, `linear()` motion, CMS edge cases (0 items, long text, missing image). |
| **4. Build cleanly** | PHP partial + scoped CSS + minimal vanilla JS; media via R2 with dimensions. |
| **5. Definition of Done** | See checklist below. |

### Definition of Done gate

- [ ] Visual check at **1920**, **1440**, **1440×700**, **1200**, **1024**, **810**, **390**, **360**
- [ ] Zero horizontal overflow at **360px**
- [ ] Keyboard Tab / Shift+Tab / Escape; visible focus rings
- [ ] **No-JS:** core content and CTAs usable
- [ ] **`prefers-reduced-motion: reduce`:** static final layout
- [ ] Dynamic stress: 0 items, 1 item, long title, missing optional image
- [ ] `php -l` on touched PHP; browser console clean (no errors / 404s)

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-08 | Initial v2 guide; Adobe Fonts (Typekit) per `design-settings.json`; R2 media cross-links |
| 2026-12-08 | §0 read-only export snapshot; cherry-pick table; four-step quarantine workflow; repo-root bundle |
| 2026-12-08 | §4 → [13-adobe-fonts-typography.md](13-adobe-fonts-typography.md) for full Typekit checklist |
| 2026-12-08 | §0 + §8 cross-link [15-framer-html-with-runtime-traps.md](15-framer-html-with-runtime-traps.md); expanded `.cursorignore` list |