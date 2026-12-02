# Excluded from handoff / production

Do **not** copy these paths from `framer-renewed-party-523768-swift-bundle-pwjf/` into `public/` or `design/handoff` (except as archived pointer).

| Path | ~Count | Reason |
|------|--------|--------|
| `scripts/vendor/**` | 351+ | React, Framer, Motion runtime |
| `assets/fonts/Inter*.woff2` | 291 | Wrong font family; license; use LoveFeast woff2 |
| `styles/editorbar*.css` | 2 | Framer editor UI |
| `subpages/*.html`, `index.html` | 34 | Wrong IA, hydration, forms — use `reference/pages/` |
| `package.json`, `serve.js` | — | Node preview only; keep in source bundle |
| `assets/images/*.jpg` (default) | ~170+ | Travel stock — Cloudinary in prod |
| `assets/images/checkerboard-*`, `cursor-*` | 5 | Dev/tooling chrome |

Source bundle remains at path in [`SOURCE.txt`](../SOURCE.txt) for visual comparison.