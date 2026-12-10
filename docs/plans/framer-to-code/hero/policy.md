# Home hero policy (v2)

> Authoritative hero playbook (promoted from read-only plans/v2/hero/policy.md). Do not edit v2.


**Visual replication playbook:** [README.md](README.md) (steps 00–07). This file is **product behavior only**.

**Related:** [../../14-original-bytes-policy.md](../../14-original-bytes-policy.md) (site-wide R2 originals) · [../../13-media-r2/09-original-bytes-policy.md](../../13-media-r2/09-original-bytes-policy.md) (operational checklist) · [../../04-media.md](../../04-media.md)

**Goal:** **God is Simple** (SVG field + wordmark) is the **default** home hero. No ladder of `site_banner` / global `hero_poster` / event picks for home. Optional **admin override** replaces the **entire** hero. **Featured events** get a **delayed** carousel after attention time.

---

## States

```mermaid
stateDiagram-v2
  direction TB
  Default: GodIsSimple_always_first
  Delayed: Featured_carousel_after_delay
  Override: Admin_home_hero_or_hero_video

  Default --> Delayed: upcoming_is_featured_and_media
  note right of Default: 10_to_20s_on_GIS_then_carousel
  Override --> Default: clear_global_home_hero_slots
```

| State | Behavior |
|-------|----------|
| **Default** | [`home-hero-static.php`](../../../templates/partials/home-hero-static.php) — church panel with SVG **God is Simple**, field, buttons. **First paint always.** |
| **Featured** | If ≥1 event `UPCOMING` + `is_featured`: remain on God is Simple **10–20 s** (default **15 s**, config constant or env), then start [**carousel**](../../../templates/partials/home-hero-carousel.php): church slide + event slides; rotation **10 s** per slide after that ([`home-hero-carousel.js`](../../../public/assets/js/home-hero-carousel.js)). User chose **carousel through all featured**, not first-only. `prefers-reduced-motion`: no auto-advance. |
| **Admin override** | If **`media_assets`** `slot_scope=global` and `slot_key` is **`home_hero`** (image) or **`hero_video`**: **replace whole home hero** with that media (not background under SVG). Until cleared. |
| **Clear slots** | Remove override → back to God is Simple + delayed featured rules. |

**Override wins:** When global `home_hero` or `hero_video` is set, do not show God is Simple + carousel on home until cleared.

---

## Removed home fallbacks

**Do not use on home** (remove from [`public/index.php`](../../../public/index.php) preload ladder and [`home-hero-panel-media.php`](../../../templates/partials/home-hero-panel-media.php) priority chain):

- `site_banner`
- Global `hero_poster` as fallback under SVG
- Picking event media for home when global slots empty

**Event-scoped** `hero_video` / `hero_poster` remain for:

- Event detail pages
- **Featured carousel event slides** (not home fallback when override empty)

---

## Today vs target (architecture)

| Today | Target |
|-------|--------|
| If featured events exist, [`home-hero.php`](../../../templates/partials/home-hero.php) loads **carousel only** (skips static) | **Always** static GIS first; carousel after delay if featured |
| `home_hero` / video = **background** in panel under SVG | Override = **full hero replacement** |
| Fallback chain to `site_banner` | **None** |

---

## Global media slots (admin)

| `slot_key` | Home role (v2) |
|------------|----------------|
| `home_hero` | Optional **full replace** (image) — warn |
| `hero_video` | Optional **full replace** (video) — warn |
| `home_cta` | Lower CTA window image only — unrelated to top hero |
| `hero_poster` | **Not** on global home admin list (event scope only) |
| `site_banner` | **Deprecated** — remove from global list or hide |

---

## Admin warnings (implement later)

| Action | Warning (gist) |
|--------|----------------|
| Save `home_hero` | Replaces the God is Simple home hero until you clear this slot. |
| Save `hero_video` | Same — full home hero video. |
| Save `hero_poster` (event only) | Sets poster for that event’s page / carousel slide. |
| Clear slot | Restores default God is Simple hero. |

Prep note: empty global hero slots = SVG-only default; uploading is intentional replacement ([`templates/partials/admin-media-slots.php`](../../../templates/partials/admin-media-slots.php)).

---

## Featured carousel implementation notes

- Refactor [`public/index.php`](../../../public/index.php): decouple `$homeHeroCarousel` from “skip static”.
- JS: `initialDelayMs` 10000–20000 before first `advance()`; then existing 10 s interval.
- Church slide stays slide 0; events follow.

---

## Where to implement (code wave)

| Area | Files |
|------|--------|
| Home routing | [`public/index.php`](../../../public/index.php), [`templates/partials/home-hero.php`](../../../templates/partials/home-hero.php) |
| Panel media | [`templates/partials/home-hero-panel-media.php`](../../../templates/partials/home-hero-panel-media.php), override template for full-bleed admin hero |
| Carousel JS | [`public/assets/js/home-hero-carousel.js`](../../../public/assets/js/home-hero-carousel.js) |
| Admin | [`templates/partials/admin-media-slots.php`](../../../templates/partials/admin-media-slots.php), [`lib/media-admin.php`](../../../lib/media-admin.php) slot key lists |
| Clear slot | API action to delete `media_assets` row + optional `r2DeleteObject` |

---

## References

- [../../09-activities.md](../../09-activities.md)
- [../../13-media-r2/README.md](../../13-media-r2/README.md)
- [../README.md](../README.md) (framer-to-code index)