# Journal → Resources (layout adaptation)

Framer **journal** maps to Love Feast **resources** (`resources` table).

## Hub (`subpages/journal.html` → `/resources`)

| Framer block | DB fields |
|--------------|-----------|
| Post card grid | `title`, `excerpt`, `cover_public_id`, `type`, `published_at`, `status=PUBLISHED` |
| Type tabs | `type` ENUM: `BLOG`, `TESTIMONY`, `ARTICLE`, etc. |

## Detail (`subpages/journal_*.html` → `/resources/{slug}`)

| Framer block | DB fields |
|--------------|-----------|
| Article hero | `cover_public_id` |
| Body | `content` MEDIUMTEXT (`lib/sanitize.php`) |
| Meta line | `published_at`, `type` |

## Journal article files (6)

- `journal_amalfi-coast-without-a-car.html`
- `journal_best-time-to-visit-japan.html`
- `journal_how-we-pick-guides.html`
- `journal_packing-for-patagonia.html`
- `journal_small-group-or-tailor-made.html`
- `journal_what-a-safari-day-looks-like.html`

Use layout only; replace all travel copy with church resources content.