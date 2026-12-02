# Love Feast v2 — PHP Frontend Architecture, Design System & UI Skinning (IMP-17)

**Phase 10 — frontend shell & visual system.** Governs **UI Phase B** (IMP-17A tokens, IMP-17B public skin — all canonical routes including `/activities`) with **one visual language**: semantic **light** (`:root`) and **dark** (`[data-theme="dark"]`) site-wide. **UI Phase C** (IMP-17D optional admin skin). **IMP-17C (youth/kids theme worlds) — retired; do not implement.** Applies pure **server-rendered PHP templates + modern vanilla CSS + minimal vanilla JS** with zero Node build pipeline.

**Conflict order:** [`../TECH-STACK.md`](../TECH-STACK.md) → [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md) → [`00-architecture.md`](00-architecture.md) → [`00-implementation-waves-php.md`](00-implementation-waves-php.md) (IMP-03, IMP-17A–D) → [`04-media.md`](04-media.md) → [`09-seo.md`](../best-practices/09-seo.md) → [`12-performance.md`](../best-practices/12-performance.md).

**Parity lock (CRITICAL):** Visual skin passes in IMP-17 **must never** rename canonical URLs, API paths (including admin login), or frozen form field `name`s (`fullName`, `phone`, `email`, `referralSource`, `consentGiven`, `eventId`, `church_fax_number`, and admin form keys). All SEO headings, event copy, service timings, and FAQs must remain in initial SSR HTML.

**Forbidden in implementations citing this doc:** React, Next.js, Tailwind CLI/PostCSS build steps, `cva`, `clsx`, `tailwind-merge`, Radix UI, Framer Motion, `@import url('https://fonts.googleapis.com/...')`, `public/includes/` partials, hardcoded hex colors in shared components, raw Cloudinary original URLs, or prayer-request forms/banners (TECH-STACK non-goal).

---

## Wave map (IMP → UI artifacts)

| Wave | UI Phase | Primary files |
|------|----------|---------------|
| **IMP-03** | Phase A (scaffold) | Minimal `public/assets/css/site.css`, `templates/header.php`, `templates/footer.php`, locked route stubs |
| **IMP-17A** | Phase B (prep) | [`design/design-settings.json`](../design/design-settings.json), `lib/design.php`, `<style id="design-tokens">` in header, `tokens.css` (structure only), `components.css`, fonts, IIS `.woff2` MIME |
| **IMP-17B** | Phase B (public skin) | Skin all public routes (`/`, `/about`, `/activities`, `/activities/{slug}`, `/events`, `/resources`, …) — same CSS stack; optional light/dark toggle hooks in `header.php` |
| **IMP-17D** | Phase C (admin skin) | `public/assets/css/admin.css` (dense volunteer UI — optional polish) |

---

## 1. Five Core Frontend Laws (Zero-Build PHP/CSS)

1. **Server-rendered HTML first, vanilla JS only for real interactivity:** PHP templates under `templates/` (outside `httpdocs`) emit complete semantic HTML. Load JS with `defer` only on pages that need it (`nav.js`, `media.js`, admin uploaders).
2. **URL query strings hold filter state:** Active tabs and filters (`/resources?type=TRACT`) live in plain `<a href="...">` links so WhatsApp shares and browser Back work with zero JS frameworks. Ministry hubs use clean `/activities` and `/activities/{slug}` (no query hubs).
3. **Native HTML primitives before custom JS:**
   - Use **`<details>` / `<summary>`** for FAQs (ministry detail, events) — SSR crawlable by Google, keyboard accessible, zero JS.
   - Use **`<dialog>` (`showModal()`)** for mobile nav drawer — native focus trap, `ESC` close, and `::backdrop` styling.
