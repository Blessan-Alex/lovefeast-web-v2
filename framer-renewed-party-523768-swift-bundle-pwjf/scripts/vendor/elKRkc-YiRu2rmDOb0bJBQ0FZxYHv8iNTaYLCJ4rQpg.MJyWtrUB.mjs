import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as ee,
  j as te,
  l as i,
  o as a,
  p as o,
  s,
  w as c,
} from "./react.Dxe_2v0O.mjs";
import { T as l, i as ne, o as re, t as u } from "./motion.7CMlxStm.mjs";
import {
  B as d,
  Et as ie,
  K as f,
  O as p,
  Ot as m,
  bt as ae,
  f as h,
  ft as g,
  gt as _,
  h as v,
  j as y,
  mt as oe,
  ut as se,
  vt as ce,
  w as b,
} from "./framer.BN-HHr3n.mjs";
import {
  a as x,
  c as S,
  i as le,
  l as C,
  o as w,
  r as ue,
  s as de,
  u as T,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { i as E, n as fe, r as pe, t as D } from "./Vtu6O3nOC.nl0c3BwW.mjs";
import {
  a as me,
  c as he,
  i as ge,
  n as _e,
  o as ve,
  r as ye,
  s as O,
  t as k,
} from "./WkJp8fO3i.ziq9v8sY.mjs";
import { n as A, r as j } from "./woUCUWQdi.DIaDqA-s.mjs";
function M(e, t) {
  for (; t;) {
    let n = P[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function N(e) {
  let t = [];
  for (; e;) {
    let n = P[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function be(e) {
  let t = N(e);
  if (t) throw t;
}
var P;
function F() {
  return (F = e(() => {
    (f(), (P = { QcuJV1_G9: new v(() => import("./woUCUWQdi-0.Dc0T9VLQ.mjs")) }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      f(),
      u(),
      c(),
      he(),
      T(),
      w(),
      E(),
      ge(),
      F(),
      A(),
      (I = m(l.div)),
      (L = {
        A0GXq5CIL: `(min-width: 1200px) and (max-width: 1439.98px)`,
        O0hvUMOdG: `(min-width: 810px) and (max-width: 1199.98px)`,
        RuXmRf1Vb: `(max-width: 809.98px)`,
        v3CPTI3g2: `(min-width: 1440px)`,
      }),
      (R = []),
      (z = `framer-EinoG`),
      (B = {
        A0GXq5CIL: `framer-v-1117gah`,
        O0hvUMOdG: `framer-v-qwbf9d`,
        RuXmRf1Vb: `framer-v-3a3gpp`,
        v3CPTI3g2: `framer-v-13n9ejl`,
      }),
      (V = (e, t, n) => (e && t ? `position` : n)),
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
      (K = { Desktop: `v3CPTI3g2`, Laptop: `A0GXq5CIL`, Phone: `RuXmRf1Vb`, Tablet: `O0hvUMOdG` }),
      (q = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `v3CPTI3g2`,
      })),
      (Y = /*#__PURE__*/ o(function (e, o) {
        let s = ee(null),
          c = o ?? s,
          u = n(),
          { activeLocale: d, setLocale: ie } = ce();
        se();
        let { style: f, className: p, layoutId: m, variant: _, ...v } = J(e),
          x = te(() => j({}, d), [d]);
        ae(x);
        let [S, le] = oe(_, L, !1),
          C = y(z, de, D, ue, me, k),
          w = t(h)?.isLayoutTemplate,
          T = !!t(re)?.transition?.layout,
          E = V(w, T);
        return (
          be(d),
          g({}),
          /*#__PURE__*/ a(h.Provider, {
            value: {
              activeVariantId: S,
              humanReadableVariantMap: K,
              primaryVariantId: `v3CPTI3g2`,
              variantClassNames: B,
            },
            children: /*#__PURE__*/ i(ne, {
              id: m ?? u,
              children: [
                /*#__PURE__*/ a(q, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ i(l.div, {
                  ...v,
                  className: y(C, `framer-13n9ejl`, p),
                  ref: c,
                  style: { ...f },
                  children: [
                    /*#__PURE__*/ a(l.div, {
                      className: `framer-1t5okg`,
                      "data-framer-name": `Page Header`,
                      layout: E,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-1lutuel`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ i(I, {
                          __framer__animate: { transition: U },
                          __framer__animateOnce: !0,
                          __framer__enter: H,
                          __framer__exit: W,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.12,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-15nn5po`,
                          "data-framer-name": `Header`,
                          children: [
                            /*#__PURE__*/ a(b, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v0`, d) ??
                                /*#__PURE__*/ a(r, {
                                  children: /*#__PURE__*/ a(`p`, {
                                    className: `framer-styles-preset-ndfdb8`,
                                    "data-styles-preset": `Rb1UFO_Gc`,
                                    dir: `auto`,
                                    children: `Legal`,
                                  }),
                                }),
                              className: `framer-3nai1j`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(b, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v1`, d) ??
                                /*#__PURE__*/ a(r, {
                                  children: /*#__PURE__*/ a(`h1`, {
                                    className: `framer-styles-preset-1sje1ah`,
                                    "data-styles-preset": `Vtu6O3nOC`,
                                    dir: `auto`,
                                    style: { "--framer-text-alignment": `start` },
                                    children: `Booking terms`,
                                  }),
                                }),
                              className: `framer-1n6u1lj`,
                              effect: G,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ a(b, {
                              __fromCanvasComponent: !0,
                              children:
                                M(`v2`, d) ??
                                /*#__PURE__*/ a(r, {
                                  children: /*#__PURE__*/ a(`p`, {
                                    className: `framer-styles-preset-1gzxcaw`,
                                    "data-styles-preset": `uva9fmcUX`,
                                    dir: `auto`,
                                    children: `Last updated September 1, 2026. This is placeholder text for the template. Replace it with your own policy before you publish.`,
                                  }),
                                }),
                              className: `framer-z5fcgd`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ a(l.div, {
                      className: `framer-eljyp0`,
                      "data-framer-name": `Legal Body`,
                      layout: E,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-1i5lqf0`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ i(I, {
                          __framer__animate: { transition: U },
                          __framer__animateOnce: !0,
                          __framer__enter: H,
                          __framer__exit: W,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-1ov02yw`,
                          "data-framer-name": `Legal Text`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1ye55xt`,
                              "data-framer-name": `Legal Block`,
                              children: [
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v3`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`h2`, {
                                        className: `framer-styles-preset-1eajgbo`,
                                        "data-styles-preset": `kUyHvQMnm`,
                                        dir: `auto`,
                                        children: `Deposits and payment`,
                                      }),
                                    }),
                                  className: `framer-jb2p1h`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v4`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-rv3a6m`,
                                        "data-styles-preset": `WkJp8fO3i`,
                                        dir: `auto`,
                                        children: `A deposit of 20 percent confirms your place. The balance is due 60 days before departure. Prices are per person in US dollars and are fixed once your deposit is paid.`,
                                      }),
                                    }),
                                  className: `framer-ru8ufb`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1ts2a8k`,
                              "data-framer-name": `Legal Block`,
                              children: [
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v5`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`h2`, {
                                        className: `framer-styles-preset-1eajgbo`,
                                        "data-styles-preset": `kUyHvQMnm`,
                                        dir: `auto`,
                                        children: `Changes and cancellations`,
                                      }),
                                    }),
                                  className: `framer-1uqv20f`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v6`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-rv3a6m`,
                                        "data-styles-preset": `WkJp8fO3i`,
                                        dir: `auto`,
                                        children: `Cancel more than 60 days before departure and we refund everything except the deposit, which is held as credit for two years. Inside 60 days, refunds depend on what we can recover from suppliers.`,
                                      }),
                                    }),
                                  className: `framer-efzvye`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-a0oog8`,
                              "data-framer-name": `Legal Block`,
                              children: [
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v7`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`h2`, {
                                        className: `framer-styles-preset-1eajgbo`,
                                        "data-styles-preset": `kUyHvQMnm`,
                                        dir: `auto`,
                                        children: `If we change your trip`,
                                      }),
                                    }),
                                  className: `framer-1mbs7mc`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v8`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-rv3a6m`,
                                        "data-styles-preset": `WkJp8fO3i`,
                                        dir: `auto`,
                                        children: `If we cancel a departure you may choose a full refund or a transfer to another date. Minor route changes caused by weather, strikes or closures do not qualify for a refund.`,
                                      }),
                                    }),
                                  className: `framer-ptz85t`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1bn3b50`,
                              "data-framer-name": `Legal Block`,
                              children: [
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v9`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`h2`, {
                                        className: `framer-styles-preset-1eajgbo`,
                                        "data-styles-preset": `kUyHvQMnm`,
                                        dir: `auto`,
                                        children: `Insurance and fitness`,
                                      }),
                                    }),
                                  className: `framer-1u2m8g1`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    M(`v10`, d) ??
                                    /*#__PURE__*/ a(r, {
                                      children: /*#__PURE__*/ a(`p`, {
                                        className: `framer-styles-preset-rv3a6m`,
                                        "data-styles-preset": `WkJp8fO3i`,
                                        dir: `auto`,
                                        children: `Travel insurance covering medical costs and evacuation is required on every trip. Please read the pace rating on the trip page and talk to us if you are unsure.`,
                                      }),
                                    }),
                                  className: `framer-9q797f`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ a(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (X = [
        `.framer-EinoG.framer-4xe008, .framer-EinoG .framer-4xe008 { display: block; }`,
        `.framer-EinoG.framer-13n9ejl { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-EinoG .framer-1t5okg { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 72px 70px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-1lutuel { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-15nn5po { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-3nai1j, .framer-EinoG .framer-jb2p1h, .framer-EinoG .framer-ru8ufb, .framer-EinoG .framer-1uqv20f, .framer-EinoG .framer-efzvye, .framer-EinoG .framer-1mbs7mc, .framer-EinoG .framer-ptz85t, .framer-EinoG .framer-1u2m8g1, .framer-EinoG .framer-9q797f { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-EinoG .framer-1n6u1lj { flex: none; height: auto; max-width: 1000px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-EinoG .framer-z5fcgd { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-EinoG .framer-eljyp0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-1i5lqf0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-1ov02yw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 760px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-EinoG .framer-1ye55xt, .framer-EinoG .framer-1ts2a8k, .framer-EinoG .framer-a0oog8, .framer-EinoG .framer-1bn3b50 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        ...S,
        ...fe,
        ...le,
        ...ve,
        ..._e,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-EinoG.framer-13n9ejl { width: 1200px; } .framer-EinoG .framer-1t5okg { padding: 190px 56px 64px 56px; } .framer-EinoG .framer-eljyp0 { padding: 0px 56px 100px 56px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-EinoG.framer-13n9ejl { width: 810px; } .framer-EinoG .framer-1t5okg { padding: 160px 40px 56px 40px; } .framer-EinoG .framer-eljyp0 { padding: 0px 40px 84px 40px; }}`,
        `@media (max-width: 809.98px) { .framer-EinoG.framer-13n9ejl { width: 390px; } .framer-EinoG .framer-1t5okg { padding: 128px 20px 44px 20px; } .framer-EinoG .framer-eljyp0 { padding: 0px 20px 68px 20px; }}`,
      ]),
      (Z = ie(Y, X, `framer-EinoG`)),
      (Z.displayName = `Terms`),
      (Z.defaultProps = { height: 2029, width: 1440 }),
      p(
        Z,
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
          ...d(C),
          ...d(pe),
          ...d(x),
          ...d(O),
          ...d(ye),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerwoUCUWQdi`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1440`,
              framerColorSyntax: `true`,
              framerImmutableVariables: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicHeight: `2029`,
              framerComponentViewportWidth: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"A0GXq5CIL":{"layout":["fixed","auto"]},"O0hvUMOdG":{"layout":["fixed","auto"]},"RuXmRf1Vb":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerScrollSections: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerDisplayContentsDiv: `false`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, R as queryParamNames };
//# sourceMappingURL=elKRkc-YiRu2rmDOb0bJBQ0FZxYHv8iNTaYLCJ4rQpg.MJyWtrUB.mjs.map
