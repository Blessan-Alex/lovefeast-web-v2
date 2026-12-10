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
import { T as g, i as _, o as ee, t as te } from "./motion.7CMlxStm.mjs";
import {
  $ as ne,
  B as v,
  C as y,
  Ct as b,
  D as re,
  Et as x,
  K as S,
  N as C,
  Nt as ie,
  O as ae,
  Ot as w,
  St as oe,
  T,
  V as E,
  a as D,
  b as se,
  bt as ce,
  f as le,
  ft as ue,
  g as de,
  gt as fe,
  h as O,
  i as k,
  j as A,
  jt as pe,
  k as j,
  kt as me,
  m as he,
  mt as ge,
  n as _e,
  nt as ve,
  o as M,
  ut as ye,
  vt as be,
  w as N,
  x as P,
  xt as xe,
  z as F,
} from "./framer.BN-HHr3n.mjs";
import {
  A as Se,
  C as I,
  M as Ce,
  S as we,
  _ as Te,
  a as Ee,
  b as De,
  c as Oe,
  d as ke,
  f as Ae,
  g as je,
  h as Me,
  i as Ne,
  j as Pe,
  k as Fe,
  l as Ie,
  m as Le,
  o as Re,
  p as ze,
  r as Be,
  s as Ve,
  u as He,
  v as Ue,
  w as We,
  x as Ge,
  y as Ke,
} from "./toplevel-deps.CskXM9Ge.mjs";
import { n as qe, t as L } from "./L7kYBa4ab.BPFTor_e.mjs";
import { a as Je, r as Ye } from "./hJxcFKCHH.BdfnwMBi.mjs";
import { i as Xe, n as Ze, r as Qe, t as $e } from "./F8CHa2KsS.De-3Oo4B.mjs";
import { i as et, n as tt, r as nt, t as rt } from "./nCpnKp6At.tuSqbe4P.mjs";
import { i as it, n as at, r as ot, t as st } from "./Y7k8qwQQa.BaQKpeTg.mjs";
import { n as ct, r as lt } from "./augiA20Il.DQ0YMUYn.mjs";
var ut, dt, ft, pt, mt, ht, R;
function gt() {
  return (gt = e(() => {
    (p(),
      S(),
      m(),
      (ut = `var(--framer-icon-mask)`),
      (dt = /*#__PURE__*/ f(function (e, t) {
        return /*#__PURE__*/ d(`svg`, { ...e, ref: t, children: e.children });
      })),
      (ft = g.create(dt)),
      (pt = /*#__PURE__*/ f((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ d(ft, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ d(`svg`, { ...a, ref: t, children: i });
      })),
      (mt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 0 7 C 0 8.1 0.9 9 2 9 L 6 9 C 7.105 9 8 8.105 8 7 L 8 0" fill="transparent" height="9px" id="aYxagfPyW" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(3 2)" width="8px"/><path d="M 0 0 L 0 20" fill="transparent" height="20px" id="vFwMyDB2j" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7 2)" width="1px"/><path d="M 5 13 L 5 0 C 2.239 0 0 2.239 0 5 L 0 11 C 0 12.1 0.9 13 2 13 Z M 5 13 L 5 20" fill="transparent" height="20px" id="bzxxi5TOA" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(16 2)" width="5px"/></svg>`),
      (ht = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (R = x(
        /* @__PURE__ */ f(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = ht(e),
            l = b(`4271046180`, mt);
          return /*#__PURE__*/ d(pt, {
            ...c,
            className: A(`framer-egrbN`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ d(`use`, { href: l }),
          });
        }),
        [
          `.framer-egrbN { -webkit-mask: ${ut}; aspect-ratio: 1; display: block; mask: ${ut}; width: 24px; }`,
        ],
        `framer-egrbN`
      )),
      (R.displayName = `Utensils`),
      j(R, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: M.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: M.Number,
        },
      }));
  }))();
}
var _t, vt, yt, bt, xt, St, z;
function Ct() {
  return (Ct = e(() => {
    (p(),
      S(),
      m(),
      (_t = `var(--framer-icon-mask)`),
      (vt = /*#__PURE__*/ f(function (e, t) {
        return /*#__PURE__*/ d(`svg`, { ...e, ref: t, children: e.children });
      })),
      (yt = g.create(vt)),
      (bt = /*#__PURE__*/ f((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ d(yt, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ d(`svg`, { ...a, ref: t, children: i });
      })),
      (xt = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 10 L 0 2 C 0 0.895 0.895 0 2 0 L 18 0 C 19.105 0 20 0.895 20 2 L 20 10" fill="transparent" height="10px" id="mic8jx7sw" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 10)" width="20px"/><path d="M 0 6 L 0 2 C 0 0.895 0.895 0 2 0 L 14 0 C 15.105 0 16 0.895 16 2 L 16 6" fill="transparent" height="6px" id="VehZj63XC" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(4 4)" width="16px"/><path d="M 0 0 L 0 6" fill="transparent" height="6px" id="mt9ECrTYC" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(12 4)" width="1px"/><path d="M 0 0 L 20 0" fill="transparent" height="1px" id="TzeUJzaW4" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 18)" width="20px"/></svg>`),
      (St = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (z = x(
        /* @__PURE__ */ f(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = St(e),
            l = b(`399443762`, xt);
          return /*#__PURE__*/ d(bt, {
            ...c,
            className: A(`framer-7i0hU`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ d(`use`, { href: l }),
          });
        }),
        [
          `.framer-7i0hU { -webkit-mask: ${_t}; aspect-ratio: 1; display: block; mask: ${_t}; width: 24px; }`,
        ],
        `framer-7i0hU`
      )),
      (z.displayName = `Bed Double`),
      j(z, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: M.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: M.Number,
        },
      }));
  }))();
}
var wt, Tt, Et, Dt, Ot, kt, B;
function At() {
  return (At = e(() => {
    (p(),
      S(),
      m(),
      (wt = `var(--framer-icon-mask)`),
      (Tt = /*#__PURE__*/ f(function (e, t) {
        return /*#__PURE__*/ d(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Et = g.create(Tt)),
      (Dt = /*#__PURE__*/ f((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ d(Et, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ d(`svg`, { ...a, ref: t, children: i });
      })),
      (Ot = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 8.48 0 L 6.676 5.411 C 6.477 6.008 6.008 6.477 5.411 6.676 L 0 8.48 L 1.804 3.069 C 2.003 2.472 2.472 2.003 3.069 1.804 Z" fill="transparent" height="8.479999999999999px" id="MAprguYhy" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(7.76 7.76)" width="8.479999999999999px"/><path d="M 0 10 C 0 4.477 4.477 0 10 0 C 15.523 0 20 4.477 20 10 C 20 15.523 15.523 20 10 20 C 4.477 20 0 15.523 0 10 Z" fill="transparent" height="20px" id="Bwk9FXuVD" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(2 2)" width="20px"/></svg>`),
      (kt = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (B = x(
        /* @__PURE__ */ f(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = kt(e),
            l = b(`2483705399`, Ot);
          return /*#__PURE__*/ d(Dt, {
            ...c,
            className: A(`framer-i3NGH`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ d(`use`, { href: l }),
          });
        }),
        [
          `.framer-i3NGH { -webkit-mask: ${wt}; aspect-ratio: 1; display: block; mask: ${wt}; width: 24px; }`,
        ],
        `framer-i3NGH`
      )),
      (B.displayName = `Compass`),
      j(B, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: M.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: M.Number,
        },
      }));
  }))();
}
var jt, Mt, Nt, Pt, Ft, It, V;
function Lt() {
  return (Lt = e(() => {
    (p(),
      S(),
      m(),
      (jt = `var(--framer-icon-mask)`),
      (Mt = /*#__PURE__*/ f(function (e, t) {
        return /*#__PURE__*/ d(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Nt = g.create(Mt)),
      (Pt = /*#__PURE__*/ f((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ d(Nt, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ d(`svg`, { ...a, ref: t, children: i });
      })),
      (Ft = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0 L 0 3.9 C 0 6.109 1.791 7.9 4 7.9 C 6.209 7.9 8 6.109 8 3.9 L 8 0" fill="transparent" height="7.9px" id="mTcRPxr1n" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(8 3.1)" width="8px"/><path d="M 1 1 L 0 0" fill="transparent" height="1px" id="NLTA9LuTL" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(8 14)" width="1px"/><path d="M 0 1 L 1 0" fill="transparent" height="1px" id="jw55vfwe8" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(15 14)" width="1px"/><path d="M 5 17 C 2.2 17 0 14.8 0 12 L 0 8 C 0 3.582 3.582 0 8 0 C 12.418 0 16 3.582 16 8 L 16 12 C 16 14.8 13.8 17 11 17 Z" fill="transparent" height="17px" id="Pzy0Xtz59" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(4 2)" width="16px"/><path d="M 2 0 L 0 3" fill="transparent" height="3px" id="toupfbbbU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(6 19)" width="2px"/><path d="M 0 0 L 2 3" fill="transparent" height="3px" id="sY9LIhIza" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--js9iwy, 2)" stroke="var(--1m973uw, rgb(0,0,0))" transform="translate(16 19)" width="2px"/></svg>`),
      (It = ({ color: e, height: t, id: n, width: r, width1: i, ...a }) => ({
        ...a,
        JEeZYcamG: i ?? a.JEeZYcamG ?? 2,
        P_DcoRcrY: e ?? a.P_DcoRcrY ?? `rgb(0, 0, 0)`,
      })),
      (V = x(
        /* @__PURE__ */ f(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              P_DcoRcrY: o,
              JEeZYcamG: s,
              ...c
            } = It(e),
            l = b(`1185403131`, Ft);
          return /*#__PURE__*/ d(Pt, {
            ...c,
            className: A(`framer-uKssN`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m973uw": o, "--js9iwy": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ d(`use`, { href: l }),
          });
        }),
        [
          `.framer-uKssN { -webkit-mask: ${jt}; aspect-ratio: 1; display: block; mask: ${jt}; width: 24px; }`,
        ],
        `framer-uKssN`
      )),
      (V.displayName = `Train Front`),
      j(V, {
        P_DcoRcrY: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: M.Color },
        JEeZYcamG: {
          defaultValue: 2,
          displayStepper: !0,
          hidden: !1,
          max: 16,
          min: 1,
          title: `Width`,
          type: M.Number,
        },
      }));
  }))();
}
function Rt(e) {
  return e ? (typeof e == `string` ? e : e.src || ``) : ``;
}
function zt(e) {
  let { size: t, radius: n, distance: r, life: i, style: o } = e,
    c = [1, 2, 3, 4, 5, 6, 7, 8].map((t) => e[`image` + t]),
    l = s(null),
    u = ie.current() === ie.canvas,
    f = c.map(Rt).filter(Boolean),
    p = f.join(`|`);
  return (
    h(() => {
      if (u || !l.current || !f.length) return;
      let e = l.current,
        o =
          e.parentElement && e.parentElement.parentElement
            ? e.parentElement.parentElement
            : e.parentElement;
      if (!o) return;
      try {
        if (
          !a.matchMedia(`(pointer: fine)`).matches ||
          a.matchMedia(`(prefers-reduced-motion: reduce)`).matches
        )
          return;
      } catch {}
      f.forEach((e) => {
        let t = new Image();
        t.src = e;
      });
      let s = { x: -9999, y: -9999 },
        c = 0,
        d = (a) => {
          let o = e.getBoundingClientRect(),
            l = a.clientX - o.left,
            u = a.clientY - o.top;
          if (l < 0 || u < 0 || l > o.width || u > o.height) return;
          let d = l - s.x,
            p = u - s.y;
          if (d * d + p * p < r * r) return;
          s = { x: l, y: u };
          let m = document.createElement(`img`);
          ((m.src = f[c % f.length]), (m.alt = ``), (m.draggable = !1));
          let h = ((c * 37) % 17) - 8;
          (c++,
            Object.assign(m.style, {
              position: `absolute`,
              left: `${l}px`,
              top: `${u}px`,
              width: `${t}px`,
              height: `${Math.round(t * 1.25)}px`,
              objectFit: `cover`,
              borderRadius: `${n}px`,
              pointerEvents: `none`,
              boxShadow: `0 18px 50px rgba(0,0,0,0.28)`,
              willChange: `transform, opacity`,
            }),
            e.appendChild(m));
          let g = Math.max(-40, Math.min(40, d * 0.6)),
            _ = m.animate(
              [
                { transform: `translate(-50%, -50%) scale(0.55) rotate(${h - 6}deg)`, opacity: 0 },
                {
                  transform: `translate(-50%, -50%) scale(1) rotate(${h}deg)`,
                  opacity: 1,
                  offset: 0.18,
                },
                {
                  transform: `translate(calc(-50% + ${g}px), -58%) scale(1) rotate(${h}deg)`,
                  opacity: 1,
                  offset: 0.7,
                },
                {
                  transform: `translate(calc(-50% + ${g * 1.3}px), -64%) scale(0.92) rotate(${h + 3}deg)`,
                  opacity: 0,
                },
              ],
              { duration: i * 1e3, easing: `cubic-bezier(0.22, 1, 0.36, 1)`, fill: `forwards` }
            );
          _.onfinish = () => m.remove();
        };
      return (o.addEventListener(`pointermove`, d), () => o.removeEventListener(`pointermove`, d));
    }, [u, p, t, n, r, i]),
    /*#__PURE__*/ d(`div`, {
      ref: l,
      style: {
        ...o,
        position: `relative`,
        width: `100%`,
        height: `100%`,
        overflow: `hidden`,
        pointerEvents: `none`,
      },
    })
  );
}
function Bt() {
  return (Bt = e(() => {
    (r(),
      p(),
      m(),
      S(),
      (zt.defaultProps = { size: 170, radius: 18, distance: 110, life: 1.5 }),
      j(zt, {
        image1: { type: M.ResponsiveImage, title: `Image 1` },
        image2: { type: M.ResponsiveImage, title: `Image 2` },
        image3: { type: M.ResponsiveImage, title: `Image 3` },
        image4: { type: M.ResponsiveImage, title: `Image 4` },
        image5: { type: M.ResponsiveImage, title: `Image 5` },
        image6: { type: M.ResponsiveImage, title: `Image 6` },
        image7: { type: M.ResponsiveImage, title: `Image 7` },
        image8: { type: M.ResponsiveImage, title: `Image 8` },
        size: { type: M.Number, title: `Size`, min: 60, max: 400, defaultValue: 170 },
        radius: { type: M.Number, title: `Radius`, min: 0, max: 60, defaultValue: 18 },
        distance: { type: M.Number, title: `Spacing`, min: 30, max: 400, defaultValue: 110 },
        life: { type: M.Number, title: `Life (s)`, min: 0.5, max: 4, step: 0.1, defaultValue: 1.5 },
      }));
  }))();
}
function H(e) {
  let {
      text: t,
      font: n,
      sizeDesktop: r,
      sizeTablet: i,
      sizePhone: c,
      lineHeight: f,
      letterSpacing: p,
      color: m,
      dimColor: g,
      start: _,
      end: ee,
      tag: te,
      style: ne,
    } = e,
    v = s(null),
    [y, b] = o(r),
    [re, x] = o(-1),
    S = ie.current() === ie.canvas,
    C = l(
      () =>
        String(t || ``)
          .split(/\s+/)
          .filter(Boolean),
      [t]
    ),
    ae = l(() => C.reduce((e, t) => e + t.length, 0), [C]);
  h(() => {
    if (S || !v.current) return;
    let e = v.current,
      t = new ResizeObserver(() => {
        let e = a.innerWidth;
        b(e >= 1200 ? r : e >= 810 ? i : c);
      });
    t.observe(document.documentElement);
    let n = !1;
    try {
      n = a.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    } catch {}
    if (n) return () => t.disconnect();
    let o = 0,
      s = () => {
        o = 0;
        let t = e.getBoundingClientRect(),
          n = a.innerHeight,
          r = n * _,
          i = n * ee,
          s = (r - t.top) / Math.max(1, r - i + t.height);
        x(Math.round(Math.min(1, Math.max(0, s)) * ae));
      },
      l = () => {
        o ||= requestAnimationFrame(s);
      };
    return (
      s(),
      a.addEventListener(`scroll`, l, { passive: !0 }),
      a.addEventListener(`resize`, l),
      () => {
        (t.disconnect(),
          a.removeEventListener(`scroll`, l),
          a.removeEventListener(`resize`, l),
          o && cancelAnimationFrame(o));
      }
    );
  }, [S, ae, _, ee, r, i, c]);
  let w = te || `p`,
    oe = 0;
  return /*#__PURE__*/ d(w, {
    ref: v,
    "aria-label": t,
    style: {
      ...ne,
      ...n,
      margin: 0,
      fontSize: y,
      lineHeight: f,
      letterSpacing: `${p}em`,
      color: g,
      textWrap: `balance`,
    },
    children: C.map((e, t) =>
      /*#__PURE__*/ u(
        `span`,
        {
          "aria-hidden": `true`,
          style: { display: `inline-block`, whiteSpace: `pre` },
          children: [
            e.split(``).map((e, t) => {
              let n = oe++;
              return /*#__PURE__*/ d(
                `span`,
                {
                  style: { color: re < 0 || n < re ? m : g, transition: `color 0.35s ease` },
                  children: e,
                },
                t
              );
            }),
            t < C.length - 1 ? ` ` : ``,
          ],
        },
        t
      )
    ),
  });
}
function Vt() {
  return (Vt = e(() => {
    (r(),
      p(),
      m(),
      S(),
      (H.defaultProps = {
        text: `Twelve routes. Eight countries. Never more than twelve travelers, and always a guide who calls the place home.`,
        sizeDesktop: 56,
        sizeTablet: 42,
        sizePhone: 30,
        lineHeight: 1.12,
        letterSpacing: -0.03,
        color: `#211D16`,
        dimColor: `rgba(33, 29, 22, 0.22)`,
        start: 0.85,
        end: 0.45,
        tag: `p`,
      }),
      j(H, {
        text: { type: M.String, title: `Text`, displayTextArea: !0 },
        font: { type: M.Font, title: `Font`, controls: `basic` },
        sizeDesktop: { type: M.Number, title: `Size desktop`, min: 16, max: 160, defaultValue: 56 },
        sizeTablet: { type: M.Number, title: `Size tablet`, min: 14, max: 120, defaultValue: 42 },
        sizePhone: { type: M.Number, title: `Size phone`, min: 12, max: 80, defaultValue: 30 },
        lineHeight: {
          type: M.Number,
          title: `Line height`,
          min: 0.9,
          max: 2,
          step: 0.01,
          defaultValue: 1.12,
        },
        letterSpacing: {
          type: M.Number,
          title: `Letter`,
          min: -0.1,
          max: 0.2,
          step: 0.005,
          defaultValue: -0.03,
        },
        color: { type: M.Color, title: `Filled`, defaultValue: `#211D16` },
        dimColor: { type: M.Color, title: `Dim`, defaultValue: `rgba(33, 29, 22, 0.22)` },
        start: {
          type: M.Number,
          title: `Start (vh)`,
          min: 0.3,
          max: 1,
          step: 0.05,
          defaultValue: 0.85,
        },
        end: {
          type: M.Number,
          title: `End (vh)`,
          min: 0,
          max: 0.9,
          step: 0.05,
          defaultValue: 0.45,
        },
        tag: { type: M.Enum, title: `Tag`, options: [`p`, `h2`, `h3`], defaultValue: `p` },
      }));
  }))();
}
function U(e, t) {
  for (; t;) {
    let n = Wt[t.id];
    if (n && n.status === `fulfilled`) {
      let t = n.read()[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function Ht(e) {
  let t = [];
  for (; e;) {
    let n = Wt[e.id];
    if (n) {
      let e = n.preload();
      e && t.push(e);
    }
    e = e.fallback;
  }
  if (t.length > 0) return Promise.all(t);
}
function Ut(e) {
  let t = Ht(e);
  if (t) throw t;
}
var Wt;
function Gt() {
  return (Gt = e(() => {
    (S(), (Wt = { QcuJV1_G9: new O(() => import("./augiA20Il-0.tE99Gr9A.mjs")) }));
  }))();
}
var W,
  Kt,
  qt,
  G,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  K,
  q,
  J,
  Cn,
  Y,
  X,
  wn,
  Tn,
  En,
  Dn,
  Z,
  On,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Q,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  $,
  zn;
function Bn() {
  return (Bn = e(() => {
    (p(),
      S(),
      te(),
      m(),
      gt(),
      Ct(),
      At(),
      Lt(),
      qe(),
      We(),
      Bt(),
      Vt(),
      Ye(),
      we(),
      Ce(),
      Xe(),
      Ue(),
      et(),
      Le(),
      He(),
      Re(),
      it(),
      Gt(),
      ct(),
      (W = me(g.div)),
      (Kt = F(I)),
      (qt = F(H)),
      (G = w(g.div)),
      (Jt = F(B)),
      (Yt = F(z)),
      (Xt = F(V)),
      (Zt = F(R)),
      (Qt = w(g.div)),
      ($t = pe(Qt)),
      (en = F(L)),
      (tn = F(zt)),
      (nn = w(he)),
      (rn = {
        atVUiphf6: `(max-width: 809.98px)`,
        bML4dLXxC: `(min-width: 810px) and (max-width: 1199.98px)`,
        WQLkyLRf1: `(min-width: 1440px)`,
        YRDk2gnei: `(min-width: 1200px) and (max-width: 1439.98px)`,
      }),
      (an = [`destination`, `style`]),
      (on = `framer-Hxu5t`),
      (sn = {
        atVUiphf6: `framer-v-ko5moy`,
        bML4dLXxC: `framer-v-mn4emp`,
        WQLkyLRf1: `framer-v-72rtr7`,
        YRDk2gnei: `framer-v-17dxc9`,
      }),
      (cn = (e, t, n) => (e && t ? `position` : n)),
      (ln = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 0.1, mass: 1, stiffness: 150, type: `spring` },
        x: 0,
        y: 0,
      }),
      (un = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 150,
      }),
      (dn = (e, t) => `translateY(-50%) ${t}`),
      (fn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 0.4, mass: 1, stiffness: 150, type: `spring` },
        x: 0,
        y: 0,
      }),
      (pn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 150,
        y: 0,
      }),
      (mn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 0.2, mass: 1, stiffness: 150, type: `spring` },
        x: 0,
        y: 0,
      }),
      (hn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 40,
        y: 0,
      }),
      (gn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 1, ease: [0.44, 0, 0.29, 1], type: `tween` },
        x: 0,
        y: 0,
      }),
      (_n = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 630,
      }),
      (vn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { bounce: 0.2, delay: 0.3, duration: 0.5, type: `spring` },
        x: 0,
        y: 0,
      }),
      (yn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: -40,
        y: 0,
      }),
      (bn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 30, delay: 0.6, mass: 1, stiffness: 150, type: `spring` },
        x: 0,
        y: 0,
      }),
      (xn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 1.5, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` },
        x: 0,
        y: 0,
      }),
      (Sn = {
        opacity: 0.001,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 18,
      }),
      (K = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (q = {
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
      (J = { delay: 0, duration: 0.9, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Cn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: J,
        x: 0,
        y: 26,
      }),
      (Y = {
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
      (X = {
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
      (wn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: J,
        x: 0,
        y: 22,
      }),
      (Tn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 36,
      }),
      (En = { delay: 0, duration: 1.1, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Dn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: En,
        x: 0,
        y: 36,
      }),
      (Z = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (On = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { delay: 0, duration: 0.5, ease: [0.22, 1, 0.36, 1], type: `tween` },
      }),
      (kn = () => ({
        from: { alias: `bH1_8lQZT`, data: Je, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        select: [
          { collection: `bH1_8lQZT`, name: `Ou40qAU_1`, type: `Identifier` },
          { collection: `bH1_8lQZT`, name: `Xz6U7caFY`, type: `Identifier` },
          { collection: `bH1_8lQZT`, name: `kcezysoft`, type: `Identifier` },
          { collection: `bH1_8lQZT`, name: `mHsHdLBBU`, type: `Identifier` },
          { collection: `bH1_8lQZT`, name: `id`, type: `Identifier` },
        ],
      })),
      (An = ({ query: e, pageSize: t, children: n }) => n(xe(e))),
      (jn = {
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
      (Mn = { delay: 0, duration: 1.2, ease: [0.16, 1, 0.3, 1], type: `tween` }),
      (Nn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 0.97,
        skewX: 0,
        skewY: 0,
        transition: Mn,
        x: 0,
        y: 0,
      }),
      (Q = (e, t) => {
        if (e && typeof e == `object`) return { ...e, alt: t };
      }),
      (Pn = { Desktop: `WQLkyLRf1`, Laptop: `YRDk2gnei`, Phone: `atVUiphf6`, Tablet: `bML4dLXxC` }),
      (Fn = ({ value: e }) =>
        fe()
          ? null
          : /*#__PURE__*/ d(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (In = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Pn[r.variant] ?? r.variant ?? `WQLkyLRf1`,
      })),
      (Ln = /*#__PURE__*/ f(function (e, r) {
        let a = s(null),
          o = r ?? a;
        n();
        let { activeLocale: f, contentLocale: p, setLocale: m } = be(),
          h = ye(),
          { style: te, className: ne, layoutId: v, variant: b, ...x } = In(e),
          S = l(() => lt({}, p), [p]);
        ce(S);
        let [C, ie] = ge(b, rn, !1),
          ae = A(on, Ve, Ke, Fe, ke, $e, rt, Me, st, Be),
          w = t(le)?.isLayoutTemplate,
          fe = !!t(ee)?.transition?.layout,
          O = cn(w, fe);
        return (
          Ut(f),
          oe(),
          ue({}),
          /*#__PURE__*/ d(le.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: Pn,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: sn,
            },
            children: /*#__PURE__*/ u(_, {
              id: v ?? `augiA20Il`,
              children: [
                /*#__PURE__*/ d(Fn, {
                  value: `html body { background: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); }`,
                }),
                /*#__PURE__*/ u(g.div, {
                  ...x,
                  className: A(ae, `framer-72rtr7`, ne),
                  ref: o,
                  style: { ...te },
                  children: [
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-e5fcv`,
                      "data-framer-name": `Hero`,
                      layout: O,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1i2a23t`,
                        "data-framer-name": `Photo Panel`,
                        children: [
                          /*#__PURE__*/ d(W, {
                            animate: ln,
                            className: `framer-1fcpg9w`,
                            "data-framer-appear-id": `1fcpg9w`,
                            "data-framer-name": `Field`,
                            initial: un,
                            optimized: !0,
                            children: /*#__PURE__*/ d(T, {
                              className: `framer-dy26b9`,
                              "data-framer-name": `Field`,
                              requiresOverflowVisible: !1,
                              svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2078 472" overflow="visible"><path d="M 1039 0 C 1612.824 0 2078 105.661 2078 236 C 2078 366.339 1612.824 472 1039 472 C 465.176 472 0 366.339 0 236 C 0 105.661 465.176 0 1039 0 Z" fill="rgb(55, 136, 89)"></path></svg>`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-f8wfhf`,
                            "data-framer-name": `TITLE`,
                            children: [
                              /*#__PURE__*/ d(W, {
                                animate: fn,
                                className: `framer-ea0hvx`,
                                "data-framer-appear-id": `ea0hvx`,
                                "data-framer-name": `IS`,
                                initial: pn,
                                optimized: !0,
                                transformTemplate: dn,
                                children: /*#__PURE__*/ d(T, {
                                  className: `framer-zzsixn`,
                                  "data-framer-name": `is`,
                                  opacity: 1,
                                  svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 80.385 110"><path d="M 12.705 16.568 C 17.28 16.568 20.989 12.859 20.989 8.284 C 20.989 3.709 17.28 0 12.705 0 C 8.13 0 4.421 3.709 4.421 8.284 C 4.421 12.859 8.13 16.568 12.705 16.568 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 72.426 51.336 C 68.187 47.698 63.491 45.616 58.016 43.721 L 59.167 34.946 C 59.819 29.996 59.497 25.156 57.669 20.57 C 54.869 13.615 47.27 11.093 40.679 14.833 C 35.492 18.675 33.004 25.08 33.994 31.697 C 35.128 39.388 39.892 45.489 46.872 49.255 C 44.985 59.899 42.21 70.408 37.48 80.232 C 36.346 82.61 34.535 84.488 32.987 86.392 C 30.279 88.787 27.36 90.031 23.798 89.548 C 21.132 89.185 17.401 87.179 16.233 84.235 L 20.963 62.827 C 22.74 54.788 23.595 42.333 19.322 35.657 C 16.69 31.553 11.596 30.673 7.611 33.812 C 5.622 35.386 4.142 37.857 3.211 40.429 C -2.128 55.296 -0.758 73.091 6.976 86.815 L 3.304 105.558 C 2.915 107.529 4.412 109.213 6.037 109.56 C 7.484 109.865 9.362 109.34 9.972 107.622 C 11.469 103.256 12.248 98.958 13.602 94.177 C 20.422 99.694 29.628 99.677 36.676 94.761 C 41.66 91.292 44.935 86.485 47.473 80.926 C 51.492 72.16 54.09 63.157 55.952 53.468 C 59.387 54.932 62.509 56.447 65.471 58.791 C 70.184 62.497 71.495 69.765 67.299 74.242 C 64.955 76.746 61.282 76.458 58.194 76.458 C 54.869 76.458 53.024 79.665 53.574 82.466 C 54.141 85.352 56.366 87.12 59.548 87.052 C 65.725 86.9 71.935 85.022 75.811 79.995 C 82.656 71.136 80.845 58.537 72.426 51.336 Z M 10.276 71.635 C 7.975 62.861 7.975 49.102 12.73 41.58 C 15.006 50.422 12.434 62.167 10.276 71.635 Z M 49.758 31.714 L 48.988 38.458 C 46.745 36.833 45.612 34.963 44.588 32.628 C 42.506 27.915 45.028 23.041 47.219 23.058 C 47.727 23.058 48.277 23.498 48.607 24.082 C 49.614 26.51 50.071 29.048 49.758 31.714 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path></svg>`,
                                  svgContentId: 9702874342,
                                  withExternalLayout: !0,
                                }),
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1llk1w4`,
                                "data-framer-name": `GOD`,
                                children: [
                                  /*#__PURE__*/ d(W, {
                                    animate: mn,
                                    className: `framer-77up55`,
                                    "data-framer-appear-id": `77up55`,
                                    "data-framer-name": `G`,
                                    initial: hn,
                                    optimized: !0,
                                    children: /*#__PURE__*/ d(T, {
                                      className: `framer-1eh8vqm`,
                                      "data-framer-name": `G`,
                                      opacity: 1,
                                      svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 153.5 170"><path d="M 152.521 88.419 C 153.347 96.871 153.088 105.411 152.165 113.847 C 151.315 121.61 147.567 128.879 144.021 135.752 C 140.929 141.743 136.112 146.195 131.134 150.696 C 126.616 154.792 121.492 158.168 115.947 160.702 L 109.09 163.843 C 104.897 165.753 100.234 167.146 95.725 167.785 L 90.05 168.587 C 66.218 171.97 37.351 163.276 21.233 145.531 C 15.291 138.982 10.361 131.753 6.888 123.504 C 3.925 116.502 1.222 106.585 0.444 98.927 C -1.094 83.716 0.274 68.602 5.172 54.25 C 10.709 38.035 21.233 24.896 35.885 16.121 C 39.075 14.211 42.014 12.251 45.454 10.827 L 50.182 8.876 C 55.994 6.488 62.033 4.682 68.21 3.492 L 73.439 2.489 L 81.372 1.299 C 94.43 -0.652 107.253 -0.126 120.553 1.056 C 121.363 1.129 122.002 1.792 122.043 2.602 L 122.609 12.632 L 123.783 42.293 L 123.589 46.729 C 123.548 47.668 122.723 48.372 121.775 48.283 C 111.665 47.231 101.918 47.053 91.815 47.701 C 77.268 48.648 62.017 52.104 51.963 62.766 C 48.708 66.222 46.547 70.124 45.656 74.803 C 43.535 85.918 44.936 92.159 48.903 102.635 L 50.886 106.188 C 58.058 119.036 76.402 125.771 90.366 124.095 C 99.109 123.035 105.601 117.522 107.285 108.504 C 105.982 107.969 104.355 107.783 102.614 107.953 L 81.105 105.727 C 80.191 105.63 79.503 104.877 79.486 103.962 L 78.895 75.289 C 78.871 74.318 79.624 73.508 80.604 73.451 L 133.319 70.545 L 147.138 69.655 C 147.955 69.598 148.716 70.1 148.975 70.885 C 150.813 76.568 151.946 82.478 152.521 88.419 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path></svg>`,
                                      svgContentId: 12819179714,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(W, {
                                    animate: gn,
                                    className: `framer-amta2z`,
                                    "data-framer-appear-id": `amta2z`,
                                    "data-framer-name": `Sun`,
                                    initial: _n,
                                    optimized: !0,
                                    children: /*#__PURE__*/ d(T, {
                                      className: `framer-ihki01`,
                                      "data-framer-name": `Sun`,
                                      fill: `rgba(0,0,0,1)`,
                                      intrinsicHeight: 302,
                                      intrinsicWidth: 304,
                                      svg: `<svg width="304" height="302" viewBox="0 0 304 302" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M303.66 148.76C303.66 176.5 296.74 203.03 283.77 225.43C270.4 248.54 250.42 267.59 227.3 280.96C204.9 293.93 178.72 301.02 150.98 301.02C123.24 301.02 96.2 295.41 73.8 282.45C50.68 269.08 31.73 248.44 18.36 225.33C5.4 202.93 0 176.5 0 148.76C0 121.02 3.82 93.6901 16.78 71.2801C30.15 48.1701 52.28 31.2001 75.39 17.8301C95.29 6.3101 120.11 2.1401 142.93 0.500104C149.25 0.0501035 155.58 -0.129896 161.91 0.100104C185.35 0.960104 205.77 7.3301 225.91 18.9801C249.02 32.3501 270.82 48.7501 284.19 71.8601C297.15 94.2601 303.66 121.02 303.66 148.76Z" fill="#FEC62C"/>
</svg>
`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(W, {
                                    animate: vn,
                                    className: `framer-14bgw2o`,
                                    "data-framer-appear-id": `14bgw2o`,
                                    "data-framer-name": `D`,
                                    initial: yn,
                                    optimized: !0,
                                    children: /*#__PURE__*/ d(T, {
                                      className: `framer-ttcsyn`,
                                      "data-framer-name": `D`,
                                      opacity: 1,
                                      svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 135 174"><path d="M 130.945 61.242 C 126.571 47.249 118.334 35.37 106.78 26.263 C 95.495 17.384 82.786 10.953 68.907 7.465 L 58.89 4.944 L 52.051 3.383 C 52.051 3.383 28.838 0.529 28.643 0.505 C 24.382 -0.024 16.617 -0.983 14.015 2.887 C 11.511 6.603 12.438 14.563 12.08 18.84 C 11.538 25.377 10.996 31.914 10.454 38.451 C 8.28 64.579 6.109 90.706 3.941 116.833 C 2.64 132.436 0.925 148.08 0.047 163.715 C -0.433 172.001 4.592 170.895 11.983 171.797 C 19.65 172.732 27.366 173.261 35.091 173.513 C 44.067 173.798 52.653 172.212 61.483 170.83 C 73.281 168.976 84.388 165.797 95.047 160.626 C 113.748 151.568 126.937 135.501 131.791 115.239 C 135.864 98.213 136.198 78.065 130.945 61.242 Z M 76.509 112.231 C 72.956 115.369 68.809 117.711 64.549 119.768 C 62.605 120.711 60.703 121.606 58.857 122.711 C 57.637 123.435 56.125 123.882 54.629 124.281 C 53.67 124.533 52.71 124.76 51.832 125.029 C 50.539 125.427 48.62 126.021 48.718 124.069 C 48.767 123.216 48.783 122.354 48.807 121.5 C 48.848 120.362 48.889 119.223 48.937 118.085 L 49.645 107.117 L 50.523 91.131 L 51.417 75.178 L 51.921 66.918 L 52.556 55.087 C 52.588 54.542 53.117 54.168 53.637 54.307 L 61.191 56.421 C 68.809 58.559 74.655 63.494 79.802 69.536 C 84.86 75.455 86.876 82.805 86.941 90.798 C 87.014 99.083 82.811 106.677 76.509 112.231 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path></svg>`,
                                      svgContentId: 11456583299,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(W, {
                                animate: bn,
                                className: `framer-1amwogo`,
                                "data-framer-appear-id": `1amwogo`,
                                "data-framer-name": `SIMPLE`,
                                initial: un,
                                optimized: !0,
                                children: /*#__PURE__*/ d(T, {
                                  className: `framer-oeyw7i`,
                                  "data-framer-name": `SIMPLE`,
                                  opacity: 1,
                                  svg: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 627.67 193"><path d="M 16.705 166.107 C 11.88 160.753 8.599 155.114 5.637 148.795 C -0.212 136.326 -1.462 122.665 1.668 109.188 C 4.37 97.541 10.218 86.968 19.054 79.148 C 28.369 70.907 41.073 67.249 53.333 69.414 C 59.492 70.496 65.366 72.997 70.46 76.622 C 74.294 79.349 73.17 80.364 70.594 83.805 C 68.538 86.549 66.499 89.385 63.864 91.625 C 61.724 93.446 61.64 92.297 59.442 90.77 C 57.956 89.737 56.354 88.865 54.675 88.193 C 48.139 85.559 40.763 86.154 34.713 89.763 C 29.812 92.683 25.977 97.055 23.158 102.182 C 15.664 115.843 15.958 132.357 24.081 145.85 C 32.766 160.275 47.451 170.42 63.914 173.843 C 81.788 177.552 99.703 171.536 111.409 157.741 C 118.491 149.391 121.78 138.776 120.471 127.817 C 118.6 112.1 110.377 98.347 101.834 85.256 C 97.781 79.047 94.156 73.013 91.647 65.982 C 86.352 51.095 87.275 34.883 94.702 20.945 C 99.25 12.403 106.282 5.581 115.319 2.216 C 126.622 -1.996 138.739 -0.117 148.272 7.117 C 151.57 9.617 154.498 12.722 156.923 16.062 C 158.182 17.807 159.239 19.754 160.288 21.625 C 161.295 23.412 162.579 26.056 160.33 27.524 C 159.256 28.229 158.283 29.085 157.158 29.706 C 155.757 30.478 154.314 31.183 152.904 31.955 C 152.904 31.955 152.885 31.966 152.845 31.988 C 150.084 33.49 148.028 35.034 145.847 31.779 C 145.847 31.77 141.475 25.25 141.475 25.25 C 136.876 18.394 128.779 15.835 120.866 19.133 C 115.89 21.206 112.038 25.485 109.689 30.486 C 104.755 41.026 105.023 52.681 109.747 63.28 C 111.82 67.928 114.438 71.914 117.249 76.194 C 129.165 94.361 140.292 115.037 138.437 137.333 C 137.355 150.356 131.607 161.936 122.947 171.578 C 118.189 176.881 112.592 180.934 106.399 184.458 C 76.535 201.468 39.185 191.029 16.705 166.107 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 218.348 101.301 L 222.031 143.643 C 222.468 148.644 218.499 152.63 213.993 153.075 C 209.319 153.537 204.653 150.247 204.217 145.095 L 196.27 51.314 L 195.104 35.362 C 194.793 31.091 197.747 27.491 201.38 26.341 C 205.576 25.015 209.092 26.811 211.87 30.117 L 243.412 84.174 L 266.186 123.924 C 266.379 124.259 266.883 124.159 266.942 123.781 L 282.558 13.049 C 283.347 9.214 286.644 6.848 289.967 6.429 C 293.013 6.043 297.906 7.175 299.324 10.708 L 341.003 114.76 C 342.833 119.325 340.584 124.209 336.514 126.055 C 332.427 127.909 326.713 126.634 324.825 121.985 L 312.666 92.011 L 294.18 45.817 L 285.319 101.334 L 278.144 147.679 C 277.389 151.405 274.141 154.015 271.238 154.644 C 266.875 155.601 263.753 153.822 261.143 150.7 L 215.369 64.53 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 185.252 152.001 C 186.058 157.321 181.56 161.466 177.44 161.836 C 172.153 162.314 168.235 158.999 167.446 153.704 L 154.347 65.847 C 153.609 60.88 156.999 56.869 161.203 55.878 C 165.18 54.939 170.802 56.978 171.549 61.895 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 624.68 167.936 C 622.28 170.504 619.309 170.613 616.003 170.814 L 444.099 164.915 C 441.011 165.1 438.41 163.237 436.832 161.324 C 434.785 158.848 434.533 155.978 435.28 152.765 L 464.121 27.18 C 465.22 22.414 471.673 21.088 475.348 22.54 C 479.594 24.21 481.868 28.623 480.76 33.457 L 455.033 146.169 L 617.371 152.655 C 621.399 152.412 624.789 154.309 626.434 157.581 C 628.154 161.03 627.482 164.932 624.68 167.936 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 603.66 92.893 C 602.988 92.045 602.225 91.256 601.461 90.535 C 599.38 88.571 596.51 86.658 593.858 87.732 C 592.046 88.47 591.047 90.367 590.082 92.079 C 583.948 102.954 571.848 110.179 559.664 112.318 C 549.796 114.064 537.83 112.931 529.556 106.78 C 523.481 102.266 519 97.424 515.954 90.434 L 515.996 90.434 C 527.072 87.531 538.151 84.627 549.234 81.724 C 557.138 79.654 565.045 77.584 572.956 75.514 C 580.609 73.509 588.312 71.679 595.856 69.263 C 598.725 68.348 600.622 66.997 600.932 63.775 C 601.184 61.199 600.32 58.597 599.43 56.214 C 599.103 55.358 598.759 54.502 598.423 53.646 C 596.535 48.847 594.228 44.206 591.559 39.792 C 586.239 31.023 579.392 22.985 571.009 17.018 C 563.054 11.371 553.605 7.763 543.762 7.998 C 536.949 8.166 530.311 10.163 524.311 13.335 C 497.35 27.617 489.521 64.102 497.644 91.936 C 501.235 104.313 508.544 114.316 518.681 121.918 C 524.882 126.575 532.669 128.874 540.196 130.242 C 552.498 132.474 565.135 130.36 576.665 125.795 C 588.303 121.18 596.72 114.408 603.76 104.011 C 604.759 102.534 605.724 100.957 605.934 99.186 C 606.194 96.887 605.145 94.747 603.66 92.893 Z M 529.296 31.216 C 537.192 25.989 546.632 24.453 555.401 27.902 C 564.271 31.921 572.091 39.591 577.193 47.772 C 578.628 50.08 579.887 52.48 581.129 54.888 C 581.263 55.14 581.129 55.442 580.86 55.509 C 558.842 61.173 535.472 66.762 513.059 72.669 C 512.765 72.745 512.48 72.535 512.463 72.233 C 511.959 57.028 516.709 40.237 529.296 31.216 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path><path d="M 431.126 62.264 C 426.36 42.024 409.804 27.658 389.002 26.215 C 376.532 25.359 364.121 28.003 353.036 34.044 C 350.376 35.488 348.698 39.171 349.151 42.184 L 365.573 152.974 L 368.241 171.225 C 368.963 176.05 373.679 178.996 378.202 178.417 C 382.792 177.804 386.669 173.852 385.888 168.649 L 380.174 129.923 L 378.865 120.265 C 391.737 121.524 404.022 117.605 413.957 109.868 C 428.491 98.565 435.313 80.113 431.126 62.264 Z M 410.66 87.027 C 403.485 99.127 389.404 104.716 375.987 101.838 L 369.685 59.361 L 368.015 47.412 C 383.69 40.245 403.611 43.552 411.146 59.613 C 415.51 68.272 415.803 78.384 410.66 87.027 Z" fill="var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240)) /* {&quot;name&quot;:&quot;Foam&quot;} */"></path></svg>`,
                                  svgContentId: 10480663973,
                                  withExternalLayout: !0,
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(W, {
                            animate: xn,
                            className: `framer-1x7nxe9`,
                            "data-framer-appear-id": `1x7nxe9`,
                            "data-framer-name": `Hero Buttons`,
                            initial: Sn,
                            optimized: !0,
                            children: [
                              /*#__PURE__*/ d(y, {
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
                                  /*#__PURE__*/ d(P, {
                                    breakpoint: C,
                                    overrides: {
                                      atVUiphf6: { y: void 0 },
                                      bML4dLXxC: { y: (h?.y || 0) + 629 },
                                      YRDk2gnei: { y: (h?.y || 0) + 672 },
                                    },
                                    children: /*#__PURE__*/ d(k, {
                                      height: 48,
                                      y: (h?.y || 0) + 678,
                                      children: /*#__PURE__*/ d(D, {
                                        className: `framer-qgipjp-container`,
                                        nodeId: `aqKkq68uP`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(P, {
                                          breakpoint: C,
                                          overrides: {
                                            atVUiphf6: { pWW5qWjhH: e[2] },
                                            bML4dLXxC: { pWW5qWjhH: e[1] },
                                            YRDk2gnei: { pWW5qWjhH: e[3] },
                                          },
                                          children: /*#__PURE__*/ d(I, {
                                            height: `100%`,
                                            id: `aqKkq68uP`,
                                            layoutId: `aqKkq68uP`,
                                            nouDCL0DN: `rgb(8, 60, 88)`,
                                            pWW5qWjhH: e[0],
                                            TRAYF7b4g: `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240))`,
                                            variant: K(`aZ1GsZlNx`),
                                            width: `100%`,
                                            Y7qDZ5WnG: U(`v0`, p) ?? `Really?`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                              /*#__PURE__*/ d(y, {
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
                                  /*#__PURE__*/ d(P, {
                                    breakpoint: C,
                                    overrides: {
                                      atVUiphf6: { y: void 0 },
                                      bML4dLXxC: { y: (h?.y || 0) + 629 },
                                      YRDk2gnei: { y: (h?.y || 0) + 672 },
                                    },
                                    children: /*#__PURE__*/ d(k, {
                                      height: 48,
                                      y: (h?.y || 0) + 678,
                                      children: /*#__PURE__*/ d(D, {
                                        className: `framer-1c3w3na-container`,
                                        nodeId: `vz556J7ry`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(P, {
                                          breakpoint: C,
                                          overrides: {
                                            atVUiphf6: { pWW5qWjhH: e[2] },
                                            bML4dLXxC: { pWW5qWjhH: e[1] },
                                            YRDk2gnei: { pWW5qWjhH: e[3] },
                                          },
                                          children: /*#__PURE__*/ d(I, {
                                            height: `100%`,
                                            id: `vz556J7ry`,
                                            layoutId: `vz556J7ry`,
                                            nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                            pWW5qWjhH: e[0],
                                            TRAYF7b4g: `rgb(0, 0, 0)`,
                                            variant: K(`gW7MagVDm`),
                                            width: `100%`,
                                            Y7qDZ5WnG: U(`v1`, p) ?? `Experience >`,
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
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-nogmks`,
                      "data-framer-name": `Statement`,
                      layout: O,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-z02ng9`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(N, {
                            __fromCanvasComponent: !0,
                            children:
                              U(`v2`, p) ??
                              /*#__PURE__*/ d(i, {
                                children: /*#__PURE__*/ d(`p`, {
                                  className: `framer-styles-preset-ndfdb8`,
                                  "data-styles-preset": `Rb1UFO_Gc`,
                                  dir: `auto`,
                                  children: `who we are`,
                                }),
                              }),
                            className: `framer-jcn1w7`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ d(k, {
                            children: /*#__PURE__*/ d(D, {
                              className: `framer-1rpsixk-container`,
                              "data-code-component-plugin-id": `api`,
                              "data-framer-name": `Text Fill`,
                              isAuthoredByUser: !0,
                              name: `Text Fill`,
                              nodeId: `g4_iK7Zgr`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ d(H, {
                                color: `var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8)`,
                                dimColor: `var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397)`,
                                end: 0.45,
                                font: {
                                  fontFamily: `"Geist", "Geist Placeholder", sans-serif`,
                                  fontStyle: `normal`,
                                  fontWeight: 500,
                                },
                                height: `100%`,
                                id: `g4_iK7Zgr`,
                                layoutId: `g4_iK7Zgr`,
                                letterSpacing: -0.03,
                                lineHeight: 1.12,
                                name: `Text Fill`,
                                sizeDesktop: 60,
                                sizePhone: 30,
                                sizeTablet: 44,
                                start: 0.85,
                                style: { maxWidth: `100%`, width: `100%` },
                                tag: `h2`,
                                text:
                                  U(`v3`, p) ??
                                  `Twelve routes. Eight countries. Never more than twelve travelers, and always a guide who calls the place home.`,
                                width: `100%`,
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1hk4ha`,
                      "data-framer-name": `Included`,
                      layout: O,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1o5jyw`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ u(G, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: q,
                            __framer__exit: Cn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.12,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1valr6d`,
                            "data-framer-name": `Header`,
                            children: [
                              /*#__PURE__*/ d(N, {
                                __fromCanvasComponent: !0,
                                children:
                                  U(`v4`, p) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(`p`, {
                                      className: `framer-styles-preset-ndfdb8`,
                                      "data-styles-preset": `Rb1UFO_Gc`,
                                      dir: `auto`,
                                      children: `Always included`,
                                    }),
                                  }),
                                className: `framer-cxz1j5`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ d(N, {
                                __fromCanvasComponent: !0,
                                children:
                                  U(`v5`, p) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(`h2`, {
                                      className: `framer-styles-preset-1rq5r93`,
                                      "data-styles-preset": `DG4T_Rgv1`,
                                      dir: `auto`,
                                      style: { "--framer-text-alignment": `start` },
                                      children: `Map to explore`,
                                    }),
                                  }),
                                className: `framer-4egyp7`,
                                effect: Y,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(G, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: X,
                            __framer__exit: wn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.06,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-5ql71q`,
                            "data-framer-name": `Included Row`,
                            children: /*#__PURE__*/ u(`div`, {
                              className: `framer-dwbjjr`,
                              "data-framer-name": `Included Grid`,
                              children: [
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-6skpby`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-f8xdrr`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(B, {
                                        animated: !1,
                                        className: `framer-1pdz767`,
                                        JEeZYcamG: !0,
                                        layoutId: `UMw2q896q`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-7nxd36`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v6`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`h4`, {
                                                className: `framer-styles-preset-duudkk`,
                                                "data-styles-preset": `e7qqTZ3zx`,
                                                dir: `auto`,
                                                children: `A local leader`,
                                              }),
                                            }),
                                          className: `framer-qr685j`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v7`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1s2anw4`,
                                                "data-styles-preset": `PsEinDoVZ`,
                                                dir: `auto`,
                                                children: `With you from the first hotel to the last airport run.`,
                                              }),
                                            }),
                                          className: `framer-1jc1xg6`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-1alfn16`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1j4snnv`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(z, {
                                        animated: !1,
                                        className: `framer-8gfh49`,
                                        JEeZYcamG: !0,
                                        layoutId: `pRWV2tKGt`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-17dvodp`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v8`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`h4`, {
                                                className: `framer-styles-preset-duudkk`,
                                                "data-styles-preset": `e7qqTZ3zx`,
                                                dir: `auto`,
                                                children: `Stays with character`,
                                              }),
                                            }),
                                          className: `framer-o7ou1s`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v9`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1s2anw4`,
                                                "data-styles-preset": `PsEinDoVZ`,
                                                dir: `auto`,
                                                children: `Family-run hotels, riads, ryokans and tented camps.`,
                                              }),
                                            }),
                                          className: `framer-xuy68h`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-16kjffk`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-52vror`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(V, {
                                        animated: !1,
                                        className: `framer-1jdgnnr`,
                                        JEeZYcamG: !0,
                                        layoutId: `mUBi706RY`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-7vko92`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v10`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`h4`, {
                                                className: `framer-styles-preset-duudkk`,
                                                "data-styles-preset": `e7qqTZ3zx`,
                                                dir: `auto`,
                                                children: `All ground transport`,
                                              }),
                                            }),
                                          className: `framer-1luudj5`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v11`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1s2anw4`,
                                                "data-styles-preset": `PsEinDoVZ`,
                                                dir: `auto`,
                                                children: `Trains, ferries, vehicles and transfers, booked and paid.`,
                                              }),
                                            }),
                                          className: `framer-1f6899e`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-17prkvo`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1efnfk0`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(V, {
                                        animated: !1,
                                        className: `framer-1g0v5x`,
                                        JEeZYcamG: !0,
                                        layoutId: `b0gqU3bnD`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-1v5wvep`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`h4`, {
                                              className: `framer-styles-preset-duudkk`,
                                              "data-styles-preset": `e7qqTZ3zx`,
                                              dir: `auto`,
                                              children: `All ground transport`,
                                            }),
                                          }),
                                          className: `framer-1y99hmw`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1s2anw4`,
                                              "data-styles-preset": `PsEinDoVZ`,
                                              dir: `auto`,
                                              children: `Trains, ferries, vehicles and transfers, booked and paid.`,
                                            }),
                                          }),
                                          className: `framer-17ue5x3`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-1m20zw9`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1kd66s`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(R, {
                                        animated: !1,
                                        className: `framer-13havz3`,
                                        JEeZYcamG: !0,
                                        layoutId: `w22lhUWJV`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-ci25vt`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v12`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`h4`, {
                                                className: `framer-styles-preset-duudkk`,
                                                "data-styles-preset": `e7qqTZ3zx`,
                                                dir: `auto`,
                                                children: `Most meals`,
                                              }),
                                            }),
                                          className: `framer-1f8ay8d`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children:
                                            U(`v13`, p) ??
                                            /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1s2anw4`,
                                                "data-styles-preset": `PsEinDoVZ`,
                                                dir: `auto`,
                                                children: `Breakfast daily and the dinners worth sitting down for.`,
                                              }),
                                            }),
                                          className: `framer-wcshfl`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-tb9pf5`,
                                  "data-framer-name": `Included Cell`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1rtu1fe`,
                                      "data-framer-name": `Icon Chip`,
                                      children: /*#__PURE__*/ d(R, {
                                        animated: !1,
                                        className: `framer-q9zin5`,
                                        JEeZYcamG: !0,
                                        layoutId: `NjPHaiP9X`,
                                        P_DcoRcrY: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-1xvpg7m`,
                                      "data-framer-name": `Cell Text`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`h4`, {
                                              className: `framer-styles-preset-duudkk`,
                                              "data-styles-preset": `e7qqTZ3zx`,
                                              dir: `auto`,
                                              children: `Most meals`,
                                            }),
                                          }),
                                          className: `framer-4bpzji`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-1s2anw4`,
                                              "data-styles-preset": `PsEinDoVZ`,
                                              dir: `auto`,
                                              children: `Breakfast daily and the dinners worth sitting down for.`,
                                            }),
                                          }),
                                          className: `framer-11udz34`,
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
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ u(g.div, {
                      className: `framer-1xo1qc8`,
                      "data-framer-name": `Destinations`,
                      layout: O,
                      children: [
                        /*#__PURE__*/ d(`div`, {
                          className: `framer-idq60l`,
                          "data-framer-name": `Header Wrap`,
                          children: /*#__PURE__*/ d(`div`, {
                            className: `framer-17z24zp`,
                            "data-framer-name": `Container`,
                            children: /*#__PURE__*/ u(G, {
                              __framer__animate: { transition: J },
                              __framer__animateOnce: !0,
                              __framer__enter: q,
                              __framer__exit: Cn,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0.12,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              className: `framer-1nn4j1g`,
                              "data-framer-name": `Title Row`,
                              children: [
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-2e6ty8`,
                                  "data-framer-name": `Header`,
                                  children: [
                                    /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        U(`v14`, p) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-ndfdb8`,
                                            "data-styles-preset": `Rb1UFO_Gc`,
                                            dir: `auto`,
                                            children: `Destinations`,
                                          }),
                                        }),
                                      className: `framer-1iri069`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children:
                                        U(`v15`, p) ??
                                        /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`h2`, {
                                            className: `framer-styles-preset-1rq5r93`,
                                            "data-styles-preset": `DG4T_Rgv1`,
                                            dir: `auto`,
                                            style: { "--framer-text-alignment": `start` },
                                            children: `Weekly Gatherings`,
                                          }),
                                        }),
                                      className: `framer-1qg2zxl`,
                                      effect: Y,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ d(y, {
                                  links: [
                                    {
                                      href: { webPageId: `lFKa3CRCG` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `lFKa3CRCG` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `lFKa3CRCG` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `lFKa3CRCG` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ d(P, {
                                      breakpoint: C,
                                      overrides: {
                                        atVUiphf6: { y: void 0 },
                                        bML4dLXxC: { y: (h?.y || 0) + 2399.7 },
                                        YRDk2gnei: { y: (h?.y || 0) + 2518.7 },
                                      },
                                      children: /*#__PURE__*/ d(k, {
                                        height: 48,
                                        y: (h?.y || 0) + 2642.7,
                                        children: /*#__PURE__*/ d(D, {
                                          className: `framer-16mtk1g-container`,
                                          nodeId: `OUqOewS0i`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(P, {
                                            breakpoint: C,
                                            overrides: {
                                              atVUiphf6: { pWW5qWjhH: e[2] },
                                              bML4dLXxC: { pWW5qWjhH: e[1] },
                                              YRDk2gnei: { pWW5qWjhH: e[3] },
                                            },
                                            children: /*#__PURE__*/ d(I, {
                                              height: `100%`,
                                              id: `OUqOewS0i`,
                                              layoutId: `OUqOewS0i`,
                                              nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                              pWW5qWjhH: e[0],
                                              TRAYF7b4g: `rgb(0, 0, 0)`,
                                              variant: K(`gW7MagVDm`),
                                              width: `100%`,
                                              Y7qDZ5WnG: U(`v16`, p) ?? `All Activities`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    }),
                                }),
                              ],
                            }),
                          }),
                        }),
                        /*#__PURE__*/ d(`div`, {
                          className: `framer-1wfnei4`,
                          "data-framer-name": `Spacer`,
                        }),
                        /*#__PURE__*/ d($t, {
                          __framer__animate: { transition: En },
                          __framer__animateOnce: !0,
                          __framer__enter: Tn,
                          __framer__exit: Dn,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          className: `framer-1iufrrh`,
                          "data-framer-name": `Destination Ticker`,
                          tickerEffectAlign: `start`,
                          tickerEffectDirectionModifier: `default`,
                          tickerEffectDraggable: !0,
                          tickerEffectEnabled: !0,
                          tickerEffectGap: `20px`,
                          tickerEffectHoverModifier: 35,
                          tickerEffectPosition: `relative`,
                          tickerEffectStackDirection: `row`,
                          tickerEffectVelocity: 34,
                          children: /*#__PURE__*/ d(re, {
                            children: /*#__PURE__*/ d(`div`, {
                              className: `framer-vu6n6l`,
                              "data-framer-name": `Destination List`,
                              children: /*#__PURE__*/ d(_e, {
                                children: /*#__PURE__*/ d(An, {
                                  query: kn(),
                                  children: (e, t, n) =>
                                    /*#__PURE__*/ d(c, {
                                      children: e?.map(
                                        (
                                          {
                                            id: e,
                                            kcezysoft: t,
                                            mHsHdLBBU: n,
                                            Ou40qAU_1: r,
                                            Xz6U7caFY: a,
                                          },
                                          o
                                        ) => (
                                          (a ??= ``),
                                          (t ??= ``),
                                          (n ??= ``),
                                          /*#__PURE__*/ d(
                                            _,
                                            {
                                              id: `bH1_8lQZT-${e}`,
                                              children: /*#__PURE__*/ d(se.Provider, {
                                                value: { Xz6U7caFY: a },
                                                children: /*#__PURE__*/ d(de, {
                                                  href: {
                                                    pathVariables: { Xz6U7caFY: a },
                                                    webPageId: `qxU2rE4Cw`,
                                                  },
                                                  motionChild: !0,
                                                  nodeId: `p6xcdCFLe`,
                                                  scopeId: `augiA20Il`,
                                                  children: /*#__PURE__*/ d(P, {
                                                    breakpoint: C,
                                                    overrides: {
                                                      atVUiphf6: {
                                                        background: {
                                                          alt: `Italy travel guide and tours`,
                                                          fit: `fill`,
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `240px`,
                                                          ...Z(r),
                                                        },
                                                      },
                                                      bML4dLXxC: {
                                                        background: {
                                                          alt: `Italy travel guide and tours`,
                                                          fit: `fill`,
                                                          loading: E((h?.y || 0) + 2487.7),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `280px`,
                                                          ...Z(r),
                                                        },
                                                      },
                                                      YRDk2gnei: {
                                                        background: {
                                                          alt: `Italy travel guide and tours`,
                                                          fit: `fill`,
                                                          loading: E((h?.y || 0) + 2622.7),
                                                          pixelHeight: 1278,
                                                          pixelWidth: 1916,
                                                          sizes: `320px`,
                                                          ...Z(r),
                                                        },
                                                      },
                                                    },
                                                    children: /*#__PURE__*/ u(he, {
                                                      as: `a`,
                                                      background: {
                                                        alt: `Italy travel guide and tours`,
                                                        fit: `fill`,
                                                        loading: E((h?.y || 0) + 2746.7),
                                                        pixelHeight: 1278,
                                                        pixelWidth: 1916,
                                                        sizes: `320px`,
                                                        ...Z(r),
                                                      },
                                                      className: `framer-enju40 framer-lux5qc`,
                                                      "data-framer-name": `Destination Card`,
                                                      draggable: `false`,
                                                      children: [
                                                        /*#__PURE__*/ d(`div`, {
                                                          className: `framer-1xq9yjv`,
                                                          "data-framer-name": `Shade`,
                                                        }),
                                                        /*#__PURE__*/ d(g.div, {
                                                          className: `framer-1ojpjcc`,
                                                          "data-framer-name": `Hover Veil`,
                                                          whileHover: On,
                                                        }),
                                                        /*#__PURE__*/ u(`div`, {
                                                          className: `framer-1p9esj8`,
                                                          "data-framer-name": `Caption`,
                                                          children: [
                                                            /*#__PURE__*/ d(`div`, {
                                                              className: `framer-1a3xge4`,
                                                              "data-framer-name": `Day/Timing`,
                                                              children: /*#__PURE__*/ d(N, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ d(i, {
                                                                  children: /*#__PURE__*/ d(`p`, {
                                                                    className: `framer-styles-preset-fdvyl7`,
                                                                    "data-styles-preset": `F8CHa2KsS`,
                                                                    dir: `auto`,
                                                                    style: {
                                                                      "--framer-text-alignment": `start`,
                                                                      "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a, rgb(255, 250, 240))`,
                                                                    },
                                                                    children: `SUNDAY / 8:00 AM`,
                                                                  }),
                                                                }),
                                                                className: `framer-1uua8jn`,
                                                                fonts: [`Inter`],
                                                                text: t,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                            }),
                                                            /*#__PURE__*/ d(N, {
                                                              __fromCanvasComponent: !0,
                                                              children: /*#__PURE__*/ d(i, {
                                                                children: /*#__PURE__*/ d(`h2`, {
                                                                  className: `framer-styles-preset-1bjccku`,
                                                                  "data-styles-preset": `nCpnKp6At`,
                                                                  dir: `auto`,
                                                                  style: {
                                                                    "--framer-text-color": `var(--token-45527ed2-9fc8-4af9-9ac1-741a34161f6a)`,
                                                                  },
                                                                  children: `Malayalam Service`,
                                                                }),
                                                              }),
                                                              className: `framer-n3znxa`,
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
                      ],
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-980vq`,
                      "data-framer-name": `FAQ`,
                      layout: O,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-4tg5zi`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ u(G, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: q,
                            __framer__exit: Cn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.12,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-ewxdm0`,
                            "data-framer-name": `FAQ Left`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-znnb90`,
                                "data-framer-name": `Header`,
                                children: [
                                  /*#__PURE__*/ d(N, {
                                    __fromCanvasComponent: !0,
                                    children:
                                      U(`v17`, p) ??
                                      /*#__PURE__*/ d(i, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-ndfdb8`,
                                          "data-styles-preset": `Rb1UFO_Gc`,
                                          dir: `auto`,
                                          children: `Questions`,
                                        }),
                                      }),
                                    className: `framer-lk19x7`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ d(N, {
                                    __fromCanvasComponent: !0,
                                    children:
                                      U(`v18`, p) ??
                                      /*#__PURE__*/ d(i, {
                                        children: /*#__PURE__*/ u(`h2`, {
                                          className: `framer-styles-preset-1rq5r93`,
                                          "data-styles-preset": `DG4T_Rgv1`,
                                          dir: `auto`,
                                          style: { "--framer-text-alignment": `start` },
                                          children: [
                                            `QUESTIONS WE GET`,
                                            /*#__PURE__*/ d(`br`, {}),
                                            `A LOT`,
                                          ],
                                        }),
                                      }),
                                    className: `framer-1hy3jvd`,
                                    effect: Y,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(N, {
                                __fromCanvasComponent: !0,
                                children:
                                  U(`v19`, p) ??
                                  /*#__PURE__*/ d(i, {
                                    children: /*#__PURE__*/ d(`p`, {
                                      className: `framer-styles-preset-3xkemu`,
                                      "data-styles-preset": `jWcr3eU1S`,
                                      dir: `auto`,
                                      children: `Something else on your mind? A real person answers every message, usually the same day.`,
                                    }),
                                  }),
                                className: `framer-1jy1ezk`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ d(y, {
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
                                  /*#__PURE__*/ d(P, {
                                    breakpoint: C,
                                    overrides: {
                                      atVUiphf6: { y: void 0 },
                                      bML4dLXxC: { y: (h?.y || 0) + 3353.8 },
                                      YRDk2gnei: { y: (h?.y || 0) + 3554.8 },
                                    },
                                    children: /*#__PURE__*/ d(k, {
                                      height: 48,
                                      y: (h?.y || 0) + 3686.8,
                                      children: /*#__PURE__*/ d(D, {
                                        className: `framer-1lbqxac-container`,
                                        nodeId: `AJNPGMDLY`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(P, {
                                          breakpoint: C,
                                          overrides: {
                                            atVUiphf6: { pWW5qWjhH: e[2] },
                                            bML4dLXxC: { pWW5qWjhH: e[1] },
                                            YRDk2gnei: { pWW5qWjhH: e[3] },
                                          },
                                          children: /*#__PURE__*/ d(I, {
                                            height: `100%`,
                                            id: `AJNPGMDLY`,
                                            layoutId: `AJNPGMDLY`,
                                            nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                            pWW5qWjhH: e[0],
                                            TRAYF7b4g: `rgb(0, 0, 0)`,
                                            variant: K(`FjtuckKe5`),
                                            width: `100%`,
                                            Y7qDZ5WnG: U(`v20`, p) ?? `Ask us anything`,
                                          }),
                                        }),
                                      }),
                                    }),
                                  }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(G, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: X,
                            __framer__exit: wn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0.06,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            className: `framer-1lwkpf1`,
                            "data-border": !0,
                            "data-framer-name": `FAQ List`,
                            children: [
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 3441.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3190.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3322.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-16m8gll-container`,
                                    nodeId: `STF1ZG4ZD`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v22`, p) ??
                                        `Most departures travel with 8 to 12 guests. The maximum is always shown on the trip page and we never go over it.`,
                                      height: `100%`,
                                      id: `STF1ZG4ZD`,
                                      layoutId: `STF1ZG4ZD`,
                                      SKpnpJjce: U(`v21`, p) ?? `Is there lunch after the service?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 3574.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3323.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3455.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-cxrvop-container`,
                                    nodeId: `QlGSxPqat`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v24`, p) ??
                                        `Accommodation, a local leader, ground transport, breakfast daily, most dinners and every activity in the itinerary. International flights and travel insurance are not included.`,
                                      height: `100%`,
                                      id: `QlGSxPqat`,
                                      layoutId: `QlGSxPqat`,
                                      SKpnpJjce:
                                        U(`v23`, p) ?? `Lord's Supper: Is it every Sunday?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 3707.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3456.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3588.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-6bzopn-container`,
                                    nodeId: `bx_IwEiBk`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v26`, p) ??
                                        `Yes, about half of our guests do. You can share a room with another solo traveler at no extra cost, or pay a supplement for your own.`,
                                      height: `100%`,
                                      id: `bx_IwEiBk`,
                                      layoutId: `bx_IwEiBk`,
                                      SKpnpJjce:
                                        U(`v25`, p) ??
                                        `Can we eat/feed children inside the church?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 3840.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3589.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3721.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-1yzaz72-container`,
                                    nodeId: `iWEObXGHT`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v28`, p) ??
                                        `Every trip has a pace rating. Easy trips suit anyone who can walk for an hour. Active trips involve 6 to 8 hours on the trail with a day pack.`,
                                      height: `100%`,
                                      id: `iWEObXGHT`,
                                      layoutId: `iWEObXGHT`,
                                      SKpnpJjce: U(`v27`, p) ?? `⁠Is there parking space?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 3973.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3722.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3854.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-2piut1-container`,
                                    nodeId: `Bqm1icMn6`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v30`, p) ??
                                        `Cancel more than 60 days before departure and we refund everything except the deposit, which stays as credit for two years.`,
                                      height: `100%`,
                                      id: `Bqm1icMn6`,
                                      layoutId: `Bqm1icMn6`,
                                      SKpnpJjce:
                                        U(`v29`, p) ?? `Are there rest rooms inside the church?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(P, {
                                breakpoint: C,
                                overrides: {
                                  atVUiphf6: {
                                    width: `min(${h?.width || `100vw`} - 40px, 1300px)`,
                                    y: void 0,
                                  },
                                  bML4dLXxC: {
                                    width: `min(${h?.width || `100vw`} - 80px, 1300px)`,
                                    y: (h?.y || 0) + 4106.8,
                                  },
                                  YRDk2gnei: {
                                    width: `max(min(${h?.width || `100vw`} - 112px, 1300px) - 500px, 1px)`,
                                    y: (h?.y || 0) + 3855.7,
                                  },
                                },
                                children: /*#__PURE__*/ d(k, {
                                  height: 133,
                                  width: `max(min(${h?.width || `100vw`} - 140px, 1300px) - 500px, 1px)`,
                                  y: (h?.y || 0) + 3987.7,
                                  children: /*#__PURE__*/ d(D, {
                                    className: `framer-1mi24ga-container`,
                                    nodeId: `OVnR4iWwF`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(L, {
                                      e3xKfuwwM:
                                        U(`v32`, p) ??
                                        `Yes. Any route can run privately on your dates, and we can change hotels, pace and length. Send us a note and we will price it.`,
                                      height: `100%`,
                                      id: `OVnR4iWwF`,
                                      layoutId: `OVnR4iWwF`,
                                      SKpnpJjce: U(`v31`, p) ?? `Can you build a private trip?`,
                                      style: { width: `100%` },
                                      variant: K(`hIY2nb7G0`),
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1yiwil9`,
                      "data-framer-name": `CTA Window`,
                      layout: O,
                      children: /*#__PURE__*/ d(P, {
                        breakpoint: C,
                        overrides: {
                          atVUiphf6: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 16px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          bML4dLXxC: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: E((h?.y || 0) + 4333.8),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 20px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                          YRDk2gnei: {
                            background: {
                              alt: ``,
                              fit: `fill`,
                              loading: E((h?.y || 0) + 4100.7),
                              pixelHeight: 1278,
                              pixelWidth: 1916,
                              sizes: `calc(${h?.width || `100vw`} - 24px)`,
                              src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                              srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                            },
                          },
                        },
                        children: /*#__PURE__*/ u(nn, {
                          __framer__animate: { transition: Mn },
                          __framer__animateOnce: !0,
                          __framer__enter: jn,
                          __framer__exit: Nn,
                          __framer__styleAppearEffectEnabled: !0,
                          __framer__threshold: 0.04,
                          __perspectiveFX: !1,
                          __targetOpacity: 1,
                          background: {
                            alt: ``,
                            fit: `fill`,
                            loading: E((h?.y || 0) + 4244.7),
                            pixelHeight: 1278,
                            pixelWidth: 1916,
                            sizes: `calc(${h?.width || `100vw`} - 24px)`,
                            src: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg`,
                            srcSet: `../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-d826a0.jpg 512w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI-a45370.jpg 1024w,../../assets/images/v8r0L0evxSjL5ZXf5CIBFgpRUI.jpg 1916w`,
                          },
                          className: `framer-pexurn`,
                          "data-framer-name": `Photo Panel`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-y8bg9y`,
                              "data-framer-name": `Veil`,
                            }),
                            /*#__PURE__*/ d(k, {
                              children: /*#__PURE__*/ d(D, {
                                className: `framer-v2qnhp-container`,
                                "data-code-component-plugin-id": `api`,
                                "data-framer-name": `Image Trail`,
                                isAuthoredByUser: !0,
                                name: `Image Trail`,
                                nodeId: `scUm3jR6D`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(zt, {
                                  distance: 110,
                                  height: `100%`,
                                  id: `scUm3jR6D`,
                                  image1: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/rgyWBqeHcM6xOlNDfLEjkOWdWOo-ebbf3f.jpg`,
                                      srcSet: `../../assets/images/rgyWBqeHcM6xOlNDfLEjkOWdWOo.jpg 512w,../../assets/images/rgyWBqeHcM6xOlNDfLEjkOWdWOo-fae579.jpg 1024w,../../assets/images/rgyWBqeHcM6xOlNDfLEjkOWdWOo-ebbf3f.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image2: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/fWlwFEnO6pUKPsnPt5tpDq4TY8.jpg`,
                                      srcSet: `../../assets/images/fWlwFEnO6pUKPsnPt5tpDq4TY8-15f688.jpg 512w,../../assets/images/fWlwFEnO6pUKPsnPt5tpDq4TY8-14e4e6.jpg 1024w,../../assets/images/fWlwFEnO6pUKPsnPt5tpDq4TY8.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image3: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/uhWl73DzKeFJJukMepfMfJSaZ0-d6dfb8.jpg`,
                                      srcSet: `../../assets/images/uhWl73DzKeFJJukMepfMfJSaZ0.jpg 512w,../../assets/images/uhWl73DzKeFJJukMepfMfJSaZ0-c3e719.jpg 1024w,../../assets/images/uhWl73DzKeFJJukMepfMfJSaZ0-d6dfb8.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image4: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/71Gk4ATkOFUsSt4ZoAS9BVK2Wg4.jpg`,
                                      srcSet: `https://framerusercontent.com/images/71Gk4ATkOFUsSt4ZoAS9BVK2Wg4.jpg?scale-down-to=512&width=1916&height=1278 512w,https://framerusercontent.com/images/71Gk4ATkOFUsSt4ZoAS9BVK2Wg4.jpg?scale-down-to=1024&width=1916&height=1278 1024w,../../assets/images/71Gk4ATkOFUsSt4ZoAS9BVK2Wg4.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image5: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/dfMCcAuriu5YKTSk1BQ67nD18o-a824b9.jpg`,
                                      srcSet: `../../assets/images/dfMCcAuriu5YKTSk1BQ67nD18o.jpg 512w,../../assets/images/dfMCcAuriu5YKTSk1BQ67nD18o-0d8506.jpg 1024w,../../assets/images/dfMCcAuriu5YKTSk1BQ67nD18o-a824b9.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image6: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/usmrwTraTVKeSIlPk4TxKR6vTQ-302b03.jpg`,
                                      srcSet: `../../assets/images/usmrwTraTVKeSIlPk4TxKR6vTQ.jpg 512w,../../assets/images/usmrwTraTVKeSIlPk4TxKR6vTQ-16ca86.jpg 1024w,../../assets/images/usmrwTraTVKeSIlPk4TxKR6vTQ-302b03.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image7: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/QG8Oe6gwqoRH2z87ej3PlKAUgQ.jpg`,
                                      srcSet: `../../assets/images/QG8Oe6gwqoRH2z87ej3PlKAUgQ-ef9f2b.jpg 512w,../../assets/images/QG8Oe6gwqoRH2z87ej3PlKAUgQ-a5058b.jpg 1024w,../../assets/images/QG8Oe6gwqoRH2z87ej3PlKAUgQ.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  image8: Q(
                                    {
                                      pixelHeight: 1278,
                                      pixelWidth: 1916,
                                      src: `../../assets/images/D4rhWecp3xhQdEgLVDD3DZePJg.jpg`,
                                      srcSet: `https://framerusercontent.com/images/D4rhWecp3xhQdEgLVDD3DZePJg.jpg?scale-down-to=512&width=1916&height=1278 512w,https://framerusercontent.com/images/D4rhWecp3xhQdEgLVDD3DZePJg.jpg?scale-down-to=1024&width=1916&height=1278 1024w,../../assets/images/D4rhWecp3xhQdEgLVDD3DZePJg.jpg 1916w`,
                                    },
                                    ``
                                  ),
                                  layoutId: `scUm3jR6D`,
                                  life: 1.5,
                                  name: `Image Trail`,
                                  radius: 18,
                                  size: 170,
                                  style: { height: `100%`, width: `100%` },
                                  width: `100%`,
                                }),
                              }),
                            }),
                            /*#__PURE__*/ u(`div`, {
                              className: `framer-13cv4a0`,
                              "data-framer-name": `CTA Content`,
                              children: [
                                /*#__PURE__*/ d(N, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    U(`v33`, p) ??
                                    /*#__PURE__*/ d(i, {
                                      children: /*#__PURE__*/ d(`h2`, {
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
                                  className: `framer-60o6m2`,
                                  "data-framer-name": `CTA Title`,
                                  effect: Y,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ d(N, {
                                  __fromCanvasComponent: !0,
                                  children:
                                    U(`v34`, p) ??
                                    /*#__PURE__*/ d(i, {
                                      children: /*#__PURE__*/ d(`p`, {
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
                                  className: `framer-9r6c22`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ u(G, {
                                  __framer__animate: { transition: J },
                                  __framer__animateOnce: !0,
                                  __framer__enter: X,
                                  __framer__exit: wn,
                                  __framer__styleAppearEffectEnabled: !0,
                                  __framer__threshold: 0.06,
                                  __perspectiveFX: !1,
                                  __targetOpacity: 1,
                                  className: `framer-184ry6m`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ d(y, {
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
                                        /*#__PURE__*/ d(P, {
                                          breakpoint: C,
                                          overrides: {
                                            atVUiphf6: { y: void 0 },
                                            bML4dLXxC: { y: (h?.y || 0) + 4701.15 },
                                            YRDk2gnei: { y: (h?.y || 0) + 4498.05 },
                                          },
                                          children: /*#__PURE__*/ d(k, {
                                            height: 48,
                                            y: (h?.y || 0) + 4662.05,
                                            children: /*#__PURE__*/ d(D, {
                                              className: `framer-ietqsq-container`,
                                              nodeId: `rM4P_ZnCy`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(P, {
                                                breakpoint: C,
                                                overrides: {
                                                  atVUiphf6: { pWW5qWjhH: e[2] },
                                                  bML4dLXxC: { pWW5qWjhH: e[1] },
                                                  YRDk2gnei: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ d(I, {
                                                  height: `100%`,
                                                  id: `rM4P_ZnCy`,
                                                  layoutId: `rM4P_ZnCy`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: K(`aZ1GsZlNx`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: U(`v35`, p) ?? `Online Church`,
                                                }),
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ d(y, {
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
                                        /*#__PURE__*/ d(P, {
                                          breakpoint: C,
                                          overrides: {
                                            atVUiphf6: { y: void 0 },
                                            bML4dLXxC: { y: (h?.y || 0) + 4701.15 },
                                            YRDk2gnei: { y: (h?.y || 0) + 4498.05 },
                                          },
                                          children: /*#__PURE__*/ d(k, {
                                            height: 48,
                                            y: (h?.y || 0) + 4662.05,
                                            children: /*#__PURE__*/ d(D, {
                                              className: `framer-1ovhpbs-container`,
                                              nodeId: `qd54cFicl`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(P, {
                                                breakpoint: C,
                                                overrides: {
                                                  atVUiphf6: { pWW5qWjhH: e[2] },
                                                  bML4dLXxC: { pWW5qWjhH: e[1] },
                                                  YRDk2gnei: { pWW5qWjhH: e[3] },
                                                },
                                                children: /*#__PURE__*/ d(I, {
                                                  height: `100%`,
                                                  id: `qd54cFicl`,
                                                  layoutId: `qd54cFicl`,
                                                  nouDCL0DN: `var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, rgb(209, 150, 23))`,
                                                  pWW5qWjhH: e[0],
                                                  TRAYF7b4g: `rgb(0, 0, 0)`,
                                                  variant: K(`wKFjFzeYr`),
                                                  width: `100%`,
                                                  Y7qDZ5WnG: U(`v36`, p) ?? `Visit us`,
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
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-bnnwpm`,
                      "data-framer-name": `Bottom Gap`,
                      layout: O,
                    }),
                  ],
                }),
                /*#__PURE__*/ d(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Rn = [
        `.framer-Hxu5t.framer-lux5qc, .framer-Hxu5t .framer-lux5qc { display: block; }`,
        `.framer-Hxu5t.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-3f49bacb-d606-4be2-bd77-f977e69c6d72); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1440px; }`,
        `.framer-Hxu5t .framer-e5fcv { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1i2a23t { align-content: center; align-items: center; background-color: #43a2d5; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 900px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 150px 58px 174px 58px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1fcpg9w { bottom: -360px; flex: none; height: 472px; left: -329px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: -309px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-dy26b9 { height: 472px; left: 0px; position: absolute; top: 0px; width: 2078px; }`,
        `.framer-Hxu5t .framer-f8wfhf { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-ea0hvx { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; left: 314px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: 53%; transform: translateY(-50%); width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-zzsixn { flex: none; height: 110px; position: relative; width: 80px; }`,
        `.framer-Hxu5t .framer-1llk1w4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 15px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-Hxu5t .framer-77up55 { align-content: center; align-items: center; aspect-ratio: 0.9047619047619048 / 1; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: auto; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 30px 0px 0px 0px; position: relative; width: 154px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-1eh8vqm { flex: none; height: 170px; position: relative; width: 154px; }`,
        `.framer-Hxu5t .framer-amta2z { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 17px 0px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-ihki01 { aspect-ratio: 1.0066225165562914 / 1; flex: none; height: auto; position: relative; width: 244px; z-index: 1; }`,
        `.framer-Hxu5t .framer-14bgw2o { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 30px 0px 0px 0px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-ttcsyn { flex: none; height: 174px; position: relative; width: 135px; }`,
        `.framer-Hxu5t .framer-1amwogo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: 230px; justify-content: center; overflow: visible; padding: 0px 0px 40px 0px; position: relative; width: 748px; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-oeyw7i { flex: none; height: 193px; position: relative; width: 628px; }`,
        `.framer-Hxu5t .framer-1x7nxe9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-Hxu5t .framer-qgipjp-container, .framer-Hxu5t .framer-1c3w3na-container, .framer-Hxu5t .framer-16mtk1g-container, .framer-Hxu5t .framer-1lbqxac-container, .framer-Hxu5t .framer-ietqsq-container, .framer-Hxu5t .framer-1ovhpbs-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-Hxu5t .framer-nogmks { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 128px 70px 40px 70px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-z02ng9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-jcn1w7, .framer-Hxu5t .framer-cxz1j5, .framer-Hxu5t .framer-qr685j, .framer-Hxu5t .framer-1jc1xg6, .framer-Hxu5t .framer-o7ou1s, .framer-Hxu5t .framer-xuy68h, .framer-Hxu5t .framer-1luudj5, .framer-Hxu5t .framer-1f6899e, .framer-Hxu5t .framer-1y99hmw, .framer-Hxu5t .framer-17ue5x3, .framer-Hxu5t .framer-1f8ay8d, .framer-Hxu5t .framer-wcshfl, .framer-Hxu5t .framer-4bpzji, .framer-Hxu5t .framer-11udz34, .framer-Hxu5t .framer-1iri069, .framer-Hxu5t .framer-n3znxa, .framer-Hxu5t .framer-lk19x7, .framer-Hxu5t .framer-1jy1ezk, .framer-Hxu5t .framer-60o6m2 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-Hxu5t .framer-1rpsixk-container { flex: none; height: auto; max-width: 1180px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1hk4ha { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 112px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1o5jyw { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1valr6d, .framer-Hxu5t .framer-znnb90 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-4egyp7, .framer-Hxu5t .framer-1qg2zxl, .framer-Hxu5t .framer-1hy3jvd { flex: none; height: auto; max-width: 820px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-Hxu5t .framer-5ql71q { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-dwbjjr { display: grid; flex: 1 0 0px; gap: 24px; grid-auto-rows: min-content; grid-template-columns: repeat(2, minmax(200px, 1fr)); grid-template-rows: repeat(3, min-content); height: min-content; justify-content: center; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Hxu5t .framer-6skpby, .framer-Hxu5t .framer-1alfn16, .framer-Hxu5t .framer-16kjffk, .framer-Hxu5t .framer-17prkvo, .framer-Hxu5t .framer-1m20zw9, .framer-Hxu5t .framer-tb9pf5 { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9, #ece3d3); border-bottom-left-radius: 12px; border-bottom-right-radius: 12px; border-top-left-radius: 12px; border-top-right-radius: 12px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 178px; justify-content: space-between; justify-self: start; padding: 28px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-f8xdrr, .framer-Hxu5t .framer-1j4snnv, .framer-Hxu5t .framer-52vror, .framer-Hxu5t .framer-1efnfk0, .framer-Hxu5t .framer-1kd66s, .framer-Hxu5t .framer-1rtu1fe { align-content: center; align-items: center; background-color: var(--token-d86c3702-1f5c-4488-88c9-ae6413789ba9); border-bottom-left-radius: 26px; border-bottom-right-radius: 26px; border-top-left-radius: 26px; border-top-right-radius: 26px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 52px; justify-content: center; padding: 0px; position: relative; width: 52px; }`,
        `.framer-Hxu5t .framer-1pdz767, .framer-Hxu5t .framer-8gfh49, .framer-Hxu5t .framer-1jdgnnr, .framer-Hxu5t .framer-1g0v5x, .framer-Hxu5t .framer-13havz3, .framer-Hxu5t .framer-q9zin5 { --1m973uw: var(--token-de6430d0-6f03-47a5-9d2c-edbeb0b4ada8); --js9iwy: 1.75; flex: none; height: auto; position: relative; width: 22px; }`,
        `.framer-Hxu5t .framer-7nxd36, .framer-Hxu5t .framer-17dvodp, .framer-Hxu5t .framer-7vko92, .framer-Hxu5t .framer-1v5wvep, .framer-Hxu5t .framer-ci25vt, .framer-Hxu5t .framer-1xvpg7m { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1xo1qc8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 96px 0px 96px 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-idq60l { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 70px 0px 70px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-17z24zp { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1nn4j1g { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-2e6ty8 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Hxu5t .framer-1wfnei4 { flex: none; height: 56px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1iufrrh { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-vu6n6l { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-Hxu5t .framer-enju40 { align-content: flex-start; align-items: flex-start; border-bottom-left-radius: 14px; border-bottom-right-radius: 14px; border-top-left-radius: 14px; border-top-right-radius: 14px; cursor: pointer; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 440px; justify-content: flex-end; overflow: var(--overflow-clip-fallback, clip); padding: 24px; position: relative; text-decoration: none; width: 320px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-Hxu5t .framer-1xq9yjv { background: linear-gradient(180deg, rgba(24, 20, 14, 0) 45%, rgba(24, 20, 14, 0.72) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-Hxu5t .framer-1ojpjcc { background-color: rgba(24, 20, 14, 0.28); bottom: 0px; flex: none; left: 0px; opacity: 0; position: absolute; right: 0px; top: 0px; will-change: var(--framer-will-change-effect-override, transform); z-index: 2; }`,
        `.framer-Hxu5t .framer-1p9esj8 { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: 1px; justify-content: space-between; padding: 0px; pointer-events: none; position: relative; width: 100%; z-index: 3; }`,
        `.framer-Hxu5t .framer-1a3xge4 { align-content: center; align-items: center; background-color: var(--token-5f331653-3f9f-4364-ba5c-bd6c0b97d912, #d19617); border-bottom-left-radius: 80px; border-bottom-right-radius: 80px; border-top-left-radius: 80px; border-top-right-radius: 80px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 4px 16px 4px 16px; position: relative; width: min-content; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-Hxu5t .framer-1uua8jn { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-Hxu5t .framer-980vq { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 40px 70px 112px 70px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-4tg5zi { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; max-width: 1300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-ewxdm0 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 420px; }`,
        `.framer-Hxu5t .framer-1lwkpf1 { --border-bottom-width: 0px; --border-color: var(--token-41e9c7a7-1edf-4662-bae8-7dae9361c397); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-Hxu5t .framer-16m8gll-container, .framer-Hxu5t .framer-cxrvop-container, .framer-Hxu5t .framer-6bzopn-container, .framer-Hxu5t .framer-1yzaz72-container, .framer-Hxu5t .framer-2piut1-container, .framer-Hxu5t .framer-1mi24ga-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-1yiwil9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 12px 12px 0px 12px; position: relative; width: 100%; }`,
        `.framer-Hxu5t .framer-pexurn { align-content: center; align-items: center; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; border-top-left-radius: 28px; border-top-right-radius: 28px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 620px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 64px 58px 64px 58px; position: relative; width: 100%; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-Hxu5t .framer-y8bg9y { background: linear-gradient(180deg, rgba(24, 20, 14, 0.38) 0%, rgba(24, 20, 14, 0.62) 100%); bottom: 0px; flex: none; left: 0px; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-Hxu5t .framer-v2qnhp-container { bottom: 0px; flex: none; left: 0px; pointer-events: none; position: absolute; right: 0px; top: 0px; z-index: 0; }`,
        `.framer-Hxu5t .framer-13cv4a0 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; max-width: 1040px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-Hxu5t .framer-9r6c22 { flex: none; height: auto; max-width: 600px; opacity: 0.9; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-Hxu5t .framer-184ry6m { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: center; padding: 0px; position: relative; width: min-content; }`,
        `.framer-Hxu5t .framer-bnnwpm { flex: none; height: 0px; position: relative; width: 100%; }`,
        ...Oe,
        ...De,
        ...Se,
        ...Ae,
        ...Ze,
        ...tt,
        ...je,
        ...at,
        ...Ne,
        `.framer-Hxu5t[data-border="true"]::after, .framer-Hxu5t [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-Hxu5t.framer-72rtr7 { width: 810px; } .framer-Hxu5t .framer-1i2a23t { height: min-content; padding: 140px 32px 92px 32px; } .framer-Hxu5t .framer-nogmks { padding: 96px 40px 40px 40px; } .framer-Hxu5t .framer-1hk4ha { padding: 84px 40px 84px 40px; } .framer-Hxu5t .framer-5ql71q { flex-direction: column; } .framer-Hxu5t .framer-dwbjjr, .framer-Hxu5t .framer-1lwkpf1 { flex: none; width: 100%; } .framer-Hxu5t .framer-1xo1qc8 { padding: 72px 0px 72px 0px; } .framer-Hxu5t .framer-idq60l { padding: 0px 40px 0px 40px; } .framer-Hxu5t .framer-1wfnei4 { height: 40px; } .framer-Hxu5t .framer-enju40 { height: 390px; width: 280px; } .framer-Hxu5t .framer-980vq { padding: 40px 40px 84px 40px; } .framer-Hxu5t .framer-4tg5zi { flex-direction: column; gap: 40px; } .framer-Hxu5t .framer-ewxdm0 { width: 100%; } .framer-Hxu5t .framer-1yiwil9 { padding: 10px 10px 0px 10px; } .framer-Hxu5t .framer-pexurn { height: 520px; padding: 48px 32px 48px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-Hxu5t.framer-72rtr7 { width: 390px; } .framer-Hxu5t .framer-1i2a23t { height: min-content; padding: 112px 20px 20px 20px; } .framer-Hxu5t .framer-1x7nxe9 { flex-wrap: wrap; gap: 10px; width: 100%; } .framer-Hxu5t .framer-nogmks { padding: 76px 20px 40px 20px; } .framer-Hxu5t .framer-1hk4ha { padding: 68px 20px 68px 20px; } .framer-Hxu5t .framer-5ql71q { flex-direction: column; } .framer-Hxu5t .framer-dwbjjr { flex: none; gap: 12px; grid-template-columns: repeat(2, minmax(100px, 1fr)); width: 100%; } .framer-Hxu5t .framer-6skpby, .framer-Hxu5t .framer-1alfn16, .framer-Hxu5t .framer-16kjffk, .framer-Hxu5t .framer-17prkvo, .framer-Hxu5t .framer-1m20zw9, .framer-Hxu5t .framer-tb9pf5 { gap: 0px; height: min-content; justify-content: center; } .framer-Hxu5t .framer-1xo1qc8 { padding: 56px 0px 56px 0px; } .framer-Hxu5t .framer-idq60l { padding: 0px 20px 0px 20px; } .framer-Hxu5t .framer-1nn4j1g { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; } .framer-Hxu5t .framer-2e6ty8, .framer-Hxu5t .framer-1lwkpf1 { flex: none; width: 100%; } .framer-Hxu5t .framer-1wfnei4 { height: 32px; } .framer-Hxu5t .framer-enju40 { height: 330px; padding: 18px; width: 240px; } .framer-Hxu5t .framer-980vq { padding: 40px 20px 68px 20px; } .framer-Hxu5t .framer-4tg5zi { flex-direction: column; gap: 40px; } .framer-Hxu5t .framer-ewxdm0 { width: 100%; } .framer-Hxu5t .framer-1yiwil9 { padding: 8px 8px 0px 8px; } .framer-Hxu5t .framer-pexurn { height: 500px; padding: 40px 20px 40px 20px; } .framer-Hxu5t .framer-13cv4a0 { gap: 20px; }}`,
        `@media (min-width: 1200px) and (max-width: 1439.98px) { .framer-Hxu5t.framer-72rtr7 { width: 1200px; } .framer-Hxu5t .framer-1i2a23t { height: 820px; padding: 140px 44px 100px 44px; } .framer-Hxu5t .framer-dy26b9 { left: -439px; top: 596px; } .framer-Hxu5t .framer-ea0hvx { left: 217px; top: 53%; } .framer-Hxu5t .framer-nogmks { padding: 116px 56px 40px 56px; } .framer-Hxu5t .framer-1hk4ha { padding: 100px 56px 100px 56px; } .framer-Hxu5t .framer-1xo1qc8 { padding: 88px 0px 88px 0px; } .framer-Hxu5t .framer-idq60l { padding: 0px 56px 0px 56px; } .framer-Hxu5t .framer-980vq { padding: 40px 56px 100px 56px; } .framer-Hxu5t .framer-pexurn { height: 580px; padding: 56px 44px 56px 44px; }}`,
      ]),
      ($ = x(Ln, Rn, `framer-Hxu5t`)),
      ($.displayName = `Home`),
      ($.defaultProps = { height: 5322.5, width: 1440 }),
      ae(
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
                url: `https://fonts.gstatic.com/s/geist/v5/gyBhhwUxId8gMGYQMKR3pzfaWI_RruM4mJPby1QNtA.woff2`,
                weight: `500`,
              },
            ],
          },
          ...Kt,
          ...qt,
          ...Jt,
          ...Yt,
          ...Xt,
          ...Zt,
          ...en,
          ...tn,
          ...v(Ie),
          ...v(Ge),
          ...v(Pe),
          ...v(ze),
          ...v(Qe),
          ...v(nt),
          ...v(Te),
          ...v(ot),
          ...v(Ee),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = ne.get(kn(), n, r);
          return ve([() => i.preload(), () => C(I, {}, t), () => C(L, {}, t)], t);
        },
      }),
      (zn = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameraugiA20Il`,
            slots: [],
            annotations: {
              framerScrollSections: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"bML4dLXxC":{"layout":["fixed","auto"]},"atVUiphf6":{"layout":["fixed","auto"]},"YRDk2gnei":{"layout":["fixed","auto"]}}}`,
              framerIntrinsicHeight: `5322.5`,
              framerAcceptsLayoutTemplate: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1440`,
              framerImmutableVariables: `true`,
              framerResponsiveScreen: `true`,
              framerAutoSizeImages: `true`,
              framerColorSyntax: `true`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Bn();
export { zn as __FramerMetadata__, $ as default, an as queryParamNames };
//# sourceMappingURL=LO9BRGdmAWYaWQ0XlWmro9X5cczOth2Ktx8iViOq_hs.B1tsoC1w.mjs.map
