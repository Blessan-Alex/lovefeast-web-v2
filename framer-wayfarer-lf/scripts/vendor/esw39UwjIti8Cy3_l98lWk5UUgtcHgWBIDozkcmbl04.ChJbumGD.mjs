import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  c as a,
  j as ee,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.Dxe_2v0O.mjs";
import { T as d, i as f, o as te, t as p } from "./motion.7CMlxStm.mjs";
import {
  $ as m,
  B as h,
  C as ne,
  Et as g,
  K as _,
  N as v,
  O as y,
  Ot as b,
  St as re,
  V as x,
  a as ie,
  b as ae,
  bt as oe,
  f as se,
  ft as ce,
  g as le,
  gt as ue,
  h as S,
  i as de,
  j as C,
  m as w,
  mt as fe,
  n as pe,
  nt as me,
  ut as he,
  vt as ge,
  w as T,
  x as E,
  xt as D,
  z as O,
} from "./framer.BN-HHr3n.mjs";
import {
  C as k,
  S as A,
  a as j,
  b as _e,
  c as ve,
  d as ye,
  f as be,
  i as xe,
  l as Se,
  m as Ce,
  o as we,
  p as Te,
  r as Ee,
  s as De,
  u as Oe,
  w as ke,
  x as Ae,
  y as je,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { a as Me, r as Ne } from "./hJxcFKCHH.BdfnwMBi.mjs";
import { i as Pe, n as Fe, r as Ie, t as Le } from "./nCpnKp6At.tuSqbe4P.mjs";
import { n as Re, r as ze } from "./lFKa3CRCG.cv8DU_Ws.mjs";
function M(e, t) {
  for (; t;) {
    let n = N[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Be(e) {
  let t = [];
  for (; e;) {
    let n = N[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function Ve(e) {
  let t = Be(e);
  if (t) throw t;
}
var N;
function P() {
  return (P = e(() => {
    (_(), (N = { QcuJV1_G9: new S(() => import("./lFKa3CRCG-0.DAIxeLjP.mjs")) }));
  }))();
}
var F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  He,
  Ue,
  Y,
  We,
  X,
  Z,
  Ge,
  Ke,
  qe,
  Je,
  Q,
  Ye,
  Xe,
  Ze,
  Qe,
  $,
  $e;
function et() {
  return (et = e(() => {
    (l(),
      _(),
      p(),
      u(),
      ke(),
      Ne(),
      A(),
      Pe(),
      Ce(),
      Oe(),
      we(),
      P(),
      Re(),
      (F = b(d.div)),
      (I = b(w)),
      (L = O(k)),
      (R = {
        i5tCtqVyc: `(min-width: 1440px)`,
        mk0Ni0XFe: `(min-width: 810px) and (max-width: 1199.98px)`,
        thtkUNaJz: `(max-width: 809.98px)`,
        yv4swF5IX: `(min-width: 1200px) and (max-width: 1439.98px)`,
      }),
      (z = []),
      (B = `framer-OTRQE`),
      (V = {
        i5tCtqVyc: `framer-v-10ipeam`,
        mk0Ni0XFe: `framer-v-1cmz6zy`,
        thtkUNaJz: `framer-v-mjikny`,
        yv4swF5IX: `framer-v-105lbiy`,
      }),
      (H = (e, t, n) => (e && t ? `position` : n)),
      (U = {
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
      (W = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (G = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: W,
        x: 0,
        y: 26,
      }),
      (K = {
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
      (q = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (J = {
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
      (He = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: W,
        x: 0,
        y: 32,
      }),
      (Ue = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` },
      }),
      (Y = () => ({
        from: { alias: `WeBuH9avv`, data: Me, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `WeBuH9avv`, name: `Ou40qAU_1`, type: `Identifier` },
          { collection: `WeBuH9avv`, name: `Xz6U7caFY`, type: `Identifier` },
          { collection: `WeBuH9avv`, name: `kcezysoft`, type: `Identifier` },
          { collection: `WeBuH9avv`, name: `mHsHdLBBU`, type: `Identifier` },
          { collection: `WeBuH9avv`, name: `id`, type: `Identifier` },
        ],
      })),
      (We = ({ query: e, pageSize: t, children: n }) => n(D(e))),
      (X = {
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
      (Z = { delay: 0, duration: 1.2, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Ge = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        transition: Z,
        x: 0,
        y: 0,
      }),
      (Ke = {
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
      (qe = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: W,
        x: 0,
        y: 22,
      }),
      (Je = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `i5tCtqVyc`, Laptop: `yv4swF5IX`, Phone: `thtkUNaJz`, Tablet: `mk0Ni0XFe` }),
      (Ye = ({ value: e }) =>
        ue()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Xe = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `i5tCtqVyc`,
      })),
      (Ze = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: p, contentLocale: m, setLocale: h } = ge(),
          g = he(),
          { style: _, className: v, layoutId: y, variant: b, ...ue } = Xe(e),
          S = ee(() => ze({}, m), [m]);
        oe(S);
        let [w, me] = fe(b, R, !1),
          D = C(B, De, je, Ee, ye, Le),
          O = t(se)?.isLayoutTemplate,
          A = !!t(te)?.transition?.layout,
          j = H(O, A);
        return (
          Ve(p),
          re(),
          ce({}),
          /*#__PURE__*/ s(se.Provider, {
            value: {
              activeVariantId: w,
              humanReadableVariantMap: Q,
              primaryVariantId: `i5tCtqVyc`,
              variantClassNames: V,
            },
            children: /*#__PURE__*/ o(f, {
              id: y ?? `lFKa3CRCG`,
              children: [
                /*#__PURE__*/ s(Ye, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ o(d.div, {
                  ...ue,
                  className: C(D, `framer-10ipeam`, v),
                  ref: u,
                  style: { ..._ },
                  children: [
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-93eaid`,
                      "data-framer-name": `Page Header`,
                      layout: j,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1thufdw`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ o(F, {
                          __framer__animate: { transition: W },
                          __framer__animateOnce: !0,
                          __framer__enter: U,
                          __framer__exit: G,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.12,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-rt8j9h`,
                          "data-framer-name": `Header`,
                          children: [
                            /*#__PURE__*/ s(T, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v0`, m) ??
                                /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-ndfdb8`,
                                    "data-styles-preset": `Rb1UFO_Gc`,
                                    dir: `auto`,
                                    children: `ACTIVITIES`,
                                  }),
                                }),
                              className: `framer-1x5omnr`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(T, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v1`, m) ??
                                /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`h2`, {
                                    className: `framer-styles-preset-1rq5r93`,
                                    "data-styles-preset": `DG4T_Rgv1`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `start` },
                                    children: `Weekly Gatherings`,
                                  }),
                                }),
                              className: `framer-7x9ads`,
                              effect: K,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(T, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v2`, m) ??
                                /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1gzxcaw`,
                                    "data-styles-preset": `uva9fmcUX`,
                                    dir: `auto`,
                                    children: `We only sell places our own team has traveled, with guides who live there. Pick a country to see when to go and which trips run there.`,
                                  }),
                                }),
                              className: `framer-18o4mbf`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-3hw2b7`,
                      "data-framer-name": `Destination Grid Section`,
                      layout: j,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-6dizde`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-t7f2me`,
                          "data-framer-name": `Destination Grid`,
                          children: /*#__PURE__*/ s(pe, {
                            children: /*#__PURE__*/ s(We, {
                              query: Y(),
                              children: (e, t, n) =>
                                /*#__PURE__*/ s(a, {
                                  children: e?.map(
                                    (
                                      {
                                        id: e,
                                        kcezysoft: t,
                                        mHsHdLBBU: n,
                                        Ou40qAU_1: i,
                                        Xz6U7caFY: a,
                                      },
                                      ee
                                    ) => (
                                      (a ??= ``),
                                      (t ??= ``),
                                      (n ??= ``),
                                      /*#__PURE__*/ s(
                                        f,
                                        {
                                          id: `WeBuH9avv-${e}`,
                                          children: /*#__PURE__*/ s(ae.Provider, {
                                            value: { Xz6U7caFY: a },
                                            children: /*#__PURE__*/ s(le, {
                                              href: {
                                                pathVariables: { Xz6U7caFY: a },
                                                webPageId: `qxU2rE4Cw`,
                                              },
                                              motionChild: !0,
                                              nodeId: `GA7y1UsZY`,
                                              scopeId: `lFKa3CRCG`,
                                              children: /*#__PURE__*/ s(E, {
                                                breakpoint: w,
                                                overrides: {
                                                  mk0Ni0XFe: {
                                                    background: {
                                                      alt: ``,
                                                      fit: `fill`,
                                                      loading: x((g?.y || 0) + 563.6),
                                                      sizes: `max((min(${g?.width || `100vw`} - 80px, 1300px) - 24px) / 2, 100px)`,
                                                      ...q(i),
                                                    },
                                                  },
                                                  thtkUNaJz: {
                                                    background: {
                                                      alt: ``,
                                                      fit: `fill`,
                                                      loading: x((g?.y || 0) + 519.6),
                                                      sizes: `max(min(${g?.width || `100vw`} - 40px, 1300px), 100px)`,
                                                      ...q(i),
                                                    },
                                                  },
                                                  yv4swF5IX: {
                                                    background: {
                                                      alt: `Italy travel guide and tours`,
                                                      fit: `fill`,
                                                      loading: x((g?.y || 0) + 601.6),
                                                      pixelHeight: 1278,
                                                      pixelWidth: 1916,
                                                      sizes: `max((min(${g?.width || `100vw`} - 112px, 1300px) - 24px) / 2, 220px)`,
                                                      ...q(i),
                                                    },
                                                  },
                                                },
                                                children: /*#__PURE__*/ o(I, {
                                                  __framer__animate: { transition: W },
                                                  __framer__animateOnce: !0,
                                                  __framer__enter: J,
                                                  __framer__exit: He,
                                                  __framer__styleAppearEffectEnabled: !0,
                                                  __framer__threshold: 0.04,
                                                  __perspectiveFX: !1,
                                                  __targetOpacity: 1,
                                                  as: `a`,
                                                  background: {
                                                    alt: `Italy travel guide and tours`,
                                                    fit: `fill`,
                                                    loading: x((g?.y || 0) + 619.6),
                                                    pixelHeight: 1278,
                                                    pixelWidth: 1916,
                                                    sizes: `max((min(${g?.width || `100vw`} - 140px, 1300px) - 24px) / 2, 220px)`,
                                                    ...q(i),
                                                  },
                                                  className: `framer-1av4bol framer-lclfb1`,
                                                  "data-framer-name": `Destination Card`,
                                                  children: [
                                                    /*#__PURE__*/ s(`div`, {
                                                      className: `framer-93efy1`,
                                                      "data-framer-name": `Shade`,
                                                    }),
                                                    /*#__PURE__*/ s(d.div, {
                                                      className: `framer-11p7ts5`,
                                                      "data-framer-name": `Hover Veil`,
                                                      whileHover: Ue,
                                                    }),
                                                    /*#__PURE__*/ o(`div`, {
                                                      className: `framer-v0gxlh`,
                                                      "data-framer-name": `Caption`,
                                                      children: [
                                                        /*#__PURE__*/ s(T, {
                                                          __fromCanvasComponent: !0,
                                                          children: /*#__PURE__*/ s(r, {
                                                            children: /*#__PURE__*/ s(`p`, {
                                                              className: `framer-styles-preset-1s2anw4`,
                                                              "data-styles-preset": `PsEinDoVZ`,
                                                              dir: `auto`,
                                                              style: {
                                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                                              },
                                                              children: `Content`,
                                                            }),
                                                          }),
                                                          className: `framer-zmtw44`,
                                                          fonts: [`Inter`],
                                                          text: t,
                                                          verticalAlignment: `top`,
                                                          withExternalLayout: !0,
                                                        }),
                                                        /*#__PURE__*/ s(T, {
                                                          __fromCanvasComponent: !0,
                                                          children: /*#__PURE__*/ s(r, {
                                                            children: /*#__PURE__*/ s(`h2`, {
                                                              className: `framer-styles-preset-1bjccku`,
                                                              "data-styles-preset": `nCpnKp6At`,
                                                              dir: `auto`,
                                                              style: {
                                                                "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                              },
                                                              children: `Malayalam Service`,
                                                            }),
                                                          }),
                                                          className: `framer-1xmm6g6`,
                                                          fonts: [`Inter`],
                                                          text: n,
                                                          verticalAlignment: `top`,
                                                          withExternalLayout: !0,
                                                        }),
                                                      ],
                                                    }),
                                                  ],
                                                }),
                                              }),
                                            }),
                                          }),
                                        },
                                        e
                                      )
                                    )
                                  ),
                                }),
                            }),
                          }),
                        }),
                      }),
                    }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-ecd6yt`,
                      "data-framer-name": `CTA Window`,
                      layout: j,
                      children: /*#__PURE__*/ s(E, {
                        breakpoint: w,
                        overrides: {
                          mk0Ni0XFe: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1600,
                              intrinsicWidth: 2400,
                              loading: x((g?.y || 0) + 1965.6),
                              pixelHeight: 1600,
                              pixelWidth: 2400,
                              sizes: `calc(${g?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg`,
                              srcSet: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-f0089e.jpg 512w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-a23b50.jpg 1024w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E.jpg 2048w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg 2400w`,
                            },
                          },
                          thtkUNaJz: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1600,
                              intrinsicWidth: 2400,
                              loading: x((g?.y || 0) + 1975.6),
                              pixelHeight: 1600,
                              pixelWidth: 2400,
                              sizes: `calc(${g?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg`,
                              srcSet: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-f0089e.jpg 512w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-a23b50.jpg 1024w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E.jpg 2048w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg 2400w`,
                            },
                          },
                          yv4swF5IX: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              intrinsicHeight: 1600,
                              intrinsicWidth: 2400,
                              loading: x((g?.y || 0) + 2141.6),
                              pixelHeight: 1600,
                              pixelWidth: 2400,
                              sizes: `calc(${g?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg`,
                              srcSet: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-f0089e.jpg 512w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-a23b50.jpg 1024w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E.jpg 2048w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg 2400w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ o(I, {
                          __framer__animate: { transition: Z },
                          __framer__animateOnce: !0,
                          __framer__enter: X,
                          __framer__exit: Ge,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            intrinsicHeight: 1600,
                            intrinsicWidth: 2400,
                            loading: x((g?.y || 0) + 2171.6),
                            pixelHeight: 1600,
                            pixelWidth: 2400,
                            sizes: `calc(${g?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg`,
                            srcSet: `../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-f0089e.jpg 512w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-a23b50.jpg 1024w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E.jpg 2048w,../../assets/images/6ZgxI0atNF4r9634ICqTd8KqJ3E-6a0052.jpg 2400w`,
                          },
                          className: `framer-12nuqds`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1rpdpz6`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-nyv04b`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ s(T, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v3`, m) ??
                                    /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`h2`, {
                                        className: `framer-styles-preset-1rq5r93`,
                                        "data-styles-preset": `DG4T_Rgv1`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                        },
                                        children: /*#__PURE__*/ s(`strong`, {
                                          children: `Beyond Our Gatherings`,
                                        }),
                                      }),
                                    }),
                                  className: `framer-111307g`,
                                  "data-framer-name": `CTA Title`,
                                  effect: K,
                                  fonts: [`Inter`, `Inter-Bold`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(T, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v4`, m) ??
                                    /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-1gzxcaw`,
                                        "data-styles-preset": `uva9fmcUX`,
                                        dir: `auto`,
                                        style: {
                                          "--framer-text-alignment": `center`,
                                          "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                        },
                                        children: `Events and activities that we have done through the years.`,
                                      }),
                                    }),
                                  className: `framer-y6jc4a`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(F, {
                                  __framer__animate: { transition: W },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Ke,
                                  __framer__exit: qe,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-1jj9b7m`,
                                  "data-framer-name": `Buttons`,
                                  children: /*#__PURE__*/ s(ne, {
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
                                      /*#__PURE__*/ s(E, {
                                        breakpoint: w,
                                        overrides: {
                                          mk0Ni0XFe: { y: (g?.y || 0) + 2337.15 },
                                          thtkUNaJz: { y: (g?.y || 0) + 2329.15 },
                                          yv4swF5IX: { y: (g?.y || 0) + 2543.15 },
                                        },
                                        children: /*#__PURE__*/ s(de, {
                                          height: 48,
                                          y: (g?.y || 0) + 2593.15,
                                          children: /*#__PURE__*/ s(ie, {
                                            className: `framer-1nheejz-container`,
                                            nodeId: `n9ds8oYob`,
                                            scopeId: `lFKa3CRCG`,
                                            children: /*#__PURE__*/ s(E, {
                                              breakpoint: w,
                                              overrides: {
                                                mk0Ni0XFe: { pWW5qWjhH: e[2] },
                                                thtkUNaJz: { pWW5qWjhH: e[3] },
                                                yv4swF5IX: { pWW5qWjhH: e[1] },
                                              },
                                              children: /*#__PURE__*/ s(k, {
                                                height: `100%`,
                                                id: `n9ds8oYob`,
                                                layoutId: `n9ds8oYob`,
                                                nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                pWW5qWjhH: e[0],
                                                TRAYF7b4g: `rgb(0, 0, 0)`,
                                                variant: Je(`wKFjFzeYr`),
                                                width: `100%`,
                                                Y7qDZ5WnG: M(`v5`, m) ?? `Explore Events`,
                                              }),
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
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Qe = [
        `.framer-OTRQE.framer-lclfb1, .framer-OTRQE .framer-lclfb1 { display: block; }`,
        `.framer-OTRQE.framer-10ipeam { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-OTRQE .framer-93eaid { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 72px 70px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-1thufdw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-rt8j9h { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-1x5omnr, .framer-OTRQE .framer-zmtw44, .framer-OTRQE .framer-1xmm6g6, .framer-OTRQE .framer-111307g { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OTRQE .framer-7x9ads { flex: none; height: auto; max-width: 1000px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OTRQE .framer-18o4mbf { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OTRQE .framer-3hw2b7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-6dizde { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-t7f2me { display: grid; flex: none; gap: 24px; grid-auto-rows: min-content; grid-template-columns: repeat(2, minmax(220px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-1av4bol { align-content: flex-start; align-items: flex-start; align-self: start; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; cursor: pointer; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 460px; justify-content: flex-end; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: relative; text-decoration: none; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-OTRQE .framer-93efy1 { background: linear-gradient(180deg, rgba(24, 20, 14, 0) 45%, rgba(24, 20, 14, 0.72) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-OTRQE .framer-11p7ts5 { background-color: rgba(24, 20, 14, 0.28); bottom: 411px; flex: none; left: 0px; opacity: 0; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-OTRQE .framer-v0gxlh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 0px; pointer-events: none; position: relative; width: 100%; z-index: 3; }`,
        `.framer-OTRQE .framer-ecd6yt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-OTRQE .framer-12nuqds { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-OTRQE .framer-1rpdpz6 { background: linear-gradient(180deg, rgba(24, 20, 14, 0.58) 0%, rgba(24, 20, 14, 0.5) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-OTRQE .framer-nyv04b { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-OTRQE .framer-y6jc4a { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OTRQE .framer-1jj9b7m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-OTRQE .framer-1nheejz-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...ve,
        ..._e,
        ...xe,
        ...be,
        ...Fe,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-OTRQE.framer-10ipeam { width: 1200px; } .framer-OTRQE .framer-93eaid { padding: 190px 56px 64px 56px; } .framer-OTRQE .framer-3hw2b7 { padding: 0px 56px 100px 56px; } .framer-OTRQE .framer-12nuqds { height: 580px; padding: 56px 44px 56px 44px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-OTRQE.framer-10ipeam { width: 810px; } .framer-OTRQE .framer-93eaid { padding: 160px 40px 56px 40px; } .framer-OTRQE .framer-3hw2b7 { padding: 0px 40px 84px 40px; } .framer-OTRQE .framer-t7f2me { grid-template-columns: repeat(2, minmax(100px, 1fr)); } .framer-OTRQE .framer-1av4bol { height: 420px; } .framer-OTRQE .framer-ecd6yt { padding: 10px 10px 0px 10px; } .framer-OTRQE .framer-12nuqds { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-OTRQE.framer-10ipeam { width: 390px; } .framer-OTRQE .framer-93eaid { padding: 128px 20px 44px 20px; } .framer-OTRQE .framer-3hw2b7 { padding: 0px 20px 68px 20px; } .framer-OTRQE .framer-t7f2me { gap: 12px; grid-template-columns: repeat(1, minmax(100px, 1fr)); } .framer-OTRQE .framer-1av4bol { height: 220px; padding: 16px; } .framer-OTRQE .framer-ecd6yt { padding: 8px 8px 0px 8px; } .framer-OTRQE .framer-12nuqds { height: 500px; padding: 40px 20px 40px 20px; } .framer-OTRQE .framer-nyv04b { gap: 20px; }}`,
      ]),
      ($ = g(Ze, Qe, `framer-OTRQE`)),
      ($.displayName = `Destinations`),
      ($.defaultProps = { height: 3545, width: 1440 }),
      y(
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
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
                weight: `700`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
                weight: `700`,
              },
            ],
          },
          ...L,
          ...h(Se),
          ...h(Ae),
          ...h(j),
          ...h(Te),
          ...h(Ie),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = m.get(Y(), n, r);
          return me([() => i.preload(), () => v(k, {}, t)], t);
        },
      }),
      ($e = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerlFKa3CRCG`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"yv4swF5IX":{"layout":["fixed","auto"]},"mk0Ni0XFe":{"layout":["fixed","auto"]},"thtkUNaJz":{"layout":["fixed","auto"]}}}`,
              framerIntrinsicHeight: `3545`,
              framerScrollSections: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerColorSyntax: `true`,
              framerIntrinsicWidth: `1440`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerImmutableVariables: `true`,
              framerComponentViewportWidth: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
et();
export { $e as __FramerMetadata__, $ as default, z as queryParamNames };
//# sourceMappingURL=esw39UwjIti8Cy3_l98lWk5UUgtcHgWBIDozkcmbl04.ChJbumGD.mjs.map