4. **Self-hosted `.woff2` fonts + cache-busted assets:**
   - Host `.woff2` files in `public/assets/fonts/` with `@font-face { font-display: swap; }`. Never use CSS `@import` to Google Fonts.
   - Ensure `public/web.config` includes `<remove fileExtension=".woff2" /><mimeMap fileExtension=".woff2" mimeType="font/woff2" />` so Windows IIS never 404s web fonts.
   - Reference all CSS/JS via `assetUrl('/assets/css/site.css')` in `lib/bootstrap.php` (appends `?v=<?= filemtime(...) ?>`) so IIS 30-day `clientCache` updates immediately on deploy.
5. **Single template layer outside `public/`:** All reusable HTML lives in `templates/` (`header.php`, `footer.php`, `partials/*.php`) — never web-exposed under `public/includes/`. Escape all text and attributes with `e()`.

---

## 2. Semantic tokens — light and dark

**Canonical source:** [`design/design-settings.json`](../design/design-settings.json) — edited by designers; loaded at runtime by `lib/design.php` (IMP-17A). The table below is **illustrative**; deployed values come from JSON.

**DOM contract:** `<html data-theme="light|dark">` in `templates/header.php`. Default on first visit: match `prefers-color-scheme`. Persist user choice in `localStorage` key **`lovefeast_theme`** via vanilla JS (`nav.js` or `theme-toggle.js`, IMP-17B). **No new routes** and **no per-ministry slug themes.**

**Delivery:** PHP emits brand tokens as inline `<style id="design-tokens">` in `<head>` (from cached parse). **Forbidden:** Node/PostCSS token build steps.

### Semantic CSS custom properties (emitted from JSON)

Never hardcode hex colors inside `components.css` / `site.css` — reference `var(--*)` only. `lib/design.php` maps JSON camelCase keys to CSS kebab variables (e.g. `bgSurface` → `--bg-surface`):

| CSS Variable | Purpose | Light (`:root`) | Dark (`[data-theme="dark"]`) |
|--------------|---------|-------------------|-------------------------------|
| `--bg-surface` | Page background | Warm ivory / alabaster | Deep charcoal / ink |
| `--bg-elevated` | Cards, bands, dialogs | Subtle stone / muted sand | Elevated surface (~+8% lightness) |
| `--text-primary` | Headings & primary copy | Deep charcoal / ink | Near-white (~93%) |
| `--text-muted` | Captions, metadata, dates | Warm slate | Muted gray (~70%) |
| `--brand-primary` | Primary CTAs & active states | Church brand primary | Same hue; adjusted luminance for dark bg |
| `--brand-on-primary` | Text on `--brand-primary` | High-contrast (≥4.5:1) | High-contrast (≥4.5:1) |
| `--brand-secondary` | Badges, eyebrows, accents | Brand secondary | Brand secondary (dark-tuned) |
| `--border-subtle` | Hairlines & card borders | Subtle warm border | Translucent light border |
| `--font-display` | `<h1>`–`<h3>` display font | One self-hosted display `.woff2` | Same stack |
| `--font-sans` | Body, buttons & inputs | One self-hosted sans `.woff2` | Same stack |
| `--radius-card` | Card / media corner radius | `0.75rem` | `0.75rem` |
| `--radius-btn` | Button radius | `0.5rem` | `0.5rem` |

Dark palette variables apply under `[data-theme="dark"]` on `<html>` (same variable names, different values). **Do not** ship `theme-youth.css`, `theme-kids.css`, or slug-based `data-theme` values.

### Structural CSS (`public/assets/css/tokens.css`)

Non-brand layout only — container widths; typography scales may be overridden from JSON `typography.scale` / `spacing`:

```css
:root {
  --container-narrow: 48rem;
  --container-default: 80rem;
  --container-wide: 90rem;
}
```

---

## 3. Design settings file contract

| Rule | Detail |
|------|--------|
| **Path** | [`design/design-settings.json`](../design/design-settings.json) (git). Use `private/design-settings.json` only if secrets are ever added (not P0). |
| **Version** | Top-level `"version": 1` — breaking schema changes bump integer + update validator in IMP-17A. |
| **Cache** | File cache key **`design_tokens_json`** — bust when `filemtime(design/design-settings.json)` changes (`lib/cache.php`). |
| **Stylesheet order** | `<style id="design-tokens">` → `tokens.css` → `components.css` → `site.css` |

