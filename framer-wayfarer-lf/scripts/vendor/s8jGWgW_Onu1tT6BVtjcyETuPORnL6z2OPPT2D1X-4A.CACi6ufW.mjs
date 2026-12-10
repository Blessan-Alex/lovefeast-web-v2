import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  c as a,
  j as o,
  l as s,
  o as c,
  p as l,
  s as u,
  w as d,
} from "./react.Dxe_2v0O.mjs";
import { T as f, i as p, o as m, t as h } from "./motion.7CMlxStm.mjs";
import {
  $ as g,
  B as _,
  C as v,
  Et as y,
  K as b,
  N as x,
  O as S,
  Ot as C,
  St as ee,
  V as w,
  _t as te,
  a as T,
  b as ne,
  bt as re,
  f as E,
  ft as ie,
  g as ae,
  gt as oe,
  h as se,
  i as ce,
  j as le,
  m as ue,
  mt as de,
  n as fe,
  nt as D,
  ut as pe,
  vt as me,
  w as O,
  x as k,
  xt as he,
  z as A,
} from "./framer.BN-HHr3n.mjs";
import {
  A as j,
  C as M,
  D as N,
  E as P,
  M as F,
  O as ge,
  T as _e,
  a as ve,
  c as ye,
  d as be,
  f as xe,
  i as Se,
  j as Ce,
  k as we,
  l as Te,
  m as Ee,
  o as De,
  p as Oe,
  r as ke,
  s as Ae,
  u as je,
  w as Me,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { i as Ne, n as Pe, r as Fe, t as Ie } from "./Y7k8qwQQa.BaQKpeTg.mjs";
import { i as Le, n as Re, r as ze, t as Be } from "./Vtu6O3nOC.nl0c3BwW.mjs";
import { i as Ve, t as He } from "./YDIMAgLte.DiuK_u_3.mjs";
import { n as Ue, r as We } from "./Fn8eUN33E.CxMvyTdZ.mjs";
function I(e, t) {
  for (; t;) {
    let n = L[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Ge(e) {
  let t = [];
  for (; e;) {
    let n = L[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function Ke(e) {
  let t = Ge(e);
  if (t) throw t;
}
var L;
function R() {
  return (R = e(() => {
    (b(), (L = { QcuJV1_G9: new se(() => import("./Fn8eUN33E-0.DMJqrAkj.mjs")) }));
  }))();
}
var z,
  B,
  V,
  H,
  U,
  W,
  G,
  qe,
  Je,
  Ye,
  K,
  Xe,
  q,
  Ze,
  Qe,
  J,
  $e,
  et,
  tt,
  Y,
  nt,
  rt,
  X,
  it,
  at,
  ot,
  Z,
  Q,
  st,
  ct,
  lt,
  ut,
  $,
  dt;
function ft() {
  return (ft = e(() => {
    (u(),
      b(),
      h(),
      d(),
      Me(),
      Ve(),
      F(),
      ge(),
      Ee(),
      je(),
      De(),
      Le(),
      Ne(),
      R(),
      Ue(),
      (z = C(f.div)),
      (B = C(f.a)),
      (V = A(M)),
      (H = C(ue)),
      (U = {
        dfkJ3iM4P: `(max-width: 809.98px)`,
        gsDdU1NkL: `(min-width: 1200px) and (max-width: 1439.98px)`,
        i048A8jZj: `(min-width: 810px) and (max-width: 1199.98px)`,
        px9f6gmD4: `(min-width: 1440px)`,
      }),
      (W = []),
      (G = `framer-NMSmX`),
      (qe = {
        dfkJ3iM4P: `framer-v-1h6qmxp`,
        gsDdU1NkL: `framer-v-1k7k5rw`,
        i048A8jZj: `framer-v-1u2p6aa`,
        px9f6gmD4: `framer-v-1hmh6kn`,
      }),
      (Je = (e, t, n) => (e && t ? `position` : n)),
      (Ye = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 26,
      }),
      (K = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Xe = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: K,
        x: 0,
        y: 26,
      }),
      (q = {
        effect: {
          filter: `blur(8px)`,
          opacity: 0.001,
          rotate: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
          x: 0,
          y: 26,
        },
        repeat: !1,
        startDelay: 0.04,
        threshold: 0.15,
        tokenization: `word`,
        transition: { delay: 0.05, duration: 1, ease: [0.16, 1, 0.3, 1], type: `tween` },
        trigger: `onInView`,
        type: `appear`,
      }),
      (Ze = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 32,
      }),
      (Qe = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: K,
        x: 0,
        y: 32,
      }),
      (J = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      ($e = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` },
      }),
      (et = (e, t = {}, n) => {
        let r = `en-US`,
          i = t.locale || n || r,
          {
            useGrouping: a,
            notation: o,
            compactDisplay: s,
            style: c,
            currency: l,
            currencyDisplay: u,
            unit: d,
            unitDisplay: f,
            minimumFractionDigits: p,
            maximumFractionDigits: m,
            minimumIntegerDigits: h,
          } = t,
          g = {
            useGrouping: a,
            notation: o,
            compactDisplay: s,
            style: c,
            currency: l,
            currencyDisplay: u,
            unit: d,
            unitDisplay: f,
            minimumFractionDigits: p,
            maximumFractionDigits: m,
            minimumIntegerDigits: h,
          },
          _ = Number(e);
        try {
          return _.toLocaleString(i, g);
        } catch {
          try {
            return _.toLocaleString(r, g);
          } catch {
            return _.toLocaleString();
          }
        }
      }),
      (tt = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e + t
          : typeof e == `string`
            ? e
            : typeof t == `string`
              ? t
              : ``),
      (Y = () => ({
        from: { alias: `R2rsLXZRv`, data: He, type: `Collection` },
        orderBy: [
          { collection: `R2rsLXZRv`, direction: `desc`, name: `dQbt1uH7o`, type: `Identifier` },
        ],
        select: [
          { collection: `R2rsLXZRv`, name: `bPYcWBbA_`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `QfiKlmV1r`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `WynXT4tvE`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `yz1RC24lW`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `oNyBubO08`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `G6ExDRwv0`, type: `Identifier` },
          { collection: `R2rsLXZRv`, name: `id`, type: `Identifier` },
        ],
      })),
      (nt = ({ query: e, pageSize: t, children: n }) => n(he(e))),
      (rt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (X = { delay: 0, duration: 1.2, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (it = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        transition: X,
        x: 0,
        y: 0,
      }),
      (at = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 22,
      }),
      (ot = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: K,
        x: 0,
        y: 22,
      }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `px9f6gmD4`, Laptop: `gsDdU1NkL`, Phone: `dfkJ3iM4P`, Tablet: `i048A8jZj` }),
      (st = ({ value: e }) =>
        oe()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (ct = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `px9f6gmD4`,
      })),
      (lt = /*#__PURE__*/ l(function (e, l) {
        let u = i(null),
          d = l ?? u,
          h = n(),
          { activeLocale: g, setLocale: _ } = me(),
          y = pe(),
          { style: b, className: x, layoutId: S, variant: C, ...oe } = ct(e),
          se = o(() => We({}, g), [g]);
        re(se);
        let [D, he] = de(C, U, !1),
          A = le(G, Ae, Be, ke, _e, we, be, Ie),
          j = t(E)?.isLayoutTemplate,
          N = !!t(m)?.transition?.layout,
          P = Je(j, N);
        Ke(g);
        let F = te();
        return (
          ee(),
          ie({}),
          /*#__PURE__*/ c(E.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: Q,
              primaryVariantId: `px9f6gmD4`,
              variantClassNames: qe,
            },
            children: /*#__PURE__*/ s(p, {
              id: S ?? h,
              children: [
                /*#__PURE__*/ c(st, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ s(f.div, {
                  ...oe,
                  className: le(A, `framer-1hmh6kn`, x),
                  ref: d,
                  style: { ...b },
                  children: [
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-10i1xrd`,
                      "data-framer-name": `Page Header`,
                      layout: P,
                      children: /*#__PURE__*/ c(`div`, {
                        className: `framer-euc4eh`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ s(z, {
                          __framer__animate: { transition: K },
                          __framer__animateOnce: !0,
                          __framer__enter: Ye,
                          __framer__exit: Xe,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.12,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-e8bwmq`,
                          "data-framer-name": `Header`,
                          children: [
                            /*#__PURE__*/ c(O, {
                              __fromCanvasComponent: !0,
                              children:
                                I(`v0`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`p`, {
                                    className: `framer-styles-preset-ndfdb8`,
                                    "data-styles-preset": `Rb1UFO_Gc`,
                                    dir: `auto`,
                                    children: `Journal`,
                                  }),
                                }),
                              className: `framer-4gupli`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ c(O, {
                              __fromCanvasComponent: !0,
                              children:
                                I(`v1`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`h1`, {
                                    className: `framer-styles-preset-1sje1ah`,
                                    "data-styles-preset": `Vtu6O3nOC`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `start` },
                                    children: `Notes from the road`,
                                  }),
                                }),
                              className: `framer-4xi5bf`,
                              effect: q,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ c(O, {
                              __fromCanvasComponent: !0,
                              children:
                                I(`v2`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`p`, {
                                    className: `framer-styles-preset-1gzxcaw`,
                                    "data-styles-preset": `uva9fmcUX`,
                                    dir: `auto`,
                                    children: `Planning advice, packing lists and honest destination guides from the people who run our trips.`,
                                  }),
                                }),
                              className: `framer-g0cets`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-1yj2448`,
                      "data-framer-name": `Journal Grid Section`,
                      layout: P,
                      children: /*#__PURE__*/ c(`div`, {
                        className: `framer-76gu0d`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ c(`div`, {
                          className: `framer-1vyp4l9`,
                          "data-framer-name": `All Posts`,
                          children: /*#__PURE__*/ c(fe, {
                            children: /*#__PURE__*/ c(nt, {
                              query: Y(),
                              children: (e, t, n) =>
                                /*#__PURE__*/ c(a, {
                                  children: e?.map(
                                    (
                                      {
                                        bPYcWBbA_: e,
                                        G6ExDRwv0: t,
                                        id: n,
                                        oNyBubO08: i,
                                        QfiKlmV1r: a,
                                        WynXT4tvE: o,
                                        yz1RC24lW: l,
                                      },
                                      u
                                    ) => {
                                      ((e ??= ``), (o ??= ``), (l ??= 0), (i ??= ``), (t ??= ``));
                                      let d = tt(
                                        et(
                                          l,
                                          {
                                            notation: `standard`,
                                            style: `decimal`,
                                            useGrouping: !0,
                                          },
                                          F
                                        ),
                                        I(`v4`, g) ?? ` min read`
                                      );
                                      return /*#__PURE__*/ c(
                                        p,
                                        {
                                          id: `R2rsLXZRv-${n}`,
                                          children: /*#__PURE__*/ c(ne.Provider, {
                                            value: { bPYcWBbA_: e },
                                            children: /*#__PURE__*/ c(ae, {
                                              href: {
                                                pathVariables: { bPYcWBbA_: e },
                                                webPageId: `FWf3vcveS`,
                                              },
                                              motionChild: !0,
                                              nodeId: `KQDvrThPL`,
                                              scopeId: `Fn8eUN33E`,
                                              children: /*#__PURE__*/ s(B, {
                                                __framer__animate: { transition: K },
                                                __framer__animateOnce: !0,
                                                __framer__enter: Ze,
                                                __framer__exit: Qe,
                                                __framer__styleAppearEffectEnabled: !0,
                                                __framer__threshold: 0.04,
                                                __perspectiveFX: !1,
                                                __targetOpacity: 1,
                                                className: `framer-1oaayqs framer-12f28wq`,
                                                "data-framer-name": `Post Card`,
                                                children: [
                                                  /*#__PURE__*/ c(k, {
                                                    breakpoint: D,
                                                    overrides: {
                                                      dfkJ3iM4P: {
                                                        background: {
                                                          alt: ``,
                                                          fit: `fill`,
                                                          loading: w(
                                                            (y?.y || 0) +
                                                              0 +
                                                              511.2 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0
                                                          ),
                                                          sizes: `max(min(${y?.width || `100vw`} - 40px, 1300px), 100px)`,
                                                          ...J(a),
                                                        },
                                                      },
                                                      gsDdU1NkL: {
                                                        background: {
                                                          alt: `Small-group tour or tailor-made trip: how to choose`,
                                                          fit: `fill`,
                                                          loading: w(
                                                            (y?.y || 0) +
                                                              0 +
                                                              593.2 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0
                                                          ),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `max((min(${y?.width || `100vw`} - 112px, 1300px) - 56px) / 3, 260px)`,
                                                          ...J(a),
                                                        },
                                                      },
                                                      i048A8jZj: {
                                                        background: {
                                                          alt: ``,
                                                          fit: `fill`,
                                                          loading: w(
                                                            (y?.y || 0) +
                                                              0 +
                                                              555.2 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0 +
                                                              0
                                                          ),
                                                          sizes: `max((min(${y?.width || `100vw`} - 80px, 1300px) - 28px) / 2, 100px)`,
                                                          ...J(a),
                                                        },
                                                      },
                                                    },
                                                    children: /*#__PURE__*/ c(ue, {
                                                      background: {
                                                        alt: `Small-group tour or tailor-made trip: how to choose`,
                                                        fit: `fill`,
                                                        loading: w(
                                                          (y?.y || 0) +
                                                            0 +
                                                            611.2 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0 +
                                                            0
                                                        ),
                                                        pixelHeight: 1278,
                                                        pixelWidth: 1916,
                                                        sizes: `max((min(${y?.width || `100vw`} - 140px, 1300px) - 56px) / 3, 260px)`,
                                                        ...J(a),
                                                      },
                                                      className: `framer-61ltjm`,
                                                      "data-framer-name": `Cover`,
                                                      children: /*#__PURE__*/ c(f.div, {
                                                        className: `framer-l2f6iu`,
                                                        "data-framer-name": `Hover Veil`,
                                                        whileHover: $e,
                                                        children: /*#__PURE__*/ s(`div`, {
                                                          className: `framer-195r8fx`,
                                                          "data-framer-name": `View Pill`,
                                                          children: [
                                                            /*#__PURE__*/ c(O, {
                                                              __fromCanvasComponent: !0,
                                                              children:
                                                                I(`v3`, g) ??
                                                                /*#__PURE__*/ c(r, {
                                                                  children: /*#__PURE__*/ c(`p`, {
                                                                    className: `framer-styles-preset-kozzdg`,
                                                                    "data-styles-preset": `FaVR8ioRW`,
                                                                    dir: `auto`,
                                                                    style: {
                                                                      "--framer-text-color": `var(--token-ded72de6-2d44-4ebc-a830-490664fb6385)`,
                                                                    },
                                                                    children: `Read story`,
                                                                  }),
                                                                }),
                                                              className: `framer-pqc8bo`,
                                                              fonts: [`Inter`],
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                            /*#__PURE__*/ c(O, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ c(r, {
                                                                children: /*#__PURE__*/ c(`p`, {
                                                                  className: `framer-styles-preset-kozzdg`,
                                                                  "data-styles-preset": `FaVR8ioRW`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-ded72de6-2d44-4ebc-a830-490664fb6385)`,
                                                                  },
                                                                  children: `→`,
                                                                }),
                                                              }),
                                                              className: `framer-1f985j`,
                                                              fonts: [`Inter`],
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                          ],
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                  /*#__PURE__*/ s(`div`, {
                                                    className: `framer-1qw1tfl`,
                                                    "data-framer-name": `Body`,
                                                    children: [
                                                      /*#__PURE__*/ s(`div`, {
                                                        className: `framer-16fqsw5`,
                                                        "data-framer-name": `Meta`,
                                                        children: [
                                                          /*#__PURE__*/ c(O, {
                                                            __fromCanvasComponent: !0,
                                                            children: /*#__PURE__*/ c(r, {
                                                              children: /*#__PURE__*/ c(`p`, {
                                                                className: `framer-styles-preset-ndfdb8`,
                                                                "data-styles-preset": `Rb1UFO_Gc`,
                                                                dir: `auto`,
                                                                children: `Content`,
                                                              }),
                                                            }),
                                                            className: `framer-9hi7n7`,
                                                            fonts: [`Inter`],
                                                            text: o,
                                                            verticalAlignment: `top`,
                                                            withExternalLayout: !0,
                                                          }),
                                                          /*#__PURE__*/ c(`div`, {
                                                            className: `framer-92owhf`,
                                                            "data-framer-name": `Dot`,
                                                          }),
                                                          /*#__PURE__*/ c(O, {
                                                            __fromCanvasComponent: !0,
                                                            children: /*#__PURE__*/ c(r, {
                                                              children: /*#__PURE__*/ c(`p`, {
                                                                className: `framer-styles-preset-ndfdb8`,
                                                                "data-styles-preset": `Rb1UFO_Gc`,
                                                                dir: `auto`,
                                                                children: `0 min read`,
                                                              }),
                                                            }),
                                                            className: `framer-1kyym77`,
                                                            fonts: [`Inter`],
                                                            text: d,
                                                            verticalAlignment: `top`,
                                                            withExternalLayout: !0,
                                                          }),
                                                        ],
                                                      }),
                                                      /*#__PURE__*/ c(O, {
                                                        __fromCanvasComponent: !0,
                                                        children: /*#__PURE__*/ c(r, {
                                                          children: /*#__PURE__*/ c(`h4`, {
                                                            className: `framer-styles-preset-duudkk`,
                                                            "data-styles-preset": `e7qqTZ3zx`,
                                                            dir: `auto`,
                                                            children: `Content`,
                                                          }),
                                                        }),
                                                        className: `framer-o3gmdk`,
                                                        fonts: [`Inter`],
                                                        text: i,
                                                        verticalAlignment: `top`,
                                                        withExternalLayout: !0,
                                                      }),
                                                      /*#__PURE__*/ c(O, {
                                                        __fromCanvasComponent: !0,
                                                        children: /*#__PURE__*/ c(r, {
                                                          children: /*#__PURE__*/ c(`p`, {
                                                            className: `framer-styles-preset-1s2anw4`,
                                                            "data-styles-preset": `PsEinDoVZ`,
                                                            dir: `auto`,
                                                            children: `Content`,
                                                          }),
                                                        }),
                                                        className: `framer-6ofcvy`,
                                                        fonts: [`Inter`],
                                                        text: t,
                                                        verticalAlignment: `top`,
                                                        withExternalLayout: !0,
                                                      }),
                                                    ],
                                                  }),
                                                ],
                                              }),
                                            }),
                                          }),
                                        },
                                        n
                                      );
                                    }
                                  ),
                                }),
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-tw9eo7`,
                      "data-framer-name": `CTA Window`,
                      layout: P,
                      children: /*#__PURE__*/ c(k, {
                        breakpoint: D,
                        overrides: {
                          dfkJ3iM4P: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: w((y?.y || 0) + 0 + 3643.6 + 8 + 0),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${y?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          gsDdU1NkL: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: w((y?.y || 0) + 0 + 1704 + 12 + 0),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${y?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          i048A8jZj: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: w((y?.y || 0) + 0 + 2183.4 + 10 + 0),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${y?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ s(H, {
                          __framer__animate: { transition: X },
                          __framer__animateOnce: !0,
                          __framer__enter: rt,
                          __framer__exit: it,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: w((y?.y || 0) + 0 + 1734 + 12 + 0),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${y?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                            srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                          },
                          className: `framer-3f1nsg`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ c(`div`, {
                              className: `framer-hbpeyt`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-kdqr9h`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ c(O, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    I(`v5`, g) ??
                                    /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`h2`, {
                                        className: `framer-styles-preset-1eqzoa8`,
                                        "data-styles-preset": `Y7k8qwQQa`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                        },
                                        children: `Tell us where you want to go.`,
                                      }),
                                    }),
                                  className: `framer-1oq3pss`,
                                  "data-framer-name": `CTA Title`,
                                  effect: q,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ c(O, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    I(`v6`, g) ??
                                    /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-1gzxcaw`,
                                        "data-styles-preset": `uva9fmcUX`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                        },
                                        children: `Send us a rough idea, dates and a budget. A trip designer replies within one working day with a first route and a fixed price.`,
                                      }),
                                    }),
                                  className: `framer-3rs495`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(z, {
                                  __framer__animate: { transition: K },
                                  __framer__animateOnce: !0,
                                  __framer__enter: at,
                                  __framer__exit: ot,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-16k0hw0`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ c(v, {
                                      links: [
                                        {
                                          href: { webPageId: `BrW5J8JjT` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `BrW5J8JjT` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `BrW5J8JjT` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `BrW5J8JjT` },
                                          implicitPathVariables: void 0,
                                        },
                                      ],
                                      children: (e) =>
                                        /*#__PURE__*/ c(k, {
                                          breakpoint: D,
                                          overrides: {
                                            dfkJ3iM4P: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                3643.6 +
                                                8 +
                                                0 +
                                                40 +
                                                62.65 +
                                                0 +
                                                246.7 +
                                                0,
                                            },
                                            gsDdU1NkL: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                1704 +
                                                12 +
                                                0 +
                                                56 +
                                                78.65 +
                                                0 +
                                                262.7 +
                                                0,
                                            },
                                            i048A8jZj: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                2183.4 +
                                                10 +
                                                0 +
                                                48 +
                                                56.65 +
                                                0 +
                                                262.7 +
                                                0,
                                            },
                                          },
                                          children: /*#__PURE__*/ c(ce, {
                                            height: 48,
                                            y:
                                              (y?.y || 0) +
                                              0 +
                                              1734 +
                                              12 +
                                              0 +
                                              64 +
                                              90.65 +
                                              0 +
                                              262.7 +
                                              0,
                                            children: /*#__PURE__*/ c(T, {
                                              className: `framer-1eqdfyo-container`,
                                              nodeId: `i4NXc4AyC`,
                                              scopeId: `Fn8eUN33E`,
                                              children: /*#__PURE__*/ c(k, {
                                                breakpoint: D,
                                                overrides: {
                                                  dfkJ3iM4P: { pWW5qWjhH: e[3] },
                                                  gsDdU1NkL: { pWW5qWjhH: e[1] },
                                                  i048A8jZj: { pWW5qWjhH: e[2] },
                                                },
                                                children: /*#__PURE__*/ c(M, {
                                                  height: `100%`,
                                                  id: `i4NXc4AyC`,
                                                  layoutId: `i4NXc4AyC`,
                                                  pWW5qWjhH: e[0],
                                                  variant: Z(`aZ1GsZlNx`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: I(`v7`, g) ?? `Plan a trip`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ c(v, {
                                      links: [
                                        {
                                          href: { webPageId: `GstMZ6Ge3` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `GstMZ6Ge3` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `GstMZ6Ge3` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `GstMZ6Ge3` },
                                          implicitPathVariables: void 0,
                                        },
                                      ],
                                      children: (e) =>
                                        /*#__PURE__*/ c(k, {
                                          breakpoint: D,
                                          overrides: {
                                            dfkJ3iM4P: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                3643.6 +
                                                8 +
                                                0 +
                                                40 +
                                                62.65 +
                                                0 +
                                                246.7 +
                                                0,
                                            },
                                            gsDdU1NkL: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                1704 +
                                                12 +
                                                0 +
                                                56 +
                                                78.65 +
                                                0 +
                                                262.7 +
                                                0,
                                            },
                                            i048A8jZj: {
                                              y:
                                                (y?.y || 0) +
                                                0 +
                                                2183.4 +
                                                10 +
                                                0 +
                                                48 +
                                                56.65 +
                                                0 +
                                                262.7 +
                                                0,
                                            },
                                          },
                                          children: /*#__PURE__*/ c(ce, {
                                            height: 48,
                                            y:
                                              (y?.y || 0) +
                                              0 +
                                              1734 +
                                              12 +
                                              0 +
                                              64 +
                                              90.65 +
                                              0 +
                                              262.7 +
                                              0,
                                            children: /*#__PURE__*/ c(T, {
                                              className: `framer-1nezc89-container`,
                                              nodeId: `M2UCu32wc`,
                                              scopeId: `Fn8eUN33E`,
                                              children: /*#__PURE__*/ c(k, {
                                                breakpoint: D,
                                                overrides: {
                                                  dfkJ3iM4P: { pWW5qWjhH: e[3] },
                                                  gsDdU1NkL: { pWW5qWjhH: e[1] },
                                                  i048A8jZj: { pWW5qWjhH: e[2] },
                                                },
                                                children: /*#__PURE__*/ c(M, {
                                                  height: `100%`,
                                                  id: `M2UCu32wc`,
                                                  layoutId: `M2UCu32wc`,
                                                  pWW5qWjhH: e[0],
                                                  variant: Z(`wKFjFzeYr`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: I(`v8`, g) ?? `Browse all trips`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (ut = [
        `.framer-NMSmX.framer-12f28wq, .framer-NMSmX .framer-12f28wq { display: block; }`,
        `.framer-NMSmX.framer-1hmh6kn { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-NMSmX .framer-10i1xrd { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 72px 70px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-euc4eh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-e8bwmq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-4gupli, .framer-NMSmX .framer-o3gmdk, .framer-NMSmX .framer-1oq3pss { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-NMSmX .framer-4xi5bf { flex: none; height: auto; max-width: 1000px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-NMSmX .framer-g0cets { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-NMSmX .framer-1yj2448 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-76gu0d { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-1vyp4l9 { display: grid; flex: none; gap: 56px 28px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(260px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-1oaayqs { align-content: flex-start; align-items: flex-start; align-self: start; cursor: pointer; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-NMSmX .framer-61ltjm { aspect-ratio: 1.45 / 1; border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-NMSmX .framer-l2f6iu { background: linear-gradient(180deg, rgba(24, 20, 14, 0.05) 30%, rgba(24, 20, 14, 0.55) 100%); bottom: 0px; flex: none; left: 0px; opacity: 0; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-NMSmX .framer-195r8fx { align-content: center; align-items: center; background-color: #ffc94a; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; bottom: 16px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 10px 16px 10px 16px; position: absolute; right: 16px; width: min-content; }`,
        `.framer-NMSmX .framer-pqc8bo, .framer-NMSmX .framer-1f985j, .framer-NMSmX .framer-9hi7n7, .framer-NMSmX .framer-1kyym77 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-NMSmX .framer-1qw1tfl { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px 4px 0px 4px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-16fqsw5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-92owhf { background-color: var(--token-6b58feea-494f-49d0-add9-89738681e42f); border-bottom-left-radius: 2px; border-bottom-right-radius: 2px; border-top-left-radius: 2px; border-top-right-radius: 2px; flex: none; height: 4px; position: relative; width: 4px; }`,
        `.framer-NMSmX .framer-6ofcvy { --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 2; display: -webkit-box; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-line; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-NMSmX .framer-tw9eo7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-NMSmX .framer-3f1nsg { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-NMSmX .framer-hbpeyt { background: linear-gradient(180deg, rgba(24, 20, 14, 0.38) 0%, rgba(24, 20, 14, 0.62) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-NMSmX .framer-kdqr9h { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-NMSmX .framer-3rs495 { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-NMSmX .framer-16k0hw0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-NMSmX .framer-1eqdfyo-container, .framer-NMSmX .framer-1nezc89-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...ye,
        ...Re,
        ...Se,
        ...P,
        ...j,
        ...xe,
        ...Pe,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-NMSmX.framer-1hmh6kn { width: 1200px; } .framer-NMSmX .framer-10i1xrd { padding: 190px 56px 64px 56px; } .framer-NMSmX .framer-1yj2448 { padding: 0px 56px 100px 56px; } .framer-NMSmX .framer-3f1nsg { height: 580px; padding: 56px 44px 56px 44px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-NMSmX.framer-1hmh6kn { width: 810px; } .framer-NMSmX .framer-10i1xrd { padding: 160px 40px 56px 40px; } .framer-NMSmX .framer-1yj2448 { padding: 0px 40px 84px 40px; } .framer-NMSmX .framer-1vyp4l9 { grid-template-columns: repeat(2, minmax(100px, 1fr)); } .framer-NMSmX .framer-tw9eo7 { padding: 10px 10px 0px 10px; } .framer-NMSmX .framer-3f1nsg { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-NMSmX.framer-1hmh6kn { width: 390px; } .framer-NMSmX .framer-10i1xrd { padding: 128px 20px 44px 20px; } .framer-NMSmX .framer-1yj2448 { padding: 0px 20px 68px 20px; } .framer-NMSmX .framer-1vyp4l9 { gap: 40px 0px; grid-template-columns: repeat(1, minmax(100px, 1fr)); } .framer-NMSmX .framer-tw9eo7 { padding: 8px 8px 0px 8px; } .framer-NMSmX .framer-3f1nsg { height: 500px; padding: 40px 20px 40px 20px; } .framer-NMSmX .framer-kdqr9h { gap: 20px; }}`,
      ]),
      ($ = y(lt, ut, `framer-NMSmX`)),
      ($.displayName = `Journal`),
      ($.defaultProps = { height: 3045, width: 1440 }),
      S(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...V,
          ..._(Te),
          ..._(ze),
          ..._(ve),
          ..._(N),
          ..._(Ce),
          ..._(Oe),
          ..._(Fe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = g.get(Y(), n, r);
          return D([() => i.preload(), () => x(M, {}, t)], t);
        },
      }),
      (dt = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerFn8eUN33E`,
            slots: [],
            annotations: {
              framerDisplayContentsDiv: `false`,
              framerImmutableVariables: `true`,
              framerContractVersion: `1`,
              framerResponsiveScreen: `true`,
              framerIntrinsicWidth: `1440`,
              framerAcceptsLayoutTemplate: `true`,
              framerScrollSections: `false`,
              framerIntrinsicHeight: `3045`,
              framerComponentViewportWidth: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerColorSyntax: `true`,
              framerAutoSizeImages: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"gsDdU1NkL":{"layout":["fixed","auto"]},"i048A8jZj":{"layout":["fixed","auto"]},"dfkJ3iM4P":{"layout":["fixed","auto"]}}}`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
ft();
export { dt as __FramerMetadata__, $ as default, W as queryParamNames };
//# sourceMappingURL=s8jGWgW_Onu1tT6BVtjcyETuPORnL6z2OPPT2D1X-4A.CACi6ufW.mjs.map
