# Agent prompt: home hero motion

```text
Context: Love Feast PHP (IMP-17B). Reference: design/handoff/framer-wayfare-2026-12/reference/pages/home.md
and reference/motion-inventory.md (Field, appear id 1fcpg9w).

Task: Propose CSS + optional motion.js using IntersectionObserver (.is-in-view), prefers-reduced-motion,
semantic tokens only (var(--bg-surface), etc.). Use css-purified/motion-keyframes.css as starting point.

Output: patch plan for public/assets/css/site.css and components.css — no React, no new routes, one <h1> on home.
Do not integrate until approved.
```