### JSON schema (P0)

| Key | Purpose |
|-----|---------|
| `version` | Integer schema version |
| `light` / `dark` | Semantic colors → `--bg-surface`, `--text-primary`, `--brand-primary`, … |
| `typography` | `fontDisplay`, `fontSans` (match `@font-face` families in `public/assets/fonts/`); optional `scale` for `--text-hero`, `--text-section`, `--text-body` |
| `spacing` | `radiusCard`, `radiusBtn`, `spaceSection` → `--radius-card`, etc. |
| `header` | Documentary for IMP-17B: `sticky`, `logoMaxHeightPx`, `navMobileBreakpointPx` |
| `components` | Optional designer notes (not parsed in P0) |

### `lib/design.php` (IMP-17A — spec)

| Function | Behavior |
|----------|----------|
| `getDesignTokens(): array` | Read JSON, validate `version` + allowed keys, return nested array |
| `renderDesignTokenStyle(): string` | Emit safe CSS: `:root { … }` from `light`, `[data-theme="dark"] { … }` from `dark`; escape all values; reject invalid hex/length |
| Fail-closed | Invalid/missing JSON → log error, emit minimal inline fallback tokens so site remains readable |

### Theme toggle (IMP-17B)

- Read `localStorage.lovefeast_theme` (`light` \| `dark`); if unset, use `matchMedia('(prefers-color-scheme: dark)')`.
- Toggle control in header; set `document.documentElement.dataset.theme`.
- Ministry hero **carousels** (`09-ministries-activities.md`): no auto-advance when `prefers-reduced-motion: reduce` — show first slide only.

### Minimal example shape

```json
{
  "version": 1,
  "light": {
    "bgSurface": "#f7f4ef",
    "textPrimary": "#1a1a1a",
    "brandPrimary": "#5c3d2e"
  },
  "dark": {
    "bgSurface": "#121212",
    "textPrimary": "#ededed",
    "brandPrimary": "#d4a574"
  },
  "typography": {
    "fontDisplay": "LoveFeastDisplay",
    "fontSans": "LoveFeastSans"
  },
  "spacing": { "radiusCard": "0.75rem", "radiusBtn": "0.5rem" }
}
```

Committed starter with full palettes: [`../design/design-settings.json`](../design/design-settings.json).

---

## 4. Lean Reusable UI System (CSS Classes + PHP Partials)

Build **only** these reusable primitives in IMP-17A/B — no framework boilerplate:

### Layer A: CSS layout & UI classes (`public/assets/css/components.css`)

| Class / pattern | Purpose & rules |
|-----------------|-----------------|
| `.section`, `.section--elevated`, `.section--dark` | Standard vertical padding (`padding-block: var(--space-section)`) and surface tokens |
| `.container`, `.container--narrow`, `.container--wide` | Centered max-width + responsive inline padding (`padding-inline: clamp(1rem, 4vw, 2rem)`) |
| `.grid`, `.grid--2`, `.grid--3`, `.grid--4`, `.stack` | Responsive CSS Grid / Flex spacing utilities |
| `.btn`, `.btn--primary`, `.btn--outline`, `.btn--ghost`, `.btn--whatsapp` | Works identically on `<button>` and `<a class="btn">`; `min-height: 44px`; visible `:focus-visible` ring; disabled/loading states |
| `.badge`, `.badge--upcoming`, `.badge--past`, `.badge--type` | Status & category pills for events and resources |
| `.field`, `.input`, `.select`, `.checkbox`, `.field-error` | Accessible `<label for>` pairing, `aria-invalid`, **`font-size: max(1rem, 16px)`**, `min-height: 48px` |
| `.tabs`, `.pill` | URL-driven filter bars for `/resources` and `/events` |
| `.faq` (`<details>`/`<summary>`) | Styled native accordion with smooth indicator rotation; zero JS |
| `.prose` | Styles **bare sanitized HTML tags** inside `resources.content` (`h2`, `h3`, `p`, `ul`, `ol`, `blockquote`, `a`, `img`) — remember `lib/sanitize.php` strips `class` attributes inside rich content (`07-resources.md`) |
| `.empty-state` | Designed fallback card when no upcoming event, resource, or album matches (e.g., *"Join us this Sunday at 9:30 AM"* on `/` if no special event is active) |

