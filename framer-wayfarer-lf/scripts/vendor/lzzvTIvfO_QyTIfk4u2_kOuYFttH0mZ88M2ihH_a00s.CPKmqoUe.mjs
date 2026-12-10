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
import { n as A, r as j } from "./ySjt3R5Bh.DXmBkVmG.mjs";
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
    (f(), (P = { QcuJV1_G9: new v(() => import("./ySjt3R5Bh-0.C91dO2hV.mjs")) }));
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
        K43RZ7EKm: `(min-width: 1200px) and (max-width: 1439.98px)`,
        uDnJRz6ud: `(max-width: 809.98px)`,
        WOedgA6Xj: `(min-width: 810px) and (max-width: 1199.98px)`,
        zigDr9Oo2: `(min-width: 1440px)`,
      }),
      (R = []),
      (z = `framer-WNU06`),
      (B = {
        K43RZ7EKm: `framer-v-5yq1vp`,
        uDnJRz6ud: `framer-v-fwjf9z`,
        WOedgA6Xj: `framer-v-cwqim7`,
        zigDr9Oo2: `framer-v-1cx31h4`,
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
      (K = { Desktop: `zigDr9Oo2`, Laptop: `K43RZ7EKm`, Phone: `uDnJRz6ud`, Tablet: `WOedgA6Xj` }),
      (q = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `zigDr9Oo2`,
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
              primaryVariantId: `zigDr9Oo2`,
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
                  className: y(C, `framer-1cx31h4`, p),
                  ref: c,
                  style: { ...f },
                  children: [
                    /*#__PURE__*/ a(l.div, {
                      className: `framer-1w84n0v`,
                      "data-framer-name": `Page Header`,
                      layout: E,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-12m5x4q`,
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
                          className: `framer-1tjj62d`,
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
                              className: `framer-bnww9v`,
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
                                    children: `Privacy policy`,
                                  }),
                                }),
                              className: `framer-13o5bls`,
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
                              className: `framer-ffjhqx`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ a(l.div, {
                      className: `framer-1vqg7fk`,
                      "data-framer-name": `Legal Body`,
                      layout: E,
                      children: /*#__PURE__*/ a(`div`, {
                        className: `framer-1p9w29x`,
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
                          className: `framer-1fsvz7u`,
                          "data-framer-name": `Legal Text`,
                          children: [
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-18xpx90`,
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
                                        children: `What we collect`,
                                      }),
                                    }),
                                  className: `framer-1koww82`,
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
                                        children: `When you send an enquiry we collect your name, email address and the details of the trip you describe. When you book we also collect passport details and dietary or medical information needed to run the trip safely.`,
                                      }),
                                    }),
                                  className: `framer-eoytg0`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-p44lhm`,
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
                                        children: `How we use it`,
                                      }),
                                    }),
                                  className: `framer-1cos461`,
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
                                        children: `We use your information to plan and operate your trip, to send booking documents and, if you opt in, to send our monthly newsletter. We share only what is necessary with the hotels, guides and transport providers on your itinerary.`,
                                      }),
                                    }),
                                  className: `framer-be1icq`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-c764q5`,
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
                                        children: `How long we keep it`,
                                      }),
                                    }),
                                  className: `framer-1t7xtzy`,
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
                                        children: `Booking records are kept for seven years to meet tax and insurance rules. Enquiries that do not become bookings are deleted after 24 months.`,
                                      }),
                                    }),
                                  className: `framer-18oczl2`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ i(`div`, {
                              className: `framer-1vwvn08`,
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
                                        children: `Your choices`,
                                      }),
                                    }),
                                  className: `framer-1lq9xma`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ a(b, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ a(r, {
                                    children: /*#__PURE__*/ a(`p`, {
                                      className: `framer-styles-preset-rv3a6m`,
                                      "data-styles-preset": `WkJp8fO3i`,
                                      dir: `auto`,
                                      children: `You can ask for a copy of your data, correct it or have it deleted at any time by writing to hello@wayfare.travel. Every newsletter includes an unsubscribe link.`,
                                    }),
                                  }),
                                  className: `framer-1jow8yy`,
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
        `.framer-WNU06.framer-b4sqpv, .framer-WNU06 .framer-b4sqpv { display: block; }`,
        `.framer-WNU06.framer-1cx31h4 { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-WNU06 .framer-1w84n0v { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 200px 70px 72px 70px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-12m5x4q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-1tjj62d { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-bnww9v, .framer-WNU06 .framer-1koww82, .framer-WNU06 .framer-eoytg0, .framer-WNU06 .framer-1cos461, .framer-WNU06 .framer-be1icq, .framer-WNU06 .framer-1t7xtzy, .framer-WNU06 .framer-18oczl2, .framer-WNU06 .framer-1lq9xma, .framer-WNU06 .framer-1jow8yy { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-WNU06 .framer-13o5bls { flex: none; height: auto; max-width: 1000px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-WNU06 .framer-ffjhqx { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-WNU06 .framer-1vqg7fk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-1p9w29x { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-1fsvz7u { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; max-width: 760px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-WNU06 .framer-18xpx90, .framer-WNU06 .framer-p44lhm, .framer-WNU06 .framer-c764q5, .framer-WNU06 .framer-1vwvn08 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        ...S,
        ...fe,
        ...le,
        ...ve,
        ..._e,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-WNU06.framer-1cx31h4 { width: 1200px; } .framer-WNU06 .framer-1w84n0v { padding: 190px 56px 64px 56px; } .framer-WNU06 .framer-1vqg7fk { padding: 0px 56px 100px 56px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-WNU06.framer-1cx31h4 { width: 810px; } .framer-WNU06 .framer-1w84n0v { padding: 160px 40px 56px 40px; } .framer-WNU06 .framer-1vqg7fk { padding: 0px 40px 84px 40px; }}`,
        `@media (max-width: 809.98px) { .framer-WNU06.framer-1cx31h4 { width: 390px; } .framer-WNU06 .framer-1w84n0v { padding: 128px 20px 44px 20px; } .framer-WNU06 .framer-1vqg7fk { padding: 0px 20px 68px 20px; }}`,
      ]),
      (Z = ie(Y, X, `framer-WNU06`)),
      (Z.displayName = `Privacy`),
      (Z.defaultProps = { height: 2087, width: 1440 }),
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
            name: `FramerySjt3R5Bh`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerScrollSections: `false`,
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"K43RZ7EKm":{"layout":["fixed","auto"]},"WOedgA6Xj":{"layout":["fixed","auto"]},"uDnJRz6ud":{"layout":["fixed","auto"]}}}`,
              framerIntrinsicWidth: `1440`,
              framerResponsiveScreen: `true`,
              framerIntrinsicHeight: `2087`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerAutoSizeImages: `true`,
              framerLayoutTemplateFlowEffect: `true`,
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
$();
export { Q as __FramerMetadata__, Z as default, R as queryParamNames };
//# sourceMappingURL=lzzvTIvfO_QyTIfk4u2_kOuYFttH0mZ88M2ihH_a00s.CPKmqoUe.mjs.map
