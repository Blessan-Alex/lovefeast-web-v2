import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.Dxe_2v0O.mjs";
import { T as d, i as f, o as p, t as m } from "./motion.7CMlxStm.mjs";
import {
  B as h,
  Ct as g,
  Et as _,
  K as v,
  O as y,
  Tt as b,
  ct as x,
  j as S,
  k as C,
  o as w,
  s as ee,
  ut as te,
  vt as ne,
  w as T,
  z as E,
} from "./framer.BN-HHr3n.mjs";
import {
  A as re,
  M as D,
  _ as O,
  g as ie,
  h as ae,
  j as k,
  k as A,
  v as j,
} from "./toplevel-deps.CskXM9Ge.mjs";
var M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (l(),
      v(),
      u(),
      (M = `var(--framer-icon-mask)`),
      (N = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (P = d.create(N)),
      (F = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(P, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (I = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 14 0" fill="transparent" height="1px" id="For6a1EEX" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(5 12)" width="14px"/><path d="M 0 0 L 0 14" fill="transparent" height="14px" id="TzsgOXd8_" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(12 5)" width="1px"/></svg>`),
      (L = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (R = _(
        /* @__PURE__ */ c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: c,
              ...l
            } = L(e),
            u = g(`3356954461`, I);
          return /*#__PURE__*/ s(F, {
            ...l,
            className: S(`framer-K11hZ`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": c, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: u }),
          });
        }),
        [
          `.framer-K11hZ { -webkit-mask: ${M}; aspect-ratio: 1; display: block; mask: ${M}; width: 24px; }`,
        ],
        `framer-K11hZ`
      )),
      (R.displayName = `Plus`),
      C(R, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: w.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: w.Number,
        },
      }));
  }))();
}
function oe(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      v(),
      m(),
      u(),
      z(),
      D(),
      j(),
      (B = E(R)),
      (V = [`tzMCaPbj2`, `hIY2nb7G0`]),
      (H = `framer-Mwd92`),
      (U = { hIY2nb7G0: `framer-v-llqgq`, tzMCaPbj2: `framer-v-1sf0qji` }),
      (W = { delay: 0, duration: 0.4, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (G = ({ value: e, children: n }) => {
        let r = t(p),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ s(p.Provider, { value: o, children: n });
      }),
      (K = { Closed: `hIY2nb7G0`, Open: `tzMCaPbj2` }),
      (q = d.create(r)),
      (J = ({ answer: e, height: t, id: n, question: r, width: i, ...a }) => ({
        ...a,
        e3xKfuwwM:
          e ??
          a.e3xKfuwwM ??
          `Most departures travel with 8 to 12 guests and never more than the number shown on the trip page.`,
        SKpnpJjce: r ?? a.SKpnpJjce ?? `How big are your groups?`,
        variant: K[a.variant] ?? a.variant ?? `tzMCaPbj2`,
      })),
      (Y = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (X = /*#__PURE__*/ c(function (e, t) {
        let a = i(null),
          c = t ?? a,
          l = n(),
          { activeLocale: u, setLocale: p } = ne();
        te();
        let {
            style: m,
            className: h,
            layoutId: g,
            variant: _,
            SKpnpJjce: v,
            e3xKfuwwM: y,
            ...C
          } = J(e),
          {
            baseVariant: w,
            classNames: E,
            clearLoadingGesture: re,
            gestureHandlers: D,
            gestureVariant: O,
            isLoading: ie,
            setGestureState: k,
            setVariant: j,
            variants: M,
          } = b({
            cycleOrder: V,
            defaultVariant: `tzMCaPbj2`,
            ref: c,
            variant: _,
            variantClassNames: U,
          }),
          N = Y(e, M),
          P = [A, ae],
          { activeVariantCallback: F, delay: I } = x(w),
          L = F(async (...e) => {
            (k({ isPressed: !1 }), j(ee));
          }),
          z = S(H, ...P),
          B = () => w !== `hIY2nb7G0`;
        return /*#__PURE__*/ s(f, {
          id: g ?? l,
          children: /*#__PURE__*/ s(q, {
            animate: M,
            initial: !1,
            children: /*#__PURE__*/ s(G, {
              value: W,
              children: /*#__PURE__*/ o(d.div, {
                ...C,
                ...D,
                className: S(z, `framer-1sf0qji`, h, E),
                "data-border": !0,
                "data-framer-name": `Open`,
                "data-highlight": !0,
                layoutDependency: N,
                layoutId: `tzMCaPbj2`,
                onTap: L,
                ref: c,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                  "--border-left-width": `0px`,
                  "--border-right-width": `0px`,
                  "--border-style": `solid`,
                  "--border-top-width": `0px`,
                  backgroundColor: `rgba(255, 255, 255, 0)`,
                  ...m,
                },
                ...oe({ hIY2nb7G0: { "data-framer-name": `Closed` } }, w, O),
                children: [
                  /*#__PURE__*/ o(d.div, {
                    className: `framer-1rp3ec5`,
                    "data-framer-name": `Row`,
                    layoutDependency: N,
                    layoutId: `RLaHU_dz3`,
                    children: [
                      /*#__PURE__*/ s(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ s(r, {
                          children: /*#__PURE__*/ s(d.h4, {
                            className: `framer-styles-preset-duudkk`,
                            "data-styles-preset": `e7qqTZ3zx`,
                            dir: `auto`,
                            children: `How big are your groups?`,
                          }),
                        }),
                        className: `framer-103dy2j`,
                        "data-framer-name": `Question`,
                        fonts: [`Inter`],
                        layoutDependency: N,
                        layoutId: `jY8rWT3bq`,
                        text: v,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ s(d.div, {
                        className: `framer-1d5r8hl`,
                        "data-framer-name": `Toggle`,
                        layoutDependency: N,
                        layoutId: `N6TdId7eZ`,
                        style: {
                          backgroundColor: `var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9)`,
                          borderBottomLeftRadius: 20,
                          borderBottomRightRadius: 20,
                          borderTopLeftRadius: 20,
                          borderTopRightRadius: 20,
                        },
                        children: /*#__PURE__*/ s(R, {
                          animated: !0,
                          className: `framer-8rpnt9`,
                          layoutDependency: N,
                          layoutId: `YJjYZU0hd`,
                          style: {
                            "--1m973uw": `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                            "--js9iwy": 1.75,
                            rotate: 45,
                          },
                          variants: { hIY2nb7G0: { rotate: 0 } },
                        }),
                      }),
                    ],
                  }),
                  B() &&
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-evjcxo`,
                      "data-framer-name": `Answer Wrap`,
                      layoutDependency: N,
                      layoutId: `Oj5zPOUH3`,
                      children: /*#__PURE__*/ s(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ s(r, {
                          children: /*#__PURE__*/ s(d.p, {
                            className: `framer-styles-preset-3xkemu`,
                            "data-styles-preset": `jWcr3eU1S`,
                            dir: `auto`,
                            children: `Most departures travel with 8 to 12 guests and never more than the number shown on the trip page.`,
                          }),
                        }),
                        className: `framer-s8p0qg`,
                        "data-framer-name": `Answer`,
                        fonts: [`Inter`],
                        layoutDependency: N,
                        layoutId: `E7Tvwg7Lo`,
                        text: y,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    }),
                ],
              }),
            }),
          }),
        });
      })),
      (Z = [
        `.framer-Mwd92.framer-1lgg5dz, .framer-Mwd92 .framer-1lgg5dz { display: block; }`,
        `.framer-Mwd92.framer-1sf0qji { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 26px 0px 26px 0px; position: relative; width: 820px; }`,
        `.framer-Mwd92 .framer-1rp3ec5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Mwd92 .framer-103dy2j { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-Mwd92 .framer-1d5r8hl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 40px; justify-content: center; padding: 0px; position: relative; width: 40px; }`,
        `.framer-Mwd92 .framer-8rpnt9 { flex: none; height: auto; position: relative; width: 18px; }`,
        `.framer-Mwd92 .framer-evjcxo { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 64px 0px 0px; position: relative; width: 100%; }`,
        `.framer-Mwd92 .framer-s8p0qg { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        ...re,
        ...ie,
        `.framer-Mwd92[data-border="true"]::after, .framer-Mwd92 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Q = _(X, Z, `framer-Mwd92`)),
      (Q.displayName = `FAQ Item`),
      (Q.defaultProps = { height: 133, width: 820 }),
      C(Q, {
        variant: {
          options: [`tzMCaPbj2`, `hIY2nb7G0`],
          optionTitles: [`Open`, `Closed`],
          title: `Variant`,
          type: w.Enum,
        },
        SKpnpJjce: { defaultValue: `How big are your groups?`, title: `Question`, type: w.String },
        onSKpnpJjceChange: { changes: `SKpnpJjce`, type: w.ChangeHandler },
        e3xKfuwwM: {
          defaultValue: `Most departures travel with 8 to 12 guests and never more than the number shown on the trip page.`,
          displayTextArea: !0,
          title: `Answer`,
          type: w.String,
        },
        one3xKfuwwMChange: { changes: `e3xKfuwwM`, type: w.ChangeHandler },
      }),
      y(
        Q,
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
          ...B,
          ...h(k),
          ...h(O),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
export { $ as n, Q as t };
//# sourceMappingURL=L7kYBa4ab.BPFTor_e.mjs.map
