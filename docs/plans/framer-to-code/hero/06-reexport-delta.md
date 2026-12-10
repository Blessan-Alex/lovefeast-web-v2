# Step 6 — Re-export delta

> Authoritative hero playbook (promoted from read-only plans/v2/hero/06-reexport-delta.md). Do not edit v2.


**Run:** When Framer export updates.

**Output:** Regenerated `hero-truth.json`, Framer screenshots, delta block prepended to `home-hero-audit.md`, follow-up recommendation.

---

## Agent prompt

```
Home hero replication — Step 6 (Re-export Delta).

1) Re-run the Step 0 Playwright extraction script against the new Framer export to regenerate plans/framer-to-code/hero/artifacts/hero-truth.json and Framer screenshots.
2) Run git diff on hero-truth.json and compare SVG asset hashes under public/assets/images/hero/ and Framer export assets.
3) Output a compact Delta table (changed layers, breakpoints, computed values, appear physics, or assets) and prepend it to home-hero-audit.md with date and export ID.
4) Recommend the minimum required follow-up: asset swap only | CSS tweak | motion tweak | full Step 3–5 cycle. Do not re-audit unchanged sections.
```

---

## Minimum follow-up guide

| Delta type | Typical action |
|------------|----------------|
| Asset swap only | Replace SVGs + step 5 spot check |
| Computed layout / breakpoints | Step 3 §3 update + steps 4–5 |
| Appear physics / IDs | Spec §5 + motion CSS + step 5 |
| Layer tree / clip model | Full steps 3–5 |

---

## Next step

Per recommendation — often [03-spec-and-cutover.md](03-spec-and-cutover.md) or [00-truth-extraction.md](00-truth-extraction.md) only.