### Layer B: Reusable PHP partials (`templates/partials/`)

| Partial | Role |
|---------|------|
| `templates/header.php` | `<html data-theme>`, `<head>` SEO/OG/JSON-LD, `#design-tokens` inline style, navbar, mobile `<dialog>` menu trigger |
| `templates/footer.php` | Consistent NAP + Sunday timings, nav links, `<script defer>` page scripts |
| `templates/partials/hero-video.php` | `04-media.md` hero `<video preload="none" muted playsinline loop>` (no `autoplay` attribute) + `.jpg` `so_0` poster + contrast scrim |
| `templates/partials/poster-img.php` | Cloudinary transformed `<img>` with explicit `width`/`height` + `loading="lazy"` below fold |
| `templates/partials/event-card.php` | Composable card for `/events` and `/` (IST date, badge, location, CTA) |
| `templates/partials/resource-card.php` | Composable card for all 6 resource types (`cover` or tract `pg_1` thumb, type badge, excerpt) |
| `templates/partials/registration-form.php` | Frozen form field `name`s (`05-admin-events.md` §2.2) + hidden `church_fax_number` honeypot + accessible validation messages |

---

## 5. Non-Negotiable Craft & Accessibility Rules

1. **Prevent iOS Safari input auto-zoom:** Every `<input>`, `<select>`, and `<textarea>` must compute to `font-size: >= 16px`.
2. **Minimum `44×44px` touch targets:** All buttons, links in nav/filter bars, close icons, and checkboxes meet ≥44px tap area.
3. **Zero CLS (`aspect-ratio` + explicit dimensions):** Every image and video container declares `aspect-ratio` (`16/9`, `4/3`, `4/5`) or persisted `width`/`height` attributes (`ministry_media_items`).
4. **Guaranteed contrast over uploaded media:** Hero and banner overlays always apply a multi-stop scrim (`linear-gradient(to top, rgba(0,0,0,0.78), rgba(0,0,0,0.28) 55%, transparent)`) behind light text so admin-uploaded photos never make headlines unreadable.
5. **Typography polish:** Apply `text-wrap: balance` on `h1`–`h3` and `text-wrap: pretty` + `max-width: 65ch` on body/prose paragraphs.
6. **Reduced motion respect:** Wrap any CSS transitions or `IntersectionObserver` scroll reveals in `@media (prefers-reduced-motion: no-preference)` so users with reduced motion see instant, crisp static layouts.

---

## 6. Phase C — Admin UI Skin (`public/assets/css/admin.css` — IMP-17D)

Admin stays **function-first and denser** than public sanctuary pages:

- Reuse `tokens.css` variables (neutral sanctuary palette) + dedicated `admin.css` loaded only on `public/admin/*.php`.
- **Responsive tables:** Wrap registrant, event, resource, and CRM member tables in `.table-wrap { overflow-x: auto; }` with sticky or clear row actions (`tel:`, `wa.me`, Edit, Delete).
- **Clear operational states:** Styled progress bars for Cloudinary uploads (`admin-upload.js`, `activities-media-upload.js`), explicit `sent / failed / remaining / sentToday` status banners for Brevo batches (`invites.php`), and high-contrast inline form error banners.
- **`public/admin/login.php`:** Same `Cache-Control: no-store, private` and `<meta name="robots" content="noindex,nofollow">` as admin chrome ([`03-auth-security.md`](03-auth-security.md)); skin layout only — frozen `username` / `password` / `_csrf`.
- **No behavioral changes:** Never alter `assertAdmin()`, CSRF hidden inputs/`X-CSRF-Token`, or admin API endpoints during Phase C.

---

## 7. Target Frontend File Layout

