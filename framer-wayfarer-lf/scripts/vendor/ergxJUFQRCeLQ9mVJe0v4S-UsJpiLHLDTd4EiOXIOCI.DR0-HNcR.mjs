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
  C as ee,
  Et as v,
  K as y,
  N as b,
  O as x,
  Ot as S,
  St as te,
  V as C,
  _t as ne,
  a as re,
  b as ie,
  bt as ae,
  ct as oe,
  d as se,
  f as ce,
  ft as le,
  g as ue,
  gt as w,
  h as T,
  i as de,
  j as fe,
  lt as pe,
  m as me,
  mt as he,
  n as ge,
  nt as _e,
  pt as ve,
  rt as ye,
  u as be,
  ut as xe,
  vt as Se,
  w as E,
  wt as Ce,
  x as D,
  xt as O,
  z as k,
} from "./framer.BN-HHr3n.mjs";
import {
  A,
  C as j,
  D as M,
  E as we,
  M as N,
  O as Te,
  T as Ee,
  a as De,
  c as P,
  d as Oe,
  f as F,
  i as ke,
  j as Ae,
  k as je,
  l as Me,
  m as Ne,
  o as Pe,
  p as Fe,
  r as Ie,
  s as Le,
  u as Re,
  w as ze,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { a as Be, r as Ve } from "./hJxcFKCHH.BdfnwMBi.mjs";
import { i as I, n as He, r as Ue, t as We } from "./Y7k8qwQQa.BaQKpeTg.mjs";
import { a as Ge, r as Ke } from "./F7BTwDYzI.BNrh1hkj.mjs";
import { n as qe, t as Je } from "./mjvGhV1C3.BWsMoYOu.mjs";
import { i as Ye, n as Xe, r as Ze, t as Qe } from "./fjUDI6Y7c.D_tw3pEO.mjs";
import { i as $e, n as et, r as tt, t as nt } from "./qVaIL3jzV.Dk_TeAa4.mjs";
import { i as rt, n as it, r as at, t as ot } from "./Vtu6O3nOC.nl0c3BwW.mjs";
import { n as st, r as ct } from "./GstMZ6Ge3.BYOVRK-a.mjs";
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
function lt(e) {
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
function ut(e) {
  let t = lt(e);
  if (t) throw t;
}
var R;
function dt() {
  return (dt = e(() => {
    (y(), (R = { QcuJV1_G9: new T(() => import("./GstMZ6Ge3-0.vh8visCr.mjs")) }));
  }))();
}
var z,
  B,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  V,
  H,
  U,
  W,
  G,
  yt,
  K,
  bt,
  xt,
  St,
  q,
  Ct,
  wt,
  J,
  Tt,
  Et,
  Y,
  Dt,
  Ot,
  X,
  Z,
  Q,
  kt,
  At,
  jt,
  Mt,
  $,
  Nt;
function Pt() {
  return (Pt = e(() => {
    (u(),
      y(),
      h(),
      d(),
      ze(),
      Ke(),
      Ve(),
      qe(),
      N(),
      Te(),
      Ye(),
      Ne(),
      $e(),
      Re(),
      Pe(),
      rt(),
      I(),
      dt(),
      st(),
      (z = S(f.div)),
      (B = S(me)),
      (ft = k(j)),
      (pt = {
        A2YnsjH5h: `(min-width: 810px) and (max-width: 1199.98px)`,
        mO2Y3Nht5: `(min-width: 1440px)`,
        OqHByqwyP: `(min-width: 1200px) and (max-width: 1439.98px)`,
        OYeiNd1af: `(max-width: 809.98px)`,
      }),
      (mt = () => typeof document < `u`),
      (ht = [`destination`, `style`, `search`]),
      (gt = `framer-m1VVq`),
      (_t = {
        A2YnsjH5h: `framer-v-1p861ds`,
        mO2Y3Nht5: `framer-v-1652pjq`,
        OqHByqwyP: `framer-v-ds9pyj`,
        OYeiNd1af: `framer-v-1x3w7tb`,
      }),
      (vt = (e, t, n) => (e && t ? `position` : n)),
      (V = {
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
      (H = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (U = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: H,
        x: 0,
        y: 26,
      }),
      (W = {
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
      (G = { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (yt = {
        opacity: 0.7,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: G,
      }),
      (K = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (bt = {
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
      (xt = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: H,
        x: 0,
        y: 32,
      }),
      (St = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: G,
      }),
      (q = (e, t = {}, n) => {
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
      (Ct = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e + t
          : typeof e == `string`
            ? e
            : typeof t == `string`
              ? t
              : ``),
      (wt = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e.toLowerCase() === t.toLowerCase()
          : e === t),
      (J = (e, t, n) => ({
        from: {
          constraint: {
            left: { collection: `PeIbokq9r`, name: `UrhFNntz4`, type: `Identifier` },
            operator: `==`,
            right: { collection: `UrhFNntz4`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: {
            constraint: {
              left: { collection: `PeIbokq9r`, name: `RQk3CgO8W`, type: `Identifier` },
              operator: `==`,
              right: { collection: `RQk3CgO8W`, name: `id`, type: `Identifier` },
              type: `BinaryOperation`,
            },
            left: { alias: `PeIbokq9r`, data: Ge, type: `Collection` },
            right: { alias: `RQk3CgO8W`, data: Be, type: `Collection` },
            type: `LeftJoin`,
          },
          right: { alias: `UrhFNntz4`, data: Je, type: `Collection` },
          type: `LeftJoin`,
        },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `PeIbokq9r`, name: `BuzYUWWBH`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `OlmgI5To1`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `b7MX7ABjm`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `nwXD2vqRx`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `wPltJXMT5`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `L7mYFNkaN`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `o_eCkRGhI`, type: `Identifier` },
          { collection: `PeIbokq9r`, name: `id`, type: `Identifier` },
        ],
        where: {
          left: {
            left: {
              left: {
                left: { type: `LiteralValue`, value: e },
                operator: `==`,
                right: { type: `LiteralValue`, value: null },
                type: `BinaryOperation`,
              },
              operator: `or`,
              right: {
                left: { collection: `RQk3CgO8W`, name: `id`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
              type: `BinaryOperation`,
            },
            operator: `and`,
            right: {
              left: {
                left: { type: `LiteralValue`, value: t },
                operator: `==`,
                right: { type: `LiteralValue`, value: null },
                type: `BinaryOperation`,
              },
              operator: `or`,
              right: {
                left: { collection: `UrhFNntz4`, name: `id`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: t },
                type: `BinaryOperation`,
              },
              type: `BinaryOperation`,
            },
            type: `BinaryOperation`,
          },
          operator: `and`,
          right: {
            left: {
              left: { type: `LiteralValue`, value: n },
              operator: `==`,
              right: { type: `LiteralValue`, value: null },
              type: `BinaryOperation`,
            },
            operator: `or`,
            right: {
              arguments: [
                { collection: `PeIbokq9r`, name: `L7mYFNkaN`, type: `Identifier` },
                { type: `LiteralValue`, value: n },
              ],
              functionName: `CONTAINS`,
              type: `FunctionCall`,
            },
            type: `BinaryOperation`,
          },
          type: `BinaryOperation`,
        },
      })),
      (Tt = ({ query: e, pageSize: t, children: n }) => n(O(e))),
      (Et = {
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
      (Dt = {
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
      (Ot = {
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
      (X = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: H,
        x: 0,
        y: 22,
      }),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `mO2Y3Nht5`, Laptop: `OqHByqwyP`, Phone: `OYeiNd1af`, Tablet: `A2YnsjH5h` }),
      (kt = ({ value: e }) =>
        w()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (At = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `mO2Y3Nht5`,
      })),
      (jt = /*#__PURE__*/ l(function (e, l) {
        let u = i(null),
          d = l ?? u;
        n();
        let { activeLocale: h, contentLocale: g, setLocale: _ } = Se(),
          v = xe(),
          [y, b] = pe({ collectionId: `hJxcFKCHH`, optional: !0, parameterName: `destination` }),
          [x, S] = pe({ collectionId: `mjvGhV1C3`, optional: !0, parameterName: `style` }),
          [w, T] = Ce({ optional: !0, parameterName: `search` }),
          { style: me, className: _e, layoutId: ye, variant: O, ...k } = At(e),
          A = o(() => ct({}, g), [g]);
        ae(A);
        let [M, we] = he(O, pt, !1),
          N = fe(gt, Le, ot, Ie, Ee, Oe, nt, Qe, je, We),
          Te = t(ce)?.isLayoutTemplate,
          De = !!t(m)?.transition?.layout,
          P = vt(Te, De);
        ut(h);
        let F = () => !mt() || M !== `OYeiNd1af`,
          [ke, Ae, Me] = ve({
            allItemsLabel: L(`v4`, g) ?? `All`,
            collectionData: Be,
            isOptional: !0,
            setValue: b,
            slugId: `Xz6U7caFY`,
            titleId: `mHsHdLBBU`,
            value: y,
            variableType: `collectionreference`,
          }),
          [Ne, Pe, Fe] = ve({
            allItemsLabel: L(`v4`, g) ?? `All`,
            collectionData: Je,
            isOptional: !0,
            setValue: S,
            slugId: `CuDWidUE8`,
            titleId: `TsNw9ef9I`,
            value: x,
            variableType: `collectionreference`,
          }),
          { activeVariantCallback: Re, delay: ze } = oe(void 0),
          Ve = Re(async (...e) => {
            (b?.(void 0), S?.(void 0), T?.(void 0));
          }),
          I = ne();
        return (
          te(),
          le({}),
          /*#__PURE__*/ c(ce.Provider, {
            value: {
              activeVariantId: M,
              humanReadableVariantMap: Q,
              primaryVariantId: `mO2Y3Nht5`,
              variantClassNames: _t,
            },
            children: /*#__PURE__*/ s(p, {
              id: ye ?? `GstMZ6Ge3`,
              children: [
                /*#__PURE__*/ c(kt, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ s(f.div, {
                  ...k,
                  className: fe(N, `framer-1652pjq`, _e),
                  ref: d,
                  style: { ...me },
                  children: [
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-xs5950`,
                      "data-framer-name": `Page Header`,
                      layout: P,
                      children: /*#__PURE__*/ c(`div`, {
                        className: `framer-69gpno`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ s(z, {
                          __framer__animate: { transition: H },
                          __framer__animateOnce: !0,
                          __framer__enter: V,
                          __framer__exit: U,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.12,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-1trrm0f`,
                          "data-framer-name": `Header`,
                          children: [
                            /*#__PURE__*/ c(E, {
                              __fromCanvasComponent: !0,
                              children:
                                L(`v0`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`p`, {
                                    className: `framer-styles-preset-ndfdb8`,
                                    "data-styles-preset": `Rb1UFO_Gc`,
                                    dir: `auto`,
                                    children: `All trips`,
                                  }),
                                }),
                              className: `framer-g5wqls`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ c(E, {
                              __fromCanvasComponent: !0,
                              children:
                                L(`v1`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`h1`, {
                                    className: `framer-styles-preset-1sje1ah`,
                                    "data-styles-preset": `Vtu6O3nOC`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `start` },
                                    children: `Small-group tours and tailor-made trips`,
                                  }),
                                }),
                              className: `framer-1au64m2`,
                              effect: W,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ c(E, {
                              __fromCanvasComponent: !0,
                              children:
                                L(`v2`, g) ??
                                /*#__PURE__*/ c(r, {
                                  children: /*#__PURE__*/ c(`p`, {
                                    className: `framer-styles-preset-1gzxcaw`,
                                    "data-styles-preset": `uva9fmcUX`,
                                    dir: `auto`,
                                    children: `Twelve routes, eight countries. Filter by destination or style, or search by name. Every trip can also run privately on your dates.`,
                                  }),
                                }),
                              className: `framer-cmkhd5`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-1rd8w38`,
                      "data-framer-name": `Trip Browser`,
                      layout: P,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1pnsy37`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(z, {
                            __framer__animate: { transition: H },
                            __framer__animateOnce: !0,
                            __framer__enter: V,
                            __framer__exit: U,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.12,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1czk8gj`,
                            "data-framer-name": `Trip Finder`,
                            children: [
                              /*#__PURE__*/ c(be, {
                                className: `framer-1v25vte`,
                                "data-framer-name": `Search Input`,
                                inputName: `Search`,
                                onChange: (e) => T(e.target.value || void 0),
                                onClear: () => T(void 0),
                                placeholder: L(`v3`, g) ?? `Search trips, for example Japan`,
                                type: `text`,
                                value: w ?? ``,
                              }),
                              F() &&
                                /*#__PURE__*/ c(`div`, {
                                  className: `framer-3wed82 hidden-1x3w7tb`,
                                  "data-framer-name": `Divider`,
                                }),
                              /*#__PURE__*/ c(se, {
                                className: `framer-wxv07f`,
                                "data-framer-name": `Destination Select`,
                                inputName: `Destination`,
                                onChange: Me,
                                selectOptions: Ae,
                                value: ke,
                              }),
                              F() &&
                                /*#__PURE__*/ c(`div`, {
                                  className: `framer-2t2ya hidden-1x3w7tb`,
                                  "data-framer-name": `Divider`,
                                }),
                              /*#__PURE__*/ c(se, {
                                className: `framer-134ko79`,
                                "data-framer-name": `Style Select`,
                                inputName: `Style`,
                                onChange: Fe,
                                selectOptions: Pe,
                                value: Ne,
                              }),
                              /*#__PURE__*/ c(f.div, {
                                className: `framer-1dcpf4y`,
                                "data-framer-name": `Clear`,
                                onTap: Ve,
                                whileHover: yt,
                                children: /*#__PURE__*/ c(E, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v5`, g) ??
                                    /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-kozzdg`,
                                        "data-styles-preset": `FaVR8ioRW`,
                                        dir: `auto`,
                                        children: `Clear`,
                                      }),
                                    }),
                                  className: `framer-4qksf4`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-12yi8n3`,
                            "data-framer-name": `All Trips`,
                            children: /*#__PURE__*/ c(ge, {
                              children: /*#__PURE__*/ c(Tt, {
                                query: J(y, x, w),
                                children: (e, t, n) => {
                                  let i = e?.length ?? 0,
                                    o = wt(i, 0);
                                  return /*#__PURE__*/ s(a, {
                                    children: [
                                      e?.map(
                                        (
                                          {
                                            b7MX7ABjm: e,
                                            BuzYUWWBH: t,
                                            id: n,
                                            L7mYFNkaN: i,
                                            nwXD2vqRx: a,
                                            o_eCkRGhI: o,
                                            OlmgI5To1: l,
                                            wPltJXMT5: u,
                                          },
                                          d
                                        ) => {
                                          ((l ??= ``),
                                            (e ??= 0),
                                            (a ??= ``),
                                            (u ??= ``),
                                            (i ??= ``),
                                            (o ??= 0));
                                          let m = Ct(
                                              q(
                                                e,
                                                {
                                                  notation: `standard`,
                                                  style: `decimal`,
                                                  useGrouping: !0,
                                                },
                                                I
                                              ),
                                              L(`v6`, g) ?? ` days`
                                            ),
                                            h = q(
                                              o,
                                              {
                                                currency: `USD`,
                                                currencyDisplay: `symbol`,
                                                maximumFractionDigits: 0,
                                                notation: `standard`,
                                                style: `currency`,
                                                useGrouping: !0,
                                              },
                                              I
                                            );
                                          return /*#__PURE__*/ c(
                                            p,
                                            {
                                              id: `PeIbokq9r-${n}`,
                                              children: /*#__PURE__*/ c(ie.Provider, {
                                                value: { OlmgI5To1: l },
                                                children: /*#__PURE__*/ c(ue, {
                                                  href: {
                                                    pathVariables: { OlmgI5To1: l },
                                                    webPageId: `CqDb6JNJb`,
                                                  },
                                                  motionChild: !0,
                                                  nodeId: `CZ2GWzckD`,
                                                  scopeId: `GstMZ6Ge3`,
                                                  children: /*#__PURE__*/ c(D, {
                                                    breakpoint: M,
                                                    overrides: {
                                                      A2YnsjH5h: {
                                                        background: {
                                                          alt: ``,
                                                          fit: `fill`,
                                                          loading: C((v?.y || 0) + 667.2),
                                                          sizes: `max((min(${v?.width || `100vw`} - 80px, 1300px) - 24px) / 2, 100px)`,
                                                          ...K(t),
                                                        },
                                                      },
                                                      OqHByqwyP: {
                                                        background: {
                                                          alt: `Amalfi Coast by Foot and Ferry`,
                                                          fit: `fill`,
                                                          loading: C((v?.y || 0) + 705.2),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `max((min(${v?.width || `100vw`} - 112px, 1300px) - 48px) / 3, 260px)`,
                                                          ...K(t),
                                                        },
                                                      },
                                                      OYeiNd1af: {
                                                        background: {
                                                          alt: ``,
                                                          fit: `fill`,
                                                          loading: C((v?.y || 0) + 789.2),
                                                          sizes: `max(min(${v?.width || `100vw`} - 40px, 1300px), 100px)`,
                                                          ...K(t),
                                                        },
                                                      },
                                                    },
                                                    children: /*#__PURE__*/ s(B, {
                                                      __framer__animate: { transition: H },
                                                      __framer__animateOnce: !0,
                                                      __framer__enter: bt,
                                                      __framer__exit: xt,
                                                      __framer__styleAppearEffectEnabled: !0,
                                                      __framer__threshold: 0.04,
                                                      __perspectiveFX: !1,
                                                      __targetOpacity: 1,
                                                      as: `a`,
                                                      background: {
                                                        alt: `Amalfi Coast by Foot and Ferry`,
                                                        fit: `fill`,
                                                        loading: C((v?.y || 0) + 723.2),
                                                        pixelHeight: 1278,
                                                        pixelWidth: 1916,
                                                        sizes: `max((min(${v?.width || `100vw`} - 140px, 1300px) - 48px) / 3, 260px)`,
                                                        ...K(t),
                                                      },
                                                      className: `framer-1gca1f4 framer-ivrhcc`,
                                                      "data-framer-name": `Trip Card`,
                                                      children: [
                                                        /*#__PURE__*/ c(`div`, {
                                                          className: `framer-62aw1m`,
                                                          "data-framer-name": `Shade`,
                                                        }),
                                                        /*#__PURE__*/ c(f.div, {
                                                          className: `framer-c4ysf0`,
                                                          "data-framer-name": `Hover Veil`,
                                                          whileHover: St,
                                                        }),
                                                        /*#__PURE__*/ s(`div`, {
                                                          className: `framer-8bxfpr`,
                                                          "data-framer-name": `Chips`,
                                                          children: [
                                                            /*#__PURE__*/ c(`div`, {
                                                              className: `framer-16qn2jw`,
                                                              "data-framer-name": `Days Chip`,
                                                              children: /*#__PURE__*/ c(E, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ c(r, {
                                                                  children: /*#__PURE__*/ c(`p`, {
                                                                    className: `framer-styles-preset-kozzdg`,
                                                                    "data-styles-preset": `FaVR8ioRW`,
                                                                    dir: `auto`,
                                                                    style: {
                                                                      "--framer-text-alignment": `start`,
                                                                      "--framer-text-color": `rgb(33, 29, 22)`,
                                                                    },
                                                                    children: `0 days`,
                                                                  }),
                                                                }),
                                                                className: `framer-f2rptz`,
                                                                fonts: [`Inter`],
                                                                text: m,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                            }),
                                                            /*#__PURE__*/ c(`div`, {
                                                              className: `framer-nwhdgi`,
                                                              "data-framer-name": `Pace Chip`,
                                                              children: /*#__PURE__*/ c(E, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ c(r, {
                                                                  children: /*#__PURE__*/ c(`p`, {
                                                                    className: `framer-styles-preset-kozzdg`,
                                                                    "data-styles-preset": `FaVR8ioRW`,
                                                                    dir: `auto`,
                                                                    style: {
                                                                      "--framer-text-alignment": `start`,
                                                                      "--framer-text-color": `rgb(33, 29, 22)`,
                                                                    },
                                                                    children: `Content`,
                                                                  }),
                                                                }),
                                                                className: `framer-d62i6i`,
                                                                fonts: [`Inter`],
                                                                text: a,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                            }),
                                                          ],
                                                        }),
                                                        /*#__PURE__*/ s(`div`, {
                                                          className: `framer-1tc9ytv`,
                                                          "data-framer-name": `Body`,
                                                          children: [
                                                            /*#__PURE__*/ c(E, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ c(r, {
                                                                children: /*#__PURE__*/ c(`p`, {
                                                                  className: `framer-styles-preset-1s2anw4`,
                                                                  "data-styles-preset": `PsEinDoVZ`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                  },
                                                                  children: `Content`,
                                                                }),
                                                              }),
                                                              className: `framer-12ui0lu`,
                                                              fonts: [`Inter`],
                                                              text: u,
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                            /*#__PURE__*/ c(E, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ c(r, {
                                                                children: /*#__PURE__*/ c(`h3`, {
                                                                  className: `framer-styles-preset-2g77rh`,
                                                                  "data-styles-preset": `qVaIL3jzV`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                  },
                                                                  children: `Content`,
                                                                }),
                                                              }),
                                                              className: `framer-axeoam`,
                                                              fonts: [`Inter`],
                                                              text: i,
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                            /*#__PURE__*/ s(`div`, {
                                                              className: `framer-9q66ff`,
                                                              "data-framer-name": `Card Foot`,
                                                              children: [
                                                                /*#__PURE__*/ s(`div`, {
                                                                  className: `framer-4rcz1g`,
                                                                  "data-framer-name": `Price Row`,
                                                                  children: [
                                                                    /*#__PURE__*/ c(E, {
                                                                      __fromCanvasComponent: !0,
                                                                      children:
                                                                        L(`v7`, g) ??
                                                                        /*#__PURE__*/ c(r, {
                                                                          children: /*#__PURE__*/ c(
                                                                            `p`,
                                                                            {
                                                                              className: `framer-styles-preset-1s2anw4`,
                                                                              "data-styles-preset": `PsEinDoVZ`,
                                                                              dir: `auto`,
                                                                              style: {
                                                                                "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                              },
                                                                              children: `from`,
                                                                            }
                                                                          ),
                                                                        }),
                                                                      className: `framer-1jpumuu`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                    /*#__PURE__*/ c(E, {
                                                                      __fromCanvasComponent: !0,
                                                                      children: /*#__PURE__*/ c(r, {
                                                                        children: /*#__PURE__*/ c(
                                                                          `p`,
                                                                          {
                                                                            className: `framer-styles-preset-11734xi`,
                                                                            "data-styles-preset": `fjUDI6Y7c`,
                                                                            dir: `auto`,
                                                                            style: {
                                                                              "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                            },
                                                                            children: `$0`,
                                                                          }
                                                                        ),
                                                                      }),
                                                                      className: `framer-14cbdk8`,
                                                                      fonts: [`Inter`],
                                                                      text: h,
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                  ],
                                                                }),
                                                                /*#__PURE__*/ s(`div`, {
                                                                  className: `framer-5od0nd`,
                                                                  "data-framer-name": `View Pill`,
                                                                  children: [
                                                                    /*#__PURE__*/ c(E, {
                                                                      __fromCanvasComponent: !0,
                                                                      children:
                                                                        L(`v8`, g) ??
                                                                        /*#__PURE__*/ c(r, {
                                                                          children: /*#__PURE__*/ c(
                                                                            `p`,
                                                                            {
                                                                              className: `framer-styles-preset-kozzdg`,
                                                                              "data-styles-preset": `FaVR8ioRW`,
                                                                              dir: `auto`,
                                                                              style: {
                                                                                "--framer-text-color": `var(--token-ded72de6-2d44-4ebc-a830-490664fb6385)`,
                                                                              },
                                                                              children: `View trip`,
                                                                            }
                                                                          ),
                                                                        }),
                                                                      className: `framer-d6rc4j`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                    /*#__PURE__*/ c(E, {
                                                                      __fromCanvasComponent: !0,
                                                                      children: /*#__PURE__*/ c(r, {
                                                                        children: /*#__PURE__*/ c(
                                                                          `p`,
                                                                          {
                                                                            className: `framer-styles-preset-kozzdg`,
                                                                            "data-styles-preset": `FaVR8ioRW`,
                                                                            dir: `auto`,
                                                                            style: {
                                                                              "--framer-text-color": `var(--token-ded72de6-2d44-4ebc-a830-490664fb6385)`,
                                                                            },
                                                                            children: `→`,
                                                                          }
                                                                        ),
                                                                      }),
                                                                      className: `framer-138bhf1`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                  ],
                                                                }),
                                                              ],
                                                            }),
                                                          ],
                                                        }),
                                                      ],
                                                    }),
                                                  }),
                                                }),
                                              }),
                                            },
                                            n
                                          );
                                        }
                                      ),
                                      o !== !1 &&
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1qppvnz`,
                                          "data-framer-name": `Empty State`,
                                          children: [
                                            /*#__PURE__*/ c(E, {
                                              __fromCanvasComponent: !0,
                                              children:
                                                L(`v9`, g) ??
                                                /*#__PURE__*/ c(r, {
                                                  children: /*#__PURE__*/ c(`h4`, {
                                                    className: `framer-styles-preset-duudkk`,
                                                    "data-styles-preset": `e7qqTZ3zx`,
                                                    dir: `auto`,
                                                    children: `No trips match those filters yet.`,
                                                  }),
                                                }),
                                              className: `framer-1pgzgjl`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ c(E, {
                                              __fromCanvasComponent: !0,
                                              children:
                                                L(`v10`, g) ??
                                                /*#__PURE__*/ c(r, {
                                                  children: /*#__PURE__*/ c(`p`, {
                                                    className: `framer-styles-preset-1s2anw4`,
                                                    "data-styles-preset": `PsEinDoVZ`,
                                                    dir: `auto`,
                                                    children: `Clear the filters or tell us what you have in mind and we will build it.`,
                                                  }),
                                                }),
                                              className: `framer-m81udb`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                    ],
                                  });
                                },
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ c(f.div, {
                      className: `framer-1wqetyo`,
                      "data-framer-name": `CTA Window`,
                      layout: P,
                      children: /*#__PURE__*/ c(D, {
                        breakpoint: M,
                        overrides: {
                          A2YnsjH5h: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: C((v?.y || 0) + 1490.7),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${v?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          OqHByqwyP: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: C((v?.y || 0) + 1337.2),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${v?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          OYeiNd1af: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: C((v?.y || 0) + 1530.7),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${v?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ s(B, {
                          __framer__animate: { transition: Y },
                          __framer__animateOnce: !0,
                          __framer__enter: Et,
                          __framer__exit: Dt,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: C((v?.y || 0) + 1367.2),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${v?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                            srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                          },
                          className: `framer-1oia2yf`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ c(`div`, {
                              className: `framer-1hlmu4y`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1rwx66k`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ c(E, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v11`, g) ??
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
                                  className: `framer-31uii7`,
                                  "data-framer-name": `CTA Title`,
                                  effect: W,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ c(E, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    L(`v12`, g) ??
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
                                  className: `framer-1js9kyy`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(z, {
                                  __framer__animate: { transition: H },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Ot,
                                  __framer__exit: X,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-856xg8`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ c(ee, {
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
                                        /*#__PURE__*/ c(D, {
                                          breakpoint: M,
                                          overrides: {
                                            A2YnsjH5h: { y: (v?.y || 0) + 1858.05 },
                                            OqHByqwyP: { y: (v?.y || 0) + 1734.55 },
                                            OYeiNd1af: { y: (v?.y || 0) + 1880.05 },
                                          },
                                          children: /*#__PURE__*/ c(de, {
                                            height: 48,
                                            y: (v?.y || 0) + 1784.55,
                                            children: /*#__PURE__*/ c(re, {
                                              className: `framer-1aojc23-container`,
                                              nodeId: `KJxIh1Z8S`,
                                              scopeId: `GstMZ6Ge3`,
                                              children: /*#__PURE__*/ c(D, {
                                                breakpoint: M,
                                                overrides: {
                                                  A2YnsjH5h: { pWW5qWjhH: e[2] },
                                                  OqHByqwyP: { pWW5qWjhH: e[1] },
                                                  OYeiNd1af: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ c(j, {
                                                  height: `100%`,
                                                  id: `KJxIh1Z8S`,
                                                  layoutId: `KJxIh1Z8S`,
                                                  pWW5qWjhH: e[0],
                                                  variant: Z(`aZ1GsZlNx`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: L(`v13`, g) ?? `Plan a trip`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ c(ee, {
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
                                        /*#__PURE__*/ c(D, {
                                          breakpoint: M,
                                          overrides: {
                                            A2YnsjH5h: { y: (v?.y || 0) + 1858.05 },
                                            OqHByqwyP: { y: (v?.y || 0) + 1734.55 },
                                            OYeiNd1af: { y: (v?.y || 0) + 1880.05 },
                                          },
                                          children: /*#__PURE__*/ c(de, {
                                            height: 48,
                                            y: (v?.y || 0) + 1784.55,
                                            children: /*#__PURE__*/ c(re, {
                                              className: `framer-3wuv6p-container`,
                                              nodeId: `bwOuJEKUm`,
                                              scopeId: `GstMZ6Ge3`,
                                              children: /*#__PURE__*/ c(D, {
                                                breakpoint: M,
                                                overrides: {
                                                  A2YnsjH5h: { pWW5qWjhH: e[2] },
                                                  OqHByqwyP: { pWW5qWjhH: e[1] },
                                                  OYeiNd1af: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ c(j, {
                                                  height: `100%`,
                                                  id: `bwOuJEKUm`,
                                                  layoutId: `bwOuJEKUm`,
                                                  pWW5qWjhH: e[0],
                                                  variant: Z(`wKFjFzeYr`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: L(`v14`, g) ?? `Browse all trips`,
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
      (Mt = [
        `.framer-m1VVq.framer-ivrhcc, .framer-m1VVq .framer-ivrhcc { display: block; }`,
        `.framer-m1VVq.framer-1652pjq { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-m1VVq .framer-xs5950 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 72px 70px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-69gpno { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1trrm0f { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-g5wqls, .framer-m1VVq .framer-31uii7 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-1au64m2 { flex: none; height: auto; max-width: 1000px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-cmkhd5 { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-1rd8w38 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1pnsy37 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1czk8gj { align-content: center; align-items: center; background-color: var(--token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 0px 0px 1px var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 8px; position: relative; width: min-content; }`,
        `.framer-m1VVq .framer-1v25vte { --framer-input-background: rgba(255, 255, 255, 0); --framer-input-border-bottom-width: 1px; --framer-input-border-color: rgba(136, 136, 136, 0.1); --framer-input-border-left-width: 1px; --framer-input-border-radius-bottom-left: 999px; --framer-input-border-radius-bottom-right: 999px; --framer-input-border-radius-top-left: 999px; --framer-input-border-radius-top-right: 999px; --framer-input-border-right-width: 1px; --framer-input-border-style: solid; --framer-input-border-top-width: 1px; --framer-input-font-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-input-font-family: "Geist"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 15px; --framer-input-font-weight: 400; --framer-input-icon-mask-image: none; --framer-input-padding: 12px 18px 12px 18px; --framer-input-placeholder-color: var(--token-6b58feea-494f-49d0-add9-89738681e42f); flex: none; height: 48px; position: relative; width: 280px; }`,
        `.framer-m1VVq .framer-3wed82, .framer-m1VVq .framer-2t2ya { background-color: var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); flex: none; height: 24px; position: relative; width: 1px; }`,
        `.framer-m1VVq .framer-wxv07f, .framer-m1VVq .framer-134ko79 { --framer-input-background: rgba(255, 255, 255, 0); --framer-input-border-bottom-width: 1px; --framer-input-border-color: rgba(136, 136, 136, 0.1); --framer-input-border-left-width: 1px; --framer-input-border-radius-bottom-left: 999px; --framer-input-border-radius-bottom-right: 999px; --framer-input-border-radius-top-left: 999px; --framer-input-border-radius-top-right: 999px; --framer-input-border-right-width: 1px; --framer-input-border-style: solid; --framer-input-border-top-width: 1px; --framer-input-font-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-input-font-family: "Geist"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 15px; --framer-input-font-weight: 500; --framer-input-icon-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-input-padding: 12px 18px 12px 18px; flex: none; height: 48px; position: relative; width: 210px; }`,
        `.framer-m1VVq .framer-1dcpf4y { align-content: center; align-items: center; background-color: var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: 48px; justify-content: center; padding: 0px 20px 0px 20px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-m1VVq .framer-4qksf4, .framer-m1VVq .framer-f2rptz, .framer-m1VVq .framer-d62i6i, .framer-m1VVq .framer-14cbdk8, .framer-m1VVq .framer-d6rc4j, .framer-m1VVq .framer-138bhf1, .framer-m1VVq .framer-1pgzgjl, .framer-m1VVq .framer-m81udb { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-m1VVq .framer-12yi8n3 { display: grid; flex: none; gap: 24px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(260px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1gca1f4 { align-content: flex-start; align-items: flex-start; align-self: start; aspect-ratio: 0.8 / 1; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; cursor: pointer; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: auto; justify-content: space-between; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 18px 18px 22px 22px; position: relative; text-decoration: none; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-m1VVq .framer-62aw1m { background: linear-gradient(180deg, rgba(24, 20, 14, 0.1) 0%, rgba(24, 20, 14, 0) 30%, rgba(24, 20, 14, 0.35) 57.99999999999999%, rgba(24, 20, 14, 0.86) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-m1VVq .framer-c4ysf0 { background-color: rgba(24, 20, 14, 0.26); bottom: 0px; flex: none; left: 0px; opacity: 0; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-m1VVq .framer-8bxfpr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; pointer-events: none; position: relative; width: min-content; z-index: 3; }`,
        `.framer-m1VVq .framer-16qn2jw, .framer-m1VVq .framer-nwhdgi { align-content: center; align-items: center; background-color: rgba(252, 249, 243, 0.92); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 7px 12px 7px 12px; position: relative; width: min-content; }`,
        `.framer-m1VVq .framer-1tc9ytv { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; pointer-events: none; position: relative; width: 100%; z-index: 3; }`,
        `.framer-m1VVq .framer-12ui0lu { flex: none; height: auto; opacity: 0.8; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-axeoam { --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 2; display: -webkit-box; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-line; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-9q66ff { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 6px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-4rcz1g { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-m1VVq .framer-1jpumuu { flex: none; height: auto; opacity: 0.8; position: relative; white-space: pre; width: auto; }`,
        `.framer-m1VVq .framer-5od0nd { align-content: center; align-items: center; background-color: #ffc94a; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 10px 16px 10px 16px; position: relative; width: min-content; }`,
        `.framer-m1VVq .framer-1qppvnz { align-content: center; align-items: center; align-self: start; background-color: var(--token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3); border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; grid-column: 1 / -1; height: min-content; justify-content: center; justify-self: start; padding: 64px 24px 64px 24px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1wqetyo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-m1VVq .framer-1oia2yf { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-m1VVq .framer-1hlmu4y { background: linear-gradient(180deg, rgba(24, 20, 14, 0.38) 0%, rgba(24, 20, 14, 0.62) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-m1VVq .framer-1rwx66k { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-m1VVq .framer-1js9kyy { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-m1VVq .framer-856xg8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-m1VVq .framer-1aojc23-container, .framer-m1VVq .framer-3wuv6p-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...P,
        ...it,
        ...ke,
        ...we,
        ...F,
        ...et,
        ...Xe,
        ...A,
        ...He,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-m1VVq.framer-1652pjq { width: 1200px; } .framer-m1VVq .framer-xs5950 { padding: 190px 56px 64px 56px; } .framer-m1VVq .framer-1rd8w38 { padding: 0px 56px 100px 56px; } .framer-m1VVq .framer-1oia2yf { height: 580px; padding: 56px 44px 56px 44px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-m1VVq.framer-1652pjq { width: 810px; } .framer-m1VVq .framer-xs5950 { padding: 160px 40px 56px 40px; } .framer-m1VVq .framer-1rd8w38 { padding: 0px 40px 84px 40px; } .framer-m1VVq .framer-1czk8gj { width: 100%; } .framer-m1VVq .framer-1v25vte { flex: 1 0 0px; width: 1px; } .framer-m1VVq .framer-wxv07f, .framer-m1VVq .framer-134ko79 { width: 180px; } .framer-m1VVq .framer-12yi8n3 { grid-template-columns: repeat(2, minmax(100px, 1fr)); } .framer-m1VVq .framer-1wqetyo { padding: 10px 10px 0px 10px; } .framer-m1VVq .framer-1oia2yf { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-m1VVq.framer-1652pjq { width: 390px; } .framer-m1VVq .framer-xs5950 { padding: 128px 20px 44px 20px; } .framer-m1VVq .framer-1rd8w38 { padding: 0px 20px 68px 20px; } .framer-m1VVq .framer-1czk8gj { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; flex-direction: column; gap: 6px; padding: 10px; width: 100%; } .framer-m1VVq .framer-1v25vte, .framer-m1VVq .framer-wxv07f, .framer-m1VVq .framer-134ko79, .framer-m1VVq .framer-1dcpf4y { width: 100%; } .framer-m1VVq .framer-12yi8n3 { gap: 40px 0px; grid-template-columns: repeat(1, minmax(100px, 1fr)); } .framer-m1VVq .framer-1wqetyo { padding: 8px 8px 0px 8px; } .framer-m1VVq .framer-1oia2yf { height: 500px; padding: 40px 20px 40px 20px; } .framer-m1VVq .framer-1rwx66k { gap: 20px; }}`,
      ]),
      ($ = v(jt, Mt, `framer-m1VVq`)),
      ($.displayName = `Trips`),
      ($.defaultProps = { height: 4447.5, width: 1440 }),
      x(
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
              {
                cssFamilyName: `Geist`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Geist`,
                url: `https://fonts.gstatic.com/s/geist/v5/gyBhhwUxId8gMGYQMKR3pzfaWI_RnOM4mJPby1QNtA.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Geist`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Geist`,
                url: `https://fonts.gstatic.com/s/geist/v5/gyBhhwUxId8gMGYQMKR3pzfaWI_RruM4mJPby1QNtA.woff2`,
                weight: `500`,
              },
            ],
          },
          ...ft,
          ..._(Me),
          ..._(at),
          ..._(De),
          ..._(M),
          ..._(Fe),
          ..._(tt),
          ..._(Ze),
          ..._(Ae),
          ..._(Ue),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = (async () => {
              let e = await (async () => {
                let e = t.pathVariables?.destination ?? ``;
                if (!e) return ``;
                let r = t.collectionUtils?.get(`hJxcFKCHH`);
                return r ? ((await r.getRecordIdBySlug(e, n)) ?? ``) : ``;
              })();
              return {
                aHHiVBy9W1: await (async () => {
                  let e = t.pathVariables?.style ?? ``;
                  if (!e) return ``;
                  let r = t.collectionUtils?.get(`mjvGhV1C3`);
                  return r ? ((await r.getRecordIdBySlug(e, n)) ?? ``) : ``;
                })(),
                l4kzp4nz21: e,
                zZvMOG0T71: t.pathVariables?.search ?? void 0,
              };
            })();
          return (
            i.catch(() => {}),
            _e(
              [
                () =>
                  i.then(({ l4kzp4nz21: e, aHHiVBy9W1: i, zZvMOG0T71: a }) =>
                    ye(() => g.get(J(e, i, a), n, r).preload(), t)
                  ),
                () => b(j, {}, t),
              ],
              t
            )
          );
        },
      }),
      (Nt = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerGstMZ6Ge3`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicHeight: `4447.5`,
              framerImmutableVariables: `true`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `false`,
              framerColorSyntax: `true`,
              framerComponentViewportWidth: `true`,
              framerIntrinsicWidth: `1440`,
              framerContractVersion: `1`,
              framerAcceptsLayoutTemplate: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"OqHByqwyP":{"layout":["fixed","auto"]},"A2YnsjH5h":{"layout":["fixed","auto"]},"OYeiNd1af":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Pt();
export { Nt as __FramerMetadata__, $ as default, ht as queryParamNames };
//# sourceMappingURL=ergxJUFQRCeLQ9mVJe0v4S-UsJpiLHLDTd4EiOXIOCI.DR0-HNcR.mjs.map
