# Framer export → Love Feast production stack

Section-by-section **implementation playbooks** for porting Framer static exports into the Love Feast **SSR PHP** app: **vanilla CSS** (`tokens.css`, `site.css`, `motion.css`), **vanilla JS** (progressive enhancement), **`design/design-settings.json`** + **`lib/design.php`**, and media per [`../04-media.md`](../04-media.md) / [`../13-media-r2/`](../13-media-r2/).

Framer bundles at **repo root** (e.g. `framer-*-bundle/`) are **read-only spec sources** for Playwright truth extraction — never shipped as production URLs or runtime in `public/`.

Global porting rules: [`../../best-practices/14-framer-to-production.md`](../../best-practices/14-framer-to-production.md). Bundle traps: [`../../best-practices/15-framer-html-with-runtime-traps.md`](../../best-practices/15-framer-html-with-runtime-traps.md). Typography: [`../../best-practices/13-adobe-fonts-typography.md`](../../best-practices/13-adobe-fonts-typography.md).

**Read-only archive:** `plans/v2/**` — do not edit; promoted content lives under this folder.

---

## Conflict order

When docs disagree, resolve in this order:

1. [`TECH-STACK.md`](../../TECH-STACK.md) / [`../TECH-STACK.md`](../TECH-STACK.md)
2. [`../00-architecture.md`](../00-architecture.md)
3. **`plans/framer-to-code/<pack>/`** (section playbook)
4. [`../04-media.md`](../04-media.md) + [`../13-media-r2/`](../13-media-r2/) (bytes / delivery)
5. IMP UI waves — [`../00-implementation-waves-php.md`](../00-implementation-waves-php.md) (IMP-17A–D)

---

## Packs

| Pack | Scope | Path | Status |
|------|--------|------|--------|
| **Home hero** | GIS (“God is Simple”), carousel, hero media slots, related partials | [hero/README.md](hero/README.md) | Promoted from `plans/v2/hero/` |
| Activities hub | TBD | `activities-hub/` | Stub — no steps yet |
| Event card | TBD | `event-card/` | Stub — no steps yet |
| Footer | TBD | `footer/` | Stub — no steps yet |

---

## Home hero (current)

**Definition of Done:** steps **00–06** + [hero/policy.md](hero/policy.md). Nav steps **02** / **07** are optional sibling waves (site header), not part of hero DOD unless explicitly scoped.

**Canonical generated artifacts:** `plans/framer-to-code/hero/artifacts/` — see [hero/artifacts/README.md](hero/artifacts/README.md).