# Appendix — v1 playbook (14 prompts) → v2 steps

| v1 | v2 |
|----|-----|
| Prompts 0–4 (inventory + LLM HTML audits) | **Step 0** (extract) + **Step 1** (consolidated audit) |
| Prompt 5 (content/policy) | **Step 1** §5 |
| Prompt 6 (nav) | **Step 2** (+ collision slice in Step 1 §1) |
| Prompts 7–8 (spec + gap) | **Step 3** (spec + cutover; no gap doc) |
| Prompt 9 (implement) | **Step 4** |
| Prompts 10–11 (verify) | **Step 5** (automated) |
| Prompt 12 (re-export) | **Step 6** (JSON diff) |
| Prompt 13 (nav build) | **Step 7** |

## Deprecated artifact names

| Deprecated | Use instead |
|------------|-------------|
| `home-hero-framer-audit.md` | `home-hero-audit.md` |
| `home-hero-implementation-spec.md` | `home-hero-spec.md` |
| `home-hero-gap-report.md` | `home-hero-spec.md` §1 cutover |

## Legacy doc path

Monolithic playbook was [`../home-hero-replication-strategy.md`](../home-hero-replication-strategy.md) — now stub pointing to [README.md](README.md).