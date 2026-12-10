# v2 best practices — Framer and UI porting

Framer static exports are **visual and behavioral specifications**, not code to paste into production. Love Feast ships **server-rendered PHP, vanilla CSS, and vanilla JS** — see [`../README.md`](../README.md).

This folder is separate from IMP [`../../best-practices/`](../../best-practices/) (auth, PDO, SEO waves). Here: **how to port Framer sections into the v2 stack without brittle div soup.**

---

## Canonical guide

| Doc | Use when |
|-----|----------|
| **[framer-to-production.md](framer-to-production.md)** | Porting any section, component, or page from Framer; steering agents; Definition of Done before ship |
| **[adobe-fonts-typography.md](adobe-fonts-typography.md)** | Neue Haas + Dharma via Adobe Fonts: licensing, `swap`, kit pruning, CSP, deferred metric fallbacks |
| **[framer-html-with-runtime-traps.md](framer-html-with-runtime-traps.md)** | **This export shape:** nine rules — Wayfare route map, SPA/Playwright traps, `.hidden-*` DOM, motion/assets/forms, four waves |

---

## Related v2 docs

| Doc | Topic |
|-----|--------|
| [../hero/README.md](../hero/README.md) | Home hero: Playwright truth + steps 00–07 (instance of §8 porting loop) |
| [../original-bytes-policy.md](../original-bytes-policy.md) | Production photos/video — R2 originals, not Framer assets |
| [../cloudflare/09-original-bytes-policy.md](../cloudflare/09-original-bytes-policy.md) | Full byte-identical media policy |

## Related code / design

| Path | Topic |
|------|--------|
| [`../../../design/design-settings.json`](../../../design/design-settings.json) | Color tokens, typography scale; `externalStylesheet` + `displayDharmaStylesheet` (Adobe kit URLs) |
| [`../../../lib/design.php`](../../../lib/design.php) | Loads tokens; allowlists `use.typekit.net` stylesheets |
| [`../../../public/assets/css/tokens.css`](../../../public/assets/css/tokens.css) | Layout breakpoints (`--bp-*`) aligned with Framer Wayfare reference |
| [`../../../templates/header.php`](../../../templates/header.php) | Typekit `preconnect` + stylesheet tags |

---

## Framer export snapshot (repo root, read-only)

The **canonical** Framer code export lives at **repo root only** (e.g. [`../../../framer-renewed-party-523768-swift-bundle-pwjf/`](../../../framer-renewed-party-523768-swift-bundle-pwjf/)) — outside `public/` and Plesk `httpdocs/`. Serve it locally for Playwright / visual diff; **never** copy bundle HTML, CSS, or `.mjs` into production paths.

**Do not clean or refactor the export folder** — see [framer-to-production.md §0](framer-to-production.md#0-read-only-export-snapshot). Cherry-pick assets and measurements into `public/`, `design/`, and hero artifacts instead.

[`design/reference/framer-wayfare-2026-12/`](../../../design/reference/framer-wayfare-2026-12/) is **downstream**: purified CSS and token extracts in the real codebase — not the live snapshot to edit.

Truth JSON and screenshots: [`../hero/artifacts/`](../hero/artifacts/) (and future page-specific artifact folders).