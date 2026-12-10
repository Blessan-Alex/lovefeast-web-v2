import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { H as t, K as n, S as r } from "./framer.BN-HHr3n.mjs";
import { a as i, r as a } from "./F7BTwDYzI.BNrh1hkj.mjs";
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
  let n = e?.L7mYFNkaN,
    r = e?.xFcMxNI8v,
    i = e?.BuzYUWWBH;
  return {
    breakpoints: [
      { hash: `taznir`, mediaQuery: `(min-width: 1440px)` },
      { hash: `9ehy1`, mediaQuery: `(min-width: 1200px) and (max-width: 1439.98px)` },
      { hash: `1eqievb`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `92t045`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: `${r === void 0 ? `{{xFcMxNI8v}}` : d(r)}`,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-YyzPP`,
    socialImage: f(i),
    title:
      o(`v0`, t)?.(n) ??
      `${n === void 0 ? `{{L7mYFNkaN}}` : d(n)} | Wayfare Travel Agency Template`,
    viewport: `width=device-width`,
  };
}
async function c(e, n) {
  let a = new r(),
    o = {
      from: { alias: `CqDb6JNJb`, data: i, type: `Collection` },
      select: [
        { collection: `CqDb6JNJb`, name: `L7mYFNkaN`, type: `Identifier` },
        { collection: `CqDb6JNJb`, name: `xFcMxNI8v`, type: `Identifier` },
        { collection: `CqDb6JNJb`, name: `BuzYUWWBH`, type: `Identifier` },
      ],
      where: t(e, `CqDb6JNJb`),
    },
    c = await a.query(o, n);
  if (c.length === 0) throw Error(`No data matches pathVariables`);
  let l = c[0];
  return s(l, n);
}
async function l(e, t) {
  let n = new r(),
    a = {
      from: { alias: `CqDb6JNJb`, data: i, type: `Collection` },
      select: [
        { collection: `CqDb6JNJb`, name: `L7mYFNkaN`, type: `Identifier` },
        { collection: `CqDb6JNJb`, name: `xFcMxNI8v`, type: `Identifier` },
        { collection: `CqDb6JNJb`, name: `BuzYUWWBH`, type: `Identifier` },
      ],
    };
  for (let t of e) a.select.push({ collection: `CqDb6JNJb`, name: t, type: `Identifier` });
  return (await n.query(a, t)).map((n) => ({
    metadata: s(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var u, d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      (u = {
        QcuJV1_G9: {
          v0: (e) =>
            `${e === void 0 ? `{{L7mYFNkaN}}` : d(e)} | Plantilla de agencia de viajes Wayfare`,
        },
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
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchAllMetadata: {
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
//# sourceMappingURL=CqDb6JNJb.PO4IIrQD.mjs.map
