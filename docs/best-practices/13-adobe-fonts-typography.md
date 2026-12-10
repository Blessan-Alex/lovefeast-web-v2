> Promoted from read-only archive: plans/v2/best-practices/adobe-fonts-typography.md (do not edit v2).

# Adobe Fonts typography (Love Feast v2)

Production brand type uses **Adobe Fonts (Typekit)** stylesheet links only. Adobe’s license **prohibits** downloading or self-hosting kit `.woff2` files for web delivery. Framer porting follows the same rule — see [14-framer-to-production.md §0 / §4](14-framer-to-production.md).

**Families in use:** Neue Haas Grotesk (**Display** + **Text**) and **Dharma Gothic E** (`dharma-gothic-e`).

---

## 1. Compliance baseline

| Rule | Detail |
|------|--------|
| **Delivery** | `https://use.typekit.net/….css` via [`design/design-settings.json`](../design/design-settings.json) — fields `typography.externalStylesheet` (Neue Haas) and `typography.displayDharmaStylesheet` (Dharma). |
| **CSS family tokens** | [`lib/design.php`](../lib/design.php) emits `--font-display`, `--font-sans`, `--font-dharma` from JSON keys `fontDisplay`, `fontSans`, `fontDharma`. |
| **Header wiring** | [`templates/header.php`](../templates/header.php) — preconnect + `<link rel="stylesheet">`; host allowlist in `lib/design.php` (`use.typekit.net` only). |
| **Forbidden** | Copying Framer export `assets/fonts/*.woff2`, scraping kit files into [`public/assets/fonts/`](../public/assets/fonts/), or hot-linking Framer CDN font URLs. |

**Example project IDs** (public in kit URLs, not secrets): `nsn1rrd` (Neue Haas), `dxp6jei` (Dharma).

```mermaid
flowchart LR
  subgraph config [Config]
    DS[design-settings.json]
    DP[lib/design.php]
  end
  subgraph adobe [Adobe hosted]
    USE[use.typekit.net CSS]
    P[p.typekit.net woff2]
  end
  subgraph site [Site]
    HDR[header.php preconnect plus link]
    TOK[design-tokens plus tokens.css]
  end
  DS --> DP
  DP --> HDR
  HDR --> USE
  USE --> P
  DP --> TOK
```

---

## 2. Licensing and longevity (check before launch)

1. **Whose Creative Cloud plan owns the Web Project?**  
   Adobe’s terms require live sites to load fonts from the **site owner’s** subscription (e.g. the church), not a developer’s personal account. If projects were created on a personal plan, recreate or transfer them under the church’s account before launch.

2. **Subscription lock-in**  
   If Creative Cloud lapses, Adobe stops serving fonts and visitors lose brand typography until kits work again or you complete a **deliberate migration** (§6). Confirm the church is willing to maintain CC for web fonts, or plan migration early.

---

## 3. Go-live checklist

Complete these in **Adobe Fonts → Web Projects** and in QA — not only in repo CSS.

| Item | Action | Love Feast status |
|------|--------|-------------------|
| **`font-display`** | Each Web Project → **Edit** → **Font Display** = **`swap`** → Save. Kit CSS updates automatically; no deploy required. | **Required** pre-ship verification (default `auto` causes FOIT on slow networks). |
| **Kit weight pruning** | Uncheck every style not used in production CSS. Typical keep list: body/UI **400, 500, 700** on Text; display headings **700, 800** on Display/Dharma. Re-audit after each design pass. | Ops process; both kits in `design-settings.json`. |
| **Display vs Text** | **`neue-haas-grotesk-text`** (`fontSans`) for body copy ~14–16px. **`neue-haas-grotesk-display`** (`fontDisplay`) for large headlines only — Display at small sizes looks cramped on **Windows ClearType**. | Token keys in JSON; use `var(--font-sans)` vs `var(--font-display)` in CSS. |
| **Preconnect** | Both origins before stylesheets: `use.typekit.net` (CSS), `p.typekit.net` (font files). | **Implemented** in `header.php` — do not remove. |
| **CSP** (when enforced) | `style-src`: `https://use.typekit.net`; `font-src`: `https://use.typekit.net` `https://p.typekit.net` | No CSP in repo today; add when Plesk/IIS security headers land. |
| **Windows QA** | Line wrap, button padding, hero CTA position at v2 DoD widths | [../plans/framer-to-code/hero/00-truth-extraction.md](../plans/framer-to-code/hero/00-truth-extraction.md) viewports + [14-framer-to-production.md §8](14-framer-to-production.md) DoD |

