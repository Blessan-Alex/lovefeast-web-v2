# Trips → Events (layout adaptation)

Framer **trips** pages map to Love Feast **events** (`events` table, `public/events/`).

## List (`subpages/trips.html` → `/events`)

| Framer UI block | PHP / DB |
|-----------------|----------|
| Trip card (image, title, dates) | `events.title`, `event_date`, `status`, featured image via `media_assets` or description |
| Filters / categories | Optional query; not in Framer export |
| CTA to detail | `/events/{slug}` |

## Detail (`subpages/trips_*.html` → `/events/{slug}`)

| Framer UI block | PHP / DB |
|-----------------|----------|
| Hero photo panel | Event hero slot / Cloudinary |
| Itinerary body | `events.description` (HTML sanitized) |
| Sidebar meta | `event_date`, `location`, `is_registration_open` |
| Book CTA | Link to registration on same slug or home form with `eventId` |

## Trip files (11)

- `trips_amalfi-coast-by-foot-and-ferry.html`
- `trips_cyclades-island-hopping.html`
- `trips_iceland-ring-road.html`
- `trips_kyoto-to-tokyo.html`
- `trips_morocco-marrakech-atlas-sahara.html`
- `trips_nakasendo-walk.html`
- `trips_northern-lights-long-weekend.html`
- `trips_patagonia-w-trek.html`
- `trips_peru-inca-trail.html`
- `trips_serengeti-and-ngorongoro-safari.html`
- `trips_tuscany-table.html`
- `trips_zanzibar-slow-week.html`

**Do not** insert Framer trip titles into `sql/seed.sql` without product approval.