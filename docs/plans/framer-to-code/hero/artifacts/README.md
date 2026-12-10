# Home hero replication — artifacts

> Authoritative hero playbook (promoted from read-only plans/v2/hero/artifacts/README.md). Do not edit v2.

**Canonical path:** `plans/framer-to-code/hero/artifacts/` — truth JSON, audit/spec/verification markdown, and `screenshots/{framer,local}/`. Generated at steps 0–6; do not ship under `public/`.

Working outputs from [../README.md](../README.md) (steps 00–07). Playbook markdown stays stable; **artifacts hold values that change** when Framer re-exports or the site catches up.

## Primary files

| Artifact | Step(s) | Purpose |
|----------|---------|---------|
| `hero-truth.json` | 0, 6 | Machine ground truth: computed styles, bounding boxes, SVG metadata, hero appear JSON at 8 viewports |
| `screenshots/framer/{width}x{height}.png` | 0, 6 | Cropped Framer hero baselines (after appear settles) |
| `screenshots/local/{width}x{height}.png` | 5 | Same crops for local PHP home |
| `home-hero-audit.md` | 1; delta header from 6 | §1 layers/anchors/collision; §2 assets; §3 responsive + stress; §4 motion/LCP; §5 policy/a11y content |
| `home-nav-framer-audit.md` | 2 | Full nav pill, breakpoints, mobile menu, ARIA |
| `home-hero-spec.md` | 3, 4 changelog | KEEP/REPLACE/DELETE cutover, DOM/CSS/motion contract, divergences |
| `home-hero-verification.md` | 5 | Geometry ≤4px rules, stress checks, no-JS, reduced-motion, keyboard/a11y |

## Script (created on first Step 0 run)

| Path | Purpose |
|------|---------|
| [`../scripts/hero-truth-extract.mjs`](../scripts/hero-truth-extract.mjs) | Playwright extraction; `--base-url` for Framer vs local; compare mode for Step 5 |
| [`../scripts/package.json`](../scripts/package.json) | Optional self-contained `playwright` devDependency |

Extractor output schema (versioned): `extractVersion`, `exportId`, `baseUrl`, `viewports[]`, `layers[]` with `containingBlockSelector`, `computed`, `rects`, `media`, `appear`.

## Viewports captured

**Canonical (Framer):** 1440×900, 1200×820, 810×900, 390×844  

**Stress (production):** 1920×1080, 1440×700, 1024×768, 360×740  

## Deprecated names (v1 playbook)

| Deprecated | Use instead |
|------------|-------------|
| `home-hero-framer-audit.md` | `home-hero-audit.md` |
| `home-hero-implementation-spec.md` | `home-hero-spec.md` |
| `home-hero-gap-report.md` | `home-hero-spec.md` §1 cutover |

Optional nav follow-up (Step 7): `home-nav-verification.md`.

## Lifecycle

1. **Step 0** creates/updates `hero-truth.json`, Framer screenshots, and the extractor script.
2. **Commit** `hero-truth.json` when an audit wave completes so **Step 6** can `git diff` without re-running human audits.
3. **Screenshots** may be large — recommended: commit truth JSON; screenshots optional in CI (team choice).
4. **Do not** paste export-specific numbers into playbook step files; update artifacts only.

## Status

Until Step 0 runs, `hero-truth.json` and most files here will not exist. That is expected.