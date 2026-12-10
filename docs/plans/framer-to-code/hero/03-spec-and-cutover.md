# Step 3 — Spec and cutover plan

> Authoritative hero playbook (promoted from read-only plans/v2/hero/03-spec-and-cutover.md). Do not edit v2.


**Prerequisites:** User approved [01-audit-and-policy.md](01-audit-and-policy.md). Optional [02-nav-deep-audit.md](02-nav-deep-audit.md) if nav affects spec.

**Hard stop:** End turn after this step. Wait for **user approval** of cutover and **intentional divergences** before [04-build.md](04-build.md).

**Output:** `artifacts/home-hero-spec.md`. No separate gap-report file (cutover replaces gap analysis).

---

## Agent prompt

```
Home hero replication — Step 3 (Implementation Spec & Cutover Plan).

Using plans/framer-to-code/hero/artifacts/home-hero-audit.md and current PHP/CSS/JS files, write plans/framer-to-code/hero/artifacts/home-hero-spec.md. No code edits yet.

Include:
1) Cutover strategy: declare explicitly for each existing hero partial, CSS rule block, JS hook, and SVG file whether it is KEEP, REPLACE, or DELETE (avoid a line-by-line diff of legacy CSS slated for deletion).
2) DOM & PHP partial contract: exact partial tree, how default GIS stays clean per plans/framer-to-code/hero/policy.md, and how admin override / carousel wrap it without polluting default markup.
3) CSS architecture: scoped class prefix, discrete @media blocks matching Framer first, followed by targeted stress-width overrides (ultrawide arch handling, short-viewport height caps, wordmark-anchored absolute positioning).
4) Asset & performance decisions: <img> vs inline SVG per asset (justified by LCP, caching, and animation needs), explicit width/height attributes for zero CLS, and SVG cleanup actions.
5) Motion implementation: exact CSS keyframes using linear() springs (with cubic-bezier fallback), progressive-enhancement trigger so content is visible without JS, and reduced-motion override.
6) Intentional divergences log: every deliberate departure from Framer (full-bleed width, sticky header clearance, fluid safeguards) with rationale.

Do not proceed to Step 4 until the user approves this spec.
```

---

## Next step (after approval)

[04-build.md](04-build.md)