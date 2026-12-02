# Design settings

**Canonical global UI tokens:** [`design-settings.json`](design-settings.json) (versioned in git).

Edit palettes, typography, and spacing here — not per-ministry or per-page CSS files. On deploy, `lib/design.php` (IMP-17A) reads this file, validates `version`, and caches the parsed CSS fragment under file-cache key `design_tokens_json` (invalidated when this file’s `filemtime` changes).

**No Node build step.** Tokens reach the browser as SSR `<style id="design-tokens">` in `templates/header.php`. If secrets are ever required in design config, move to `private/design-settings.json` instead — P0 uses this folder for palettes only.

See [`best-practices/10-php-ui.md`](../best-practices/10-php-ui.md) §2–§3 for the full contract.

**Framer Wayfare handoff:** phased conversion plan [`handoff/00-framer-wayfare-conversion-plan.md`](handoff/00-framer-wayfare-conversion-plan.md) and package [`handoff/framer-wayfare-2026-12/`](handoff/framer-wayfare-2026-12/) (reference only — no PHP integration).