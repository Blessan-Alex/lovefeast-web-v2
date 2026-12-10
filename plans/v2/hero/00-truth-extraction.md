# Step 0 — Truth extraction (Playwright)

**Run:** First, and again whenever the Framer export changes (also step 1 of [06-reexport-delta.md](06-reexport-delta.md)).

**Prerequisites:** None. Follow [../best-practices/framer-to-production.md](../best-practices/framer-to-production.md) §0 and [../best-practices/framer-html-with-runtime-traps.md](../best-practices/framer-html-with-runtime-traps.md) (read-only export; **SPA route assertion** and **visible-node filter** before measuring). Playwright captures **Framer export** fonts; production ships **Adobe Fonts** kits per [../best-practices/adobe-fonts-typography.md](../best-practices/adobe-fonts-typography.md). **Do not** edit product PHP/CSS/JS yet.

**Outputs:** `artifacts/hero-truth.json`, `artifacts/screenshots/framer/*.png`, inventory header in `artifacts/home-hero-audit.md`, `scripts/hero-truth-extract.mjs` (reused in steps 5–6).

---

## Viewports (8)

| Group | Size |
|-------|------|
| Canonical (Framer) | 1440×900, 1200×820, 810×900, 390×844 |
| Stress (production) | 1920×1080, 1440×700, 1024×768, 360×740 |

---

## Agent prompt

Copy everything inside the fence to the agent:

```
Home hero replication — Step 0 (Discovery & Truth Extraction).

Do not edit product PHP/CSS/JS yet.

1) Inventory the current Framer static export (entry HTML, serve command, export id) and all local PHP/CSS/JS/SVG files that render or style the home hero and site header. Document this at the top of plans/v2/hero/artifacts/home-hero-audit.md.

2) Write and run a Node/Playwright inspection script at plans/v2/hero/scripts/hero-truth-extract.mjs against the locally served Framer bundle at 8 viewports:
   - Canonical Framer widths: 1440x900, 1200x820, 810x900, 390x844
   - Stress widths: 1920x1080 (ultrawide), 1440x700 (short laptop), 1024x768 (tablet gap), 360x740 (small mobile)
   - After each navigation: assert home loaded (e.g. document.title and/or presence of data-framer-name="Hero") so serve.js SPA fallback did not silently return index.html for a bad URL.
   - When multiple nodes share the same data-framer-name (breakpoint clones), use only the visible one: display !== none, visibility !== hidden, getBoundingClientRect().width > 0 (see framer-html-with-runtime-traps.md Rule 3).

3) For every hero layer (identified via data-framer-name inside the hero/photo panel plus the floating nav wrapper), extract into plans/v2/hero/artifacts/hero-truth.json:
   - DOM hierarchy, z-index, overflow/clip, position, and exact containing-block ancestor (nearest positioned parent)
   - Computed styles (width, height, padding, gap, insets, transform, transformOrigin, background, opacity)
   - Bounding boxes (getBoundingClientRect relative to hero panel AND relative to wordmark container)
   - Every SVG/image source (img[src] and computed background-image data:image/svg+xml where relevant — traps Rule 6), intrinsic viewBox, naturalWidth/Height vs rendered width/height, and preserveAspectRatio
   - Full parsed JSON from #__framer__appearAnimationsContent filtered to hero layers only

4) Save cropped hero screenshots per viewport to plans/v2/hero/artifacts/screenshots/framer/{width}x{height}.png (after appear animations settle).

5) Prefer self-contained deps: plans/v2/hero/scripts/package.json with playwright. Script should accept --base-url for Framer vs local (compare mode added in step 5).
```

---

## Script contract

See [scripts/README.md](scripts/README.md) and [README.md](README.md#artifacts).

Required behaviors (implement in `hero-truth-extract.mjs`):

1. **Route assertion** — After `goto`, fail fast unless the expected page marker exists (`Hero` on home, etc.).
2. **Visible `data-framer-name` filter** — Never read geometry from `.hidden-*` breakpoint duplicates.
3. **Optional** — Inventory `data:image/svg+xml` backgrounds for brand asset extraction (traps Rule 6).

---

## Next step

[01-audit-and-policy.md](01-audit-and-policy.md)