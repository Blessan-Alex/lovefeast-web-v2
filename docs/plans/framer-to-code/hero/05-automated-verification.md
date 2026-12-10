# Step 5 — Automated verification

> Authoritative hero playbook (promoted from read-only plans/v2/hero/05-automated-verification.md). Do not edit v2.


**Prerequisites:** [04-build.md](04-build.md) complete — or verify existing site against current `hero-truth.json`.

**Output:** `artifacts/home-hero-verification.md` + `artifacts/screenshots/local/*.png`.

---

## Agent prompt

```
Home hero replication — Step 5 (Automated verification).

Write or update plans/framer-to-code/hero/artifacts/home-hero-verification.md.

1) Extend plans/framer-to-code/hero/scripts/hero-truth-extract.mjs (or companion script) to capture the local PHP home hero at the same 8 viewports. Save crops to plans/framer-to-code/hero/artifacts/screenshots/local/{width}x{height}.png.

2) Geometry tolerance: compare normalized ratios against hero-truth.json (Framer baseline) — e.g. wordmark center offset, "is" offset relative to "G" and "Simple", visible arch apex as % of panel height, CTA gap. Fail if drift > 4px at any checked metric per viewport.

3) Stress-width checks (explicit pass/fail):
   - 1920x1080: no flat vertical edges on ground oval
   - 1440x700: primary CTAs visible above fold OR documented sign-off exception in verification doc
   - 360x740: scrollWidth <= innerWidth (no horizontal overflow)

4) Failure-mode checks:
   - JavaScript disabled: hero renders fully visible in final layout (no opacity:0 trap)
   - prefers-reduced-motion: reduce: instant final state, no motion
   - Keyboard: tab to both CTAs with visible focus-visible; single semantic <h1>; decorative letter SVGs not announced as content

5) Motion: note ~2s load choreography vs Framer (recording optional). If carousel code touched: GIS still first per plans/framer-to-code/hero/policy.md.
```

---

## Pass/fail thresholds

| Check | Criterion |
|-------|-----------|
| Geometry vs Framer | Drift **> 4px** on agreed metrics → fail |
| Ultrawide | No flat oval edges at 1920px |
| Short viewport | CTAs above fold at 1440×700 or signed exception |
| Small mobile | No horizontal overflow at 360px |
| No-JS | Hero visible, no blank sky |
| Reduced motion | Static end state |
| A11y | One h1; focusable CTAs; decorative SVGs hidden correctly |

---

## Next step

Ship, or [06-reexport-delta.md](06-reexport-delta.md) when Framer updates.