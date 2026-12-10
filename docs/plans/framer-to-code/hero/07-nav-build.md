# Step 7 — Nav build wave

> Authoritative hero playbook (promoted from read-only plans/v2/hero/07-nav-build.md). Do not edit v2.

> Sibling wave (site nav); **not** part of home-hero Definition of Done (steps 00–06 + policy).


**Prerequisites:** `artifacts/home-nav-framer-audit.md` complete; user requests nav IMP.

**Output:** Nav code in `templates/header.php` and site CSS; optional `artifacts/home-nav-verification.md`.

---

## Agent prompt

```
Home hero replication — Step 7 (Nav build wave).

Using plans/framer-to-code/hero/artifacts/home-nav-framer-audit.md and hero collision envelope from home-hero-audit.md §1, implement nav in templates/header.php and site nav CSS only.

Mirror the lean loop: optional nav-spec snippet in artifacts/home-nav-framer-audit.md (KEEP/REPLACE/DELETE), build, then Playwright/screenshot verification at 8 viewports for nav-specific checks (focus trap, mobile menu, sticky offset).

Do not refactor hero unless collision envelope requires a padding tweak documented in home-hero-spec.md divergences.
```