**Reference header order** (already in codebase):

```html
<link rel="preconnect" href="https://use.typekit.net" crossorigin>
<link rel="preconnect" href="https://p.typekit.net" crossorigin>
<link rel="stylesheet" href="https://use.typekit.net/….css">
```

---

## 4. Fallback strategy — now vs future

### Now (v2 porting phase)

- **No metric-matched `@font-face` fallbacks** for Neue Haas or Dharma (no `size-adjust` / `ascent-override` placeholder faces). Wrong metrics on condensed Dharma would shift hero layout more than brief FOUT after `swap`.
- Mitigate perceived load via **Adobe `swap`** (§3) and **pruned kits** — not local fallback font engineering.
- [`tokens.css`](../public/assets/css/tokens.css) / [`site.css`](../public/assets/css/site.css) may still list generic tails (`system-ui`, etc.) after token vars; **unchanged** in this phase. A later typography wave may unify stack policy.

### Future wave (design reference only — not in scope for current porting)

When you add metric-matched fallbacks to reduce CLS on Dharma headlines, use a dedicated local face tuned to your Dharma width (C, E, or M), for example:

```css
@font-face {
  font-family: "Dharma Fallback";
  src: local("Arial Narrow"), local("Impact"), local("Arial");
  size-adjust: 62%;
  ascent-override: 110%;
  descent-override: 20%;
}

:root {
  --font-display: "dharma-gothic-e", "Dharma Fallback", sans-serif;
  --font-body: "neue-haas-grotesk-text", sans-serif;
}
```

Tune `size-adjust` and overrides per chosen Dharma variant. Implement only in a named IMP/typography wave — not during Framer section ports.

---

## 5. Agent and porting rules

- Map Framer family names → `design-settings.json` token keys; use `var(--font-display)`, `var(--font-sans)`, `var(--font-dharma)` in new CSS.
- Never paste Framer `@font-face` blocks or export font binaries into the repo.
- Before using a new **font-weight** in CSS, enable that style in the Adobe Web Project **first**, then confirm the family string in JSON if Adobe exposes a separate family name.
- Playwright truth from the Framer bundle reflects **export/runtime** fonts; production comparison targets **Adobe kit** rendering on the PHP site. Family mapping and **3–4px** tolerance vs export WOFF2: [15-framer-html-with-runtime-traps.md Rule 5](15-framer-html-with-runtime-traps.md#rule-5--typography-parity-export-woff2-vs-adobe-fonts).

---

## 6. When to migrate off Adobe Fonts

**Stay on Adobe** if the church already pays for Creative Cloud for print, video, and wants identical type across channels.

**Migrate deliberately** if the church does not want a permanent subscription dependency for web typography:

- Choose **licensed self-hosted** `.woff2` pairs (e.g. Antonio or Barlow Condensed for condensed display; Archivo or Public Sans for neo-grotesque body).
- Run a dedicated migration wave: update [`plans/00-architecture.md`](../plans/00-architecture.md) and IMP [`10-php-ui.md`](10-php-ui.md); remove or replace Typekit links in `header.php` and JSON.

Until that wave, v2 Framer work **follows Adobe kits** per this doc.

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-08 | Initial doc: licensing, go-live checklist, no metric fallbacks in v2 phase, future CLS pattern, migration note |