# Framer Wayfare → Love Feast usable handoff (phased plan)

**Status:** Handoff package (no PHP integration).  
**Package path:** [`framer-wayfare-2026-12/`](framer-wayfare-2026-12/)  
**Raw export (read-only):** see [`framer-wayfare-2026-12/SOURCE.txt`](framer-wayfare-2026-12/SOURCE.txt)

---

## 1. Executive summary

The export under `framer-renewed-party-523768-swift-bundle-pwjf/` is the **Wayfare** Framer travel template (`html-with-runtime`, React + Framer Motion hydration). It is a **layout, palette, and motion reference** for Love Feast **IMP-17B+** public skin work—not a deployable front end.

| Item | Detail |
|------|--------|
| Source URL | `https://renewed-party-523768.framer.app/` |
| Pages captured | `index.html` + 32 `subpages/*.html` |
| Assets | 892 (`export-meta.json`) |
| Potter's Inn | Framer page `activities_potter-s-inn.html` is **travel copy**; PHP ministry slug is `potters-inn` |

**Hard constraints** ([`best-practices/10-php-ui.md`](../best-practices/10-php-ui.md)):

- No React, Framer runtime, or Framer Motion in production.
- Tokens live in [`design/design-settings.json`](../design-settings.json) → `lib/design.php`.
- Production photos via Cloudinary, not bundle JPGs.
- Do not change `public/`, `templates/`, or `lib/` until a dedicated integration wave.

**Breakpoints (handoff standard):** Framer grid — **809.98 / 810–1199.98 / 1200–1439.98 / 1440+**. When integrating, align `header.navMobileBreakpointPx` (currently **768** in JSON) with **810** if visual parity is required.

---

## 2. Usable folder tree

```text
design/handoff/framer-wayfare-2026-12/
  README.md
  SOURCE.txt
  export-meta.json
  tokens/
  assets/brand|decor|placeholders/
  css-purified/
  reference/pages|components/
  reference/motion-inventory.md
  data-adaptation/
  needs-work/photos-manifest.json, prompts/
  exclude/MANIFEST.md
```

Integration targets (**later only**): `public/assets/css/`, `design/design-settings.json`, `templates/*.php`.

---

## 3. Tier matrix

| Tier | What | ~Count | Action |
|------|------|--------|--------|
| **A — Verbatim** | Brand SVGs, `export-meta.json`, `SOURCE.txt` | 4 | Copied into handoff |
| **B — Extract** | CSS color tokens, breakpoints, motion notes, purified CSS | — | In `tokens/`, `css-purified/` |
| **C — Reference** | HTML pages, stock JPGs, layout docs | 34 HTML, ~170 JPG | `reference/pages/*.md`, manifest only |
| **D — Exclude** | `scripts/vendor/`, Inter `.woff2`, editorbar CSS | 351+ JS, 291 fonts | `exclude/MANIFEST.md` |

| Category | Verdict |
|----------|---------|
| `scripts/vendor/*` | **Never copy** |
| `assets/fonts/Inter*` | **Never copy** to `public/assets/fonts/` |
| Full `*.html` | **Never copy** to `public/` |
| Stock JPGs | **Discard** by default; `placeholder-only` exception |
| Inline Framer CSS (400KB/page) | **Do not paste**; purify into `css-purified/` |

---

## 4. Phased execution

```mermaid
flowchart LR
  P0[Phase0_Governance]
  P1[Phase1_Scaffold]
  P2[Phase2_Verbatim]
  P3[Phase3_Tokens]
  P4[Phase4_CSSPurify]
  P5[Phase5_PageRefs]
  P6[Phase6_MotionData]
  P7[Phase7_Gates]
  P0 --> P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7
  P7 -.->|later| INT[PHP_integration]
```

| Phase | Name | Deliverables | Out of scope |
|-------|------|--------------|--------------|
| **0** | Governance | License/font policy in this doc | PHP |
| **1** | Scaffold | Folder tree, README, exclude manifest | Vendor copy |
| **2** | Verbatim | Brand SVGs, export-meta | HTML, JPGs |
| **3** | Tokens | `tokens/*`, mapping draft | `design-settings.json` commit |
| **4** | CSS purify | `css-purified/*.css` stubs → fill with semantic `var(--*)` | Full inline CSS |
| **5** | Page refs | `reference/pages/*.md` per route | SSR in repo |
| **6** | Motion + data | `motion-inventory.md`, `data-adaptation/*`, prompts | `public/assets/js` |
| **7** | Gates | Checklist below | Browser sign-off on PHP |

### Phase checklists

**Phase 0**

- [x] Document Inter / stock photo license review before any `public/` commit.
- [x] Confirm no Node build in Love Feast deploy path.

**Phase 1**

- [x] Tree under `framer-wayfare-2026-12/`
- [x] `SOURCE.txt` points at bundle root