```text
design/
└── design-settings.json                 # Global palettes + type (git; see design/README.md)

templates/                               # Outside httpdocs — never web-exposed
├── header.php                           # <html data-theme>, #design-tokens, SEO, navbar
├── footer.php                           # NAP, timings, deferred page scripts
├── admin-header.php                     # noindex, admin.css, admin nav + POST logout form
└── partials/
    ├── hero-video.php
    ├── poster-img.php
    ├── event-card.php
    ├── resource-card.php
    └── registration-form.php

public/assets/
├── fonts/                               # Self-hosted .woff2 (one display + one sans)
├── css/
│   ├── tokens.css                       # Structural clamp/containers; brand vars from #design-tokens
│   ├── components.css                   # Buttons, fields, badges, tabs, .prose, .faq, .empty-state
│   ├── site.css                         # Public layout & page sections (Phase A minimal → Phase B skin)
│   └── admin.css                        # Loaded ONLY on /admin/* (Phase C)
└── js/
    ├── nav.js                           # Mobile <dialog> menu + optional theme toggle (lovefeast_theme)
    ├── media.js                         # Hero IntersectionObserver + saveData + Lite YouTube
    ├── activities-lightbox.js           # Ministry detail <dialog> lightbox + optional load-more
    ├── activities-media-upload.js       # IMP-12 bulk sign → XHR to Cloudinary (no PHP bytes)
    ├── admin-upload.js                  # Admin UI: sign → XHR to Cloudinary Upload API (IMP-08A/09)
```

---

## 8. Agent Verification Checklist (IMP-17A–D DoD)

1. [ ] Brand colors come from `design-settings.json` via `#design-tokens`; edit JSON → visible change after `design_tokens_json` cache refresh
2. [ ] `data-theme="light|dark"` on `<html>` updates semantic tokens site-wide (including `/activities/{slug}`)
3. [ ] `public/web.config` maps `.woff2` → `font/woff2`; all CSS/JS tags use `assetUrl()` (`?v=filemtime`)
4. [ ] All public pages load the **same** CSS/font bundle — no per-slug or per-ministry extra stylesheets
5. [ ] All mobile inputs compute to `>=16px` font size; touch targets `>=44×44px`; hero text sits over a contrast scrim
6. [ ] `.prose` cleanly styles bare tags inside `resources.content` (headings, lists, blockquotes, Cloudinary images)
7. [ ] All frozen registration/admin form field `name`s (including login `username`/`password`), canonical routes, and API endpoints remain unchanged; IMP-06–14 functional flows still pass
8. [ ] Mobile Lighthouse spot-check on `/`, `/events/{slug}`, `/resources/{slug}`, `/activities`: **CLS ≈ 0**, real SSR `<h1>` in view-source, `prefers-reduced-motion` respected (carousels static)
9. [ ] `php -l` passes on all touched `templates/*.php` and `public/*.php` files

---

## Revision log

| Date | Change |
|------|--------|
| 2026-12-02 | `design/design-settings.json` + `lib/design.php` contract; `#design-tokens` inline CSS; `<html data-theme>` |
| 2026-12-02 | Site-wide light/dark tokens; **IMP-17C retired** (no youth/kids theme CSS) |
| 2026-12-02 | Ministries engine: `activities-lightbox.js`; gallery routes removed |
| 2026-11-27 | Replaced deprecated `10-nextjs-ui.md` with PHP/CSS/vanilla JS architecture (`10-php-ui.md`) covering IMP-17A–D; replaced React/Tailwind/Radix/Framer with semantic CSS tokens, native `<details>`/`<dialog>`, self-hosted `.woff2` + IIS MIME map, `assetUrl()` cache busting, bare-tag `.prose` styling, and Phase C `admin.css` |

---

*See also: [`../UI-DELIVERY-PHASES.md`](../UI-DELIVERY-PHASES.md), [`04-media.md`](04-media.md), [`09-seo.md`](../best-practices/09-seo.md), and [`12-performance.md`](../best-practices/12-performance.md).*