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
  C as f,
  Et as ie,
  K as p,
  N as m,
  O as ae,
  Ot as h,
  St as oe,
  a as g,
  bt as se,
  f as _,
  ft as ce,
  gt as v,
  h as y,
  i as b,
  j as x,
  mt as le,
  nt as S,
  ut as ue,
  vt as de,
  w as C,
  x as w,
  z as T,
} from "./framer.BN-HHr3n.mjs";
import {
  C as E,
  a as fe,
  c as D,
  i as O,
  l as k,
  o as A,
  r as pe,
  s as me,
  u as he,
  w as ge,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { i as _e, n as ve, r as ye, t as be } from "./Vtu6O3nOC.nl0c3BwW.mjs";
import { n as xe, r as Se } from "./PVjXmzAji.DGN7YR48.mjs";
function j(e, t) {
  for (; t;) {
    let n = M[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Ce(e) {
  let t = [];
  for (; e;) {
    let n = M[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function we(e) {
  let t = Ce(e);
  if (t) throw t;
}
var M;
function N() {
  return (N = e(() => {
    (p(), (M = { QcuJV1_G9: new y(() => import("./PVjXmzAji-0.CgErto81.mjs")) }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      p(),
      u(),
      c(),
      ge(),
      he(),
      A(),
      _e(),
      N(),
      xe(),
      (P = T(E)),
      (F = h(l.div)),
      (I = {
        osxvhlsFt: `(min-width: 1200px) and (max-width: 1439.98px)`,
        p_737n4W2: `(min-width: 810px) and (max-width: 1199.98px)`,
        Qxwwz8Wv6: `(min-width: 1440px)`,
        XTcSz6mCu: `(max-width: 809.98px)`,
      }),
      (L = []),
      (R = `framer-HoJnd`),
      (z = {
        osxvhlsFt: `framer-v-tl4utx`,
        p_737n4W2: `framer-v-1rp7q31`,
        Qxwwz8Wv6: `framer-v-1v5wjdd`,
        XTcSz6mCu: `framer-v-4o0v3v`,
      }),
      (B = (e, t, n) => (e && t ? `position` : n)),
      (V = {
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
      (H = {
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
        y: 22,
      }),
      (G = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (K = { Desktop: `Qxwwz8Wv6`, Laptop: `osxvhlsFt`, Phone: `XTcSz6mCu`, Tablet: `p_737n4W2` }),
      (q = ({ value: e }) =>
        v()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `Qxwwz8Wv6`,
      })),
      (Y = /*#__PURE__*/ o(function (e, o) {
        let s = ee(null),
          c = o ?? s,
          u = n(),
          { activeLocale: d, setLocale: ie } = de(),
          p = ue(),
          { style: m, className: ae, layoutId: h, variant: v, ...y } = J(e),
          S = te(() => Se({}, d), [d]);
        se(S);
        let [T, fe] = le(v, I, !1),
          D = x(R, me, be, pe),
          O = t(_)?.isLayoutTemplate,
          k = !!t(re)?.transition?.layout,
          A = B(O, k);
        return (
          we(d),
          oe(),
          ce({}),
          /*#__PURE__*/ a(_.Provider, {
            value: {
              activeVariantId: T,
              humanReadableVariantMap: K,
              primaryVariantId: `Qxwwz8Wv6`,
              variantClassNames: z,
            },
            children: /*#__PURE__*/ i(ne, {
              id: h ?? u,
              children: [
                /*#__PURE__*/ a(q, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ a(l.div, {
                  ...y,
                  className: x(D, `framer-1v5wjdd`, ae),
                  ref: c,
                  style: { ...m },
                  children: /*#__PURE__*/ a(l.div, {
                    className: `framer-1yh03gr`,
                    "data-framer-name": `Not Found`,
                    layout: A,
                    children: /*#__PURE__*/ i(`div`, {
                      className: `framer-13a8udh`,
                      "data-framer-name": `Container`,
                      children: [
                        /*#__PURE__*/ a(C, {
                          __fromCanvasComponent: !0,
                          children:
                            j(`v0`, d) ??
                            /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`p`, {
                                className: `framer-styles-preset-ndfdb8`,
                                "data-styles-preset": `Rb1UFO_Gc`,
                                dir: `auto`,
                                style: { "--framer-text-alignment": `center` },
                                children: `Error 404`,
                              }),
                            }),
                          className: `framer-155ehoj`,
                          fonts: [`Inter`],
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        /*#__PURE__*/ a(C, {
                          __fromCanvasComponent: !0,
                          children:
                            j(`v1`, d) ??
                            /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`h1`, {
                                className: `framer-styles-preset-1sje1ah`,
                                "data-styles-preset": `Vtu6O3nOC`,
                                dir: `auto`,
                                style: { "--framer-text-alignment": `center` },
                                children: `This road does not go anywhere`,
                              }),
                            }),
                          className: `framer-grvzgo`,
                          effect: V,
                          fonts: [`Inter`],
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        /*#__PURE__*/ a(C, {
                          __fromCanvasComponent: !0,
                          children:
                            j(`v2`, d) ??
                            /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`p`, {
                                className: `framer-styles-preset-1gzxcaw`,
                                "data-styles-preset": `uva9fmcUX`,
                                dir: `auto`,
                                style: { "--framer-text-alignment": `center` },
                                children: `The page may have moved, or the link was mistyped. The trips are all still where we left them.`,
                              }),
                            }),
                          className: `framer-1utgskj`,
                          fonts: [`Inter`],
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        /*#__PURE__*/ i(F, {
                          __framer__animate: { transition: U },
                          __framer__animateOnce: !0,
                          __framer__enter: H,
                          __framer__exit: W,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.06,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-1cu9f3d`,
                          "data-framer-name": `Buttons`,
                          children: [
                            /*#__PURE__*/ a(f, {
                              links: [
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ a(w, {
                                  breakpoint: T,
                                  overrides: {
                                    osxvhlsFt: { y: (p?.y || 0) + 0 + 0 + 190 + 0 + 0 + 375.2 + 0 },
                                    p_737n4W2: { y: (p?.y || 0) + 0 + 0 + 160 + 0 + 0 + 375.2 + 0 },
                                    XTcSz6mCu: { y: (p?.y || 0) + 0 + 0 + 128 + 0 + 0 + 375.2 + 0 },
                                  },
                                  children: /*#__PURE__*/ a(b, {
                                    height: 48,
                                    y: (p?.y || 0) + 0 + 0 + 240 + 0 + 0 + 375.2 + 0,
                                    children: /*#__PURE__*/ a(g, {
                                      className: `framer-17tyagb-container`,
                                      nodeId: `TkA5rr2jO`,
                                      scopeId: `PVjXmzAji`,
                                      children: /*#__PURE__*/ a(w, {
                                        breakpoint: T,
                                        overrides: {
                                          osxvhlsFt: { pWW5qWjhH: e[1] },
                                          p_737n4W2: { pWW5qWjhH: e[2] },
                                          XTcSz6mCu: { pWW5qWjhH: e[3] },
                                        },
                                        children: /*#__PURE__*/ a(E, {
                                          height: `100%`,
                                          id: `TkA5rr2jO`,
                                          layoutId: `TkA5rr2jO`,
                                          pWW5qWjhH: e[0],
                                          variant: G(`aZ1GsZlNx`),
                                          width: `100%`,
                                          Y7qDZ5WnG: j(`v3`, d) ?? `Back to home`,
                                        }),
                                      }),
                                    }),
                                  }),
                                }),
                            }),
                            /*#__PURE__*/ a(f, {
                              links: [
                                { href: { webPageId: `GstMZ6Ge3` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `GstMZ6Ge3` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `GstMZ6Ge3` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `GstMZ6Ge3` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ a(w, {
                                  breakpoint: T,
                                  overrides: {
                                    osxvhlsFt: { y: (p?.y || 0) + 0 + 0 + 190 + 0 + 0 + 375.2 + 0 },
                                    p_737n4W2: { y: (p?.y || 0) + 0 + 0 + 160 + 0 + 0 + 375.2 + 0 },
                                    XTcSz6mCu: { y: (p?.y || 0) + 0 + 0 + 128 + 0 + 0 + 375.2 + 0 },
                                  },
                                  children: /*#__PURE__*/ a(b, {
                                    height: 48,
                                    y: (p?.y || 0) + 0 + 0 + 240 + 0 + 0 + 375.2 + 0,
                                    children: /*#__PURE__*/ a(g, {
                                      className: `framer-mlxux9-container`,
                                      nodeId: `lprpC5PFx`,
                                      scopeId: `PVjXmzAji`,
                                      children: /*#__PURE__*/ a(w, {
                                        breakpoint: T,
                                        overrides: {
                                          osxvhlsFt: { pWW5qWjhH: e[1] },
                                          p_737n4W2: { pWW5qWjhH: e[2] },
                                          XTcSz6mCu: { pWW5qWjhH: e[3] },
                                        },
                                        children: /*#__PURE__*/ a(E, {
                                          height: `100%`,
                                          id: `lprpC5PFx`,
                                          layoutId: `lprpC5PFx`,
                                          pWW5qWjhH: e[0],
                                          variant: G(`gW7MagVDm`),
                                          width: `100%`,
                                          Y7qDZ5WnG: j(`v4`, d) ?? `Browse trips`,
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
                /*#__PURE__*/ a(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (X = [
        `.framer-HoJnd.framer-18smvn3, .framer-HoJnd .framer-18smvn3 { display: block; }`,
        `.framer-HoJnd.framer-1v5wjdd { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-HoJnd .framer-1yh03gr { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 240px 70px 160px 70px; position: relative; width: 100%; }`,
        `.framer-HoJnd .framer-13a8udh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-HoJnd .framer-155ehoj { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-HoJnd .framer-grvzgo { flex: none; height: auto; max-width: 900px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-HoJnd .framer-1utgskj { flex: none; height: auto; max-width: 560px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-HoJnd .framer-1cu9f3d { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-HoJnd .framer-17tyagb-container, .framer-HoJnd .framer-mlxux9-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...D,
        ...ve,
        ...O,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-HoJnd.framer-1v5wjdd { width: 1200px; } .framer-HoJnd .framer-1yh03gr { padding: 190px 56px 144px 56px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-HoJnd.framer-1v5wjdd { width: 810px; } .framer-HoJnd .framer-1yh03gr { padding: 160px 40px 120px 40px; }}`,
        `@media (max-width: 809.98px) { .framer-HoJnd.framer-1v5wjdd { width: 390px; } .framer-HoJnd .framer-1yh03gr { padding: 128px 20px 96px 20px; }}`,
      ]),
      (Z = ie(Y, X, `framer-HoJnd`)),
      (Z.displayName = `404`),
      (Z.defaultProps = { height: 1578, width: 1440 }),
      ae(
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
          ...P,
          ...d(k),
          ...d(ye),
          ...d(fe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Z.loader = { load: (e, t) => S([() => m(E, {}, t)], t) }),
      (Q = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerPVjXmzAji`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"osxvhlsFt":{"layout":["fixed","auto"]},"p_737n4W2":{"layout":["fixed","auto"]},"XTcSz6mCu":{"layout":["fixed","auto"]}}}`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerScrollSections: `false`,
              framerImmutableVariables: `true`,
              framerAutoSizeImages: `true`,
              framerIntrinsicHeight: `1578`,
              framerDisplayContentsDiv: `false`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1440`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, L as queryParamNames };
//# sourceMappingURL=WPdKet-PrZ3e9dIqFGHVNittJNiuzXnwm2yyVRTrIwE.CfR0BDNy.mjs.map