**Phase 2**

- [x] `assets/brand/logo-sun-large.svg`, `logo-sun-footer.svg`
- [x] `export-meta.json`
- [ ] Optional: JPGs in `assets/placeholders/` only with manifest `placeholder-only`

**Phase 3**

- [x] `tokens/framer-palette-raw.md`
- [x] `tokens/breakpoints.json`
- [x] `tokens/framer-to-lovefeast-mapping.md`
- [x] `tokens/typography-roles.md`

**Phase 4**

- [x] Stub CSS files in `css-purified/` (populate during integration tasks)
- [ ] Each file ≤ ~200 lines; `prefers-reduced-motion` on animations

**Phase 5**

- [x] `reference/pages/*.md` for all Framer routes
- [ ] Visual pass: open bundle via `node serve.js -p 3000` and enrich section notes

**Phase 6**

- [x] `reference/motion-inventory.md`
- [x] `data-adaptation/*`
- [x] `needs-work/photos-manifest.json` + sample prompts

**Phase 7**

- [ ] All gates in §7 passed before integration PR

---

## 5. Framer route → PHP route → DB

| Framer file / URL | PHP route | Data source |
|-------------------|-----------|-------------|
| `index.html` | `/` | `events` (featured), registration form (frozen field names) |
| `subpages/about.html` | `/about` | Static SSR copy |
| `subpages/activities.html` | `/activities` | `ministries` (`is_published=1`, `sort_order`) |
| `subpages/activities_*.html` (7) | `/activities/{slug}` | `ministries` + `ministry_media_items` + `hero_config` JSON |
| `subpages/trips.html` | `/events` | `events` by status/date |
| `subpages/trips_*.html` (11) | `/events/{slug}` | `events` row + `media_assets` |
| `subpages/journal.html` | `/resources` | `resources` published |
| `subpages/journal_*.html` (6) | `/resources/{slug}` | `resources.content`, covers |
| `subpages/contact.html` | *(none)* | Style reference only |
| `subpages/privacy.html` | `/privacy` | Legal copy rewrite |
| `subpages/terms.html` | *(none)* | Optional future route |
| — | `/donate` | No Framer twin; keep PHP placeholder |
| — | `POST /api/register.php` | Do not copy Framer forms |

**Seed ministries:** `youth-gathering`, `potters-inn` ([`sql/seed.sql`](../../sql/seed.sql)). Framer destination slugs (`italy`, `japan`, …) are **layout references only**.

See [`data-adaptation/`](framer-wayfare-2026-12/data-adaptation/) for machine-readable maps.

---

## 6. Motion inventory format

Each row in [`reference/motion-inventory.md`](framer-wayfare-2026-12/reference/motion-inventory.md):

| Column | Meaning |
|--------|---------|
| Layer (`data-framer-name`) | Design label in Framer |
| Appear id | `data-framer-appear-id` if any |
| Initial state | e.g. `opacity:0.001; translateY(150px)` |
| Target PHP | Template or partial |
| Implementation | `css-purified/motion-keyframes.css` and/or future `motion.js` (IO) |
| Reduced motion | Static final state |

**Not portable:** Lenis smooth scroll, Framer `appear` hydration scripts, page transitions.

---

## 7. Quality gates (pre-integration)

- [ ] IA map complete (§5); no orphan Framer pages without PHP target or “reference-only” tag.
- [ ] `framer-to-lovefeast-mapping.md` reviewed; contrast ≥ 4.5:1 on `brand-primary` / text pairs.
- [ ] Purified CSS uses **only** `var(--*)` — no raw hex in shared files.
- [ ] `prefers-reduced-motion` covered for every animation spec.
- [ ] One `<h1>` per page rule documented in each `reference/pages/*.md`.
- [ ] Registration / admin field names unchanged ([`UI-DELIVERY-PHASES.md`](../../UI-DELIVERY-PHASES.md)).
- [ ] `photos-manifest.json`: zero `keep` without `placeholder-only` or Cloudinary plan.
- [ ] No files from `exclude/MANIFEST.md` under `public/`.

---

## 8. Appendix

### Preview raw export

```bash
cd framer-renewed-party-523768-swift-bundle-pwjf
node serve.js -p 3000 --open
```

Love Feast PHP dev (separate): `php -S localhost:8080 -t public scripts/dev-router.php`

### File naming in handoff

- Brand: `logo-sun-*.svg`
- Page refs: `reference/pages/{framer-basename}.md` (e.g. `home.md` for index, `activities_italy.md` for subpages)

### Related docs

- [`design/README.md`](../README.md)
- [`UI-DELIVERY-PHASES.md`](../../UI-DELIVERY-PHASES.md) Phase B
- [`plans/00-implementation-waves-php.md`](../../plans/00-implementation-waves-php.md) IMP-17A/B/D