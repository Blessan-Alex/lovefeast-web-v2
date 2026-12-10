# Love Feast v2 — product plans

v2 documents are **policy and target behavior** ahead of implementation waves. They supersede details in older IMP docs ([`04-media.md`](../04-media.md) Part 3, etc.) where noted.

**Media rule:** Cloudflare = **object storage only** — [original-bytes-policy.md](original-bytes-policy.md) (full: [cloudflare/09-original-bytes-policy.md](cloudflare/09-original-bytes-policy.md)). No compression or re-crop in admin, PHP, or Cloudflare image features; church compresses **before** upload.

## Reading order

| Doc | Topic |
|-----|--------|
| [best-practices/framer-to-production.md](best-practices/framer-to-production.md) | **Framer → PHP:** spec not code; tokens, fluid layout, Adobe Fonts, DoD |
| [best-practices/adobe-fonts-typography.md](best-practices/adobe-fonts-typography.md) | **Typography:** Adobe Fonts licensing, `swap`, kits — not self-hosted Framer WOFF2 |
| [best-practices/framer-html-with-runtime-traps.md](best-practices/framer-html-with-runtime-traps.md) | **html-with-runtime export:** nine conversion rules (ignore trips/journal, Playwright traps) |
| [original-bytes-policy.md](original-bytes-policy.md) | **R2 = originals only** (no app/edge compression) |
| [cloudflare/README.md](cloudflare/README.md) | **Media (R2):** start [00 from scratch](cloudflare/00-from-scratch.md), then [01](cloudflare/01-dashboard-and-env.md)–[09](cloudflare/09-original-bytes-policy.md) |
| [activities-internal-rename.md](activities-internal-rename.md) | DB/code: `ministries` → `activities` + R2 `presetKey: activities` |
| [activities-naming.md](activities-naming.md) | Short pointer to internal rename + public language |
| [hero/README.md](hero/README.md) | **Home hero:** Framer replication steps 00–07 + Playwright `hero-truth.json` |
| [hero/policy.md](hero/policy.md) | GIS default; delayed featured carousel; no home fallback ladder |
| [membership-and-event-registrations.md](membership-and-event-registrations.md) | Membership book vs event registrants (target schema) |

**v2 media authority:** [cloudflare/](cloudflare/README.md) only (Cloudinary docs removed).

## Suggested implementation order

1. Maintain v2 docs.
2. **Cloudflare R2:** dashboard [00-from-scratch](cloudflare/00-from-scratch.md) → IMP Waves 1–5 in [06-file-touchpoints-and-waves.md](cloudflare/06-file-touchpoints-and-waves.md) (`lib/r2.php`, `sign-r2.php`, admin PUT, `r2PublicUrl()`).
3. **Activities internal rename:** [activities-internal-rename.md](activities-internal-rename.md) + `sql/002_activities_rename.sql` in same branch as R2 `activities` preset.
4. **Home hero:** [hero/policy.md](hero/policy.md) then [hero/00-truth-extraction.md](hero/00-truth-extraction.md) → step 5 verify.

Code changes only in explicit IMP waves; see “Where to implement” in each doc.