# Step 2 — Nav deep audit (optional)

> Authoritative hero playbook (promoted from read-only plans/v2/hero/02-nav-deep-audit.md). Do not edit v2.

> Sibling wave (site nav); **not** part of home-hero Definition of Done (steps 00–06 + policy).


**Goal:** Full header/nav behavior. Step 1 only captured the **collision envelope** in `home-hero-audit.md` §1.

**Prerequisites:** Step 0 (`hero-truth.json`). Recommended before step 3 if sticky nav affects hero padding.

**Output:** `artifacts/home-nav-framer-audit.md`. No header PHP/CSS edits (implementation is step 7 only).

---

## Agent prompt

```
Home hero replication — Step 2 (Nav deep audit).

Create or update plans/framer-to-code/hero/artifacts/home-nav-framer-audit.md.

Use hero-truth.json layers for the Framer nav wrapper plus Playwright/DOM inspection at the same 8 viewports where nav is visible.

Checklist:
- Layer tree: wrap, pill, logo, links, CTA, mobile trigger.
- Breakpoint visibility (hidden-* or variant classes).
- Position: fixed/sticky, offsets, blur, border, safe-area.
- Mobile menu: dialog/drawer, focus trap, ARIA.
- Compare to templates/header.php and site nav CSS in public/assets/css/site.css.
- Connect button, active link, scroll/sticky behavior.
- Stacking context vs hero panel (z-index interaction with collision envelope from home-hero-audit.md §1).

Nav implementation is Step 7 only — no header PHP/CSS edits in this prompt.
```

---

## Next step

[03-spec-and-cutover.md](03-spec-and-cutover.md) or [07-nav-build.md](07-nav-build.md) after user requests nav IMP.