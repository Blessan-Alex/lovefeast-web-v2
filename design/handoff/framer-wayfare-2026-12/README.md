# Framer Wayfare handoff package (2026-12)

Conversion playbook: [`../00-framer-wayfare-conversion-plan.md`](../00-framer-wayfare-conversion-plan.md)

## Preview source export

```powershell
cd ..\..\framer-renewed-party-523768-swift-bundle-pwjf
node serve.js -p 3000 --open
```

## Package contents

| Path | Purpose |
|------|---------|
| `tokens/` | Palette, breakpoints, mapping to `design-settings.json` |
| `assets/brand/` | Sun logo SVGs (verbatim from export) |
| `css-purified/` | Semantic CSS stubs for integration |
| `reference/pages/` | Per-route layout + motion notes |
| `data-adaptation/` | Framer → PHP/DB mapping |
| `needs-work/` | Photos policy + Agent prompts |
| `exclude/` | What must never land in `public/` |

**No PHP integration** in this folder—reference and purified assets only.