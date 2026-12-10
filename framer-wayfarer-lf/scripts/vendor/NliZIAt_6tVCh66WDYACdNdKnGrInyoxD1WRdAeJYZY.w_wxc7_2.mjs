import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as ee,
  l as a,
  o,
  p as s,
  s as c,
  w as l,
} from "./react.Dxe_2v0O.mjs";
import { T as u, i as te, o as ne, t as d } from "./motion.7CMlxStm.mjs";
import {
  $ as f,
  B as p,
  C as m,
  Et as h,
  H as re,
  K as g,
  N as _,
  O as ie,
  Ot as v,
  St as ae,
  V as y,
  _ as oe,
  _t as se,
  a as ce,
  bt as le,
  dt as ue,
  f as de,
  ft as fe,
  g as pe,
  gt as me,
  h as he,
  i as ge,
  j as _e,
  m as b,
  mt as ve,
  nt as x,
  ut as ye,
  vt as be,
  w as S,
  x as C,
  xt as xe,
  z as Se,
} from "./framer.BN-HHr3n.mjs";
import {
  A as Ce,
  C as w,
  M as we,
  a as T,
  c as E,
  d as Te,
  f as Ee,
  i as De,
  j as D,
  k as Oe,
  l as O,
  m as k,
  o as A,
  p as j,
  r as ke,
  s as Ae,
  u as M,
  w as je,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { i as N, n as Me, r as Ne, t as Pe } from "./F8CHa2KsS.De-3Oo4B.mjs";
import { i as Fe, n as Ie, r as P, t as Le } from "./Y7k8qwQQa.BaQKpeTg.mjs";
import { i as F, n as Re, r as ze, t as Be } from "./Vtu6O3nOC.nl0c3BwW.mjs";
import { i as Ve, t as I } from "./YDIMAgLte.DiuK_u_3.mjs";
import {
  a as He,
  c as Ue,
  i as We,
  n as Ge,
  o as Ke,
  r as qe,
  s as Je,
  t as Ye,
} from "./WkJp8fO3i.ziq9v8sY.mjs";
import {
  a as Xe,
  c as Ze,
  i as Qe,
  n as $e,
  o as et,
  r as tt,
  s as nt,
  t as rt,
} from "./ZNIlaaf7n.4pEGqigg.mjs";
import { a as it, i as at } from "./FWf3vcveS.Qi71PCNh.mjs";
function L(e, t) {
  for (; t;) {
    let n = R[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function ot(e) {
  let t = [];
  for (; e;) {
    let n = R[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function st(e) {
  let t = ot(e);
  if (t) throw t;
}
var R;
function ct() {
  return (ct = e(() => {
    (g(), (R = { QcuJV1_G9: new he(() => import("./FWf3vcveS-0.CiaY9M9w.mjs")) }));
  }))();
}
var z,
  B,
  lt,
  ut,
  V,
  dt,
  ft,
  pt,
  H,
  U,
  W,
  mt,
  ht,
  gt,
  _t,
  vt,
  G,
  K,
  q,
  J,
  yt,
  Y,
  bt,
  xt,
  St,
  X,
  Z,
  Ct,
  Q,
  wt,
  Tt,
  Et,
  $,
  Dt;
function Ot() {
  return (Ot = e(() => {
    (c(),
      g(),
      d(),
      l(),
      je(),
      Ve(),
      we(),
      N(),
      Ue(),
      Ze(),
      k(),
      M(),
      A(),
      F(),
      We(),
      Fe(),
      Qe(),
      ct(),
      at(),
      (z = v(u.div)),
      (B = v(b)),
      (lt = Se(w)),
      (ut = {
        EpwRREvFU: `(max-width: 809.98px)`,
        lYLSZr8Dm: `(min-width: 810px) and (max-width: 1199.98px)`,
        PG5ju2yo0: `(min-width: 1440px)`,
        V8wVx6x4h: `(min-width: 1200px) and (max-width: 1439.98px)`,
      }),
      (V = []),
      (dt = `framer-dV8q2`),
      (ft = {
        EpwRREvFU: `framer-v-13s0l9r`,
        lYLSZr8Dm: `framer-v-15oenwf`,
        PG5ju2yo0: `framer-v-1y39nw1`,
        V8wVx6x4h: `framer-v-uy4qda`,
      }),
      (pt = (e, t, n) => (e && t ? `position` : n)),
      (H = {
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
      (U = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (W = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: U,
        x: 0,
        y: 26,
      }),
      (mt = (e, t, n) => {
        if (typeof e != `string`) return ``;
        let r = new Date(e);
        if (isNaN(r.getTime())) return ``;
        let i = `en-US`;
        try {
          return r.toLocaleString(n || i, t);
        } catch {
          return r.toLocaleString(i, t);
        }
      }),
      (ht = { dateStyle: `medium`, timeZone: `UTC` }),
      (gt = (e, t) => mt(e, ht, t)),
      (_t = (e, t = {}, n) => {
        let r = `en-US`,
          i = t.locale || n || r,
          {
            useGrouping: ee,
            notation: a,
            compactDisplay: o,
            style: s,
            currency: c,
            currencyDisplay: l,
            unit: u,
            unitDisplay: te,
            minimumFractionDigits: ne,
            maximumFractionDigits: d,
            minimumIntegerDigits: f,
          } = t,
          p = {
            useGrouping: ee,
            notation: a,
            compactDisplay: o,
            style: s,
            currency: c,
            currencyDisplay: l,
            unit: u,
            unitDisplay: te,
            minimumFractionDigits: ne,
            maximumFractionDigits: d,
            minimumIntegerDigits: f,
          },
          m = Number(e);
        try {
          return m.toLocaleString(i, p);
        } catch {
          try {
            return m.toLocaleString(r, p);
          } catch {
            return m.toLocaleString();
          }
        }
      }),
      (vt = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e + t
          : typeof e == `string`
            ? e
            : typeof t == `string`
              ? t
              : ``),
      (G = {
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
      (K = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (q = (e) => (Array.isArray(e) ? e.length > 0 : e != null && e !== ``)),
      (J = {
        opacity: 0.6,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` },
      }),
      (yt = {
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
      (Y = { delay: 0, duration: 1.2, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (bt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        transition: Y,
        x: 0,
        y: 0,
      }),
      (xt = {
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
      (St = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: U,
        x: 0,
        y: 22,
      }),
      (X = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Z = { Desktop: `PG5ju2yo0`, Laptop: `V8wVx6x4h`, Phone: `EpwRREvFU`, Tablet: `lYLSZr8Dm` }),
      (Ct = ({ value: e }) =>
        me()
          ? null
          : /*#__PURE__*/ o(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Q = (e) => ({
        from: {
          constraint: {
            left: { collection: `FWf3vcveS`, name: `nextItemId`, type: `Identifier` },
            operator: `==`,
            right: { collection: `nextItemId`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: {
            constraint: {
              left: { collection: `FWf3vcveS`, name: `previousItemId`, type: `Identifier` },
              operator: `==`,
              right: { collection: `previousItemId`, name: `id`, type: `Identifier` },
              type: `BinaryOperation`,
            },
            left: { alias: `FWf3vcveS`, data: I, type: `Collection` },
            right: { alias: `previousItemId`, data: I, type: `Collection` },
            type: `LeftJoin`,
          },
          right: { alias: `nextItemId`, data: I, type: `Collection` },
          type: `LeftJoin`,
        },
        select: [
          { collection: `FWf3vcveS`, name: `oNyBubO08`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `dQbt1uH7o`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `yz1RC24lW`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `WynXT4tvE`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `PRy0CUzuq`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `QfiKlmV1r`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `G6ExDRwv0`, type: `Identifier` },
          { collection: `FWf3vcveS`, name: `bHSE9m0SK`, type: `Identifier` },
          {
            alias: `previousItemId.oNyBubO08`,
            collection: `previousItemId`,
            name: `oNyBubO08`,
            type: `Identifier`,
          },
          {
            alias: `previousItemId.bPYcWBbA_`,
            collection: `previousItemId`,
            name: `bPYcWBbA_`,
            type: `Identifier`,
          },
          { alias: `previousItemId`, collection: `previousItemId`, name: `id`, type: `Identifier` },
          {
            alias: `nextItemId.oNyBubO08`,
            collection: `nextItemId`,
            name: `oNyBubO08`,
            type: `Identifier`,
          },
          {
            alias: `nextItemId.bPYcWBbA_`,
            collection: `nextItemId`,
            name: `bPYcWBbA_`,
            type: `Identifier`,
          },
          { alias: `nextItemId`, collection: `nextItemId`, name: `id`, type: `Identifier` },
        ],
        where: e,
      })),
      (wt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Z[r.variant] ?? r.variant ?? `PG5ju2yo0`,
      })),
      (Tt = /*#__PURE__*/ s(function (e, s) {
        let c = i(null),
          l = s ?? c;
        n();
        let { activeLocale: d, contentLocale: f, setLocale: p } = be(),
          h = ye(),
          g = ue()?.pathVariables,
          [_] = xe(Q(re(g, `FWf3vcveS`)));
        if (!_) throw new oe(`No data matches path variables: ${JSON.stringify(g)}`);
        let {
            style: ie,
            className: v,
            layoutId: me,
            variant: he,
            oNyBubO08: b = _.oNyBubO08 ?? ``,
            dQbt1uH7o: x = _.dQbt1uH7o,
            yz1RC24lW: Se = _.yz1RC24lW ?? 0,
            WynXT4tvE: Ce = _.WynXT4tvE ?? ``,
            PRy0CUzuq: we = _.PRy0CUzuq ?? ``,
            QfiKlmV1r: T = _.QfiKlmV1r,
            G6ExDRwv0: E = _.G6ExDRwv0 ?? ``,
            bHSE9m0SK: Ee = _.bHSE9m0SK ?? ``,
            previousItemId_oNyBubO08: De = _[`previousItemId.oNyBubO08`] ?? ``,
            previousItemId_bPYcWBbA_: D = _[`previousItemId.bPYcWBbA_`] ?? ``,
            previousItemId: O = _.previousItemId,
            nextItemId_oNyBubO08: k = _[`nextItemId.oNyBubO08`] ?? ``,
            nextItemId_bPYcWBbA_: A = _[`nextItemId.bPYcWBbA_`] ?? ``,
            nextItemId: j = _.nextItemId,
            ...M
          } = wt(e),
          je = ee(() => it({ G6ExDRwv0: E, oNyBubO08: b, QfiKlmV1r: T }, f), [T, E, b, f]);
        le(je);
        let [N, Me] = ve(he, ut, !1),
          Ne = _e(dt, Ae, Be, ke, Te, Pe, He, Xe, rt, Ye, Oe, Le),
          Fe = t(de)?.isLayoutTemplate,
          Ie = !!t(ne)?.transition?.layout,
          P = pt(Fe, Ie),
          F = se(),
          Re = gt(x, F);
        st(d);
        let ze = vt(
            _t(Se, { notation: `standard`, style: `decimal`, useGrouping: !0 }, F),
            L(`v0`, f) ?? ` min read`
          ),
          Ve = q(O),
          I = q(j);
        return (
          ae(),
          fe({}),
          /*#__PURE__*/ o(de.Provider, {
            value: {
              activeVariantId: N,
              humanReadableVariantMap: Z,
              primaryVariantId: `PG5ju2yo0`,
              variantClassNames: ft,
            },
            children: /*#__PURE__*/ a(te, {
              id: me ?? `FWf3vcveS`,
              children: [
                /*#__PURE__*/ o(Ct, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ a(u.div, {
                  ...M,
                  className: _e(Ne, `framer-1y39nw1`, v),
                  ref: l,
                  style: { ...ie },
                  children: [
                    /*#__PURE__*/ o(u.div, {
                      className: `framer-1aesew8`,
                      "data-framer-name": `Post Header`,
                      layout: P,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-17znv00`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ a(z, {
                          __framer__animate: { transition: U },
                          __framer__animateOnce: !0,
                          __framer__enter: H,
                          __framer__exit: W,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.12,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-lvjznj`,
                          "data-framer-name": `Header`,
                          children: [
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-cbt33i`,
                              "data-framer-name": `Meta`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-zsls5`,
                                  fonts: [`Inter`],
                                  text: Ce,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-b4rtkf`,
                                  "data-framer-name": `Dot`,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-1ncfovi`,
                                  fonts: [`Inter`],
                                  text: /*#__PURE__*/ o(`time`, { dateTime: x, children: Re }),
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1nbsbpd`,
                                  "data-framer-name": `Dot`,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      children: `0 min read`,
                                    }),
                                  }),
                                  className: `framer-lm4nh5`,
                                  fonts: [`Inter`],
                                  text: ze,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(S, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: /*#__PURE__*/ o(`h1`, {
                                  className: `framer-styles-preset-1sje1ah`,
                                  "data-styles-preset": `Vtu6O3nOC`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": `center` },
                                  children: `Content`,
                                }),
                              }),
                              className: `framer-1u4ze7j`,
                              effect: G,
                              fonts: [`Inter`],
                              text: b,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ o(S, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ o(r, {
                                children: /*#__PURE__*/ o(`p`, {
                                  className: `framer-styles-preset-1gzxcaw`,
                                  "data-styles-preset": `uva9fmcUX`,
                                  dir: `auto`,
                                  style: { "--framer-text-alignment": `center` },
                                  children: `Content`,
                                }),
                              }),
                              className: `framer-1iau9t6`,
                              fonts: [`Inter`],
                              text: E,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-1di3j5b`,
                              "data-framer-name": `Byline`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v1`, f) ??
                                    /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
                                        className: `framer-styles-preset-1s2anw4`,
                                        "data-styles-preset": `PsEinDoVZ`,
                                        dir: `auto`,
                                        children: `Words by`,
                                      }),
                                    }),
                                  className: `framer-3bh6mo`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ o(r, {
                                    children: /*#__PURE__*/ o(`p`, {
                                      className: `framer-styles-preset-fdvyl7`,
                                      "data-styles-preset": `F8CHa2KsS`,
                                      dir: `auto`,
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-z4f96o`,
                                  fonts: [`Inter`],
                                  text: we,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ o(u.div, {
                      className: `framer-q6r5qt`,
                      "data-framer-name": `Post Cover`,
                      layout: P,
                      children: /*#__PURE__*/ o(C, {
                        breakpoint: N,
                        overrides: {
                          EpwRREvFU: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 486.85),
                              sizes: `calc(${h?.width || `100vw`} - 16px)`,
                              ...K(T),
                            },
                          },
                          lYLSZr8Dm: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 522.85),
                              sizes: `calc(${h?.width || `100vw`} - 20px)`,
                              ...K(T),
                            },
                          },
                          V8wVx6x4h: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 560.85),
                              sizes: `calc(${h?.width || `100vw`} - 24px)`,
                              ...K(T),
                            },
                          },
                        },
                        children: /*#__PURE__*/ o(B, {
                          __framer__animate: { transition: U },
                          __framer__animateOnce: !0,
                          __framer__enter: H,
                          __framer__exit: W,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: y((h?.y || 0) + 574.85),
                            sizes: `calc(${h?.width || `100vw`} - 24px)`,
                            ...K(T),
                          },
                          className: `framer-1wdc2zo`,
                          "data-framer-name": `Cover`,
                        }),
                      }),
                    }),
                    /*#__PURE__*/ o(u.div, {
                      className: `framer-1uf18sp`,
                      "data-framer-name": `Post Body`,
                      layout: P,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-apioro`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ o(S, {
                            __fromCanvasComponent: !0,
                            children: Ee,
                            className: `framer-1thy0d2`,
                            "data-framer-name": `Body`,
                            fonts: [`Inter`],
                            stylesPresetsClassNames: {
                              h2: `framer-styles-preset-1eajgbo`,
                              h3: `framer-styles-preset-12m83kg`,
                              h5: `framer-styles-preset-16j6s8v`,
                              p: `framer-styles-preset-rv3a6m`,
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ a(z, {
                            __framer__animate: { transition: U },
                            __framer__animateOnce: !0,
                            __framer__enter: H,
                            __framer__exit: W,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.12,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-17bfmix`,
                            "data-border": !0,
                            "data-framer-name": `Post Nav`,
                            children: [
                              Ve !== !1 &&
                                /*#__PURE__*/ o(pe, {
                                  href: { pathVariables: { bPYcWBbA_: D }, webPageId: `FWf3vcveS` },
                                  motionChild: !0,
                                  nodeId: `zQ4FuEZ8e`,
                                  scopeId: `FWf3vcveS`,
                                  children: /*#__PURE__*/ a(u.a, {
                                    className: `framer-1e8dw9w framer-o8uz0p`,
                                    "data-framer-name": `Previous Post`,
                                    whileHover: J,
                                    children: [
                                      /*#__PURE__*/ o(S, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          L(`v2`, f) ??
                                          /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`p`, {
                                              className: `framer-styles-preset-ndfdb8`,
                                              "data-styles-preset": `Rb1UFO_Gc`,
                                              dir: `auto`,
                                              style: { "--framer-text-alignment": `left` },
                                              children: `Previous`,
                                            }),
                                          }),
                                        className: `framer-e6rly9`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ o(S, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ o(r, {
                                          children: /*#__PURE__*/ o(`h4`, {
                                            className: `framer-styles-preset-duudkk`,
                                            "data-styles-preset": `e7qqTZ3zx`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `left` },
                                            children: `Content`,
                                          }),
                                        }),
                                        className: `framer-fvmidb`,
                                        fonts: [`Inter`],
                                        text: De,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                }),
                              I !== !1 &&
                                /*#__PURE__*/ o(pe, {
                                  href: { pathVariables: { bPYcWBbA_: A }, webPageId: `FWf3vcveS` },
                                  motionChild: !0,
                                  nodeId: `coSt8TTf3`,
                                  scopeId: `FWf3vcveS`,
                                  children: /*#__PURE__*/ a(u.a, {
                                    className: `framer-sfby3t framer-o8uz0p`,
                                    "data-framer-name": `Next Post`,
                                    whileHover: J,
                                    children: [
                                      /*#__PURE__*/ o(C, {
                                        breakpoint: N,
                                        overrides: {
                                          EpwRREvFU: {
                                            children:
                                              L(`v4`, f) ??
                                              /*#__PURE__*/ o(r, {
                                                children: /*#__PURE__*/ o(`p`, {
                                                  className: `framer-styles-preset-ndfdb8`,
                                                  "data-styles-preset": `Rb1UFO_Gc`,
                                                  dir: `auto`,
                                                  style: { "--framer-text-alignment": `left` },
                                                  children: `Next`,
                                                }),
                                              }),
                                          },
                                        },
                                        children: /*#__PURE__*/ o(S, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            L(`v3`, f) ??
                                            /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`p`, {
                                                className: `framer-styles-preset-ndfdb8`,
                                                "data-styles-preset": `Rb1UFO_Gc`,
                                                dir: `auto`,
                                                style: { "--framer-text-alignment": `right` },
                                                children: `Next`,
                                              }),
                                            }),
                                          className: `framer-xb0sqe`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ o(C, {
                                        breakpoint: N,
                                        overrides: {
                                          EpwRREvFU: {
                                            children: /*#__PURE__*/ o(r, {
                                              children: /*#__PURE__*/ o(`h4`, {
                                                className: `framer-styles-preset-duudkk`,
                                                "data-styles-preset": `e7qqTZ3zx`,
                                                dir: `auto`,
                                                style: { "--framer-text-alignment": `left` },
                                                children: `The best time to visit Japan, month by month`,
                                              }),
                                            }),
                                          },
                                        },
                                        children: /*#__PURE__*/ o(S, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ o(r, {
                                            children: /*#__PURE__*/ o(`h4`, {
                                              className: `framer-styles-preset-duudkk`,
                                              "data-styles-preset": `e7qqTZ3zx`,
                                              dir: `auto`,
                                              style: { "--framer-text-alignment": `right` },
                                              children: `Content`,
                                            }),
                                          }),
                                          className: `framer-rms72u`,
                                          fonts: [`Inter`],
                                          text: k,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ o(u.div, {
                      className: `framer-6v2np7`,
                      "data-framer-name": `CTA Window`,
                      layout: P,
                      children: /*#__PURE__*/ o(C, {
                        breakpoint: N,
                        overrides: {
                          EpwRREvFU: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 1042.85),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          lYLSZr8Dm: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 1288.85),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          V8wVx6x4h: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: y((h?.y || 0) + 1476.85),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ a(B, {
                          __framer__animate: { transition: Y },
                          __framer__animateOnce: !0,
                          __framer__enter: yt,
                          __framer__exit: bt,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: y((h?.y || 0) + 1586.85),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${h?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                            srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                          },
                          className: `framer-1ogxoli`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-1n3j4ev`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ a(`div`, {
                              className: `framer-4aridy`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v5`, f) ??
                                    /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`h2`, {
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
                                  className: `framer-1cq2vbz`,
                                  "data-framer-name": `CTA Title`,
                                  effect: G,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ o(S, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v6`, f) ??
                                    /*#__PURE__*/ o(r, {
                                      children: /*#__PURE__*/ o(`p`, {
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
                                  className: `framer-jlpi79`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(z, {
                                  __framer__animate: { transition: U },
                                  __framer__animateOnce: !0,
                                  __framer__enter: xt,
                                  __framer__exit: St,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-1iusv9z`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ o(m, {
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
                                        /*#__PURE__*/ o(C, {
                                          breakpoint: N,
                                          overrides: {
                                            EpwRREvFU: { y: (h?.y || 0) + 1392.2 },
                                            lYLSZr8Dm: { y: (h?.y || 0) + 1656.2 },
                                            V8wVx6x4h: { y: (h?.y || 0) + 1874.2 },
                                          },
                                          children: /*#__PURE__*/ o(ge, {
                                            height: 48,
                                            y: (h?.y || 0) + 2004.2,
                                            children: /*#__PURE__*/ o(ce, {
                                              className: `framer-c9216n-container`,
                                              nodeId: `CU6O7H3F_`,
                                              scopeId: `FWf3vcveS`,
                                              children: /*#__PURE__*/ o(C, {
                                                breakpoint: N,
                                                overrides: {
                                                  EpwRREvFU: { pWW5qWjhH: e[3] },
                                                  lYLSZr8Dm: { pWW5qWjhH: e[2] },
                                                  V8wVx6x4h: { pWW5qWjhH: e[1] },
                                                },
                                                children: /*#__PURE__*/ o(w, {
                                                  height: `100%`,
                                                  id: `CU6O7H3F_`,
                                                  layoutId: `CU6O7H3F_`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: X(`aZ1GsZlNx`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: L(`v7`, f) ?? `Plan a trip`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ o(m, {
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
                                        /*#__PURE__*/ o(C, {
                                          breakpoint: N,
                                          overrides: {
                                            EpwRREvFU: { y: (h?.y || 0) + 1392.2 },
                                            lYLSZr8Dm: { y: (h?.y || 0) + 1656.2 },
                                            V8wVx6x4h: { y: (h?.y || 0) + 1874.2 },
                                          },
                                          children: /*#__PURE__*/ o(ge, {
                                            height: 48,
                                            y: (h?.y || 0) + 2004.2,
                                            children: /*#__PURE__*/ o(ce, {
                                              className: `framer-1aszygj-container`,
                                              nodeId: `APO3nNSaK`,
                                              scopeId: `FWf3vcveS`,
                                              children: /*#__PURE__*/ o(C, {
                                                breakpoint: N,
                                                overrides: {
                                                  EpwRREvFU: { pWW5qWjhH: e[3] },
                                                  lYLSZr8Dm: { pWW5qWjhH: e[2] },
                                                  V8wVx6x4h: { pWW5qWjhH: e[1] },
                                                },
                                                children: /*#__PURE__*/ o(w, {
                                                  height: `100%`,
                                                  id: `APO3nNSaK`,
                                                  layoutId: `APO3nNSaK`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: X(`wKFjFzeYr`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: L(`v8`, f) ?? `Browse all trips`,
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
                /*#__PURE__*/ o(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Et = [
        `.framer-dV8q2.framer-o8uz0p, .framer-dV8q2 .framer-o8uz0p { display: block; }`,
        `.framer-dV8q2.framer-1y39nw1 { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-dV8q2 .framer-1aesew8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 56px 70px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-17znv00 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-lvjznj { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; max-width: 900px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-cbt33i { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-dV8q2 .framer-zsls5, .framer-dV8q2 .framer-1ncfovi, .framer-dV8q2 .framer-lm4nh5, .framer-dV8q2 .framer-3bh6mo, .framer-dV8q2 .framer-z4f96o { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-dV8q2 .framer-b4rtkf, .framer-dV8q2 .framer-1nbsbpd { background-color: var(--token-6b58feea-494f-49d0-add9-89738681e42f); border-bottom-left-radius: 2px; border-bottom-right-radius: 2px; border-top-left-radius: 2px; border-top-right-radius: 2px; flex: none; height: 4px; position: relative; width: 4px; }`,
        `.framer-dV8q2 .framer-1u4ze7j, .framer-dV8q2 .framer-1thy0d2, .framer-dV8q2 .framer-e6rly9, .framer-dV8q2 .framer-fvmidb, .framer-dV8q2 .framer-xb0sqe, .framer-dV8q2 .framer-rms72u, .framer-dV8q2 .framer-1cq2vbz { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-dV8q2 .framer-1iau9t6 { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-dV8q2 .framer-1di3j5b { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-dV8q2 .framer-q6r5qt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-1wdc2zo { border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; flex: none; height: 640px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-dV8q2 .framer-1uf18sp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 80px 70px 96px 70px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-apioro { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: flex-start; max-width: 760px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-17bfmix { --border-bottom-width: 0px; --border-color: var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 32px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-1e8dw9w { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-dV8q2 .framer-sfby3t { align-content: flex-end; align-items: flex-end; cursor: pointer; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: 1px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-dV8q2 .framer-6v2np7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-dV8q2 .framer-1ogxoli { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-dV8q2 .framer-1n3j4ev { background: linear-gradient(180deg, rgba(24, 20, 14, 0.38) 0%, rgba(24, 20, 14, 0.62) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-dV8q2 .framer-4aridy { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-dV8q2 .framer-jlpi79 { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-dV8q2 .framer-1iusv9z { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-dV8q2 .framer-c9216n-container, .framer-dV8q2 .framer-1aszygj-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...E,
        ...Re,
        ...De,
        ...Ee,
        ...Me,
        ...Ke,
        ...et,
        ...$e,
        ...Ge,
        ...Ce,
        ...Ie,
        `.framer-dV8q2[data-border="true"]::after, .framer-dV8q2 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-dV8q2.framer-1y39nw1 { width: 1200px; } .framer-dV8q2 .framer-1aesew8 { padding: 190px 56px 52px 56px; } .framer-dV8q2 .framer-1wdc2zo { height: 560px; } .framer-dV8q2 .framer-1uf18sp { padding: 72px 56px 88px 56px; } .framer-dV8q2 .framer-1ogxoli { height: 580px; padding: 56px 44px 56px 44px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-dV8q2.framer-1y39nw1 { width: 810px; } .framer-dV8q2 .framer-1aesew8 { padding: 160px 40px 44px 40px; } .framer-dV8q2 .framer-q6r5qt { padding: 0px 10px 0px 10px; } .framer-dV8q2 .framer-1wdc2zo { height: 440px; } .framer-dV8q2 .framer-1uf18sp { padding: 60px 40px 72px 40px; } .framer-dV8q2 .framer-6v2np7 { padding: 10px 10px 0px 10px; } .framer-dV8q2 .framer-1ogxoli { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-dV8q2.framer-1y39nw1 { width: 390px; } .framer-dV8q2 .framer-1aesew8 { padding: 128px 20px 40px 20px; } .framer-dV8q2 .framer-q6r5qt { padding: 0px 8px 0px 8px; } .framer-dV8q2 .framer-1wdc2zo { height: 260px; } .framer-dV8q2 .framer-1uf18sp { padding: 48px 20px 56px 20px; } .framer-dV8q2 .framer-6v2np7 { padding: 8px 8px 0px 8px; } .framer-dV8q2 .framer-1ogxoli { height: 500px; padding: 40px 20px 40px 20px; } .framer-dV8q2 .framer-4aridy { gap: 20px; }}`,
      ]),
      ($ = h(Tt, Et, `framer-dV8q2`)),
      ($.displayName = `Post`),
      ($.defaultProps = { height: 3735, width: 1440 }),
      ie(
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
          ...lt,
          ...p(O),
          ...p(ze),
          ...p(T),
          ...p(j),
          ...p(Ne),
          ...p(Je),
          ...p(nt),
          ...p(tt),
          ...p(qe),
          ...p(D),
          ...p(P),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority;
          return x(
            [() => f.get(Q(re(t.pathVariables, `FWf3vcveS`)), n, r).preload(), () => _(w, {}, t)],
            t
          );
        },
      }),
      (Dt = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerFWf3vcveS`,
            slots: [],
            annotations: {
              framerComponentViewportWidth: `true`,
              framerIntrinsicHeight: `3735`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"V8wVx6x4h":{"layout":["fixed","auto"]},"lYLSZr8Dm":{"layout":["fixed","auto"]},"EpwRREvFU":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResponsiveScreen: `true`,
              framerColorSyntax: `true`,
              framerScrollSections: `false`,
              framerAutoSizeImages: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1440`,
              framerImmutableVariables: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Ot();
export { Dt as __FramerMetadata__, $ as default, V as queryParamNames };
//# sourceMappingURL=NliZIAt_6tVCh66WDYACdNdKnGrInyoxD1WRdAeJYZY.w_wxc7_2.mjs.map
