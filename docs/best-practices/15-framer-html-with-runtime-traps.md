> Promoted from read-only archive: plans/v2/best-practices/framer-html-with-runtime-traps.md (do not edit v2).

# Framer html-with-runtime — nine conversion rules

Companion to [14-framer-to-production.md](14-framer-to-production.md) §0. Use this when the repo-root export is **`html-with-runtime`**: monolithic HTML (~330–414 KB per page), **`scripts/vendor/`** React hydration (~350+ `.mjs` files), **`.hidden-{hash}`** duplicate breakpoint DOM, and flat **`subpages/*.html`** including leftover **Wayfare** travel routes.

**Current bundle:** [`framer-renewed-party-523768-swift-bundle-pwjf/`](../framer-renewed-party-523768-swift-bundle-pwjf/) (`captureMode`: `html-with-runtime`; see [`export-report.json`](../framer-renewed-party-523768-swift-bundle-pwjf/export-report.json)).

**Stack target:** PHP templates, scoped CSS, vanilla JS, [Adobe Fonts](13-adobe-fonts-typography.md), [Cloudflare R2](../plans/14-original-bytes-policy.md) ([detail](../plans/13-media-r2/09-original-bytes-policy.md)) for CMS media — not Framer HTML/CSS/JS in `public/`.

```mermaid
flowchart TB
  subgraph wave1 [Wave1_Foundation]
    tokens[UUID_to_design-settings]
    adobe[Adobe_kits_no_WOFF2]
    svgs[Brand_SVG_extract]
  end
  subgraph wave2 [Wave2_Shell]
    header[header.php_one_DOM]
    footer[footer.php]
  end
  subgraph wave3 [Wave3_Home]
    hero[hero_Playwright_truth]
  end
  subgraph wave4 [Wave4_Pages]
    actList[activities_index]
    actDetail[activities_detail]
    static[about_contact_legal]
  end
  wave1 --> wave2 --> wave3 --> wave4
```

---

## Rule 1 — Quarantine the bundle and shield coding agents

Keep the export **outside `public/`** as a **read-only visual spec**. General coding agents must not index or ingest bulk export noise.

### `.cursorignore` patterns (repo root)

Documented in [`.cursorignore`](../.cursorignore); do not delete export files on disk — ignore only affects IDE/agent indexing:

- `framer-*/scripts/**`
- `framer-*/**/*.mjs`
- `framer-*/assets/fonts/**`
- `framer-*/export.log`
- `framer-*/subpages/trips*.html`
- `framer-*/subpages/journal*.html`

`serve.js` can still serve ignored paths if you open them manually.

### Never feed raw HTML into an LLM prompt

Each page is hundreds of KB of inline CSS, hydration scripts, and `.framer-{hash}` rules. That drowns context and causes hallucinated selectors or React patterns. **Extract measurements programmatically** with Playwright against `node serve.js` ([../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md)).

### `serve.js` SPA fallback trap

`serve.js` runs in **SPA mode** by default (unknown routes may return `index.html`). [`export-report.json`](../framer-renewed-party-523768-swift-bundle-pwjf/export-report.json) already recorded a failed fetch (`/activities/null` → 404).

**Before any measurement**, assert the correct page loaded:

- Check `document.title` and/or a page-specific `data-framer-name` (home: `"Hero"`; activities list: `"Page Header"`).
- If the assertion fails, **stop** — do not write truth JSON (you may be auditing the homepage twice).

---

## Rule 2 — Prune the Wayfare template before porting (route map)

The export has **32** flat `subpages/*.html` files. Many are **travel CMS clones** or template leftovers. **Do not port page-by-page.**

