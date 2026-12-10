import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { H as t, K as n, S as r } from "./framer.BN-HHr3n.mjs";
import { a as i, r as a } from "./hJxcFKCHH.BdfnwMBi.mjs";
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
  let n = e?.mHsHdLBBU,
    r = e?.hjNwpsxvP,
    i = e?.tIDT3zVrS;
  return {
    breakpoints: [
      { hash: `1l9h078`, mediaQuery: `(min-width: 1440px)` },
      { hash: `1tgdmi4`, mediaQuery: `(min-width: 1200px) and (max-width: 1439.98px)` },
      { hash: `1qdvp8n`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `11mag7f`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: `${r === void 0 ? `{{hjNwpsxvP}}` : d(r)}`,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-bqIyk`,
    socialImage: f(i),
    title:
      o(`v0`, t)?.(n) ??
      `${n === void 0 ? `{{mHsHdLBBU}}` : d(n)} Tours and Travel Guide | Wayfare`,
    viewport: `width=device-width`,
  };
}
async function c(e, n) {
  let a = new r(),
    o = {
      from: { alias: `qxU2rE4Cw`, data: i, type: `Collection` },
      select: [
        { collection: `qxU2rE4Cw`, name: `mHsHdLBBU`, type: `Identifier` },
        { collection: `qxU2rE4Cw`, name: `hjNwpsxvP`, type: `Identifier` },
        { collection: `qxU2rE4Cw`, name: `tIDT3zVrS`, type: `Identifier` },
      ],
      where: t(e, `qxU2rE4Cw`),
    },
    c = await a.query(o, n);
  if (c.length === 0) throw Error(`No data matches pathVariables`);
  let l = c[0];
  return s(l, n);
}
async function l(e, t) {
  let n = new r(),
    a = {
      from: { alias: `qxU2rE4Cw`, data: i, type: `Collection` },
      select: [
        { collection: `qxU2rE4Cw`, name: `mHsHdLBBU`, type: `Identifier` },
        { collection: `qxU2rE4Cw`, name: `hjNwpsxvP`, type: `Identifier` },
        { collection: `qxU2rE4Cw`, name: `tIDT3zVrS`, type: `Identifier` },
      ],
    };
  for (let t of e) a.select.push({ collection: `qxU2rE4Cw`, name: t, type: `Identifier` });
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
          v0: (e) => `${e === void 0 ? `{{mHsHdLBBU}}` : d(e)}: tours y gu\xeda de viaje | Wayfare`,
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
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { s as a, h as i, l as n, p as o, c as r, m as t };
//# sourceMappingURL=qxU2rE4Cw.D58WQrnl.mjs.map
