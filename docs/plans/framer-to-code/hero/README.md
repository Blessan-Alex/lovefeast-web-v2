# Home hero — Framer replication playbook

> Authoritative hero playbook (promoted from read-only plans/v2/hero/README.md). Do not edit v2.


Step-by-step process for rebuilding the **God is Simple** hero from a Framer reference. Playbook markdown stays stable; volatile measurements live in [artifacts/](artifacts/) — especially **`hero-truth.json`** from Playwright.

**Product policy** (behavior, carousel, admin override): [policy.md](policy.md).  
**Visual replication** (layout, motion, verification): steps **00–07** below.

---

## When to use

- Rebuilding or resetting the GIS hero from Framer.
- After a new Framer export or design change.
- Before hero PHP/CSS edits: run **[00](00-truth-extraction.md)** → **[01](01-audit-and-policy.md)**, get sign-off, then **[03](03-spec-and-cutover.md)** before **[04](04-build.md)**.

---

## Step index

| Step | File | Summary |
|------|------|---------|
| 0 | [00-truth-extraction.md](00-truth-extraction.md) | Inventory + Playwright → `hero-truth.json` + Framer screenshots ([export discovery](00-truth-extraction.md#framer-export-discovery-this-repo)) |
| 1 | [01-audit-and-policy.md](01-audit-and-policy.md) | `home-hero-audit.md` §1–§5 — **STOP for approval** |
| 2 | [02-nav-deep-audit.md](02-nav-deep-audit.md) | Optional full nav audit |
| 3 | [03-spec-and-cutover.md](03-spec-and-cutover.md) | `home-hero-spec.md` KEEP/REPLACE/DELETE — **STOP for approval** |
| 4 | [04-build.md](04-build.md) | Implement from spec |
| 5 | [05-automated-verification.md](05-automated-verification.md) | Geometry, stress widths, no-JS, a11y |
| 6 | [06-reexport-delta.md](06-reexport-delta.md) | Framer re-export: JSON diff + minimum follow-up |
| 7 | [07-nav-build.md](07-nav-build.md) | Nav implementation wave (separate) |

[Appendix: v1 fourteen-prompt mapping](appendix-v1-fourteen-prompts.md)

---

## Principles

1. **Ground truth from the browser** — Numbers from **`artifacts/hero-truth.json`** (`getComputedStyle` / `getBoundingClientRect`), not LLM parsing of minified Framer HTML.
2. **Canonical + stress viewports** — **1440×900, 1200×820, 810×900, 390×844** plus **1920×1080, 1440×700, 1024×768, 360×740**.
3. **Coordinate anchors** — Record **containing block** for every absolute piece; flag fixed-artboard rules that drift on ultrawide or in-between widths.
4. **Breakpoints first, fluid safeguards second** — Match Framer `@media` first; add `clamp()` / max-height / arch rules only where stress widths fail in truth JSON.
5. **Separate animated pieces** — Wordmark parts and ground shape stay separate unless product merges them.
6. **Policy boundary** — Framer = look/motion; [policy.md](policy.md) = GIS default, override, carousel timing, media slots.
7. **CSS-first paint / LCP** — Hero visible without JS; motion enhances. Document in audit §4 and spec §5.
8. **Motion** — CSS **`linear()`** approximating Framer springs + **`cubic-bezier` fallback**; JS must not gate visibility.
9. **Approval gates** — Agent **stops** after **step 1** (§3 fluid/stress + §5 policy) and after **step 3** (cutover + divergences) before **step 4**.
10. **Done = measured** — Step 5 uses automated geometry and failure-mode checks, not screenshots alone.

Volatile pixel values belong in **`hero-truth.json`** and audit artifacts — step 0 **writes** truth JSON immediately (do not forbid numbers in step 0; forbid freezing them in these playbook files).

---

## Workflow

```mermaid
flowchart TB
  P0[Step_00_Extract_truth_JSON]
  P1[Step_01_Audit_and_policy]
  gate1{User_approval}
  P2[Step_02_Nav_deep_audit]
  P3[Step_03_Spec_and_cutover]
  gate2{User_approval}
  P4[Step_04_Build_hero]
  P5[Step_05_Automated_verify]
  P6[Step_06_Reexport_delta]
  P7[Step_07_Nav_build]
  P0 --> P1 --> gate1
  gate1 --> P3
  P2 -.->|optional_before_03| P3
  P3 --> gate2 --> P4 --> P5
  P5 -->|Framer_update| P6
  P6 -->|minimum_followup| P3
  P2 --> P7
```

---

## Artifacts

**Canonical path:** `plans/framer-to-code/hero/artifacts/` (truth JSON, audit/spec/verification, screenshots). Not under `public/` or `design/reference/` unless architecture explicitly moves them later.

See [artifacts/README.md](artifacts/README.md).

| File | Created by | Purpose |
|------|------------|---------|
| `artifacts/hero-truth.json` | Step 0 | Computed styles, rects, SVG metadata, appear JSON (8 viewports) |
| `artifacts/screenshots/framer/{width}x{height}.png` | Step 0 | Cropped Framer hero baselines |
| `artifacts/screenshots/local/{width}x{height}.png` | Step 5 | Same crops for PHP home |
| `scripts/hero-truth-extract.mjs` | Step 0 | Playwright extractor; `--base-url`; compare in step 5 |
| `artifacts/home-hero-audit.md` | Step 1; delta from 6 | Layers, assets, responsive, motion, policy |
| `artifacts/home-nav-framer-audit.md` | Step 2 | Full nav behavior |
| `artifacts/home-hero-spec.md` | Step 3 | Cutover, DOM, CSS, motion, divergences |
| `artifacts/home-hero-verification.md` | Step 5 | Pass/fail report |

**Extractor contract** (detail in [00-truth-extraction.md](00-truth-extraction.md)):

- Self-contained: `scripts/package.json` with `playwright`.
- Discover layers via `data-framer-name` + documented fallbacks.
- Wait for appear animations to settle.
- JSON: `extractVersion`, `exportId`, `baseUrl`, `viewports[]`, `layers[]` with `framerName`, `containingBlockSelector`, `computed`, `rects`, `media`, `appear`.

---

## What this folder does not contain

- Frozen pixel tables or Framer class hashes.
- A fixed Framer bundle path (step 0 discovers it).
- Full text of [policy.md](policy.md) (read that file for product rules).

---

## Related

| Doc | Role |
|-----|------|
| [policy.md](policy.md) | GIS default, carousel, admin override |
| [../../../best-practices/14-framer-to-production.md](../../../best-practices/14-framer-to-production.md) | **Global Framer porting rules** — this playbook is §8 loop + steps 00–07 |
| [../README.md](../README.md) | Framer-to-code pack index |
| [../../13-media-r2/README.md](../../13-media-r2/README.md) | R2 delivery; override media bytes |
| [../../04-media.md](../../04-media.md) | Crew pipeline + slot overview |