| Export files | Conversion action | Production PHP target |
| --- | --- | --- |
| `index.html` | Port bespoke sections (hero, homepage bands) | [`public/index.php`](../public/index.php) + section partials |
| `about.html`, `contact.html`, `privacy.html`, `terms.html` | Layout + semantic prose/forms | Static PHP pages sharing header/footer shell |
| `activities.html` | **One list layout** driven by MySQL + R2 | [`public/activities/index.php`](../public/activities/index.php) (see [../plans/10-activities-internal-rename.md](../plans/10-activities-internal-rename.md)) |
| `activities_*.html` (7 files) | Inspect **1–2** for all block variants; ignore dummy slugs (`italy`, `patagonia`, etc.) | **One dynamic template:** `public/activities/detail.php` |
| `trips*.html`, `journal*.html` | **Ignore completely** unless deliberately repurposing a card/article pattern for Events/Resources | Reuse patterns only in docs/spec — **never port routes** |

---

## Rule 3 — Collapse duplicate breakpoint DOM into one semantic tree

Framer responsive behavior at **1440**, **1200**, **810**, and **&lt;810** uses **multiple component copies** toggled with `.hidden-{hash} { display: none !important }` and `display: contents` wrappers.

### Production: one DOM tree

Never duplicate navbars, cards, or hero blocks for desktop vs mobile. Use one semantic tree (`<header>`, `<nav>`, `<main>`, `<section>`, `<h1>`–`<h3>`, `<button>`, `<a>`, `<details>`, `<dialog>`) and **CSS Grid / Flexbox / `@media`** for layout shifts.

### Playwright: filter visible nodes

Hidden breakpoint clones share the same `data-framer-name` (e.g. `"Nav Pill"`, `"Header"`). Before reading styles or rects:

```js
function findVisibleByFramerName(name) {
  return [...document.querySelectorAll(`[data-framer-name="${name}"]`)].find((el) => {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0;
  });
}
```

### Eight viewports

Use four Framer canonical widths plus four stress widths ([../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md)): **1920×1080**, **1440×700**, **1024×768**, **360×740** (`document.documentElement.scrollWidth <= window.innerWidth`).

---

## Rule 4 — Map `--token-{uuid}` and audit dark mode deliberately

The export sets `--token-{uuid}` on `body` with `@media (prefers-color-scheme: dark)` overrides.

1. **Translate once** — Extract active token UUIDs from the bundle; map to semantic keys in [`design/design-settings.json`](../design/design-settings.json) / `tokens.css` (e.g. `--bg-surface`, `--text-primary`). **Ban UUID variable names** from production CSS.
2. **Dark mode decision** — In Playwright, run passes with `colorScheme: 'light'` and `'dark'`. Confirm whether dark palette is intentional Love Feast branding or Wayfare template residue. If the product is **light-only**, omit dark overrides so OS dark mode does not inherit broken contrast.
3. **Z-index ladder** — Do not copy Framer’s local stacking. Use one site scale (e.g. base `0`, decor `1`, overlays `10`, sticky header `100`, dropdowns `200`, modals `300`).

---

## Rule 5 — Typography parity: export WOFF2 vs Adobe Fonts

The export bundles Framer-hosted `.woff2` under `assets/fonts/` (Geist, Inter, Neue Haas, Dharma). **Never copy** those files into production.

### Purge template fonts from ported styles

Strip **Geist**, **Geist Variable**, and **Inter** from converted CSS — Wayfare/Framer defaults, not Love Feast brand.

### Map to Adobe kit family strings

| Framer export names | `design-settings.json` / CSS |
| --- | --- |
| Neue Haas Grotesk Display Pro (55/65/75) | `neue-haas-grotesk-display` — weights **400, 500, 700** as used in CSS |
| Neue Haas Grotesk Text Pro (55/75) | `neue-haas-grotesk-text` — **400, 700** |
| Dharma Gothic E Bold | `dharma-gothic-e` — **700** |

Full licensing and kit hygiene: [13-adobe-fonts-typography.md](13-adobe-fonts-typography.md).

### No metric fallback in Wave 1

