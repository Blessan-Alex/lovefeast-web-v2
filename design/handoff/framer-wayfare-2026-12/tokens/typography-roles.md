# Typography roles (Framer export)

**Fonts in export:** Inter / Inter Display (291 `.woff2` shards) — **not copied** to Love Feast.

| Layer / usage (Framer) | Suggested Love Feast role | `design-settings.json` |
|------------------------|---------------------------|-------------------------|
| Hero H1 | Display | `typography.fontDisplay` → `LoveFeastDisplay` |
| Nav links, body, cards | Sans | `typography.fontSans` → `LoveFeastSans` |
| Eyebrow / labels | Sans, uppercase tracking | `typography.scale.textBody` or new utility in `tokens.css` |
| Section H2 | Display or sans bold | `typography.scale.textSection` |

### Scale reference (keep Love Feast clamps unless design approves Framer px)

Framer uses calculated `var(--framer-font-size)` per breakpoint. Map visually to:

- `textHero`: hero headlines
- `textSection`: section titles
- `textBody`: paragraphs, nav

**Action:** When display/sans `.woff2` files arrive, update [`public/assets/fonts/README.md`](../../../public/assets/fonts/README.md) only — never commit Inter from this bundle.