# Love Feast v2 — UI delivery phases

**Canonical copy:** [`plans/UI-DELIVERY-PHASES.md`](plans/UI-DELIVERY-PHASES.md) — update both when phases change.

**Stack:** [`plans/TECH-STACK.md`](plans/TECH-STACK.md). **Feature parity:** [`00-v1-codebase-audit.md`](00-v1-codebase-audit.md) (P0). **Build order:** [`plans/00-implementation-waves-php.md`](plans/00-implementation-waves-php.md).

---

## Two surfaces

| Surface | URL area | Purpose |
|---------|----------|---------|
| **Public** | `public/` pages | Home, events, register, resources, **activities** (ministries hub + detail), donate, privacy, SEO |
| **Admin** | `public/admin/` + `/api/admin/*` | Login, media, events, CRM, resources, **activities**, invites, settings |

Admin: **function-first** — controls must work before polish. Public: **may stay plain** until Phase B.

---

## Phase A — Scaffold (build first)

**Goal:** Working app on PHP + MySQL + R2 media; ugly OK.

| Area | Deliver |
|------|---------|
| Public | Semantic HTML, minimal shared CSS, server-rendered copy from DB |
| Admin | Tables, forms, CSRF, on-site admin → R2 presigned PUT, cache bust on save |
| Both | Stable routes and form field `name`s; no design system required |

**Out of scope for Phase A:** Figma/Framer, animations, marketing polish, component library.

**Exit:** P0 flows operable end-to-end (per audit), deployable to Plesk.

---

## Phase B — Public skin

**Goal:** Match approved visual design without changing behavior.

| Input | Output |
|-------|--------|
| Figma / Framer / reference images | CSS (layout, type, color, spacing) |

**Rules:**

- Reskin via **CSS** (and small markup hooks); avoid route/field renames without parity check.
- **One visual language** on all public routes (including `/activities` and every ministry slug). Optional **light/dark** via [`design/design-settings.json`](design/design-settings.json) → `<html data-theme="light|dark">` — **no** per-ministry or youth/kids theme CSS. Designers update JSON, not per-page brand CSS.
- Images/video = **R2 URLs from PHP** (`r2PublicUrl()`), not hard-coded mock assets only.
- Keep **one `<h1>`**, real text in initial HTML (SEO).

**Engineering mapping (IMP-17):**

| Wave | Delivers |
|------|----------|
| IMP-17A | `tokens.css`, `components.css`, self-hosted fonts |
| IMP-17B | Public skin — **all** canonical pages incl. activities hub/detail |
| IMP-17D | Optional `admin.css` (Phase C) |
| ~~IMP-17C~~ | **Retired** — do not implement scoped youth/kids themes |

**Exit:** Public pages pass visual sign-off + same P0 checks as Phase A.

---

## Phase C — Admin skin

**Goal:** Consistent admin UI after public (or in parallel if volunteers prefer).

- Same CSS/token file where sensible; admin may stay denser (tables, forms).
- Upload flows and error states styled; keyboard/accessibility basics.

**Exit:** Volunteer usability sign-off; no regression on CSRF/auth/upload.

---

## Design handoff (AI / Figma / Framer)

Provide to implementers:

| Item | Note |
|------|------|
| Breakpoints | e.g. mobile / tablet / desktop widths |
| Canonical domain | `https://lovefeast.in` in mocks and links |
| Component list | Map frames → existing PHP templates (do not invent new IA without audit) |
| **Design tokens** | Deliver or update [`design/design-settings.json`](design/design-settings.json) — light/dark palettes, type, radii; map Figma variables to keys in [`best-practices/10-php-ui.md`](best-practices/10-php-ui.md) §3 |
| Media | R2 IMP pack [`plans/13-media-r2/README.md`](plans/13-media-r2/README.md); mark slots as R2-backed; list `slot_key` / page if known |

**Do not** change API paths (including `POST /api/admin/login.php` and login field `name`s), or registration field names in design-only passes.

---

## File layout (v2 repo)

```text
public/
  assets/css/          # phase A: site.css; phase B+: tokens + pages
  assets/js/           # vanilla only; admin upload helpers
  admin/               # admin PHP pages
  api/                 # public + admin endpoints
```

---

## Revision log

| Date | Change |
|------|--------|
| 2026-11-26 | Initial: scaffold → public skin → admin skin |
| 2026-12-02 | Public nav: Activities hub; ministry detail hero + media grid (`09-ministries-activities.md`) |
| 2026-12-02 | Single light/dark public skin; IMP-17C youth/kids themes retired |
| 2026-12-02 | Design handoff targets `design/design-settings.json` |