Do **not** require metric-adjusted Dharma `@font-face` fallbacks during foundation waves. CLS mitigation = Adobe **Font Display `swap`** + pruned Web Projects ([13-adobe-fonts-typography.md §4](13-adobe-fonts-typography.md#4-fallback-strategy--now-vs-future)). Metric fallbacks are a **future typography wave** only.

### Tolerance

Local Framer parity uses bundled WOFF2; production uses Typekit. Compare **layout geometry** and alignment within **3–4px** per viewport — not 0% pixel-identical screenshots.

---

## Rule 6 — Asset triage: hidden CSS SVGs and brand vs R2 media

Framer stores vectors in `<img src="assets/images/{hash}.svg">` **and** in CSS `background-image: url("data:image/svg+xml,...")`.

### Extract both in Playwright

Scan `img[src]` **and** computed `backgroundImage` values starting with `data:image/svg+xml` so icons, arrows, and dividers are not missed.

### Split asset classes

| Type | Action |
| --- | --- |
| **Static brand/UI** (logos, icons, wordmark/field SVGs) | Copy out of export → SVGO → semantic names → prefixed `<defs>` ids → [`public/assets/images/`](../public/assets/images/) |
| **CMS photos/video** (activities, events, hero video) | **Leave** Wayfare stock hashes in the bundle; wire PHP to **R2** via `r2PublicUrl()` with `width`, `height`, `loading`, `decoding` per [../plans/14-original-bytes-policy.md](../plans/14-original-bytes-policy.md) ([detail](../plans/13-media-r2/09-original-bytes-policy.md)) |

---

## Rule 7 — Convert motion from JSON without `scripts/vendor/`

Ignore all files under `scripts/vendor/` (`script_main.*.mjs`, `motion.*.mjs`, `chunk-*.mjs`). They are compiled React hydration — **zero place** in the PHP app.

### Source of truth

Read springs from `<script type="framer/appear" id="__framer__appearAnimationsContent">` (`stiffness`, `damping`, `mass`, `delay`, initial `x`/`y`/`opacity`). Match layers via `data-framer-appear-id`.

### Implementation

- Bake curves into CSS **`linear()`** with **`cubic-bezier(...)`** declared immediately above for older browsers.
- **Do not** mirror Framer’s inline `opacity: 0` SSR trap on above-the-fold PHP — use CSS keyframes or a tiny head `.js` gate with no-JS visible final state ([../plans/framer-to-code/hero/policy.md](../plans/framer-to-code/hero/policy.md)).
- **`prefers-reduced-motion: reduce`** — snap to final state.
- Scroll reveals — one shared `IntersectionObserver` in `motion.js`; unobserve after reveal; animate only `transform` and `opacity`.

---

## Rule 8 — Replace Framer forms and strip export residue

**Drop from production mental model:**

- `#__framer-editorbar-*`, `styles/editorbar*`, `assets/misc/canvas-sandbox-on-page.html`
- `<script type="importmap">` and modulepreload graphs

**Forms:** Exported Framer forms depend on client runtime and noscript stubs. Build real `<form method="POST">` in PHP with CSRF, server validation, honeypot/rate limiting, and accessible errors — per IMP auth/form patterns in [`03-auth-security.md`](03-auth-security.md) and [`05-admin-events.md`](../plans/05-admin-events.md) (no Framer form action URLs).

---

## Rule 9 — Standardized conversion order for this bundle

| Wave | Scope |
| --- | --- |
| **1 — Global foundation** | `--token-{uuid}` → `design-settings.json` / `tokens.css`; Adobe kits verified ([13-adobe-fonts-typography.md](13-adobe-fonts-typography.md)); shared SVG icons; button/pill/container classes |
| **2 — Global shell** | `Nav Wrap` / `Nav Pill` + mobile drawer + footer → [`templates/header.php`](../templates/header.php), [`templates/footer.php`](../templates/footer.php) as **one** responsive DOM |
| **3 — Hero & homepage** | Playwright truth on `index.html` section by section ([../plans/framer-to-code/hero/README.md](../plans/framer-to-code/hero/README.md)); dynamic slots → MySQL + R2 |
| **4 — Templates & static** | `activities/index.php` + `activities/detail.php` from `activities.html` + one representative `activities_*.html`; then about, contact, privacy, terms |

Aligns with [14-framer-to-production.md §0](14-framer-to-production.md#site-workflow-four-steps) steps 2–3.

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-08 | Initial nine rules for html-with-runtime / Wayfare bundle |