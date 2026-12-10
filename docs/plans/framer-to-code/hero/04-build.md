# Step 4 — Build hero

> Authoritative hero playbook (promoted from read-only plans/v2/hero/04-build.md). Do not edit v2.


**Prerequisites:** User approved [03-spec-and-cutover.md](03-spec-and-cutover.md).

**Output:** Product code changes per `artifacts/home-hero-spec.md`.

---

## Agent prompt

```
Home hero replication — Step 4 (Build hero).

Follow plans/framer-to-code/hero/artifacts/home-hero-spec.md only.

Scope: church/static GIS panel partials, hero CSS block, motion hero section, assets per spec §4.
- Honor KEEP/REPLACE/DELETE; remove obsolete hero CSS after Step 5 is planned.
- Do not change carousel/admin policy unless spec explicitly includes it.
- Do not implement nav unless I request Step 7.

Minimal focused diff. Run linter on edited files. Append a short implementation changelog to home-hero-spec.md or suggest commit message.
```

---

## Stack lock (enforce)

- **No** React, Next.js, Framer `.mjs` runtime, or pasted Framer HTML/CSS in `public/`.
- **Yes** SSR partials, vanilla CSS (`public/assets/css/tokens.css`, `site.css`, `motion.css`), vanilla JS (`home-hero-carousel.js`), [`design/design-settings.json`](../../../design/design-settings.json) + [`lib/design.php`](../../../lib/design.php).
- Framer bundle at **repo root** (e.g. `framer-*-bundle/`) = read-only Playwright truth — **never** production asset URLs (R2 / `public/assets/images/` only per [../../13-media-r2/05-public-delivery.md](../../13-media-r2/05-public-delivery.md)).

---

## Framer → Love Feast mapping

| Framer concept | Love Feast target |
|----------------|-------------------|
| Section / frame | [`templates/partials/home-hero.php`](../../../templates/partials/home-hero.php) + slide partials (`home-hero-static.php`, carousel partial per spec) |
| Absolute layout / breakpoints | [`public/assets/css/site.css`](../../../public/assets/css/site.css), `motion.css`; vars from `tokens.css` + `artifacts/hero-truth.json` |
| Text / wordmark SVGs | `public/assets/images/hero/…` or inline SVG partials |
| Video / poster | `media_assets` slots + R2/public URLs per [../../13-media-r2/05-public-delivery.md](../../13-media-r2/05-public-delivery.md) — not Framer CDN |
| Motion / springs | `motion.css` `linear()` + `prefers-reduced-motion` |
| Carousel | [`public/assets/js/home-hero-carousel.js`](../../../public/assets/js/home-hero-carousel.js) + [policy.md](policy.md) timing |
| Admin override | `is_featured` / GIS default per [policy.md](policy.md) |
| Truth / Playwright | Repo-root Framer bundle read-only; [`scripts/hero-truth-extract.mjs`](scripts/hero-truth-extract.mjs) |

---

## File touchpoints — greenfield delta (`main` scaffold audit)

| Expected (playbook) | On `main` today | IMP / step note |
|---------------------|-----------------|-----------------|
| `templates/partials/home-hero.php` | **Missing** | IMP-17B + this step |
| `home-hero-static.php`, `home-hero-carousel.php`, `home-hero-panel-media.php` | **Missing** | Same |
| `public/assets/js/home-hero-carousel.js` | **Missing** | Step 4 |
| `lib/home-framer-content.php` (if spec requires) | **Missing** | Step 4 per spec |
| `public/index.php` hero wiring | Legacy [`hero-video.php`](../../../templates/partials/hero-video.php) + Cloudinary slot picks | **REPLACE** per [policy.md](policy.md) when implementing |
| Hero CSS in `site.css` / `motion.css` | No GIS hero blocks yet | IMP-17A/B |
| `plans/framer-to-code/hero/scripts/hero-truth-extract.mjs` | README only until step 0 | [00-truth-extraction.md](00-truth-extraction.md) |

---

## Next step

[05-automated-verification.md](05-automated-verification.md)