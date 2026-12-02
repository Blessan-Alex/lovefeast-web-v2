# Self-hosted web fonts (IMP-17A scaffold)

Drop **`.woff2`** files here at design handoff. Names must match [`design/design-settings.json`](../../design/design-settings.json):

| File | JSON key |
|------|----------|
| `LoveFeastDisplay.woff2` | `typography.fontDisplay` |
| `LoveFeastSans.woff2` | `typography.fontSans` |

`public/assets/css/tokens.css` declares `@font-face` for these paths. Until files exist, the site uses the `system-ui` fallback stack.

Do not commit fonts from third-party bundles (e.g. Framer exports) without license review.