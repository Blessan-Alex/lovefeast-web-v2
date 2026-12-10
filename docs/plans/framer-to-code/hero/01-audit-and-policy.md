# Step 1 — Hero audit and policy alignment

> Authoritative hero playbook (promoted from read-only plans/v2/hero/01-audit-and-policy.md). Do not edit v2.


**Prerequisites:** [00-truth-extraction.md](00-truth-extraction.md) complete (`artifacts/hero-truth.json` exists).

**Hard stop:** End the agent turn after this step. Wait for **user approval** of audit **§3** (fluid/stress fixes) and **§5** (policy notes) before [03-spec-and-cutover.md](03-spec-and-cutover.md). Optional [02-nav-deep-audit.md](02-nav-deep-audit.md) may run before step 3.

**Output:** Complete `artifacts/home-hero-audit.md` §1–§5.

---

## Agent prompt

```
Home hero replication — Step 1 (Hero Audit & Policy Fit).

Using plans/framer-to-code/hero/artifacts/hero-truth.json and the Framer bundle, complete plans/framer-to-code/hero/artifacts/home-hero-audit.md with these exact sections:

§1 Layer tree, clipping chain & coordinate anchors
- Exact z-order stack and every node applying overflow: hidden/clip.
- Identify the true positioning anchor for every absolutely positioned piece (e.g., is "is" anchored to the wordmark box or the panel?). Flag any Framer rule that relies on a fixed 1440px artboard and will drift on 1920px or 1280px screens.
- Nav collision envelope only: record the real PHP header/nav pill height, top offset, and z-index so hero top padding and stacking context never collide with it. (Full nav behavior stays in Step 2.)

§2 SVG & visual asset matrix
- Table: logical name | Framer source & viewBox | rendered size per canonical width | local file under public/assets/images/hero/ | parity issues (viewBox mismatch, hardcoded attributes, unused files, SVG ID collision risk, preserveAspectRatio).
- Confirm whether the ground oval clips cleanly at 1920px or needs SVG scaling / wider viewBox / CSS aspect logic.

§3 Responsive rules (Canonical + Stress widths)
- Breakpoint table sourced from hero-truth.json.
- Explicitly flag every failure observed at the 4 stress widths (1920x1080, 1440x700, 1024x768, 360x740) and specify the fluid rule or clamp() boundary required to prevent edge exposure, letter clipping, or below-the-fold CTAs.

§4 Motion, spring physics & initial paint
- Table of hero appear animations: logical layer | initial transform/opacity | delay | Framer spring (stiffness, damping, mass) | target CSS linear() curve + cubic-bezier fallback.
- Specify initial-paint safety: how to avoid blank hero / LCP penalty if JS is delayed or disabled, plus prefers-reduced-motion behavior.
- Interactive states: CTA hover, active, focus-visible.

§5 Content, semantics & v2 policy alignment
- Cross-check against plans/framer-to-code/hero/policy.md (default SVG-only church panel, no background cover media, admin override boundary, carousel slide 1 parity).
- Accessible heading strategy (semantic h1 vs aria-hidden decorative SVGs).

Do not proceed to Step 3 or edit product code until the user approves §3 and §5.
```

---

## Next step (after approval)

[03-spec-and-cutover.md](03-spec-and-cutover.md) — or [02-nav-deep-audit.md](02-nav-deep-audit.md) first if nav matters for padding.