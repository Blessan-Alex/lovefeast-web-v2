# Draft: Framer tokens → `design-settings.json`

**Do not apply to [`design-settings.json`](../../design-settings.json) without visual review.**

Love Feast uses semantic keys; Framer uses opaque UUID tokens. Proposed mapping for **Phase B** palette refresh toward Wayfare warmth:

| Framer token (role guess) | Light | Dark | `design-settings.json` key |
|---------------------------|-------|------|----------------------------|
| `3f49bacb` page background | `#faf7f0` | `#14120e` | `bgSurface` |
| `e8d0f2a0` card / band | `#fcf9f3` | `#1c1913` | `bgElevated` |
| `de6430d0` body text | `#211d16` | `#f3ecdf` | `textPrimary` |
| `8a394818` secondary text | `#bcb4a3` | `#a9a190` | `textMuted` |
| `830b6820` / burgundy family | `#570313` | `#150e10` | `brandPrimary` (candidate) |
| `a30f260b` red accent | `#b82839` | `#b82839` | optional CTA — may stay `brandSecondary` or new token |
| `5f331653` gold | `#d19617` | `#d19617` | `brandSecondary` (candidate) |
| `41e9c7a7` hairline | `#e0d6c4` | `#2f2a20` | `borderSubtle` (convert to rgba) |
| `1e065a51` on-primary text | `#fff` | `#fff` | `brandOnPrimary` |

### Current Love Feast values (for diff)

| Key | Light now | Framer light candidate |
|-----|-----------|------------------------|
| `bgSurface` | `#f7f4ef` | `#faf7f0` |
| `brandPrimary` | `#5c3d2e` (brown) | `#570313` (burgundy) — **brand decision** |

### Integration notes

- Replace Framer `@media (prefers-color-scheme: dark)` with `[data-theme="dark"]` via `lib/design.php`.
- Purified CSS must use `var(--bg-surface)` etc., not `--token-*`.
- After JSON update, bust `design_tokens_json` cache (mtime on JSON).