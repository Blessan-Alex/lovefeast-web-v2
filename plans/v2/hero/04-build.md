# Step 4 — Build hero

**Prerequisites:** User approved [03-spec-and-cutover.md](03-spec-and-cutover.md).

**Output:** Product code changes per `artifacts/home-hero-spec.md`.

---

## Agent prompt

```
Home hero replication — Step 4 (Build hero).

Follow plans/v2/hero/artifacts/home-hero-spec.md only.

Scope: church/static GIS panel partials, hero CSS block, motion hero section, assets per spec §4.
- Honor KEEP/REPLACE/DELETE; remove obsolete hero CSS after Step 5 is planned.
- Do not change carousel/admin policy unless spec explicitly includes it.
- Do not implement nav unless I request Step 7.

Minimal focused diff. Run linter on edited files. Append a short implementation changelog to home-hero-spec.md or suggest commit message.
```

---

## Next step

[05-automated-verification.md](05-automated-verification.md)