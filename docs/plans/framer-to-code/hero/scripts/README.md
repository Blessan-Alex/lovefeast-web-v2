# Hero truth extraction scripts

> Authoritative hero playbook (promoted from read-only plans/v2/hero/scripts/README.md). Do not edit v2.


Created when an agent runs [../00-truth-extraction.md](../00-truth-extraction.md). Framer bundle serve path: [export discovery table](../00-truth-extraction.md#framer-export-discovery-this-repo).

## Files (expected after Step 0)

| File | Role |
|------|------|
| `hero-truth-extract.mjs` | Playwright: load Framer or local PHP home; dump computed styles and rects to `../artifacts/hero-truth.json` |
| `package.json` | Dev dependency on `playwright` only (keeps PHP repo root clean) |

## CLI (convention)

Serve the read-only Framer export (example for this repo):

```bash
cd framer-wayfarer-lf
node serve.js
# default: http://127.0.0.1:3000/
```

Then extract (after `hero-truth-extract.mjs` exists from Step 0):

```bash
cd plans/framer-to-code/hero/scripts
npm install
node hero-truth-extract.mjs --base-url http://127.0.0.1:3000/
node hero-truth-extract.mjs --base-url http://localhost:8080/ --compare ../artifacts/hero-truth.json
```

The second command uses the local PHP home once GIS hero is wired; Framer-first runs use the bundle URL above. Flags are implemented in Step 0; adjust if the bundle folder or port changes.

## Extraction helpers (html-with-runtime)

From [../../../../best-practices/15-framer-html-with-runtime-traps.md](../../../../best-practices/15-framer-html-with-runtime-traps.md):

1. **SPA assertion** — After navigation, verify `document.title` and/or a page-specific `data-framer-name` before measuring (avoid auditing home twice when `serve.js` falls back).
2. **Visible-node filter** — When several elements share `data-framer-name`, pick the one with `display !== 'none'`, `visibility !== 'hidden'`, and `getBoundingClientRect().width > 0`.

## Outputs

- `../artifacts/hero-truth.json`
- `../artifacts/screenshots/framer/` or `local/` per mode

See [../artifacts/README.md](../artifacts/README.md) for schema fields.