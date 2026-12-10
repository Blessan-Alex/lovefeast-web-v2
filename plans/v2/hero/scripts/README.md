# Hero truth extraction scripts

Created when an agent runs [../00-truth-extraction.md](../00-truth-extraction.md).

## Files (expected after Step 0)

| File | Role |
|------|------|
| `hero-truth-extract.mjs` | Playwright: load Framer or local PHP home; dump computed styles and rects to `../artifacts/hero-truth.json` |
| `package.json` | Dev dependency on `playwright` only (keeps PHP repo root clean) |

## CLI (convention)

```bash
cd plans/v2/hero/scripts
npm install
node hero-truth-extract.mjs --base-url http://localhost:PORT/path-to-framer-index.html
node hero-truth-extract.mjs --base-url http://localhost:8080/ --compare ../artifacts/hero-truth.json
```

Flags are implemented in Step 0; adjust as needed for your local Framer serve path.

## Extraction helpers (html-with-runtime)

From [../../best-practices/framer-html-with-runtime-traps.md](../../best-practices/framer-html-with-runtime-traps.md):

1. **SPA assertion** — After navigation, verify `document.title` and/or a page-specific `data-framer-name` before measuring (avoid auditing home twice when `serve.js` falls back).
2. **Visible-node filter** — When several elements share `data-framer-name`, pick the one with `display !== 'none'`, `visibility !== 'hidden'`, and `getBoundingClientRect().width > 0`.

## Outputs

- `../artifacts/hero-truth.json`
- `../artifacts/screenshots/framer/` or `local/` per mode

See [../artifacts/README.md](../artifacts/README.md) for schema fields.