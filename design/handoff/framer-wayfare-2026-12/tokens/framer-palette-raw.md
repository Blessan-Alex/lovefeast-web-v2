# Framer color tokens (extracted from `index.html`)

Source: `body` custom properties in inline SSR CSS, lines ~116–118 of bundle `index.html`.

## Light (`body`, default)

```css
body {
  --token-3f49bacb-d606-4be2-bd77-f977e69c6d72: #faf7f0; /* page bg */
  --token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3: #fcf9f3; /* elevated surface */
  --token-d86c3702-1f5c-4488-88c9-ae6413789ba9: #ece3d3; /* secondary surface */
  --token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8: #211d16; /* primary text */
  --token-830b6820-dc70-410b-970a-963a386dec1c: #570313; /* burgundy accent */
  --token-2f512c5e-44a5-460c-a36c-42afd0e511c2: #2b020a;
  --token-68cc28b7-ae99-4cf6-b1d7-d02b4344672d: #3f382c;
  --token-45527ed2-9fc8-4af9-9ac1-741a34161f6a: #fffaf0;
  --token-8a394818-3dcd-407a-b4e6-a0caa4cfa040: #bcb4a3; /* muted */
  --token-4529fc9c-3b47-4c20-96a8-d653ae951198: #4e493f;
  --token-6b58feea-494f-49d0-add9-89738681e42f: #857e70;
  --token-41e9c7a7-1edf-4662-bae8-7dae9361c397: #e0d6c4; /* border band */
  --token-a30f260b-a7f6-442a-b350-305841a773ea: #b82839; /* red CTA */
  --token-5f331653-3f9f-4364-ba5c-bd6c0b97d912: #d19617; /* gold accent */
  --token-ded72de6-2d44-4ebc-a830-490664fb6385: #231c0a;
  --token-1e065a51-77c8-445c-ac54-38eede7e5b50: #fff;
  --token-2d1f6fb6-bab9-459d-b48f-fa931f04e319: #fcf9f3db;
}
```

## Dark (`@media (prefers-color-scheme: dark)` on `body`)

Note: Framer uses **OS** dark preference in export; Love Feast uses **`[data-theme="dark"]`** on `<html>`. Map values accordingly at integration.

```css
@media (prefers-color-scheme: dark) {
  body {
    --token-3f49bacb-d606-4be2-bd77-f977e69c6d72: #14120e;
    --token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3: #1c1913;
    --token-d86c3702-1f5c-4488-88c9-ae6413789ba9: #27231a;
    --token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8: #f3ecdf;
    --token-830b6820-dc70-410b-970a-963a386dec1c: #150e10;
    --token-2f512c5e-44a5-460c-a36c-42afd0e511c2: #100a0b;
    --token-68cc28b7-ae99-4cf6-b1d7-d02b4344672d: #2e2a20;
    --token-45527ed2-9fc8-4af9-9ac1-741a34161f6a: #f3ecdf;
    --token-8a394818-3dcd-407a-b4e6-a0caa4cfa040: #a9a190;
    --token-4529fc9c-3b47-4c20-96a8-d653ae951198: #c4bdaf;
    --token-6b58feea-494f-49d0-add9-89738681e42f: #8f887a;
    --token-41e9c7a7-1edf-4662-bae8-7dae9361c397: #2f2a20;
    --token-a30f260b-a7f6-442a-b350-305841a773ea: #b82839;
    --token-5f331653-3f9f-4364-ba5c-bd6c0b97d912: #d19617;
    --token-ded72de6-2d44-4ebc-a830-490664fb6385: #231c0a;
    --token-1e065a51-77c8-445c-ac54-38eede7e5b50: #fff;
    --token-2d1f6fb6-bab9-459d-b48f-fa931f04e319: #14120ed1;
  }
}
```

Usage in export: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`