import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { H as t, K as n, S as r } from "./framer.BN-HHr3n.mjs";
import { i, t as a } from "./YDIMAgLte.DiuK_u_3.mjs";
function o(e, t) {
  for (; t;) {
    let n = u[t.id];
    if (n) {
      let t = n[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function s(e, t) {
  let n = e?.oNyBubO08,
    r = e?.G6ExDRwv0,
    i = e?.QfiKlmV1r;
  return {
    breakpoints: [
      { hash: `1y39nw1`, mediaQuery: `(min-width: 1440px)` },
      { hash: `uy4qda`, mediaQuery: `(min-width: 1200px) and (max-width: 1439.98px)` },
      { hash: `15oenwf`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `13s0l9r`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: `${r === void 0 ? `{{G6ExDRwv0}}` : d(r)}`,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-dV8q2`,
    socialImage: f(i),
    title: o(`v0`, t)?.(n) ?? `${n === void 0 ? `{{oNyBubO08}}` : d(n)} | Wayfare Journal`,
    viewport: `width=device-width`,
  };
}
async function c(e, n) {
  let i = new r(),
    o = {
      from: { alias: `FWf3vcveS`, data: a, type: `Collection` },
      select: [
        { collection: `FWf3vcveS`, name: `oNyBubO08`, type: `Identifier` },
        { collection: `FWf3vcveS`, name: `G6ExDRwv0`, type: `Identifier` },
        { collection: `FWf3vcveS`, name: `QfiKlmV1r`, type: `Identifier` },
      ],
      where: t(e, `FWf3vcveS`),
    },
    c = await i.query(o, n);
  if (c.length === 0) throw Error(`No data matches pathVariables`);
  let l = c[0];
  return s(l, n);
}
async function l(e, t) {
  let n = new r(),
    i = {
      from: { alias: `FWf3vcveS`, data: a, type: `Collection` },
      select: [
        { collection: `FWf3vcveS`, name: `oNyBubO08`, type: `Identifier` },
        { collection: `FWf3vcveS`, name: `G6ExDRwv0`, type: `Identifier` },
        { collection: `FWf3vcveS`, name: `QfiKlmV1r`, type: `Identifier` },
      ],
    };
  for (let t of e) i.select.push({ collection: `FWf3vcveS`, name: t, type: `Identifier` });
  return (await n.query(i, t)).map((n) => ({
    metadata: s(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      i(),
      (u = {
        QcuJV1_G9: { v0: (e) => `${e === void 0 ? `{{oNyBubO08}}` : d(e)} | Diario de Wayfare` },
      }),
      (d = (e) => (typeof e == `string` ? e : String(e))),
      (f = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e.src
          : typeof e == `string`
            ? e
            : void 0),
      (p = 1),
      (m = {
        exports: {
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { s as a, h as i, l as n, p as o, c as r, m as t };
//# sourceMappingURL=FWf3vcveS.Qi71PCNh.mjs.map
