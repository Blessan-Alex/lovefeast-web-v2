import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  I as r,
  L as i,
  O as a,
  P as o,
  S as s,
  _ as c,
  b as l,
  c as u,
  j as d,
  l as f,
  o as p,
  p as m,
  s as h,
  w as g,
  y as _,
} from "./react.Dxe_2v0O.mjs";
import { B as ee, C as te, T as v, i as y, o as b, t as x } from "./motion.7CMlxStm.mjs";
import {
  $ as S,
  B as C,
  C as w,
  Et as T,
  H as ne,
  K as E,
  M as re,
  N as D,
  Nt as O,
  O as k,
  Ot as ie,
  St as A,
  V as j,
  _ as M,
  _t as ae,
  a as N,
  b as oe,
  bt as P,
  dt as se,
  f as F,
  ft as I,
  g as ce,
  gt as L,
  h as R,
  ht as z,
  i as B,
  j as V,
  k as H,
  m as le,
  mt as ue,
  n as de,
  nt as fe,
  o as U,
  rt as pe,
  ut as me,
  vt as he,
  w as W,
  x as G,
  xt as ge,
  z as _e,
} from "./framer.BN-HHr3n.mjs";
import {
  A as K,
  C as q,
  D as ve,
  E as ye,
  M as be,
  O as xe,
  S as Se,
  T as Ce,
  a as we,
  b as Te,
  c as Ee,
  d as De,
  f as Oe,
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
  x as Be,
  y as Ve,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { a as He, r as Ue } from "./hJxcFKCHH.BdfnwMBi.mjs";
import { i as We, n as Ge, r as Ke, t as qe } from "./nCpnKp6At.tuSqbe4P.mjs";
import { i as Je, n as Ye, r as Xe, t as Ze } from "./Y7k8qwQQa.BaQKpeTg.mjs";
import { a as Qe, r as $e } from "./F7BTwDYzI.BNrh1hkj.mjs";
import { i as et, n as tt, r as nt, t as rt } from "./fjUDI6Y7c.D_tw3pEO.mjs";
import { i as it, n as at, r as ot, t as st } from "./qVaIL3jzV.Dk_TeAa4.mjs";
import { i as ct, n as lt, r as ut, t as dt } from "./FFizcAP5_.DCWBGnuY.mjs";
import {
  a as ft,
  c as pt,
  i as mt,
  n as ht,
  o as gt,
  r as _t,
  s as vt,
  t as yt,
} from "./WkJp8fO3i.ziq9v8sY.mjs";
import {
  a as bt,
  c as xt,
  i as St,
  n as Ct,
  o as wt,
  r as Tt,
  s as Et,
  t as Dt,
} from "./ZNIlaaf7n.4pEGqigg.mjs";
import { a as Ot, i as kt } from "./qxU2rE4Cw.D58WQrnl.mjs";
var At, jt;
function Mt() {
  return (Mt = e(() => {
    (E(),
      (At = {
        position: `relative`,
        width: `100%`,
        height: `100%`,
        display: `flex`,
        justifyContent: `center`,
        alignItems: `center`,
      }),
      { ...At },
      (jt = {
        onClick: { type: U.EventHandler },
        onMouseEnter: { type: U.EventHandler },
        onMouseLeave: { type: U.EventHandler },
      }),
      U.Number,
      U.Boolean,
      U.String,
      U.Enum);
  }))();
}
function Nt(e, t) {
  return Ft(!0, e, t);
}
function Pt(e, t) {
  return Ft(!1, e, t);
}
function Ft(e, t, n = !0) {
  let r = z();
  _(() => {
    n && r === e && t();
  }, [r]);
}
function It() {
  return (It = e(() => {
    (E(), g());
  }))();
}
function Lt() {
  return (Lt = e(() => {
    g();
  }))();
}
function Rt() {
  return (Rt = e(() => {
    E();
  }))();
}
function J() {
  return (J = e(() => {
    E();
  }))();
}
function zt() {
  return (zt = e(() => {
    g();
  }))();
}
function Bt() {
  return (Bt = e(() => {
    E();
  }))();
}
var Vt, Ht;
function Ut() {
  return (Ut = e(() => {
    (r(),
      g(),
      (Vt = () => {
        if (i !== void 0) {
          let e = i.userAgent.toLowerCase();
          return (
            (e.indexOf(`safari`) > -1 ||
              e.indexOf(`framermobile`) > -1 ||
              e.indexOf(`framerx`) > -1) &&
            e.indexOf(`chrome`) < 0
          );
        }
        return !1;
      }),
      (Ht = () => d(() => Vt(), [])));
  }))();
}
function Wt() {
  return (Wt = e(() => {
    (g(), J());
  }))();
}
function Gt() {
  return (Gt = e(() => {
    (g(), E(), J(), Lt());
  }))();
}
function Kt() {
  return (Kt = e(() => {
    (E(), g(), Mt());
  }))();
}
function qt() {
  return d(() => O.current(), []);
}
function Jt() {
  return d(() => O.current() === O.canvas, []);
}
function Yt() {
  return (Yt = e(() => {
    (g(), E());
  }))();
}
function Xt() {
  return (Xt = e(() => {
    g();
  }))();
}
function Zt(e) {
  let {
    borderRadius: t,
    isMixedBorderRadius: n,
    topLeftRadius: r,
    topRightRadius: i,
    bottomRightRadius: a,
    bottomLeftRadius: o,
  } = e;
  return d(() => (n ? `${r}px ${i}px ${a}px ${o}px` : `${t}px`), [t, n, r, i, a, o]);
}
var Qt;
function $t() {
  return ($t = e(() => {
    (g(),
      E(),
      (Qt = {
        borderRadius: {
          title: `Radius`,
          type: U.FusedNumber,
          toggleKey: `isMixedBorderRadius`,
          toggleTitles: [`Radius`, `Radius per corner`],
          valueKeys: [`topLeftRadius`, `topRightRadius`, `bottomRightRadius`, `bottomLeftRadius`],
          valueLabels: [`TL`, `TR`, `BR`, `BL`],
          min: 0,
        },
      }),
      U.FusedNumber);
  }))();
}
function en() {
  return (en = e(() => {
    (Mt(), It(), Lt(), Rt(), J(), zt(), Bt(), Ut(), Wt(), Gt(), Kt(), Yt(), Xt(), $t());
  }))();
}
function tn(e) {
  let {
    width: t,
    height: n,
    topLeft: r,
    topRight: i,
    bottomRight: a,
    bottomLeft: o,
    id: s,
    children: c,
    ...l
  } = e;
  return l;
}
function Y(e) {
  let t = tn(e);
  return /*#__PURE__*/ p(un, { ...t });
}
function nn(e) {
  let t = z(),
    n = l(!1),
    r = l(!1),
    i = a((t) => {
      if (!e.current) return;
      let n = (t === 1 ? 0.999 : t) * e.current.duration,
        r = Math.abs(e.current.currentTime - n) < 0.1;
      e.current.duration > 0 && !r && (e.current.currentTime = n);
    }, []);
  return {
    play: a(() => {
      let i = e.current;
      i &&
        ((i.preload = `auto`),
        !(
          i.currentTime > 0 &&
          i.onplaying &&
          !i.paused &&
          !i.ended &&
          i.readyState >= i.HAVE_CURRENT_DATA
        ) &&
          i &&
          !n.current &&
          t &&
          ((n.current = !0),
          (r.current = !0),
          i
            .play()
            .catch((e) => {})
            .finally(() => (n.current = !1))));
    }, []),
    pause: a(() => {
      e.current && !n.current && (e.current.pause(), (r.current = !1));
    }, []),
    setProgress: i,
    isPlaying: r,
  };
}
function rn({ playingProp: e, muted: t, loop: n, playsinline: r, controls: i }) {
  let [a] = c(e),
    [o, s] = c(!1);
  e !== a && !o && s(!0);
  let l = a && t && n && r && !i && !o,
    u;
  return ((u = l ? `on-viewport` : a ? `on-mount` : `no-autoplay`), u);
}
function an(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function on(e) {
  return (e.match(/[A-Z]{2,}|[A-Z][a-z]+|[a-z]+|[A-Z]|\d+/gu) || []).map(an).join(` `);
}
var sn, cn, ln, un, dn;
function fn() {
  return (fn = e(() => {
    (h(),
      E(),
      x(),
      en(),
      g(),
      (function (e) {
        ((e.Fill = `fill`),
          (e.Contain = `contain`),
          (e.Cover = `cover`),
          (e.None = `none`),
          (e.ScaleDown = `scale-down`));
      })((sn ||= {})),
      (function (e) {
        ((e.Video = `Upload`), (e.Url = `URL`));
      })((cn ||= {})),
      (ln = `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`),
      (un = /*#__PURE__*/ s(function (e) {
        let {
            srcType: t = `URL`,
            srcUrl: n,
            srcFile: r = ``,
            posterEnabled: i = !1,
            controls: a = !1,
            playing: o = !0,
            loop: s = !0,
            muted: c = !0,
            playsinline: u = !0,
            restartOnEnter: f = !1,
            objectFit: m = `cover`,
            backgroundColor: h = `rgba(0,0,0,0)`,
            radius: g = 0,
            volume: v = 25,
            startTime: y = 0,
            poster: b,
            playing: x,
            progress: S,
            onSeeked: C,
            onPause: w,
            onPlay: T,
            onEnd: ne,
            onClick: E,
            onMouseEnter: re,
            onMouseLeave: D,
            onMouseDown: k,
            onMouseUp: ie,
          } = e,
          A = l(),
          j = Ht(),
          M = l(null),
          ae = l(null),
          N = Jt(),
          oe = qt(),
          P = N || oe === O.export,
          se = Zt(e),
          F = P
            ? `no-autoplay`
            : rn({ playingProp: x, muted: c, loop: s, playsinline: u, controls: a }),
          I = P ? !0 : ee(A),
          ce = !P && ee(A, { margin: `10%`, once: !0 }),
          L = y === 100 ? 99.9 : y,
          { play: R, pause: z, setProgress: B, isPlaying: V } = nn(A);
        (_(() => {
          P || (F !== `on-viewport` && (x ? R() : z()));
        }, [F, x]),
          _(() => {
            P || (I && x && F !== `no-autoplay` && R(), F === `on-viewport` && z());
          }, [F, I, x]),
          _(() => {
            !N || b || i || L || !A.current || (A.current.currentTime = 0.01);
          }, [i, b, L]));
        let H = l(!1);
        (_(() => {
          if (!H.current) {
            H.current = !0;
            return;
          }
          let e = te(S) ? S.get() : (S ?? 0) * 0.01;
          B((e ?? 0) || (L ?? 0) / 100);
        }, [L, r, n, S]),
          _(() => {
            if (te(S)) return S.on(`change`, (e) => B(e));
          }, [S]),
          Nt(() => {
            M.current !== null && A.current && ((!ae && s) || !M.current) && R();
          }),
          Pt(() => {
            A.current && ((ae.current = A.current.ended), (M.current = A.current.paused), z());
          }));
        let le = d(() => {
          if (t === `URL`) return n + ``;
          if (t === `Upload`) return r + ``;
        }, [t, r, n, L]);
        return (
          _(() => {
            j && A.current && F === `on-mount` && setTimeout(() => R(), 50);
          }, []),
          _(() => {
            A.current && !c && (A.current.volume = (v ?? 0) / 100);
          }, [v]),
          /*#__PURE__*/ p(`video`, {
            onClick: E,
            onMouseEnter: re,
            onMouseLeave: D,
            onMouseDown: k,
            onMouseUp: ie,
            src: le,
            loop: s,
            ref: A,
            onSeeked: (e) => C?.(e),
            onPause: (e) => w?.(e),
            onPlay: (e) => T?.(e),
            onEnded: (e) => ne?.(e),
            autoPlay: V.current || F === `on-mount` || (x && F === `on-viewport` && I),
            preload: V.current
              ? `auto`
              : P && !b
                ? `metadata`
                : F !== `on-mount` && !ce
                  ? `none`
                  : `metadata`,
            poster:
              i && !r && n === ln
                ? `../../assets/images/5ILRvlYXf72kHSVHqpa3snGzjU.jpg`
                : i && b
                  ? b
                  : void 0,
            onLoadedData: () => {
              let e = A.current;
              e &&
                (e.currentTime < 0.3 && L > 0 && B((L ?? 0) * 0.01),
                (V.current || F === `on-mount` || (x && F === `on-viewport` && I)) && R());
            },
            controls: a,
            muted: P ? !0 : c,
            playsInline: u,
            style: {
              cursor: E ? `pointer` : `auto`,
              width: `100%`,
              height: `100%`,
              borderRadius: se,
              display: `block`,
              objectFit: m,
              backgroundColor: h,
              objectPosition: `50% 50%`,
            },
          })
        );
      })),
      (Y.displayName = `Video`),
      (dn = [`cover`, `fill`, `contain`, `scale-down`, `none`]),
      H(Y, {
        srcType: {
          type: U.Enum,
          displaySegmentedControl: !0,
          title: `Source`,
          options: [`URL`, `Upload`],
        },
        srcUrl: {
          type: U.String,
          title: `URL`,
          defaultValue: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
          hidden(e) {
            return e.srcType === `Upload`;
          },
        },
        srcFile: {
          type: U.File,
          title: `File`,
          allowedFileTypes: [`mp4`, `webm`],
          hidden(e) {
            return e.srcType === `URL`;
          },
        },
        ...Qt,
        loop: { type: U.Boolean, title: `Loop`, enabledTitle: `Yes`, disabledTitle: `No` },
        posterEnabled: {
          type: U.Boolean,
          title: `Poster`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
          defaultValue: !0,
        },
        poster: {
          type: U.Image,
          title: `Image`,
          hidden: ({ posterEnabled: e }) => !e,
          description: `We recommend adding a poster. [Learn more](https://www.framer.com/help/articles/how-are-videos-optimized-in-framer/).`,
        },
        controls: {
          type: U.Boolean,
          title: `Controls`,
          enabledTitle: `Show`,
          disabledTitle: `Hide`,
          defaultValue: !1,
          hiddenWhenUnset: !0,
        },
        muted: {
          type: U.Boolean,
          title: `Muted`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
        },
        objectFit: {
          type: U.Enum,
          title: `Fit`,
          options: dn,
          optionTitles: dn.map(on),
          hiddenWhenUnset: !0,
        },
        playing: {
          type: U.Boolean,
          title: `Playing`,
          enabledTitle: `Yes`,
          disabledTitle: `No`,
          hiddenWhenUnset: !0,
        },
        backgroundColor: { type: U.Color, title: `Background`, defaultValue: `rgba(0,0,0,0)` },
        startTime: {
          title: `Start Time`,
          type: U.Number,
          min: 0,
          max: 100,
          step: 0.1,
          unit: `%`,
          hiddenWhenUnset: !0,
        },
        volume: {
          type: U.Number,
          max: 100,
          min: 0,
          unit: `%`,
          hidden: ({ muted: e }) => e,
          defaultValue: 25,
          hiddenWhenUnset: !0,
        },
        onEnd: { type: U.EventHandler },
        onSeeked: { type: U.EventHandler },
        onPause: { type: U.EventHandler },
        onPlay: { type: U.EventHandler },
        ...jt,
      }));
  }))();
}
var pn, mn, hn;
function gn() {
  return (gn = e(() => {
    (E(),
      re.loadFonts([
        `CUSTOMV2;Neue Haas Grotesk Display Pro 65 Medium`,
        `CUSTOMV2;Neue Haas Grotesk Display Pro 75 Bold`,
      ]),
      (pn = [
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
      (mn = [
        `.framer-BPlWt .framer-styles-preset-psgn0m:not(.rich-text-wrapper), .framer-BPlWt .framer-styles-preset-psgn0m.rich-text-wrapper h1 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 88px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.03em; --framer-line-height: 1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-BPlWt .framer-styles-preset-psgn0m:not(.rich-text-wrapper), .framer-BPlWt .framer-styles-preset-psgn0m.rich-text-wrapper h1 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 66px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.03em; --framer-line-height: 1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-BPlWt .framer-styles-preset-psgn0m:not(.rich-text-wrapper), .framer-BPlWt .framer-styles-preset-psgn0m.rich-text-wrapper h1 { --framer-font-family: "Neue Haas Grotesk Display Pro 65 Medium", "Neue Haas Grotesk Display Pro 65 Medium Placeholder", sans-serif; --framer-font-family-bold: "Neue Haas Grotesk Display Pro 75 Bold", "Neue Haas Grotesk Display Pro 75 Bold Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 44px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-letter-spacing: -0.03em; --framer-line-height: 1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (hn = `framer-BPlWt`));
  }))();
}
function X(e, t) {
  for (; t;) {
    let n = yn[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function _n(e) {
  let t = [];
  for (; e;) {
    let n = yn[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function vn(e) {
  let t = _n(e);
  if (t) throw t;
}
var yn;
function bn() {
  return (bn = e(() => {
    (E(), (yn = { QcuJV1_G9: new R(() => import("./qxU2rE4Cw-0.Nv2qvAtO.mjs")) }));
  }))();
}
var xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  kn,
  Z,
  An,
  jn,
  Q,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $,
  $n;
function er() {
  return (er = e(() => {
    (h(),
      E(),
      x(),
      g(),
      fn(),
      ze(),
      $e(),
      Ue(),
      Se(),
      be(),
      xe(),
      ct(),
      et(),
      pt(),
      xt(),
      We(),
      Ne(),
      it(),
      Re(),
      gn(),
      Pe(),
      mt(),
      Je(),
      St(),
      bn(),
      kt(),
      (xn = _e(Y)),
      (Sn = _e(q)),
      (Cn = ie(v.div)),
      (wn = ie(le)),
      (Tn = {
        BdGnZMwdT: `(min-width: 1200px) and (max-width: 1439.98px)`,
        h14NNOcGZ: `(min-width: 810px) and (max-width: 1199.98px)`,
        qTl6JpesR: `(min-width: 1440px)`,
        ZJnmLbwOl: `(max-width: 809.98px)`,
      }),
      (En = []),
      (Dn = `framer-bqIyk`),
      (On = {
        BdGnZMwdT: `framer-v-1tgdmi4`,
        h14NNOcGZ: `framer-v-1qdvp8n`,
        qTl6JpesR: `framer-v-1l9h078`,
        ZJnmLbwOl: `framer-v-11mag7f`,
      }),
      (kn = (e, t, n) => (e && t ? `position` : n)),
      (Z = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (An = {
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
      (jn = {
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
      (Q = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Mn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Q,
        x: 0,
        y: 26,
      }),
      (Nn = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Pn = {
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
      (Fn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Q,
        x: 0,
        y: 32,
      }),
      (In = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` },
      }),
      (Ln = (e, t = {}, n) => {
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
      (Rn = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e + t
          : typeof e == `string`
            ? e
            : typeof t == `string`
              ? t
              : ``),
      (zn = (e, t) =>
        typeof e == `string` && typeof t == `string`
          ? e.toLowerCase() === t.toLowerCase()
          : e === t),
      (Bn = (e) => ({
        from: {
          constraint: {
            left: { collection: `NJTHdH5K7`, name: `RQk3CgO8W`, type: `Identifier` },
            operator: `==`,
            right: { collection: `RQk3CgO8W`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: { alias: `NJTHdH5K7`, data: Qe, type: `Collection` },
          right: { alias: `RQk3CgO8W`, data: He, type: `Collection` },
          type: `LeftJoin`,
        },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `NJTHdH5K7`, name: `BuzYUWWBH`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `OlmgI5To1`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `b7MX7ABjm`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `nwXD2vqRx`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `wPltJXMT5`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `L7mYFNkaN`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `o_eCkRGhI`, type: `Identifier` },
          { collection: `NJTHdH5K7`, name: `id`, type: `Identifier` },
        ],
        where: {
          left: { collection: `RQk3CgO8W`, name: `id`, type: `Identifier` },
          operator: `==`,
          right: { type: `LiteralValue`, value: e },
          type: `BinaryOperation`,
        },
      })),
      (Vn = ({ query: e, pageSize: t, children: n }) => n(ge(e))),
      (Hn = {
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
      (Un = { delay: 0, duration: 1.2, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Wn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        transition: Un,
        x: 0,
        y: 0,
      }),
      (Gn = {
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
      (Kn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Q,
        x: 0,
        y: 22,
      }),
      (qn = { Desktop: `qTl6JpesR`, Laptop: `BdGnZMwdT`, Phone: `ZJnmLbwOl`, Tablet: `h14NNOcGZ` }),
      (Jn = ({ value: e }) =>
        L()
          ? null
          : /*#__PURE__*/ p(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Yn = (e) => ({
        from: { alias: `qxU2rE4Cw`, data: He, type: `Collection` },
        select: [
          { collection: `qxU2rE4Cw`, name: `mHsHdLBBU`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `kcezysoft`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `wCgPtovpD`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `F0ikYKTFi`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `hjNwpsxvP`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `yJG4PxVDm`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `tIDT3zVrS`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `Rda6ZiXvZ`, type: `Identifier` },
          { collection: `qxU2rE4Cw`, name: `id`, type: `Identifier` },
        ],
        where: e,
      })),
      (Xn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: qn[r.variant] ?? r.variant ?? `qTl6JpesR`,
      })),
      (Zn = /*#__PURE__*/ m(function (e, r) {
        let i = l(null),
          a = r ?? i;
        n();
        let { activeLocale: s, contentLocale: c, setLocale: m } = he(),
          h = me(),
          g = se()?.pathVariables,
          [_] = ge(Yn(ne(g, `qxU2rE4Cw`)));
        if (!_) throw new M(`No data matches path variables: ${JSON.stringify(g)}`);
        let {
            style: ee,
            className: te,
            layoutId: x,
            variant: S,
            mHsHdLBBU: C = _.mHsHdLBBU ?? ``,
            kcezysoft: T = _.kcezysoft ?? ``,
            wCgPtovpD: E = _.wCgPtovpD ?? ``,
            F0ikYKTFi: re = _.F0ikYKTFi ?? ``,
            hjNwpsxvP: D = _.hjNwpsxvP ?? ``,
            yJG4PxVDm: O = _.yJG4PxVDm,
            tIDT3zVrS: k = _.tIDT3zVrS,
            Rda6ZiXvZ: ie = _.Rda6ZiXvZ ?? ``,
            id: L = _.id,
            ...R
          } = Xn(e),
          z = d(() => Ot({ hjNwpsxvP: D, mHsHdLBBU: C, tIDT3zVrS: k }, c), [k, D, C, c]);
        P(z);
        let [H, fe] = ue(S, Tn, !1),
          U = V(Dn, Le, hn, Ie, st, ft, bt, Dt, yt, qe, dt, Ve, Ce, De, rt, je, Ze),
          pe = t(F)?.isLayoutTemplate,
          _e = !!t(b)?.transition?.layout,
          K = kn(pe, _e);
        (vn(s), A());
        let ve = ae();
        return (
          I({}),
          /*#__PURE__*/ p(F.Provider, {
            value: {
              activeVariantId: H,
              humanReadableVariantMap: qn,
              primaryVariantId: `qTl6JpesR`,
              variantClassNames: On,
            },
            children: /*#__PURE__*/ f(y, {
              id: x ?? `qxU2rE4Cw`,
              children: [
                /*#__PURE__*/ p(Jn, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ f(v.div, {
                  ...R,
                  className: V(U, `framer-1l9h078`, te),
                  ref: a,
                  style: { ...ee },
                  children: [
                    /*#__PURE__*/ p(v.div, {
                      className: `framer-14h7afv`,
                      "data-framer-name": `Destination Hero`,
                      layout: K,
                      children: /*#__PURE__*/ p(G, {
                        breakpoint: H,
                        overrides: {
                          h14NNOcGZ: {
                            background: {
                              alt: `Landscape in Italy`,
                              fit: `fill`,
                              loading: j((h?.y || 0) + 10),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 20px)`,
                              ...Z(k),
                            },
                          },
                          ZJnmLbwOl: {
                            background: {
                              alt: `Landscape in Italy`,
                              fit: `fill`,
                              loading: j((h?.y || 0) + 8),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 16px)`,
                              ...Z(k),
                            },
                          },
                        },
                        children: /*#__PURE__*/ f(le, {
                          background: {
                            alt: `Landscape in Italy`,
                            fit: `fill`,
                            loading: j((h?.y || 0) + 12),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${h?.width || `100vw`} - 24px)`,
                            ...Z(k),
                          },
                          className: `framer-1a0r96k`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ f(`div`, {
                              className: `framer-1qr7caf`,
                              "data-framer-name": `Hero Copy`,
                              children: [
                                /*#__PURE__*/ p(W, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ p(o, {
                                    children: /*#__PURE__*/ p(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                      },
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-21llwn`,
                                  fonts: [`Inter`],
                                  text: T,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ p(W, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ p(o, {
                                    children: /*#__PURE__*/ p(`h1`, {
                                      className: `framer-styles-preset-psgn0m`,
                                      "data-styles-preset": `sX9OErXZ6`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-alignment": `start`,
                                        "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                      },
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-7bizwp`,
                                  effect: An,
                                  fonts: [`Inter`],
                                  text: C,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ p(W, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ p(o, {
                                    children: /*#__PURE__*/ p(`p`, {
                                      className: `framer-styles-preset-1gzxcaw`,
                                      "data-styles-preset": `uva9fmcUX`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                      },
                                      children: `Content`,
                                    }),
                                  }),
                                  className: `framer-w3nsk0`,
                                  fonts: [`Inter`],
                                  text: E,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ p(`div`, {
                              className: `framer-1kicq91`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ p(`div`, {
                              className: `framer-1j3hlur`,
                              "data-framer-name": `Veil`,
                              children: /*#__PURE__*/ p(B, {
                                children: /*#__PURE__*/ p(N, {
                                  className: `framer-1bk26xr-container`,
                                  isModuleExternal: !0,
                                  nodeId: `xEKBzx8LB`,
                                  scopeId: `qxU2rE4Cw`,
                                  children: /*#__PURE__*/ p(Y, {
                                    backgroundColor: `rgba(0, 0, 0, 0)`,
                                    borderRadius: 0,
                                    bottomLeftRadius: 0,
                                    bottomRightRadius: 0,
                                    controls: !1,
                                    height: `100%`,
                                    id: `xEKBzx8LB`,
                                    isMixedBorderRadius: !1,
                                    layoutId: `xEKBzx8LB`,
                                    loop: !0,
                                    muted: !0,
                                    objectFit: `cover`,
                                    playing: !0,
                                    posterEnabled: !0,
                                    srcFile: O,
                                    srcType: `Upload`,
                                    srcUrl: `https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4`,
                                    startTime: 0,
                                    style: { height: `100%`, width: `100%` },
                                    topLeftRadius: 0,
                                    topRightRadius: 0,
                                    volume: 25,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ p(v.div, {
                      className: `framer-1fw9os6`,
                      "data-framer-name": `Destination Body`,
                      layout: K,
                      children: /*#__PURE__*/ f(`div`, {
                        className: `framer-xxb203`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ f(`div`, {
                            className: `framer-ng1mls`,
                            "data-framer-name": `Destination Content`,
                            children: [
                              /*#__PURE__*/ p(W, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ p(o, {
                                  children: /*#__PURE__*/ p(`h3`, {
                                    className: `framer-styles-preset-2g77rh`,
                                    "data-styles-preset": `qVaIL3jzV`,
                                    dir: `auto`,
                                    children: `Content`,
                                  }),
                                }),
                                className: `framer-qppol1`,
                                fonts: [`Inter`],
                                text: D,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ p(W, {
                                __fromCanvasComponent: !0,
                                children: ie,
                                className: `framer-1oja4ea`,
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
                            ],
                          }),
                          /*#__PURE__*/ p(`div`, {
                            className: `framer-19seyo3`,
                            "data-framer-name": `Sidebar`,
                            children: /*#__PURE__*/ f(Cn, {
                              __framer__animate: { transition: Q },
                              __framer__animateOnce: !0,
                              __framer__enter: jn,
                              __framer__exit: Mn,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.12,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-s8p8b7`,
                              "data-framer-name": `Facts Card`,
                              children: [
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-1o235r2`,
                                  "data-border": !0,
                                  "data-framer-name": `Fact Row`,
                                  children: [
                                    /*#__PURE__*/ p(W, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        X(`v0`, c) ??
                                        /*#__PURE__*/ p(o, {
                                          children: /*#__PURE__*/ p(`p`, {
                                            className: `framer-styles-preset-ndfdb8`,
                                            "data-styles-preset": `Rb1UFO_Gc`,
                                            dir: `auto`,
                                            children: `DAY & TIMING`,
                                          }),
                                        }),
                                      className: `framer-v7rw06`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ p(W, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ p(o, {
                                        children: /*#__PURE__*/ p(`h2`, {
                                          className: `framer-styles-preset-1bjccku`,
                                          "data-styles-preset": `nCpnKp6At`,
                                          dir: `auto`,
                                          children: `SUNDAY / 8:00 AM`,
                                        }),
                                      }),
                                      className: `framer-sun7tb`,
                                      fonts: [`Inter`],
                                      text: T,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ f(`div`, {
                                  className: `framer-ll1vf8`,
                                  "data-border": !0,
                                  "data-framer-name": `Fact Row`,
                                  children: [
                                    /*#__PURE__*/ p(W, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        X(`v1`, c) ??
                                        /*#__PURE__*/ p(o, {
                                          children: /*#__PURE__*/ p(`p`, {
                                            className: `framer-styles-preset-ndfdb8`,
                                            "data-styles-preset": `Rb1UFO_Gc`,
                                            dir: `auto`,
                                            children: `Best time to go`,
                                          }),
                                        }),
                                      className: `framer-3hg5p3`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ p(W, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ p(o, {
                                        children: /*#__PURE__*/ p(`p`, {
                                          className: `framer-styles-preset-d416tk`,
                                          "data-styles-preset": `FFizcAP5_`,
                                          dir: `auto`,
                                          children: `Content`,
                                        }),
                                      }),
                                      className: `framer-1fta68t`,
                                      fonts: [`Inter`],
                                      text: re,
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ p(`div`, {
                                  className: `framer-8ykdxn`,
                                  "data-framer-name": `Gap`,
                                }),
                                /*#__PURE__*/ p(w, {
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
                                    /*#__PURE__*/ p(G, {
                                      breakpoint: H,
                                      overrides: {
                                        BdGnZMwdT: { y: (h?.y || 0) + 1216.6 },
                                        h14NNOcGZ: { y: (h?.y || 0) + 1305.8 },
                                        ZJnmLbwOl: { y: (h?.y || 0) + 1207.8 },
                                      },
                                      children: /*#__PURE__*/ p(B, {
                                        height: 48,
                                        y: (h?.y || 0) + 1284.6,
                                        children: /*#__PURE__*/ p(N, {
                                          className: `framer-1h1kpwo-container`,
                                          nodeId: `Q9GZSh6no`,
                                          scopeId: `qxU2rE4Cw`,
                                          children: /*#__PURE__*/ p(G, {
                                            breakpoint: H,
                                            overrides: {
                                              BdGnZMwdT: { pWW5qWjhH: e[1] },
                                              h14NNOcGZ: { pWW5qWjhH: e[2] },
                                              ZJnmLbwOl: { pWW5qWjhH: e[3] },
                                            },
                                            children: /*#__PURE__*/ p(q, {
                                              height: `100%`,
                                              id: `Q9GZSh6no`,
                                              layoutId: `Q9GZSh6no`,
                                              nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                              pWW5qWjhH: e[0],
                                              TRAYF7b4g: `rgb(0, 0, 0)`,
                                              variant: Nn(`aZ1GsZlNx`),
                                              width: `100%`,
                                              Y7qDZ5WnG: X(`v2`, c) ?? `I want to attend`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ p(v.div, {
                      className: `framer-1nh35dh`,
                      "data-framer-name": `Destination Trips`,
                      layout: K,
                      children: /*#__PURE__*/ f(`div`, {
                        className: `framer-oicxuu`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ f(Cn, {
                            __framer__animate: { transition: Q },
                            __framer__animateOnce: !0,
                            __framer__enter: jn,
                            __framer__exit: Mn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.12,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1yyacsu`,
                            "data-framer-name": `Header`,
                            children: [
                              /*#__PURE__*/ p(W, {
                                __fromCanvasComponent: !0,
                                children:
                                  X(`v3`, c) ??
                                  /*#__PURE__*/ p(o, {
                                    children: /*#__PURE__*/ p(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      children: `EVENTS`,
                                    }),
                                  }),
                                className: `framer-1or2roz`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ p(W, {
                                __fromCanvasComponent: !0,
                                children:
                                  X(`v4`, c) ??
                                  /*#__PURE__*/ p(o, {
                                    children: /*#__PURE__*/ p(`h2`, {
                                      className: `framer-styles-preset-1rq5r93`,
                                      "data-styles-preset": `DG4T_Rgv1`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `start` },
                                      children: `OTHER GATHERINGS`,
                                    }),
                                  }),
                                className: `framer-11qs4tg`,
                                effect: An,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ p(`div`, {
                            className: `framer-1cuuph9`,
                            "data-framer-name": `Destination Trip Grid`,
                            children: /*#__PURE__*/ p(de, {
                              children: /*#__PURE__*/ p(Vn, {
                                query: Bn(L),
                                children: (e, t, n) => {
                                  let r = e?.length ?? 0,
                                    i = zn(r, 0);
                                  return /*#__PURE__*/ f(u, {
                                    children: [
                                      e?.map(
                                        (
                                          {
                                            b7MX7ABjm: e,
                                            BuzYUWWBH: t,
                                            id: n,
                                            L7mYFNkaN: r,
                                            nwXD2vqRx: i,
                                            o_eCkRGhI: a,
                                            OlmgI5To1: s,
                                            wPltJXMT5: l,
                                          },
                                          u
                                        ) => {
                                          ((s ??= ``),
                                            (e ??= 0),
                                            (i ??= ``),
                                            (l ??= ``),
                                            (r ??= ``),
                                            (a ??= 0));
                                          let d = Rn(
                                              Ln(
                                                e,
                                                {
                                                  notation: `standard`,
                                                  style: `decimal`,
                                                  useGrouping: !0,
                                                },
                                                ve
                                              ),
                                              X(`v5`, c) ?? ` days`
                                            ),
                                            m = Ln(
                                              a,
                                              {
                                                currency: `USD`,
                                                currencyDisplay: `symbol`,
                                                maximumFractionDigits: 0,
                                                notation: `standard`,
                                                style: `currency`,
                                                useGrouping: !0,
                                              },
                                              ve
                                            );
                                          return /*#__PURE__*/ p(
                                            y,
                                            {
                                              id: `NJTHdH5K7-${n}`,
                                              children: /*#__PURE__*/ p(oe.Provider, {
                                                value: { OlmgI5To1: s },
                                                children: /*#__PURE__*/ p(ce, {
                                                  href: {
                                                    pathVariables: { OlmgI5To1: s },
                                                    webPageId: `CqDb6JNJb`,
                                                  },
                                                  motionChild: !0,
                                                  nodeId: `asgA7qMUZ`,
                                                  scopeId: `qxU2rE4Cw`,
                                                  children: /*#__PURE__*/ p(G, {
                                                    breakpoint: H,
                                                    overrides: {
                                                      BdGnZMwdT: {
                                                        background: {
                                                          alt: `Amalfi Coast by Foot and Ferry`,
                                                          fit: `fill`,
                                                          loading: j((h?.y || 0) + 1608.7),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `max((min(${h?.width || `100vw`} - 112px, 1300px) - 48px) / 3, 260px)`,
                                                          ...Z(t),
                                                        },
                                                      },
                                                      h14NNOcGZ: {
                                                        background: {
                                                          alt: `Amalfi Coast by Foot and Ferry`,
                                                          fit: `fill`,
                                                          loading: j((h?.y || 0) + 1681.9),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `max((min(${h?.width || `100vw`} - 80px, 1300px) - 24px) / 2, 100px)`,
                                                          ...Z(t),
                                                        },
                                                      },
                                                      ZJnmLbwOl: {
                                                        background: {
                                                          alt: ``,
                                                          fit: `fill`,
                                                          loading: j((h?.y || 0) + 1567.9),
                                                          sizes: `max(min(${h?.width || `100vw`} - 40px, 1300px), 100px)`,
                                                          ...Z(t),
                                                        },
                                                      },
                                                    },
                                                    children: /*#__PURE__*/ f(wn, {
                                                      __framer__animate: { transition: Q },
                                                      __framer__animateOnce: !0,
                                                      __framer__enter: Pn,
                                                      __framer__exit: Fn,
                                                      __framer__styleAppearEffectEnabled: !0,
                                                      __framer__threshold: 0.04,
                                                      __perspectiveFX: !1,
                                                      __targetOpacity: 1,
                                                      as: `a`,
                                                      background: {
                                                        alt: `Amalfi Coast by Foot and Ferry`,
                                                        fit: `fill`,
                                                        loading: j((h?.y || 0) + 1684.7),
                                                        pixelHeight: 1278,
                                                        pixelWidth: 1916,
                                                        sizes: `max((min(${h?.width || `100vw`} - 140px, 1300px) - 48px) / 3, 260px)`,
                                                        ...Z(t),
                                                      },
                                                      className: `framer-1gtul0 framer-1f2xyle`,
                                                      "data-framer-name": `Trip Card`,
                                                      children: [
                                                        /*#__PURE__*/ p(`div`, {
                                                          className: `framer-1xw8ptp`,
                                                          "data-framer-name": `Shade`,
                                                        }),
                                                        /*#__PURE__*/ p(v.div, {
                                                          className: `framer-1xwn8ov`,
                                                          "data-framer-name": `Hover Veil`,
                                                          whileHover: In,
                                                        }),
                                                        /*#__PURE__*/ f(`div`, {
                                                          className: `framer-1x9rn13`,
                                                          "data-framer-name": `Chips`,
                                                          children: [
                                                            /*#__PURE__*/ p(`div`, {
                                                              className: `framer-wza7kn`,
                                                              "data-framer-name": `Days Chip`,
                                                              children: /*#__PURE__*/ p(W, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ p(o, {
                                                                  children: /*#__PURE__*/ p(`p`, {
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
                                                                className: `framer-89271g`,
                                                                fonts: [`Inter`],
                                                                text: d,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                            }),
                                                            /*#__PURE__*/ p(`div`, {
                                                              className: `framer-x6r9e2`,
                                                              "data-framer-name": `Pace Chip`,
                                                              children: /*#__PURE__*/ p(W, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ p(o, {
                                                                  children: /*#__PURE__*/ p(`p`, {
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
                                                                className: `framer-fyhgz5`,
                                                                fonts: [`Inter`],
                                                                text: i,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                            }),
                                                          ],
                                                        }),
                                                        /*#__PURE__*/ f(`div`, {
                                                          className: `framer-1dv8o9i`,
                                                          "data-framer-name": `Body`,
                                                          children: [
                                                            /*#__PURE__*/ p(W, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ p(o, {
                                                                children: /*#__PURE__*/ p(`p`, {
                                                                  className: `framer-styles-preset-1s2anw4`,
                                                                  "data-styles-preset": `PsEinDoVZ`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                  },
                                                                  children: `Content`,
                                                                }),
                                                              }),
                                                              className: `framer-w2jt80`,
                                                              fonts: [`Inter`],
                                                              text: l,
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                            /*#__PURE__*/ p(W, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ p(o, {
                                                                children: /*#__PURE__*/ p(`h3`, {
                                                                  className: `framer-styles-preset-2g77rh`,
                                                                  "data-styles-preset": `qVaIL3jzV`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                  },
                                                                  children: `Content`,
                                                                }),
                                                              }),
                                                              className: `framer-6smtfz`,
                                                              fonts: [`Inter`],
                                                              text: r,
                                                              verticalAlignment: `top`,
                                                              withExternalLayout: !0,
                                                            }),
                                                            /*#__PURE__*/ f(`div`, {
                                                              className: `framer-1tqv6cu`,
                                                              "data-framer-name": `Card Foot`,
                                                              children: [
                                                                /*#__PURE__*/ f(`div`, {
                                                                  className: `framer-5gkfp3`,
                                                                  "data-framer-name": `Price Row`,
                                                                  children: [
                                                                    /*#__PURE__*/ p(W, {
                                                                      __fromCanvasComponent: !0,
                                                                      children:
                                                                        X(`v6`, c) ??
                                                                        /*#__PURE__*/ p(o, {
                                                                          children: /*#__PURE__*/ p(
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
                                                                      className: `framer-jrny9w`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                    /*#__PURE__*/ p(W, {
                                                                      __fromCanvasComponent: !0,
                                                                      children: /*#__PURE__*/ p(o, {
                                                                        children: /*#__PURE__*/ p(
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
                                                                      className: `framer-1jr5n0b`,
                                                                      fonts: [`Inter`],
                                                                      text: m,
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                  ],
                                                                }),
                                                                /*#__PURE__*/ f(`div`, {
                                                                  className: `framer-s5pr52`,
                                                                  "data-framer-name": `View Pill`,
                                                                  children: [
                                                                    /*#__PURE__*/ p(W, {
                                                                      __fromCanvasComponent: !0,
                                                                      children:
                                                                        X(`v7`, c) ??
                                                                        /*#__PURE__*/ p(o, {
                                                                          children: /*#__PURE__*/ p(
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
                                                                      className: `framer-1t32qsy`,
                                                                      fonts: [`Inter`],
                                                                      verticalAlignment: `top`,
                                                                      withExternalLayout: !0,
                                                                    }),
                                                                    /*#__PURE__*/ p(W, {
                                                                      __fromCanvasComponent: !0,
                                                                      children: /*#__PURE__*/ p(o, {
                                                                        children: /*#__PURE__*/ p(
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
                                                                      className: `framer-3wkx03`,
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
                                      i !== !1 &&
                                        /*#__PURE__*/ f(`div`, {
                                          className: `framer-191zelj`,
                                          "data-framer-name": `Empty State`,
                                          children: [
                                            /*#__PURE__*/ p(W, {
                                              __fromCanvasComponent: !0,
                                              children:
                                                X(`v8`, c) ??
                                                /*#__PURE__*/ p(o, {
                                                  children: /*#__PURE__*/ p(`h4`, {
                                                    className: `framer-styles-preset-duudkk`,
                                                    "data-styles-preset": `e7qqTZ3zx`,
                                                    dir: `auto`,
                                                    children: `No fixed departures here right now.`,
                                                  }),
                                                }),
                                              className: `framer-zph964`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ p(W, {
                                              __fromCanvasComponent: !0,
                                              children:
                                                X(`v9`, c) ??
                                                /*#__PURE__*/ p(o, {
                                                  children: /*#__PURE__*/ p(`p`, {
                                                    className: `framer-styles-preset-1s2anw4`,
                                                    "data-styles-preset": `PsEinDoVZ`,
                                                    dir: `auto`,
                                                    children: `Clear the filters or tell us what you have in mind and we will build it.`,
                                                  }),
                                                }),
                                              className: `framer-15iw91h`,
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
                    /*#__PURE__*/ p(v.div, {
                      className: `framer-iw9ycb`,
                      "data-framer-name": `CTA Window`,
                      layout: K,
                      children: /*#__PURE__*/ p(G, {
                        breakpoint: H,
                        overrides: {
                          BdGnZMwdT: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: j((h?.y || 0) + 2240.7),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          h14NNOcGZ: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: j((h?.y || 0) + 2295.9),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          ZJnmLbwOl: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: j((h?.y || 0) + 2309.4),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ f(wn, {
                          __framer__animate: { transition: Un },
                          __framer__animateOnce: !0,
                          __framer__enter: Hn,
                          __framer__exit: Wn,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: j((h?.y || 0) + 2328.7),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${h?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                            srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                          },
                          className: `framer-1xrg1ki`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ p(`div`, {
                              className: `framer-10jhuhk`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ f(`div`, {
                              className: `framer-19x5jy5`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ p(W, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    X(`v10`, c) ??
                                    /*#__PURE__*/ p(o, {
                                      children: /*#__PURE__*/ p(`h2`, {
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
                                  className: `framer-1rzn9ur`,
                                  "data-framer-name": `CTA Title`,
                                  effect: An,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ p(W, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    X(`v11`, c) ??
                                    /*#__PURE__*/ p(o, {
                                      children: /*#__PURE__*/ p(`p`, {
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
                                  className: `framer-3kjnbw`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ f(Cn, {
                                  __framer__animate: { transition: Q },
                                  __framer__animateOnce: !0,
                                  __framer__enter: Gn,
                                  __framer__exit: Kn,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-19ltye1`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ p(w, {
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
                                        /*#__PURE__*/ p(G, {
                                          breakpoint: H,
                                          overrides: {
                                            BdGnZMwdT: { y: (h?.y || 0) + 2638.05 },
                                            h14NNOcGZ: { y: (h?.y || 0) + 2663.25 },
                                            ZJnmLbwOl: { y: (h?.y || 0) + 2658.75 },
                                          },
                                          children: /*#__PURE__*/ p(B, {
                                            height: 48,
                                            y: (h?.y || 0) + 2746.05,
                                            children: /*#__PURE__*/ p(N, {
                                              className: `framer-1fbt3iq-container`,
                                              nodeId: `Pf0sxGswD`,
                                              scopeId: `qxU2rE4Cw`,
                                              children: /*#__PURE__*/ p(G, {
                                                breakpoint: H,
                                                overrides: {
                                                  BdGnZMwdT: { pWW5qWjhH: e[1] },
                                                  h14NNOcGZ: { pWW5qWjhH: e[2] },
                                                  ZJnmLbwOl: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ p(q, {
                                                  height: `100%`,
                                                  id: `Pf0sxGswD`,
                                                  layoutId: `Pf0sxGswD`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: Nn(`aZ1GsZlNx`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: X(`v12`, c) ?? `Plan a trip`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ p(w, {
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
                                        /*#__PURE__*/ p(G, {
                                          breakpoint: H,
                                          overrides: {
                                            BdGnZMwdT: { y: (h?.y || 0) + 2638.05 },
                                            h14NNOcGZ: { y: (h?.y || 0) + 2663.25 },
                                            ZJnmLbwOl: { y: (h?.y || 0) + 2658.75 },
                                          },
                                          children: /*#__PURE__*/ p(B, {
                                            height: 48,
                                            y: (h?.y || 0) + 2746.05,
                                            children: /*#__PURE__*/ p(N, {
                                              className: `framer-1nzgbcp-container`,
                                              nodeId: `MUZjASKGc`,
                                              scopeId: `qxU2rE4Cw`,
                                              children: /*#__PURE__*/ p(G, {
                                                breakpoint: H,
                                                overrides: {
                                                  BdGnZMwdT: { pWW5qWjhH: e[1] },
                                                  h14NNOcGZ: { pWW5qWjhH: e[2] },
                                                  ZJnmLbwOl: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ p(q, {
                                                  height: `100%`,
                                                  id: `MUZjASKGc`,
                                                  layoutId: `MUZjASKGc`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: Nn(`wKFjFzeYr`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: X(`v13`, c) ?? `Browse all trips`,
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
                /*#__PURE__*/ p(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Qn = [
        `.framer-bqIyk.framer-1f2xyle, .framer-bqIyk .framer-1f2xyle { display: block; }`,
        `.framer-bqIyk.framer-1l9h078 { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-bqIyk .framer-14h7afv, .framer-bqIyk .framer-iw9ycb { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1a0r96k { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 720px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 150px 58px 58px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-bqIyk .framer-1qr7caf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-bqIyk .framer-21llwn, .framer-bqIyk .framer-7bizwp, .framer-bqIyk .framer-qppol1, .framer-bqIyk .framer-1oja4ea, .framer-bqIyk .framer-v7rw06, .framer-bqIyk .framer-sun7tb, .framer-bqIyk .framer-3hg5p3, .framer-bqIyk .framer-1fta68t, .framer-bqIyk .framer-1or2roz, .framer-bqIyk .framer-1rzn9ur { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-w3nsk0 { flex: none; height: auto; opacity: 0.92; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-1kicq91 { background: linear-gradient(180deg, rgba(24, 20, 14, 0.1) 40.133351293103445%, rgba(23, 19, 13, 0.79) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-bqIyk .framer-1j3hlur { background: linear-gradient(180deg, rgba(22, 19, 13, 0.25) 0%, rgba(24, 20, 14, 0.1) 40%, rgb(23, 19, 13) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-bqIyk .framer-1bk26xr-container { flex: none; height: 720px; left: 0px; position: absolute; top: 0px; width: 100%; }`,
        `.framer-bqIyk .framer-1fw9os6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 96px 70px 96px 70px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-xxb203 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 88px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-ng1mls { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-bqIyk .framer-19seyo3 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: sticky; top: 116px; width: 420px; }`,
        `.framer-bqIyk .framer-s8p8b7 { align-content: flex-start; align-items: flex-start; background-color: var(--token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3); border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; box-shadow: 0px 0px 0px 1px var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 28px 28px 28px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1o235r2, .framer-bqIyk .framer-ll1vf8 { --border-bottom-width: 1px; --border-color: var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 20px 0px 20px 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-8ykdxn { flex: none; height: 24px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1h1kpwo-container, .framer-bqIyk .framer-1fbt3iq-container, .framer-bqIyk .framer-1nzgbcp-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-bqIyk .framer-1nh35dh { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-oicxuu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1yyacsu { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-11qs4tg { flex: none; height: auto; max-width: 820px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-1cuuph9 { display: grid; flex: none; gap: 24px; grid-auto-rows: min-content; grid-template-columns: repeat(3, minmax(260px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1gtul0 { align-content: flex-start; align-items: flex-start; align-self: start; aspect-ratio: 0.8 / 1; border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; cursor: pointer; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: auto; justify-content: space-between; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 18px 18px 22px 22px; position: relative; text-decoration: none; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-bqIyk .framer-1xw8ptp { background: linear-gradient(180deg, rgba(24, 20, 14, 0.1) 0%, rgba(24, 20, 14, 0) 30%, rgba(24, 20, 14, 0.35) 57.99999999999999%, rgba(24, 20, 14, 0.86) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-bqIyk .framer-1xwn8ov { background-color: rgba(24, 20, 14, 0.26); bottom: 0px; flex: none; left: 0px; opacity: 0; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-bqIyk .framer-1x9rn13 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; pointer-events: none; position: relative; width: min-content; z-index: 3; }`,
        `.framer-bqIyk .framer-wza7kn, .framer-bqIyk .framer-x6r9e2 { align-content: center; align-items: center; background-color: rgba(252, 249, 243, 0.92); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 7px 12px 7px 12px; position: relative; width: min-content; }`,
        `.framer-bqIyk .framer-89271g, .framer-bqIyk .framer-fyhgz5, .framer-bqIyk .framer-1jr5n0b, .framer-bqIyk .framer-1t32qsy, .framer-bqIyk .framer-3wkx03, .framer-bqIyk .framer-zph964, .framer-bqIyk .framer-15iw91h { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-bqIyk .framer-1dv8o9i { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 0px; pointer-events: none; position: relative; width: 100%; z-index: 3; }`,
        `.framer-bqIyk .framer-w2jt80 { flex: none; height: auto; opacity: 0.8; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-6smtfz { --text-truncation-display-inline-for-safari-16: inline; --text-truncation-display-none-for-safari-16: none; --text-truncation-line-break-for-safari-16: "\\A"; -webkit-box-orient: vertical; -webkit-line-clamp: 2; display: -webkit-box; flex: none; height: auto; overflow: var(--overflow-clip-fallback, clip); position: relative; white-space: pre-line; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-1tqv6cu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 6px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-5gkfp3 { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-bqIyk .framer-jrny9w { flex: none; height: auto; opacity: 0.8; position: relative; white-space: pre; width: auto; }`,
        `.framer-bqIyk .framer-s5pr52 { align-content: center; align-items: center; background-color: #ffc94a; border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: center; padding: 10px 16px 10px 16px; position: relative; width: min-content; }`,
        `.framer-bqIyk .framer-191zelj { align-content: center; align-items: center; align-self: start; background-color: var(--token-e8d0f2a0-8137-4b66-8e2f-1e4bb3e998a3); border-bottom-left-radius: 24px; border-bottom-right-radius: 24px; border-top-left-radius: 24px; border-top-right-radius: 24px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; grid-column: 1 / -1; height: min-content; justify-content: center; justify-self: start; padding: 64px 24px 64px 24px; position: relative; width: 100%; }`,
        `.framer-bqIyk .framer-1xrg1ki { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-bqIyk .framer-10jhuhk { background: linear-gradient(180deg, rgba(24, 20, 14, 0.38) 0%, rgba(24, 20, 14, 0.62) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-bqIyk .framer-19x5jy5 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-bqIyk .framer-3kjnbw { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bqIyk .framer-19ltye1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        ...Ee,
        ...mn,
        ...ke,
        ...at,
        ...gt,
        ...wt,
        ...Ct,
        ...ht,
        ...Ge,
        ...lt,
        ...Te,
        ...ye,
        ...Oe,
        ...tt,
        ...K,
        ...Ye,
        `.framer-bqIyk[data-border="true"]::after, .framer-bqIyk [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-bqIyk.framer-1l9h078 { width: 1200px; } .framer-bqIyk .framer-1a0r96k { height: 660px; padding: 136px 44px 52px 44px; } .framer-bqIyk .framer-1fw9os6 { padding: 88px 56px 88px 56px; } .framer-bqIyk .framer-1nh35dh { padding: 0px 56px 100px 56px; } .framer-bqIyk .framer-1xrg1ki { height: 580px; padding: 56px 44px 56px 44px; }}`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-bqIyk.framer-1l9h078 { width: 810px; } .framer-bqIyk .framer-14h7afv, .framer-bqIyk .framer-iw9ycb { padding: 10px 10px 0px 10px; } .framer-bqIyk .framer-1a0r96k { height: 560px; padding: 112px 32px 44px 32px; } .framer-bqIyk .framer-1fw9os6 { padding: 72px 40px 72px 40px; } .framer-bqIyk .framer-xxb203 { flex-direction: column; gap: 40px; } .framer-bqIyk .framer-ng1mls { flex: none; width: 100%; } .framer-bqIyk .framer-19seyo3 { position: relative; top: unset; width: 100%; } .framer-bqIyk .framer-1nh35dh { padding: 0px 40px 84px 40px; } .framer-bqIyk .framer-1cuuph9 { grid-template-columns: repeat(2, minmax(100px, 1fr)); } .framer-bqIyk .framer-1xrg1ki { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-bqIyk.framer-1l9h078 { width: 390px; } .framer-bqIyk .framer-14h7afv, .framer-bqIyk .framer-iw9ycb { padding: 8px 8px 0px 8px; } .framer-bqIyk .framer-1a0r96k { height: 480px; padding: 92px 20px 40px 20px; } .framer-bqIyk .framer-1fw9os6 { padding: 56px 20px 56px 20px; } .framer-bqIyk .framer-xxb203 { flex-direction: column; gap: 40px; } .framer-bqIyk .framer-ng1mls { flex: none; width: 100%; } .framer-bqIyk .framer-19seyo3 { position: relative; top: unset; width: 100%; } .framer-bqIyk .framer-1nh35dh { padding: 0px 20px 68px 20px; } .framer-bqIyk .framer-1cuuph9 { gap: 40px 0px; grid-template-columns: repeat(1, minmax(100px, 1fr)); } .framer-bqIyk .framer-1xrg1ki { height: 500px; padding: 40px 20px 40px 20px; } .framer-bqIyk .framer-19x5jy5 { gap: 20px; }}`,
      ]),
      ($ = T(Zn, Qn, `framer-bqIyk`)),
      ($.displayName = `Destination`),
      ($.defaultProps = { height: 3656, width: 1440 }),
      k(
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
          ...xn,
          ...Sn,
          ...C(Me),
          ...C(pn),
          ...C(we),
          ...C(ot),
          ...C(vt),
          ...C(Et),
          ...C(Tt),
          ...C(_t),
          ...C(Ke),
          ...C(ut),
          ...C(Be),
          ...C(ve),
          ...C(Fe),
          ...C(nt),
          ...C(Ae),
          ...C(Xe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = pe(() => S.get(Yn(ne(t.pathVariables, `qxU2rE4Cw`)), n, r).readMaybeAsync(), t);
          return fe(
            [
              async () => {
                let [e] = (await i) ?? [];
                return pe(() => S.get(Bn(e?.id), n, r).preload(), t);
              },
              () => D(q, {}, t),
            ],
            t
          );
        },
      }),
      ($n = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerqxU2rE4Cw`,
            slots: [],
            annotations: {
              framerColorSyntax: `true`,
              framerResponsiveScreen: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicHeight: `3656`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"BdGnZMwdT":{"layout":["fixed","auto"]},"h14NNOcGZ":{"layout":["fixed","auto"]},"ZJnmLbwOl":{"layout":["fixed","auto"]}}}`,
              framerScrollSections: `false`,
              framerComponentViewportWidth: `true`,
              framerAutoSizeImages: `true`,
              framerIntrinsicWidth: `1440`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
er();
export { $n as __FramerMetadata__, $ as default, En as queryParamNames };
//# sourceMappingURL=_Zl8HByCpBU9nKzRdIsHAyLmlJd_bgDZnOmJ-e0r4G8.CDH49uyy.mjs.map
