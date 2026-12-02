# Motion inventory (Framer → Love Feast)

Target implementation: [`css-purified/motion-keyframes.css`](../css-purified/motion-keyframes.css) + optional future `public/assets/js/motion.js` (IntersectionObserver). **No Framer scripts.**

| Layer (`data-framer-name`) | Appear id | Initial state | Pages | PHP target | CSS / JS plan | Reduced motion |
|----------------------------|-----------|---------------|-------|------------|---------------|----------------|
| Field | `1fcpg9w` | `opacity:0.001; translateY(150px)` | Home hero | `public/index.php` | Keyframes + `.is-in-view` on hero band | Show final state, no translate |
| Hero → Photo Panel | — | Image cover | Home, destination templates | Hero partials | `object-fit: cover`; optional parallax **off** by default | Static image |
| Nav Wrap / Nav Pill | — | Sticky pill, backdrop blur | All | `templates/header.php` | `css-purified/nav-pill.css` | Same layout, no transition |
| Destination Hero | — | Full-bleed photo | `activities_*`, `trips_*` | activities/events detail | Cloudinary hero + `hero.css` | Static |
| Card grids | — | Hover lift (in hydrated CSS) | activities, trips, journal | cards partials | `card-grid.css` `:hover` + `@media (prefers-reduced-motion)` | No transform on hover |
| Lenis scroll | — | `html.lenis` | All | — | **Skip** — native scroll | — |
| Page appear bundle | `__framer__appearAnimationsContent` | JS hydration | All | — | **Do not port** | — |

## Documenting new motions

When enriching `reference/pages/*.md`, add rows here with:

1. Framer layer name  
2. Duration / easing (measure in DevTools or Framer)  
3. Breakpoint behavior (810 / 1200 / 1440)  
4. PHP template hook class name proposal (e.g. `.lf-hero-field`)