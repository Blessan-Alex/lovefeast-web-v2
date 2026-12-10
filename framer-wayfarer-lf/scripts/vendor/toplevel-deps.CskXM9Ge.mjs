import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  I as r,
  P as i,
  R as a,
  _ as o,
  b as s,
  c,
  j as l,
  l as u,
  o as d,
  p as f,
  s as p,
  w as m,
  y as h,
} from "./react.Dxe_2v0O.mjs";
import { T as g, i as ee, o as _, t as v } from "./motion.7CMlxStm.mjs";
import {
  B as y,
  C as b,
  Ct as x,
  E as S,
  Et as C,
  K as w,
  M as T,
  N as E,
  Nt as D,
  O,
  St as k,
  Tt as te,
  V as A,
  a as j,
  ct as ne,
  f as re,
  ft as M,
  g as N,
  gt as ie,
  h as ae,
  i as P,
  j as F,
  k as I,
  l as oe,
  m as se,
  mt as ce,
  nt as le,
  o as L,
  s as ue,
  u as de,
  ut as fe,
  vt as R,
  w as z,
  x as B,
  yt as pe,
  z as V,
} from "./framer.BN-HHr3n.mjs";
var me, he, ge;
function _e() {
  return (_e = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (me = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (he = [
        `.framer-PNBCp .framer-styles-preset-10l1qop:not(.rich-text-wrapper), .framer-PNBCp .framer-styles-preset-10l1qop.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-ded72de6-2d44-4ebc-a830-490664fb6385); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (ge = `framer-PNBCp`));
  }))();
}
function ve(e, t) {
  for (; t;) {
    let n = xe[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function ye(e) {
  let t = [];
  for (; e;) {
    let n = xe[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function be(e) {
  let t = ye(e);
  if (t) throw t;
}
var xe;
function Se() {
  return (Se = e(() => {
    (w(), (xe = { QcuJV1_G9: new ae(() => import("./dEMPNKG0j-0.BxyBx6BT.mjs")) }));
  }))();
}
function Ce(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var we, Te, Ee, De, Oe, ke, Ae, je, Me, Ne, Pe, Fe, H;
function Ie() {
  return (Ie = e(() => {
    (p(),
      w(),
      v(),
      m(),
      _e(),
      Se(),
      (we = { BlkK5NoTk: { hover: !0 } }),
      (Te = [`BlkK5NoTk`, `TaQgMA53X`, `NeW4hKz2J`, `PWZ3X1A6P`]),
      (Ee = `framer-eFzM9`),
      (De = {
        BlkK5NoTk: `framer-v-wrxic0`,
        NeW4hKz2J: `framer-v-1l0bmzc`,
        PWZ3X1A6P: `framer-v-r6zo6n`,
        TaQgMA53X: `framer-v-ui7tx`,
      }),
      (Oe = { delay: 0, duration: 0.45, ease: [0.785, 0.135, 0.15, 0.86], type: `tween` }),
      (ke = ({ value: e, children: n }) => {
        let r = t(_),
          i = e ?? r.transition,
          a = l(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ d(_.Provider, { value: a, children: n });
      }),
      (Ae = {
        Default: `BlkK5NoTk`,
        Error: `PWZ3X1A6P`,
        Pending: `TaQgMA53X`,
        Success: `NeW4hKz2J`,
      }),
      (je = g.create(i)),
      (Me = ({ height: e, id: t, title: n, width: r, ...i }) => ({
        ...i,
        j3I90bGXD: n ?? i.j3I90bGXD ?? `Send enquiry`,
        variant: Ae[i.variant] ?? i.variant ?? `BlkK5NoTk`,
      })),
      (Ne = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Pe = /*#__PURE__*/ f(function (e, t) {
        let r = s(null),
          a = t ?? r,
          o = n(),
          { activeLocale: c, contentLocale: l, setLocale: f } = R();
        fe();
        let { style: p, className: m, layoutId: h, variant: _, j3I90bGXD: v, ...y } = Me(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: w,
            isLoading: T,
            setGestureState: E,
            setVariant: D,
            variants: O,
          } = te({
            cycleOrder: Te,
            defaultVariant: `BlkK5NoTk`,
            enabledGestures: we,
            ref: a,
            variant: _,
            variantClassNames: De,
          }),
          k = Ne(e, O),
          A = F(Ee, ge);
        be(c);
        let j = () => ![`TaQgMA53X`, `NeW4hKz2J`, `PWZ3X1A6P`].includes(b);
        return /*#__PURE__*/ d(ee, {
          id: h ?? o,
          children: /*#__PURE__*/ d(je, {
            animate: O,
            initial: !1,
            children: /*#__PURE__*/ d(ke, {
              value: Oe,
              children: /*#__PURE__*/ u(g.button, {
                ...y,
                ...C,
                className: F(A, `framer-wrxic0`, m, x),
                "data-border": !0,
                "data-framer-name": `Default`,
                "data-reset": `button`,
                layoutDependency: k,
                layoutId: `BlkK5NoTk`,
                ref: a,
                style: {
                  "--border-bottom-width": `0px`,
                  "--border-color": `rgba(0, 0, 0, 0)`,
                  "--border-left-width": `0px`,
                  "--border-right-width": `0px`,
                  "--border-style": `solid`,
                  "--border-top-width": `0px`,
                  backgroundColor: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                  borderBottomLeftRadius: 999,
                  borderBottomRightRadius: 999,
                  borderTopLeftRadius: 999,
                  borderTopRightRadius: 999,
                  opacity: 1,
                  ...p,
                },
                variants: {
                  "BlkK5NoTk-hover": { backgroundColor: `rgb(255, 201, 74)`, opacity: 1 },
                  NeW4hKz2J: {
                    backgroundColor: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                    opacity: 1,
                  },
                  PWZ3X1A6P: { backgroundColor: `rgb(179, 38, 30)`, opacity: 1 },
                  TaQgMA53X: { opacity: 0.7 },
                },
                ...Ce(
                  {
                    "BlkK5NoTk-hover": { "data-framer-name": void 0 },
                    NeW4hKz2J: { "data-framer-name": `Success` },
                    PWZ3X1A6P: { "data-framer-name": `Error` },
                    TaQgMA53X: { "data-framer-name": `Pending` },
                  },
                  b,
                  w
                ),
                children: [
                  /*#__PURE__*/ d(z, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ d(i, {
                      children: /*#__PURE__*/ d(g.p, {
                        className: `framer-styles-preset-10l1qop`,
                        "data-styles-preset": `TDdBFXrSA`,
                        dir: `auto`,
                        style: { "--framer-text-alignment": `start` },
                        children: `Title`,
                      }),
                    }),
                    className: `framer-ufy8o`,
                    "data-framer-name": `Label`,
                    fonts: [`Inter`],
                    layoutDependency: k,
                    layoutId: `WFrqhb2dj`,
                    text: v,
                    variants: {
                      NeW4hKz2J: {
                        "--extracted-r6o4lv": `var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72)`,
                      },
                      PWZ3X1A6P: { "--extracted-r6o4lv": `#FFFFFF` },
                    },
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...Ce(
                      {
                        "BlkK5NoTk-hover": {
                          children: /*#__PURE__*/ d(i, {
                            children: /*#__PURE__*/ d(g.p, {
                              className: `framer-styles-preset-10l1qop`,
                              "data-styles-preset": `TDdBFXrSA`,
                              dir: `auto`,
                              style: { "--framer-text-alignment": `start` },
                              children: `Send enquiry`,
                            }),
                          }),
                        },
                        NeW4hKz2J: {
                          children:
                            ve(`v1`, l) ??
                            /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72))`,
                                },
                                children: `Enquiry sent. We reply within one working day.`,
                              }),
                            }),
                          text: void 0,
                        },
                        PWZ3X1A6P: {
                          children:
                            ve(`v2`, l) ??
                            /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, #FFFFFF)`,
                                },
                                children: `Something went wrong. Please try again.`,
                              }),
                            }),
                          text: void 0,
                        },
                        TaQgMA53X: {
                          children:
                            ve(`v0`, l) ??
                            /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, { dir: `auto`, children: `Sending…` }),
                            }),
                          text: void 0,
                        },
                      },
                      b,
                      w
                    ),
                  }),
                  j() &&
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1nn2cxo`,
                      "data-framer-name": `Fill Layer`,
                      layoutDependency: k,
                      layoutId: `ZHsN0hQbF`,
                      style: {
                        backgroundColor: `rgb(255, 245, 214)`,
                        borderBottomLeftRadius: 999,
                        borderBottomRightRadius: 999,
                        borderTopLeftRadius: 999,
                        borderTopRightRadius: 999,
                      },
                      variants: {
                        "BlkK5NoTk-hover": {
                          backgroundColor: `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397, rgb(224, 214, 196))`,
                        },
                      },
                      children: /*#__PURE__*/ d(g.div, {
                        className: `framer-1p3cf0s`,
                        "data-framer-name": `Arrow Clip`,
                        layoutDependency: k,
                        layoutId: `yOj4rD2qu`,
                        children: /*#__PURE__*/ u(g.div, {
                          className: `framer-n4p7sp`,
                          "data-framer-name": `Arrow Row`,
                          layoutDependency: k,
                          layoutId: `DwZA1zWTV`,
                          children: [
                            /*#__PURE__*/ d(z, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ d(i, {
                                children: /*#__PURE__*/ d(g.p, {
                                  className: `framer-styles-preset-10l1qop`,
                                  "data-styles-preset": `TDdBFXrSA`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(35, 28, 10))`,
                                  },
                                  children: `→`,
                                }),
                              }),
                              className: `framer-1idnd2c`,
                              "data-framer-name": `Arrow In`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `eRattBUBc`,
                              style: { "--extracted-r6o4lv": `rgb(35, 28, 10)` },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ d(z, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ d(i, {
                                children: /*#__PURE__*/ d(g.p, {
                                  className: `framer-styles-preset-10l1qop`,
                                  "data-styles-preset": `TDdBFXrSA`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-alignment": `center`,
                                    "--framer-text-color": `var(--extracted-r6o4lv, rgb(35, 28, 10))`,
                                  },
                                  children: `→`,
                                }),
                              }),
                              className: `framer-1delbxa`,
                              "data-framer-name": `Arrow Out`,
                              fonts: [`Inter`],
                              layoutDependency: k,
                              layoutId: `oyIzrg8ik`,
                              style: { "--extracted-r6o4lv": `rgb(35, 28, 10)` },
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                    }),
                ],
              }),
            }),
          }),
        });
      })),
      (Fe = [
        `.framer-eFzM9.framer-1hlprgd, .framer-eFzM9 .framer-1hlprgd { display: block; }`,
        `.framer-eFzM9.framer-wrxic0 { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 54px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 58px 0px 26px; position: relative; width: 280px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-eFzM9 .framer-ufy8o { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; z-index: 2; }`,
        `.framer-eFzM9 .framer-1nn2cxo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 40px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 0px 12px 0px 0px; position: absolute; right: 7px; top: 7px; width: 40px; will-change: var(--framer-will-change-override, transform); z-index: 1; }`,
        `.framer-eFzM9 .framer-1p3cf0s { flex: none; height: 20px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 16px; }`,
        `.framer-eFzM9 .framer-n4p7sp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: 20px; justify-content: flex-start; left: -24px; padding: 0px; position: absolute; top: 0px; width: 40px; }`,
        `.framer-eFzM9 .framer-1idnd2c, .framer-eFzM9 .framer-1delbxa { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 16px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-eFzM9.framer-v-ui7tx.framer-wrxic0, .framer-eFzM9.framer-v-1l0bmzc.framer-wrxic0, .framer-eFzM9.framer-v-r6zo6n.framer-wrxic0 { padding: 0px 26px 0px 26px; }`,
        `.framer-eFzM9.framer-v-wrxic0.hover .framer-1nn2cxo { bottom: 0px; height: unset; left: 0px; padding: 0px 19px 0px 0px; right: 0px; top: 0px; width: unset; }`,
        `.framer-eFzM9.framer-v-wrxic0.hover .framer-n4p7sp { left: 0px; }`,
        ...he,
        `.framer-eFzM9[data-border="true"]::after, .framer-eFzM9 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (H = C(Pe, Fe, `framer-eFzM9`)),
      (H.displayName = `Submit Button`),
      (H.defaultProps = { height: 54, width: 280 }),
      I(H, {
        variant: {
          options: [`BlkK5NoTk`, `TaQgMA53X`, `NeW4hKz2J`, `PWZ3X1A6P`],
          optionTitles: [`Default`, `Pending`, `Success`, `Error`],
          title: `Variant`,
          type: L.Enum,
        },
        j3I90bGXD: { defaultValue: `Send enquiry`, title: `Title`, type: L.String },
        onj3I90bGXDChange: { changes: `j3I90bGXD`, type: L.ChangeHandler },
      }),
      O(
        H,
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
          ...y(me),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Le({
  color: e,
  width: t = 0,
  widthPerSide: n = !1,
  widthTop: r = 0,
  widthRight: i = 0,
  widthBottom: a = 0,
  widthLeft: o = 0,
  style: s = `none`,
} = {}) {
  let c = {};
  return (
    e
      ? ((c[`--framer-border-color`] = e),
        (c.borderStyle = s),
        n
          ? ((c.borderTopWidth = r),
            (c.borderRightWidth = i),
            (c.borderBottomWidth = a),
            (c.borderLeftWidth = o))
          : ((c.borderTopWidth = t),
            (c.borderRightWidth = t),
            (c.borderBottomWidth = t),
            (c.borderLeftWidth = t)))
      : (c.border = `none`),
    c
  );
}
var Re;
function ze() {
  return (ze = e(() => {
    (w(),
      (Re = {
        color: { type: L.Color, defaultValue: `#444` },
        width: {
          type: L.FusedNumber,
          toggleKey: `widthPerSide`,
          toggleTitles: [`Width`, `Width per side`],
          valueKeys: [`widthTop`, `widthRight`, `widthBottom`, `widthLeft`],
          valueLabels: [`T`, `R`, `B`, `L`],
          defaultValue: 1,
          min: 0,
        },
        style: {
          type: L.Enum,
          options: [`solid`, `dashed`, `dotted`, `double`],
          optionTitles: [`Solid`, `Dashed`, `Dotted`, `double`],
          defaultValue: `solid`,
        },
      }));
  }))();
}
function Be({ color: e, width: t, style: n, offset: r } = {}) {
  let i = {};
  return (
    e &&
      ((i[`--framer-focus-outline`] = `${t}px ${n} ${e}`),
      (i[`--framer-focus-outline-offset`] = `${r}px`)),
    i
  );
}
var Ve;
function He() {
  return (He = e(() => {
    (w(),
      (Ve = {
        color: { type: L.Color, defaultValue: `#09f` },
        width: { type: L.Number, displayStepper: !0, defaultValue: 1, min: 0 },
        style: {
          type: L.Enum,
          options: [`solid`, `dashed`, `dotted`, `double`],
          optionTitles: [`Solid`, `Dashed`, `Dotted`, `double`],
          defaultValue: `solid`,
        },
        offset: { type: L.Number, displayStepper: !0 },
      }));
  }))();
}
function Ue({ fillColor: e, textColor: t, borderColor: n } = {}) {
  return {
    "--framer-hover-background-color": e,
    "--framer-hover-color": t,
    "--framer-hover-border-color": n,
  };
}
var We;
function Ge() {
  return (Ge = e(() => {
    (w(),
      (We = {
        fillColor: { type: L.Color, title: `Fill`, optional: !0 },
        textColor: { type: L.Color, title: `Text`, optional: !0 },
        borderColor: { type: L.Color, title: `Border`, optional: !0 },
      }));
  }))();
}
function Ke({
  padding: e = 0,
  paddingPerSide: t = !1,
  paddingTop: n = 0,
  paddingRight: r = 0,
  paddingBottom: i = 0,
  paddingLeft: a = 0,
} = {}) {
  return typeof e == `string`
    ? { padding: e }
    : t
      ? { paddingTop: n, paddingRight: r, paddingBottom: i, paddingLeft: a }
      : { paddingTop: e, paddingRight: e, paddingBottom: e, paddingLeft: e };
}
var qe;
function Je() {
  return (Je = e(() => {
    (w(), (qe = { padding: { type: L.Padding, defaultValue: `10px` } }));
  }))();
}
function Ye({
  radius: e = 0,
  radiusPerCorner: t = !1,
  radiusTopLeft: n = 0,
  radiusTopRight: r = 0,
  radiusBottomRight: i = 0,
  radiusBottomLeft: a = 0,
} = {}) {
  if (typeof e == `string`) return { borderRadius: e };
  let o = {};
  return (
    t
      ? ((o.borderTopLeftRadius = n),
        (o.borderTopRightRadius = r),
        (o.borderBottomRightRadius = i),
        (o.borderBottomLeftRadius = a))
      : ((o.borderTopLeftRadius = e),
        (o.borderTopRightRadius = e),
        (o.borderBottomRightRadius = e),
        (o.borderBottomLeftRadius = e)),
    o
  );
}
var Xe;
function Ze() {
  return (Ze = e(() => {
    (w(), (Xe = { radius: { type: L.BorderRadius, defaultValue: `10px` } }));
  }))();
}
function Qe({ type: e, color: t, image: n, size: r }) {
  return e === `custom` && n
    ? /*#__PURE__*/ d(`img`, { ...n, width: r, height: r })
    : /*#__PURE__*/ d(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 256 256`,
        width: r,
        height: r,
        fill: t,
        children: /*#__PURE__*/ d(`path`, {
          d: `M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm87.63,96H175.8c-1.41-28.46-10.27-55.47-25.12-77A88.2,88.2,0,0,1,215.63,120ZM128,215.89c-18.73-20.27-30.09-49-31.77-79.89h63.54C158.09,166.87,146.73,195.62,128,215.89ZM96.23,120c1.68-30.87,13-59.62,31.77-79.89,18.73,20.27,30.09,49,31.77,79.89Zm9.09-77C90.47,64.53,81.61,91.54,80.2,120H40.37A88.2,88.2,0,0,1,105.32,43ZM40.37,136H80.2c1.41,28.46,10.27,55.47,25.12,77A88.2,88.2,0,0,1,40.37,136Zm110.31,77c14.85-21.56,23.71-48.57,25.12-77h39.83A88.2,88.2,0,0,1,150.68,213Z`,
        }),
      });
}
function $e({ type: e, color: t, image: n, size: r }) {
  return e === `custom` && n
    ? /*#__PURE__*/ d(`img`, { ...n, width: r, height: r })
    : /*#__PURE__*/ d(`svg`, {
        xmlns: `http://www.w3.org/2000/svg`,
        viewBox: `0 0 12 12`,
        width: r,
        height: r,
        children: /*#__PURE__*/ d(`path`, {
          d: `M 2 4.5 L 6 8.5 L 10 4.5`,
          fill: `none`,
          stroke: t,
          strokeWidth: 1.5,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
        }),
      });
}
var U, et, tt, W;
function nt() {
  return (nt = e(() => {
    (p(),
      w(),
      m(),
      ze(),
      He(),
      Ge(),
      Je(),
      Ze(),
      (U = `framer-locale-picker`),
      (function (e) {
        ((e.Default = `default`), (e.Custom = `custom`));
      })((et ||= {})),
      (function (e) {
        ((e.Default = `default`), (e.Custom = `custom`));
      })((tt ||= {})),
      (W = C(
        ({
          font: e,
          fillColor: t,
          textColor: r,
          icon: i,
          caret: a,
          options: { title: s, gap: c, border: l, hover: f, focus: p },
          style: m,
          ...h
        }) => {
          let g = n(),
            { activeLocale: ee, locales: _, setLocale: v } = R(),
            y = pe(),
            b = ee?.id ?? `default`,
            [x, S] = o(b),
            [C, w] = o(b),
            T = _.find((e) => e.id === C);
          x !== b && (S(b), C !== b && w(b));
          function E(e) {
            let t = e.target.value;
            w(t);
            let n = _.find((e) => e.id === t);
            v(n);
          }
          return /*#__PURE__*/ u(`div`, {
            className: U,
            style: m,
            children: [
              /*#__PURE__*/ d(`label`, { htmlFor: g, children: `Select Language` }),
              /*#__PURE__*/ d(`select`, {
                id: g,
                value: C,
                onChange: E,
                autoComplete: `off`,
                children: y.map((e) =>
                  /*#__PURE__*/ d(`option`, { value: e.id, children: e.name }, e.id)
                ),
              }),
              /*#__PURE__*/ u(`div`, {
                className: `input`,
                style: {
                  ...e,
                  "--framer-background-color": t,
                  "--framer-color": r,
                  ...Ke(h),
                  ...Ye(h),
                  ...Le(l),
                  ...Ue(f),
                  ...Be(p),
                  gap: c,
                },
                children: [
                  i &&
                    /*#__PURE__*/ d(`div`, {
                      className: `icon`,
                      children: /*#__PURE__*/ d(Qe, { ...i }),
                    }),
                  s &&
                    /*#__PURE__*/ d(`div`, { className: `title`, children: T?.name ?? `English` }),
                  a &&
                    /*#__PURE__*/ d(`div`, {
                      className: `caret`,
                      children: /*#__PURE__*/ d($e, { ...a }),
                    }),
                ],
              }),
            ],
          });
        },
        [
          `
            .${U} {
                position: relative;
            }
        `,
          `
            .${U} label {
                position: absolute;
                width: 1px;
                height: 1px;
                margin: -1px;
                overflow: hidden;
                white-space: nowrap;
                clip: rect(0 0 0 0);
                clip-path: inset(50%);
            }
        `,
          `
            .${U} select {
                appearance: none;
                position: absolute;
                opacity: 0;
                top: 0;
                right: 0;
                bottom: 0;
                left: 0;
                cursor: inherit;
                width: 100%;
            }
        `,
          `
            .${U} .input {
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100%;
                pointer-events: none;
                overflow: hidden;
                background-color: var(--framer-background-color);
                color: var(--framer-color);
                border-color: var(--framer-border-color);
            }
        `,
          `
            .${U} select:focus-visible + .input  {
                outline: var(--framer-focus-outline, none);
                outline-offset: var(--framer-focus-outline-offset);
            }
        `,
          `
            .${U}:hover .input {
                background-color: var(--framer-hover-background-color, var(--framer-background-color));
                color: var(--framer-hover-color, var(--framer-color));
                border-color: var(--framer-hover-border-color, var(--framer-border-color));
            }
        `,
          `
            .${U} .title {
                flex: 1 1 auto;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
            }
        `,
          `
            .${U} .icon, .${U} .caret {
                display: flex;
                align-items: center;
            }
        `,
        ],
        `framer-library-LocalePicker`
      )),
      (W.displayName = `Locale Selector`),
      I(W, {
        font: {
          type: L.Font,
          controls: `extended`,
          defaultFontType: `sans-serif`,
          defaultValue: { fontSize: 14, lineHeight: `1.5em` },
        },
        fillColor: { type: L.Color, title: `Fill`, optional: !0, defaultValue: `#eee` },
        textColor: { type: L.Color, title: `Text`, defaultValue: `#000` },
        ...qe,
        ...Xe,
        icon: {
          type: L.Object,
          buttonTitle: `Size, Color`,
          optional: !0,
          controls: {
            type: {
              type: L.Enum,
              title: `Icon`,
              options: Object.values(et),
              optionTitles: [`Default`, `Custom`],
              displaySegmentedControl: !0,
              defaultValue: `default`,
            },
            color: { type: L.Color, defaultValue: `#000`, hidden: (e) => e.type !== "default" },
            image: { type: L.ResponsiveImage, title: `File`, hidden: (e) => e.type !== `custom` },
            size: { type: L.Number, displayStepper: !0, defaultValue: 18 },
          },
        },
        caret: {
          type: L.Object,
          buttonTitle: `Size, Color`,
          optional: !0,
          controls: {
            type: {
              type: L.Enum,
              title: `Icon`,
              options: Object.values(tt),
              optionTitles: [`Default`, `Custom`],
              displaySegmentedControl: !0,
              defaultValue: `default`,
            },
            color: { type: L.Color, defaultValue: `#999`, hidden: (e) => e.type !== "default" },
            image: { type: L.ResponsiveImage, title: `File`, hidden: (e) => e.type !== `custom` },
            size: { type: L.Number, displayStepper: !0, defaultValue: 12 },
          },
          defaultValue: { type: `default` },
        },
        options: {
          type: L.Object,
          title: `Options`,
          buttonTitle: `Border, Hover`,
          controls: {
            title: { type: L.Boolean, defaultValue: !0 },
            gap: { type: L.Number, displayStepper: !0, defaultValue: 5 },
            border: { type: L.Object, buttonTitle: `Color, Width`, optional: !0, controls: Re },
            hover: { type: L.Object, buttonTitle: `Fill, Border`, optional: !0, controls: We },
            focus: { type: L.Object, buttonTitle: `Color, Width`, controls: Ve },
          },
        },
      }));
  }))();
}
var rt, it, at, ot, st, ct, G;
function lt() {
  return (lt = e(() => {
    (p(),
      w(),
      m(),
      (rt = `var(--framer-icon-mask)`),
      (it = /*#__PURE__*/ f(function (e, t) {
        return /*#__PURE__*/ d(`svg`, { ...e, ref: t, children: e.children });
      })),
      (at = g.create(it)),
      (ot = /*#__PURE__*/ f((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ d(at, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ d(`svg`, { ...a, ref: t, children: i });
      })),
      (st = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 10 C 0 4.477 4.477 0 10 0 C 15.523 0 20 4.477 20 10 C 20 15.523 15.523 20 10 20 C 4.477 20 0 15.523 0 10 Z" fill="transparent" height="20px" id="RooPbZbXM" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 2)" width="20px"/><path d="M 4 0 C -1.333 5.6 -1.333 14.4 4 20 C 9.333 14.4 9.333 5.6 4 0" fill="transparent" height="20px" id="L5Jbry1PM" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(8 2)" width="8px"/><path d="M 0 0 L 20 0" fill="transparent" height="1px" id="shzTB_gWo" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 12)" width="20px"/></svg>`),
      (ct = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (G = C(
        /* @__PURE__ */ f(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = ct(e),
            l = x(`3984941335`, st);
          return /*#__PURE__*/ d(ot, {
            ...c,
            className: F(`framer-gFLMO`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ d(`use`, { href: l }),
          });
        }),
        [
          `.framer-gFLMO { -webkit-mask: ${rt}; aspect-ratio: 1; display: block; mask: ${rt}; width: 24px; }`,
        ],
        `framer-gFLMO`
      )),
      (G.displayName = `Globe`),
      I(G, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: L.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: L.Number,
        },
      }));
  }))();
}
function ut(e) {
  let t = {},
    n = document.styleSheets;
  for (let r = 0; r < n.length; r++) {
    let i;
    try {
      i = n[r].cssRules;
    } catch {
      continue;
    }
    if (i)
      for (let n = 0; n < i.length; n++) {
        let r = i[n],
          a = !!r.media && /prefers-color-scheme:\s*dark/.test(r.media.mediaText);
        if (a !== (e === `dark`)) continue;
        let o = a ? Array.from(r.cssRules) : [r];
        for (let e of o) {
          let n = e.style;
          if (n)
            for (let e = 0; e < n.length; e++) {
              let r = n[e];
              r.indexOf(`--token-`) === 0 && (t[r] = n.getPropertyValue(r));
            }
        }
      }
  }
  return t;
}
function dt(e) {
  let t = document.getElementById(mt);
  if (
    (t && t.remove(),
    (document.documentElement.style.colorScheme = e || ``),
    e
      ? document.documentElement.setAttribute(`data-theme`, e)
      : document.documentElement.removeAttribute(`data-theme`),
    !e)
  )
    return;
  let n = ut(e),
    r = `body{`;
  for (let e in n) r += `${e}:${n[e]} !important;`;
  r += `}`;
  let i = document.createElement(`style`);
  ((i.id = mt), (i.textContent = r), document.head.appendChild(i));
}
function ft() {
  try {
    let e = localStorage.getItem(pt);
    if (e === `dark` || e === `light`) return e;
  } catch {}
  return a.matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`;
}
function K(e) {
  let { size: t, iconColor: n, background: r, border: i, style: a } = e,
    [s, l] = o(`light`),
    f = D.current() === D.canvas;
  h(() => {
    f || l(ft());
  }, []);
  let p = () => {
      if (f) return;
      let e = ft() === `dark` ? `light` : `dark`;
      try {
        localStorage.setItem(pt, e);
      } catch {}
      (dt(e), l(e));
    },
    m =
      s === `dark`
        ? /*#__PURE__*/ u(`svg`, {
            width: t * 0.45,
            height: t * 0.45,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: n,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            children: [
              /*#__PURE__*/ d(`circle`, { cx: `12`, cy: `12`, r: `4` }),
              /*#__PURE__*/ d(`path`, {
                d: `M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41`,
              }),
            ],
          })
        : /*#__PURE__*/ d(`svg`, {
            width: t * 0.45,
            height: t * 0.45,
            viewBox: `0 0 24 24`,
            fill: `none`,
            stroke: n,
            strokeWidth: `1.8`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            children: /*#__PURE__*/ d(`path`, {
              d: `M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z`,
            }),
          });
  return /*#__PURE__*/ u(c, {
    children: [
      !f && /*#__PURE__*/ d(`script`, { dangerouslySetInnerHTML: { __html: ht } }),
      /*#__PURE__*/ d(`button`, {
        type: `button`,
        "aria-label": s === `dark` ? `Switch to light mode` : `Switch to dark mode`,
        onClick: p,
        style: {
          ...a,
          width: t,
          height: t,
          borderRadius: t / 2,
          background: r,
          border: `1px solid ${i}`,
          display: `flex`,
          alignItems: `center`,
          justifyContent: `center`,
          cursor: `pointer`,
          padding: 0,
          margin: 0,
          outline: `none`,
          transition: `background 0.35s ease`,
        },
        children: m,
      }),
    ],
  });
}
var pt, mt, ht;
function gt() {
  return (gt = e(() => {
    (r(),
      p(),
      m(),
      w(),
      (pt = `wf-theme`),
      (mt = `wf-theme-style`),
      (ht = `(function(){try{var t=localStorage.getItem("${pt}");if(t!=="dark"&&t!=="light")return;var v={};var ss=document.styleSheets;for(var i=0;i<ss.length;i++){var rs;try{rs=ss[i].cssRules}catch(e){continue}if(!rs)continue;for(var j=0;j<rs.length;j++){var r=rs[j];var dark=r.media&&/prefers-color-scheme:\\s*dark/.test(r.media.mediaText);if(dark!==(t==="dark"))continue;var list=dark?r.cssRules:[r];for(var k=0;k<list.length;k++){var st=list[k].style;if(!st)continue;for(var m=0;m<st.length;m++){var p=st[m];if(p.indexOf("--token-")===0)v[p]=st.getPropertyValue(p)}}}}var css="body{";for(var p in v)css+=p+":"+v[p]+" !important;";css+="}";var s=document.createElement("style");s.id="${mt}";s.textContent=css;document.head.appendChild(s);document.documentElement.style.colorScheme=t;document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`),
      (K.defaultProps = {
        size: 44,
        iconColor: `#FFFFFF`,
        background: `rgba(255,255,255,0.10)`,
        border: `rgba(255,255,255,0.14)`,
      }),
      I(K, {
        size: { type: L.Number, title: `Size`, defaultValue: 40, min: 24, max: 80 },
        iconColor: { type: L.Color, title: `Icon`, defaultValue: `#FFFFFF` },
        background: { type: L.Color, title: `Fill`, defaultValue: `rgba(255,255,255,0.10)` },
        border: { type: L.Color, title: `Border`, defaultValue: `rgba(255,255,255,0.14)` },
      }));
  }))();
}
var _t, vt, yt;
function bt() {
  return (bt = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (_t = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (vt = [
        `.framer-U3HMh .framer-styles-preset-duudkk:not(.rich-text-wrapper), .framer-U3HMh .framer-styles-preset-duudkk.rich-text-wrapper h4 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 21px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-U3HMh .framer-styles-preset-duudkk:not(.rich-text-wrapper), .framer-U3HMh .framer-styles-preset-duudkk.rich-text-wrapper h4 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-U3HMh .framer-styles-preset-duudkk:not(.rich-text-wrapper), .framer-U3HMh .framer-styles-preset-duudkk.rich-text-wrapper h4 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 19px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.01em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (yt = `framer-U3HMh`));
  }))();
}
var xt, St, Ct;
function wt() {
  return (wt = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (xt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (St = [
        `.framer-Rvs7e .framer-styles-preset-kozzdg:not(.rich-text-wrapper), .framer-Rvs7e .framer-styles-preset-kozzdg.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (Ct = `framer-Rvs7e`));
  }))();
}
function q(e, t) {
  for (; t;) {
    let n = Dt[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Tt(e) {
  let t = [];
  for (; e;) {
    let n = Dt[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function Et(e) {
  let t = Tt(e);
  if (t) throw t;
}
var Dt;
function Ot() {
  return (Ot = e(() => {
    (w(), (Dt = { QcuJV1_G9: new ae(() => import("./g3OXcr5GY-0.C1TCCAs8.mjs")) }));
  }))();
}
function kt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, J;
function Ut() {
  return (Ut = e(() => {
    (p(),
      w(),
      v(),
      m(),
      _e(),
      (At = {
        aZ1GsZlNx: { hover: !0 },
        FjtuckKe5: { hover: !0 },
        gW7MagVDm: { hover: !0 },
        wKFjFzeYr: { hover: !0 },
      }),
      (jt = [`aZ1GsZlNx`, `FjtuckKe5`, `gW7MagVDm`, `wKFjFzeYr`]),
      (Mt = `framer-91zrb`),
      (Nt = {
        aZ1GsZlNx: `framer-v-cyiijz`,
        FjtuckKe5: `framer-v-15a2iw9`,
        gW7MagVDm: `framer-v-1mdl75d`,
        wKFjFzeYr: `framer-v-1088qa7`,
      }),
      (Pt = { delay: 0, duration: 0.45, ease: [0.785, 0.135, 0.15, 0.86], type: `tween` }),
      (Ft = (e, t) => `translate(-50%, -50%) ${t}`),
      (It = ({ value: e, children: n }) => {
        let r = t(_),
          i = e ?? r.transition,
          a = l(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ d(_.Provider, { value: a, children: n });
      }),
      (Lt = { Dark: `FjtuckKe5`, Ghost: `gW7MagVDm`, Glass: `wKFjFzeYr`, Primary: `aZ1GsZlNx` }),
      (Rt = g.create(i)),
      (zt = ({ buttonFill: e, color: t, height: n, id: r, link: i, title: a, width: o, ...s }) => ({
        ...s,
        nouDCL0DN:
          e ??
          s.nouDCL0DN ??
          `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
        pWW5qWjhH: i ?? s.pWW5qWjhH,
        TRAYF7b4g: t ?? s.TRAYF7b4g ?? `rgb(0, 0, 0)`,
        variant: Lt[s.variant] ?? s.variant ?? `aZ1GsZlNx`,
        Y7qDZ5WnG: a ?? s.Y7qDZ5WnG ?? `Explore trips`,
      })),
      (Bt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Vt = /*#__PURE__*/ f(function (e, t) {
        let r = s(null),
          a = t ?? r,
          o = n(),
          { activeLocale: c, contentLocale: l, setLocale: u } = R();
        fe();
        let {
            style: f,
            className: p,
            layoutId: m,
            variant: h,
            Y7qDZ5WnG: _,
            pWW5qWjhH: v,
            TRAYF7b4g: y,
            nouDCL0DN: b,
            ...x
          } = zt(e),
          {
            baseVariant: S,
            classNames: C,
            clearLoadingGesture: w,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: D,
            setGestureState: O,
            setVariant: k,
            variants: A,
          } = te({
            cycleOrder: jt,
            defaultVariant: `aZ1GsZlNx`,
            enabledGestures: At,
            ref: a,
            variant: h,
            variantClassNames: Nt,
          }),
          j = Bt(e, A),
          ne = F(Mt, ge);
        return /*#__PURE__*/ d(ee, {
          id: m ?? o,
          children: /*#__PURE__*/ d(Rt, {
            animate: A,
            initial: !1,
            children: /*#__PURE__*/ d(It, {
              value: Pt,
              children: /*#__PURE__*/ d(N, {
                href: v,
                motionChild: !0,
                nodeId: `aZ1GsZlNx`,
                scopeId: `UeOVWccrx`,
                children: /*#__PURE__*/ d(g.a, {
                  ...x,
                  ...T,
                  className: `${F(ne, `framer-cyiijz`, p, C)} framer-rmqn7c`,
                  "data-border": !0,
                  "data-framer-name": `Primary`,
                  layoutDependency: j,
                  layoutId: `aZ1GsZlNx`,
                  ref: a,
                  style: {
                    "--border-bottom-width": `0px`,
                    "--border-color": `rgba(0, 0, 0, 0)`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-style": `solid`,
                    "--border-top-width": `0px`,
                    backdropFilter: `none`,
                    backgroundColor: b,
                    borderBottomLeftRadius: 999,
                    borderBottomRightRadius: 999,
                    borderTopLeftRadius: 999,
                    borderTopRightRadius: 999,
                    boxShadow: `none`,
                    opacity: 1,
                    WebkitBackdropFilter: `none`,
                    ...f,
                  },
                  variants: {
                    "aZ1GsZlNx-hover": {
                      backdropFilter: `none`,
                      backgroundColor: `rgb(255, 201, 74)`,
                      WebkitBackdropFilter: `none`,
                    },
                    "FjtuckKe5-hover": {
                      backdropFilter: `none`,
                      boxShadow: `0px 10px 28px 0px rgba(33, 29, 22, 0.3)`,
                      opacity: 0.88,
                      WebkitBackdropFilter: `none`,
                    },
                    "gW7MagVDm-hover": {
                      "--border-color": `var(--token-2d1f6fb6-bab9-459d-b48f-fa931f04e319, rgba(252, 249, 243, 0.86))`,
                      backdropFilter: `none`,
                      backgroundColor: `rgba(24, 20, 14, 0.04)`,
                      boxShadow: `none`,
                      opacity: 1,
                      WebkitBackdropFilter: `none`,
                    },
                    "wKFjFzeYr-hover": {
                      "--border-color": `rgba(255, 255, 255, 0.5)`,
                      backgroundColor: `rgba(255, 255, 255, 0.22)`,
                      boxShadow: `0px 10px 28px 0px rgba(0, 0, 0, 0.18)`,
                      opacity: 1,
                    },
                    FjtuckKe5: {
                      backgroundColor: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                    },
                    gW7MagVDm: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8, rgb(33, 29, 22))`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-top-width": `1px`,
                      backgroundColor: `rgba(255, 255, 255, 0)`,
                    },
                    wKFjFzeYr: {
                      "--border-bottom-width": `1px`,
                      "--border-color": `rgba(255, 255, 255, 0.38)`,
                      "--border-left-width": `1px`,
                      "--border-right-width": `1px`,
                      "--border-top-width": `1px`,
                      backdropFilter: `blur(10px)`,
                      backgroundColor: `rgba(255, 255, 255, 0.16)`,
                      WebkitBackdropFilter: `blur(10px)`,
                    },
                  },
                  ...kt(
                    {
                      "aZ1GsZlNx-hover": { "data-framer-name": void 0 },
                      "FjtuckKe5-hover": { "data-framer-name": void 0 },
                      "gW7MagVDm-hover": { "data-framer-name": void 0 },
                      "wKFjFzeYr-hover": { "data-framer-name": void 0 },
                      FjtuckKe5: { "data-framer-name": `Dark` },
                      gW7MagVDm: { "data-framer-name": `Ghost` },
                      wKFjFzeYr: { "data-framer-name": `Glass` },
                    },
                    S,
                    E
                  ),
                  children: /*#__PURE__*/ d(g.div, {
                    className: `framer-12tr0vh`,
                    layoutDependency: j,
                    layoutId: `iVtV6wX19`,
                    children: /*#__PURE__*/ d(z, {
                      __fromCanvasComponent: !0,
                      children: /*#__PURE__*/ d(i, {
                        children: /*#__PURE__*/ d(g.p, {
                          className: `framer-styles-preset-10l1qop`,
                          "data-styles-preset": `TDdBFXrSA`,
                          dir: `auto`,
                          style: {
                            "--framer-text-alignment": `start`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--variable-reference-TRAYF7b4g-UeOVWccrx))`,
                          },
                          children: `Explore trips`,
                        }),
                      }),
                      className: `framer-10fmg36`,
                      "data-framer-name": `Label`,
                      fonts: [`Inter`],
                      layoutDependency: j,
                      layoutId: `IKEJSFGMU`,
                      style: {
                        "--extracted-r6o4lv": `var(--variable-reference-TRAYF7b4g-UeOVWccrx)`,
                        "--variable-reference-TRAYF7b4g-UeOVWccrx": y,
                      },
                      text: _,
                      transformTemplate: Ft,
                      variants: {
                        "gW7MagVDm-hover": {
                          "--extracted-r6o4lv": `var(--token-2d1f6fb6-bab9-459d-b48f-fa931f04e319, rgba(252, 249, 243, 0.86))`,
                        },
                        FjtuckKe5: {
                          "--extracted-r6o4lv": `var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72)`,
                        },
                        gW7MagVDm: {
                          "--extracted-r6o4lv": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8, rgb(33, 29, 22))`,
                        },
                        wKFjFzeYr: {
                          "--extracted-r6o4lv": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                        },
                      },
                      verticalAlignment: `top`,
                      withExternalLayout: !0,
                      ...kt(
                        {
                          "aZ1GsZlNx-hover": {
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                className: `framer-styles-preset-10l1qop`,
                                "data-styles-preset": `TDdBFXrSA`,
                                dir: `auto`,
                                style: { "--framer-text-alignment": `start` },
                                children: `Explore trips`,
                              }),
                            }),
                          },
                          "gW7MagVDm-hover": {
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                className: `framer-styles-preset-10l1qop`,
                                "data-styles-preset": `TDdBFXrSA`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-2d1f6fb6-bab9-459d-b48f-fa931f04e319, rgba(252, 249, 243, 0.86)))`,
                                },
                                children: `Explore trips`,
                              }),
                            }),
                          },
                          FjtuckKe5: {
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                className: `framer-styles-preset-10l1qop`,
                                "data-styles-preset": `TDdBFXrSA`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72))`,
                                },
                                children: `Explore trips`,
                              }),
                            }),
                          },
                          gW7MagVDm: {
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                className: `framer-styles-preset-10l1qop`,
                                "data-styles-preset": `TDdBFXrSA`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8, rgb(33, 29, 22)))`,
                                },
                                children: `Explore trips`,
                              }),
                            }),
                          },
                          wKFjFzeYr: {
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(g.p, {
                                className: `framer-styles-preset-10l1qop`,
                                "data-styles-preset": `TDdBFXrSA`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `start`,
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a))`,
                                },
                                children: `Explore trips`,
                              }),
                            }),
                          },
                        },
                        S,
                        E
                      ),
                    }),
                  }),
                }),
              }),
            }),
          }),
        });
      })),
      (Ht = [
        `.framer-91zrb.framer-rmqn7c, .framer-91zrb .framer-rmqn7c { display: block; }`,
        `.framer-91zrb.framer-cyiijz { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 48px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 16px 28px 16px 28px; position: relative; text-decoration: none; width: 140px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-91zrb .framer-12tr0vh { flex: none; height: 19px; overflow: visible; position: relative; width: 94px; }`,
        `.framer-91zrb .framer-10fmg36 { -webkit-user-select: none; flex: none; height: auto; left: 50%; position: absolute; top: 47%; user-select: none; white-space: pre; width: auto; z-index: 2; }`,
        ...he,
        `.framer-91zrb[data-border="true"]::after, .framer-91zrb [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (J = C(Vt, Ht, `framer-91zrb`)),
      (J.displayName = `Button`),
      (J.defaultProps = { height: 48, width: 140 }),
      I(J, {
        variant: {
          options: [`aZ1GsZlNx`, `FjtuckKe5`, `gW7MagVDm`, `wKFjFzeYr`],
          optionTitles: [`Primary`, `Dark`, `Ghost`, `Glass`],
          title: `Variant`,
          type: L.Enum,
        },
        Y7qDZ5WnG: { defaultValue: `Explore trips`, title: `Title`, type: L.String },
        onY7qDZ5WnGChange: { changes: `Y7qDZ5WnG`, type: L.ChangeHandler },
        pWW5qWjhH: { title: `Link`, type: L.Link },
        TRAYF7b4g: { defaultValue: `rgb(0, 0, 0)`, title: `Color`, type: L.Color },
        nouDCL0DN: {
          defaultValue: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23)) /* {"name":"Sun Light"} */`,
          title: `Button Fill`,
          type: L.Color,
        },
      }),
      O(
        J,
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
          ...y(me),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Wt(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, Y;
function cn() {
  return (cn = e(() => {
    (p(),
      w(),
      v(),
      m(),
      nt(),
      lt(),
      gt(),
      bt(),
      wt(),
      Ot(),
      Ut(),
      (Gt = V(K)),
      (Kt = V(G)),
      (qt = V(W)),
      (Jt = V(J)),
      (Yt = [`fe7Z9pK53`, `BAx9k2df2`]),
      (Xt = `framer-eWgDL`),
      (Zt = { BAx9k2df2: `framer-v-1h4e72p`, fe7Z9pK53: `framer-v-5e01sd` }),
      (Qt = { delay: 0, duration: 0.45, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      ($t = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (en = ({ value: e, children: n }) => {
        let r = t(_),
          i = e ?? r.transition,
          a = l(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ d(_.Provider, { value: a, children: n });
      }),
      (tn = { Closed: `BAx9k2df2`, Open: `fe7Z9pK53` }),
      (nn = g.create(i)),
      (rn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: tn[r.variant] ?? r.variant ?? `fe7Z9pK53`,
      })),
      (an = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (on = /*#__PURE__*/ f(function (e, t) {
        let r = s(null),
          a = t ?? r,
          o = n(),
          { activeLocale: c, contentLocale: l, setLocale: f } = R(),
          p = fe(),
          { style: m, className: h, layoutId: _, variant: v, ...y } = rn(e),
          {
            baseVariant: x,
            classNames: C,
            clearLoadingGesture: w,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: D,
            setGestureState: O,
            setVariant: j,
            variants: re,
          } = te({
            cycleOrder: Yt,
            defaultVariant: `fe7Z9pK53`,
            ref: a,
            variant: v,
            variantClassNames: Zt,
          }),
          M = an(e, re),
          ie = F(Xt, Ct, yt),
          { activeVariantCallback: ae, delay: I } = ne(x),
          oe = ae(async (...e) => {
            j(ue);
          });
        Et(c);
        let ce = () => x !== `BAx9k2df2`;
        return (
          k(),
          /*#__PURE__*/ d(ee, {
            id: _ ?? o,
            children: /*#__PURE__*/ d(nn, {
              animate: re,
              initial: !1,
              children: /*#__PURE__*/ d(en, {
                value: Qt,
                children: /*#__PURE__*/ u(g.div, {
                  ...y,
                  ...T,
                  className: F(ie, `framer-5e01sd`, h, C),
                  "data-framer-name": `Open`,
                  layoutDependency: M,
                  layoutId: `fe7Z9pK53`,
                  ref: a,
                  style: {
                    backdropFilter: `blur(18px)`,
                    backgroundColor: `var(--token-2d1f6fb6-bab9-459d-b48f-fa931f04e319)`,
                    borderBottomLeftRadius: 30,
                    borderBottomRightRadius: 30,
                    borderTopLeftRadius: 30,
                    borderTopRightRadius: 30,
                    boxShadow: `0px 10px 40px 0px rgba(33, 29, 22, 0.12)`,
                    WebkitBackdropFilter: `blur(18px)`,
                    ...m,
                  },
                  ...Wt({ BAx9k2df2: { "data-framer-name": `Closed` } }, x, E),
                  children: [
                    /*#__PURE__*/ u(g.div, {
                      className: `framer-131z2jy`,
                      "data-framer-name": `Bar`,
                      layoutDependency: M,
                      layoutId: `SX5dSsyoL`,
                      children: [
                        /*#__PURE__*/ d(N, {
                          href: { webPageId: `augiA20Il` },
                          motionChild: !0,
                          nodeId: `vUkFdxMkj`,
                          scopeId: `g3OXcr5GY`,
                          children: /*#__PURE__*/ u(g.a, {
                            className: `framer-1me577l framer-1gpwi9v`,
                            "data-framer-name": `Logo`,
                            layoutDependency: M,
                            layoutId: `vUkFdxMkj`,
                            children: [
                              /*#__PURE__*/ d(se, {
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  loading: A((p?.y || 0) + 18),
                                  pixelHeight: 64,
                                  pixelWidth: 64,
                                  sizes: `24px`,
                                  src: `../../assets/images/JWpfmbAsFYSEx5XD7E0w7zYxhg.svg`,
                                },
                                className: `framer-1jcc50i`,
                                "data-framer-name": `Sun`,
                                layoutDependency: M,
                                layoutId: `g45swDDa4`,
                              }),
                              /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ d(i, {
                                  children: /*#__PURE__*/ d(g.p, {
                                    dir: `auto`,
                                    style: {
                                      "--font-selector": `R0Y7R2Vpc3QtdmFyaWFibGUtcmVndWxhclZGPUluZG5hSFFpSURZd01BPT0=`,
                                      "--framer-font-family": `"Geist Variable"`,
                                      "--framer-font-size": `24px`,
                                      "--framer-font-style": `normal`,
                                      "--framer-font-variation-axes": `var(--extracted-2gg91v, "wght" 600)`,
                                      "--framer-font-weight": `400`,
                                      "--framer-letter-spacing": `-0.035em`,
                                      "--framer-line-height": `1em`,
                                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8))`,
                                    },
                                    children: /*#__PURE__*/ d(g.span, {
                                      style: {
                                        "--font-selector": `R0Y7R2Vpc3QtdmFyaWFibGUtcmVndWxhclZGPUluZG5hSFFpSURZd01BPT0=`,
                                        "--framer-font-family": `"Geist Variable"`,
                                        "--framer-font-style": `normal`,
                                        "--framer-font-variation-axes": `var(--extracted-1asg273, "wght" 600)`,
                                        "--framer-font-weight": `400`,
                                      },
                                      children: `Wayfare`,
                                    }),
                                  }),
                                }),
                                className: `framer-on8coc`,
                                "data-framer-name": `Wordmark`,
                                fonts: [`GF;Geist-variable-regular`],
                                layoutDependency: M,
                                layoutId: `zGNDUfG5I`,
                                style: {
                                  "--extracted-1asg273": `"wght" 600`,
                                  "--extracted-2gg91v": `"wght" 600`,
                                  "--extracted-r6o4lv": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                        }),
                        /*#__PURE__*/ u(g.div, {
                          className: `framer-1f4t5so`,
                          "data-framer-name": `Bar Right`,
                          layoutDependency: M,
                          layoutId: `MA4waty_u`,
                          children: [
                            /*#__PURE__*/ d(P, {
                              children: /*#__PURE__*/ d(S, {
                                className: `framer-1d8jjkb-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `Theme Toggle`,
                                isAuthoredByUser: !0,
                                layoutDependency: M,
                                layoutId: `tCIOHhxHR-container`,
                                name: `Theme Toggle`,
                                nodeId: `tCIOHhxHR`,
                                rendersWithMotion: !0,
                                scopeId: `g3OXcr5GY`,
                                children: /*#__PURE__*/ d(K, {
                                  background: `var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9)`,
                                  border: `rgba(0, 0, 0, 0)`,
                                  height: `100%`,
                                  iconColor: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                  id: `tCIOHhxHR`,
                                  layoutId: `tCIOHhxHR`,
                                  name: `Theme Toggle`,
                                  size: 40,
                                  style: { height: `100%`, width: `100%` },
                                  width: `100%`,
                                }),
                              }),
                            }),
                            /*#__PURE__*/ d(g.div, {
                              className: `framer-er21di`,
                              "data-framer-name": `Menu Button`,
                              "data-highlight": !0,
                              layoutDependency: M,
                              layoutId: `CvSbbQNS_`,
                              onTap: oe,
                              style: {
                                backgroundColor: `var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9)`,
                                borderBottomLeftRadius: 999,
                                borderBottomRightRadius: 999,
                                borderTopLeftRadius: 999,
                                borderTopRightRadius: 999,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v0`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.p, {
                                      className: `framer-styles-preset-kozzdg`,
                                      "data-styles-preset": `FaVR8ioRW`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `start`,
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8))`,
                                      },
                                      children: `Close`,
                                    }),
                                  }),
                                className: `framer-1g05o7r`,
                                "data-framer-name": `Menu Label`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `gYxHBvF66`,
                                style: {
                                  "--extracted-r6o4lv": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                },
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                                ...Wt(
                                  {
                                    BAx9k2df2: {
                                      children:
                                        q(`v1`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(g.p, {
                                            className: `framer-styles-preset-kozzdg`,
                                            "data-styles-preset": `FaVR8ioRW`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8))`,
                                            },
                                            children: `Menu`,
                                          }),
                                        }),
                                    },
                                  },
                                  x,
                                  E
                                ),
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                    ce() &&
                      /*#__PURE__*/ u(g.div, {
                        className: `framer-f4xgw9`,
                        "data-framer-name": `Drawer`,
                        layoutDependency: M,
                        layoutId: `hevooun8E`,
                        children: [
                          /*#__PURE__*/ d(N, {
                            href: { webPageId: `GstMZ6Ge3` },
                            motionChild: !0,
                            nodeId: `xhlROBH1w`,
                            scopeId: `g3OXcr5GY`,
                            children: /*#__PURE__*/ d(g.a, {
                              className: `framer-ybjrqo framer-1gpwi9v`,
                              "data-border": !0,
                              "data-framer-name": `Drawer Link`,
                              layoutDependency: M,
                              layoutId: `xhlROBH1w`,
                              style: {
                                "--border-bottom-width": `0px`,
                                "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                "--border-left-width": `0px`,
                                "--border-right-width": `0px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v2`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.h4, {
                                      className: `framer-styles-preset-duudkk`,
                                      "data-styles-preset": `e7qqTZ3zx`,
                                      dir: `auto`,
                                      children: `Trips`,
                                    }),
                                  }),
                                className: `framer-fvy1da`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `HjEKXkG25`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(N, {
                            href: { webPageId: `lFKa3CRCG` },
                            motionChild: !0,
                            nodeId: `sti_0pvSV`,
                            scopeId: `g3OXcr5GY`,
                            children: /*#__PURE__*/ d(g.a, {
                              className: `framer-y45toa framer-1gpwi9v`,
                              "data-border": !0,
                              "data-framer-name": `Drawer Link`,
                              layoutDependency: M,
                              layoutId: `sti_0pvSV`,
                              style: {
                                "--border-bottom-width": `0px`,
                                "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                "--border-left-width": `0px`,
                                "--border-right-width": `0px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v3`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.h4, {
                                      className: `framer-styles-preset-duudkk`,
                                      "data-styles-preset": `e7qqTZ3zx`,
                                      dir: `auto`,
                                      children: `Destinations`,
                                    }),
                                  }),
                                className: `framer-157alwe`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `LvQskpOOg`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(N, {
                            href: { webPageId: `gPcqglkMU` },
                            motionChild: !0,
                            nodeId: `aEbFwVvkt`,
                            scopeId: `g3OXcr5GY`,
                            children: /*#__PURE__*/ d(g.a, {
                              className: `framer-e2574e framer-1gpwi9v`,
                              "data-border": !0,
                              "data-framer-name": `Drawer Link`,
                              layoutDependency: M,
                              layoutId: `aEbFwVvkt`,
                              style: {
                                "--border-bottom-width": `0px`,
                                "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                "--border-left-width": `0px`,
                                "--border-right-width": `0px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v4`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.h4, {
                                      className: `framer-styles-preset-duudkk`,
                                      "data-styles-preset": `e7qqTZ3zx`,
                                      dir: `auto`,
                                      children: `About`,
                                    }),
                                  }),
                                className: `framer-1flygu0`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `SV2FMNZ4I`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(N, {
                            href: { webPageId: `Fn8eUN33E` },
                            motionChild: !0,
                            nodeId: `Wteqq7cgH`,
                            scopeId: `g3OXcr5GY`,
                            children: /*#__PURE__*/ d(g.a, {
                              className: `framer-cnkk0t framer-1gpwi9v`,
                              "data-border": !0,
                              "data-framer-name": `Drawer Link`,
                              layoutDependency: M,
                              layoutId: `Wteqq7cgH`,
                              style: {
                                "--border-bottom-width": `0px`,
                                "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                "--border-left-width": `0px`,
                                "--border-right-width": `0px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v5`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.h4, {
                                      className: `framer-styles-preset-duudkk`,
                                      "data-styles-preset": `e7qqTZ3zx`,
                                      dir: `auto`,
                                      children: `Journal`,
                                    }),
                                  }),
                                className: `framer-84u5cn`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `yFfSZs3pg`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(N, {
                            href: { webPageId: `BrW5J8JjT` },
                            motionChild: !0,
                            nodeId: `UEVJq5Psf`,
                            scopeId: `g3OXcr5GY`,
                            children: /*#__PURE__*/ d(g.a, {
                              className: `framer-1ci1imb framer-1gpwi9v`,
                              "data-border": !0,
                              "data-framer-name": `Drawer Link`,
                              layoutDependency: M,
                              layoutId: `UEVJq5Psf`,
                              style: {
                                "--border-bottom-width": `0px`,
                                "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                "--border-left-width": `0px`,
                                "--border-right-width": `0px`,
                                "--border-style": `solid`,
                                "--border-top-width": `1px`,
                              },
                              children: /*#__PURE__*/ d(z, {
                                __fromCanvasComponent: !0,
                                children:
                                  q(`v6`, l) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(g.h4, {
                                      className: `framer-styles-preset-duudkk`,
                                      "data-styles-preset": `e7qqTZ3zx`,
                                      dir: `auto`,
                                      children: `Contact`,
                                    }),
                                  }),
                                className: `framer-10mi4th`,
                                fonts: [`Inter`],
                                layoutDependency: M,
                                layoutId: `KOTrDk16q`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(g.div, {
                            className: `framer-1go3clu`,
                            "data-border": !0,
                            "data-framer-name": `Drawer Language`,
                            layoutDependency: M,
                            layoutId: `IMwXJtLXa`,
                            style: {
                              "--border-bottom-width": `0px`,
                              "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                              "--border-left-width": `0px`,
                              "--border-right-width": `0px`,
                              "--border-style": `solid`,
                              "--border-top-width": `1px`,
                            },
                            children: [
                              /*#__PURE__*/ d(G, {
                                animated: !0,
                                className: `framer-10tovfb`,
                                layoutDependency: M,
                                layoutId: `i8TfzzhnQ`,
                                style: {
                                  "--1m973uw": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                  "--js9iwy": 1.75,
                                },
                              }),
                              /*#__PURE__*/ d(P, {
                                children: /*#__PURE__*/ d(S, {
                                  className: `framer-1icgxc3-container`,
                                  isAuthoredByUser: !0,
                                  isModuleExternal: !0,
                                  layoutDependency: M,
                                  layoutId: `pkCVVOthK-container`,
                                  nodeId: `pkCVVOthK`,
                                  rendersWithMotion: !0,
                                  scopeId: `g3OXcr5GY`,
                                  children: /*#__PURE__*/ d(W, {
                                    caret: {
                                      color: `rgb(153, 153, 153)`,
                                      size: 12,
                                      type: `default`,
                                    },
                                    fillColor: `rgba(0, 0, 0, 0)`,
                                    font: {
                                      fontFamily: `"General Sans", "General Sans Placeholder", sans-serif`,
                                      fontSize: `16px`,
                                      fontStyle: `normal`,
                                      fontWeight: 500,
                                      letterSpacing: `0em`,
                                      lineHeight: `1.5em`,
                                    },
                                    height: `100%`,
                                    id: `pkCVVOthK`,
                                    layoutId: `pkCVVOthK`,
                                    options: {
                                      focus: {
                                        color: `rgb(0, 153, 255)`,
                                        offset: 0,
                                        style: `solid`,
                                        width: 1,
                                      },
                                      gap: 5,
                                      title: !0,
                                    },
                                    padding: `8px 4px 8px 4px`,
                                    radius: `8px`,
                                    textColor: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(g.div, {
                            className: `framer-zdvrew`,
                            "data-framer-name": `Drawer CTA`,
                            layoutDependency: M,
                            layoutId: `Gd8U0QGfT`,
                            children: /*#__PURE__*/ d(b, {
                              links: [
                                { href: { webPageId: `BrW5J8JjT` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ d(P, {
                                  height: 48,
                                  width: `calc(${p?.width || `100vw`} - 44px)`,
                                  y: (p?.y || 0) + 421.25,
                                  children: /*#__PURE__*/ d(S, {
                                    className: `framer-1u8mhl9-container`,
                                    layoutDependency: M,
                                    layoutId: `bVZ4yrvqw-container`,
                                    nodeId: `bVZ4yrvqw`,
                                    rendersWithMotion: !0,
                                    scopeId: `g3OXcr5GY`,
                                    children: /*#__PURE__*/ d(J, {
                                      height: `100%`,
                                      id: `bVZ4yrvqw`,
                                      layoutId: `bVZ4yrvqw`,
                                      pWW5qWjhH: e[0],
                                      style: { width: `100%` },
                                      variant: $t(`aZ1GsZlNx`),
                                      width: `100%`,
                                      Y7qDZ5WnG: q(`v7`, l) ?? `Plan a trip`,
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
          })
        );
      })),
      (sn = [
        `.framer-eWgDL.framer-1gpwi9v, .framer-eWgDL .framer-1gpwi9v { display: block; }`,
        `.framer-eWgDL.framer-5e01sd { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 358px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-eWgDL .framer-131z2jy { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 60px; justify-content: space-between; padding: 0px 8px 0px 22px; position: relative; width: 100%; }`,
        `.framer-eWgDL .framer-1me577l { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-eWgDL .framer-1jcc50i { flex: none; height: 24px; position: relative; width: 24px; }`,
        `.framer-eWgDL .framer-on8coc, .framer-eWgDL .framer-1g05o7r { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
        `.framer-eWgDL .framer-1f4t5so { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: min-content; }`,
        `.framer-eWgDL .framer-1d8jjkb-container { flex: none; height: 40px; position: relative; width: 40px; }`,
        `.framer-eWgDL .framer-er21di { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 44px; justify-content: center; padding: 0px; position: relative; width: 84px; }`,
        `.framer-eWgDL .framer-f4xgw9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 4px 22px 22px 22px; position: relative; width: 100%; }`,
        `.framer-eWgDL .framer-ybjrqo, .framer-eWgDL .framer-y45toa, .framer-eWgDL .framer-e2574e, .framer-eWgDL .framer-cnkk0t, .framer-eWgDL .framer-1ci1imb { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 16px 0px 16px 0px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-eWgDL .framer-fvy1da, .framer-eWgDL .framer-157alwe, .framer-eWgDL .framer-1flygu0, .framer-eWgDL .framer-84u5cn, .framer-eWgDL .framer-10mi4th { -webkit-user-select: none; flex: 1 0 0px; height: auto; position: relative; user-select: none; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-eWgDL .framer-1go3clu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 14px 0px 6px 0px; position: relative; width: 100%; }`,
        `.framer-eWgDL .framer-10tovfb { flex: none; height: auto; position: relative; width: 18px; }`,
        `.framer-eWgDL .framer-1icgxc3-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-eWgDL .framer-zdvrew { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-eWgDL .framer-1u8mhl9-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ...St,
        ...vt,
        `.framer-eWgDL[data-border="true"]::after, .framer-eWgDL [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Y = C(on, sn, `framer-eWgDL`)),
      (Y.displayName = `Nav Phone`),
      (Y.defaultProps = { height: 440, width: 358 }),
      I(Y, {
        variant: {
          options: [`fe7Z9pK53`, `BAx9k2df2`],
          optionTitles: [`Open`, `Closed`],
          title: `Variant`,
          type: L.Enum,
        },
      }),
      O(
        Y,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Geist Variable`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Geist`,
                url: `https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMHweElSvO5Tc.woff2`,
                variationAxes: [
                  { defaultValue: 400, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
                ],
                weight: `400`,
              },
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
                cssFamilyName: `General Sans`,
                source: `fontshare`,
                style: `normal`,
                uiFamilyName: `General Sans`,
                url: `../../assets/misc/SB2OEB6IKZPRR6JT4GFJ2TFT6HBB6AZN.woff2`,
                weight: `500`,
              },
            ],
          },
          ...Gt,
          ...Kt,
          ...qt,
          ...Jt,
          ...y(xt),
          ...y(_t),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Y.loader = { load: (e, t) => le([() => E(J, {}, t)], t) }));
  }))();
}
function X(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function ln(e) {
  let t = e;
  for (; t && t !== document.body && t !== document.documentElement;) {
    let e = getComputedStyle(t);
    if (/(auto|scroll)/.test(e.overflowY) && t.scrollHeight > t.clientHeight + 1) return !0;
    t = t.parentElement;
  }
  return !1;
}
function un(e) {
  let { lerp: t, wheelMultiplier: n } = e,
    r = D.current(),
    i = r === D.canvas || r === D.thumbnail;
  return (
    h(() => {
      if (i || a === void 0) return;
      try {
        if (a.matchMedia(`(prefers-reduced-motion: reduce)`).matches) return;
      } catch {}
      let e = new fn(t, n);
      return (
        (a.lenis = e),
        () => {
          (e.destroy(), delete a.lenis);
        }
      );
    }, [t, n, i]),
    /*#__PURE__*/ d(`div`, {
      style: { width: `100%`, height: `100%`, minWidth: 1, minHeight: 1 },
      children: !i && /*#__PURE__*/ d(`style`, { children: dn }),
    })
  );
}
var dn, fn;
function pn() {
  return (pn = e(() => {
    (r(),
      p(),
      m(),
      w(),
      (dn = `html.lenis, html.lenis body { height: auto; }
html.lenis.lenis-smooth { scroll-behavior: auto !important; }
html.lenis.lenis-stopped { overflow: hidden; }`),
      (fn = class {
        stop() {
          (this.raf && cancelAnimationFrame(this.raf),
            (this.raf = 0),
            (this.animating = !1),
            (this.lastSet = -1),
            (this.path = location.pathname),
            (this.target = this.current = a.scrollY));
        }
        max() {
          return Math.max(0, document.documentElement.scrollHeight - a.innerHeight);
        }
        scrollTo(e) {
          (this.animating || (this.current = a.scrollY),
            (this.target = Math.min(this.max(), Math.max(0, e))),
            (this.raf ||= ((this.last = performance.now()), requestAnimationFrame(this.tick))));
        }
        destroy() {
          (a.removeEventListener(`wheel`, this.onWheel),
            a.removeEventListener(`scroll`, this.onScroll),
            document.removeEventListener(`click`, this.onClick, !0),
            this.raf && cancelAnimationFrame(this.raf),
            document.documentElement.classList.remove(`lenis`, `lenis-smooth`));
        }
        constructor(e, t) {
          (X(this, `target`, 0),
            X(this, `current`, 0),
            X(this, `raf`, 0),
            X(this, `animating`, !1),
            X(this, `last`, 0),
            X(this, `lastSet`, -1),
            X(this, `path`, ``),
            X(this, `lerp`, void 0),
            X(this, `mult`, void 0),
            X(this, `onWheel`, (e) => {
              if (e.ctrlKey || e.metaKey || ln(e.target)) return;
              let t = e.deltaY;
              (e.deltaMode === 1 ? (t *= 100 / 3) : e.deltaMode === 2 && (t *= a.innerHeight),
                e.preventDefault(),
                location.pathname !== this.path && this.stop(),
                this.animating || (this.current = this.target = a.scrollY),
                (this.target = Math.min(this.max(), Math.max(0, this.target + t * this.mult))),
                (this.raf ||= ((this.last = performance.now()), requestAnimationFrame(this.tick))));
            }),
            X(this, `onClick`, (e) => {
              let t = e.target?.closest?.(`a[href]`);
              if (!t || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
              let n;
              try {
                n = new URL(t.getAttribute(`href`) || ``, location.href);
              } catch {
                return;
              }
              if (n.origin === location.origin && n.pathname !== location.pathname) {
                this.stop();
                return;
              }
              if (!n.hash || n.pathname !== location.pathname || n.origin !== location.origin)
                return;
              let r = document.getElementById(decodeURIComponent(n.hash.slice(1)));
              if (r) {
                (e.preventDefault(),
                  e.stopPropagation(),
                  this.scrollTo(r.getBoundingClientRect().top + a.scrollY));
                try {
                  history.pushState(null, ``, n.hash);
                } catch {}
              }
            }),
            X(this, `onScroll`, () => {
              this.animating || (this.target = this.current = a.scrollY);
            }),
            X(this, `tick`, (e) => {
              let t = Math.min(64, e - this.last);
              if (
                ((this.last = e),
                location.pathname !== this.path ||
                  (this.lastSet >= 0 && Math.abs(a.scrollY - this.lastSet) > 2))
              ) {
                this.stop();
                return;
              }
              let n = 1 - (1 - this.lerp) ** (t / 16.67),
                r = this.target - this.current;
              ((this.animating = !0),
                Math.abs(r) < 0.4
                  ? ((this.current = this.target),
                    a.scrollTo(0, this.current),
                    (this.lastSet = -1),
                    (this.raf = 0),
                    requestAnimationFrame(() => (this.animating = !1)))
                  : ((this.current += r * n),
                    a.scrollTo(0, this.current),
                    (this.lastSet = a.scrollY),
                    (this.raf = requestAnimationFrame(this.tick))));
            }),
            (this.lerp = e),
            (this.mult = t),
            (this.current = this.target = a.scrollY),
            (this.path = location.pathname),
            a.addEventListener(`wheel`, this.onWheel, { passive: !1 }),
            a.addEventListener(`scroll`, this.onScroll, { passive: !0 }),
            document.addEventListener(`click`, this.onClick, !0),
            document.documentElement.classList.add(`lenis`, `lenis-smooth`));
        }
      }),
      (un.defaultProps = { lerp: 0.07, wheelMultiplier: 0.8 }),
      I(un, {
        lerp: {
          type: L.Number,
          title: `Smoothing`,
          min: 0.03,
          max: 0.3,
          step: 0.01,
          defaultValue: 0.07,
        },
        wheelMultiplier: {
          type: L.Number,
          title: `Wheel speed`,
          min: 0.5,
          max: 2,
          step: 0.1,
          defaultValue: 0.8,
        },
      }));
  }))();
}
var mn, hn, gn;
function _n() {
  return (_n = e(() => {
    (w(),
      T.loadFonts([`CUSTOMV2;Dharma Gothic E Bold`]),
      (mn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Dharma Gothic E Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Dharma Gothic E`,
              url: `../../assets/fonts/St2mJLWXt5eQSRZoa8lA2D2d5ag.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (hn = [
        `.framer-m3qAk .framer-styles-preset-1rq5r93:not(.rich-text-wrapper), .framer-m3qAk .framer-styles-preset-1rq5r93.rich-text-wrapper h2 { --framer-font-family: "Dharma Gothic E Bold", "Dharma Gothic E Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 84px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-letter-spacing: -0.025em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-m3qAk .framer-styles-preset-1rq5r93:not(.rich-text-wrapper), .framer-m3qAk .framer-styles-preset-1rq5r93.rich-text-wrapper h2 { --framer-font-family: "Dharma Gothic E Bold", "Dharma Gothic E Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 78px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-letter-spacing: -0.025em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-m3qAk .framer-styles-preset-1rq5r93:not(.rich-text-wrapper), .framer-m3qAk .framer-styles-preset-1rq5r93.rich-text-wrapper h2 { --framer-font-family: "Dharma Gothic E Bold", "Dharma Gothic E Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 70px; --framer-font-style: normal; --framer-font-variation-axes: normal; --framer-font-weight: 700; --framer-letter-spacing: -0.025em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; } }`,
      ]),
      (gn = `framer-m3qAk`));
  }))();
}
var vn, yn, bn;
function xn() {
  return (xn = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (vn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (yn = [
        `.framer-c0whW .framer-styles-preset-1dz9d2t:not(.rich-text-wrapper), .framer-c0whW .framer-styles-preset-1dz9d2t.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (bn = `framer-c0whW`));
  }))();
}
var Sn, Cn, wn;
function Tn() {
  return (Tn = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 55 Roman`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (Sn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 55 Roman`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/p05lqEbX5s2vwjcHr9GepT2eE2M.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Cn = [
        `.framer-DjIC2 .framer-styles-preset-3xkemu:not(.rich-text-wrapper), .framer-DjIC2 .framer-styles-preset-3xkemu.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 55 Roman", "Neue Haas Grotesk Display Pro 55 Roman Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-4529fc9c-3b47-4c20-96a8-d653ae951198); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (wn = `framer-DjIC2`));
  }))();
}
var En, Dn, On;
function kn() {
  return (kn = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 55 Roman`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (En = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 55 Roman`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/p05lqEbX5s2vwjcHr9GepT2eE2M.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Dn = [
        `.framer-X9tmQ .framer-styles-preset-1s2anw4:not(.rich-text-wrapper), .framer-X9tmQ .framer-styles-preset-1s2anw4.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 55 Roman", "Neue Haas Grotesk Display Pro 55 Roman Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-4529fc9c-3b47-4c20-96a8-d653ae951198); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
      ]),
      (On = `framer-X9tmQ`));
  }))();
}
var An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (An = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (jn = [
        `.framer-v8v98 .framer-styles-preset-ndfdb8:not(.rich-text-wrapper), .framer-v8v98 .framer-styles-preset-ndfdb8.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: 0.08em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-6b58feea-494f-49d0-add9-89738681e42f); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
      ]),
      (Mn = `framer-v8v98`));
  }))();
}
var Pn, Fn, In;
function Ln() {
  return (Ln = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (Pn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (Fn = [
        `.framer-Km2WJ .framer-styles-preset-1gzxcaw:not(.rich-text-wrapper), .framer-Km2WJ .framer-styles-preset-1gzxcaw.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.005em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-4529fc9c-3b47-4c20-96a8-d653ae951198); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-Km2WJ .framer-styles-preset-1gzxcaw:not(.rich-text-wrapper), .framer-Km2WJ .framer-styles-preset-1gzxcaw.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.005em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-4529fc9c-3b47-4c20-96a8-d653ae951198); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-Km2WJ .framer-styles-preset-1gzxcaw:not(.rich-text-wrapper), .framer-Km2WJ .framer-styles-preset-1gzxcaw.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.005em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-4529fc9c-3b47-4c20-96a8-d653ae951198); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (In = `framer-Km2WJ`));
  }))();
}
var Rn, zn, Bn;
function Vn() {
  return (Vn = e(() => {
    (w(),
      T.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (Rn = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 65 Medium`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/BBL89D2BcW0QC4t3SDtY9vrw4.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Neue Haas Grotesk Display Pro 75 Bold`,
              openType: !0,
              source: `custom`,
              style: `normal`,
              uiFamilyName: `Neue Haas Grotesk Display Pro`,
              url: `../../assets/fonts/3RvDu8V3EKqNaVnoCGh4rneeng.woff2`,
              weight: `700`,
            },
          ],
        },
      ]),
      (zn = [
        `.framer-TQ6eX .framer-styles-preset-1jd8jhn:not(.rich-text-wrapper), .framer-TQ6eX .framer-styles-preset-1jd8jhn.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 280px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-TQ6eX .framer-styles-preset-1jd8jhn:not(.rich-text-wrapper), .framer-TQ6eX .framer-styles-preset-1jd8jhn.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 160px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-TQ6eX .framer-styles-preset-1jd8jhn:not(.rich-text-wrapper), .framer-TQ6eX .framer-styles-preset-1jd8jhn.rich-text-wrapper p { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 84px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 0.9em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Bn = `framer-TQ6eX`));
  }))();
}
function Z(e, t) {
  for (; t;) {
    let n = Wn[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Hn(e) {
  let t = [];
  for (; e;) {
    let n = Wn[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function Un(e) {
  let t = Hn(e);
  if (t) throw t;
}
var Wn;
function Gn() {
  return (Gn = e(() => {
    (w(), (Wn = { QcuJV1_G9: new ae(() => import("./mzCOVcJQA-0.EJggupry.mjs")) }));
  }))();
}
var Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  Q,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  $;
function hr() {
  return (hr = e(() => {
    (p(),
      w(),
      v(),
      m(),
      Ie(),
      cn(),
      Ut(),
      pn(),
      gt(),
      _n(),
      xn(),
      Tn(),
      kn(),
      Nn(),
      Ln(),
      Vn(),
      Gn(),
      (Kn = V(un)),
      (qn = V(K)),
      (Jn = V(J)),
      (Yn = V(Y)),
      (Xn = V(H)),
      (Zn = {
        fjEG8SYWk: `(min-width: 1440px)`,
        k7b26RomZ: `(max-width: 809.98px)`,
        r_CV3Vnxi: `(min-width: 810px) and (max-width: 1199.98px)`,
        V8n6fe43i: `(min-width: 1200px) and (max-width: 1439.98px)`,
      }),
      (Qn = () => typeof document < `u`),
      ($n = `framer-KXr3H`),
      (er = {
        fjEG8SYWk: `framer-v-7n42yc`,
        k7b26RomZ: `framer-v-kd3v8u`,
        r_CV3Vnxi: `framer-v-x1i0ey`,
        V8n6fe43i: `framer-v-1ajqrxs`,
      }),
      (tr = { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (nr = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: tr,
      }),
      (rr = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (ir = (e, t, n) => {
        switch (e.state) {
          case `success`:
            return t.success ?? n;
          case `pending`:
            return t.pending ?? n;
          case `error`:
            return t.error ?? n;
          case `incomplete`:
            return t.incomplete ?? n;
          default:
            return n;
        }
      }),
      (Q = {
        opacity: 0.6,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: tr,
      }),
      (ar = {
        k7b26RomZ: [
          `.framer-KXr3H .framer-8jn4u4 { padding: 0px 6px 0px 6px; }`,
          `.framer-KXr3H .framer-10kfbh6 { padding: 8px; }`,
          `.framer-KXr3H .framer-15ep3xy { padding: 56px 20px 0px 20px; }`,
          `.framer-KXr3H .framer-zmfo48 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; }`,
          `.framer-KXr3H .framer-kgzhud, .framer-KXr3H .framer-xpxxbd, .framer-KXr3H .framer-6yo0ot { flex: none; width: 100%; }`,
          `.framer-KXr3H .framer-zpzwpk { align-content: flex-start; align-items: flex-start; flex-direction: column; width: 100%; }`,
          `.framer-KXr3H .framer-73ya3k-container { width: 100%; }`,
          `.framer-KXr3H .framer-1lo1ljh { gap: 36px 20px; grid-template-columns: repeat(2, minmax(100px, 1fr)); }`,
          `.framer-KXr3H .framer-zsxrec { padding: 0px; }`,
          `.framer-KXr3H .framer-wdfu68 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 8px; }`,
          `.framer-KXr3H .framer-144w101 { white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
          `.framer-KXr3H .framer-1d3yu00 { height: 72px; padding: 12px 0px 0px 0px; }`,
        ],
        r_CV3Vnxi: [
          `.framer-KXr3H .framer-8jn4u4 { padding: 0px 10px 0px 10px; }`,
          `.framer-KXr3H .framer-10kfbh6 { padding: 10px; }`,
          `.framer-KXr3H .framer-15ep3xy { padding: 72px 32px 0px 32px; }`,
          `.framer-KXr3H .framer-zmfo48 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; }`,
          `.framer-KXr3H .framer-kgzhud { flex: none; width: 100%; }`,
          `.framer-KXr3H .framer-zpzwpk { width: 100%; }`,
          `.framer-KXr3H .framer-1lo1ljh { grid-template-columns: repeat(2, minmax(100px, 1fr)); }`,
          `.framer-KXr3H .framer-1d3yu00 { height: 130px; }`,
        ],
        V8n6fe43i: [
          `.framer-KXr3H .framer-6k4z2 { padding: 0px 28px 0px 28px; }`,
          `.framer-KXr3H .framer-15ep3xy { padding: 88px 44px 0px 44px; }`,
          `.framer-KXr3H .framer-1d3yu00 { height: 180px; }`,
        ],
      }),
      (or = Object.keys(ar)),
      (sr = {
        k7b26RomZ: `.framer-kd3v8u-override`,
        r_CV3Vnxi: `.framer-x1i0ey-override`,
        V8n6fe43i: `.framer-1ajqrxs-override`,
      }),
      (cr = [
        `.framer-KXr3H.framer-1453jy0, .framer-KXr3H .framer-1453jy0 { display: block; }`,
        `.framer-KXr3H.framer-7n42yc { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-dsso1v-container { flex: none; height: 1px; left: 0px; order: -1000; pointer-events: none; position: var(--framer-canvas-fixed-position, fixed); top: 0px; width: 1px; z-index: 0; }`,
        `.framer-KXr3H .framer-6k4z2 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; order: -999; padding: 0px 32px 0px 32px; position: var(--framer-canvas-fixed-position, fixed); right: 0px; top: 20px; z-index: 10; }`,
        `.framer-KXr3H .framer-1ytzzys { -webkit-backdrop-filter: blur(17px); align-content: center; align-items: center; backdrop-filter: blur(17px); background-color: var(--token-2d1f6fb6-bab9-459d-b48f-fa931f04e319); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; box-shadow: 0px 10px 40px 0px rgba(33, 29, 22, 0.1); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 257px; height: 60px; justify-content: flex-start; max-width: 100%; padding: 0px 8px 0px 24px; position: relative; width: min-content; }`,
        `.framer-KXr3H .framer-ytemx4, .framer-KXr3H .framer-mt3ozv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 9px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-KXr3H .framer-1mqj5bw, .framer-KXr3H .framer-1hp5lzy { flex: none; height: 26px; position: relative; width: 26px; }`,
        `.framer-KXr3H .framer-rx2spp, .framer-KXr3H .framer-jy2s0u, .framer-KXr3H .framer-omrqua, .framer-KXr3H .framer-et1w09, .framer-KXr3H .framer-qlu6m6, .framer-KXr3H .framer-1nd2ovb, .framer-KXr3H .framer-1donpch, .framer-KXr3H .framer-jgsyvz, .framer-KXr3H .framer-lop06p, .framer-KXr3H .framer-halcln, .framer-KXr3H .framer-1dmxjnc, .framer-KXr3H .framer-1uqrutx, .framer-KXr3H .framer-16darhz, .framer-KXr3H .framer-oqvpt9, .framer-KXr3H .framer-1v7c1ha, .framer-KXr3H .framer-10zen48, .framer-KXr3H .framer-1ev35v0 { -webkit-user-select: none; flex: none; height: auto; position: relative; user-select: none; white-space: pre; width: auto; }`,
        `.framer-KXr3H .framer-gxkd72 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-KXr3H .framer-7zkmye, .framer-KXr3H .framer-1vnvu1h, .framer-KXr3H .framer-r05ff3, .framer-KXr3H .framer-9i605s { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; opacity: 0.78; padding: 8px 0px 8px 0px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-KXr3H .framer-173lcia { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: min-content; }`,
        `.framer-KXr3H .framer-1losbpk-container { flex: none; height: 44px; position: relative; width: 44px; }`,
        `.framer-KXr3H .framer-116d4oq-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-KXr3H .framer-8jn4u4 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; left: 0px; order: -998; padding: 0px 16px 0px 16px; position: var(--framer-canvas-fixed-position, fixed); right: 0px; top: 12px; z-index: 10; }`,
        `.framer-KXr3H .framer-567sbv-container { flex: 1 0 0px; height: auto; position: relative; width: 1px; }`,
        `.framer-KXr3H .framer-hojfpi { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-KXr3H .framer-10kfbh6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; order: 1004; padding: 12px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-15ep3xy { align-content: center; align-items: center; background-color: var(--token-830b6820-dc70-410b-970a-963a386dec1c); border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 96px 58px 0px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-KXr3H .framer-10j1ej0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 72px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-zmfo48 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-kgzhud { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 100%; padding: 0px; position: relative; width: 1px; }`,
        `.framer-KXr3H .framer-1njwj9b, .framer-KXr3H .framer-1jii3jl, .framer-KXr3H .framer-194rx6k, .framer-KXr3H .framer-wstzl3, .framer-KXr3H .framer-89iiiu { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-KXr3H .framer-dchxjj { flex: none; height: auto; max-width: 520px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-KXr3H .framer-zpzwpk { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 460px; }`,
        `.framer-KXr3H .framer-xpxxbd { --framer-input-background: rgba(255, 255, 255, 0.08); --framer-input-border-bottom-width: 1px; --framer-input-border-color: rgba(255, 255, 255, 0.18); --framer-input-border-left-width: 1px; --framer-input-border-radius-bottom-left: 999px; --framer-input-border-radius-bottom-right: 999px; --framer-input-border-radius-top-left: 999px; --framer-input-border-radius-top-right: 999px; --framer-input-border-right-width: 1px; --framer-input-border-style: solid; --framer-input-border-top-width: 1px; --framer-input-focused-border-color: #FFC94A; --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 1px; --framer-input-font-color: var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a); --framer-input-font-family: "Geist"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.4em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-icon-mask-image: none; --framer-input-padding: 14px 18px 14px 18px; --framer-input-placeholder-color: rgba(245, 239, 228, 0.5); flex: 1 0 0px; height: 56px; position: relative; width: 1px; }`,
        `.framer-KXr3H .framer-73ya3k-container { flex: none; height: auto; position: relative; width: 200px; }`,
        `.framer-KXr3H .framer-1uihole { background-color: var(--token-68cc28b7-ae99-4cf6-b1d7-d02b4344672d); flex: none; height: 1px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-1lo1ljh { display: grid; flex: none; gap: 40px; grid-auto-rows: min-content; grid-template-columns: repeat(4, minmax(160px, 1fr)); grid-template-rows: repeat(1, min-content); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-zsxrec { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px 32px 0px 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-8w472x, .framer-KXr3H .framer-11kcqq8, .framer-KXr3H .framer-1eo6lqd { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-1hzbgph, .framer-KXr3H .framer-kpml1k, .framer-KXr3H .framer-13wqvys, .framer-KXr3H .framer-1dpt7ho, .framer-KXr3H .framer-q06ir7, .framer-KXr3H .framer-8w04th, .framer-KXr3H .framer-3985pf, .framer-KXr3H .framer-bmguyl, .framer-KXr3H .framer-1ajj3aw, .framer-KXr3H .framer-9yd6r0, .framer-KXr3H .framer-3ophbl { align-content: center; align-items: center; cursor: pointer; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; opacity: 0.92; padding: 0px; position: relative; text-decoration: none; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-KXr3H .framer-wdfu68 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-6yo0ot { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-KXr3H .framer-144w101 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-KXr3H .framer-1d3yu00 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 210px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-KXr3H .framer-1iqwakw { -webkit-user-select: none; flex: none; height: auto; opacity: 0.1; position: relative; user-select: none; white-space: pre; width: auto; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
        ...yn,
        ...hn,
        ...Fn,
        ...Dn,
        ...jn,
        ...Cn,
        ...zn,
      ]),
      (lr = {
        fjEG8SYWk: `(min-width: 1440px)`,
        k7b26RomZ: `(max-width: 809.98px)`,
        r_CV3Vnxi: `(min-width: 810px) and (max-width: 1199.98px)`,
        V8n6fe43i: `(min-width: 1200px) and (max-width: 1439.98px)`,
      }),
      (ur = { Desktop: `fjEG8SYWk`, Laptop: `V8n6fe43i`, Phone: `k7b26RomZ`, Tablet: `r_CV3Vnxi` }),
      (dr = ({ value: e }) =>
        ie()
          ? null
          : /*#__PURE__*/ d(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (fr = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: ur[r.variant] ?? r.variant ?? `fjEG8SYWk`,
      })),
      (pr = /*#__PURE__*/ f(function (e, t) {
        let r = s(null),
          a = t ?? r;
        n();
        let { activeLocale: o, contentLocale: l, setLocale: f } = R(),
          { style: p, className: m, layoutId: h, variant: _, children: v, ...y } = fr(e),
          [x, S] = ce(_, Zn, !1),
          C = F($n, bn, gn, In, On, Mn, wn, Bn),
          w = () => !Qn() || ![`r_CV3Vnxi`, `k7b26RomZ`].includes(x);
        (Un(o), k());
        let T = () => !(Qn() && ![`r_CV3Vnxi`, `k7b26RomZ`].includes(x));
        return (
          M({}),
          /*#__PURE__*/ d(re.Provider, {
            value: {
              activeVariantId: x,
              humanReadableVariantMap: ur,
              isLayoutTemplate: !0,
              primaryVariantId: `fjEG8SYWk`,
              variantClassNames: er,
            },
            children: /*#__PURE__*/ u(ee, {
              id: h ?? `mzCOVcJQA`,
              children: [
                /*#__PURE__*/ d(dr, {
                  value: `:root body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ u(g.div, {
                  ...y,
                  className: F(C, `framer-7n42yc`, m),
                  "data-layout-template": !0,
                  ref: a,
                  style: { ...p },
                  children: [
                    /*#__PURE__*/ d(P, {
                      children: /*#__PURE__*/ d(j, {
                        className: `framer-dsso1v-container`,
                        "data-code-component-plugin-id": `api`,
                        "data-framer-name": `Smooth Scroll`,
                        isAuthoredByUser: !0,
                        layoutScroll: !0,
                        name: `Smooth Scroll`,
                        nodeId: `SkRdh0kah`,
                        scopeId: `mzCOVcJQA`,
                        children: /*#__PURE__*/ d(un, {
                          height: `100%`,
                          id: `SkRdh0kah`,
                          layoutId: `SkRdh0kah`,
                          lerp: 0.07,
                          name: `Smooth Scroll`,
                          style: { height: `100%`, width: `100%` },
                          wheelMultiplier: 0.8,
                          width: `100%`,
                        }),
                      }),
                    }),
                    w() &&
                      /*#__PURE__*/ d(g.nav, {
                        className: `framer-6k4z2 hidden-x1i0ey hidden-kd3v8u`,
                        "data-framer-name": `Nav Wrap`,
                        children: /*#__PURE__*/ u(`div`, {
                          className: `framer-1ytzzys`,
                          "data-framer-name": `Nav Pill`,
                          children: [
                            /*#__PURE__*/ d(N, {
                              href: { webPageId: `augiA20Il` },
                              motionChild: !0,
                              nodeId: `AXqRtJKBM`,
                              scopeId: `mzCOVcJQA`,
                              children: /*#__PURE__*/ u(g.a, {
                                className: `framer-ytemx4 framer-1453jy0`,
                                "data-framer-name": `Logo`,
                                children: [
                                  /*#__PURE__*/ d(se, {
                                    background: {
                                      alt: ``,
                                      fit: `fill`,
                                      intrinsicHeight: 230,
                                      intrinsicWidth: 230,
                                      loading: A(37),
                                      pixelHeight: 230,
                                      pixelWidth: 230,
                                      sizes: `26px`,
                                      src: `../../assets/images/H87WjnOps7GwsMReULjaX8W2wU.svg`,
                                    },
                                    className: `framer-1mqj5bw`,
                                    "data-framer-name": `Sun`,
                                  }),
                                  /*#__PURE__*/ d(z, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ d(i, {
                                      children: /*#__PURE__*/ d(`p`, {
                                        dir: `auto`,
                                        style: {
                                          "--font-selector": `R0Y7R2Vpc3QtdmFyaWFibGUtcmVndWxhclZGPUluZG5hSFFpSURZd01BPT0=`,
                                          "--framer-font-family": `"Geist Variable", "Geist Variable Placeholder", sans-serif`,
                                          "--framer-font-size": `26px`,
                                          "--framer-font-variation-axes": `"wght" 600`,
                                          "--framer-letter-spacing": `-0.035em`,
                                          "--framer-line-height": `1em`,
                                          "--framer-text-color": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                        },
                                        children: `Lovefeast`,
                                      }),
                                    }),
                                    className: `framer-rx2spp`,
                                    "data-framer-name": `Wordmark`,
                                    fonts: [`GF;Geist-variable-regular`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            }),
                            /*#__PURE__*/ u(`div`, {
                              className: `framer-gxkd72`,
                              "data-framer-name": `Links`,
                              children: [
                                /*#__PURE__*/ d(N, {
                                  href: { webPageId: `lFKa3CRCG` },
                                  motionChild: !0,
                                  nodeId: `ujC3WUDET`,
                                  scopeId: `mzCOVcJQA`,
                                  children: /*#__PURE__*/ d(g.a, {
                                    className: `framer-7zkmye framer-1453jy0`,
                                    "data-framer-name": `Nav Link`,
                                    whileHover: nr,
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v0`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1dz9d2t`,
                                            "data-styles-preset": `G4xlqNwJy`,
                                            dir: `auto`,
                                            children: `Our Story`,
                                          }),
                                        }),
                                      className: `framer-jy2s0u`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(N, {
                                  href: { webPageId: `GstMZ6Ge3` },
                                  motionChild: !0,
                                  nodeId: `Mcqsps3Sq`,
                                  scopeId: `mzCOVcJQA`,
                                  children: /*#__PURE__*/ d(g.a, {
                                    className: `framer-1vnvu1h framer-1453jy0`,
                                    "data-framer-name": `Nav Link`,
                                    whileHover: nr,
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v1`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1dz9d2t`,
                                            "data-styles-preset": `G4xlqNwJy`,
                                            dir: `auto`,
                                            children: `Activities`,
                                          }),
                                        }),
                                      className: `framer-omrqua`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(N, {
                                  href: { webPageId: `gPcqglkMU` },
                                  motionChild: !0,
                                  nodeId: `lQp8g97y5`,
                                  scopeId: `mzCOVcJQA`,
                                  children: /*#__PURE__*/ d(g.a, {
                                    className: `framer-r05ff3 framer-1453jy0`,
                                    "data-framer-name": `Nav Link`,
                                    whileHover: nr,
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v2`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1dz9d2t`,
                                            "data-styles-preset": `G4xlqNwJy`,
                                            dir: `auto`,
                                            children: `Events`,
                                          }),
                                        }),
                                      className: `framer-et1w09`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(N, {
                                  href: { webPageId: `Fn8eUN33E` },
                                  motionChild: !0,
                                  nodeId: `snFLNiy7m`,
                                  scopeId: `mzCOVcJQA`,
                                  children: /*#__PURE__*/ d(g.a, {
                                    className: `framer-9i605s framer-1453jy0`,
                                    "data-framer-name": `Nav Link`,
                                    whileHover: nr,
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v3`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1dz9d2t`,
                                            "data-styles-preset": `G4xlqNwJy`,
                                            dir: `auto`,
                                            children: `Resources`,
                                          }),
                                        }),
                                      className: `framer-qlu6m6`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ u(`div`, {
                              className: `framer-173lcia`,
                              "data-framer-name": `Right`,
                              children: [
                                /*#__PURE__*/ d(P, {
                                  children: /*#__PURE__*/ d(j, {
                                    className: `framer-1losbpk-container`,
                                    "data-code-component-plugin-id": `api`,
                                    "data-framer-name": `Theme Toggle`,
                                    isAuthoredByUser: !0,
                                    name: `Theme Toggle`,
                                    nodeId: `ktiMljKSd`,
                                    scopeId: `mzCOVcJQA`,
                                    children: /*#__PURE__*/ d(K, {
                                      background: `var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9)`,
                                      border: `rgba(0, 0, 0, 0)`,
                                      height: `100%`,
                                      iconColor: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                      id: `ktiMljKSd`,
                                      layoutId: `ktiMljKSd`,
                                      name: `Theme Toggle`,
                                      size: 44,
                                      style: { height: `100%`, width: `100%` },
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(b, {
                                  links: [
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
                                    /*#__PURE__*/ d(P, {
                                      height: 48,
                                      y: 26,
                                      children: /*#__PURE__*/ d(j, {
                                        className: `framer-116d4oq-container`,
                                        nodeId: `sOy3Fmfl0`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(B, {
                                          breakpoint: x,
                                          overrides: { V8n6fe43i: { pWW5qWjhH: e[1] } },
                                          children: /*#__PURE__*/ d(J, {
                                            height: `100%`,
                                            id: `sOy3Fmfl0`,
                                            layoutId: `sOy3Fmfl0`,
                                            nouDCL0DN: `var(--token-68cc28b7-ae99-4cf6-b1d7-d02b4344672d, rgb(63, 56, 44))`,
                                            pWW5qWjhH: e[0],
                                            TRAYF7b4g: `var(--token-1e065a51-77c8-445c-ac54-38eede7e5b50, rgb(255, 255, 255))`,
                                            variant: rr(`aZ1GsZlNx`),
                                            width: `100%`,
                                            Y7qDZ5WnG: Z(`v4`, l) ?? `Connect`,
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
                    T() &&
                      /*#__PURE__*/ d(g.div, {
                        className: `framer-8jn4u4 hidden-7n42yc hidden-1ajqrxs`,
                        "data-framer-name": `Nav Phone Wrap`,
                        children: /*#__PURE__*/ d(B, {
                          breakpoint: x,
                          overrides: {
                            k7b26RomZ: { width: `max(100vw - 12px, 1px)`, y: 12 },
                            r_CV3Vnxi: { width: `max(100vw - 20px, 1px)`, y: 12 },
                          },
                          children: /*#__PURE__*/ d(P, {
                            height: 440,
                            children: /*#__PURE__*/ d(j, {
                              className: `framer-567sbv-container`,
                              nodeId: `Jz_RNE6Uf`,
                              scopeId: `mzCOVcJQA`,
                              children: /*#__PURE__*/ d(Y, {
                                height: `100%`,
                                id: `Jz_RNE6Uf`,
                                layoutId: `Jz_RNE6Uf`,
                                style: { width: `100%` },
                                variant: rr(`BAx9k2df2`),
                                width: `100%`,
                              }),
                            }),
                          }),
                        }),
                      }),
                    v,
                    /*#__PURE__*/ d(`div`, { className: `framer-hojfpi` }),
                    /*#__PURE__*/ d(g.footer, {
                      className: `framer-10kfbh6`,
                      "data-framer-name": `Footer Wrap`,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-15ep3xy`,
                        "data-framer-name": `Footer Panel`,
                        children: [
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-10j1ej0`,
                            "data-framer-name": `Container`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-zmfo48`,
                                "data-framer-name": `Footer Top`,
                                children: [
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-kgzhud`,
                                    "data-framer-name": `Pitch`,
                                    children: [
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v5`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`h2`, {
                                              className: `framer-styles-preset-1rq5r93`,
                                              "data-styles-preset": `DG4T_Rgv1`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                              },
                                              children: `Where to next?`,
                                            }),
                                          }),
                                        className: `framer-1njwj9b`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v6`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1gzxcaw`,
                                              "data-styles-preset": `uva9fmcUX`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `One short email a month with new departures, quiet-season ideas and the odd last-minute place. No spam, unsubscribe any time.`,
                                            }),
                                          }),
                                        className: `framer-dchxjj`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(oe, {
                                    action: `https://api.framer.com/forms/v1/forms/20efa56a-b7bf-4f81-ad43-ceffbdbf5ddb/submit`,
                                    className: `framer-zpzwpk`,
                                    "data-framer-name": `Newsletter Form`,
                                    nodeId: `chDyGWFF9`,
                                    children: (e) =>
                                      /*#__PURE__*/ u(c, {
                                        children: [
                                          /*#__PURE__*/ d(de, {
                                            className: `framer-xpxxbd`,
                                            inputName: `Email`,
                                            placeholder: `you@email.com`,
                                            required: !0,
                                            type: `email`,
                                          }),
                                          /*#__PURE__*/ d(B, {
                                            breakpoint: x,
                                            overrides: {
                                              k7b26RomZ: {
                                                width: `min(100vw - 56px, 1300px)`,
                                                y: 1389.1,
                                              },
                                              r_CV3Vnxi: { y: 1342.1 },
                                              V8n6fe43i: { y: 1280.1 },
                                            },
                                            children: /*#__PURE__*/ d(P, {
                                              height: 54,
                                              width: `200px`,
                                              y: 1288.1,
                                              children: /*#__PURE__*/ d(j, {
                                                className: `framer-73ya3k-container`,
                                                nodeId: `vKhIV9fEJ`,
                                                scopeId: `mzCOVcJQA`,
                                                children: /*#__PURE__*/ d(H, {
                                                  height: `100%`,
                                                  id: `vKhIV9fEJ`,
                                                  j3I90bGXD: Z(`v7`, l) ?? `Subscribe`,
                                                  layoutId: `vKhIV9fEJ`,
                                                  style: { width: `100%` },
                                                  type: `submit`,
                                                  variant: ir(
                                                    e,
                                                    {
                                                      error: `PWZ3X1A6P`,
                                                      pending: `TaQgMA53X`,
                                                      success: `NeW4hKz2J`,
                                                    },
                                                    rr(`BlkK5NoTk`)
                                                  ),
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1uihole`,
                                "data-framer-name": `Rule`,
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1lo1ljh`,
                                "data-framer-name": `Columns`,
                                children: [
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-zsxrec`,
                                    "data-framer-name": `Brand`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `augiA20Il` },
                                        motionChild: !0,
                                        nodeId: `mSGkcmSeN`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ u(g.a, {
                                          className: `framer-mt3ozv framer-1453jy0`,
                                          "data-framer-name": `Logo`,
                                          children: [
                                            /*#__PURE__*/ d(B, {
                                              breakpoint: x,
                                              overrides: {
                                                k7b26RomZ: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    loading: A(1588.1),
                                                    pixelHeight: 64,
                                                    pixelWidth: 64,
                                                    sizes: `26px`,
                                                    src: `../../assets/images/JWpfmbAsFYSEx5XD7E0w7zYxhg.svg`,
                                                  },
                                                },
                                                r_CV3Vnxi: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    loading: A(1542.1),
                                                    pixelHeight: 64,
                                                    pixelWidth: 64,
                                                    sizes: `26px`,
                                                    src: `../../assets/images/JWpfmbAsFYSEx5XD7E0w7zYxhg.svg`,
                                                  },
                                                },
                                                V8n6fe43i: {
                                                  background: {
                                                    alt: ``,
                                                    fit: `fill`,
                                                    loading: A(1480.1),
                                                    pixelHeight: 64,
                                                    pixelWidth: 64,
                                                    sizes: `26px`,
                                                    src: `../../assets/images/JWpfmbAsFYSEx5XD7E0w7zYxhg.svg`,
                                                  },
                                                },
                                              },
                                              children: /*#__PURE__*/ d(se, {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  loading: A(1488.1),
                                                  pixelHeight: 64,
                                                  pixelWidth: 64,
                                                  sizes: `26px`,
                                                  src: `../../assets/images/JWpfmbAsFYSEx5XD7E0w7zYxhg.svg`,
                                                },
                                                className: `framer-1hp5lzy`,
                                                "data-framer-name": `Sun`,
                                              }),
                                            }),
                                            /*#__PURE__*/ d(z, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  dir: `auto`,
                                                  style: {
                                                    "--font-selector": `R0Y7R2Vpc3QtdmFyaWFibGUtcmVndWxhclZGPUluZG5hSFFpSURZd01BPT0=`,
                                                    "--framer-font-family": `"Geist Variable"`,
                                                    "--framer-font-size": `26px`,
                                                    "--framer-font-style": `normal`,
                                                    "--framer-font-variation-axes": `"wght" 600`,
                                                    "--framer-font-weight": `400`,
                                                    "--framer-letter-spacing": `-0.035em`,
                                                    "--framer-line-height": `1em`,
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: /*#__PURE__*/ d(`span`, {
                                                    style: {
                                                      "--font-selector": `R0Y7R2Vpc3QtdmFyaWFibGUtcmVndWxhclZGPUluZG5hSFFpSURZd01BPT0=`,
                                                      "--framer-font-family": `"Geist Variable"`,
                                                      "--framer-font-style": `normal`,
                                                      "--framer-font-variation-axes": `"wght" 600`,
                                                      "--framer-font-weight": `400`,
                                                    },
                                                    children: `Wayfare`,
                                                  }),
                                                }),
                                              }),
                                              className: `framer-1nd2ovb`,
                                              "data-framer-name": `Wordmark`,
                                              fonts: [`GF;Geist-variable-regular`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                      }),
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v8`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1s2anw4`,
                                              "data-styles-preset": `PsEinDoVZ`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `Small-group tours and tailor-made trips, planned by people who have been there.`,
                                            }),
                                          }),
                                        className: `framer-1jii3jl`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-8w472x`,
                                    "data-framer-name": `Explore`,
                                    children: [
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v9`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-ndfdb8`,
                                              "data-styles-preset": `Rb1UFO_Gc`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `Explore`,
                                            }),
                                          }),
                                        className: `framer-194rx6k`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `GstMZ6Ge3` },
                                        motionChild: !0,
                                        nodeId: `pHFmpzVdL`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-1hzbgph framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v10`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `All trips`,
                                                }),
                                              }),
                                            className: `framer-1donpch`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `lFKa3CRCG` },
                                        motionChild: !0,
                                        nodeId: `USmfICkxS`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-kpml1k framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v11`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `Destinations`,
                                                }),
                                              }),
                                            className: `framer-jgsyvz`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `Fn8eUN33E` },
                                        motionChild: !0,
                                        nodeId: `zApfXtmxs`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-13wqvys framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v12`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `Journal`,
                                                }),
                                              }),
                                            className: `framer-lop06p`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-11kcqq8`,
                                    "data-framer-name": `Company`,
                                    children: [
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v13`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-ndfdb8`,
                                              "data-styles-preset": `Rb1UFO_Gc`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `Company`,
                                            }),
                                          }),
                                        className: `framer-wstzl3`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `gPcqglkMU` },
                                        motionChild: !0,
                                        nodeId: `GsMjkmoQt`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-1dpt7ho framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v14`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `About us`,
                                                }),
                                              }),
                                            className: `framer-halcln`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `BrW5J8JjT` },
                                        motionChild: !0,
                                        nodeId: `pO7xh20_N`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-q06ir7 framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v15`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `Plan a trip`,
                                                }),
                                              }),
                                            className: `framer-1dmxjnc`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `ySjt3R5Bh` },
                                        motionChild: !0,
                                        nodeId: `hWaKmnYwJ`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-8w04th framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v16`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `Privacy`,
                                                }),
                                              }),
                                            className: `framer-1uqrutx`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: { webPageId: `woUCUWQdi` },
                                        motionChild: !0,
                                        nodeId: `HpZgcsRnb`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-3985pf framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children:
                                              Z(`v17`, l) ??
                                              /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-3xkemu`,
                                                  "data-styles-preset": `jWcr3eU1S`,
                                                  dir: `auto`,
                                                  style: {
                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                  },
                                                  children: `Terms`,
                                                }),
                                              }),
                                            className: `framer-16darhz`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1eo6lqd`,
                                    "data-framer-name": `Talk to us`,
                                    children: [
                                      /*#__PURE__*/ d(z, {
                                        __fromCanvasComponent: !0,
                                        children:
                                          Z(`v18`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-ndfdb8`,
                                              "data-styles-preset": `Rb1UFO_Gc`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `Talk to us`,
                                            }),
                                          }),
                                        className: `framer-89iiiu`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: `mailto:hello@wayfare.travel`,
                                        motionChild: !0,
                                        nodeId: `CFCvo24RR`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-bmguyl framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-3xkemu`,
                                                "data-styles-preset": `jWcr3eU1S`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                },
                                                children: `hello@wayfare.travel`,
                                              }),
                                            }),
                                            className: `framer-oqvpt9`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: `tel:+14155550134`,
                                        motionChild: !0,
                                        nodeId: `V85aR9GcM`,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-1ajj3aw framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-3xkemu`,
                                                "data-styles-preset": `jWcr3eU1S`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                },
                                                children: `+1 (415) 555 0134`,
                                              }),
                                            }),
                                            className: `framer-1v7c1ha`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: `https://instagram.com`,
                                        motionChild: !0,
                                        nodeId: `wHsa0dFrp`,
                                        openInNewTab: !0,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-9yd6r0 framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-3xkemu`,
                                                "data-styles-preset": `jWcr3eU1S`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                },
                                                children: `Instagram`,
                                              }),
                                            }),
                                            className: `framer-10zen48`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        href: `https://youtube.com`,
                                        motionChild: !0,
                                        nodeId: `cvX8ot9UF`,
                                        openInNewTab: !0,
                                        scopeId: `mzCOVcJQA`,
                                        children: /*#__PURE__*/ d(g.a, {
                                          className: `framer-3ophbl framer-1453jy0`,
                                          "data-framer-name": `Footer Link`,
                                          whileHover: Q,
                                          children: /*#__PURE__*/ d(z, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-3xkemu`,
                                                "data-styles-preset": `jWcr3eU1S`,
                                                dir: `auto`,
                                                style: {
                                                  "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                },
                                                children: `YouTube`,
                                              }),
                                            }),
                                            className: `framer-1ev35v0`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-wdfu68`,
                                "data-framer-name": `Bottom Bar`,
                                children: [
                                  /*#__PURE__*/ d(B, {
                                    breakpoint: x,
                                    overrides: {
                                      k7b26RomZ: {
                                        children:
                                          Z(`v20`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1s2anw4`,
                                              "data-styles-preset": `PsEinDoVZ`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `start`,
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `© 2026 Wayfare Travel Co. All rights reserved.`,
                                            }),
                                          }),
                                      },
                                    },
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v19`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1s2anw4`,
                                            "data-styles-preset": `PsEinDoVZ`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                            },
                                            children: `© 2026 Wayfare Travel Co. All rights reserved.`,
                                          }),
                                        }),
                                      className: `framer-6yo0ot`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(B, {
                                    breakpoint: x,
                                    overrides: {
                                      k7b26RomZ: {
                                        children:
                                          Z(`v22`, l) ??
                                          /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1s2anw4`,
                                              "data-styles-preset": `PsEinDoVZ`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-alignment": `start`,
                                                "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                              },
                                              children: `Mon to Fri, 9am to 6pm PT`,
                                            }),
                                          }),
                                      },
                                    },
                                    children: /*#__PURE__*/ d(z, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        Z(`v21`, l) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1s2anw4`,
                                            "data-styles-preset": `PsEinDoVZ`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-8a394818-3dcd-407a-b4e6-a0caa4cfa040)`,
                                            },
                                            children: `Mon to Fri, 9am to 6pm PT`,
                                          }),
                                        }),
                                      className: `framer-144w101`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1d3yu00`,
                            "data-framer-name": `Wordmark Clip`,
                            children: /*#__PURE__*/ d(z, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ d(i, {
                                children: /*#__PURE__*/ d(`p`, {
                                  className: `framer-styles-preset-1jd8jhn`,
                                  "data-styles-preset": `z_oQkNJ8I`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                  },
                                  children: `lovefeast`,
                                }),
                              }),
                              className: `framer-1iqwakw`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ d(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (mr = (e) =>
        e !== D.canvas && e !== D.export
          ? [...cr, ...or.map((e) => `@media ${lr[e]} { ${ar[e].join(` `)} }`)]
          : [
              ...cr,
              ...or.flatMap((e) => {
                let t = sr[e];
                return ar[e].map((e) => `${t} {${e}}`);
              }),
            ]),
      ($ = C(pr, mr, `framer-KXr3H`)),
      ($.displayName = `Site Layout`),
      ($.defaultProps = { height: 1400, width: 1440 }),
      O(
        $,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Geist Variable`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Geist`,
                url: `https://fonts.gstatic.com/s/geist/v5/gyByhwUxId8gMHweElSvO5Tc.woff2`,
                variationAxes: [
                  { defaultValue: 400, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
                ],
                weight: `400`,
              },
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
            ],
          },
          ...Kn,
          ...qn,
          ...Jn,
          ...Yn,
          ...Xn,
          ...y(vn),
          ...y(mn),
          ...y(Pn),
          ...y(En),
          ...y(An),
          ...y(Sn),
          ...y(Rn),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => le([() => E(J, {}, t), () => E(Y, {}, t), () => E(H, {}, t)], t),
      }));
  }))();
}
export {
  vt as A,
  J as C,
  xt as D,
  St as E,
  bt as M,
  H as N,
  wt as O,
  Ie as P,
  _n as S,
  Ct as T,
  Sn as _,
  Pn as a,
  hn as b,
  jn as c,
  On as d,
  Dn as f,
  Cn as g,
  wn as h,
  Fn as i,
  _t as j,
  yt as k,
  An as l,
  kn as m,
  hr as n,
  Ln as o,
  En as p,
  In as r,
  Mn as s,
  $ as t,
  Nn as u,
  Tn as v,
  Ut as w,
  mn as x,
  gn as y,
};
//# sourceMappingURL=toplevel-deps.CskXM9Ge.mjs.map
