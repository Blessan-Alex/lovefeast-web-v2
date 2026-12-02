import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  I as o,
  L as s,
  M as c,
  N as l,
  O as u,
  P as d,
  R as f,
  S as p,
  T as m,
  _ as h,
  a as g,
  b as _,
  c as v,
  d as y,
  f as b,
  h as x,
  i as S,
  j as C,
  l as w,
  m as T,
  o as E,
  p as D,
  s as O,
  u as k,
  v as A,
  w as j,
  x as M,
  y as N,
} from "./react.Dxe_2v0O.mjs";
import {
  $ as ee,
  A as P,
  B as te,
  C as ne,
  D as re,
  E as F,
  F as ie,
  G as ae,
  H as oe,
  I as se,
  J as ce,
  K as le,
  L as ue,
  M as de,
  N as fe,
  O as pe,
  P as me,
  Q as I,
  R as L,
  S as he,
  T as R,
  U as ge,
  V as _e,
  W as ve,
  X as z,
  Y as ye,
  Z as be,
  _ as xe,
  a as Se,
  b as Ce,
  c as we,
  d as Te,
  et as Ee,
  f as De,
  g as Oe,
  h as ke,
  i as Ae,
  j as je,
  k as Me,
  l as Ne,
  m as Pe,
  n as Fe,
  o as Ie,
  p as Le,
  q as Re,
  r as ze,
  s as Be,
  u as Ve,
  v as He,
  w as Ue,
  x as We,
  y as Ge,
  z as Ke,
} from "./motion.7CMlxStm.mjs";
function qe(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function Je(e) {
  return typeof e == `function`;
}
function Ye(e) {
  return typeof e == `boolean`;
}
function B(e) {
  return typeof e == `string`;
}
function Xe(e) {
  return Number.isFinite(e);
}
function Ze(e) {
  return Array.isArray(e);
}
function V(e) {
  return typeof e == `object` && !!e && !Ze(e);
}
function Qe(e) {
  for (let t in e) return !1;
  return !0;
}
function $e(e) {
  return e === void 0;
}
function et(e) {
  return e === null;
}
function tt(e) {
  return e == null;
}
function nt(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function rt(e) {
  return V(e) && Je(e.return);
}
function it(e) {
  return V(e) && Je(e.then);
}
function at(e) {
  return e instanceof Promise;
}
function ot(e) {
  return `url('${qe(e)}')`;
}
function st(e, t) {
  let n = t instanceof Error ? (t.stack ?? t.message) : t;
  return `${e ? `${e}\n` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:\n${n}` : `.`}`;
}
function H(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = Error(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function U(e, t) {
  throw t instanceof Error
    ? t
    : Error(
        t === void 0
          ? e
            ? `Unexpected value: ${e}`
            : `Application entered invalid state`
          : String(t)
      );
}
function ct() {
  return Pt.location.origin === `https://screenshot.framer.invalid`;
}
function lt(e, t, n = It) {
  if (e && !n.has(e) && typeof document < `u`) {
    if ((n.add(e), !t)) {
      if (!Lt) {
        let e = document.createElement(`style`);
        if (
          (e.setAttribute(`type`, `text/css`),
          e.setAttribute(`data-framer-css`, `true`),
          !document.head)
        ) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        if ((document.head.appendChild(e), e.sheet)) Lt = e.sheet;
        else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = Lt;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function ut(e) {
  return /^\p{White_Space}*$/u.test(e);
}
function dt(e) {
  let t = /* @__PURE__ */ new Set();
  for (let n of e.elements)
    ft(n) && !n.disabled && n.name && (n.name.startsWith(`__framer`) || t.add(n.name));
  return Array.from(t);
}
function ft(e) {
  return (
    e instanceof HTMLSelectElement ||
    e instanceof HTMLTextAreaElement ||
    (e instanceof HTMLInputElement &&
      ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type))
  );
}
function pt(e, t) {
  let n = Array.from(t.keys()).filter((t) => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function mt(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) return;
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(
        (n) => {
          typeof t[n] == `string` && e.append(n, t[n]);
        }
      );
    }
  } catch {}
}
function ht(e) {
  return typeof e == `number` ? e : e.startsWith(`--`) ? K.variable(e) : e === `` ? `""` : e;
}
function gt(e) {
  return e !== Jt && e !== Yt;
}
function _t(e) {
  for (let t in e) if (gt(t) && e?.[t] === !0) return !0;
  return !1;
}
function vt(e) {
  return (
    e.required &&
    e.willValidate &&
    e.type !== `checkbox` &&
    e.type !== `radio` &&
    e.value !== `` &&
    ut(e.value)
  );
}
function yt(e) {
  let t = e.ownerDocument.createElement(e.tagName === `SELECT` ? `select` : `input`);
  return ((t.required = !0), t.validationMessage);
}
function bt({ controlRef: e, onValid: t, onInvalid: n, onChange: r, onBlur: i, onFocus: a }) {
  let o = M.useRef(!1),
    s = M.useRef(),
    c = M.useCallback((e, t = !1) => {
      if (!e.willValidate) return !1;
      let n = s.current,
        r = e.validity.customError && (n?.element !== e || n.message !== e.validationMessage),
        i = o.current,
        a = vt(e);
      if (((o.current = t || (i && (a || r || _t(e.validity)))), r)) s.current = void 0;
      else {
        let t = o.current ? ` ` : a ? yt(e) : ``;
        ((t || e.validity.customError) && e.setCustomValidity(t),
          (s.current = t ? { element: e, message: t } : void 0));
      }
      return i && !o.current;
    }, []);
  M.useEffect(() => {
    let n = e.current;
    n && c(n) && t?.();
  });
  let l = M.useCallback(
      (e) => {
        n && (o.current || (c(e.currentTarget, !0), e.currentTarget.reportValidity(), n(e)));
      },
      [n, c]
    ),
    u = M.useCallback(
      (e) => {
        let n = c(e.currentTarget);
        (r?.(e), n && (e.target.reportValidity(), t?.()));
      },
      [t, r, c]
    ),
    d = M.useCallback(
      (e) => {
        if (!n) {
          i?.(e);
          return;
        }
        if (o.current) return;
        let t = e.currentTarget.validity;
        _t(t) || vt(e.currentTarget) ? l(e) : i?.(e);
      },
      [l, i, n]
    );
  return M.useMemo(() => ({ onInvalid: l, onChange: u, onBlur: d, onFocus: a }), [l, u, d, a]);
}
function xt(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return St(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return Ct(r);
    case `lower-roman`:
    case `upper-roman`:
      return Tt(r);
    default:
      return St(r);
  }
}
function St(e) {
  return String(e).length;
}
function Ct(e) {
  let t = 1;
  for (; wt(t) < e;) t++;
  return t;
}
function wt(e) {
  let t = 0;
  for (let n = 0; n < e; n++) t += 26 ** (n + 1);
  return t;
}
function Tt(e) {
  let t = 0;
  for (let n of en) {
    if (e < n) return t;
    t++;
  }
  let n = Math.floor((e - 888) / 1e3);
  return n >= 1 ? Math.max(t, n + 12) : t;
}
var Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  W,
  It,
  Lt,
  Rt,
  zt,
  G,
  Bt,
  Vt,
  Ht,
  Ut,
  K,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en;
function tn() {
  return (tn = e(() => {
    (o(),
      j(),
      (Et = () => {}),
      (Dt = f !== void 0),
      (Ot =
        Dt &&
        (s.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(s.userAgent))),
      (kt = Dt && typeof f.requestIdleCallback == `function`),
      (At = kt ? f.requestIdleCallback : setTimeout),
      (jt = () => Et),
      (Mt = () => !0),
      (Nt = () => !1),
      (Pt = Dt
        ? f
        : {
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => !1,
            ResizeObserver: void 0,
            onpointerdown: !1,
            onpointermove: !1,
            onpointerup: !1,
            ontouchstart: !1,
            ontouchmove: !1,
            ontouchend: !1,
            onmousedown: !1,
            onmousemove: !1,
            onmouseup: !1,
            devicePixelRatio: 1,
            scrollX: 0,
            scrollY: 0,
            location: { hash: ``, hostname: ``, href: ``, origin: ``, pathname: ``, search: `` },
            document: { baseURI: ``, cookie: ``, referrer: null },
            setTimeout: () => 0,
            clearTimeout: () => {},
            setInterval: () => 0,
            clearInterval: () => {},
            requestAnimationFrame: () => 0,
            cancelAnimationFrame: () => {},
            requestIdleCallback: () => 0,
            getSelection: () => null,
            matchMedia: (e) => ({
              matches: !1,
              media: e,
              onchange: () => {},
              addEventListener: () => {},
              removeEventListener: () => {},
              addListener: () => {},
              removeListener: () => {},
              dispatchEvent: () => !1,
            }),
            innerHeight: 0,
            innerWidth: 0,
            SVGSVGElement: {},
            open: function (e, t, n) {},
            __framer_events: [],
          }),
      (Ft = { target: ct() ? `EXPORT` : `PREVIEW`, zoom: 1 }),
      (W = {
        canvas: `CANVAS`,
        export: `EXPORT`,
        thumbnail: `THUMBNAIL`,
        preview: `PREVIEW`,
        current: () => Ft.target,
        hasRestrictions: () => {
          let e = Ft.target;
          return e === `CANVAS` || e === `EXPORT`;
        },
      }),
      (It = /* @__PURE__ */ new Set()),
      (Rt = `__framer`),
      (zt = /* @__PURE__ */ (function (e) {
        return (
          (e.Padding = `--framer-input-padding`),
          (e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`),
          (e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`),
          (e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`),
          (e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`),
          (e.CornerShape = `--framer-input-corner-shape`),
          (e.BorderColor = `--framer-input-border-color`),
          (e.BorderTopWidth = `--framer-input-border-top-width`),
          (e.BorderRightWidth = `--framer-input-border-right-width`),
          (e.BorderBottomWidth = `--framer-input-border-bottom-width`),
          (e.BorderLeftWidth = `--framer-input-border-left-width`),
          (e.BorderStyle = `--framer-input-border-style`),
          (e.Background = `--framer-input-background`),
          (e.FontFamily = `--framer-input-font-family`),
          (e.FontWeight = `--framer-input-font-weight`),
          (e.FontSize = `--framer-input-font-size`),
          (e.FontColor = `--framer-input-font-color`),
          (e.FontStyle = `--framer-input-font-style`),
          (e.FontLetterSpacing = `--framer-input-font-letter-spacing`),
          (e.FontTextAlignment = `--framer-input-font-text-alignment`),
          (e.FontLineHeight = `--framer-input-font-line-height`),
          (e.FontOpenType = `--framer-input-font-open-type-features`),
          (e.FontVariationAxes = `--framer-input-font-variation-axes`),
          (e.PlaceholderColor = `--framer-input-placeholder-color`),
          (e.BoxShadow = `--framer-input-box-shadow`),
          (e.FocusedBorderColor = `--framer-input-focused-border-color`),
          (e.FocusedBorderWidth = `--framer-input-focused-border-width`),
          (e.FocusedBorderStyle = `--framer-input-focused-border-style`),
          (e.FocusedBackground = `--framer-input-focused-background`),
          (e.FocusedBoxShadow = `--framer-input-focused-box-shadow`),
          (e.FocusedTransition = `--framer-input-focused-transition`),
          (e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`),
          (e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`),
          (e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`),
          (e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`),
          (e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`),
          (e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`),
          (e.InvalidTextColor = `--framer-input-invalid-text-color`),
          (e.IconBackgroundImage = `--framer-input-icon-image`),
          (e.IconMaskImage = `--framer-input-icon-mask-image`),
          (e.IconColor = `--framer-input-icon-color`),
          (e.IconContent = `--framer-input-icon-content`),
          (e.WrapperHeight = `--framer-input-wrapper-height`),
          e
        );
      })({})),
      (G = zt),
      (Bt = `framer-form-input`),
      (Vt = `framer-form-input-wrapper`),
      (Ht = `framer-form-input-empty`),
      (Ut = `framer-form-input-forced-focus`),
      (K = /* @__PURE__ */ (() => {
        function e(e, t) {
          let n = ` `;
          for (let e in t) {
            let r = t[e];
            (H(r !== void 0, "Encountered `undefined` in CSSDeclaration"),
              (n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${ht(r)}; `));
          }
          return e + ` {` + n + `}`;
        }
        return (
          (e.variable = (...e) => {
            let t = e[e.length - 1];
            H(t !== void 0, "Zero variables passed to `css.variable`");
            let n = t.startsWith(`--`) ? `var(${t})` : t;
            for (let t = e.length - 2; t >= 0; t--) n = `var(${e[t]}, ${n})`;
            return n;
          }),
          e
        );
      })()),
      (Wt = [
        K(`.${Bt}`, {
          padding: K.variable(G.Padding),
          background: `transparent`,
          fontFamily: K.variable(G.FontFamily),
          fontWeight: K.variable(G.FontWeight),
          fontSize: K.variable(G.FontSize),
          fontStyle: K.variable(G.FontStyle),
          color: K.variable(G.FontColor),
          fontFeatureSettings: K.variable(G.FontOpenType),
          fontVariationSettings: K.variable(G.FontVariationAxes),
          border: `none`,
          textOverflow: `ellipsis`,
          whiteSpace: `nowrap`,
          overflow: `hidden`,
          width: `100%`,
          height: K.variable(G.WrapperHeight, `100%`),
          letterSpacing: K.variable(G.FontLetterSpacing),
          textAlign: K.variable(G.FontTextAlignment),
          lineHeight: K.variable(G.FontLineHeight),
        }),
        K(`.${Bt}:focus-visible`, { outline: `none` }),
      ]),
      (Gt = [K(`.${Vt}`, { overflow: `hidden` })]),
      (Kt = `var(${G.BorderTopWidth}) var(${G.BorderRightWidth}) var(${G.BorderBottomWidth}) var(${G.BorderLeftWidth})`),
      (qt = [
        `.${Vt}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${G.BorderRadiusTopLeft});
        border-top-right-radius: var(${G.BorderRadiusTopRight});
        border-bottom-right-radius: var(${G.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${G.BorderRadiusBottomLeft});
        corner-shape: var(${G.CornerShape});
        border-color: var(${G.BorderColor});
        border-top-width: var(${G.BorderTopWidth});
        border-right-width: var(${G.BorderRightWidth});
        border-bottom-width: var(${G.BorderBottomWidth});
        border-left-width: var(${G.BorderLeftWidth});
        border-style: var(${G.BorderStyle});
        transition: var(${G.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`,
      ]),
      (Jt = `customError`),
      (Yt = `valid`),
      (Xt = {
        backgroundRepeat: `no-repeat`,
        backgroundSize: `16px`,
        maskRepeat: `no-repeat`,
        maskSize: `16px`,
        backgroundColor: K.variable(G.IconColor),
      }),
      (Zt = {
        content: ``,
        display: `block`,
        position: `absolute`,
        right: 0,
        top: 0,
        bottom: 0,
        width: `16px`,
        boxSizing: `content-box`,
        padding: K.variable(G.Padding),
        border: `none`,
        pointerEvents: `none`,
        ...Xt,
      }),
      (Qt = { display: `flex`, flexDirection: `column`, justifyContent: `flex-start` }),
      ($t = `--max-list-digits`),
      (en = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888]));
  }))();
}
function nn(e, t, n) {
  if (lv.has(e)) return;
  let r = Promise.resolve()
    .then(t)
    .then((t) => (lv.set(e, t), t))
    .catch((t) => {
      throw (lv.delete(e), console.warn(`Failed to preload lazy module from ${n}`, t), t);
    });
  (r.catch(Et), lv.set(e, r));
}
function rn(e, t) {
  Dt && (uv.set(e, t), dv.has(e) && nn(e, t, `registered loader ${e}`));
}
function an() {
  if (!Dt) return;
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`),
      n = t.getAttribute(`href`);
    if (!e || !n) continue;
    let r = e.startsWith(fv),
      i = r ? e.slice(1) : e;
    if (!i) continue;
    dv.add(i);
    let a = uv.get(i);
    a
      ? nn(i, a, `registered loader ${i}`)
      : r &&
        nn(
          i,
          () =>
            import(
              /* @vite-ignore */
              n
            ),
          n
        );
  }
}
function on(e) {
  return typeof e == `object` && !!e && !T(e) && mv in e;
}
function sn(e, t) {
  if (t in e) return e[t];
  throw Error(`Module does not contain export '${t}'`);
}
function cn(e, t = `default`, n) {
  n && rn(n, e);
  let r,
    i,
    a,
    o = () => {
      if (i || !n || !lv.has(n)) return;
      let e = lv.get(n);
      at(e) ? s(() => e) : (i = sn(e, t));
    },
    s = (e) =>
      i
        ? Promise.resolve(i)
        : ((r ||= e()
            .then((e) => {
              let n = sn(e, t);
              return ((i = n), n);
            })
            .catch((e) => {
              a = e;
            })),
          r),
    c = !1,
    l = D(function (t, r) {
      if (
        (N(() => {
          c = !0;
        }, []),
        a)
      )
        throw a;
      if ((o(), n !== void 0 && pv !== void 0 && pv.add(n), !i)) throw s(e);
      return /* @__PURE__ */ E(i, { ref: r, ...t });
    });
  return (
    (l.preload = () => (o(), s(e))),
    (l.getStatus = () => ({ hasLoaded: i !== void 0, hasRendered: c })),
    l
  );
}
function ln(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function un(e) {
  return e === null || !(gv in e) ? !1 : typeof e.equals == `function`;
}
function dn(e, t) {
  return e === t || (e !== e && t !== t);
}
function fn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!dn(e[r], t[r])) return !1;
  return !0;
}
function pn(e, t) {
  let n = e.length;
  if (n !== t.length) return !1;
  for (let r = n; r-- !== 0;) if (!yn(e[r], t[r], !0)) return !1;
  return !0;
}
function mn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!dn(r, t.get(n))) return !1;
  return !0;
}
function hn(e, t) {
  if (e.size !== t.size) return !1;
  for (let [n, r] of e.entries()) if (!yn(r, t.get(n), !0)) return !1;
  return !0;
}
function gn(e, t) {
  if (e.size !== t.size) return !1;
  for (let n of e.keys()) if (!t.has(n)) return !1;
  return !0;
}
function _n(e, t) {
  let n = hv(e);
  if (n.length !== hv(t).length) return !1;
  for (let r of n)
    if (!ln(t, r) || (!(r === `_owner` && ln(e, `$$typeof`) && e.$$typeof) && !dn(e[r], t[r])))
      return !1;
  return !0;
}
function vn(e, t) {
  let n = hv(e);
  if (n.length !== hv(t).length) return !1;
  for (let r of n)
    if (!ln(t, r) || (!(r === `_owner` && ln(e, `$$typeof`) && e.$$typeof) && !yn(e[r], t[r], !0)))
      return !1;
  return !0;
}
function yn(e, t, n) {
  if (e === t) return !0;
  if (!e || !t) return e !== e && t !== t;
  let r = typeof e;
  if (r !== typeof t || r !== `object`) return !1;
  let i = Array.isArray(e),
    a = Array.isArray(t);
  if (i && a) return n ? pn(e, t) : fn(e, t);
  if (i !== a) return !1;
  let o = e instanceof Map,
    s = t instanceof Map;
  if (o && s) return n ? hn(e, t) : mn(e, t);
  if (o !== s) return !1;
  let c = e instanceof Set,
    l = t instanceof Set;
  if (c && l) return gn(e, t);
  if (c !== l) return !1;
  let u = e instanceof Date,
    d = t instanceof Date;
  if (u && d) return e.getTime() === t.getTime();
  if (u !== d) return !1;
  let f = e instanceof RegExp,
    p = t instanceof RegExp;
  return f && p
    ? e.toString() === t.toString()
    : f === p
      ? un(e) && un(t)
        ? e.equals(t)
        : n
          ? vn(e, t)
          : _n(e, t)
      : !1;
}
function bn(e, t, n = !0) {
  try {
    return yn(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message))
      return (
        console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message),
        !1
      );
    throw e;
  }
}
function xn(e) {
  return M.useCallback((t) => e[t], [e]);
}
function Sn({ api: e, children: t }) {
  return /* @__PURE__ */ E(_v.Provider, { value: e, children: t });
}
function Cn() {
  return M.useContext(_v);
}
function wn({ routes: e, children: t }) {
  let n = xn(e),
    r = C(() => ({ getRoute: n }), [n]);
  return /* @__PURE__ */ E(_v.Provider, { value: r, children: t });
}
function Tn() {
  let e = Cn(),
    n = t(vv),
    r = n?.routeId ?? e.currentRouteId,
    i = n?.routeId ? n.pathVariables : e.currentPathVariables,
    a = n?.routeId ? void 0 : e.currentCanonicalPathVariables,
    o = r ? e.getRoute?.(r) : void 0;
  return C(() => {
    if (r && o) return { ...o, id: r, pathVariables: i, canonicalPathVariables: a };
  }, [a, r, i, o]);
}
function En() {
  let e = Tn();
  if (e) return `${e.id}-${JSON.stringify(e.pathVariables)}`;
}
function Dn(e) {
  let t = Tn(),
    n = M.useRef(t);
  !bn(n.current, t) && t && ((n.current = t), e(t));
}
function On(e, t) {
  if (t && e) return e.elements && t in e.elements ? e.elements[t] : t;
}
function kn(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`],
    n = (e) => {
      let n = e.type;
      t.includes(n) && performance.mark(`framer-navigation-input`, { detail: { type: n } });
    };
  for (let r = 0; r < t.length; r++) document.addEventListener(t[r], n, { signal: e });
  return () => {
    for (let e = 0; e < t.length; e++) document.removeEventListener(t[e], n);
  };
}
function An(e) {
  return !(!Number.isInteger(e) || e < 0 || e > wv);
}
function jn(e) {
  return !(!Number.isInteger(e) || e < 0 || e > Cv);
}
function Mn(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function Nn(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function Pn(e) {
  let t = atob(e),
    n = t.length,
    r = new Uint8Array(n);
  for (let e = 0; e < n; e++) r[e] = t.charCodeAt(e);
  return r.buffer;
}
function Fn(e, t) {
  if (!t) return e;
  let n = {};
  for (let r of Object.keys(e)) n[r] = t[r] ?? e[r];
  return n;
}
function In(e, t, n) {
  return Ln(JSON.parse(e), t, n);
}
function Ln(e, t, n) {
  let r = Fn(Av, n?.operations);
  if (typeof e == `number`) return s(e, !0);
  if (!Array.isArray(e) || e.length === 0) throw Error(`Invalid input`);
  let i = e,
    a = Array(i.length),
    o = null;
  function s(e, n = !1) {
    if (e === -1) return r.fromPrimitive(void 0);
    if (e === -3) return r.fromPrimitive(NaN);
    if (e === -4) return r.fromPrimitive(1 / 0);
    if (e === -5) return r.fromPrimitive(-1 / 0);
    if (e === -6) return r.fromPrimitive(-0);
    if (n || typeof e != `number`) throw Error(`Invalid input`);
    if (e in a) return a[e];
    if (e >= i.length) throw Error(`Invalid input`);
    let c = i[e];
    if (!c || typeof c != `object`) a[e] = r.fromPrimitive(c);
    else if (Array.isArray(c)) {
      if (typeof c[0] == `string`) {
        let n = c[0],
          l = t && Object.hasOwn(t, n) ? t[n] : void 0;
        if (l) {
          let t = c[1];
          if ((typeof t != `number` && (t = i.push(c[1]) - 1), Object.hasOwn(a, t)))
            return (a[e] = l(a[t]));
          if (((o ??= /* @__PURE__ */ new Set()), o.has(t)))
            throw Error(`Invalid circular reference`);
          return (o.add(t), (a[e] = l(s(t))), o.delete(t), a[e]);
        }
        switch (n) {
          case `Date`:
            a[e] = r.fromISOString(c[1]);
            break;
          case `Set`:
            let t = r.createSet();
            a[e] = t;
            for (let e = 1; e < c.length; e += 1) r.addValue(t, s(c[e]));
            break;
          case `Map`:
            let o = r.createMap();
            a[e] = o;
            for (let e = 1; e < c.length; e += 2) r.addEntry(o, s(c[e]), s(c[e + 1]));
            break;
          case `RegExp`:
            a[e] = r.fromRegExpInfo(c[1], c[2]);
            break;
          case `Object`: {
            let t = c[1];
            if (typeof i[t] == `object` && i[t][0] !== `BigInt`) throw Error(`Invalid input`);
            a[e] = r.box(s(t));
            break;
          }
          case `BigInt`:
            a[e] = r.fromPrimitive(BigInt(c[1]));
            break;
          case `null`:
            let l = r.createNullPrototypeObject();
            a[e] = l;
            for (let e = 1; e < c.length; e += 2) {
              let t = c[e];
              if (typeof t != `string`) throw Error(`Cannot parse an object with a non-string key`);
              if (t === `__proto__`)
                throw Error("Cannot parse an object with a `__proto__` property");
              r.set(l, t, s(c[e + 1]));
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`: {
            if (i[c[1]][0] !== `ArrayBuffer`) throw Error(`Invalid data`);
            let t = s(c[1]);
            a[e] = r.fromViewInfo(n, t, c[2], c[3]);
            break;
          }
          case `ArrayBuffer`: {
            let t = c[1];
            if (typeof t != `string`) throw Error(`Invalid ArrayBuffer encoding`);
            a[e] = r.fromArrayBuffer(Dv(t));
            break;
          }
          case `URL`:
          case `URLSearchParams`:
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            a[e] = r.fromStringValue(n, c[1]);
            break;
          default:
            throw Error(`Unknown type ${n}`);
        }
      } else if (c[0] === -7) {
        let t = c[1];
        if (!jn(t)) throw Error(`Invalid input`);
        let n = r.createSparseArray(t);
        a[e] = n;
        for (let e = 2; e < c.length; e += 2) {
          let i = c[e];
          if (!An(i) || i >= t) throw Error(`Invalid input`);
          r.set(n, i, s(c[e + 1]));
        }
      } else {
        let t = r.createArray(c.length);
        a[e] = t;
        for (let e = 0; e < c.length; e += 1) {
          let n = c[e];
          n !== -2 && r.set(t, e, s(n));
        }
      }
    } else {
      let t = r.createObject();
      a[e] = t;
      for (let e of Object.keys(c)) {
        if (e === `__proto__`) throw Error("Cannot parse an object with a `__proto__` property");
        r.set(t, e, s(c[e]));
      }
    }
    return a[e];
  }
  return s(0);
}
function Rn(e, t, n = `lazy`) {
  switch ((Pt.__framer_events?.push([e, zn(t), n]), e)) {
    case `published_site_click`: {
      let e = t,
        { trackingId: n, href: r } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:click`, { detail: { trackingId: n, href: r, ...Bn(e) } })
        );
      break;
    }
    case `published_site_form_submit`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:formsubmit`, { detail: { trackingId: n, ...Bn(e) } })
        );
      break;
    }
    case `published_site_pageview`: {
      let e = t;
      document.dispatchEvent(
        new CustomEvent(`framer:pageview`, { detail: { framerLocale: e.framerLocale, ...Bn(e) } })
      );
      break;
    }
    case `published_site_trigger_invoke`: {
      let e = t,
        { trackingId: n } = e;
      n &&
        document.dispatchEvent(
          new CustomEvent(`framer:triggerinvoke`, { detail: { trackingId: n, ...Bn(e) } })
        );
      break;
    }
  }
}
function zn(e) {
  if (!(`controlWebPageId` in e) && !(`abTestingVariantName` in e)) return e;
  let { controlWebPageId: t, abTestingVariantName: n, ...r } = e;
  return r;
}
function Bn({ abTestId: e, webPageId: t, controlWebPageId: n, abTestingVariantName: r }) {
  return {
    abTestId: e,
    abTestingVariantId: n === void 0 ? void 0 : (t ?? void 0),
    abTestingVariantName: n === void 0 ? void 0 : r,
    webPageId: n ?? t,
  };
}
function Vn(e) {
  return B(e) && (e === `` || jv.test(e));
}
function Hn() {
  return {
    [Mv.QueryCache]: /* @__PURE__ */ new Map(),
    [Mv.CollectionUtilsCache]: /* @__PURE__ */ new Map(),
  };
}
function Un() {
  if (!Dt) return;
  if (Nv !== void 0) return Nv;
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      Nv = In(e.text) ?? Hn();
    } catch (e) {
      ((Nv = Hn()), console.warn(`Failed to parse handover data. Falling back to network.`, e));
    }
    return (
      At(() => {
        (e?.remove(), (e = null));
      }),
      Nv
    );
  }
}
function Wn(e, t) {
  if (
    (console.warn(
      st(
        `Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`
      )
    ),
    Math.random() < 0.01)
  ) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    Rn(`published_site_load_error`, { message: String(e), stack: t });
  }
}
function Gn(e, t) {
  let n = Un();
  return n ? n[e].has(t) : !1;
}
function Kn(e, t) {
  let n = Un();
  if (!n) return;
  let r = n[e];
  if (!r.has(t)) return;
  let i = r.get(t);
  return (r.delete(t), i);
}
function qn(e) {
  return e?.id ?? `default`;
}
function Jn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function Yn(e) {
  return (t) => {
    if (!e) return;
    let n = e[t];
    if (!n) return;
    if (Lv.has(n)) return Lv.get(n);
    let r = new zv(n, t);
    return (Lv.set(n, r), r);
  };
}
function Xn({ children: e, collectionUtils: t }) {
  let n = C(() => ({ get: Yn(t) }), [t]);
  return /* @__PURE__ */ E(Rv.Provider, { value: n, children: e });
}
function Zn() {
  return t(Rv);
}
function Qn(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
function $n() {
  return s === void 0 ? void 0 : s;
}
function er() {
  let e = $n();
  return e ? Bv.test(e.platform) : !1;
}
function tr() {
  let e = $n();
  return e
    ? Vv.test(e.platform)
      ? !0
      : Hv.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2
    : !1;
}
function nr() {
  return er() || tr();
}
function rr() {
  let e = $n();
  return e ? Uv.test(e.userAgent) : !1;
}
function ir() {
  let e = $n();
  return e ? Wv.test(e.userAgent) && Gv.test(e.vendor) && !rr() : !1;
}
function ar() {
  let e = $n();
  return e ? Kv.test(e.userAgent) && qv.test(e.vendor) : !1;
}
function or() {
  let e = $n();
  return e ? Jv.test(e.userAgent) : !1;
}
function sr() {
  return typeof document == `object`;
}
function cr() {
  let e = $n();
  if (!e) return -1;
  let t = Yv.exec(e.userAgent);
  return t?.[1] ? parseFloat(t[1]) : -1;
}
function lr() {
  let e = $n();
  return e ? Xv.test(e.userAgent) : !1;
}
function ur() {
  return !1;
}
function dr() {
  let e = $n();
  return e && Zv.test(e.userAgent) ? `tablet` : e && Qv.test(e.userAgent) ? `phone` : `desktop`;
}
function fr() {
  return dr() === `desktop`;
}
function pr(e) {
  return nr() ? e.metaKey : e.ctrlKey;
}
function mr() {}
async function hr() {}
function gr(e) {
  return typeof e == `function` ? e() : e;
}
function _r(e, t) {
  return ny[e] > ny[t];
}
function vr() {
  if (typeof scheduler < `u`) return scheduler;
}
function yr(e, t) {
  let n = e?.priority,
    r = vr();
  return n === `background`
    ? (t?.() ?? Qn(1))
    : r?.yield
      ? r.yield(e).catch(mr)
      : r?.postTask
        ? r.postTask(mr, e).catch(mr)
        : t
          ? t()
          : n === `user-blocking`
            ? ry
            : Qn(0);
}
function br(e, t, n) {
  let r = -1 / 0,
    i,
    a = /* @__PURE__ */ new Set();
  function o() {
    for (let e of a) e();
    a.clear();
  }
  function s() {
    return document.hidden ? (o(), !0) : !1;
  }
  function c() {
    sr() && (document.addEventListener(`visibilitychange`, s), f.addEventListener(`pagehide`, o));
  }
  function l(n) {
    return new Promise((r) => {
      (setTimeout(r, iy),
        e(() => {
          yr(n, t).then(r);
        }));
    });
  }
  function u(e) {
    return sr()
      ? new Promise((t) => {
          let n = !0,
            r = () => {
              n && ((n = !1), a.delete(r), t());
            };
          (a.add(r), s() || c(), e.then(r, r));
        })
      : e;
  }
  function d(e, n) {
    let { continueAfter: r, ensureContinueBeforeUnload: i, ...a } = e,
      o = (n ?? r === `paint`) ? l(a) : yr(a, t);
    return i ? u(o) : o;
  }
  function p(e, t, n) {
    n && e.pendingPaintYieldCount++;
    let a = d(t, n),
      o = t.signal,
      s = !0,
      c = (t) => {
        s &&
          ((s = !1),
          o?.removeEventListener(`abort`, l),
          t && (r = performance.now()),
          n && e.pendingPaintYieldCount--,
          i === e && e.pendingPaintYieldCount === 0 && (i = void 0));
      },
      l = () => c(!1);
    return (
      o?.aborted ? l() : o?.addEventListener(`abort`, l, { once: !0 }),
      a.then(
        () => c(!0),
        () => c(!0)
      ),
      a
    );
  }
  function m(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now(),
        o = t ?? (e.priority === `user-blocking` ? $v : ey),
        s = sr() && document.hidden ? ty : o;
      if (n - r < s) return;
      ((a = { pendingPaintYieldCount: 0 }), (i = a));
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== !1);
    return p(a, e, o);
  }
  function h(e) {
    let { batch: n, batchDuration: r, ...i } = e ?? {};
    return !sr() && !t ? (n ? void 0 : ry) : n ? m(i, r) : d(i);
  }
  return h;
}
function xr(e, t = !1) {
  let n = ``;
  if (f !== void 0) {
    if (t) n = f.location.search;
    else {
      let e = f.history?.state?.queryParamBackAnchorSearch;
      n = e === void 0 ? f.location.search : e === `` ? `` : `?${e}`;
    }
  }
  return n ? Sr(n, e) : e;
}
function Sr(e, t) {
  let n = t.indexOf(`#`),
    r = n === -1 ? t : t.substring(0, n),
    i = n === -1 ? `` : t.substring(n),
    a = r.indexOf(`?`),
    o = a === -1 ? r : r.substring(0, a),
    s = a === -1 ? `` : r.substring(a),
    c = new URLSearchParams(s),
    l = new URLSearchParams(e);
  for (let [e, t] of l) c.has(e) || (e !== sy && c.append(e, t));
  let u = c.toString();
  return u === `` ? r + i : o + `?` + u + i;
}
async function Cr(e, t, n, r, i, a, o) {
  let s = e,
    c = !1,
    l = { ...a },
    u = Array.from(s.matchAll(cy)),
    d = await Promise.all(
      u.map(async (e) => {
        let s = e?.[0],
          u = e?.[1];
        if (!s || !u) throw Error(`Failed to replace path variables: unexpected regex match group`);
        let d = a[u];
        if (!d || !B(d)) throw Error(`No slug found for path variable ${u}`);
        let f = o?.get(i);
        if (!f || !t) return d;
        let p = f.getRecordIdBySlug(d, t),
          m = at(p) ? await p : p;
        if (!m) return d;
        let h = f.getSlugByRecordId(m, n),
          g = at(h) ? await h : h;
        if (!g) {
          c = !0;
          let e = f.getSlugByRecordId(m, r),
            t = at(e) ? await e : e;
          return (t && (l[u] = t), t ?? d);
        }
        return ((l[u] = g), g);
      })
    ),
    f = 0,
    p = ``,
    m = !1;
  for (let e = 0; e < u.length; e++) {
    let t = u[e],
      n = d[e];
    t &&
      n &&
      ((p += s.substring(f, t.index)),
      (f = (t.index ?? 0) + (t[0]?.length ?? 0)),
      (p += d[e]),
      (m = !0));
  }
  return (
    m && ((p += s.substring(f)), (s = p)),
    { path: s, pathVariables: l, isMissingInLocale: c }
  );
}
function wr(e, t) {
  return t ? `/${t}${e}` : e;
}
async function Tr({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o,
}) {
  let { path: s, pathLocalized: c } = r,
    l = c?.[t.id] ?? s,
    u = { path: l, pathVariables: i, isMissingInLocale: !1 };
  if (!l) return u;
  if (i && r.collectionId)
    try {
      u = await Cr(l, e, t, n, r.collectionId, i, a);
    } catch {}
  return (
    u.path !== void 0 && (u.path = wr(u.path, t.slug)),
    o && u.path && (u.path = xr(u.path, !0)),
    u
  );
}
async function Er({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a || !r || !n?.path) return;
  let o = Array.from(n.path.matchAll(cy)).at(-1)?.[1];
  if (!o) return;
  let s = r[o];
  if (B(s)) return a.getRecordIdBySlug(s, e ?? void 0);
}
async function Dr({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r }) {
  if (!e || e.id === "default") return;
  let i = n?.collectionId;
  if (!i) return;
  let a = t?.get(i);
  if (!a?.getContentLocaleIdByRecordId) return;
  let o = await Er({ activeLocale: e, collectionUtils: t, currentRoute: n, pathVariables: r });
  if (o) return a.getContentLocaleIdByRecordId(o, e);
}
async function Or({
  activeLocale: e,
  defaultLocale: t,
  collectionUtilsCache: n,
  locales: r,
  pathVariables: i,
  route: a,
  routeId: o,
}) {
  if (!e || !a) return {};
  let s =
      (await Dr({ activeLocale: e, collectionUtils: n, currentRoute: a, pathVariables: i })) ??
      a.canonicalLocaleIdByLocaleId?.[e.id],
    c = s ? r.find(({ id: e }) => e === s) : void 0;
  if (!c || c.id === e.id) return { contentLocaleId: s };
  let { pathVariables: l } = await Tr({
    currentLocale: e,
    nextLocale: c,
    defaultLocale: t,
    route: a,
    routeId: o,
    pathVariables: i,
    collectionUtils: n,
    preserveQueryParams: !1,
  });
  return bn(l ?? {}, i ?? {}, !1)
    ? { contentLocaleId: s }
    : { contentLocaleId: s, canonicalPathVariables: l };
}
async function kr(e, t, n, r, i) {
  if (!n) return t;
  let a = await Ar(e, t, n, r, i),
    o = n.includedLocales,
    s = [];
  for (let e of t) (!o || o.includes(e.id)) && (!a || a.has(e.id)) && s.push(e);
  return s;
}
async function Ar(e, t, n, r, i) {
  let { collectionId: a } = n;
  if (!a || !e || !r) return null;
  let { path: o } = n;
  if (!o) return null;
  let s = Array.from(o.matchAll(cy)).pop();
  if (!s) return null;
  let c = s?.[0],
    l = s?.[1];
  if (!c || !l) throw Error(`Failed to replace path variables: unexpected regex match group`);
  let u = r[l];
  if (!u || !B(u)) throw Error(`No slug found for path variable ${l}`);
  let d = i?.get(a);
  if (!d) return null;
  let f = d.getRecordIdBySlug(u, e),
    p = at(f) ? await f : f;
  if (!p) return null;
  let m = /* @__PURE__ */ new Map();
  return (
    await Promise.all(
      t.map(async (e) => {
        let t = d.getSlugByRecordId(p, e),
          n = at(t) ? await t : t;
        n && m.set(e.id, n);
      })
    ),
    m
  );
}
function jr() {
  return M.useContext(dy);
}
function Mr() {
  let { currentRouteId: e, routes: t, currentPathVariables: n } = Cn(),
    { activeLocale: r, locales: i } = jr(),
    [a, o] = M.useState(() => (r ? [r] : [])),
    s = e ? t?.[e] : void 0,
    c = Zn();
  return (
    M.useEffect(() => {
      let e = !0;
      return (
        kr(r, i, s, n, c)
          .then((t) => {
            e &&
              M.startTransition(() => {
                o(t || (r ? [r] : []));
              });
          })
          .catch(() => {}),
        () => {
          e = !1;
        }
      );
    }, [r, i, c, s, n]),
    a
  );
}
function Nr() {
  return jr().activeLocale?.code ?? `en-US`;
}
function Pr() {
  return M.useContext(fy);
}
function Fr() {
  let e = Zn(),
    { getRoute: t } = Cn(),
    { activeLocale: n, locales: r } = jr();
  return u(
    (i, a, o) => {
      if (!i || !t) return;
      let s = t(i),
        { pathVariables: c } = a;
      return Lr(
        s,
        {
          routeId: i,
          pathVariables: c,
          locale: a.locale ?? n ?? void 0,
          locales: r,
          collectionUtils: e,
        },
        o
      );
    },
    [t, e, n, r]
  );
}
function Ir(e, t = !0) {
  let n = Fr();
  N(() => {
    if (t && py) for (let t of e) n(t, {});
  }, [e, t, n]);
}
async function Lr(e, t, n = {}) {
  if (!py || !e) return;
  let { priority: r = `background`, yieldBeforePreload: i = !0, shouldLoadRouteData: a = !0 } = n,
    o = e.page;
  if (!o || !on(o)) return;
  let s = a && !!t;
  if (!o.getStatus().hasLoaded || s) {
    i && (await oy({ priority: r }));
    try {
      let n = await o.preload();
      s && t && n && (await Rr(n, e, t, r));
    } catch {}
  }
}
async function Rr(e, t, n, r) {
  let i = e.loader;
  if (!i?.load) return;
  let { canonicalPathVariables: a } = await Or({
      activeLocale: n.locale ?? null,
      defaultLocale: n.locales?.find((e) => e.id === bv),
      collectionUtilsCache: n.collectionUtils,
      locales: n.locales ?? [],
      pathVariables: n.pathVariables,
      route: t,
      routeId: n.routeId,
    }),
    o = {
      signal: n.signal ?? new AbortController().signal,
      pathVariables: n.pathVariables ?? {},
      canonicalPathVariables: a,
      routeId: n.routeId,
      locale: n.locale,
      priority: r,
      collectionUtils: n.collectionUtils,
    };
  try {
    await i.load({}, o);
  } catch {}
}
function zr() {
  if (my) return;
  my = !0;
  let e = !1,
    t = () => {
      e = !0;
    };
  (f.addEventListener(`popstate`, t, { once: !0 }),
    queueMicrotask(() => {
      if ((f.removeEventListener(`popstate`, t), e)) {
        let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
        (console.error(e), Rn(`published_site_load_recoverable_error`, { message: e }));
      }
    }));
}
function Br({ children: e, value: t }) {
  return /* @__PURE__ */ E(hy.Provider, { value: t, children: e });
}
function Vr() {
  return M.useContext(hy);
}
function Hr(e, t, { global: n, routes: r }) {
  return r[e]?.[t] || n;
}
function Ur(e) {
  let t = gy,
    n = e.next(0),
    r = [n.value];
  for (; !n.done && t < _y;) ((n = e.next(t)), r.push(n.value), (t += gy));
  return (
    r.length === 1 && r.push(n.value),
    { easing: `linear(${r.join(`,`)})`, duration: t - gy }
  );
}
function Wr(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function Gr(e) {
  let { innerWidth: t, innerHeight: n } = f,
    [r, i] = Wr(e.x),
    [a, o] = Wr(e.y);
  return { x: i === `px` ? r : (r / 100) * t, y: o === `px` ? a : (a / 100) * n };
}
function Kr(e) {
  let [t, n] = Wr(e);
  return n === `px` ? `calc(100% - ${t}px)` : `${100 - t}%`;
}
function qr(e) {
  let { x: t, y: n } = Gr(e);
  return Math.hypot(Math.max(t, f.innerWidth - t), Math.max(n, f.innerHeight - n));
}
function Jr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  return (e.mask && (i += r?.makeKeyframe?.(e.mask, t, n) || ``), i);
}
function Yr(e) {
  return e ? by[e] : void 0;
}
function Xr(e, { transition: t, ...n }) {
  let r = `view-transition-` + e,
    i = { duration: `0s`, easing: `linear` };
  if (t.type === `tween`)
    ((i.duration = t.duration + `s`), (i.easing = `cubic-bezier(${t.ease.join(`,`)})`));
  else if (Zr(t)) {
    let { easing: e, duration: n } = Ur(
      de({ keyframes: [0, 1], ...Qr(t), restDelta: 0.001, restSpeed: 1e-4 })
    );
    ((i.duration = n + `ms`), (i.easing = e));
  }
  let a = Yr(n?.mask?.type),
    o = Jr(n, `start`, e, a),
    s = Jr({ ...xy, mask: n.mask }, `end`, e, a);
  return (
    e === `exit` && ([o, s] = [s, o]),
    `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `
  );
}
function Zr(e) {
  return e.type === `spring`;
}
function Qr(e) {
  return e.durationBasedSpring
    ? { duration: e.duration * 1e3, bounce: e.bounce }
    : { stiffness: e.stiffness, damping: e.damping, mass: e.mass };
}
function $r({ exit: e = Cy, enter: t }) {
  let n = document.createElement(`style`);
  n.id = Sy;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  ((e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) &&
    (r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `),
    (r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `),
    (r += Xr(`exit`, e)),
    (r += Xr(`enter`, t)),
    (n.textContent = r),
    document.head.appendChild(n));
}
function ei() {
  At(() => {
    He.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(Sy);
      e && document.head.removeChild(e);
    });
  });
}
function ti() {
  return !!document.startViewTransition;
}
function ni(e) {
  return new Promise((t) => {
    He.render(() => {
      (performance.mark(`framer-vt-style`), $r(e), t());
    });
  });
}
async function ri(e, t, n) {
  if (!ti()) {
    e();
    return;
  }
  if ((await ni(t), n?.aborted)) return;
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    (performance.mark(`framer-vt-freeze`),
      !n?.aborted && (n?.addEventListener(`abort`, () => r.skipTransition()), await e()));
  });
  return (
    r.updateCallbackDone
      .then(() => {
        performance.mark(`framer-vt-unfreeze`);
      })
      .catch(wy),
    Promise.all([r.ready, r.finished])
      .then(() => {
        (performance.mark(`framer-vt-finished`), ei());
      })
      .catch(wy),
    r
  );
}
function ii() {
  let e = Vr(),
    t = _(void 0);
  return (
    N(() => {
      t.current &&= (t.current(), void 0);
    }),
    u(
      (n, r, i, a) => {
        let o = Hr(n, r, e);
        if (o) {
          let e = new Promise((e) => {
            t.current = e;
          });
          return ri(
            async () => {
              (i(), await e);
            },
            o,
            a
          );
        }
        i();
      },
      [e]
    )
  );
}
function ai(e, t) {
  At(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) return;
    let r = new URL(e, t);
    ((r.search = ``), n.setAttribute(`href`, r.toString()));
  });
}
function oi(e, t) {
  At(() => {
    let n = document.querySelector(`link[rel='canonical'][data-framer-generated-canonical]`);
    if (
      !e ||
      document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)
    ) {
      n?.remove();
      return;
    }
    let r = new URL(e, t ?? document.baseURI);
    ((r.search = ``), (r.hash = ``));
    let i = n ?? document.createElement(`link`);
    (i.setAttribute(`rel`, `canonical`),
      i.setAttribute(`data-framer-generated-canonical`, ``),
      i.setAttribute(`href`, r.toString()),
      document.head.append(i));
  });
}
function si(e) {
  At(() => {
    let t = Array.from(
      document.querySelectorAll(`link[rel='alternate'][hreflang][data-framer-generated-hreflang]`)
    );
    if (document.querySelector(`link[rel='canonical']:not([data-framer-generated-canonical])`)) {
      for (let e of t) e.remove();
      return;
    }
    let n = /* @__PURE__ */ new Map();
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      t && n.set(t, e);
    }
    let r = /* @__PURE__ */ new Set();
    for (let { href: t, hrefLang: i } of e) {
      r.add(i);
      let e = n.get(i) ?? document.createElement(`link`);
      (e.setAttribute(`rel`, `alternate`),
        e.setAttribute(`data-framer-generated-hreflang`, ``),
        e.setAttribute(`href`, t),
        e.setAttribute(`hreflang`, i),
        document.head.append(e));
    }
    for (let e of t) {
      let t = e.getAttribute(`hreflang`);
      (!t || !r.has(t)) && e.remove();
    }
  });
}
//! Credit to Astro | MIT License
function ci(e, t, n, r = i) {
  r(() => {
    let t = async (e) => (await oy({ ...n, continueAfter: `paint` }), e()),
      r = t(e);
    return () => {
      (async () => {
        let e = await r;
        e && t(e);
      })();
    };
  }, t);
}
function li(e) {
  let t = _(/* @__PURE__ */ new Set());
  return (
    ci(
      () => {
        for (let e of t.current) e();
        t.current.clear();
      },
      void 0,
      { priority: `user-blocking` }
    ),
    u(
      (n) => {
        let r,
          i = new Promise((e) => {
            ((r = e), t.current.add(e));
          });
        if (!e) return { promise: i, measureDetail: n, ignore: null };
        let a = `${e}-start`,
          o = `${e}-end`,
          s = !1;
        return (
          performance.mark(a),
          i
            .finally(() => {
              s || (performance.mark(o), performance.measure(e, { start: a, end: o, detail: n }));
            })
            .catch((e) => {
              console.error(e);
            }),
          {
            promise: i,
            measureDetail: n,
            ignore: () => {
              ((s = !0), r && (t.current.delete(r), r()));
            },
          }
        );
      },
      [e]
    )
  );
}
function ui(e) {
  return V(e) && `routeId` in e;
}
function di(e = f.history.state) {
  return ui(e) ? e : void 0;
}
function fi(e) {
  return e?.entryId;
}
function pi(e) {
  Dy = e;
}
function mi() {
  return Dy;
}
function hi() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function gi(e, t) {
  return _i(e, fi(e) ?? fi(t));
}
function _i(e, t = hi()) {
  return { ...e, entryId: t };
}
function vi(e, t) {
  (performance.mark(`framer-history-replace`), pi(gi(e, di())), t && ai(t, f.location.href));
  let n =
    !t || t === f.location.href
      ? f.History.prototype.replaceState.bind(f.history)
      : f.history.replaceState.bind(f.history);
  try {
    n(Dy, ``, t);
  } catch {}
}
function yi(e) {
  (performance.mark(`framer-history-replace`),
    pi(_i(e)),
    History.prototype.replaceState.call(f.history, Dy, ``, void 0));
}
function bi(e, t) {
  (performance.mark(`framer-history-push`), pi(_i(e)), ai(t, f.location.href), zr());
  try {
    f.history.pushState(Dy, ``, t);
  } catch {}
}
function xi({
  disabled: e,
  routeId: t,
  initialPathVariables: n,
  initialLocaleId: r,
  initialContentLocaleId: a,
  initialCanonicalPathVariables: o,
}) {
  i(() => {
    if (e) return;
    performance.mark(`framer-history-set-initial-state`);
    let i = f.location.hash ? f.location.hash.slice(1) : void 0;
    vi({
      ...di(),
      routeId: t,
      hash: i,
      pathVariables: n,
      localeId: r,
      contentLocaleId: a,
      canonicalPathVariables: o,
    });
  }, []);
}
function Si(e, t, n) {
  let r = ii(),
    i = li(`framer-route-change`),
    { onHistoryTraversal: a, usesCustomScrollRestoration: o } = e,
    s = o ? `manual` : `after-transition`,
    c = _(void 0),
    l = u(() => {
      (c.current?.resolve(), (c.current = void 0));
    }, []),
    d = u(
      async ({ state: e }) => {
        if (!ui(e)) return;
        let o = i({ popstate: !0 }),
          c = kn();
        (o.promise.finally(c), fi(mi()) !== (fi(e) ?? fi(di())) && a(), pi(e));
        let {
            routeId: u,
            hash: d,
            pathVariables: p,
            localeId: m,
            contentLocaleId: h,
            canonicalPathVariables: g,
          } = e,
          _ = B(d) ? d : f.location.hash ? f.location.hash.slice(1) : void 0,
          v = !1,
          y = () => {
            v ||=
              (n(
                u,
                B(m) ? m : void 0,
                _,
                f.location.pathname + f.location.search + f.location.hash,
                V(p) ? p : void 0,
                h,
                g,
                !0,
                o,
                !1
              ),
              !0);
          },
          b = s === `after-transition`;
        (await Promise.resolve(r(t.current, u, y))
          .then((e) => e?.updateCallbackDone)
          .catch(y)
          .finally(() => {
            b || l();
          }),
          await o.promise,
          b && l(),
          await f.navigation?.transition?.finished.catch(Et),
          Ey(),
          ai(f.location.href));
      },
      [t, i, a, l, n, r, s]
    ),
    p = u(
      (e) => {
        if (e.navigationType !== `traverse` || !e.canIntercept) return;
        let t = e.destination?.getState();
        ui(t) &&
          e.intercept({
            async handler() {
              (await new Promise((e, t) => {
                c.current = { resolve: e, reject: t };
              }),
                (c.current = void 0));
            },
            scroll: s,
          });
      },
      [s]
    );
  N(
    () => (
      f.addEventListener(`popstate`, d),
      Oy && f.navigation.addEventListener(`navigate`, p),
      () => {
        (f.removeEventListener(`popstate`, d),
          Oy && f.navigation.removeEventListener(`navigate`, p));
      }
    ),
    [d, p]
  );
}
async function Ci(e) {
  return (
    (await fetch(e, { method: `HEAD`, redirect: `manual` })).type === `opaqueredirect` &&
    ((f.location.href = f.location.origin + e), !0)
  );
}
function wi() {
  let e = Zn();
  return u((t) => Ti({ ...t, collectionUtils: e }), [e]);
}
async function Ti({ sitePrefix: e, ...t }) {
  let n = await Tr(t);
  if (n) {
    try {
      localStorage.preferredLocale = t.nextLocale.code;
    } catch {}
    try {
      if (!B(n.path)) throw Error(`Expected result.path to be a string`);
      if (
        (n.isMissingInLocale ||
          (t.route.includedLocales && !t.route.includedLocales.includes(t.nextLocale.id))) &&
        (await Ci(e + n.path))
      )
        return;
    } catch {}
    return n;
  }
}
function Ei(e) {
  let t = _(Promise.resolve()),
    n = _(),
    r = u(
      (r) => {
        if (r.navigationType === `traverse` || !r.canIntercept) return;
        let i = n.current;
        (i?.signal.addEventListener(`abort`, () => {
          i.abort(`user aborted`);
        }),
          r.intercept({ handler: () => t.current, scroll: e ? `manual` : `after-transition` }));
      },
      [e]
    );
  return u(
    (e, i, a) => {
      Oy
        ? ((t.current = e),
          (n.current = i),
          f.navigation.addEventListener(`navigate`, r),
          a?.(),
          e.finally(() => {
            t.current === e &&
              ((n.current = void 0), f.navigation.removeEventListener(`navigate`, r));
          }))
        : a?.();
    },
    [r]
  );
}
function Di(e) {
  let t = 0,
    n = e.length;
  for (; t < n && e[t] === `-`;) t++;
  for (; n > t && e[n - 1] === `-`;) n--;
  return e.slice(t, n);
}
function Oi(e) {
  return Di(e.trim().toLowerCase().replace(ky, `-`));
}
function ki({ children: e, value: t }) {
  return /* @__PURE__ */ E(jy.Provider, { value: t, children: e });
}
function Ai() {
  return t(jy);
}
function ji(e, t) {
  let n = h(() => ({ inputs: t, result: e() }))[0],
    r = _(!0),
    i = _(n),
    a =
      r.current || (t && i.current.inputs && bn(t, i.current.inputs, !1))
        ? i.current
        : { inputs: t, result: e() };
  return (
    N(() => {
      ((r.current = !1), (i.current = a));
    }, [a]),
    a.result
  );
}
function Mi(e, t) {
  return ji(() => e, t);
}
function Ni() {
  return f.location.search;
}
function Pi() {
  return ``;
}
function Fi(e) {
  return (
    Ny.add(e),
    f.addEventListener(`popstate`, e),
    () => {
      (Ny.delete(e), f.removeEventListener(`popstate`, e));
    }
  );
}
function Ii() {
  for (let e of Ny) e();
}
function Li({ children: e, routerRenderKey: t, currentRouteId: n, isNavigationCommitPending: i }) {
  let a = Ai() === `preview`,
    [o, s] = h({ routeId: n, search: `` });
  a && o.routeId !== n && s({ routeId: n, search: `` });
  let c = o.search,
    d = _(t);
  My(() => {
    d.current = t;
  }, [t]);
  let p = r(Fi, Ni, Pi),
    m = A(p),
    g = t !== A(t),
    v = a ? c : g ? p : m,
    y = u(
      async (e) => {
        if (a) {
          l(() => {
            s((t) =>
              t.routeId === n
                ? { routeId: n, search: e(new URLSearchParams(t.search)).toString() }
                : t
            );
          });
          return;
        }
        let r = i(),
          o = t;
        if ((await oy({ continueAfter: `paint` }), r || i() || d.current !== o)) return;
        let c = di();
        if (!c) return;
        let u = new URL(f.location.href),
          p = e(u.searchParams).toString();
        u.search = p;
        let m = c.queryParamBackAnchorSearch,
          h = f.location.search.slice(1),
          g = m === void 0 && p !== h,
          _ = m !== void 0 && p === m,
          v = { ...c, queryParamBackAnchorSearch: _ ? void 0 : (m ?? (g ? h : void 0)) },
          y = u.toString();
        (g || _ ? bi(v, y) : vi(v, y), Ii());
      },
      [n, i, a, t]
    ),
    b = ji(() => ({ urlSearchParams: new URLSearchParams(v), replaceSearchParams: y }), [v, y]);
  return /* @__PURE__ */ E(Py.Provider, { value: b, children: e });
}
function Ri({ parameterName: e }) {
  let n = _(e),
    { urlSearchParams: r, replaceSearchParams: i } = t(Py);
  return [
    C(() => r.getAll(n.current), [r]),
    u(
      async (e) => {
        Ze(e) &&
          (await i((t) => {
            let r = n.current,
              i = new URLSearchParams(),
              a = !1;
            for (let [n, o] of t.entries())
              if (n !== r) i.append(n, o);
              else if (!a) {
                a = !0;
                for (let t of e) B(t) && i.append(r, t);
              }
            if (!a) for (let t of e) B(t) && i.append(r, t);
            return i;
          }));
      },
      [i]
    ),
  ];
}
function zi({ initialValue: e, parameterName: t, optional: n }) {
  let r = _(n ? void 0 : B(e) ? e : ``),
    [i, a] = Ri({ parameterName: t });
  return [
    C(() => (i.length === 0 ? r.current : (i[0] ?? ``)), [i]),
    u(
      async (e) => {
        if (e === r.current) return a(yv);
        if (B(e)) return a([e]);
      },
      [a]
    ),
  ];
}
function Bi({ collectionId: e, initialValue: t, parameterName: n, optional: r }) {
  let i = Zn(),
    a = jr().activeLocale ?? void 0,
    o = _(r ? void 0 : t),
    [s, c] = zi({ initialValue: void 0, parameterName: n, optional: !0 });
  return [
    C(() => (B(s) ? Hi(Vi(i, e).getRecordIdBySlug(s, a)) : o.current), [i, e, a, s]),
    u(
      async (t) => {
        if ($e(t)) return c(void 0);
        let n = await Vi(i, e).getSlugByRecordId(t, a);
        B(n) && (await c(n));
      },
      [i, e, a, c]
    ),
  ];
}
function Vi(e, t) {
  let n = e?.get(t);
  return (H(n, () => `CollectionUtilsCache not found for collectionId: ${t}`), n);
}
function Hi(e) {
  if (at(e)) throw e;
  return e;
}
function Ui(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`))
    throw Error(`from/to paths are expected to be absolute`);
  let [n] = Wi(e),
    [r, i] = Wi(t),
    a = Gi(n, r);
  return (
    a === `` && (a = `.`),
    !a.startsWith(`.`) && !a.startsWith(`/`) && (a = `./` + a),
    a + `/` + i
  );
}
function Wi(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function Gi(e, t) {
  if (e === t || ((e = `/` + Ki(e)), (t = `/` + Ki(t)), e === t)) return ``;
  let n = e.length,
    r = n - 1,
    i = t.length - 1,
    a = r < i ? r : i,
    o = -1,
    s = 0;
  for (; s < a; s++) {
    let n = Ly(e, 1 + s);
    if (n !== Ly(t, 1 + s)) break;
    n === Iy && (o = s);
  }
  if (s === a) {
    if (i > a) {
      if (Ly(t, 1 + s) === Iy) return zy(t, 1 + s + 1);
      if (s === 0) return zy(t, 1 + s);
    } else r > a && (Ly(e, 1 + s) === Iy ? (o = s) : s === 0 && (o = 0));
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s)
    (s === n || Ly(e, s) === Iy) && (c += c.length === 0 ? `..` : `/..`);
  return `${c}${zy(t, 1 + o)}`;
}
function Ki(e) {
  let t = ``,
    n = 0,
    r = -1,
    i = 0,
    a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) a = Ly(e, o);
    else if (Vy(a)) break;
    else a = Iy;
    if (Vy(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Ly(t, t.length - 1) !== Fy || Ly(t, t.length - 2) !== Fy) {
            if (t.length > 2) {
              let e = Ry(t, By);
              (e === -1 ? ((t = ``), (n = 0)) : ((t = zy(t, 0, e)), (n = t.length - 1 - Ry(t, By))),
                (r = o),
                (i = 0));
              continue;
            }
            if (t.length !== 0) {
              ((t = ``), (n = 0), (r = o), (i = 0));
              continue;
            }
          }
        } else
          (t.length > 0 ? (t += `${By}${zy(e, r + 1, o)}`) : (t = zy(e, r + 1, o)),
            (n = o - r - 1));
      }
      ((r = o), (i = 0));
    } else a === Fy && i !== -1 ? ++i : (i = -1);
  }
  return t;
}
function qi(e) {
  if (!e) return ``;
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  return t.pathname === `/` || f.location.origin !== t.origin
    ? ``
    : t.pathname.endsWith(`/`)
      ? t.pathname.slice(0, -1)
      : t.pathname;
}
function Ji(e, t) {
  let n = e.replace(cy, (e, n) => t[n] ?? e);
  if (!n.includes(`:`)) return n;
}
function Yi(e, t, n) {
  let r = Object.assign({}, t.elements, n);
  if (e.startsWith(`:`)) {
    let n = e.slice(1),
      i = t.elementPatterns?.[n];
    if (i) return Ji(i, r);
  }
  if (e.includes(`:`)) return Ji(e, r);
  let i = t.elements?.[e];
  return i ? Ji(i, r) : e;
}
function Xi(
  e,
  {
    currentRoutePath: t,
    currentRoutePathLocalized: n,
    currentPathVariables: r,
    hash: i,
    pathVariables: a,
    hashVariables: o,
    relative: s = !0,
    preserveQueryParams: c,
    onlyHash: l = !1,
    siteCanonicalURL: u,
    localeId: d,
    localeSlug: p,
  }
) {
  let m;
  if ((i && e && (m = Yi(i, e, o)), l)) return m ?? ``;
  let h = t ?? `/`;
  (n && d && (h = n[d] ?? h), r && (h = h.replace(cy, (e, t) => String(r[t] || e))));
  let g = (d ? e?.pathLocalized?.[d] : void 0) ?? e?.path ?? `/`;
  a && (g = g.replace(cy, (e, t) => String(a[t] || e)));
  let _ = !!(h === g && m),
    v = !_ && a !== void 0 && t !== void 0 && e?.path !== void 0 && t === e.path && h !== g;
  if (s) {
    if (Hy.has(h) && f !== void 0) {
      let e = qi(u);
      g = Ui(f.location.pathname, e + g);
    } else g = Ui(h, g);
  } else g = wr(g, p);
  let y = _ || v;
  return ((c || y) && (g = xr(g, y)), m && (g = `${g}#${m}`), g);
}
function Zi(e, t) {
  let n = document.currentScript?.parentElement;
  n &&
    n.addEventListener(`submit`, (r) => {
      n.hasAttribute(e) || (r.preventDefault(), n.setAttribute(t, ``));
    });
}
function Qi() {
  return `(${Zi.toString()})("${Gy}","${Ky}")`;
}
function $i(e, t) {
  N(() => {
    let n = e.current;
    if (!n || (n.setAttribute(Gy, ``), !n.hasAttribute(Ky))) return;
    n.removeAttribute(Ky);
    let r = !1;
    return (
      queueMicrotask(() => {
        r || (n.reportValidity() && t(n));
      }),
      () => {
        r = !0;
      }
    );
  }, []);
}
function ea() {
  let e = new Event(`change`, { bubbles: !0 });
  return ((e[Uy] = 1), e);
}
function ta() {
  let e = new MouseEvent(`click`, { bubbles: !0 });
  return ((e[Uy] = 1), e);
}
function na(e) {
  return e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)
    ? `checked`
    : `value`;
}
function ra(e) {
  return Uy in e && e[Uy] === 1;
}
function ia(e) {
  return Wy in e.nativeEvent && e.nativeEvent[Wy] === 1;
}
function aa(e) {
  let t = _(!1),
    n = _(null),
    i = r(jt, Nt, qy);
  return (
    N(() => {
      if (!i) return;
      let r = n.current;
      if (t.current || !r) return;
      t.current = !0;
      let a = na(r),
        o = r[a];
      if (o === (a === `checked` ? !!e : e)) return;
      if (r.type === `radio` && o === !0) {
        ((r.checked = !1), r.dispatchEvent(ta()));
        return;
      }
      if (a === `checked`) {
        let e = ta();
        ((e[Wy] = 1), r.dispatchEvent(e), r.dispatchEvent(ta()));
        return;
      }
      if (r.nodeName === `SELECT`) {
        r.dispatchEvent(ea());
        return;
      }
      let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(r), a)?.set;
      if (!s) return;
      s.call(r, ``);
      let c = ea();
      ((c[Wy] = 1),
        r.dispatchEvent(c),
        queueMicrotask(() => {
          (s.call(r, o), r.dispatchEvent(ea()));
        }));
    }, [i]),
    n
  );
}
function oa() {
  if (!Jy) return;
  ((Xy = !0), performance.mark(`framer-react-event-handling-start`));
  let e = { capture: !0 },
    t = document.body;
  Jy.forEach((n) => t.addEventListener(n, Yy, e));
}
function sa() {
  return (
    N(() => {
      if (!Xy || !Jy) return;
      let e = { capture: !0 },
        t = document.body;
      (Jy.forEach((n) => t.removeEventListener(n, Yy, e)),
        (Jy = void 0),
        performance.mark(`framer-react-event-handling-end`));
    }, []),
    null
  );
}
function ca(e) {
  let t = !1;
  return function (...n) {
    if (!t) return ((t = !0), e.apply(this, n));
  };
}
function la(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function ua() {
  ((Qy = new Zy()), Qy.render.markStart());
}
function da() {
  (c(() => {
    Qy?.useInsertionEffects.markRouterStart();
  }, []),
    i(() => {
      Qy?.useLayoutEffects.markRouterStart();
    }, []),
    N(() => {
      Qy?.useEffects.markRouterStart();
    }, []));
}
function fa() {
  (c(() => {
    (Qy?.render.markEnd(), Qy?.useInsertionEffects.markStart());
  }, []),
    i(() => {
      (Qy?.useLayoutEffects.markStart(),
        document.visibilityState === `visible`
          ? He.read(() => {
              (Qy?.browserRendering.requestAnimationFrame.markStart(),
                Qy?.unattributedHydrationOverhead.measure());
            })
          : ($y = !0));
    }, []),
    N(() => {
      (Qy?.useEffects.markStart(),
        Qy?.browserRendering.hasStarted ||
          (Qy?.mutationEffects.measure(), Qy?.useEffects.markAreSynchronous()));
    }, []));
}
function pa() {
  (c(() => {
    Qy?.useInsertionEffects.markEnd();
  }, []),
    i(() => {
      (Qy?.useLayoutEffects.markEnd(),
        !($y || document.visibilityState !== `visible`) &&
          He.read(() => {
            (Qy?.browserRendering.requestAnimationFrame.markEnd(),
              oy().then(() => {
                Qy?.browserRendering.layoutStylePaint.markEnd();
              }));
          }));
    }, []),
    N(() => {
      Qy?.useEffects.markEnd();
    }, []));
}
function ma() {
  return (fa(), null);
}
function ha() {
  return (pa(), null);
}
function ga(e, t) {
  let n = { style: t, "data-framer-root": `` };
  return M.isValidElement(e) ? M.cloneElement(e, n) : /* @__PURE__ */ E(e, { ...n });
}
function _a() {
  return rb;
}
function va(e) {
  if (ib?.lastRoutes !== e) {
    let t = {},
      n = {},
      r = [],
      i = {},
      a = e;
    for (let r in e) {
      let i = e[r];
      H(i, `route must be defined`);
      let { path: a, pathLocalized: o } = i;
      if (a && ((t[a] = { path: a, depth: xa(a), routeId: r }), o))
        for (let e in o) {
          let t = o[e];
          H(t, `localizedPath must be defined`);
          let i = xa(t),
            a = (n[e] ||= {});
          a[t] = { path: t, depth: i, routeId: r };
        }
    }
    ((r = Object.values(t)), r.sort(({ depth: e }, { depth: t }) => t - e));
    for (let e in n) {
      let t = n[e];
      if (!t) continue;
      let r = Object.values(t);
      (r.sort(({ depth: e }, { depth: t }) => t - e), (i[e] = r));
    }
    ib = { pathRoutes: t, pathRoutesLocalized: n, paths: r, pathsLocalized: i, lastRoutes: a };
  }
  return {
    pathRoutes: ib.pathRoutes,
    paths: ib.paths,
    pathRoutesLocalized: ib.pathRoutesLocalized,
    pathsLocalized: ib.pathsLocalized,
  };
}
function ya(e, t, n = !0, r = _a()) {
  return ba(e, t, r, n);
}
function ba(e, t, n, r = !0) {
  let { pathRoutes: i, paths: a, pathRoutesLocalized: o, pathsLocalized: s } = va(e),
    c,
    l,
    u = !1;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (
      (e &&
        ((c = n.find(({ slug: t }) => t === e)),
        c && ((l = c.id), (t = t.substring(c.slug.length + 1)), (u = !0))),
      !l)
    ) {
      let e = n.find(({ slug: e }) => e === ``);
      e && (l = e.id);
    }
  }
  if (l && u) {
    let e = o[l],
      n = e ? e[t] : void 0;
    if (n) {
      let e = Sa(t, n.path);
      if (e.isMatch) return { routeId: n.routeId, localeId: l, pathVariables: e.pathVariables };
    }
  }
  let d = i[t];
  if (d) {
    let e = Sa(t, d.path);
    if (e.isMatch) return { routeId: d.routeId, localeId: l, pathVariables: e.pathVariables };
  }
  if (l && u) {
    let e = s[l];
    if (e)
      for (let { path: n, routeId: r } of e) {
        let e = Sa(t, n);
        if (e.isMatch) return { routeId: r, localeId: l, pathVariables: e.pathVariables };
      }
  }
  for (let { path: e, routeId: n } of a) {
    let r = Sa(t, e);
    if (r.isMatch) return { routeId: n, localeId: l, pathVariables: r.pathVariables };
  }
  if (!r) throw Error(`No exact match found for path`);
  let f = i[`/`];
  if (f) return { routeId: f.routeId, localeId: l };
  let p = Object.keys(e)[0];
  if (!p) throw Error(`Router should not have undefined routes`);
  return { routeId: p, localeId: l };
}
function xa(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  return t === `` ? 0 : t.split(`/`).length;
}
function Sa(e, t) {
  let n = [],
    r = Ca(t).replace(cy, (e, t) => (n.push(t), `([^/]+)`)),
    i = RegExp(r + `$`),
    a = e.match(i);
  if (!a) return { isMatch: !1 };
  if (a.length === 1) return { isMatch: !0 };
  let o = {},
    s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === void 0) continue;
    let r = s[e],
      i = o[t];
    if (i) {
      if (i !== r) return { isMatch: !1 };
    } else {
      if (r === void 0) throw Error(`Path variable values cannot be undefined`);
      o[t] = r;
    }
  }
  return { isMatch: !0, pathVariables: o };
}
function Ca(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
async function wa({
  routes: e,
  routeId: t,
  pathVariables: n,
  localeId: r,
  locales: i,
  collectionUtils: a,
}) {
  let o = e[t],
    s = i ?? [],
    c = { get: Yn(a) },
    l = s.find(({ id: e }) => e === bv),
    u = s.find(({ id: e }) => e === (r ?? `default`)) ?? null,
    d = (
      o?.collectionId
        ? Er({ activeLocale: u, collectionUtils: c, currentRoute: o, pathVariables: n })
        : Promise.resolve(void 0)
    )
      .then((e) => e ?? null)
      .catch(
        (e) => (console.error(st(`Failed to resolve the initial collection item id.`, e)), null)
      );
  return {
    ...(await Or({
      activeLocale: u,
      defaultLocale: l,
      collectionUtilsCache: c,
      locales: s,
      pathVariables: n,
      route: o,
      routeId: t,
    })),
    collectionItemId: d,
  };
}
function Ta(e) {
  return e.startsWith(`"`) && e.endsWith(`"`) ? e.slice(1, -1) : e;
}
function Ea(e) {
  let t = /* @__PURE__ */ new Map();
  if (!e) return t;
  for (let n of e.split(`,`)) {
    let [e, ...r] = n.split(`;`),
      i = e?.trim().toLowerCase();
    if (!i) continue;
    let a = ``;
    for (let e of r) {
      let t = e.indexOf(`=`);
      t !== -1 && e.slice(0, t).trim().toLowerCase() === `desc` && (a = Ta(e.slice(t + 1).trim()));
    }
    t.set(i, a);
  }
  return t;
}
function Da(e, t) {
  let n = e.toLowerCase(),
    r = Ea(t).get(n);
  if (r !== void 0) return { name: n, description: r };
}
function Oa(e) {
  if (f === void 0 || typeof performance > `u` || !(`PerformanceServerTiming` in f)) return;
  let t = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
  if (!t || t.length === 0) return;
  let n = t.find((t) => t.name === e);
  if (n) return { name: n.name, description: n.description };
}
function ka() {
  let e = Oa(`abtests`);
  return new URLSearchParams(e?.description);
}
function Aa(e, t, n) {
  let r = e[n];
  if (!r) return;
  let i = r.abTestingParentId ?? n,
    a = e[i];
  if (!a) return;
  let { abTestingParentId: o, ...s } = r,
    c = a.elements || r.elements ? { ...a.elements, ...r.elements } : void 0,
    l =
      a.elementPatterns || r.elementPatterns
        ? { ...a.elementPatterns, ...r.elementPatterns }
        : void 0;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    elementPatterns: l,
    abTestingVariantId: n,
    abTestingVariantName: i === n ? `control` : r.abTestingVariantName,
    abTestId: t,
  };
}
function ja(e, t) {
  for (let [n, r] of t) Aa(e, n, r);
}
function Ma(e) {
  for (let t in e) e[t]?.abTestingParentId && delete e[t];
}
function Na(e) {
  let t = /* @__PURE__ */ new Map();
  for (let n in e) {
    let r = e[n]?.abTestingVariantId;
    r && !e[r] && t.set(r, n);
  }
  return (e) => t.get(e) ?? e;
}
function Pa(e, t) {
  if (!e[t] || !e[t].abTestingParentId) return;
  let n = e[t].abTestingParentId,
    r = e[n],
    { abTestingParentId: i, ...a } = e[t],
    o = r?.elements || a.elements ? { ...r?.elements, ...a.elements } : void 0,
    s =
      r?.elementPatterns || a.elementPatterns
        ? { ...r?.elementPatterns, ...a.elementPatterns }
        : void 0;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    elementPatterns: s,
    abTestingVariantId: t,
  };
}
function Fa(e, t) {
  if ((t && Pa(e, t), f === void 0)) return t;
  let n = t;
  if (t) {
    let r = e[t]?.abTestingParentId;
    r && (n = r);
  }
  return (ja(e, ka()), Ma(e), n);
}
function Ia(e) {
  (N(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      t
        ? t.setAttribute(`content`, e.robots)
        : ((t = document.createElement(`meta`)),
          t.setAttribute(`name`, `robots`),
          t.setAttribute(`content`, e.robots),
          document.head.appendChild(t));
    }
  }, [e.robots]),
    c(() => {
      ((document.title = e.title || ``),
        e.viewport &&
          document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport));
    }, [e.title, e.viewport]));
}
function La(e, ...t) {
  ab.has(e) || (ab.add(e), console.warn(e, ...t));
}
function Ra(e, t, n) {
  La(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function za(e) {
  return (
    typeof e == `object` &&
    !!e &&
    cb in e &&
    e[cb] instanceof Function &&
    lb in e &&
    e[lb] instanceof Function
  );
}
function Ba(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get(),
        i = n.get(),
        a = sb(r);
      return (e) => {
        let n = t.interpolate(r, i)(e);
        return (a.set(n), a);
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    },
  };
}
function Va(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function Ha(e, t) {
  return t === 0 ? Math.round(e) : ((t -= t | 0), t < 0 && (t = 1 - t), Math.round(e - t) + t);
}
function Ua(e) {
  return Math.round(e * 2) / 2;
}
function Wa(e, t) {
  return { x: e, y: t };
}
function Ga(e, t, n, r = !1) {
  let [i, a] = t,
    [o, s] = n,
    c = a - i;
  if (c === 0) return (s + o) / 2;
  let l = s - o;
  if (l === 0) return o;
  let u = o + ((e - i) / c) * l;
  if (r === !0) {
    if (o < s) {
      if (u < o) return o;
      if (u > s) return s;
    } else {
      if (u > o) return o;
      if (u < s) return s;
    }
  }
  return u;
}
function Ka(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function qa(e) {
  let t = Ja(e);
  return t === void 0 ? 0 : e.includes(`%`) ? t / 100 : t;
}
function Ja(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) return Number(t[0]);
}
function Ya(e, t, n) {
  return (
    (pb.rgb_r = e / 255),
    (pb.rgb_g = t / 255),
    (pb.rgb_b = n / 255),
    pb.rgbToHsluv(),
    { h: pb.hsluv_h, s: pb.hsluv_s, l: pb.hsluv_l }
  );
}
function Xa(e, t, n, r = 1) {
  return (
    (pb.hsluv_h = e),
    (pb.hsluv_s = t),
    (pb.hsluv_l = n),
    pb.hsluvToRgb(),
    { r: pb.rgb_r * 255, g: pb.rgb_g * 255, b: pb.rgb_b * 255, a: r }
  );
}
function Za(e, t, n, r) {
  let i = Math.round(e),
    a = Math.round(t * 100),
    o = Math.round(n * 100);
  return r === void 0 || r === 1
    ? `hsv(` + i + `, ` + a + `%, ` + o + `%)`
    : `hsva(` + i + `, ` + a + `%, ` + o + `%, ` + r + `)`;
}
function Qa(e, t, n) {
  return {
    r: Ka(e) ? ao(e, 255) * 255 : 0,
    g: Ka(t) ? ao(t, 255) * 255 : 0,
    b: Ka(n) ? ao(n, 255) * 255 : 0,
  };
}
function $a(e, t, n, r) {
  let i = [
    co(Math.round(e).toString(16)),
    co(Math.round(t).toString(16)),
    co(Math.round(n).toString(16)),
  ];
  return r &&
    i[0].charAt(0) === i[0].charAt(1) &&
    i[1].charAt(0) === i[1].charAt(1) &&
    i[2].charAt(0) === i[2].charAt(1)
    ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0)
    : i.join(``);
}
function eo(e, t, n) {
  let r,
    i,
    a = ao(e, 255),
    o = ao(t, 255),
    s = ao(n, 255),
    c = Math.max(a, o, s),
    l = Math.min(a, o, s),
    u = (i = r = (c + l) / 2);
  if (c === l) u = i = 0;
  else {
    let e = c - l;
    switch (((i = r > 0.5 ? e / (2 - c - l) : e / (c + l)), c)) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
    }
    u /= 6;
  }
  return { h: u * 360, s: i, l: r };
}
function to(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && --n,
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function no(e, t, n) {
  let r, i, a;
  if (((e = ao(e, 360)), (t = ao(t * 100, 100)), (n = ao(n * 100, 100)), t === 0)) r = i = a = n;
  else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t,
      s = 2 * n - o;
    ((r = to(s, o, e + 1 / 3)), (i = to(s, o, e)), (a = to(s, o, e - 1 / 3)));
  }
  return { r: r * 255, g: i * 255, b: a * 255 };
}
function ro(e, t, n) {
  ((e = ao(e, 255)), (t = ao(t, 255)), (n = ao(n, 255)));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = r - i,
    o = 0,
    s = r === 0 ? 0 : a / r,
    c = r;
  if (r === i) o = 0;
  else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
    }
    o /= 6;
  }
  return { h: o, s, v: c };
}
function io(e, t, n) {
  ((e = ao(e, 360) * 6), (t = ao(t * 100, 100)), (n = ao(n * 100, 100)));
  let r = Math.floor(e),
    i = e - r,
    a = n * (1 - t),
    o = n * (1 - i * t),
    s = n * (1 - (1 - i) * t),
    c = r % 6,
    l = [n, o, a, a, s, n][c],
    u = [s, n, n, o, a, a][c],
    d = [a, a, s, n, n, o][c];
  return { r: l * 255, g: u * 255, b: d * 255 };
}
function ao(e, t) {
  let n, r;
  if (((n = typeof t == `string` ? parseFloat(t) : t), typeof e == `string`)) {
    oo(e) && (e = `100%`);
    let t = so(e);
    ((r = Math.min(n, Math.max(0, parseFloat(e)))), t && (r = Math.floor(r * n) / 100));
  } else r = e;
  return Math.abs(r - n) < 1e-6 ? 1 : (r % n) / n;
}
function oo(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function so(e) {
  return typeof e == `string` && e.includes(`%`);
}
function co(e) {
  return e.length === 1 ? `0` + e : `` + e;
}
function lo(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) return !1;
  let t = e
      .replace(/^[\s,#]+/u, ``)
      .trimEnd()
      .toLowerCase(),
    n = db[t];
  if ((n && (t = n), t === `transparent`)) return { r: 0, g: 0, b: 0, a: 0, format: `name` };
  let r;
  return (r = mb.rgb.exec(t))
    ? {
        r: parseInt(r[1] ?? ``),
        g: parseInt(r[2] ?? ``),
        b: parseInt(r[3] ?? ``),
        a: 1,
        format: `rgb`,
      }
    : (r = mb.rgba.exec(t))
      ? {
          r: parseInt(r[1] ?? ``),
          g: parseInt(r[2] ?? ``),
          b: parseInt(r[3] ?? ``),
          a: parseFloat(r[4] ?? ``),
          format: `rgb`,
        }
      : (r = mb.hsl.exec(t))
        ? { h: parseInt(r[1] ?? ``), s: qa(r[2] ?? ``), l: qa(r[3] ?? ``), a: 1, format: `hsl` }
        : (r = mb.hsla.exec(t))
          ? {
              h: parseInt(r[1] ?? ``),
              s: qa(r[2] ?? ``),
              l: qa(r[3] ?? ``),
              a: parseFloat(r[4] ?? ``),
              format: `hsl`,
            }
          : (r = mb.hsv.exec(t))
            ? { h: parseInt(r[1] ?? ``), s: qa(r[2] ?? ``), v: qa(r[3] ?? ``), a: 1, format: `hsv` }
            : (r = mb.hsva.exec(t))
              ? {
                  h: parseInt(r[1] ?? ``),
                  s: qa(r[2] ?? ``),
                  v: qa(r[3] ?? ``),
                  a: parseFloat(r[4] ?? ``),
                  format: `hsv`,
                }
              : (r = mb.hex8.exec(t))
                ? {
                    r: uo(r[1] ?? ``),
                    g: uo(r[2] ?? ``),
                    b: uo(r[3] ?? ``),
                    a: fo(r[4] ?? ``),
                    format: n ? `name` : `hex`,
                  }
                : (r = mb.hex6.exec(t))
                  ? {
                      r: uo(r[1] ?? ``),
                      g: uo(r[2] ?? ``),
                      b: uo(r[3] ?? ``),
                      a: 1,
                      format: n ? `name` : `hex`,
                    }
                  : (r = mb.hex4.exec(t))
                    ? {
                        r: uo(`${r[1]}${r[1]}`),
                        g: uo(`${r[2]}${r[2]}`),
                        b: uo(`${r[3]}${r[3]}`),
                        a: fo(r[4] + `` + r[4]),
                        format: n ? `name` : `hex`,
                      }
                    : (r = mb.hex3.exec(t))
                      ? {
                          r: uo(`${r[1]}${r[1]}`),
                          g: uo(`${r[2]}${r[2]}`),
                          b: uo(`${r[3]}${r[3]}`),
                          a: 1,
                          format: n ? `name` : `hex`,
                        }
                      : !1;
}
function uo(e) {
  return parseInt(e, 16);
}
function fo(e) {
  return uo(e) / 255;
}
function po(e) {
  let t = hb.exec(e);
  if (!t) return null;
  let { r: n = `0`, g: r = `0`, b: i = `0`, a } = t.groups ?? {};
  return { r: parseFloat(n), g: parseFloat(r), b: parseFloat(i), a: a ? parseFloat(a) : 1 };
}
function mo(e = 0) {
  let t = Math.abs(e);
  return t <= 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
}
function ho({ r: e, g: t, b: n, a: r }) {
  return { r: mo(e), g: mo(t), b: mo(n), a: r };
}
function go(e = 0) {
  let t = Math.abs(e);
  return t > 0.0031308 ? (Math.sign(e) || 1) * (1.055 * t ** (1 / 2.4) - 0.055) : e * 12.92;
}
function _o({ r: e, g: t, b: n, a: r }) {
  return { r: go(e), g: go(t), b: go(n), a: r };
}
function vo({ r: e, g: t, b: n, a: r }) {
  let i = Math.max(e, t, n),
    a = Math.min(e, t, n),
    o = { h: 0, s: i === 0 ? 0 : 1 - a / i, v: i, a: r };
  return (
    i - a !== 0 &&
      (o.h =
        (i === e
          ? (t - n) / (i - a) + (t < n ? 6 : 0)
          : i === t
            ? (n - e) / (i - a) + 2
            : (e - t) / (i - a) + 4) * 60),
    o
  );
}
function yo(e) {
  return (e %= 360) < 0 ? e + 360 : e;
}
function bo({ h: e = 0, s: t = 0, v: n = 0, a: r = 1 }) {
  let i = yo(e),
    a = Math.abs(((i / 60) % 2) - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return { r: n, g: n * (1 - t * a), b: n * (1 - t), a: r };
    case 1:
      return { r: n * (1 - t * a), g: n, b: n * (1 - t), a: r };
    case 2:
      return { r: n * (1 - t), g: n, b: n * (1 - t * a), a: r };
    case 3:
      return { r: n * (1 - t), g: n * (1 - t * a), b: n, a: r };
    case 4:
      return { r: n * (1 - t * a), g: n * (1 - t), b: n, a: r };
    case 5:
      return { r: n, g: n * (1 - t), b: n * (1 - t * a), a: r };
    default:
      return { r: n * (1 - t), g: n * (1 - t), b: n * (1 - t), a: r };
  }
}
function xo(e) {
  return yb(vb(e));
}
function So(e) {
  return _b(gb(e));
}
function Co(e, t, n, r = 1) {
  let i;
  return (
    typeof e == `number` &&
    !Number.isNaN(e) &&
    typeof t == `number` &&
    !Number.isNaN(t) &&
    typeof n == `number` &&
    !Number.isNaN(n)
      ? (i = Eo({ r: e, g: t, b: n, a: r }))
      : typeof e == `string`
        ? (i = wo(e))
        : typeof e == `object` &&
          (i =
            e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`)
              ? Eo(e)
              : Do(e)),
    i
  );
}
function wo(e) {
  let t = lo(e);
  if (t) return t.format === `hsl` ? Do(t) : t.format === `hsv` ? To(t) : Eo(t);
}
function To(e) {
  let t = io(e.h, e.s, e.v);
  return { ...eo(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : Oo(e.a) };
}
function Eo(e) {
  let t = Qa(e.r, e.g, e.b);
  return { ...eo(t.r, t.g, t.b), ...t, format: `rgb`, a: e.a === void 0 ? 1 : Oo(e.a) };
}
function Do(e) {
  let t,
    n,
    r,
    i = { r: 0, g: 0, b: 0 },
    a = { h: 0, s: 0, l: 0 };
  return (
    (t = Ka(e.h) ? e.h : 0),
    (t = (t + 360) % 360),
    (n = Ka(e.s) ? e.s : 1),
    typeof e.s == `string` && (n = Ja(e.s)),
    (r = Ka(e.l) ? e.l : 0.5),
    typeof e.l == `string` && (r = Ja(e.l)),
    (i = no(t, n, r)),
    (a = { h: t, s: n, l: r }),
    { ...i, ...a, a: e.a === void 0 ? 1 : e.a, format: `hsl` }
  );
}
function Oo(e) {
  return ((e = parseFloat(e)), e < 0 && (e = 0), (Number.isNaN(e) || e > 1) && (e = 1), e);
}
function ko({ children: e }) {
  if (t(Nb).top) return e;
  let n = _({
      byId: {},
      byName: {},
      byLastId: {},
      byPossibleId: {},
      byLastName: {},
      byLayoutId: {},
      count: { byId: {}, byName: {} },
    }),
    r = _({ byId: {}, byName: {}, byLastId: {}, byPossibleId: {}, byLastName: {}, byLayoutId: {} }),
    i = _(/* @__PURE__ */ new Set()),
    a = u(({ id: e, name: t, duplicatedFrom: a }) => {
      if (!e) return null;
      let o = i.current,
        s = t ? `byName` : `byId`,
        c = n.current[s][e];
      if (c) return c;
      let l = t || e;
      if (!a && !o.has(l) && (!n.current.byLayoutId[l] || n.current.byLayoutId[l] === l))
        return (
          n.current.count[s][l] === void 0 &&
            ((n.current.count[s][l] = 0), (n.current.byLayoutId[l] = l), (r.current[s][e] = l)),
          o.add(l),
          l
        );
      let u;
      if (a?.length)
        for (let i = a.length - 1; i >= 0; i--) {
          let c = a[i];
          H(!!c, `duplicatedId must be defined`);
          let l = n.current[s][c],
            d = n.current.byLastId[c];
          if (d && !u) {
            let e = n.current.byLayoutId[d],
              r = !e || e === t;
            d && !o.has(d) && (!t || r) && (u = [d, c]);
          }
          let f = l ? n.current.byLayoutId[l] : void 0,
            p = !f || f === t;
          if (l && !o.has(l) && (!t || p))
            return ((r.current[s][e] = l), (r.current.byLastId[c] = l), o.add(l), l);
        }
      let d = n.current.byLastId[e];
      if (d && !o.has(d)) return (o.add(d), (r.current.byId[e] = d), d);
      if (u) {
        let [t, n] = u;
        return ((r.current[s][e] = t), (r.current.byLastId[n] = t), o.add(t), t);
      }
      let f = n.current.byPossibleId[e];
      if (f && !o.has(f)) return (o.add(f), (r.current.byId[e] = f), f);
      let p = a?.[0],
        m = t || p || e,
        { layoutId: h, value: g } = Ao(m, (n.current.count[s][m] ?? -1) + 1, o);
      if (((n.current.count[s][m] = g), (r.current[s][e] = h), a?.length && !t)) {
        let e = a[a.length - 1];
        if ((e && (r.current.byLastId[e] = h), a.length > 1))
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            t !== void 0 && (r.current.byPossibleId[t] || (r.current.byPossibleId[t] = h));
          }
      }
      return ((r.current.byLayoutId[h] = l), o.add(h), h);
    }, []),
    o = u(() => {
      ((n.current = {
        byId: { ...n.current.byId, ...r.current.byId },
        byLastId: { ...n.current.byLastId, ...r.current.byLastId },
        byPossibleId: { ...n.current.byPossibleId, ...r.current.byPossibleId },
        byName: { ...n.current.byName, ...r.current.byName },
        byLastName: { ...n.current.byLastName, ...r.current.byLastName },
        byLayoutId: { ...n.current.byLayoutId, ...r.current.byLayoutId },
        count: { ...n.current.count, byName: {} },
      }),
        (r.current = {
          byId: {},
          byName: {},
          byLastId: {},
          byPossibleId: {},
          byLastName: {},
          byLayoutId: {},
        }),
        i.current.clear());
    }, []),
    s = _({ getLayoutId: a, persistLayoutIdCache: o, top: !0, enabled: !0 }).current;
  return /* @__PURE__ */ E(Nb.Provider, { value: s, children: e });
}
function Ao(e, t, n) {
  let r = t,
    i = r ? `${e}-${r}` : e;
  for (; n.has(i);) (r++, (i = `${e}-${r}`));
  return { layoutId: i, value: r };
}
function jo({ enabled: e = !0, ...n }) {
  let r = t(Nb),
    i = C(() => ({ ...r, enabled: e }), [e]);
  return /* @__PURE__ */ E(Nb.Provider, { ...n, value: i });
}
function Mo(e) {
  let t = _(null);
  return (t.current === null && (t.current = e()), t.current);
}
function No(e) {
  let { error: t, file: n } = e,
    r = n ? `Error in ${Po(n)}` : `Error`,
    i = t instanceof Error ? t.message : `` + t;
  return /* @__PURE__ */ w(`div`, {
    style: Fb,
    children: [
      /* @__PURE__ */ E(`div`, { className: `text`, style: Lb, children: r }),
      i && /* @__PURE__ */ E(`div`, { className: `text`, style: Rb, children: i }),
    ],
  });
}
function Po(e) {
  return e.startsWith(`./`) ? e.replace(`./`, ``) : e;
}
function Fo() {
  let e = W.current();
  return e === W.canvas || e === W.export;
}
function Io() {
  let [e] = h(() => Fo());
  return e;
}
/**
 * @license Emotion v11.0.0
 * MIT License
 *
 * Copyright (c) Emotion team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
function Lo(e) {
  let t = Object.create(Object.prototype);
  return (n) => (t[n] === void 0 && (t[n] = e(n)), t[n]);
}
function Ro() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: ot(Kb.imagePlaceholderSvg),
  };
}
function zo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function Bo(e, t) {
  let n = e ?? `center`,
    r = t ?? `center`;
  return n === `center` && r === `center` ? `center` : n + ` ` + r;
}
function Vo(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...Jb,
    objectPosition: Bo(e.positionX, e.positionY),
    objectFit: zo(e.fit),
  };
}
function Ho(e) {
  let t = M.useRef(e ? `auto` : `async`),
    n = u((e) => {
      ((t.current = `auto`), (e.decoding = `auto`));
    }, []),
    r = u(
      (e) => {
        n(e.currentTarget);
      },
      [n]
    ),
    i = u(
      (e) => {
        e?.complete && n(e);
      },
      [n]
    );
  return { decoding: t.current, onImageLoad: r, onImageMount: i };
}
function Uo({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a,
}) {
  let o = Kb.useImageSource(e, t, n),
    s = Vo(e),
    { decoding: c, onImageLoad: l, onImageMount: u } = Ho(a);
  return /* @__PURE__ */ E(`img`, {
    suppressHydrationWarning: !0,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: e.srcSet ? e.sizes : void 0,
    srcSet: e.srcSet,
    src: o,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i,
  });
}
function Wo({ image: e, containerSize: t, nodeId: n }) {
  let r = M.useRef(null),
    i = Kb.useImageElement(e, t, n),
    a = Vo(e);
  return (
    M.useLayoutEffect(() => {
      let e = r.current;
      if (e !== null)
        return (
          e.appendChild(i),
          () => {
            e.removeChild(i);
          }
        );
    }, [i]),
    Object.assign(i.style, a),
    /* @__PURE__ */ E(`div`, { ref: r, style: { display: `contents`, ...Jb } })
  );
}
function Go({ nodeId: e, image: t, containerSize: n }) {
  let r = M.useRef(null),
    i = Kb.useImageSource(t, n, e);
  return (
    M.useLayoutEffect(() => {
      let n = r.current;
      if (n === null) return;
      let a = Vo(t);
      Kb.renderOptimizedCanvasImage(n, i, a, e);
    }, [e, t, i]),
    /* @__PURE__ */ E(`div`, { ref: r, style: { display: `contents`, ...Jb } })
  );
}
function Ko({ layoutId: e, image: t, ...n }) {
  e && (e += `-background`);
  let r = null,
    i = !!e,
    a = null;
  if (B(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = Xe(t.backgroundSize) ? t.backgroundSize : 1,
        n = { width: Math.round(e * t.pixelWidth), height: Math.round(e * t.pixelHeight) },
        o = Ua(e * (t.pixelWidth / 2)),
        s = Kb.useImageSource(t, n);
      ((r = {
        ...Yb,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: Bo(t.positionX, t.positionY),
        opacity: void 0,
        border: 0,
        backgroundSize: `${o}px auto`,
      }),
        (a = null),
        (i = !0));
    } else
      a =
        W.current() === W.canvas
          ? Kb.canRenderOptimizedCanvasImage(Kb.useImageSource(t))
            ? /* @__PURE__ */ E(Go, { image: t, ...n })
            : /* @__PURE__ */ E(Wo, { image: t, ...n })
          : /* @__PURE__ */ E(Uo, { image: t, avoidAsyncDecoding: W.current() === W.export, ...n });
  }
  let o = a ? Yb : (r ?? { ...Yb, ...Ro() });
  return i
    ? /* @__PURE__ */ E(R.div, {
        layoutId: e,
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      })
    : /* @__PURE__ */ E(`div`, {
        style: o,
        "data-framer-background-image-wrapper": !0,
        children: a,
      });
}
function qo(e, t, n = !0) {
  let { borderWidth: r, borderStyle: i, borderColor: a } = e;
  if (!r) return;
  let o, s, c, l;
  (typeof r == `number`
    ? (o = s = c = l = r)
    : ((o = r.top || 0), (s = r.bottom || 0), (c = r.left || 0), (l = r.right || 0)),
    (o !== 0 || s !== 0 || c !== 0 || l !== 0) &&
      (n && o === s && o === c && o === l
        ? (t.border = `${o}px ${i} ${a}`)
        : ((t.borderStyle = e.borderStyle),
          (t.borderColor = e.borderColor),
          (t.borderTopWidth = `${o}px`),
          (t.borderBottomWidth = `${s}px`),
          (t.borderLeftWidth = `${c}px`),
          (t.borderRightWidth = `${l}px`))));
}
function Jo(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : void 0;
  if (!e.borderWidth) return null;
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...Jb,
    pointerEvents: `none`,
  };
  return e.border
    ? ((n.border = e.border), /* @__PURE__ */ E(R.div, { style: n }))
    : (qo(e, n, !1), /* @__PURE__ */ E(R.div, { "data-frame-border": !0, style: n, layoutId: t }));
}
function Yo(e, t) {
  let { _forwardedOverrideId: n, _forwardedOverrides: r, id: i } = t,
    a = n ?? i,
    o = r && a ? r[a] : void 0;
  return (o && typeof o == `string` && (e = { ...e, src: o }), e);
}
function Xo(e) {
  let { background: t, image: n } = e;
  if (n !== void 0 && t && !Zb.isImageObject(t)) return;
  let r = null;
  if (((r = B(n) ? { alt: ``, src: n } : sb.get(t, null)), Zb.isImageObject(r))) return Yo(r, e);
}
function Zo(e) {
  return !e || (!Object.keys(e).length && e.constructor === Object);
}
function Qo(e) {
  return typeof e != `string` && typeof e != `number`;
}
function $o(e) {
  return e != null && typeof e != `boolean` && !Zo(e);
}
function q(e) {
  return Number.isFinite(e);
}
function es(e) {
  return (Math.PI / 180) * e;
}
function ts(e) {
  return $e(e) ? !1 : e === 2 || e === 5;
}
function ns(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) return 2;
    if (t.endsWith(`fr`)) return 3;
    if (t.endsWith(`%`)) return 1;
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) return 4;
  }
  return 0;
}
function rs(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n)
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * n.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * n.height;
      }
    if (t.endsWith(`vh`)) {
      if (!r) return is(e);
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return (parseFloat(t) / 100) * r.width;
        case `maxHeight`:
        case `minHeight`:
          return (parseFloat(t) / 100) * r.height;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function is(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -1 / 0;
    case `maxWidth`:
    case `maxHeight`:
      return 1 / 0;
    default:
      U(e, `unknown constraint key`);
  }
}
function as(e, t, n, r) {
  return (
    t.minHeight && (e = Math.max(rs(`minHeight`, t.minHeight, n, r), e)),
    t.maxHeight && (e = Math.min(rs(`maxHeight`, t.maxHeight, n, r), e)),
    e
  );
}
function os(e, t, n, r) {
  return (
    t.minWidth && (e = Math.max(rs(`minWidth`, t.minWidth, n, r), e)),
    t.maxWidth && (e = Math.min(rs(`maxWidth`, t.maxWidth, n, r), e)),
    e
  );
}
function ss(e, t, n, r, i) {
  let a = os(q(e) ? e : nx, n, r, i),
    o = as(q(t) ? t : rx, n, r, i);
  return (
    q(n.aspectRatio) &&
      n.aspectRatio > 0 &&
      (q(n.left) && q(n.right)
        ? (o = a / n.aspectRatio)
        : (q(n.top) && q(n.bottom)) || n.widthType === 0
          ? (a = o * n.aspectRatio)
          : (o = a / n.aspectRatio)),
    { width: a, height: o }
  );
}
function cs(e, t) {
  return !q(e) || !q(t) ? null : e + t;
}
function ls(e) {
  return (
    typeof e.right == `string` ||
    typeof e.bottom == `string` ||
    (typeof e.left == `string` && (!e.center || e.center === `y`)) ||
    (typeof e.top == `string` && (!e.center || e.center === `x`))
  );
}
function us(e) {
  return !e._constraints || ls(e) ? !1 : e._constraints.enabled;
}
function ds(e) {
  let { size: t } = e,
    { width: n, height: r } = e;
  return (
    q(t) && (n === void 0 && (n = t), r === void 0 && (r = t)),
    q(n) && q(r) ? { width: n, height: r } : null
  );
}
function fs(e) {
  let t = ds(e);
  if (t === null) return null;
  let { left: n, top: r } = e;
  return q(n) && q(r) ? { x: n, y: r, ...t } : null;
}
function ps(e, t, n = !0) {
  if (e.positionFixed || e.positionAbsolute) return null;
  let r = t === 1 || t === 2;
  if (!us(e) || r) return fs(e);
  let i = ms(e),
    a = hs(t),
    o = a ? { sizing: a, positioning: a, viewport: null } : null;
  return tx.toRect(i, o, null, n, null);
}
function ms(e) {
  let { left: t, right: n, top: r, bottom: i, center: a, _constraints: o, size: s } = e,
    { width: c, height: l } = e;
  (c === void 0 && (c = s), l === void 0 && (l = s));
  let { aspectRatio: u, autoSize: d } = o,
    f = ex.quickfix({
      left: q(t),
      right: q(n),
      top: q(r),
      bottom: q(i),
      widthType: ns(c),
      heightType: ns(l),
      aspectRatio: u || null,
      fixedSize: d === !0,
    }),
    p = null,
    m = null,
    h = 0,
    g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    c.endsWith(`fr`) ? ((h = 3), (p = e)) : c === `auto` ? (h = 2) : ((h = 1), (p = e / 100));
  } else c !== void 0 && typeof c != `string` && (p = c);
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    l.endsWith(`fr`)
      ? ((g = 3), (m = e))
      : l === `auto`
        ? (g = 2)
        : ((g = 1), (m = parseFloat(l) / 100));
  } else l !== void 0 && typeof l != `string` && (m = l);
  let _ = 0.5,
    v = 0.5;
  return (
    (a === !0 || a === `x`) && ((f.left = !1), typeof t == `string` && (_ = parseFloat(t) / 100)),
    (a === !0 || a === `y`) && ((f.top = !1), typeof r == `string` && (v = parseFloat(r) / 100)),
    {
      left: f.left ? t : null,
      right: f.right ? n : null,
      top: f.top ? r : null,
      bottom: f.bottom ? i : null,
      widthType: h,
      heightType: g,
      width: p,
      height: m,
      aspectRatio: f.aspectRatio || null,
      centerAnchorX: _,
      centerAnchorY: v,
      minHeight: e.minHeight,
      maxHeight: e.maxHeight,
      minWidth: e.minWidth,
      maxWidth: e.maxWidth,
    }
  );
}
function hs(e) {
  return e === 0 || e === 1 || e === 2 ? null : e;
}
function gs() {
  return M.useContext(ix).parentSize;
}
function _s(e) {
  return typeof e == `object`;
}
function vs(e) {
  return _s(e) ? e.width : e;
}
function ys(e) {
  return _s(e) ? e.height : e;
}
function bs(e, t) {
  return /* @__PURE__ */ E(ax, { parentSize: t, children: e });
}
function xs(e) {
  return ps(e, gs(), !0);
}
function Ss({ width: e, height: t }) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function Cs(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) return { width: e.pixelWidth, height: e.pixelHeight };
    if (e.src === void 0) return { width: 1, height: 1 };
  }
}
function ws(e) {
  return e && e !== `search` && e !== `slot` && e !== `template` ? R[e] : R.div;
}
function Ts() {
  return !1;
}
function Es() {
  return ct() ? W.preview : W.current();
}
function Ds() {
  return (px ??= import("./chunk.Dn7cEAG-.CNf2O-KL.mjs").then((e) => {
    if (((mx = e.getCombinedCSSRules), sr())) for (let e of mx()) lt(e, void 0);
    return e;
  }));
}
function Os() {
  return mx ? mx() : (sr() && Ds(), []);
}
function ks(e) {
  return ux(e, Os, `framer-lib-combinedCSSRules`);
}
function As(e, t, n) {
  ((e[`data-framer-layout-hint-center-x`] = t === !0 || t === `x` || void 0),
    (e[`data-framer-layout-hint-center-y`] = t === !0 || t === `y` || void 0),
    (e[`data-framer-layout-hint-x`] = n?.x),
    (e[`data-framer-layout-hint-y`] = n?.y));
}
function js(e, t) {
  let n = {};
  return (
    W.current() === W.canvas &&
      As(n, hx ? e : void 0, {
        x: typeof t?.x == `number` ? t.x : void 0,
        y: typeof t?.y == `number` ? t.y : void 0,
      }),
    n
  );
}
function Ms(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function Ns(e, t) {
  if (!t && ((t = e.children), !t)) return { props: e, children: t };
  let { _forwardedOverrides: n } = e;
  return (
    n &&
      (t = M.Children.map(t, (e) =>
        M.isValidElement(e) ? M.cloneElement(e, { _forwardedOverrides: n }) : e
      )),
    { props: e, children: t }
  );
}
function Ps(e) {
  return (t, n) =>
    e === !0
      ? `translate(-50%, -50%) ${n}`
      : e === `x`
        ? `translateX(-50%) ${n}`
        : e === `y`
          ? `translateY(-50%) ${n}`
          : n || `none`;
}
function Fs(e, { specificLayoutId: n, postfix: r } = {}) {
  let { name: i, layoutIdKey: a, duplicatedFrom: o, __fromCodeComponentNode: s = !1, drag: c } = e,
    { getLayoutId: l, enabled: u } = t(Nb);
  return C(() => {
    if (!u) return e.layoutId;
    let t = n || e.layoutId;
    if (!t && (c || !a || s)) return;
    let d = t || l({ id: a, name: i, duplicatedFrom: o });
    if (d) return r ? `${d}-${r}` : d;
  }, [u]);
}
function Is() {
  let [e, t] = M.useState(0);
  return M.useCallback(() => t((e) => e + 1), []);
}
function Ls(e) {
  let t = Is();
  N(() => {
    let n = e?.current;
    if (n)
      return (
        vx?.observeElementWithCallback(e.current, t),
        () => {
          vx?.unobserve(n);
        }
      );
  }, [e, t]);
}
function Rs(e) {
  return [
    ...(e.firstElementChild &&
    e.firstElementChild.hasAttribute(`data-framer-size-compatibility-wrapper`)
      ? e.firstElementChild.children
      : e.children),
  ]
    .filter(zs)
    .map(Bs);
}
function zs(e) {
  return e instanceof HTMLBaseElement ||
    e instanceof HTMLHeadElement ||
    e instanceof HTMLLinkElement ||
    e instanceof HTMLMetaElement ||
    e instanceof HTMLScriptElement ||
    e instanceof HTMLStyleElement ||
    e instanceof HTMLTitleElement
    ? !1
    : e instanceof HTMLElement || e instanceof SVGElement;
}
function Bs(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`)
    return e;
  let t = [...e.children].find(zs);
  return t ? Bs(t) : e;
}
function Vs(e, n, r = () => [], i = {}) {
  let { id: a, visible: o, _needsMeasure: s } = e,
    { skipHook: c = !1 } = i,
    l = t(gx),
    u = W.current() === W.canvas;
  My(() => {
    !u ||
      l ||
      c ||
      (n.current && a && o && s && Kb.queueMeasureRequest(Ms(a), n.current, r(n.current)));
  });
}
function Hs(e) {
  let t = e.closest(`[data-framer-component-container]`);
  t && Kb.queueMeasureRequest(Ms(t.id), t, Rs(t));
}
function Us(e) {
  e.willChange = `transform`;
  let t = W.current() === W.canvas;
  xx && t && (e.translateZ = yx);
}
function Ws(e) {
  ((e.willChange = `transform`), Gs(e, !0));
}
function Gs(e, t) {
  let n = W.current() === W.canvas;
  if (!xx || !n) return;
  let r = (B(e.transform) && e.transform) || ``;
  t ? r.includes(bx) || (e.transform = r + bx) : (e.transform = r.replace(bx, ``));
}
function Ks(e, t, n, r = !0) {
  if (!e) return;
  let i = zb(e.style),
    a = n || i[t],
    o = () => {
      qs(a) && (i[t] = a);
    };
  ((i[t] = null), r ? Promise.resolve().then(o) : setTimeout(o, 0));
}
function qs(e) {
  return B(e) || Xe(e) || et(e);
}
function Js(e, t) {
  if (e.size < t) return;
  let n = Math.round(Math.random());
  for (let t of e.keys()) (++n & 1) != 1 && e.delete(t);
}
function Ys(e, t, n, r) {
  let i = t.get(n);
  if (i) return i;
  Js(t, e);
  let a = r(n);
  return (t.set(n, a), a);
}
function Xs(e, t) {
  let n = [e, t];
  return Tx.test(e) ? e : Ys(1e3, Ex, n, () => wx.multiplyAlpha(e, t));
}
function Zs(e, t = 1) {
  let n;
  return (
    (n =
      `stops` in e
        ? e.stops
        : [
            { value: e.start, position: 0 },
            { value: e.end, position: 1 },
          ]),
    t === 1 ? n : n.map((e) => ({ ...e, value: Xs(e.value, t) }))
  );
}
function Qs(e, t) {
  let n = 0;
  return (
    Zs(e, t).forEach((e) => {
      n ^= Cx(e.value) ^ e.position;
    }),
    n
  );
}
function $s(e) {
  return Dx.every((t) => t in e);
}
function ec(e) {
  return Ox.every((t) => t in e);
}
function tc({ background: e, backgroundColor: t }, n) {
  t
    ? typeof t == `string` || Sb(t)
      ? (n.backgroundColor = t)
      : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e))
    : e &&
      ((e = sb.get(e, null)),
      typeof e == `string` || Sb(e)
        ? (n.background = e)
        : Ax.isLinearGradient(e)
          ? (n.background = Ax.toCSS(e))
          : Mx.isRadialGradient(e)
            ? (n.background = Mx.toCSS(e))
            : X.isColorObject(e) && (n.backgroundColor = e.initialValue || X.toRgbString(e)));
}
function J(e, t, n, r) {
  (r === void 0 && (r = t), e[t] !== void 0 && (n[r] = e[t]));
}
function nc(e) {
  return e ? e.left !== void 0 && e.right !== void 0 : !1;
}
function rc(e) {
  return e ? e.top !== void 0 && e.bottom !== void 0 : !1;
}
function ic(e) {
  if (!e) return {};
  let t = {};
  (e.preserve3d === !0
    ? (t.transformStyle = `preserve-3d`)
    : e.preserve3d === !1 && (t.transformStyle = `flat`),
    e.backfaceVisible === !0
      ? (t.backfaceVisibility = `visible`)
      : e.backfaceVisible === !1 && (t.backfaceVisibility = `hidden`),
    t.backfaceVisibility && (t.WebkitBackfaceVisibility = t.backfaceVisibility),
    e.perspective !== void 0 && (t.perspective = t.WebkitPerspective = e.perspective),
    e.__fromCanvasComponent ||
      (e.center === !0
        ? ((t.left = `50%`), (t.top = `50%`))
        : e.center === `x`
          ? (t.left = `50%`)
          : e.center === `y` && (t.top = `50%`)));
  let { cornerShape: n } = e;
  return (
    ne(n)
      ? (t.cornerShape = ie(() => `superellipse(${n.get()})`))
      : n !== void 0 && (t.cornerShape = `superellipse(${n})`),
    J(e, `size`, t),
    J(e, `width`, t),
    J(e, `height`, t),
    J(e, `minWidth`, t),
    J(e, `minHeight`, t),
    J(e, `top`, t),
    J(e, `right`, t),
    J(e, `bottom`, t),
    J(e, `left`, t),
    J(e, `position`, t),
    J(e, `overflow`, t),
    J(e, `opacity`, t),
    e._border?.borderWidth || J(e, `border`, t),
    J(e, `borderRadius`, t),
    J(e, `radius`, t, `borderRadius`),
    J(e, `color`, t),
    J(e, `shadow`, t, `boxShadow`),
    J(e, `x`, t),
    J(e, `y`, t),
    J(e, `z`, t),
    J(e, `rotate`, t),
    J(e, `rotateX`, t),
    J(e, `rotateY`, t),
    J(e, `rotateZ`, t),
    J(e, `scale`, t),
    J(e, `scaleX`, t),
    J(e, `scaleY`, t),
    J(e, `skew`, t),
    J(e, `skewX`, t),
    J(e, `skewY`, t),
    J(e, `originX`, t),
    J(e, `originY`, t),
    J(e, `originZ`, t),
    tc(e, t),
    t
  );
}
function ac(e) {
  for (let t in e)
    if (
      t === `drag` ||
      t.startsWith(`while`) ||
      (typeof zb(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`))
    )
      return !0;
  return !1;
}
function oc(e) {
  if (e.drag) return `grab`;
  for (let t in e) if (Px.has(t)) return `pointer`;
}
function sc(e) {
  return cc(e) ? !0 : e.style ? !!cc(e.style) : !1;
}
function cc(e) {
  return Fx in e && (e[Fx] === `scroll` || e[Fx] === `auto`);
}
function lc(e) {
  let {
      left: t,
      top: n,
      bottom: r,
      right: i,
      width: a,
      height: o,
      center: s,
      _constraints: c,
      size: l,
      widthType: u,
      heightType: d,
      positionFixed: f,
      positionAbsolute: p,
    } = e,
    m = P(e.minWidth),
    h = P(e.minHeight),
    g = P(e.maxWidth),
    _ = P(e.maxHeight);
  return {
    top: P(n),
    left: P(t),
    bottom: P(r),
    right: P(i),
    width: P(a),
    height: P(o),
    size: P(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _,
  };
}
function uc(e) {
  let n = t(gx),
    { style: r, _initialStyle: i, __fromCanvasComponent: a, size: o } = e,
    s = lc(e),
    c = xs(s),
    l = {
      display: `block`,
      flex: r?.flex ?? `0 0 auto`,
      userSelect: W.current() === W.preview ? void 0 : `none`,
    };
  e.__fromCanvasComponent ||
    (l.backgroundColor = e.background === void 0 ? `rgba(0, 170, 255, 0.3)` : void 0);
  let u = !ac(e) && !e.__fromCanvasComponent && !sc(e),
    d = !e.style || !(`pointerEvents` in e.style);
  u && d && (l.pointerEvents = `none`);
  let f = M.Children.count(e.children) > 0 &&
      M.Children.toArray(e.children).every((e) => typeof e == `string` || typeof e == `number`) && {
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        textAlign: `center`,
      },
    p = ic(e);
  (o === void 0 && !a && (nc(p) || (l.width = Ix.width), rc(p) || (l.height = Ix.height)),
    s.minWidth !== void 0 && (l.minWidth = s.minWidth),
    s.minHeight !== void 0 && (l.minHeight = s.minHeight));
  let m = {};
  (us(s) &&
    c &&
    !Ss(e) &&
    (m = { left: c.x, top: c.y, width: c.width, height: c.height, right: void 0, bottom: void 0 }),
    Object.assign(l, f, i, p, m, r),
    Object.assign(l, {
      overflowX: l.overflowX ?? l.overflow,
      overflowY: l.overflowY ?? l.overflow,
      overflow: void 0,
    }),
    Sx.applyWillChange(e, l, !0));
  let h = l;
  l.transform || (h = { x: 0, y: 0, ...l });
  let g = Fo();
  return (
    e.positionSticky
      ? (!g || Kb.isOnPageCanvas || n) &&
        ((h.position = `sticky`),
        (h.willChange = `transform`),
        (h.top = e.positionStickyTop),
        (h.right = e.positionStickyRight),
        (h.bottom = e.positionStickyBottom),
        (h.left = e.positionStickyLeft))
      : g &&
        (e.positionFixed
          ? (h.position = Kb.isOnPageCanvas ? `fixed` : `absolute`)
          : e.positionAbsolute && (h.position = `absolute`)),
    `rotate` in h && h.rotate === void 0 && delete h.rotate,
    [h, c]
  );
}
function dc(e) {
  let t = {};
  for (let n in e)
    (Ue(n) || Vb(n)) && !Lx.has(n)
      ? (t[n] = zb(e)[n])
      : (n === `positionTransition` || n === `layoutTransition`) &&
        ((t.layout = !0),
        typeof zb(e)[n] != `boolean` && !e.transition && (t.transition = zb(e)[n]));
  return t;
}
function fc(e) {
  return `data-framer-name` in e;
}
function pc(e, t, n, r) {
  if (r) return n ? { width: n.width, height: n.height } : 1;
  let { _usesDOMRect: i } = e,
    { widthType: a = 0, heightType: o = 0, width: s, height: c } = t;
  return n && !i
    ? n
    : a === 0 && o === 0 && typeof s == `number` && typeof c == `number`
      ? { width: s, height: c }
      : i || e.positionFixed || e.positionAbsolute
        ? 2
        : 0;
}
function mc(e) {
  return /* @__PURE__ */ E(R.div, { layoutId: Bx, style: Ux, children: e.children });
}
function hc(e, t) {
  Je(e) ? e(t) : gc(e) && (e.current = t);
}
function gc(e) {
  return V(e) && `current` in e;
}
function _c() {
  let e = Mo(() => /* @__PURE__ */ new Set()),
    t = Mo(() => /* @__PURE__ */ new Map());
  return Mo(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      i !== n.current &&
        ((n.current = i),
        r && r(i),
        t.forEach((e, t) => {
          e ? e() : t(null);
        }),
        i === null
          ? (t.clear(), e.clear())
          : e.forEach((e) => {
              let n = e(i);
              t.set(e, n);
            }));
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) return;
      let r = t.get(n);
      (r ? r() : n(null), t.delete(n));
    },
  }));
}
function vc(e) {
  let t = _(null),
    n = _c();
  return Mo(() => (gc(e) ? n(e) : Je(e) ? n(t, e) : n(t)));
}
function yc(e, t, n) {
  let r = _(),
    i = _();
  (ji(
    () => {
      i.current !== void 0 && (i.current = !0);
    },
    n ?? [{}]
  ),
    e &&
      i.current !== !1 &&
      ((i.current = !1), e.unobserve(r.current), e.observe(t), (r.current = t)));
}
function bc(e, t, n, r, i, a, o) {
  let s = e.get(t);
  return (
    (!s || s.root !== r?.current) &&
      ((s = new Wx({ root: r?.current, rootMargin: a, threshold: o })), e.set(t, s)),
    s.observeElementWithCallback(n, i),
    () => {
      s.unobserve(n);
    }
  );
}
function xc(e, n, r) {
  let i = Mo(() => `${r.rootMargin}`),
    a = t(Gx),
    { enabled: o, root: s, rootMargin: c, threshold: l } = r;
  yc(
    e,
    (e) => {
      if (o && e !== null) return bc(a, i, e, s, n, c, l);
    },
    [o, n, s, c, l]
  );
}
function Sc(e, t, n) {
  let r = M.useRef({ isInView: !1, hasAnimatedOnce: !1 }),
    { enabled: i, animateOnce: a, threshold: o, rootMargin: s = `0px 0px 0px 0px` } = n,
    c = M.useCallback(
      (e) => {
        let { isInView: n, hasAnimatedOnce: i } = r.current,
          s = wc(e, o?.y ?? 0);
        if (s && !n) {
          if (a && i) return;
          ((r.current.hasAnimatedOnce = !0), (r.current.isInView = !0), t(!0));
        } else if (!s && n) {
          if (((r.current.isInView = !1), a)) return;
          t(!1);
        }
      },
      [a, o?.y, t]
    );
  Kx(e, c, { threshold: qx, rootMargin: s, enabled: i ?? !0 });
}
function Cc(e, t) {
  return t.height === 0 ? 0 : e.height / Math.min(t.height, Pt.innerHeight);
}
function wc({ boundingClientRect: e, intersectionRect: t, isIntersecting: n }, r) {
  return e.height === 0 ? n : n && Cc(t, e) >= r;
}
function Tc() {
  return t(Zx);
}
function Ec() {
  return /* @__PURE__ */ new Map();
}
function Dc() {
  return Mo(Ec);
}
function Oc(e, n = []) {
  let { register: r, deregister: i } = t(Qx);
  N(() => {
    if (e) return (r(e), () => i(e));
  }, [r, i, ...n]);
}
function kc(e, t) {
  return !(
    t.isCurrent === void 0 ||
    e.isCurrent !== t.isCurrent ||
    e.isPrevious !== t.isPrevious ||
    (t.isCurrent && e.isOverlayed !== t.isOverlayed)
  );
}
function Ac(e, t, n) {
  let r = { ...e };
  return (
    t &&
      (q(t.originX) && (r.originX = t.originX),
      q(t.originY) && (r.originY = t.originY),
      q(t.originZ) && (r.originZ = t.originZ)),
    n &&
      (q(n.originX) && (r.originX = n.originX),
      q(n.originY) && (r.originY = n.originY),
      q(n.originZ) && (r.originZ = n.originZ)),
    r
  );
}
function jc(e) {
  if (!e || !(`rotateX` in e || `rotateY` in e || `z` in e)) return !1;
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0,
    n =
      e?.transition?.rotateX.from !== 0 ||
      e?.transition?.rotateY.from !== 0 ||
      e?.transition?.z.from !== 0;
  return t || n;
}
function Mc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return iS.PushLeft;
    case `left`:
      return iS.PushRight;
    case `bottom`:
      return iS.PushUp;
    case `top`:
      return iS.PushDown;
  }
}
function Nc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return iS.OverlayLeft;
    case `left`:
      return iS.OverlayRight;
    case `bottom`:
      return iS.OverlayUp;
    case `top`:
      return iS.OverlayDown;
  }
}
function Pc(e) {
  switch (e?.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return iS.FlipLeft;
    case `left`:
      return iS.FlipRight;
    case `bottom`:
      return iS.FlipUp;
    case `top`:
      return iS.FlipDown;
  }
}
function Fc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return Lc(e, t.transition, t.component);
    case `removeOverlay`:
      return Rc(e);
    case `add`:
      return zc(e, t.key, t.transition, t.component);
    case `remove`:
      return Hc(e);
    case `update`:
      return Ic(e, t.key, t.component);
    case `back`:
      return Bc(e);
    case `forward`:
      return Vc(e);
    default:
      return;
  }
}
function Ic(e, t, n) {
  return { ...e, containers: { ...e.containers, [t]: n } };
}
function Lc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) return;
  let i = e.overlayItemId + 1,
    a = [...e.overlayStack, { key: `stack-${i}`, component: n, transition: t }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay,
  };
}
function Rc(e) {
  return { ...e, overlayStack: [], currentOverlay: -1, previousOverlay: e.currentOverlay };
}
function zc(e, t, n, r) {
  (e.containers[t] || (e.containers[t] = r),
    (e.history = e.history.slice(0, e.current + 1)),
    (e.visualIndex = Math.max(e.history.length, 0)));
  let i = e.history[e.history.length - 1],
    a = i?.key === t;
  if (((e.overlayStack = []), a && e.currentOverlay > -1))
    return { ...e, currentOverlay: -1, previousOverlay: e.currentOverlay };
  if (a) return;
  let o = e.containerVisualIndex[t],
    s = e.containerIsRemoved[t],
    c = i?.key && n.withMagicMotion ? qc(t, o, s, e.history) : !0;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t],
  });
  let l = e.current + 1,
    u = e.current;
  for (let t in e.containerIndex)
    e.containerIndex[t] === l && (e.containerIndex[t] = Gc(t, e.history));
  e.containerIndex[t] = l;
  let { containerVisualIndex: d, containerIsRemoved: f } = Uc(e, t, c),
    p = Kc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay,
  };
}
function Bc(e) {
  let t = { ...e.containers },
    n = Hc(e);
  if (n) return ((n.containers = t), n);
}
function Vc(e) {
  let t = e.history[e.current + 1];
  if (!t) return;
  let { key: n, transition: r, component: i } = t,
    a = [...e.history],
    o = zc(e, n, r, i);
  if (o) return ((o.history = a), o);
}
function Hc(e) {
  let t = e.history.slice(0, e.current + 1);
  if (t.length === 1) return;
  let n = t.pop();
  if (!n) return;
  let r = t[t.length - 1];
  (H(r, `The navigation history must have at least one component`),
    (e.containerIndex[r.key] = t.length - 1),
    t.every((e) => e.key !== n.key) && delete e.containers[n.key]);
  let i = e.current - 1,
    a = e.current,
    {
      containerIsRemoved: o,
      containerVisualIndex: s,
      previousTransition: c,
      visualIndex: l,
    } = Wc(e, r, n),
    u = Kc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u,
  };
}
function Uc(e, t, n) {
  let r = {
    containerVisualIndex: { ...e.containerVisualIndex },
    containerIsRemoved: { ...e.containerIsRemoved },
  };
  if (n) ((r.containerVisualIndex[t] = e.history.length - 1), (r.containerIsRemoved[t] = !1));
  else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex))
      n !== void 0 && i > n && (r.containerIsRemoved[t] = !0);
  }
  return r;
}
function Wc(e, t, n) {
  let r = [t.key, n.key],
    i = e.history[e.history.length - 2],
    a = e.previousTransition === null ? null : { ...e.previousTransition },
    o = {
      containerIsRemoved: { ...e.containerIsRemoved },
      containerVisualIndex: { ...e.containerVisualIndex },
      previousTransition: a,
      visualIndex: e.visualIndex,
    };
  i && r.push(i.key);
  let s = e.containerVisualIndex[t.key],
    c = e.containerVisualIndex[n.key],
    l =
      (s !== void 0 && c !== void 0 && s <= c) ||
      (t.visualIndex !== void 0 && t.visualIndex < e.history.length - 1),
    u = t.visualIndex;
  return (
    l
      ? ((o.containerIsRemoved[n.key] = !0),
        (o.containerVisualIndex[t.key] = u === void 0 ? e.history.length - 1 : u))
      : ((o.visualIndex = e.visualIndex + 1), (o.containerVisualIndex[t.key] = e.visualIndex + 1)),
    n.transition.withMagicMotion && (o.previousTransition = n.transition || null),
    (e.containerIsRemoved[t.key] = !1),
    o
  );
}
function Gc(e, t) {
  for (let n = t.length; n > t.length; n--) if (t[n]?.key === e) return n;
  return -1;
}
function Kc(e, t, n, r, i) {
  let a = { ...i };
  for (let [i, o] of Object.entries(r)) {
    let r = Jc(o, { current: e, previous: t, history: n });
    r && (a[i] = r);
  }
  return a;
}
function qc(e, t, n, r) {
  return n || t === void 0
    ? !0
    : t === 0
      ? !1
      : r.slice(t, r.length).some((t) => t.key === e)
        ? !0
        : !r.slice(0, t - 1).some((t) => t.key === e);
}
function Jc(e, t) {
  let { current: n, previous: r, history: i } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Yc(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Yc(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Yc(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Yc(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Yc(e, t, n) {
  let r = {},
    i = {};
  return (
    oS.forEach((e) => {
      ((r[e] = tS[e]), (i[e] = { ...n, from: tS[e] }));
    }),
    t &&
      hv(t).forEach((a) => {
        if (t[a] === void 0) return;
        let o = t[a],
          s = typeof t[a] == `string` ? `${tS[a]}%` : tS[a];
        ((r[a] = e === `enter` ? s : o),
          (i[a] = { ...n, from: e === `enter` ? o : s, velocity: 0 }));
      }),
    { ...r, transition: { ...i } }
  );
}
function Xc(e) {
  let t, n;
  return (
    e.current === -1 ? (n = e.history[e.previous]) : (t = e.history[e.current]),
    { currentOverlayItem: t, previousOverlayItem: n }
  );
}
function Zc({ currentOverlayItem: e }) {
  return e?.transition?.exit;
}
function Qc({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e?.transition?.animation
    ? e.transition.animation
    : t?.transition?.animation
      ? t.transition.animation
      : uS;
}
function $c({ currentOverlayItem: e, previousOverlayItem: t }) {
  return e ? e.transition.backfaceVisible : t?.transition?.backfaceVisible;
}
function el(e) {
  if (e.backdropColor) return e.backdropColor;
  if (e.overCurrentContext) return `rgba(4,4,15,.4)`;
}
function tl(e, t) {
  let { current: n, history: r } = t;
  if (e === n) {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
  if (e < n) {
    let t = r[e + 1];
    return !t?.transition || t.transition.backfaceVisible;
  }
  {
    let t = r[e];
    return !t?.transition || t.transition.backfaceVisible;
  }
}
function nl(e, t) {
  let n = t.history[e];
  if (n) return n.transition.enter;
}
function rl(e, t) {
  let { current: n, previous: r, history: i } = t;
  return (e === r && n > r) || (e === n && n < r)
    ? i[e + 1]?.transition?.backfaceVisible
    : i[e]?.transition?.backfaceVisible;
}
function il(e, t) {
  let { current: n, history: r } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t?.transition) return t.transition.exit;
    } else {
      let t = r[e];
      if (t?.transition) return t.transition.enter;
    }
  }
}
function al(e, t) {
  let { current: n, previous: r, history: i } = t,
    a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t?.transition?.animation) return t.transition.animation;
  } else if (e !== a) {
    let t = i[e];
    if (t?.transition?.animation) return t.transition.animation;
  } else {
    let t = i[e];
    if (t?.transition.animation) return t.transition.animation;
  }
  return uS;
}
function ol(e, t, n) {
  let { current: r, previous: i, history: a } = t;
  return !!((n && a.length > 1) || (e !== i && e !== r) || r === i);
}
function sl(e, t) {
  let { current: n, previous: r } = t;
  return e > n && e > r ? !1 : e === n;
}
function cl(e) {
  return M.Children.map(e.component, (t) => {
    if (!$o(t) || !Qo(t) || !t.props) return t;
    let n = { style: t.props.style ?? {} },
      r = e?.transition?.position,
      i = !r || (r.left !== void 0 && r.right !== void 0),
      a = !r || (r.top !== void 0 && r.bottom !== void 0),
      o = `style` in t.props ? V(t.props.style) : !0;
    return (
      i && (`width` in t.props && (n.width = `100%`), o && (n.style.width = `100%`)),
      a && (`height` in t.props && (n.height = `100%`), o && (n.style.height = `100%`)),
      M.cloneElement(t, n)
    );
  });
}
function ll(e, t) {
  if (e.goBackOnTapOutside !== !1) return t;
}
function ul(e, t) {
  let n = ye(),
    r = _e();
  return /* @__PURE__ */ E(lS, {
    ref: (e) => {
      t && (typeof t == `function` ? t(e) : (t.current = e));
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children,
  });
}
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
function dl(e) {
  return V(e) && pS in e;
}
function fl(e) {
  return V(e) || Je(e);
}
function pl(e) {
  return !!e && mS in e && e[mS] === !0;
}
function ml(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
      case `dimension`:
        return B(e.defaultValue) ? e.defaultValue : void 0;
      case `sharedtype`: {
        if (!(`definition` in e) || !dl(e.definition)) return;
        let { definition: t } = e;
        switch (t.kind) {
          case `enum`:
            return B(e.defaultValue) && t.options.includes(e.defaultValue)
              ? e.defaultValue
              : void 0;
          default:
            t.kind;
            return;
        }
      }
      case `boolean`:
        return Ye(e.defaultValue) ? e.defaultValue : void 0;
      case `enum`:
        return $e(e.defaultValue)
          ? void 0
          : e.options.includes(e.defaultValue)
            ? e.defaultValue
            : void 0;
      case `fusednumber`:
      case `number`:
        return Xe(e.defaultValue) ? e.defaultValue : void 0;
      case `transition`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `border`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `font`:
      case `location`:
        return V(e.defaultValue) ? e.defaultValue : void 0;
      case `linkrelvalues`:
        return Ze(e.defaultValue) ? e.defaultValue : void 0;
      case `multicollectionreference`:
        return Ze(e.defaultValue) ? e.defaultValue : void 0;
      case `object`: {
        let t = V(e.defaultValue) ? e.defaultValue : {};
        return (V(e.controls) && hl(t, e.controls), t);
      }
      case `array`:
        return Ze(e.defaultValue) ? e.defaultValue : void 0;
      case `motionvalue`:
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `ref`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function hl(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) continue;
    let i = e[n];
    if (!$e(i) || pl(r)) continue;
    let a = ml(r);
    $e(a) || (e[n] = a);
  }
}
function gl(e) {
  if (V(e.defaultProps)) return e.defaultProps;
  let t = {};
  return ((e.defaultProps = t), t);
}
function _l(e, t) {
  fl(e) && hl(gl(e), t);
}
function vl(e, t) {
  Object.assign(e, { [hS]: t });
}
function yl(e, t, n) {
  (Object.assign(e, { propertyControls: t }), bl(t), _l(e, t), n !== void 0 && vl(e, n));
}
function bl(e) {
  for (let t of Object.values(e))
    t?.type === `sharedtype` &&
      `definition` in t &&
      dl(t.definition) &&
      Object.isExtensible(t) &&
      Object.defineProperty(t, "options", { value: t.definition.options, configurable: !0 });
}
function xl(e) {
  return e.propertyControls;
}
function Sl(e) {
  return xS in e;
}
function Cl(e, t) {
  if (!Sl(e)) return;
  let n = sb.getNumber(e.opacity);
  n !== 1 && (t.opacity = n);
}
function wl(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map((e) => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function Tl(e) {
  return e.map((e) => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
}
function El(e, t) {
  e.shadows && e.shadows.length !== 0 && (t.textShadow = Tl(e.shadows));
}
function Dl(e, t) {
  let n = [];
  (q(e.brightness) && n.push(`brightness(${e.brightness / 100})`),
    q(e.contrast) && n.push(`contrast(${e.contrast / 100})`),
    q(e.grayscale) && n.push(`grayscale(${e.grayscale / 100})`),
    q(e.hueRotate) && n.push(`hue-rotate(${e.hueRotate}deg)`),
    q(e.invert) && n.push(`invert(${e.invert / 100})`),
    q(e.saturate) && n.push(`saturate(${e.saturate / 100})`),
    q(e.sepia) && n.push(`sepia(${e.sepia / 100})`),
    q(e.blur) && n.push(`blur(${e.blur}px)`),
    e.dropShadows && n.push(...wl(e.dropShadows)),
    n.length !== 0 && (t.filter = t.WebkitFilter = n.join(` `)));
}
function Ol(e, t) {
  q(e.backgroundBlur) &&
    (t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`);
}
function kl(e, t) {
  (Ol(e, t), Dl(e, t));
}
function Al(e, t) {
  let n,
    r = (...r) => {
      (Pt.clearTimeout(n), (n = Pt.setTimeout(e, t, ...r)));
    };
  return (
    (r.cancel = () => {
      Pt.clearTimeout(n);
    }),
    r
  );
}
function jl(...e) {
  return e.filter(Boolean).join(` `);
}
function Ml(e) {
  if (e.startsWith(ES)) return e.substr(DS);
}
function Nl(e, t, n) {
  let r = m.map(e, (e) => (T(e) ? a(e, t) : e));
  return n ? r : /* @__PURE__ */ E(v, { children: r });
}
function Pl(e) {
  let t = Mo(() => Fl(e));
  return (t.useSetup(e), t.cloneAsElement);
}
function Fl(e) {
  let t = { forwardedRef: e, childRef: null, ref: null };
  t.ref = Il(t);
  let n = (e, n) => {
      if (!t.forwardedRef && t.forwardedRef === e) {
        t.ref = n;
        return;
      }
      let r = !1;
      (t.childRef !== n && ((t.childRef = n), (r = !0)),
        t.forwardedRef !== e && ((t.forwardedRef = e), (r = !0)),
        r && (t.ref = Il(t)));
    },
    r = !1;
  function i(i, o) {
    if (r)
      throw ReferenceError(
        `useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`
      );
    return (
      (r = !0),
      m.count(i) > 1 && e && ((t.forwardedRef = void 0), (t.ref = t.childRef)),
      m.map(i, (e) => {
        if (T(e)) {
          let r = `ref` in e ? e.ref : void 0;
          n(t.forwardedRef, r);
          let i = Je(o) ? o(e.props) : o;
          return a(e, t.ref === r ? i : { ...i, ref: t.ref });
        }
        return e;
      })
    );
  }
  let o = function (e, t) {
    return /* @__PURE__ */ E(v, { children: i(e, t) });
  };
  return (
    (o.cloneAsArray = i),
    {
      useSetup: (e) => {
        ((r = !1), n(e, t.childRef));
      },
      cloneAsElement: o,
    }
  );
}
function Il(e) {
  if (!e.forwardedRef) return e.childRef;
  let { forwardedRef: t, childRef: n } = e;
  return (e) => {
    (hc(n, e), hc(t, e));
  };
}
function Ll(e, t, n, r, i, a, o, s) {
  let c = M.Children.toArray(t),
    l = c[0];
  if (c.length !== 1 || !M.isValidElement(l))
    return (
      console.warn(`PropertyOverrides: expected exactly one React element for a child`, t),
      o(t, n)
    );
  let u = [],
    d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) continue;
    let n = e[t];
    if (!n || !Vl(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = Bl([t], a);
    r.length && u.push({ variants: r, propOverrides: n });
  }
  if (u.length === 0) return o(l, n);
  let f = Bl([i, ...d], a);
  f.length && u.unshift({ variants: f });
  let p = [];
  for (let { variants: e, propOverrides: t } of u) {
    if (s && !e.includes(s)) continue;
    let c = s ? `active-branch` : e.join(`+`),
      d = /* @__PURE__ */ E(
        kS.Provider,
        {
          value: { primaryVariantId: i, variants: new Set(e) },
          children: o(l, t ? { ...n, ...t } : n),
        },
        c
      ),
      f = zl(e, a, r);
    (f.length
      ? (H(u.length > 1, `Must branch out when there are hiddenClassNames`),
        (d = /* @__PURE__ */ E(
          `div`,
          { className: `${AS} ${f.join(` `)}`, suppressHydrationWarning: !0, children: d },
          c
        )))
      : H(u.length === 1, `Cannot branch out when hiddenClassNames is empty`),
      p.push(d));
  }
  return (
    H(!s || p.length === 1, `Must render exactly one branch when activeVariantId is given`),
    s ? p : [...p, /* @__PURE__ */ E(`div`, { className: jS }, `property-overrides-separator`)]
  );
}
function Rl(e) {
  return e.split(`-`)[2];
}
function zl(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    e.includes(i) || n || r.push(`hidden-${Rl(a)}`);
  }
  return r;
}
function Bl(e, t) {
  return t ? e.filter((e) => t.has(e)) : e;
}
function Vl(e, t) {
  for (let n of Object.keys(t)) if (!bn(e[n], t[n], !0)) return !0;
  return !1;
}
function Hl(e, t, n) {
  return !n || !e ? t : { ...t, ...n[e] };
}
function Ul(e) {
  return M.forwardRef(({ optimized: t, ...n }, r) => {
    let i = M.useContext(OS),
      a = M.useContext(kS)?.variants,
      o = n[zS];
    o && !sr() && LS.setAll(o, a, t ? n : null, i);
    let s = VS(n);
    return /* @__PURE__ */ E(e, { ref: r, ...n, ...s });
  });
}
function Wl(e) {
  return B(e) || Array.isArray(e);
}
function Gl(e) {
  return e in WS;
}
function Kl(e, t) {
  let n = Mo(() => ({ values: US(t ? e : void 0) }));
  return (
    M.useEffect(() => {
      if (!t)
        for (let e of HS) {
          let t = WS[e];
          $e(t) || n.values[e].set(t);
        }
    }, [t, n]),
    n
  );
}
function ql(
  {
    loopEffectEnabled: e,
    loopRepeatDelay: t,
    loopTransition: n,
    loopRepeatType: r,
    loop: i,
    loopPauseOffscreen: a,
  },
  o
) {
  let s = ce(),
    c = Mo(US),
    d = _(!1),
    f = JS(),
    p = _(null),
    m = u(async () => {
      if (!i) return;
      let e = n || void 0,
        t = d.current && r === `mirror`,
        a = t ? WS : i,
        o = t ? i : WS;
      return (
        (d.current = !d.current),
        (p.current = Promise.all(
          HS.map((t) => {
            if (!(s && t !== `opacity`))
              return (
                c[t].jump(o[t] ?? WS[t]),
                new Promise((n) => {
                  let r = { ...e, onComplete: () => n() },
                    i = a[t] ?? o[t];
                  typeof i == `number` && Pe(c[t], i, r);
                })
              );
          })
        )),
        p.current
      );
    }, [i, r, n, s, c]),
    [g, v] = h(!1),
    y = _(!1),
    b = u(
      async function n() {
        e && y.current && (await m(), await f(t ?? 0), n());
      },
      [m, f, e, t]
    ),
    x = u(() => {
      y.current || ((y.current = !0), l(() => v(!0)), b());
    }, [b]),
    S = u(
      (e = !0) => {
        (HS.forEach((e) => {
          c[e].stop();
        }),
          HS.forEach((e) => {
            c[e].set(WS[e]);
          }),
          (d.current = !1),
          e && ((y.current = !1), l(() => v(!1))));
      },
      [c]
    ),
    w = e && i,
    T = u(() => {
      document.hidden ? S(!1) : y.current && ((y.current = !1), x());
    }, [x, S]);
  (N(() => {
    if (w)
      return (
        document.addEventListener(`visibilitychange`, T),
        () => {
          document.removeEventListener(`visibilitychange`, T);
        }
      );
  }, [w, T]),
    N(() => {
      (w && a) || (w ? x() : S());
    }, [x, S, a, w]),
    N(() => () => S(), [S]));
  let E = _(!1),
    D = u(async () => {
      p.current && (await p.current, !E.current && S());
    }, [S]),
    O = u(
      (e) => {
        e.isIntersecting ? ((E.current = !0), x()) : ((E.current = !1), D());
      },
      [x, D]
    );
  Kx(o, O, { enabled: w && a });
  let k = g || !a;
  return C(() => ({ values: c, style: w && k ? GS : KS }), [w, k, c]);
}
function Jl(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function Yl(e, n, r) {
  let { speed: i = 100, offset: a = 0, adjustPosition: o = !1, parallaxTransformEnabled: s } = e,
    c = M.useRef(null),
    l = ce(),
    u = M.useCallback(
      (e) => (c.current === null || i === 100 ? 0 : Jl(e, c.current, i, a, o)),
      [i, a, o]
    ),
    { scrollY: d } = z(),
    f = I(d, u),
    p = ve(o && c.current === null ? `hidden` : r),
    m = ve(0),
    h = t(Gx);
  return (
    yc(
      n,
      (e) => {
        if (e === null || !s) return;
        let t = bc(h, `undefined`, e, null, (e) => {
          ((c.current = e.boundingClientRect.top),
            He.update(() => {
              (f.set(u(d.get())), o && p.set(r ?? `initial`));
            }),
            t());
        });
        return t;
      },
      [o, s]
    ),
    Dn(() => {
      s && f.set(0);
    }),
    { values: { y: l || !s ? m : f }, style: s ? { ...GS, visibility: p } : KS }
  );
}
function Xl(e) {
  return typeof e == `object` && !!e;
}
function Zl(e) {
  if (Xl(e)) return e?.transition;
}
function Ql(e, t, n, r, i, a) {
  let o = Zl(e);
  return Promise.all(
    HS.map(
      (s) =>
        new Promise((c) => {
          if (n && s !== `opacity`) return c();
          let l = t.values[s];
          l.stop();
          let u = Xl(e) ? (e?.[s] ?? WS[s]) : WS[s];
          if ((ne(u) && (u = u.get()), !Xe(u))) return c();
          let d = ee.get(r.current);
          d && d.setBaseTarget(s, u);
          let f;
          if (B(i) && !l?.hasAnimated && Pt.MotionHandoffAnimation) {
            let e = Pt.MotionHandoffAnimation(i, s, He);
            e && (f = e);
          } else B(i) && Pt.MotionCancelOptimisedAnimation?.(i, s, He);
          a ? l.set(u) : Pe(l, u, { ...o, velocity: 0, startTime: f, onComplete: () => c() });
        })
    )
  );
}
function $l(
  { initial: e, animate: t, exit: n, presenceInitial: r, presenceAnimate: i, presenceExit: a },
  o,
  s,
  c,
  l
) {
  let u = r ?? e,
    d = i ?? t,
    f = a ?? n,
    [p, m] = Re(),
    h = _({ lastPresence: !1, lastAnimate: d, hasMounted: !1, running: !1 }),
    g = Mo(() => {
      let e = u ?? c;
      if (!V(e)) return { values: US() };
      let t = {};
      for (let n in e) {
        let r = V(e) ? e[n] : void 0;
        Xe(r) && (t[n] = r);
      }
      return { values: US(t) };
    });
  yc(
    o,
    (e) => {
      let { hasMounted: t } = h.current;
      if (t && d) return;
      let n = ee.get(e);
      if (n) {
        Object.assign(h.current, { hasMounted: !0 });
        for (let e in g.values) {
          if (!Gl(e)) continue;
          let t = c?.[e];
          n.setBaseTarget(e, Xe(t) ? t : WS[e]);
        }
      }
    },
    [d]
  );
  let v = ce();
  yc(o, (e) => {
    if (!s) {
      m?.();
      return;
    }
    if (e === null) return;
    if (p !== h.current.lastPresence) {
      (Object.assign(h.current, { lastPresence: p }),
        p
          ? u &&
            d &&
            (Object.assign(h.current, { running: !0 }),
            Ql(d, g, v, o, l).then(() => Object.assign(h.current, { running: !1 })))
          : f
            ? (Object.assign(h.current, { running: !0 }),
              Ql(f, g, v, o, l)
                .then(() => Object.assign(h.current, { running: !1 }))
                .then(() => m()))
            : m());
      return;
    }
    let { lastAnimate: t, running: n } = h.current;
    !bn(d, t) &&
      d &&
      (Object.assign(h.current, { lastAnimate: d }),
      Ql(d, g, v, o, l, !n).then(() => Object.assign(h.current, { running: !1 })));
  });
  let y = s && d;
  return C(() => ({ values: g.values, style: y ? GS : KS }), [y, g]);
}
function eu(e, t) {
  let n = 0,
    r = e;
  for (; r && r !== t && r instanceof HTMLElement;) ((n += r.offsetTop), (r = r.offsetParent));
  return n;
}
function tu(e, t = 0, n) {
  let r = [];
  for (let n = e.length - 1; n >= 0; n--) {
    let { ref: i, offset: a } = e[n] ?? {},
      o = i?.current;
    if (!o) continue;
    let s = eu(o, document.documentElement) - ZS,
      c = s - (a ?? (parseFloat(getComputedStyle(o).scrollMarginTop) || 0)) - t,
      l = a === void 0 ? s - t : void 0;
    r.push({ index: n, top: c, unadjustedTop: l, height: o.clientHeight });
  }
  let i = [];
  for (let e of r.reverse()) {
    let { top: t } = e,
      n = i[i.length - 2] ?? 0;
    e.unadjustedTop !== void 0 &&
      Math.max(t - 1, 0) < n &&
      e.unadjustedTop - 1 >= n &&
      (t = e.unadjustedTop);
    let r = i.length - 1,
      a = i[r];
    (a !== void 0 && (i[r] = Math.min(a, Math.max(t - 1, 0))),
      i.push(Math.max(t, 0), Math.max(t + e.height, 0)));
  }
  if (n) for (let { index: e } of r.reverse()) n(e);
  return i;
}
function nu(e, t = 0) {
  return e < t ? `up` : `down`;
}
function ru(e, t, n = {}) {
  let { direction: r, target: i } = e ?? {},
    { repeat: a = !0, enabled: o = !0 } = n,
    s = En();
  M.useEffect(() => {
    if (!r || !o) return;
    let e,
      n = 0,
      s,
      c;
    return je((o, { y: l }) => {
      if ((!a && c === i) || l.current > l.scrollLength || l.current < 0) return;
      let u = nu(l.current, e);
      e = l.current;
      let d = u !== s;
      if (((s = u), d)) n = l.current;
      else {
        if (Math.abs(l.current - n) < QS) return;
        let e = u === r ? i : void 0;
        (e !== c && t(e), (c = e));
      }
    });
  }, [s, r, a, i, o, t]);
}
function iu(e, t, n) {
  let r = tu(e, t),
    i = [...eC],
    a = r[0];
  if (!Xe(a)) return tC;
  if ((a > 1 && (r.unshift(0, a - 1), i.unshift(`initial`, `initial`)), n)) {
    let e = r[r.length - 1];
    if (!Xe(e)) return tC;
    (r.push(e + 1), i.push(`exit`));
  }
  return { inputRange: r, outputRange: i };
}
function au(e) {
  return {
    x: e?.x ?? WS.x,
    y: e?.y ?? WS.y,
    scale: e?.scale ?? WS.scale,
    opacity: e?.opacity ?? WS.opacity,
    transformPerspective: e?.transformPerspective ?? WS.transformPerspective,
    rotate: e?.rotate ?? WS.rotate,
    rotateX: e?.rotateX ?? WS.rotateX,
    rotateY: e?.rotateY ?? WS.rotateY,
    skewX: e?.skewX ?? WS.skewX,
    skewY: e?.skewY ?? WS.skewY,
    transition: e?.transition ?? void 0,
  };
}
function ou({ opacity: e, targetOpacity: t, perspective: n, enter: r, exit: i, animate: a, ...o }) {
  return M.useMemo(
    () => ({
      initial: r ?? au({ ...o, opacity: e ?? t ?? 1, transformPerspective: n }),
      animate: a ?? au({ opacity: t }),
      exit: i ?? au(),
    }),
    [a, o, r, i, e, t, n]
  );
}
function su(e, t) {
  let n = ce(),
    r = ou(e),
    i = e.styleAppearEffectEnabled,
    a = Kl(i ? r.initial : r.animate, i),
    o = M.useRef({
      isPlaying: !1,
      scheduledAppearState: void 0,
      lastAppearState: !e.styleAppearEffectEnabled,
    }),
    s = En(),
    c = M.useRef(),
    l = M.useCallback(async ({ transition: i, ...o }, s) => {
      let l = i ?? r.animate.transition ?? e.transition;
      await c.current;
      let u = ee.get(t.current);
      c.current = Promise.all(
        HS.map((e) => {
          s && a.values[e].set(r.initial[e] ?? WS[e]);
          let t = o[e] ?? WS[e];
          return (
            u && typeof t != `object` && u.setBaseTarget(e, t),
            new Promise((r) => {
              if (n && e !== `opacity`) (Xe(t) && a.values[e].set(t), r());
              else {
                let n = { restDelta: e === `scale` ? 0.001 : void 0, ...l, onComplete: () => r() };
                typeof t == `number` && Pe(a.values[e], t, n);
              }
            })
          );
        })
      );
    }, []),
    u = e.animateOnce && o.current.lastAppearState === !0;
  Sc(
    t,
    (e) => {
      let { isPlaying: t, lastAppearState: n } = o.current;
      t
        ? (o.current.scheduledAppearState = e)
        : ((o.current.scheduledAppearState = void 0),
          (o.current.lastAppearState = e),
          n !== e && l(e ? r.animate : r.exit, e));
    },
    {
      enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !u,
      animateOnce: !!e.animateOnce,
      threshold: { y: e.threshold },
    }
  );
  let d = e.targets && i && !e.scrollDirection;
  return (
    M.useEffect(() => {
      if (!d) return;
      let t = { initial: !0 },
        n = `initial`;
      return je((i, { y: a }) => {
        let { targets: o } = e;
        if (!o || !o[0] || (o[0].ref && !o[0].ref.current)) return;
        let { inputRange: s, outputRange: c } = iu(
          o,
          (e.threshold ?? 0) * a.containerLength,
          !!e.exit
        );
        if (s.length === 0 || s.length !== c.length) return;
        let u = me(a.current, s, c);
        if ((e.animateOnce && t[u]) || ((t[u] = !0), n === u)) return;
        n = u;
        let d = zb(r)[u];
        d && l(d);
      });
    }, [s, d]),
    ru(e.scrollDirection, (e) => void l(e ?? r.animate), { enabled: i, repeat: !e.animateOnce }),
    Dn(() => {
      if (i && (e.targets || e.scrollDirection))
        for (let e of HS) a.values[e].set(r.initial?.[e] ?? WS[e]);
    }),
    C(() => ({ values: a.values, style: i ? GS : KS }), [i, a])
  );
}
function cu(e, t) {
  let n = M.useRef({});
  M.useEffect(() => {
    if (t !== void 0)
      for (let r of hv(e)) {
        let i = e[r],
          a,
          o;
        function s() {
          let e = n.current[r];
          (e && e.stop(),
            (n.current[r] = ke({
              keyframes: [i.get(), o],
              velocity: i.getVelocity(),
              ...t,
              restDelta: 0.001,
              onUpdate: a,
            })));
        }
        i.attach((e, t) => ((o = e), (a = t), He.postRender(s), i.get()));
      }
  }, [JSON.stringify(t)]);
}
function lu(e, t) {
  let n = iC();
  return {
    inputRange: tu(e, t, (t) => {
      let r = e[t - 1]?.target,
        i = e[t]?.target;
      for (let e of HS) n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
    }),
    effectKeyOutputRange: n,
  };
}
function uu(e) {
  let t = iC();
  for (let { target: n } of e) for (let e of HS) t[e]?.push(n[e]);
  return t;
}
function du(
  {
    transformTrigger: e,
    styleTransformEffectEnabled: t,
    transformTargets: n,
    spring: r,
    transformViewportThreshold: a = 0,
  },
  o
) {
  let s = ce(),
    c = Kl(rC(n, s), t),
    l = !t || !n,
    u = e === `onScrollTarget`,
    d = En();
  return (
    i(() => {
      if (!l && u)
        return je((e, { y: t }) => {
          if (!n[0] || (n[0].ref && !n[0].ref.current)) return;
          let { inputRange: r, effectKeyOutputRange: i } = lu(n, a * t.containerLength);
          if (r.length !== 0)
            for (let e of HS)
              (s && e !== `opacity`) ||
                (r.length === i[e].length &&
                  i[e][0] !== void 0 &&
                  c.values[e].set(me(t.current, r, i[e])));
        });
    }, [s, u, a, n, l, c]),
    yc(
      o,
      (t) => {
        if (l || u || t === null) return;
        let r = uu(n);
        return je(
          (e, { y: t }) => {
            for (let e of HS)
              (s && e !== `opacity`) ||
                (aC.length === r[e].length &&
                  r[e][0] !== void 0 &&
                  c.values[e].set(me(t.progress, aC, r[e])));
          },
          e === `onInView` ? { target: t ?? void 0, offset: [`start end`, `end end`] } : void 0
        );
      },
      [d, s, e, u, n, l]
    ),
    cu(c.values, r),
    Dn(() => {
      if (l) return;
      let e = rC(n, s);
      for (let t of HS) c.values[t].set(e?.[t] ?? WS[t]);
    }),
    M.useMemo(() => ({ values: c.values, style: t ? GS : KS }), [t, c])
  );
}
function fu(e, t, n) {
  return (!(e in n) && t in n) || n[e] === !0;
}
function pu(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: { animate: e.animate, initial: e.initial, exit: e.exit },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX,
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) continue;
    let r = Ml(n);
    if (r) {
      for (let i of sC)
        if (oC[i]?.has(r)) {
          t[i][r] = zb(e)[n];
          break;
        }
    } else t.forwardedProps[n] = zb(e)[n];
  }
  return (
    (t.parallax.parallaxTransformEnabled = fu(`parallaxTransformEnabled`, `speed`, t.parallax)),
    (t.styleAppear.styleAppearEffectEnabled = fu(
      `styleAppearEffectEnabled`,
      `animateOnce`,
      t.styleAppear
    )),
    t
  );
}
function mu(e) {
  return V(e) && uC in e;
}
function hu(e, t) {
  if (!e || !V(e)) return t;
  for (let n in e) {
    let r = e[n];
    ne(r) && Gl(n) && Xe(r.get()) && t[n].push(r);
  }
}
function gu(e) {
  return B(e) || Array.isArray(e);
}
function _u({ componentIdentifier: e, children: n }) {
  return n(t(fC)[e] ?? {});
}
function vu() {
  return M.useContext(pC);
}
function yu(e) {
  let t = Fs(e),
    { layoutIdKey: n, duplicatedFrom: r, ...i } = e;
  return { layoutId: t, ...i };
}
function bu(e) {
  return (
    e instanceof Error &&
    (e.message.includes(`A component suspended while responding to synchronous input.`) ||
      e.message.includes(`Minified React error #426`))
  );
}
function xu() {
  if (f === void 0 || yC)
    return /* @__PURE__ */ E(`div`, {
      hidden: !0,
      dangerouslySetInnerHTML: { __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->` },
    });
  throw xC;
}
function Su({ children: e }) {
  return t(CC) ? e : /* @__PURE__ */ E(x, { fallback: SC, children: e });
}
function Cu() {
  return /* @__PURE__ */ E(`div`, {
    hidden: !0,
    dangerouslySetInnerHTML: { __html: `<!-- Code boundary fallback rendered -->` },
  });
}
function wu(e, t) {
  if (!Dt || Math.random() > 0.01) return;
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    r = t?.componentStack;
  Rn(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? void 0 : r,
  });
}
function Tu(...e) {
  console.error(...e);
}
function Eu() {
  return W.current() !== W.canvas;
}
function Du({ getErrorMessage: e, fallback: t, children: n }) {
  return Eu()
    ? /* @__PURE__ */ E(Ou, {
        fallback: t,
        children: /* @__PURE__ */ E(TC, { fallback: t, getErrorMessage: e, children: n }),
      })
    : n;
}
function Ou({ children: e, fallback: t = wC }) {
  return f === void 0
    ? /* @__PURE__ */ E(x, { fallback: t, children: e })
    : /* @__PURE__ */ E(Su, { children: e });
}
function ku() {
  return /* @__PURE__ */ E(`div`, {
    style: {
      padding: `12px 16px`,
      borderWidth: 1,
      borderRadius: 6,
      borderStyle: `solid`,
      borderColor: `rgba(149, 149, 149, 0.15)`,
      backgroundColor: `rgba(149, 149, 149, 0.1)`,
      fontSize: 12,
      color: `#a5a5a5`,
    },
    children: `Code component disabled`,
  });
}
function Au() {
  return M.useContext(DC);
}
function ju() {
  let e = Au();
  return M.useMemo(() => {
    if (!e) return;
    let t = e;
    for (; t.parent && t.parent.level > 0;) t = t.parent;
    return t;
  }, [e]);
}
function Mu({ children: e, scopeId: t, nodeId: n }) {
  let r = Au(),
    i = M.useMemo(
      () => ({ level: (r?.level ?? 0) + 1, scopeId: t, nodeId: n, parent: r }),
      [t, n, r]
    );
  return /* @__PURE__ */ E(DC.Provider, { value: i, children: e });
}
function Nu(e, t) {
  return `${OC}${e}:${t}`;
}
function Pu(e, t) {
  return Iu(`component`, e, t);
}
function Fu(e, t) {
  return Iu(`override`, e, t);
}
function Iu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor → open Quick Actions (press Cmd+K or Ctrl+K) → paste this: ${Nu(t, n)} → click “Show Layer”.`;
}
function Lu(e, t, n, r, i, a) {
  let o = zu(e, t, n, a);
  return (o && !i && r) || (o && i);
}
function Ru(e, t, n, r) {
  return zu(e, t, n, r);
}
function zu(e, t, n, r) {
  return !!($e(n) || (n === 1 && r && e === t));
}
function Bu(e, t, n, r, i, a) {
  let o = Au();
  if ($e(t) || $e(n)) return /* @__PURE__ */ E(EC, { children: e });
  let { disableCustomCode: s } = _C();
  return s && r
    ? /* @__PURE__ */ E(ku, {})
    : (Lu(t, o?.scopeId, o?.level, r ?? !1, i ?? !1, a ?? !1) &&
        (e = /* @__PURE__ */ E(Du, {
          getErrorMessage: Pu.bind(null, t, n),
          fallback: null,
          children: e,
        })),
      i && (e = /* @__PURE__ */ E(Mu, { scopeId: t, nodeId: n, children: e })),
      e);
}
function Vu() {
  if (jC !== void 0 || f === void 0) return;
  let e = Pt.matchMedia(`(any-hover: hover)`);
  ((jC = e.matches),
    e.addEventListener(`change`, function (e) {
      let t = e.matches;
      if (t !== jC) {
        jC = t;
        for (let e of MC) e();
      }
    }));
}
function Hu() {
  return (Vu(), Uu());
}
function Uu() {
  return jC ?? !1;
}
function Wu(e) {
  return (
    MC.add(e),
    Vu(),
    () => {
      MC.delete(e);
    }
  );
}
function Gu(e = !1) {
  let [t, n] = h(e);
  return (
    My(function () {
      function e(e = !0) {
        let t = Uu();
        e ? l(() => n(t)) : n(t);
      }
      let t = Wu(e);
      return (e(!1), t);
    }, []),
    t
  );
}
function Ku(e, t, n) {
  let r = {};
  for (let [, i] of e)
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      i && (r[e] = i);
    }
  return r;
}
function qu(e) {
  return !(!e || e.placement || e.alignment);
}
function Ju(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      U(e);
  }
}
function Yu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${Ju(t)}, -100%`;
    case `right`:
      return `0%, ${Ju(t)}`;
    case `bottom`:
      return `${Ju(t)}, 0%`;
    case `left`:
      return `-100%, ${Ju(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function Xu(e, t) {
  let n = document.elementFromPoint(e, t);
  for (; n;) {
    if (n === document.body) return;
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) return e;
    n = Zu(n);
  }
}
function Zu(e) {
  let t = e.getAttribute(zC),
    n = t ? document.getElementById(t) : null;
  return n ? (e.hasAttribute(`data-framer-lightbox-portal`) ? n : Zu(n)) : e.parentElement;
}
function Qu(e) {
  let { registerCursors: r } = t(NC),
    a = Mo(() => e),
    o = n();
  i(() => r(a, o), [r, a, o]);
}
function $u(e) {
  return !!(e && typeof e == `object` && HC in e);
}
function ed(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function td() {
  return W.current() === W.canvas;
}
function nd(e) {
  return e !== void 0 && !!(e.startsWith(`#`) || e.startsWith(`/`) || e.startsWith(`.`));
}
function rd(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function id(e, t, n, r) {
  if (B(e)) {
    let i = nd(e);
    if (!t.routes || !t.getRoute || !n || !i) return;
    let [a] = e.split(`#`, 2);
    if (a === void 0) return;
    let [o] = a.split(`?`, 2);
    if (o === void 0) return;
    try {
      let { routeId: e } = ya(t.routes, o, o === ``, r);
      return t.getRoute(e);
    } catch {
      return;
    }
  }
  let { webPageId: i } = e;
  return t.getRoute?.(i);
}
function ad(e) {
  return B(e) && e.startsWith(`data:${YC}`);
}
function od(e) {
  if (ad(e))
    try {
      let t = new URL(e),
        n = t.pathname.substring(17),
        r = t.searchParams,
        i = r.has(GC) ? r.get(GC) : void 0,
        a,
        o = r.get(KC),
        s = r.get(qC),
        c = r.get(JC);
      return (
        o &&
          s &&
          c &&
          (a = {
            collection: o,
            collectionItemId: s,
            pathVariables: Object.fromEntries(new URLSearchParams(c).entries()),
          }),
        { target: n === `none` ? null : n, element: i === `none` ? void 0 : i, collectionItem: a }
      );
    } catch {
      return;
    }
}
function sd(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`),
    i,
    a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? void 0;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    e && (a = Object.fromEntries(new URLSearchParams(e).entries()));
  } else {
    let e = t.getAttribute(`href`);
    if (!e) return !1;
    let n = od(e);
    if (!n?.target) return !1;
    ((r = n.target), (i = n.element ?? void 0), (a = n.collectionItem?.pathVariables));
  }
  let o = i ? t.dataset.framerSmoothScroll !== void 0 : void 0;
  return (e(r, i, Object.assign({}, n, a), o), !0);
}
function cd(e) {
  if (!ad(e)) return e;
  let t = od(e);
  if (!t) return;
  let { target: n, element: r, collectionItem: i } = t;
  if (n) return { webPageId: n, hash: r ?? void 0, pathVariables: ld(i) };
}
function ld(e) {
  if (!e) return;
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    r && (t[n] = r);
  }
  return t;
}
function ud(e, n, r, i, a, o) {
  let s = t(XC),
    c = ju(),
    l = C(() => ({ scopeId: n, nodeId: r, furthestExternalComponent: c }), [n, r, c]),
    d = Cn(),
    f = Tn(),
    { locales: p } = jr(),
    h = C(() => {
      let e = $u(i) ? i : cd(i);
      if (e) return id(e, d, f, p);
    }, [f, i, d, p]),
    g = !!(!td() && s?.nodeId && l.nodeId),
    _ = u(
      (e) => {
        a.href &&
          (e.preventDefault(),
          e.stopPropagation(),
          pr(e) ? pd(a.href, ``, `_blank`) : h ? a.navigate?.() : pd(a.href, a.rel, a.target));
      },
      [a, h]
    ),
    v = u(
      (e) => {
        a.href && (e.preventDefault(), e.stopPropagation(), pd(a.href, ``, `_blank`));
      },
      [a]
    ),
    b = u(
      (e) => {
        a.href &&
          e.key === `Enter` &&
          (e.preventDefault(),
          e.stopPropagation(),
          h ? a.navigate?.() : pd(a.href, a.rel, a.target));
      },
      [a, h]
    );
  yc(
    o,
    (e) => {
      e !== null && g && (e.dataset.hydrated = `true`);
    },
    [g]
  );
  let x = e;
  return (
    g &&
      (m.forEach(e, (e) => {
        fd(e) &&
          (H(
            dd(s),
            "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          H(
            dd(l),
            "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above"
          ),
          WC.collectNestedLink(s, l));
      }),
      (x = m.map(e, (e) => {
        if (!fd(e)) return e;
        let t = md(e.type),
          { children: n, ...r } = e.props,
          i = {
            ...r,
            "data-nested-link": !0,
            role: `link`,
            tabIndex: 0,
            onClick: _,
            onAuxClick: v,
            onKeyDown: b,
            as: r.as && md(r.as),
          },
          a = `ref` in e ? e.ref : void 0;
        return y(t, { ...i, ref: a }, n);
      }))),
    /* @__PURE__ */ E(XC.Provider, { value: l, children: x })
  );
}
function dd(e) {
  return !$e(e?.nodeId);
}
function fd(e) {
  return T(e) && (md(e.type) !== e.type || md(e.props.as) !== e.props.as);
}
function pd(e, t, n) {
  let r = document.createElement(`a`);
  ((r.href = e),
    t && (r.rel = t),
    n && (r.target = n),
    document.body.appendChild(r),
    r.click(),
    r.remove());
}
function md(e) {
  return e === `a` ? `span` : he(e) && se(e) === `a` ? R.span : e;
}
function hd({ component: e, props: n }) {
  let r = t(OS),
    i = y(e, n);
  if ((`variant` in n && n.variant != null) || !r) return i;
  let { activeVariantId: a, humanReadableVariantMap: o } = r;
  if (!a || !o) return i;
  let s = {};
  for (let [e, t] of Object.entries(o)) s[t] = { variant: e };
  return /* @__PURE__ */ E(NS, { overrides: s, breakpoint: a, children: i });
}
function gd(e) {
  QC = e;
}
function _d() {
  return QC;
}
function vd(e, t) {
  return e instanceof HTMLAnchorElement
    ? e
    : e instanceof Element
      ? e === t
        ? null
        : vd(e.parentElement, t)
      : null;
}
function yd({ children: e }) {
  return /* @__PURE__ */ E(Su, { children: e });
}
function bd(e) {
  return D(function (t, n) {
    return /* @__PURE__ */ E(yd, { children: /* @__PURE__ */ E(e, { ...t, ref: n }) });
  });
}
function xd(e, t, n, r, i, a) {
  let { webPageId: o, hash: s, pathVariables: c, hashVariables: l } = n;
  return Cd(e, t, o, s, a, c, l, i, r);
}
function Sd(e, t, n, r) {
  if (e.routes && e.getRoute && nd(t))
    try {
      let [i, a] = t.split(`#`, 2);
      H(i !== void 0, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      H(o !== void 0, `A href must have a defined pathname.`);
      let s = o === ``,
        { routeId: c, pathVariables: l, localeId: u } = ya(e.routes, o, s, r),
        d = e.getRoute(c);
      if (d)
        return {
          routeId: c,
          route: d,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, l),
          locale: u ? r?.find(({ id: e }) => e === u) : void 0,
        };
    } catch {}
}
function Cd(e, t, n, r, i, a, o, s, c) {
  let l = { ...i, ...a, ...s?.path },
    u = { ...i, ...o, ...s?.hash },
    d = e.getRoute?.(n),
    f = Xi(d, {
      currentRoutePath: t?.path,
      currentRoutePathLocalized: t?.pathLocalized,
      currentPathVariables: t?.pathVariables,
      hash: r,
      pathVariables: l,
      hashVariables: u,
      preserveQueryParams: e.preserveQueryParams,
      siteCanonicalURL: e.siteCanonicalURL,
      localeId: c?.id,
    });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? void 0,
  };
}
function wd() {
  let e = t(ew),
    n = Tn()?.pathVariables;
  return e || n;
}
function Td(e, { webPageId: t, hash: n, pathVariables: r }, i) {
  if (t !== e.id || n) return !1;
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll($C)) if (!n || e.pathVariables[n] !== t[n]) return !1;
  }
  return !0;
}
function Ed() {
  return !!Oa(`ss-only-routes`);
}
function Dd(e) {
  if (f === void 0) return;
  let t = f.location.href,
    n;
  try {
    n = new URL(e, t);
  } catch {
    return;
  }
  return ((n.hash = ``), n);
}
function Od(e) {
  return Da(`rewrite`, e)?.description === `external`;
}
function kd() {
  if (!_C().checkServerSideRouter) return !1;
  if (iw === void 0) {
    let e = Ed();
    ((aw = !e && ar() && cr() < 16.4), (iw = e || aw));
  }
  return iw;
}
function Ad(e, t) {
  if (e.type === `opaqueredirect` || !e.ok) return { decision: `server` };
  let n = e.headers.get(`Framer-Location`);
  if (n)
    try {
      return { decision: `server`, redirectUrl: new URL(n, t).href };
    } catch {
      return { decision: `server` };
    }
  let r = e.headers.get(`Framer-Site-Id`);
  return r === null
    ? { decision: Od(e.headers.get(`server-timing`)) ? `server` : `client` }
    : { decision: r === _d() ? `client` : `server` };
}
async function jd(e) {
  let t = await fetch(e, {
    method: `HEAD`,
    redirect: `manual`,
    credentials: `same-origin`,
    headers: { "Framer-Navigation": `true` },
  });
  if (
    (aw &&
      t.type !== `opaqueredirect` &&
      t.status !== 0 &&
      t.ok &&
      !t.headers.has(`Framer-Location`) &&
      ((aw = !1), Da(`ss-only-routes`, t.headers.get(`server-timing`)) || (iw = !1)),
    t.status >= 500)
  )
    throw Error(`Transient response status ${t.status}`);
  return Ad(t, e);
}
function Md(e, t) {
  tw.has(e) && tw.set(e, t);
}
async function Nd(e) {
  await Qn(nw);
  try {
    Md(e, await jd(e));
  } catch {
    tw.delete(e);
  }
}
async function Pd(e) {
  try {
    let t = await jd(e);
    return (Md(e, t), t);
  } catch {
    return (Nd(e), { decision: `server` });
  }
}
function Fd(e) {
  if (!kd()) return;
  let t = Dd(e);
  if (!t || t.origin !== f.location.origin) return;
  let n = t.href;
  tw.has(n) || tw.set(n, Pd(n));
}
function Id(e) {
  let t = Dd(e);
  if (!t) return;
  let n = tw.get(t.href);
  return n && !at(n) ? n : void 0;
}
async function Ld(e) {
  let t = Dd(e);
  if (!t) return;
  let n = tw.get(t.href);
  if (n) return at(n) ? Promise.race([n, Qn(rw).then(() => void 0)]) : n;
}
function Rd() {
  let e = s.connection || s.mozConnection || s.webkitConnection || {},
    t = s.deviceMemory && s.deviceMemory < cw,
    n,
    r,
    i;
  function a() {
    ((n = e.effectiveType || ``),
      (r = e.saveData || n.includes(`2g`)),
      (i = n === `3g` || t ? lw : uw));
  }
  (e.addEventListener?.(`change`, a), a());
  let o = new IntersectionObserver(u, { threshold: sw }),
    c = 0;
  async function l(e, t) {
    if (r) return;
    Fd(e.navigationUrl);
    let { id: n, preload: a } = e,
      s = pw.get(n);
    if (!s?.size || fw.has(n)) return;
    if (c >= i) {
      setTimeout(() => l(e, t), ow);
      return;
    }
    (++c, fw.add(n));
    let u = a()?.catch(() => {});
    (o.unobserve(t), dw.delete(t));
    for (let e of s) (o.unobserve(e), dw.delete(e));
    (s.clear(), pw.delete(n), await u, --c);
  }
  function u(e) {
    for (let t of e) {
      let e = t.target,
        n = dw.get(e);
      if (!n || fw.has(n.id)) {
        (o.unobserve(e), dw.delete(e));
        continue;
      }
      let r = n.id,
        i = pw.get(r),
        a = pw.get(r)?.size ?? 0;
      t.isIntersecting
        ? (i ? i.add(e) : pw.set(r, /* @__PURE__ */ new Set([e])), setTimeout(() => l(n, e), ow))
        : (i && i.delete(e), a <= 1 && pw.delete(r));
    }
  }
  return (e, t, n, r) => {
    if (!fw.has(n))
      return (
        dw.set(e, { id: n, preload: t, navigationUrl: r }),
        o.observe(e),
        () => {
          (dw.delete(e), o.unobserve(e));
        }
      );
  };
}
function zd(e, t) {
  let n = nd(e),
    r = {
      href: e === `` || rd(e, n) ? e : `https://${e}`,
      target: Bd(t?.openInNewTab, n),
      rel: n ? void 0 : t?.rel,
    };
  return (
    t?.preserveParams && ((r.href = xr(r.href ?? e)), (r[`data-framer-preserve-params`] = !0)),
    t?.trackLinkClick &&
      (r.onClick = () => {
        t.trackLinkClick(e);
      }),
    r
  );
}
function Bd(e, t) {
  return e === void 0 ? (t ? void 0 : `_blank`) : e ? `_blank` : void 0;
}
function Vd(e, t) {
  console.warn(
    st(`Failed to resolve slug: ${e instanceof Error ? e.message : (t ?? `Unknown error`)}`)
  );
}
function Hd(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r)
      return Vd(void 0, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? void 0);
    return at(i) ? i.catch(Vd) : i;
  } catch (e) {
    Vd(e);
  }
}
async function Ud(e, t, n, r) {
  async function i(e) {
    if (!e) return {};
    let t = {};
    for (let i in e) {
      let a = e[i];
      H(a, `unresolvedSlug should be defined`);
      let o = Hd(a, r, n),
        s = at(o) ? await o : o;
      s && (t[i] = s);
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : void 0,
    hash: o.status === `fulfilled` ? o.value : void 0,
  };
}
function Wd(e, t, n, r, i = []) {
  function a(e) {
    if (!e) return;
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) continue;
      let s = Hd(o, r, n);
      at(s) ? i.push(s) : s && (t[a] = s);
    }
    return t;
  }
  let o = { path: a(e), hash: a(t) };
  return i.length > 0 ? Promise.allSettled(i) : o;
}
function Gd() {
  let e = Zn();
  return u((t, n, r, i = []) => Wd(t, n, r, e, i), [e]);
}
function Kd({ nodeId: e, clickTrackingId: t, router: n, href: r, activeLocale: i }) {
  let a = Zn();
  return u(
    async (o) => {
      if (!n.pageviewEventData?.current) return;
      let s =
          n.pageviewEventData.current instanceof Promise
            ? await n.pageviewEventData.current
            : n.pageviewEventData.current,
        c = $u(r) ? r : cd(r);
      if (!$u(c))
        return Rn(
          `published_site_click`,
          {
            ...s,
            href: o ? qd(o) : null,
            nodeId: e ?? null,
            trackingId: t || null,
            targetRoutePath: null,
            targetWebPageId: null,
            targetCollectionItemId: null,
          },
          `eager`
        );
      let l = c.webPageId,
        u = n?.getRoute?.(l),
        d = u?.path ?? null,
        f = null;
      if (u?.collectionId && c.pathVariables) {
        let e = a?.get(u.collectionId);
        if (!e) return;
        let [t] = Object.values(c.pathVariables);
        if (B(t)) {
          let n = e.getRecordIdBySlug(t, i || void 0);
          f = (at(n) ? await n : n) ?? null;
        }
      }
      return Rn(
        `published_site_click`,
        {
          ...s,
          href: o ? qd(o) : null,
          nodeId: e ?? null,
          trackingId: t ?? null,
          targetRoutePath: d,
          targetWebPageId: l,
          targetCollectionItemId: f,
        },
        `eager`
      );
    },
    [e, t, n, r, i, a]
  );
}
function qd(e) {
  try {
    let t = new URL(e, Pt.document.baseURI);
    return t.origin === Pt.location.origin ? t.pathname + t.search + t.hash : t.href;
  } catch {
    return e;
  }
}
function Jd(e, t, n, r, i, a, o) {
  (n(), e.navigate?.(t, r, i, a, o));
}
function Yd(e, t, n) {
  return async (r) => {
    let i = pr(r),
      a = vd(r.target),
      o = !a || a.getAttribute(`target`) === `_blank`,
      s = !i && !o,
      c = () => void t(e);
    s
      ? (r.preventDefault(), n(c))
      : (await oy({
          priority: `user-blocking`,
          ensureContinueBeforeUnload: !0,
          continueAfter: `paint`,
        }),
        c());
  };
}
function Xd(e, t, n) {
  return async (r) => {
    let i = await Zd(t);
    i.decision === `client` ? n(r) : Qd(t ?? e, r, i.redirectUrl);
  };
}
async function Zd(e) {
  return !e || !kd()
    ? { decision: `client` }
    : Id(e) || (Fd(e), (await Ld(e)) ?? { decision: `server` });
}
async function Qd(e, t, n) {
  (await oy({ priority: `user-blocking`, ensureContinueBeforeUnload: !0, continueAfter: `paint` }),
    t?.(),
    f.location.assign($d(e, n)));
}
function $d(e, t) {
  if (!t) return e;
  try {
    let n = new URL(e, f.location.href),
      r = new URL(t);
    return (n.hash && !r.hash && (r.hash = n.hash), r.href);
  } catch {
    return t;
  }
}
function ef(e) {
  let t = qi(e);
  if (t && f.location.pathname === t) {
    let e = new URL(f.location.href);
    return ((e.pathname = `${t}/`), e.href);
  }
  return f.location.href;
}
function tf(e, t, n) {
  if (t || f === void 0) return;
  let r = ef(n),
    i;
  try {
    i = new URL(e, r);
  } catch {
    return;
  }
  let a = new URL(r);
  if (i.origin === a.origin && (i.pathname !== a.pathname || i.search !== a.search)) return i.href;
}
function nf(e, t, n, r, i, a, o, s) {
  if (!n) return zd(e, r);
  let c = Sd(t, e, s, o);
  if (!c) return zd(e, r);
  let { routeId: l, route: u, elementId: d, pathVariables: f, locale: p } = c;
  if (!u) return zd(e, r);
  let m = Xi(u, {
      currentRoutePath: n.path,
      currentRoutePathLocalized: n.pathLocalized,
      currentPathVariables: n.pathVariables,
      hash: d,
      pathVariables: f,
      preserveQueryParams: t.preserveQueryParams && !Ot,
      siteCanonicalURL: t.siteCanonicalURL,
      localeId: a,
    }),
    h = Bd(r.openInNewTab, !0),
    g = h === `_blank`,
    _ = tf(m, g, t.siteCanonicalURL),
    v = { pathVariables: f, locale: p },
    y = Xd(m, _, (e) =>
      Jd(
        t,
        l,
        () =>
          i(l, v, { priority: `user-blocking`, yieldBeforePreload: !1, shouldLoadRouteData: !g }),
        d,
        f,
        r.smoothScroll,
        e
      )
    );
  return {
    href: m,
    target: h,
    onClick: Yd(m, r.trackLinkClick, y),
    navigate: y,
    "data-framer-page-link-current":
      (n && Td(n, { webPageId: l, hash: d, pathVariables: f }, s)) || void 0,
    preload: () =>
      i(l, v, { priority: `background`, yieldBeforePreload: !0, shouldLoadRouteData: !g }),
    _routeId: l,
    _pathVariables: f,
    _locale: p,
    _navigationUrl: _,
  };
}
function rf(e, t, n) {
  let r = af(e.style, t.style),
    i = { ...e, ...t, ...(r && { style: r }), ref: n },
    { onTap: a, onClick: o } = t;
  if (!a && !o) return i;
  let { onClick: s, onTap: c } = e;
  return {
    ...i,
    onClick:
      o || s
        ? (e) => {
            (Je(s) && s?.(e), o?.(e));
          }
        : void 0,
    onTap:
      a || c
        ? (e, t) => {
            (Je(c) && c?.(e, t), a?.(e, t));
          }
        : void 0,
  };
}
function af(e, t) {
  let n = V(e) ? e : void 0,
    r = n && !Qe(n),
    i = t && !Qe(t);
  if (r || i) return { ...n, ...t };
}
function of(e, t, n) {
  if (!(t && tr())) return e;
  let { onClick: r, ...i } = e;
  return r ? (n ? { ...i, onTap: r, onClick: sf } : { ...i, onTap: r }) : e;
}
function sf(e) {
  let t = vd(e.target);
  t && t.getAttribute(`target`) !== `_blank` && e.preventDefault();
}
function cf(e, t, n, r, i, a) {
  let o = $u(e) ? e : cd(e);
  if (!$u(o)) return B(e) ? zd(e).href : void 0;
  if (!t.getRoute || !t.currentRouteId) return;
  let s = t.getRoute(t.currentRouteId),
    {
      webPageId: c,
      hash: l,
      pathVariables: u,
      hashVariables: d,
      unresolvedHashSlugs: f,
      unresolvedPathSlugs: p,
    } = o,
    m = t.getRoute(c),
    h = p || f ? a?.(p, f) : void 0;
  if (at(h)) return;
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path),
    _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return Xi(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: !1,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug,
  });
}
function lf() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e),
        n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n))
        .map((e) => e.toString(16).padStart(2, `0`))
        .join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++)
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(
          Math.floor(Math.random() * 62)
        );
      return t;
    }
    addEventListener(`message`, async (n) => {
      let { salt: r, difficulty: i, tokenLength: a, maxTime: o } = n.data,
        s = `0`.repeat(i),
        c = performance.now(),
        l = !0;
      for (; l;) {
        if (performance.now() - c > o) {
          ((l = !1), postMessage({ success: !1 }));
          return;
        }
        let n = t(a),
          i = `${Date.now()}:${n}`,
          u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({ success: !0, secret: i, hash: u });
          return;
        }
      }
    });
  }.toString();
}
async function uf() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, lf(), `)()`], { type: `application/javascript` })),
      r = new Worker(n);
    ((r.onmessage = (t) => {
      (r.terminate(),
        URL.revokeObjectURL(n),
        t.data.success ? e({ secret: t.data.secret, hash: t.data.hash }) : e(void 0));
    }),
      (r.onerror = (e) => {
        (r.terminate(), URL.revokeObjectURL(n), t(e));
      }),
      r.postMessage({ salt: gw, difficulty: _w, tokenLength: vw, maxTime: yw }));
  });
}
function df() {
  let e = M.useContext(Mw),
    t = M.useMemo(
      () =>
        xw.map((e) => ({
          inputRef: M.createRef(),
          originalName: e,
          methodsUsed: { setAttribute: !1, valueProperty: !1 },
        })),
      []
    );
  return {
    states: t,
    convertHoneypotFieldsForSubmission: M.useCallback(() => {
      t.forEach((e) => {
        let t = e.inputRef.current;
        t && (t.name = `${Rt}_${e.originalName}`);
      });
    }, [t]),
    replaceHoneypotWithMetadata: M.useCallback(
      (n) => {
        let r = t.length,
          i = 0,
          a = [];
        (t.forEach((e) => {
          let t = e.inputRef.current;
          if (t) {
            let r = t.name,
              o = t.value;
            if (o) {
              i++;
              let t = {
                [Cw.name]: e.originalName,
                [Cw.value]: o,
                [Cw.setAttribute]: e.methodsUsed.setAttribute,
                [Cw.valueProperty]: e.methodsUsed.valueProperty,
                [Cw.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
                [Cw.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
                [Cw.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration,
              };
              a.push(JSON.stringify(t));
            }
            (n.delete(r), (t.name = e.originalName));
          }
        }),
          n.append(`${Rt}_${ww.fieldData}`, `[${a.join(`,`)}]`),
          n.append(`${Rt}_${ww.fieldCount}`, r.toString()),
          n.append(`${Rt}_${ww.fieldFilledCount}`, i.toString()),
          n.append(`${Rt}_${ww.hpVersion}`, bw),
          n.append(`${Rt}_${ww.siteId}`, e || ``),
          n.append(`${Rt}_${ww.timeToSubmissionSinceModuleLoad}`, Tw()));
      },
      [t, e]
    ),
  };
}
function ff({ states: e }) {
  return /* @__PURE__ */ E(v, {
    children: e.map((e) => /* @__PURE__ */ E(Ew, { inputStateRef: e }, `hp_${e.originalName}`)),
  });
}
function pf({ router: e, nodeId: t, submitTrackingId: n }) {
  e?.pageviewEventData?.current &&
    (e.pageviewEventData.current instanceof Promise
      ? e.pageviewEventData.current.then((e) => {
          mf(e, t, n);
        })
      : mf(e.pageviewEventData.current, t, n));
}
function mf(e, t, n) {
  return Rn(
    `published_site_form_submit`,
    { ...e, nodeId: t ?? null, trackingId: n || null },
    `eager`
  );
}
function hf({ state: e }, { type: t }) {
  switch (t) {
    case `complete`:
      return e === `error` ? jw : Aw;
    case `incomplete`:
      return e === `error` ? jw : kw;
    case `submit`:
      return Dw;
    case `success`:
      return Ow;
    case `error`:
      return jw;
    default:
      U(t);
  }
}
function gf({ state: e }) {
  return e === `incomplete` || e === `complete`;
}
function _f(e) {
  e.preventDefault();
}
function vf(e, t) {
  let n = rd(e, !1) ? e : `https://${e}`,
    r = document.createElement(`a`);
  ((r.href = n),
    (r.target = `_self`),
    (r.style.display = `none`),
    t.current && (t.current.appendChild(r), r.click(), r.remove()));
}
function yf(e) {
  if (e.children.length === 0) return !1;
  for (let t of e.children)
    if (
      t instanceof HTMLInputElement ||
      t instanceof HTMLTextAreaElement ||
      t instanceof HTMLSelectElement
    ) {
      if ((t.required && t.value === ``) || vt(t)) return !0;
    } else if (yf(t)) return !0;
  return !1;
}
async function bf(e, t, n, r) {
  let i = await uf();
  if (!i) throw Error(`Failed to calculate proof of work`);
  let a = { "Framer-Site-Id": r, "Framer-POW": i.secret, "Framer-Form-Fields": pt(n, t) },
    o = await fetch(e, { body: t, method: `POST`, headers: a });
  if (o.ok) return o;
  {
    let e = await o.json(),
      t = `Failed to submit form`;
    throw xf(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function xf(e) {
  return (
    typeof e == `object` &&
    !!e &&
    `error` in e &&
    V(e.error) &&
    `message` in e.error &&
    typeof e.error.message == `string`
  );
}
function Sf({ EditorBar: e, fast: n = !1 }) {
  let i = t(Mw),
    a = r(jt, n ? Iw : Lw, Nt),
    o = _C(),
    s = C(() => {
      let e = {},
        t;
      for (t in o)
        o.hasOwnProperty(t) &&
          (t.startsWith(`editorBar`) || t.startsWith(`onPage`)) &&
          (e[t] = o[t]);
      return e;
    }, [o]);
  return !e || !i || !a
    ? null
    : /* @__PURE__ */ E(Fw, {
        children: /* @__PURE__ */ E(x, {
          children: /* @__PURE__ */ E(e, { framerSiteId: i, features: s }),
        }),
      });
}
function Cf(e, t) {
  return e.replace(cy, (e, n) => {
    let r = t[n];
    return typeof r != `string` || r.length === 0 ? e : encodeURIComponent(r);
  });
}
function wf({ currentRoutePath: e, routerAPI: t, children: n }) {
  let r = _(),
    i = _(),
    a = _(t),
    o = _(null);
  ((a.current = t),
    N(() => {
      e && ((r.current ??= /* @__PURE__ */ new Set()), r.current.add(e), i.current?.(e));
    }, [e]));
  let [s] = h(() => ({
    getInitialState: () => ({
      visitedPages: r.current ?? /* @__PURE__ */ new Set(),
      getCurrentRoutePath: () =>
        a.current ? Ef(a.current, a.current.currentRouteId, a.current.currentPathVariables) : ``,
      resolveRoute: (e) => (a.current ? Ef(a.current, e.webPageId, e.pathVariables) : ``),
      setRouteChangeHandler: (e) => {
        i.current = e;
      },
      sendTrackingEvent: async (e) => {
        a.current && Tf(a.current.pageviewEventData.current, e);
      },
    }),
    triggerStateRef: o,
  }));
  return /* @__PURE__ */ E(Rw.Provider, { value: s, children: n });
}
async function Tf(e, t) {
  if (!Vn(t.trackingId)) return;
  let n = e instanceof Promise ? await e : e;
  n &&
    Rn(`published_site_trigger_invoke`, { ...n, ...t, trackingId: t.trackingId || null }, `lazy`);
}
function Ef(e, t, n) {
  let r = e.getRoute(t);
  return r?.path ? (n ? Cf(r.path, n) : r.path) : ``;
}
function Df(e, t) {
  if (e.routeId !== t.routeId) return !1;
  if (e.pathVariables === t.pathVariables) return !0;
  let n = e.pathVariables || {},
    r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every((e) => n[e] === r[e]);
}
function Of() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  ((zw = e.timeZone), (Bw = e.locale));
}
function kf({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r,
  contentLocaleId: i,
  canonicalPathVariables: a,
}) {
  bi(
    {
      routeId: e,
      pathVariables: n,
      localeId: r,
      paginationInfo: di()?.paginationInfo,
      contentLocaleId: i,
      canonicalPathVariables: a,
    },
    t
  );
}
function Af(e, t, n) {
  let { path: r } = t;
  if (!r) return;
  let {
      historyPath: i,
      hash: a,
      pathVariables: o,
      localeId: s,
      currentRoutePath: c,
      contentLocaleId: l,
      canonicalPathVariables: u,
    } = n,
    d = c !== void 0 && c === r,
    f = di();
  bi(
    {
      routeId: e,
      hash: a,
      pathVariables: o,
      contentLocaleId: l,
      canonicalPathVariables: u,
      localeId: s,
      queryParamBackAnchorSearch: d ? f?.queryParamBackAnchorSearch : void 0,
    },
    i
  );
}
function jf(e, t, n, r) {
  let i = di();
  t.path &&
    i?.hash !== n.hash &&
    (r?.(),
    bi(
      {
        routeId: e,
        hash: n.hash,
        pathVariables: n.pathVariables,
        localeId: n.localeId,
        queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
        paginationInfo: i?.paginationInfo,
        contentLocaleId: i?.contentLocaleId,
        canonicalPathVariables: i?.canonicalPathVariables,
      },
      Xi(t, n)
    ));
}
function Mf() {
  return cr() >= 17 ? Ww : Uw;
}
function Nf(e = zf) {
  let t = (e) => {
    e.persisted && Hf();
  };
  ar() && (f.addEventListener(`pageshow`, t), (Hw = Date.now() - Mf()));
  let n = Pf(),
    r = Bf(e);
  return function () {
    (f.removeEventListener(`pageshow`, t), n(), r());
  };
}
function Pf() {
  let e = f.history.scrollRestoration;
  return (
    (f.history.scrollRestoration = `manual`),
    function () {
      f.history.scrollRestoration = e;
    }
  );
}
function Ff(e) {
  return V(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function If() {
  return { x: f.scrollX, y: f.scrollY };
}
function Lf() {
  let e = di();
  if (!e) return;
  let { scrollPosition: t } = e;
  if (Ff(t)) return t;
}
function Rf(e) {
  let t = di();
  t && (vi({ ...t, scrollPosition: e }), ar() && (Hw = Date.now()));
}
function zf(e, t = !1) {
  let n = Lf();
  if (!(n && n.x === e.x && n.y === e.y)) {
    if (ar() && !t) {
      let e = Mf();
      if (Date.now() - Hw < e) return;
    }
    Rf(e);
  }
}
function Bf(e) {
  let t = () => {
      e(If());
    },
    n = () => {
      e(If(), !0);
    },
    r = () => {
      document.visibilityState === `hidden` && n();
    };
  (document.addEventListener(`visibilitychange`, r), f.addEventListener(`pagehide`, n));
  let i = () => {
    (document.removeEventListener(`visibilitychange`, r), f.removeEventListener(`pagehide`, n));
  };
  if (!(`onscrollend` in f)) {
    let e = Vf(t);
    return function () {
      (i(), e());
    };
  }
  return (
    f.addEventListener(`scrollend`, t),
    function () {
      (i(), f.removeEventListener(`scrollend`, t));
    }
  );
}
function Vf(e) {
  let t, n;
  function r() {
    (clearTimeout(t), (t = void 0), (n = void 0));
  }
  let i = () => {
      let t = n;
      (r(), t !== void 0 && fi(di()) === t && e());
    },
    a = () => {
      let e = fi(di());
      if (e === void 0) {
        r();
        return;
      }
      (clearTimeout(t), (n = e));
      let a = ar() ? Mf() : 100;
      t = f.setTimeout(i, a);
    };
  return (
    f.addEventListener(`scroll`, a),
    function () {
      (f.removeEventListener(`scroll`, a), r());
    }
  );
}
function Hf() {
  let e = Lf();
  return e ? (f.scrollTo(e.x, e.y), !0) : !1;
}
function Uf(e, t) {
  let n = t ? { behavior: `smooth`, block: `start`, inline: `nearest` } : void 0;
  e.scrollIntoView(n);
}
function Wf(e, t) {
  let n = e && document.getElementById(e);
  if (n) return (Uf(n, t), !0);
}
function Gf(e, t, n) {
  n !== `preserve-scroll-position` &&
    He.render(
      () => {
        (n === `restore-scroll-position` && Hf()) || Wf(e, t) || f.scrollTo(0, 0);
      },
      !1,
      !0
    );
}
function Kf(e, t) {
  He.read(() => {
    f.scrollY === 0 &&
      f.scrollX === 0 &&
      He.render(
        () => {
          Hf() || Wf(e, t);
        },
        !1,
        !0
      );
  });
}
function qf(e) {
  let t = _C().scrollRestoration,
    n = _(void 0),
    r = _(!1),
    a = !(!t || e),
    o = u(
      (e) => {
        ((n.current = e), a && (r.current = !0));
      },
      [a]
    ),
    s = u((e, t = !1) => {
      r.current || zf(e, t);
    }, []),
    c = u(() => {
      a && (r.current = !0);
    }, [a]),
    l = u(() => n.current !== void 0 || r.current, []),
    d = u((e, t) => {
      let i = n.current;
      i &&
        i.routeId === e &&
        i.remountKey === t &&
        ((n.current = void 0), (r.current = !1), Gf(i.hash, i.shouldSmoothScroll, i.behavior));
    }, []);
  return (
    i(() => {
      if (a) return Nf(s);
    }, [a, s]),
    {
      usesCustomScrollRestoration: a,
      isNavigationCommitPending: l,
      onHistoryTraversal: c,
      scheduleScroll: o,
      commitNavigationScroll: d,
    }
  );
}
function Jf({ currentRouteId: e, remountKey: t, scrollRestoration: n }) {
  let { commitNavigationScroll: r, usesCustomScrollRestoration: a } = n;
  return (
    i(() => {
      r(e, t);
    }),
    N(() => {
      a && Kf(f.location.hash.slice(1) || void 0, !1);
    }, []),
    null
  );
}
function Yf() {
  let [e, t] = M.useState(0);
  return [e, M.useCallback(() => t((e) => e + 1), [])];
}
function Xf({ children: e, loadSnippetsModule: t }) {
  return /* @__PURE__ */ E(tT.Provider, { value: t, children: e });
}
function Zf() {
  return M.useContext(tT);
}
function Qf(e) {
  return { start: `<!-- Snippet: ${e} -->`, end: `<!-- SnippetEnd: ${e} -->` };
}
async function $f(e, t, n = `beforeend`) {
  let r, i;
  switch (n) {
    case `beforebegin`:
      (H(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t));
      break;
    case `afterend`:
      (H(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`),
        (r = t.parentNode),
        (i = t.nextSibling));
      break;
    case `afterbegin`:
      ((r = t), (i = t.firstChild));
      break;
    case `beforeend`:
      ((r = t), (i = null));
      break;
    default:
      U(n);
  }
  let a = document.createRange();
  (a.selectNodeContents(r), await ep(a.createContextualFragment(e), r, i));
}
async function ep(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = tp(r, t, n);
      e !== void 0 && (await e);
      continue;
    }
    let e = r.cloneNode(!1);
    (t.insertBefore(e, n), r.firstChild && (await ep(r, e, null)));
  }
}
function tp(e, t, n) {
  let r = e.cloneNode(!0);
  if (
    !e.hasAttribute(`src`) ||
    e.hasAttribute(`async`) ||
    e.hasAttribute(`defer`) ||
    e.getAttribute(`type`)?.toLowerCase() === `module`
  )
    t.insertBefore(r, n);
  else return np(r, t, n);
}
function np(e, t, n) {
  return new Promise((r) => {
    ((e.onload = e.onerror = r), t.insertBefore(e, n));
  });
}
function rp(e) {
  let t, n;
  switch (e) {
    case `bodyStart`:
      ((t = Zw), (n = Qw));
      break;
    case `bodyEnd`:
      ((t = $w), (n = eT));
      break;
    case `headStart`:
      ((t = qw), (n = Jw));
      break;
    case `headEnd`:
      ((t = Yw), (n = Xw));
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head,
    i = null,
    a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) continue;
    let r = `<!--${e.nodeValue}-->`;
    r === t ? (i = e) : r === n && (a = e);
  }
  return { start: i, end: a };
}
function ip(e, t, n) {
  if (!t || !n) return { start: null, end: null };
  let r = null,
    i = null,
    { start: a, end: o } = Qf(e),
    s = t.nextSibling;
  for (; s && s !== n;) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) r = s;
    else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return { start: r, end: i };
}
async function ap(e, t, n) {
  if (t.length === 0) return;
  let { start: r, end: i } = rp(e),
    a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let { start: t, end: o } = ip(e.id, r, i),
      s = t && o;
    if (s && e.loadMode === `once`) continue;
    if ((op(t, o), s)) {
      await $f(e.code, o, `beforebegin`);
      continue;
    }
    let { start: c, end: l } = Qf(e.id),
      u = `${c}\n${e.code}\n${l}`,
      d = cp(e.id, n, r, i);
    d ? await $f(u, d, `afterend`) : await $f(u, r ?? a, r ? `afterend` : `beforeend`);
  }
}
function op(e, t) {
  if (!e || !t) return;
  let n = e.nextSibling;
  for (; n && n !== t;) {
    let e = n.nextSibling;
    (sp(n) && n.remove(), (n = e));
  }
}
function sp(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) return !0;
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) return !1;
  }
  return !0;
}
function cp(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) return null;
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) continue;
    let a = ip(i, n, r).end;
    if (a) return a;
  }
  return null;
}
function lp() {
  let e = Zf();
  return u(
    async (t, n, r, i) => {
      if (!e) return;
      let a = document.getElementById(Gw)?.dataset[Kw] !== void 0;
      if (i && a) return;
      let { getSnippets: o, snippetsSorting: s } = await e.readMaybeAsync(),
        c = await o(t, n, r);
      for (let e in c) {
        let t = e,
          n = c[t],
          r = s[t];
        await ap(t, n, r);
      }
    },
    [e]
  );
}
function up(e, t) {
  e.startsWith(`/`) && (e = `.` + e);
  let n = new URL(t);
  return (n.pathname.endsWith(`/`) || (n.pathname += `/`), new URL(e, n).href);
}
async function dp({
  siteCanonicalURL: e,
  activeLocale: t,
  contentLocale: n,
  currentRoute: r,
  currentRouteId: i,
  currentPathVariables: a,
  locales: o,
  collectionUtils: s,
}) {
  if (!e || !t || !n || !r) return;
  let c,
    l = [],
    u = o.find((e) => e.id === bv),
    { path: d } = await Tr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
  d && (c = up(d, e));
  let p;
  for (let n of o) {
    if (r.includedLocales && !r.includedLocales.includes(n.id)) continue;
    let { path: o, isMissingInLocale: c } = await Tr({
      currentLocale: t,
      nextLocale: n,
      defaultLocale: u,
      route: r,
      routeId: i,
      pathVariables: a,
      collectionUtils: s,
      preserveQueryParams: !1,
    });
    if (!o || c) continue;
    let d = up(o, e);
    (l.push({ href: d, hrefLang: n.code }), n.id === "default" && (p = d));
  }
  return (
    p && l.push({ href: p, hrefLang: `x-default` }),
    () => {
      (oi(c, f.location.href), si(l));
    }
  );
}
function fp({
  activeLocale: e,
  contentLocale: t,
  currentPathVariables: n,
  currentRoute: r,
  currentRouteId: i,
  isInitialNavigation: a,
  locales: o,
  siteCanonicalURL: s,
}) {
  let c = Zn(),
    l = lp();
  N(() => {
    let u = !0,
      d = () => void (u = !1);
    return !e || !t
      ? (l(i, n ?? {}, e, a).catch((e) => {
          u && wu(e);
        }),
        d)
      : ((e.id === t.id
          ? /* @__PURE__ */ hr()
          : Tr({
              currentLocale: e,
              nextLocale: t,
              defaultLocale: o.find(({ id: e }) => e === bv),
              route: r,
              routeId: i,
              pathVariables: n,
              collectionUtils: c,
              preserveQueryParams: !1,
            })
        )
          .then(async (d) => {
            if (!u) return;
            let f = d ? d.pathVariables : n;
            if ((await l(i, f ?? {}, t, a), !u)) return;
            let p = await dp({
              siteCanonicalURL: s,
              activeLocale: e,
              contentLocale: t,
              currentRoute: r,
              currentRouteId: i,
              currentPathVariables: n,
              locales: o,
              collectionUtils: c,
            });
            u && p?.();
          })
          .catch((e) => {
            u && wu(e);
          }),
        d);
  }, [e, c, t, n, r, i, a, l, o, s]);
}
function pp(e) {
  if (!e) return Et;
  let t = !1;
  return () => {
    t || ((t = !0), e?.());
  };
}
function mp(e) {
  let t = Ei(e),
    n = _(void 0),
    r = u(() => {
      (n.current?.abort(), (n.current = void 0));
    }, []);
  return {
    startNavigation: u(
      async (e, i, a, o = !0) => {
        r();
        let s = o ? new AbortController() : void 0;
        n.current = s;
        let c = s?.signal,
          l = kn(c);
        if ((i.promise.finally(l), a === void 0)) return (e(c), i.promise);
        let u,
          d = new Promise((e, t) => {
            ((u = e), c?.addEventListener(`abort`, t));
          }).catch(Et);
        if ((t(d, s, a), e(c), await i.promise, c?.aborted)) return;
        let p = f.navigation?.transition;
        u();
        try {
          await p?.finished;
        } catch (e) {
          console.error(`Navigation transition failed`, e);
        }
        c?.aborted || Ey();
      },
      [r, t]
    ),
    cancelPendingNavigation: r,
  };
}
function hp({
  defaultPageStyle: e,
  disableHistory: t,
  initialPathVariables: n,
  initialRoute: r,
  notFoundPage: a,
  collectionUtils: o,
  routes: s,
  initialLocaleId: c,
  initialCollectionItemId: p,
  initialContentLocaleIdOverride: m,
  locales: h = yv,
  initialCanonicalPathVariables: g,
  preserveQueryParams: v = !1,
  LayoutTemplate: y,
  EditorBar: b,
  siteCanonicalURL: x,
  adaptLayoutToTextDirection: S,
}) {
  da();
  let T = C(() => Na(s), [s]),
    D = u((e) => s[T(e)], [s, T]);
  xi({
    disabled: t,
    routeId: r,
    initialPathVariables: n,
    initialLocaleId: c,
    initialContentLocaleId: m,
    initialCanonicalPathVariables: g,
  });
  let O = ii(),
    [k, A] = Yf(),
    j = li(`framer-route-change`),
    M = C(() => (!_C().synchronousNavigationOnDesktop || !fr() ? l : (e) => e()), []),
    ee = _(!0),
    P = _(),
    te = _(0),
    ne = _(r),
    re = _(n),
    F = _(),
    ie = _(c),
    ae = qf(t),
    { isNavigationCommitPending: oe, usesCustomScrollRestoration: se } = ae,
    { startNavigation: ce, cancelPendingNavigation: le } = mp(se),
    ue = Zn(),
    de = ae.scheduleScroll,
    fe = ie.current,
    pe = ne.current,
    me = re.current,
    I = s[pe],
    L = I?.path;
  if (!I) throw Error(`Router cannot find route for ${pe}`);
  let he = C(() => h.find(({ id: e }) => e === bv), [h]),
    R = C(() => h.find(({ id: e }) => (fe ? e === fe : e === "default")) ?? null, [fe, h]),
    {
      contentLocale: ge,
      currentCanonicalPathVariables: _e,
      pageExistsInCurrentLocale: ve,
      setRouteContentState: z,
    } = _p({
      activeLocale: R,
      currentRoute: I,
      initialCanonicalPathVariables: g,
      initialContentLocaleIdOverride: m,
      locales: h,
      routes: s,
    }),
    ye = R?.textDirection ?? `ltr`,
    be = S ? ye : `ltr`;
  i(() => {
    S && document.documentElement.setAttribute(`dir`, ye);
  }, [ye, S]);
  let xe = R?.code;
  i(() => {
    xe && document.documentElement.setAttribute(`lang`, xe);
  }, [xe]);
  let Se = wi(),
    Ce = C(
      () => ({
        activeLocale: R,
        contentLocale: ge,
        locales: h,
        setLocale: async (e) => {
          let n = ++te.current,
            r = j({ localized: !0 });
          if ((await oy({ priority: `user-blocking`, continueAfter: `paint` }), n !== te.current)) {
            r.ignore?.();
            return;
          }
          let i;
          B(e) ? (i = e) : V(e) && (i = e.id);
          let a = h.find(({ id: e }) => e === i);
          if (!a) {
            r.ignore?.();
            return;
          }
          let o = ne.current,
            c = s[o];
          if (!c) {
            r.ignore?.();
            return;
          }
          let l = qi(x);
          try {
            let e = await Se({
              currentLocale: R,
              nextLocale: a,
              route: c,
              routeId: o,
              defaultLocale: he,
              pathVariables: re.current,
              preserveQueryParams: v,
              sitePrefix: l,
            });
            if (!e || n !== te.current) {
              r.ignore?.();
              return;
            }
            let i = e.path && l + e.path,
              { contentLocaleId: s, canonicalPathVariables: u } = await Or({
                activeLocale: a,
                defaultLocale: he,
                collectionUtilsCache: ue,
                locales: h,
                pathVariables: e.pathVariables,
                route: c,
                routeId: o,
              });
            if (n !== te.current) {
              r.ignore?.();
              return;
            }
            ((ee.current = !1),
              (ie.current = a.id),
              (P.current = i),
              (re.current = e.pathVariables),
              z(s, u));
            let d = c.path && e.pathVariables ? Cf(c.path, e.pathVariables) : c.path;
            (de({
              routeId: o,
              remountKey: `${a.id}${d}`,
              hash: void 0,
              shouldSmoothScroll: !1,
              behavior: `preserve-scroll-position`,
            }),
              ce(
                () => {
                  O(o, o, () => M(A));
                },
                r,
                t
                  ? void 0
                  : i
                    ? () => {
                        kf({
                          routeId: o,
                          url: i,
                          pathVariables: e.pathVariables,
                          localeId: a.id,
                          contentLocaleId: s,
                          canonicalPathVariables: u,
                        });
                      }
                    : void 0,
                !1
              ));
          } catch {
            r.ignore?.();
          }
        },
      }),
      [R, he, ge, t, A, h, v, z, s, de, ce, O, j, M, Se, ue, x]
    ),
    we = u(
      (e, t, n, r, i, a, o, c, l, u, d) => {
        ee.current = !1;
        let f = ne.current,
          p = s[e],
          m = On(p, n),
          h = p?.path && i ? Cf(p.path, i) : p?.path;
        ((ne.current = e),
          (ie.current = t),
          (re.current = i),
          (F.current = void 0),
          z(a, o),
          (P.current = r),
          de({
            routeId: e,
            remountKey: `${t}${h}`,
            hash: m,
            shouldSmoothScroll: u ?? !1,
            behavior: c
              ? se
                ? `restore-scroll-position`
                : `preserve-scroll-position`
              : `scroll-to-hash-or-top`,
          }),
          c
            ? (le(), M(A))
            : ce(
                (t) => {
                  O(f, e, () => M(A), t);
                },
                l,
                d,
                !0
              ));
      },
      [A, z, s, se, de, ce, O, M, le]
    );
  (Si(ae, ne, we),
    N(() => {
      if (t) return;
      let e = () => {
        let e = di(),
          t = f.location.hash === `` ? void 0 : f.location.hash.slice(1);
        (e && On(s[e.routeId], e.hash) === t) ||
          yi({
            ...(e ||
              (mi() ?? { routeId: ne.current, pathVariables: re.current, localeId: ie.current })),
            hash: t,
            scrollPosition: void 0,
          });
      };
      return (f.addEventListener(`hashchange`, e), () => f.removeEventListener(`hashchange`, e));
    }, [t, s]));
  let Te = u(
      async (e, n, r, i, a) => {
        let o = T(e),
          c = s[o],
          l = on(c?.page) ? c.page.getStatus() : void 0,
          u = l?.hasRendered,
          d = j({ cached: u, preloaded: u ? void 0 : l?.hasLoaded }),
          f = pp(a);
        if (
          (oy({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }).then(f),
          await oy({ priority: `user-blocking`, continueAfter: `paint` }),
          r)
        ) {
          let e = /* @__PURE__ */ new Set(),
            t = c?.path ?? `/`;
          for (let n of t.matchAll(cy)) {
            let t = n[1];
            if (t === void 0) throw Error(`A matching path variable should not be undefined`);
            e.add(t);
          }
          r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
        }
        let p = On(c, n),
          m = re.current,
          g = ie.current;
        if (
          F.current === void 0 &&
          Df({ routeId: ne.current, pathVariables: m }, { routeId: o, pathVariables: r })
        ) {
          let e = oe();
          if (e) {
            let e = c?.path && r ? Cf(c.path, r) : c?.path;
            de({
              routeId: o,
              remountKey: `${g}${e}`,
              hash: p,
              shouldSmoothScroll: i ?? !1,
              behavior: `scroll-to-hash-or-top`,
            });
          } else le();
          (d.ignore?.(), !e && se && Gf(p, i, `scroll-to-hash-or-top`));
          let a = s[o];
          (!t &&
            a &&
            jf(
              o,
              a,
              {
                currentRoutePath: a.path,
                currentRoutePathLocalized: a.pathLocalized,
                currentPathVariables: m,
                pathVariables: r,
                hash: n,
                localeId: g,
                preserveQueryParams: v,
                siteCanonicalURL: x,
              },
              f
            ),
            !e && !se && Gf(p, i, `scroll-to-hash-or-top`));
          return;
        }
        if (!c) return;
        let _ = s[ne.current],
          y =
            qi(x) +
            Xi(c, {
              currentRoutePath: _?.path,
              currentRoutePathLocalized: _?.pathLocalized,
              currentPathVariables: m,
              hash: n,
              pathVariables: r,
              localeId: g,
              localeSlug: h.find(({ id: e }) => e === g)?.slug,
              preserveQueryParams: v,
              relative: !1,
              siteCanonicalURL: x,
            }),
          b = {};
        F.current = b;
        let { contentLocaleId: S, canonicalPathVariables: C } = await Or({
          activeLocale: R,
          defaultLocale: he,
          collectionUtilsCache: ue,
          locales: h,
          pathVariables: r,
          route: c,
          routeId: o,
        });
        F.current === b &&
          we(
            o,
            g,
            n,
            y,
            r,
            S,
            C,
            !1,
            d,
            i,
            t
              ? void 0
              : () => {
                  (f(),
                    Af(o, c, {
                      historyPath: y,
                      currentRoutePath: _?.path,
                      hash: n,
                      pathVariables: r,
                      contentLocaleId: S,
                      canonicalPathVariables: C,
                      localeId: g,
                    }));
                }
          );
      },
      [le, T, s, h, we, t, v, x, j, se, oe, de, ue, he, R]
    ),
    Ee = P.current,
    De = Vw(I, pe, Ee, me, R, p),
    Oe = ee.current;
  fp({
    activeLocale: R,
    contentLocale: ge,
    currentPathVariables: me,
    currentRoute: I,
    currentRouteId: pe,
    isInitialNavigation: Oe,
    locales: h,
    siteCanonicalURL: x,
  });
  let ke = C(
      () => ({
        navigate: Te,
        getRoute: D,
        currentRouteId: pe,
        currentPathVariables: me,
        currentCanonicalPathVariables: _e,
        routes: s,
        collectionUtils: o,
        preserveQueryParams: v,
        pageviewEventData: De,
        siteCanonicalURL: x,
        isInitialNavigation: Oe,
      }),
      [Te, D, pe, me, _e, s, o, v, x, De, Oe]
    ),
    Ae = L && me ? Cf(L, me) : L,
    je = `${fe}${Ae}`,
    Me = Mo(() => ({ ...e, display: `contents` }));
  return /* @__PURE__ */ E(Sn, {
    api: ke,
    children: /* @__PURE__ */ E(dy.Provider, {
      value: Ce,
      children: /* @__PURE__ */ E(fy.Provider, {
        value: be,
        children: /* @__PURE__ */ E(LC, {
          children: /* @__PURE__ */ E(Li, {
            routerRenderKey: k,
            currentRouteId: pe,
            isNavigationCommitPending: ae.isNavigationCommitPending,
            children: /* @__PURE__ */ w(wf, {
              currentRoutePath: Ae,
              routerAPI: ke,
              children: [
                b && /* @__PURE__ */ E(Sf, { EditorBar: b, fast: !0 }),
                /* @__PURE__ */ E(bC, {
                  children: /* @__PURE__ */ w(Su, {
                    children: [
                      /* @__PURE__ */ E(eb.Start, {}),
                      /* @__PURE__ */ E(Jf, {
                        currentRouteId: pe,
                        remountKey: je,
                        scrollRestoration: ae,
                      }),
                      /* @__PURE__ */ E(nb, {
                        notFoundPage: a,
                        defaultPageStyle: e,
                        routerRenderKey: k,
                        children: /* @__PURE__ */ E(gp, {
                          LayoutTemplate: y,
                          webPageId: I?.abTestingVariantId ?? pe,
                          style: e,
                          children: (t) =>
                            /* @__PURE__ */ E(
                              d,
                              { children: ve ? ga(I.page, t ? Me : e) : a && ga(a, e) },
                              je
                            ),
                        }),
                      }),
                      b && /* @__PURE__ */ E(Sf, { EditorBar: b }),
                      /* @__PURE__ */ E(sa, {}),
                      /* @__PURE__ */ E(eb.End, {}),
                    ],
                  }),
                }),
              ],
            }),
          }),
        }),
      }),
    }),
  });
}
function gp({ LayoutTemplate: e, webPageId: t, style: n, children: r }) {
  return e ? /* @__PURE__ */ E(e, { webPageId: t, style: n, children: r }) : r(!1);
}
function _p({
  activeLocale: e,
  currentRoute: t,
  initialCanonicalPathVariables: n,
  initialContentLocaleIdOverride: r,
  locales: i,
  routes: a,
}) {
  let o = _(n),
    s = _(r),
    c = s.current,
    l = !e || !t.includedLocales || t.includedLocales.includes(e.id),
    d = C(() => {
      if (!e) return null;
      let n;
      return (
        (n = l
          ? (c ?? t?.canonicalLocaleIdByLocaleId?.[e.id])
          : Object.values(a).find((e) => e.path && Hy.has(e.path))?.canonicalLocaleIdByLocaleId?.[
              e.id
            ]),
        n ? (i.find(({ id: e }) => e === n) ?? e) : e
      );
    }, [e, t, i, c, l, a]),
    f = u((e, t) => {
      ((s.current = e), (o.current = t));
    }, []);
  return {
    contentLocale: d,
    currentCanonicalPathVariables: o.current,
    pageExistsInCurrentLocale: l,
    setRouteContentState: f,
  };
}
function vp(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      ((r.onload = () => t()), (r.onerror = n), (r.src = e));
    } catch (e) {
      n(e);
    }
  });
}
function yp(e) {
  return typeof e == `object` && !!e;
}
function bp(e, t) {
  if (t === ``) return e;
  let n = t.split(/[.[\]]+/u).filter((e) => e.length > 0),
    r = e;
  for (let e of n) {
    if (!yp(r)) return;
    r = r[e];
  }
  return r;
}
function xp(e) {
  return `${e.credentials}:${e.url}`;
}
function Sp(e) {
  return B(e) && !Number.isNaN(Number(e));
}
function Cp(e, t) {
  switch (e) {
    case `string`:
      return B(t) || Xe(t);
    case `color`:
      return B(t);
    case `boolean`:
      return Ye(t);
    case `number`:
      return Xe(t) || Sp(t);
    case `link`:
    case `image`:
      return B(t) && rd(t, !1);
    default:
      return !1;
  }
}
function wp(e, t) {
  if (e.status === `loading`) return t.fallbackValue;
  if (e.status === `error`) throw e.error;
  let n = bp(e.data, t.resultKeyPath);
  if ($e(n)) throw Error(`Key '${t.resultKeyPath}' not found in response`);
  if (!Cp(t.resultOutputType, n))
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  return n;
}
function Tp(e) {
  return Math.max(e * 1e3, rT);
}
function Ep(e, t) {
  if (W.current() === W.canvas) return !1;
  let n = Tp(t);
  return Date.now() >= e + n;
}
function Dp({ client: e, children: t }) {
  return /* @__PURE__ */ E(lT.Provider, { value: e, children: t });
}
function Op(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    canonicalPathVariables: s,
    routes: c,
    collectionUtils: l,
    serverDatabaseClient: u,
    notFoundPage: d,
    isReducedMotion: f = !1,
    skipAnimations: p = !1,
    includeDataObserver: m = !1,
    localeId: h,
    locales: g,
    preserveQueryParams: _,
    EditorBar: v,
    defaultPageStyle: y,
    disableHistory: b,
    LayoutTemplate: x,
    siteCanonicalURL: S,
    adaptLayoutToTextDirection: C,
    loadSnippetsModule: w,
    initialCollectionItemId: T,
    initialContentLocaleIdOverride: D,
  } = e;
  if (
    (M.useEffect(() => {
      n || jb.start();
    }, []),
    n)
  )
    return /* @__PURE__ */ E(ki, {
      value: r ?? `preview`,
      children: /* @__PURE__ */ E(Se, {
        reducedMotion: p ? `always` : f ? `user` : `never`,
        skipAnimations: p,
        children: /* @__PURE__ */ E(Xn, {
          collectionUtils: l,
          children: /* @__PURE__ */ E(Dp, {
            client: u,
            children: /* @__PURE__ */ E(cT, {
              children: /* @__PURE__ */ E(Mw.Provider, {
                value: a,
                children: /* @__PURE__ */ E(Xf, {
                  loadSnippetsModule: w,
                  children: /* @__PURE__ */ E(hp, {
                    initialRoute: i,
                    initialPathVariables: o,
                    initialCanonicalPathVariables: s,
                    initialLocaleId: h,
                    initialCollectionItemId: T,
                    initialContentLocaleIdOverride: D,
                    routes: c,
                    collectionUtils: l,
                    notFoundPage: d,
                    locales: g,
                    defaultPageStyle: y ?? { minHeight: `100vh`, width: `auto` },
                    preserveQueryParams: _,
                    EditorBar: v,
                    disableHistory: b,
                    LayoutTemplate: x,
                    siteCanonicalURL: S,
                    adaptLayoutToTextDirection: C,
                  }),
                }),
              }),
            }),
          }),
        }),
      }),
    });
  {
    let e = m ? TS : M.Fragment;
    return /* @__PURE__ */ E(e, {
      children: /* @__PURE__ */ E(wn, {
        routes: c,
        children: /* @__PURE__ */ E(dS, {
          children: M.isValidElement(t) ? t : M.createElement(t, { key: i }),
        }),
      }),
    });
  }
}
function kp(e, t) {
  let n = Cn(),
    { activeLocale: r } = jr(),
    i = Gd();
  return ji(() => {
    let t = [],
      a = (e) => {
        if (e)
          return B(e) || $u(e)
            ? cf(e, n, void 0, void 0, r, o)
            : cf(e.href, n, e.implicitPathVariables, e.refKey, r, o);
      };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) throw Promise.allSettled(t);
    return s;
  }, [n, r, i, ...t]);
}
function Ap(e) {
  return {
    trace(...t) {
      return Kb.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return Kb.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return Kb.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return Kb.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return Kb.getLogger(e)?.error(...t);
    },
    get enabled() {
      return Kb.getLogger(e) !== void 0;
    },
  };
}
function jp(e) {
  return Pp(e) || Lp(e);
}
function Mp(e) {
  return Ze(e) && e.every(V);
}
function Np(e) {
  return V(e) && Je(e.read) && Je(e.preload);
}
function Pp(e) {
  return Mp(e) || Np(e);
}
function Fp(e) {
  return V(e) && V(e.schema);
}
function Ip(e) {
  return V(e) && V(e.collectionByLocaleId);
}
function Lp(e) {
  return Fp(e) || Ip(e);
}
function Rp(e) {
  return e.includes(pT);
}
function zp(e) {
  if (!Lp(e) || !e.id) return;
  let t = dT.get(e.id);
  if (!t) return (dT.set(e.id, new WeakRef(e)), e.id);
  if (t.deref() === e) return e.id;
}
function Bp(e) {
  let t = zp(e);
  if (t) return t;
  let n = fT.get(e);
  if (n) return n;
  let r = `${pT}${Math.random().toString(16).slice(2)}`;
  return (fT.set(e, r), r);
}
function Vp(e) {
  if (e === void 0) return;
  if (typeof e != `function`) return e;
  let t = e();
  return () => e() ?? t;
}
function Hp(e) {
  if (e !== void 0) return gr(e);
}
function Up(e) {
  return V(e) && e.type === `Collection`;
}
function Wp(e, t) {
  return Up(t) && jp(t.data) ? Bp(t.data) : t;
}
function Gp(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, Wp) + n;
}
function Kp() {
  return (
    Symbol.dispose ||
      Object.defineProperty(Symbol, "dispose", {
        value: Symbol.for(`Symbol.dispose`),
        writable: !1,
        enumerable: !1,
        configurable: !1,
      }),
    Symbol.dispose
  );
}
function qp() {
  var e =
      typeof SuppressedError == `function`
        ? SuppressedError
        : function (e, t) {
            var n = Error();
            return ((n.name = `SuppressedError`), (n.error = e), (n.suppressed = t), n);
          },
    t = {},
    n = [];
  function r(e, t) {
    if (t != null) {
      if (Object(t) !== t)
        throw TypeError(
          `using declarations can only be used with objects, functions, null, or undefined.`
        );
      if (e) var r = t[Symbol.asyncDispose || Symbol.for(`Symbol.asyncDispose`)];
      if (r === void 0 && ((r = t[Symbol.dispose || Symbol.for(`Symbol.dispose`)]), e)) var i = r;
      if (typeof r != `function`) throw TypeError(`Object is not disposable.`);
      (i &&
        (r = function () {
          try {
            i.call(t);
          } catch (e) {
            return Promise.reject(e);
          }
        }),
        n.push({ v: t, d: r, a: e }));
    } else e && n.push({ d: t, a: e });
    return t;
  }
  return {
    e: t,
    u: r.bind(null, !1),
    a: r.bind(null, !0),
    d: function () {
      var r,
        i = this.e,
        a = 0;
      function o() {
        for (; (r = n.pop());)
          try {
            if (!r.a && a === 1) return ((a = 0), n.push(r), Promise.resolve().then(o));
            if (r.d) {
              var e = r.d.call(r.v);
              if (r.a) return ((a |= 2), Promise.resolve(e).then(o, s));
            } else a |= 1;
          } catch (e) {
            return s(e);
          }
        if (a === 1) return i === t ? Promise.resolve() : Promise.reject(i);
        if (i !== t) throw i;
      }
      function s(n) {
        return ((i = i === t ? n : new e(n, i)), o());
      }
      return o();
    },
  };
}
function Jp() {
  return gT.priority;
}
function Yp(e) {
  let t = gT;
  return (
    (gT = e),
    {
      [Kp()]() {
        gT = t;
      },
    }
  );
}
function Xp(e = gT.priority, t = gT.canYield) {
  if (!t || e === void 0) return;
  let n = gr(e);
  return oy({ batch: !0, priority: n });
}
function Zp(e) {
  try {
    var t = qp();
    t.u(Yp({ priority: gT.priority, canYield: !1 }));
    let n = e.next();
    return (H(n.done, `Generator must not yield`), n.value);
  } catch (e) {
    t.e = e;
  } finally {
    t.d();
  }
}
async function Qp(e, t, n = gT.priority, r = gT.canYield) {
  let i = { priority: n, canYield: r },
    a = t;
  if (a === void 0)
    try {
      var o = qp();
      (o.u(Yp(i)), (a = e.next()));
    } catch (e) {
      o.e = e;
    } finally {
      o.d();
    }
  for (; !a.done;)
    try {
      var s = qp();
      let t = await a.value,
        o = Xp(n, r);
      (o && (await o), s.u(Yp(i)), (a = e.next(t)));
    } catch (e) {
      s.e = e;
    } finally {
      s.d();
    }
  return a.value;
}
function $p(e, t = gT.priority, n = gT.canYield) {
  try {
    var r = qp();
    r.u(Yp({ priority: t, canYield: n }));
    let i = e.next();
    return i.done ? i.value : Qp(e, i, t, n);
  } catch (e) {
    r.e = e;
  } finally {
    r.d();
  }
}
function* em(e, t = gT.priority) {
  let n = {},
    r = Object.keys(e),
    i = [];
  for (let a of r) {
    let r = e[a];
    if (rt(r)) {
      let e = r.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Qp(r, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = r;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function* tm(e, t = gT.priority) {
  let n = [],
    r = e.keys(),
    i = [];
  for (let a of r) {
    let r = Xp(t);
    r && (yield r);
    let o = e[a];
    if (rt(o)) {
      let e = o.next();
      e.done
        ? (n[a] = e.value)
        : i.push(
            Qp(o, e, t).then((e) => {
              n[a] = e;
            })
          );
    } else n[a] = o;
  }
  return (i.length > 0 && (yield Promise.all(i)), n);
}
function nm(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = Mm(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function rm(e, t) {
  switch (t.type) {
    case `array`:
      return im(e, t);
    case `boolean`:
      return om(e);
    case `color`:
      return lm(e);
    case `date`:
      return dm(e);
    case `enum`:
      return pm(e);
    case `file`:
      return hm(e);
    case `link`:
      return _m(e);
    case `number`:
      return ym(e);
    case `object`:
      return Sm(e, t);
    case `responsiveimage`:
      return wm(e);
    case `richtext`:
      return Em(e);
    case `string`:
      return Am(e);
    case `vectorsetitem`:
      return Om(e);
    case `unknown`:
      return e;
    default:
      U(t, `Unsupported cast`);
  }
}
function im(e, t) {
  return e?.type === `array`
    ? { type: `array`, value: e.value.map((e) => rm(e, t.definition)) }
    : null;
}
function am(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function om(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return { type: `boolean`, value: !!e.value };
  }
  return null;
}
function sm(e) {
  return om(e)?.value ?? !1;
}
function cm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function lm(e) {
  return e?.type === `color` ? e : null;
}
function um(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function dm(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`: {
      let t = new Date(e.value);
      return nt(t) ? { type: `date`, value: t.toISOString() } : null;
    }
  }
  return null;
}
function fm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function pm(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return { type: `enum`, value: e.value };
  }
  return null;
}
function mm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function hm(e) {
  return e?.type === `file` ? e : null;
}
function gm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function _m(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let { protocol: t } = new URL(e.value);
        return t === `http:` || t === `https:` ? { type: `link`, value: e.value } : null;
      } catch {
        return null;
      }
  }
  return null;
}
function vm(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ym(e) {
  switch (e?.type) {
    case `number`:
    case `string`: {
      let t = Number(e.value);
      return Number.isFinite(t) ? { type: `number`, value: t } : null;
    }
  }
  return null;
}
function bm(e) {
  return ym(e)?.value ?? null;
}
function xm(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = Mm(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) return c;
  }
  return 0;
}
function Sm(e, t) {
  if (e?.type === `object`) {
    let n = {},
      r = Object.entries(t.definitions);
    for (let [t, i] of r) n[t] = rm(e.value[t] ?? null, i);
    return { type: `object`, value: n };
  }
  return null;
}
function Cm(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function wm(e) {
  return e?.type === `responsiveimage` ? e : null;
}
function Tm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function Em(e) {
  return e?.type === `richtext` ? e : null;
}
function Dm(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
function Om(e) {
  return e?.type === `vectorsetitem` ? e : null;
}
function km(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Am(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return { type: `string`, value: String(e.value) };
  }
  return null;
}
function jm(e) {
  return Am(e)?.value ?? null;
}
function Mm(e, t, n) {
  if (et(e) || et(t)) return (H(e === t), 0);
  switch (e.type) {
    case `array`:
      return (H(e.type === t.type), nm(e, t, n));
    case `boolean`:
      return (H(e.type === t.type), am(e, t));
    case `color`:
      return (H(e.type === t.type), cm(e, t));
    case `date`:
      return (H(e.type === t.type), um(e, t));
    case `enum`:
      return (H(e.type === t.type), fm(e, t));
    case `file`:
      return (H(e.type === t.type), mm(e, t));
    case `link`:
      return (H(e.type === t.type), gm(e, t));
    case `number`:
      return (H(e.type === t.type), vm(e, t));
    case `object`:
      return (H(e.type === t.type), xm(e, t, n));
    case `responsiveimage`:
      return (H(e.type === t.type), Cm(e, t));
    case `richtext`:
      return (H(e.type === t.type), Tm(e, t));
    case `vectorsetitem`:
      return (H(e.type === t.type), Dm(e, t));
    case `string`:
      return (H(e.type === t.type), km(e, t, n));
    default:
      U(e);
  }
}
async function Nm(e, t) {
  return Np(e) ? (await e.preload(t), e.read(t)) : e;
}
function Pm(e, t) {
  if (Pp(e)) {
    let n = Bp(e) + (t?.id ?? `default`),
      r = bT.get(n);
    if (r) return r;
    let i = new yT(e, t);
    return (bT.set(n, i), i);
  }
  if (Fp(e)) return e;
  if (Ip(e)) {
    for (; t;) {
      let n = e.collectionByLocaleId[t.id];
      if (n) return n;
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  U(e, `Unsupported collection type`);
}
function Fm(e) {
  return e;
}
function Im(e) {
  return Je(e.getHash);
}
function Y(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    e > 0 && (n += `, `);
    let r = t[e];
    V(r) && Im(r) ? (n += r.getHash()) : (n += JSON.stringify(r) ?? ``);
  }
  return Fm(`${n})`);
}
function Lm(e, t) {
  return { collectionId: Bp(e), pointer: t };
}
function Rm(e) {
  return V(e) && B(e.collectionId);
}
function zm(e, t) {
  return { collectionId: Bp(e), pointer: t };
}
function Bm(e) {
  return V(e) && B(e.collectionId);
}
function Vm(e, t) {
  let n = /* @__PURE__ */ new Map();
  function r(e) {
    if (V(e)) {
      if (e.type === `Collection` && jp(e.data)) {
        let r = Pm(e.data, t),
          i = Bp(r);
        n.set(i, r);
      } else
        for (let t in e) {
          let n = e[t];
          r(n);
        }
    } else if (Ze(e)) for (let t of e) r(t);
  }
  return (r(e), n);
}
function Hm(e) {
  return e;
}
function Um(e) {
  return e;
}
function Wm(e) {
  return e;
}
function Gm() {
  return 25;
}
function Km() {
  return 12500;
}
function qm(e) {
  let t = { type: `All` };
  return Array.from({ length: e }, () => t);
}
function Jm(e) {
  return e;
}
function Ym(e, t) {
  if (e) return;
  if (typeof t == `function`)
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  typeof t == `string` && t.length > 2048 && (t = t.slice(0, 2048) + `…`);
  let n = new OE(t ? `Assertion Error: ` + t : `Assertion Error`);
  if (n.stack)
    try {
      let e = n.stack.split(`
`);
      e[1]?.includes(`assert`)
        ? (e.splice(1, 1),
          (n.stack = e.join(`
`)))
        : e[0]?.includes(`assert`) &&
          (e.splice(0, 1),
          (n.stack = e.join(`
`)));
    } catch {}
  throw n;
}
function Xm(e) {
  let t = /* @__PURE__ */ new Set();
  if (!e) return t;
  Ym(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value)
    n &&
      (Ym(
        n.type === `string`,
        () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`
      ),
      t.add(n.value));
  return t;
}
function Zm(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) Zm(n, t);
      return;
    case `object`:
      for (let n in e.value) Zm(e.value[n], t);
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Qm(e) {
  return e.collection ? `"${e.collection}"."${e.name}"` : `"${e.name}"`;
}
function $m(e) {
  return typeof e.value == `string` ? `'${e.value}'` : e.value;
}
function eh(e) {
  return `${e.functionName}(${e.arguments.map((e) => ah(e)).join(`, `)})`;
}
function th(e) {
  let t = `CASE`;
  e.value && (t += ` ${ah(e.value)}`);
  for (let n of e.conditions) t += ` WHEN ${ah(n.when)} THEN ${ah(n.then)}`;
  return (e.else && (t += ` ELSE ${ah(e.else)}`), (t += ` END`), t);
}
function nh(e) {
  let t = ah(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function rh(e) {
  let t = ah(e.left),
    n = ah(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function ih(e) {
  return `CAST(${ah(e.value)} as ${e.dataType})`;
}
function ah(e) {
  switch (e.type) {
    case `Identifier`:
      return Qm(e);
    case `LiteralValue`:
      return $m(e);
    case `FunctionCall`:
      return eh(e);
    case `Case`:
      return th(e);
    case `UnaryOperation`:
      return nh(e);
    case `BinaryOperation`:
      return rh(e);
    case `TypeCast`:
      return ih(e);
    case `Select`:
      return `${uh(e)}`;
    default:
      U(e);
  }
}
function oh(e) {
  return Fp(e.data)
    ? `Collection`
    : e.alias
      ? `"${e.data.displayName}" AS "${e.alias}"`
      : `"${e.data.displayName}"`;
}
function sh(e) {
  let t = `${ch(e.left)} LEFT JOIN ${ch(e.right)}`;
  return (e.constraint && (t += ` ON ${ah(e.constraint)}`), t);
}
function ch(e) {
  switch (e.type) {
    case `Collection`:
      return oh(e);
    case `LeftJoin`:
      return sh(e);
    default:
      U(e);
  }
}
function lh(e) {
  let t = ``;
  return (
    e.split(/\s+/u).forEach((e) => {
      e !== `` &&
        ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)
          ? (t += `\n${e}`)
          : [`AND`, `OR`].includes(e)
            ? (t += `\n\t${e}`)
            : (t += ` ${e}`));
    }),
    t.trim()
  );
}
function uh(e) {
  let t = ``;
  return (
    (t += `SELECT ${e.select
      .map((e) => {
        let t = ah(e);
        return e.alias ? `${t} AS "${e.alias}"` : t;
      })
      .join(`, `)}`),
    (t += ` FROM ${ch(e.from)}`),
    e.where && (t += ` WHERE ${ah(e.where)}`),
    e.orderBy &&
      (t += ` ORDER BY ${e.orderBy.map((e) => `${ah(e)} ${e.direction ?? `asc`}`).join(`, `)}`),
    e.limit && (t += ` LIMIT ${ah(e.limit)}`),
    e.offset && (t += ` OFFSET ${ah(e.offset)}`),
    lh(t)
  );
}
function dh(e) {
  let { activeLocale: t } = jr();
  return UE.get(e, t).use();
}
function fh(e, t) {
  let n = Object.entries(e ?? {})
    .filter(([, e]) => !($e(e) || V(e)))
    .map(([e, n]) => ({
      type: `BinaryOperation`,
      operator: `==`,
      left: {
        type: `TypeCast`,
        value: { type: `Identifier`, name: e, collection: t },
        dataType: `STRING`,
      },
      right: { type: `LiteralValue`, value: String(n) },
    }));
  return n.length === 0
    ? { type: `LiteralValue`, value: !1 }
    : n.reduce((e, t) => ({ type: `BinaryOperation`, operator: `and`, left: e, right: t }));
}
function ph(e) {
  let t = _(e.variableType);
  return qE[t.current](e);
}
function mh({
  allItemsLabel: e,
  booleanTrueLabel: t,
  booleanFalseLabel: n,
  isOptional: r,
  setValue: i,
  value: a,
}) {
  return [
    C(() => (a === !0 ? GE : a === !1 ? KE : r ? WE : GE), [r, a]),
    C(
      () =>
        yh(
          [
            { disabled: !1, title: t, type: `option`, value: GE },
            { disabled: !1, title: n, type: `option`, value: KE },
          ],
          r,
          e,
          !1
        ),
      [e, t, n, r]
    ),
    u(
      (e) => {
        if (!(e.target instanceof HTMLSelectElement)) return;
        let t = e.target.value;
        l(() => {
          t === WE ? i(void 0) : t === GE ? i(!0) : t === KE && i(!1);
        });
      },
      [i]
    ),
  ];
}
function hh({
  allItemsLabel: e,
  collectionData: t,
  isOptional: n,
  slugId: r,
  titleId: i,
  setValue: a,
  value: o,
}) {
  return vh({
    allItemsLabel: e,
    isOptional: n,
    selectOptions: _h({ collectionData: t, slugId: r, titleId: i }),
    setValue: a,
    value: Ye(o) ? void 0 : o,
  });
}
function gh({
  allItemsLabel: e,
  options: t,
  getOptionTitle: n,
  isOptional: r,
  setValue: i,
  value: a,
}) {
  let { activeLocale: o } = jr();
  return vh({
    allItemsLabel: e,
    isOptional: r,
    selectOptions: C(() => {
      if (t) return t.map((e) => ({ type: `option`, value: e, title: n?.(e, o) ?? `` }));
    }, [o, t, n]),
    setValue: i,
    value: B(a) ? a : void 0,
  });
}
function _h({ collectionData: e, slugId: t, titleId: n }) {
  let r = dh(
    C(
      () => ({
        from: { type: `Collection`, data: e },
        select: [
          { type: `Identifier`, name: `id` },
          { type: `Identifier`, name: t },
          ...(n ? [{ type: `Identifier`, name: n }] : []),
        ],
      }),
      [e, t, n]
    )
  );
  return C(() => {
    if (Array.isArray(r) && r.length !== 0)
      return r
        .filter((e) => typeof e?.id == `string`)
        .flatMap((e) => {
          let r = e.id,
            i = n && B(e[n]) ? e[n] : void 0,
            a = B(e[t]) ? e[t] : void 0,
            o = i || a;
          return o ? [{ type: `option`, value: r, title: o }] : [];
        });
  }, [r, n, t]);
}
function vh({ allItemsLabel: e, isOptional: t, selectOptions: n, setValue: r, value: i }) {
  return [
    i === void 0 ? WE : i,
    C(() => yh(n, t, e), [e, t, n]),
    u(
      (e) => {
        if (!(e.target instanceof HTMLSelectElement)) return;
        let t = e.target.value;
        l(() => {
          r(t === WE ? void 0 : t);
        });
      },
      [r]
    ),
  ];
}
function yh(e, t, n, r = !0) {
  if (t !== !0 || !n) return e;
  let i = { title: n, type: `option`, value: WE };
  return !e || e.length === 0 ? [i] : r ? [i, { type: `divider` }, ...e] : [i, ...e];
}
function bh(e) {
  let t = _(e);
  return (
    c(() => {
      t.current = e;
    }, [e]),
    Mi((...e) => {
      let n = t.current;
      return n(...e);
    }, [])
  );
}
function xh(e, t) {
  (e.forEach((e) => clearTimeout(e)),
    e.clear(),
    t.forEach((e) => e?.(`Callback cancelled by variant change`)),
    t.clear());
}
function Sh() {
  return /* @__PURE__ */ new Set();
}
function Ch(e) {
  let t = Mo(Sh),
    n = Mo(Sh);
  return (
    Oc(() => () => xh(n, t)),
    N(() => () => xh(n, t), [n, t]),
    N(() => {
      xh(n, t);
    }, [e]),
    _({
      activeVariantCallback:
        (e) =>
        async (...n) =>
          new Promise((r, i) => {
            (t.add(i), e(...n).then(r));
          }).catch(() => {}),
      delay: async (e, t) => {
        (await new Promise((e) => {
          n.add(globalThis.setTimeout(() => e(!0), t));
        }),
          e());
      },
    }).current
  );
}
function wh(e, t, n) {
  return M.useCallback(
    (r) => (!n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}),
    [e, t, n]
  );
}
function Th(e) {
  for (let [t, n] of Object.entries(e)) if (Pt.matchMedia(n).matches) return t;
}
function Eh(e) {
  let t = [];
  for (let { hash: n, mediaQuery: r } of e) r && Pt.matchMedia(r).matches && t.push(n);
  if (t.length > 0) return t;
  let n = e[0]?.hash;
  if (n) return [n];
}
function Dh(e, n, r = !0) {
  let i = t(cS),
    a = Io(),
    o = ct(),
    s = sr() && (!a || o),
    c = _(s ? (Th(n) ?? e) : e),
    d = _(r && i ? e : c.current),
    f = Is(),
    p = oe(),
    m = u(
      (e) => {
        if (e !== c.current || e !== d.current) {
          function t() {
            ((c.current = d.current = e),
              l(() => {
                f();
              }));
          }
          a
            ? t()
            : p(() => {
                t();
              });
        }
      },
      [p, f, a]
    );
  return (
    My(() => {
      a && m(o ? (Th(n) ?? e) : e);
    }, [e, o, a, n, m]),
    My(() => {
      r && i === !0 && m(c.current);
    }, []),
    N(() => {
      if (!s || o) return;
      let e = [];
      for (let [t, r] of Object.entries(n)) {
        let n = Pt.matchMedia(r),
          i = (e) => {
            e.matches && m(t);
          };
        (Oh(n, i), e.push([n, i]));
      }
      let t = Th(n);
      return (t && m(t), () => e.forEach(([e, t]) => kh(e, t)));
    }, [o, n, m, s]),
    [c.current, d.current]
  );
}
function Oh(e, t) {
  e.addEventListener ? e.addEventListener(`change`, t) : e.addListener(t);
}
function kh(e, t) {
  e.removeEventListener ? e.removeEventListener(`change`, t) : e.removeListener(t);
}
function Ah(e) {
  setTimeout(e, 1);
}
function jh(e) {
  let t = /* @__PURE__ */ new Set(),
    n = Eh(e);
  if (n)
    for (let e of n)
      for (let n of document.querySelectorAll(`.hidden-` + e))
        (Mh(n.previousSibling) && t.add(n.previousSibling), n.parentNode?.removeChild(n));
  (kt ? Pt.requestIdleCallback : Ah)(() => {
    document.querySelector(JE)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`))
    (Mh(e.previousSibling) && t.add(e.previousSibling), e.parentNode?.removeChild(e));
  for (let e of t)
    Nh(e.nextSibling) && (e.parentNode?.removeChild(e.nextSibling), e.parentNode?.removeChild(e));
}
function Mh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function Nh(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function Ph(e) {
  return V(e) && YE in e && e.page !== void 0;
}
function Fh(e, t) {
  return `${e}-${t}`;
}
function Ih(e, t) {
  let n = e.indexOf(t) + 1;
  n >= e.length && (n = 0);
  let r = e[n];
  return (H(r !== void 0, `nextVariant should be defined`), r);
}
function Lh(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) return n;
    }
    return e.default;
  }
}
function Rh(e, t, n, r, i) {
  let { hover: a, pressed: o, loading: s, error: c } = e || {};
  if (c && i) return `error`;
  if (s && r) return `loading`;
  if (o && n) return `pressed`;
  if (a && t) return `hover`;
}
function zh(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Bh(e, t, n) {
  return e && n.has(e) ? e : t;
}
function Vh() {
  let e = _(),
    t = _(),
    n = u(() => {
      e.current &&
        (document.removeEventListener(`visibilitychange`, e.current),
        (e.current = void 0),
        (t.current = void 0));
    }, []);
  return (
    N(
      () => () => {
        n();
      },
      [n]
    ),
    u(
      (r) => {
        if (!document.hidden) {
          (r(), n());
          return;
        }
        if (((t.current = r), e.current)) return;
        let i = () => {
          document.hidden || (t.current?.(), n());
        };
        ((e.current = i), document.addEventListener(`visibilitychange`, i));
      },
      [n]
    )
  );
}
function Hh() {
  let e = _(),
    n = _(!1),
    r = _(),
    i = t(Gx);
  return (
    N(
      () => () => {
        (e.current?.(), (r.current = void 0), (e.current = void 0));
      },
      []
    ),
    u(
      (t, a) => {
        if (!a?.current || n.current) {
          t();
          return;
        }
        if (((r.current = t), e.current)) return;
        let o = !1;
        e.current = bc(i, `undefined`, a.current, null, (e) => {
          ((n.current = e.isIntersecting),
            !o &&
              ((o = !0),
              queueMicrotask(() => {
                ((o = !1), n.current && r.current?.());
              })));
        });
      },
      [i]
    )
  );
}
function Uh(e) {
  let t = Vh(),
    n = Hh();
  return u(
    (r, i = !1) => {
      Ot ? r() : t(i && e ? () => n(r, e) : r);
    },
    [t, n, e]
  );
}
async function Wh() {
  return new Promise((e) => {
    let t = e;
    (setTimeout(() => {
      t && (performance.mark(`wait-for-click-fallback`), t());
    }, 150),
      (QE = () => {
        (e(), (t = void 0));
      }));
  });
}
function Gh(e) {
  e.button === 0 && (performance.mark(`pointerdown-listener`), (ZE = Wh()));
}
function Kh() {
  (performance.mark(`click-received-listener`), (ZE = void 0), QE?.(), (QE = void 0));
}
function qh(e = !1) {
  N(() => {
    e &&
      (document.addEventListener(`pointerup`, Gh, !0),
      document.__proto__.addEventListener.call(document, `click`, Kh, !0));
  }, [e]);
}
function Jh({
  variant: e,
  defaultVariant: t,
  transitions: n,
  enabledGestures: r,
  cycleOrder: i = [],
  variantProps: a = {},
  variantClassNames: o = {},
  ref: s,
}) {
  let c = Is(),
    d = td(),
    f = Mo(() => new Set(i));
  qh(_C().yieldOnTap);
  let p = Uh(s),
    m = _({
      isHovered: !1,
      isHoveredHasUpdated: !1,
      isPressed: !1,
      isPressedHasUpdated: !1,
      isError: !1,
      hasPressedVariants: !0,
      baseVariant: Bh(e, t, f),
      lastVariant: e,
      gestureVariant: void 0,
      loadedBaseVariant: {},
      defaultVariant: t,
      enabledGestures: r,
      cycleOrder: i,
      transitions: n,
    }),
    h = u(
      (e) => {
        let {
            isHovered: t,
            isPressed: n,
            isError: r,
            enabledGestures: i,
            defaultVariant: a,
          } = m.current,
          o = Bh(e, a, f),
          s = Rh(i?.[o], t, n, !1, r);
        return [o, s ? Fh(o, s) : void 0];
      },
      [f]
    ),
    g = u(
      async (e, t, n, r, i = !1, a = !1) => {
        let [o, s] = h(r);
        if (o === e && s === t) return;
        (a && (m.current.isError = !1),
          (m.current.baseVariant = o || n),
          (m.current.gestureVariant = s));
        let u = _C().yieldOnTap && m.current.isPressedHasUpdated;
        (u &&
          ZE &&
          (performance.mark(`wait-for-tap-start`),
          await ZE,
          performance.measure(`wait-for-tap`, `wait-for-tap-start`)),
          u &&
            (performance.mark(`yield-on-tap-start`),
            await oy({ priority: `user-blocking`, continueAfter: `paint` }),
            performance.measure(`yield-on-tap`, `yield-on-tap-start`)));
        let {
          isHovered: d,
          isPressed: f,
          isHoveredHasUpdated: g,
          isPressedHasUpdated: _,
        } = m.current;
        d || g || f || _ ? l(c) : p(() => l(c), i);
      },
      [h, c, p]
    ),
    v = u(
      ({ isHovered: e, isPressed: t, isError: n }) => {
        e && !d && _C().disableHoverOnMobile && !Hu() && (e = !1);
        let r = t !== m.current.isPressed,
          i = e !== m.current.isHovered;
        (e !== void 0 && (m.current.isHovered = e),
          t !== void 0 && (m.current.isPressed = t),
          n !== void 0 && (m.current.isError = n));
        let { baseVariant: a, gestureVariant: o, defaultVariant: s } = m.current;
        ((m.current.isPressedHasUpdated = r),
          (m.current.isHoveredHasUpdated = i),
          g(a, o, s, a, !1));
      },
      [g, d]
    ),
    y = u(
      (e, t = !1) => {
        let { defaultVariant: n, cycleOrder: r, baseVariant: i, gestureVariant: a } = m.current,
          o = e === XE ? Ih(r || [], i || n) : e;
        g(i, a, n, o, t, !0);
      },
      [g]
    ),
    b = u(() => {
      let { baseVariant: e } = m.current;
      ((m.current.loadedBaseVariant[e] = !0), p(() => l(c), !0));
    }, [c, p]);
  if (e !== m.current.lastVariant) {
    let [t, n] = h(e);
    ((m.current.lastVariant = t),
      (t !== m.current.baseVariant || n !== m.current.gestureVariant) &&
        ((m.current.baseVariant = t), (m.current.gestureVariant = n)));
  }
  let {
      baseVariant: x,
      gestureVariant: S,
      defaultVariant: w,
      enabledGestures: T,
      isHovered: E,
      isPressed: D,
      isError: O,
      loadedBaseVariant: k,
    } = m.current,
    A = wh(m.current.baseVariant, m.current.gestureVariant, a);
  return C(() => {
    let e = [];
    x !== w && e.push(x);
    let t = T?.[x]?.loading,
      n = !O && !d && !!t && !k[x],
      r = n ? Fh(x, `loading`) : S;
    r && e.push(r);
    let i = T?.[x],
      a = { onMouseEnter: () => v({ isHovered: !0 }), onMouseLeave: () => v({ isHovered: !1 }) };
    return (
      i?.pressed &&
        Object.assign(a, {
          onTapStart: () => v({ isPressed: !0 }),
          onTapCancel: () => v({ isPressed: !1 }),
          onTap: () => v({ isPressed: !1 }),
        }),
      {
        variants: e,
        baseVariant: x,
        gestureVariant: r,
        isLoading: n,
        transition: Lh(m.current.transitions, x),
        setVariant: y,
        setGestureState: v,
        clearLoadingGesture: b,
        addVariantProps: A,
        gestureHandlers: a,
        classNames: jl(zh(x, o), Rh(i, E, D, n, O)),
      }
    );
  }, [x, S, E, D, k, A, y, w, T, v, b, o]);
}
function Yh(e, { scopeId: t, nodeId: n, override: r, inComponentSlot: i }) {
  if (_C().disableCustomCode) return e;
  if (!Eu()) return Zh(e, r, t, n);
  let a = Xh(e, r, t, n),
    o = !1;
  function s(r, s) {
    let c = Au();
    if (Ru(t, c?.scopeId, c?.level, i ?? !1))
      return a.status === `success`
        ? /* @__PURE__ */ E(Ay.Provider, {
            value: n,
            children: /* @__PURE__ */ E(Du, {
              getErrorMessage: Fu.bind(null, t, n),
              fallback: /* @__PURE__ */ E(e, { ...r, ref: s }),
              children: /* @__PURE__ */ E(a.Component, { ...r, ref: s }),
            }),
          })
        : ((o ||= (Tu(a.error), Tu(Fu(t, n)), wu(a.error), !0)),
          /* @__PURE__ */ E(e, { ...r, ref: s }));
    if (a.status === `success`)
      return /* @__PURE__ */ E(Ay.Provider, {
        value: n,
        children: /* @__PURE__ */ E(a.Component, { ...r, ref: s }),
      });
    throw a.error;
  }
  return M.forwardRef(s);
}
function Xh(e, t, n, r) {
  try {
    return { status: `success`, Component: Zh(e, t, n, r) };
  } catch (e) {
    return { status: `error`, error: e };
  }
}
function Zh(e, t, n, r) {
  let i = $E.get(t);
  i || ((i = /* @__PURE__ */ new WeakMap()), $E.set(t, i));
  let a = i.get(e);
  a || ((a = /* @__PURE__ */ new Map()), i.set(e, a));
  let o = `${n}:${r}`;
  if (a.has(o)) return a.get(o);
  let s = t(e);
  return (a.set(o, s), s);
}
function Qh(e) {
  let t = [];
  return (
    m.forEach(e, (e) => {
      T(e) && e.type === d ? t.push(...Qh(e.props.children)) : e && t.push(e);
    }),
    t
  );
}
function $h(e, t, n) {
  let r = Math.floor(e / n),
    i = r * n,
    a = 0;
  for (let n = 0; n < t.length; n++) {
    let { end: r } = t[n];
    if (((a = n), r + i > e)) break;
  }
  return a + r * t.length;
}
function eg(e, t, n, r) {
  if (t.length === 0) return 0;
  let i = t[t.length - 1].end + n,
    a = r ?? e + (t[0]?.end ?? 0),
    o = $h(e, t, i) + 1,
    s = 0,
    c = !1;
  for (; !c;) {
    let { start: e, end: n } = t[Ee(0, t.length, o)],
      r = Math.floor(o / t.length) * i;
    ((s = e + r), n + r > a ? (c = !0) : o++);
  }
  return s;
}
function tg(e, t, n, r, i) {
  if (t.length === 0) return 0;
  let a = t[t.length - 1].end + n,
    o = r ?? e - (i ?? 0),
    s = $h(e, t, a),
    c = e,
    l = !1;
  for (; !l;) {
    let { start: r, end: u } = t[Ee(0, t.length, s)],
      d = u - r,
      f = r + Math.floor(s / t.length) * a;
    o <= f + n || f >= e
      ? ((c = f), s--)
      : o <= f
        ? ((c = f), (l = !0))
        : (((i && d > i) || (c === e && o >= f)) && (c = f), (l = !0));
  }
  return c;
}
function ng() {
  let e = t(eD);
  return (gg(e, `useTicker must be used within a Ticker component`), e);
}
function rg() {
  let e = t(tD);
  return (gg(e, `useTickerItem must be used within a TickerItem`), e);
}
function ig(e, t) {
  return (t?.offsetWidth ?? f.innerWidth) - (e.offsetLeft + e.offsetWidth);
}
function ag(e, t) {
  return e === `y` ? iD : t === `ltr` ? rD : aD;
}
function og({
  children: e,
  offset: t,
  axis: n,
  listSize: r = 0,
  numItems: i,
  itemIndex: a,
  positionInSet: o,
  cloneIndex: s,
  bounds: c,
  alignItems: l,
  reproject: u = !0,
  size: d = `auto`,
  safeMargin: f,
}) {
  let { start: p, end: m } = c,
    { visibleLength: h, direction: g, inset: _ } = ng(),
    { sign: v } = ag(n, g),
    y = I(() => {
      if (!u) return 0;
      let e = t.get();
      if ((!p && !m) || !r) return 0;
      if (e * v + c.end <= -_ - f) return r * v;
      if (f > 0) {
        let t = h - f - _;
        if (e * v + c.start >= t) return -r * v;
      }
      return 0;
    }),
    b = I(() => {
      let e = t.get(),
        n = y.get();
      return (!p && !m) || !r ? 0 : e * v + p + n * v;
    }),
    x =
      s === void 0
        ? {
            "aria-hidden": !1,
            "aria-posinset": o ?? a + 1,
            "aria-setsize": i,
            "data-item-index": a,
          }
        : { "aria-hidden": !0 },
    S = d === `fill`,
    C = l === `stretch` ? `100%` : `fit-content`,
    w = {
      className: s === void 0 ? `ticker-item` : `clone-item`,
      style: {
        flexGrow: 0,
        flexShrink: 0,
        position: `relative`,
        flexBasis: d === `fill` ? `100%` : void 0,
        display: S ? `grid` : void 0,
        gridTemplateColumns: S ? `1fr` : void 0,
        gridTemplateRows: S ? `1fr` : void 0,
        minWidth: S ? 0 : void 0,
        minHeight: S ? 0 : void 0,
        height: n === `x` ? C : void 0,
        width: n === `y` ? C : void 0,
        x: n === `x` ? y : 0,
        y: n === `y` ? y : 0,
      },
      ...x,
    };
  return /* @__PURE__ */ E(tD.Provider, {
    value: { start: p, end: m, offset: b, projection: y, itemIndex: a, cloneIndex: s, props: w },
    children: d === `manual` ? e : /* @__PURE__ */ E(sg, { children: e }),
  });
}
function sg({ children: e }) {
  let { props: t } = rg();
  return /* @__PURE__ */ E(R.li, { ...t, children: e });
}
function cg(e, t, n, r, i) {
  let a = _(!1);
  N(() => {
    let o = e.current;
    if (!o) return;
    let s = !1,
      c = new AbortController(),
      l = { signal: c.signal },
      u = { ...l, capture: !0 },
      d = t === `x` ? `scrollLeft` : `scrollTop`,
      p = t === `x` ? `offsetLeft` : `offsetTop`,
      m = t === `x` ? `ArrowLeft` : `ArrowUp`,
      h = t === `x` ? `ArrowRight` : `ArrowDown`,
      g = [],
      _ = 0,
      v = () => {
        let e = g[_];
        e &&
          (e.focus({ preventScroll: !0 }),
          n.set(-e[p]),
          (o[d] = 0),
          He.render(() => {
            o[d] = 0;
          }));
      },
      y = (e) => {
        if (e.key === `Tab`) {
          (e.preventDefault(), S());
          let t = Array.from(
            document.querySelectorAll(
              `a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]`
            )
          ).filter(ug);
          t.sort(lg);
          let n = t[e.shiftKey ? 0 : t.length - 1],
            r = e.shiftKey ? t.length - 1 : 0;
          if (o.contains(n)) {
            t[r].focus();
            return;
          }
          {
            let n = t.indexOf(g[_]),
              r = e.shiftKey ? -1 : 1;
            for (let e = n; e < t.length && e >= 0; e += r) {
              let n = t[e];
              if (!o.contains(n)) {
                n.focus();
                return;
              }
            }
          }
        } else (e.key === m ? _-- : e.key === h && _++, (_ = Ee(0, g.length, _)), v());
      },
      b = () => {
        a.current ||
          ((g = Array.from(
            o.querySelectorAll(
              `.ticker-item a, .ticker-item button, .ticker-item input, .ticker-item textarea, .ticker-item select, .ticker-item [tabindex]:not([tabindex="-1"]), .ticker-item [contenteditable="true"]`
            )
          ).filter(ug)),
          (_ = 0),
          g.length &&
            (i(!0),
            (a.current = !0),
            v(),
            f.addEventListener(`focus`, x, u),
            f.addEventListener(`blur`, x, u),
            o.addEventListener(`keydown`, y, l)));
      },
      x = (e) => {
        (!e.target || !(e.target instanceof HTMLElement) || !o.contains(e.target)) && S();
      },
      S = () => {
        a.current &&
          ((a.current = !1),
          i(!1),
          r.set(n.get()),
          f.removeEventListener(`focus`, x),
          f.removeEventListener(`blur`, x),
          o.removeEventListener(`keydown`, y));
      },
      C = (e) => {
        let { target: t } = e;
        ug(t) && (a.current || b());
      },
      w = () => {
        s || ((s = !0), o.addEventListener(`focus`, C, u), f.addEventListener(`pointermove`, T, l));
      },
      T = () => {
        s &&
          ((s = !1),
          o.removeEventListener(`focus`, C, !0),
          f.removeEventListener(`pointermove`, T, l));
      };
    return (
      f.addEventListener(`keydown`, w, l),
      o.addEventListener(
        `pointerdown`,
        (e) => {
          let t = e.target.closest(`[aria-hidden="true"]`);
          t && t.removeAttribute(`aria-hidden`);
        },
        l
      ),
      o.addEventListener(
        `scroll`,
        () => {
          ((o.scrollLeft = 0), (o.scrollTop = 0));
        },
        l
      ),
      () => {
        (c.abort(), S());
      }
    );
  }, []);
}
function lg(e, t) {
  return e.tabIndex >= 1 && t.tabIndex >= 1
    ? e.tabIndex - t.tabIndex
    : e.tabIndex >= 1 && t.tabIndex <= 0
      ? -1
      : +(t.tabIndex >= 1 && e.tabIndex <= 0);
}
function ug(e) {
  return e instanceof HTMLElement;
}
function dg(e) {
  return e.end - e.start;
}
function fg(e) {
  return e[e.length - 1].end - e[0].start;
}
function pg(e, t, n) {
  let r = fg(t),
    i = Math.max(...t.map(dg)),
    a = 0,
    o = 0;
  for (; o < e;) ((o = (r + n) * (a + 1) - i), a++);
  return Math.max(a - 1, 0);
}
function mg(
  {
    items: e,
    velocity: t = 50,
    hoverFactor: n = 1,
    gap: r = 10,
    axis: i = `x`,
    align: a = `center`,
    offset: o,
    isStatic: s = !1,
    itemSize: c = `auto`,
    overflow: l = !1,
    loop: d = !0,
    children: p,
    as: m = `div`,
    snap: g,
    safeMargin: v = 0,
    fade: y = 0,
    fadeTransition: b,
    pageTransition: x,
    ...S
  },
  w
) {
  let T = _(null),
    D = Ke(w, T),
    O = _(null),
    [k, A] = h({
      direction: `ltr`,
      visibleLength: 0,
      inset: 0,
      totalItemLength: 0,
      containerLength: 0,
      itemPositions: [],
      itemBounds: [],
      itemSetPositions: [],
      isMeasured: !1,
      maxInset: null,
    }),
    j = oD[a] || a,
    { sign: M } = ag(i, k.direction);
  if (s) {
    let t = ve(0),
      n = C(() => ({ ...k, gap: r, clampOffset: re, offset: t, renderedOffset: t }), [k, r, t]);
    return /* @__PURE__ */ E(eD.Provider, {
      value: n,
      children: /* @__PURE__ */ E(hg, {
        containerProps: S,
        containerRef: D,
        gap: r,
        axis: i,
        alignItems: j,
        offset: t,
        renderedOffset: t,
        items: e,
        itemSize: c,
        state: k,
        overflow: l,
        safeMargin: v,
        isStatic: !0,
        as: m,
        fade: y,
        sign: M,
        children: p,
      }),
    });
  }
  let [N, ee] = h(!1),
    P = ve(1),
    ne = ve(0);
  o ??= ne;
  let F = I(() =>
      k.direction === `rtl` && i === `x`
        ? Ee(k.totalItemLength + r + k.inset, k.inset, o.get())
        : Ee(-k.totalItemLength - r - k.inset, -k.inset, o.get())
    ),
    ie = ve(0),
    ae = N ? ie : d ? F : o,
    oe = te(T, { margin: `100px` }),
    se = le(),
    ue = oe && se,
    de = ce(),
    fe = () => {
      if (!T.current || !O.current) return;
      let e = f.getComputedStyle(T.current).direction,
        { measureItem: t, lengthProp: n, viewportLengthProp: r, getCumulativeInset: a } = ag(i, e),
        o = i === `x` ? `paddingLeft` : `paddingTop`,
        s = i === `x` ? `paddingRight` : `paddingBottom`,
        c = T.current,
        u = O.current.querySelectorAll(`.ticker-item`);
      if (!u.length) return;
      let p = [],
        m = [],
        h = [];
      for (let e = 0; e < u.length; e++) {
        let n = u[e],
          r = Number(n.dataset.itemIndex),
          i = t(n, c);
        (p.push(i), (m[r] = i), (h[r] = p.length));
      }
      let g = Math.min(c[n], f[r]),
        _ = l ? f[r] : g;
      v > 0 && (_ += v * 2);
      let y = fg(p),
        b = f.getComputedStyle(c),
        x = parseInt(b[o] ?? 0),
        S = parseInt(b[s] ?? 0),
        C = l ? a(u[0]) : x,
        w = f[r];
      l && C > w && ((C = w), (_ += w + g));
      let E = d === !1 ? Math.max(0, y - g + x + S) : null;
      A((t) =>
        e === t.direction &&
        _ === t.visibleLength &&
        y === t.totalItemLength &&
        C === t.inset &&
        g === t.containerLength &&
        E === t.maxInset &&
        p.length === t.itemPositions.length &&
        !m.some((e, n) => {
          let r = t.itemBounds[n];
          return e?.start !== r?.start || e?.end !== r?.end;
        })
          ? t
          : {
              direction: e,
              visibleLength: _,
              itemPositions: p,
              itemBounds: m,
              itemSetPositions: h,
              totalItemLength: y,
              inset: C,
              containerLength: g,
              maxInset: E,
              isMeasured: !0,
            }
      );
    };
  ge(() => {
    if (!ue || !T.current) return;
    fe();
    let e = l ? Me(fe) : void 0,
      t = Me(T.current, fe);
    return () => {
      (e?.(), t());
    };
  }, [e, ue, l]);
  let pe = k.totalItemLength > 0;
  L(
    pe && ue && o === ne && !de
      ? (e, n) => {
          let r = (n / 1e3) * (t * M * P.get());
          o.set(o.get() - r);
        }
      : re
  );
  let me = C(
      () => (!pe || !k.visibleLength ? 0 : pg(k.visibleLength, k.itemPositions, r)),
      [pe, k, r]
    ),
    he = k.totalItemLength === 0 ? 0 : (k.totalItemLength + r) * (me + 1),
    R = [];
  if (d)
    for (let t = 0; t < me; t++) {
      let n = [];
      e.forEach((a, o) => {
        let s = k.itemBounds[o],
          l = (k.totalItemLength + r) * (t + 1),
          u = s ? { start: s.start + l, end: s.end + l } : cD;
        n.push(
          /* @__PURE__ */ E(
            og,
            {
              offset: ae,
              axis: i,
              listSize: he,
              itemIndex: o,
              cloneIndex: o,
              bounds: u,
              alignItems: j,
              size: c,
              safeMargin: v,
              numItems: k.isMeasured ? k.itemPositions.length : e.length,
              children: a,
            },
            `clone-${t}-${o}`
          )
        );
      });
      let a = `ticker-group-${t}`;
      R.push(/* @__PURE__ */ E(Ae, { id: a, children: n }, a));
    }
  cg(T, i, ie, o, ee);
  let _e = u((e) => (k.maxInset === null ? e : xe(-k.maxInset, 0, e)), [k.maxInset]),
    z = C(
      () => ({ ...k, gap: r, clampOffset: _e, offset: o, renderedOffset: ae }),
      [k, r, _e, o, ae]
    );
  return /* @__PURE__ */ E(eD.Provider, {
    value: z,
    children: /* @__PURE__ */ E(hg, {
      containerProps: S,
      containerRef: D,
      listRef: O,
      gap: r,
      axis: i,
      alignItems: j,
      isMeasured: pe,
      isInView: ue,
      offset: o,
      renderedOffset: ae,
      items: e,
      itemSize: c,
      clonedItems: R,
      clampOffset: _e,
      snap: g,
      safeMargin: v,
      onPointerEnter: () => {
        Pe(P, n);
      },
      onPointerLeave: () => {
        Pe(P, 1);
      },
      totalListSize: he,
      state: k,
      overflow: l,
      loop: d,
      as: m,
      fade: y,
      sign: M,
      fadeTransition: b,
      pageTransition: x,
      children: p,
    }),
  });
}
function hg({
  children: e,
  containerProps: t,
  containerRef: n,
  listRef: r,
  gap: i,
  axis: a,
  alignItems: o,
  isMeasured: s,
  isInView: c,
  isStatic: l,
  items: u,
  offset: d,
  clonedItems: f,
  clampOffset: p,
  renderedOffset: m,
  onPointerEnter: h,
  onPointerLeave: g,
  totalListSize: y,
  itemSize: b,
  overflow: x,
  state: S,
  safeMargin: T,
  snap: D,
  loop: O,
  as: k,
  fade: A,
  sign: j,
  fadeTransition: M = dD,
  pageTransition: N,
}) {
  let ee = C(() => R.create(k), [k]),
    P = {},
    { maxInset: te } = S;
  te !== null &&
    (P =
      a === `x`
        ? j > 0
          ? { left: te * -1, right: 0 }
          : { right: te, left: 0 }
        : { top: te * -1, bottom: 0 });
  let {
      drag: ne,
      _dragX: re,
      _dragY: F,
      dragMomentum: ie = !1,
      onDragEnd: oe,
      onPointerDown: se,
      ...ce
    } = t,
    le = oe,
    ue = se,
    de = a === `x` ? re : F,
    fe = _(null),
    pe = () => {
      fe.current &&= (fe.current.stop(), null);
    };
  !le &&
    ne &&
    de &&
    ((ue = () => {
      (de.jump(d.get()), pe());
    }),
    (le = (e, { velocity: t }) => {
      let n = d.get();
      (pe(),
        He.postRender(() => {
          let e = n + t[a] * (D ? 0.3 : 0.8);
          if (D) {
            if (t[a] < 0) e = -eg(-n, S.itemPositions, i, -e);
            else if (t[a] > 0) e = -tg(-n, S.itemPositions, i, -e, S.containerLength);
            else {
              let t = -eg(-n, S.itemPositions, i, -n),
                r = -tg(-n, S.itemPositions, i, -n, S.containerLength);
              e = Math.abs(n - t) < Math.abs(n - r) ? t : r;
            }
          }
          let r = O
            ? {}
            : j > 0
              ? { max: 0, min: P[a === `x` ? `left` : `top`] }
              : { min: 0, max: P.right };
          fe.current = Pe(
            de,
            p(e * j) * j,
            D
              ? N
              : {
                  type: `inertia`,
                  velocity: t[a],
                  modifyTarget: () => e,
                  bounceDamping: 40,
                  bounceStiffness: 400,
                  ...r,
                }
          );
        }));
    }));
  let me = ve(+!O),
    L = ve(0),
    he = ag(a, S.direction),
    ge = typeof A == `number` ? `px` : ``,
    _e = I(
      () =>
        `linear-gradient(to ${he.direction}, rgba(0,0,0,${me.get()}) 0px, black ${A}${ge}, black calc(100% - ${A}${ge}), rgba(0,0,0,${L.get()}) 100%)`
    ),
    z = A ? { maskImage: _e, WebkitMaskImage: _e } : {},
    ye = _({ start: !0, end: !1 });
  return (
    ae(m, `change`, (e) => {
      if (te === null) return;
      let t = te * -1;
      ((e *= j),
        e < 0
          ? ye.current.start && (Pe(me, 0, M), (ye.current.start = !1))
          : ye.current.start || (Pe(me, 1, M), (ye.current.start = !0)),
        e > t
          ? ye.current.end && (Pe(L, 0, M), (ye.current.end = !1))
          : ye.current.end || (Pe(L, 1, M), (ye.current.end = !0)));
    }),
    /* @__PURE__ */ w(v, {
      children: [
        /* @__PURE__ */ E(ee, {
          ...ce,
          ref: n,
          style: {
            overflowX: !x && a === `x` ? `clip` : void 0,
            overflowY: !x && a === `y` ? `clip` : void 0,
            ...lD,
            ...t.style,
            ...z,
          },
          onPointerEnter: h,
          onPointerLeave: g,
          drag: ne,
          _dragX: re,
          _dragY: F,
          dragConstraints: P,
          dragMomentum: ie,
          onPointerDown: ue,
          onDragEnd: le,
          children: /* @__PURE__ */ w(R.ul, {
            ref: r,
            style: {
              ...uD,
              flexDirection: a === `x` ? `row` : `column`,
              gap: `${i}px`,
              x: a === `x` ? m : 0,
              y: a === `y` ? m : 0,
              opacity: s || l ? 1 : 0,
              alignItems: o,
              willChange: s && c ? `transform` : void 0,
              width: `100%`,
              height: `100%`,
              maxHeight: `100%`,
              maxWidth: `100%`,
            },
            children: [
              u.map((e, t) =>
                /* @__PURE__ */ E(
                  og,
                  {
                    axis: a,
                    offset: m,
                    listSize: y,
                    itemIndex: t,
                    bounds: S.itemBounds[t] ?? cD,
                    alignItems: o,
                    size: b,
                    reproject: O,
                    safeMargin: T,
                    positionInSet: S.itemSetPositions[t],
                    numItems: S.isMeasured ? S.itemPositions.length : u.length,
                    children: e,
                  },
                  `original-` + t
                )
              ),
              f || null,
            ],
          }),
        }),
        ` `,
        e,
      ],
    })
  );
}
function gg(e, t) {
  if (!e) throw Error(t);
}
function _g(e) {
  return -Math.sign(e);
}
function vg(
  e,
  {
    axis: t = `y`,
    onWheel: n,
    onSwipe: r,
    swipeThreshold: i = 100,
    swipeTimeout: a = 150,
    jitterThreshold: o = 2,
    lineHeight: s = 16,
  }
) {
  let c = `IDLE`,
    l = 0,
    u = 0,
    d = 0,
    f = !1,
    p = 0,
    m = !1,
    h = null,
    g = (e) => {
      let g = t === `x` && !e.shiftKey ? e.deltaX : e.deltaY,
        _ = t === `x` && !e.shiftKey ? e.deltaY : e.deltaX;
      if (Math.abs(g) < Math.abs(_)) return;
      (n || r) && e.preventDefault();
      let v = -(e.deltaMode === WheelEvent.DOM_DELTA_LINE ? g * s : g);
      if (v === 0) return;
      (h && clearTimeout(h),
        (h = setTimeout(() => {
          ((c = `IDLE`), (m = !1), (l = 0));
        }, a)),
        c === `IDLE` && (c = `WHEELING`));
      let y = _g(v);
      function b(e, t) {
        ((c = `SWIPING`),
          (m = !0),
          (u = _g(t)),
          (f = !1),
          (p = 0),
          (d = Math.abs(e)),
          r?.(u),
          (l = (Math.abs(t) % i) * u));
      }
      switch (c) {
        case `WHEELING`: {
          let e = l + v;
          r && !m && Math.abs(e) >= i ? b(v, e) : ((l = e), n?.(v));
          break;
        }
        case `SWIPING`: {
          let e = Math.abs(v),
            t = y !== u,
            a = !1;
          if (d > 0) {
            let t = e - d;
            (t < 0 && (f = !0), f && t > o ? (p++, p > 2 && (a = !0)) : (p = 0));
          }
          if (t || a) {
            m = !1;
            let e = v;
            r && !m && Math.abs(e) >= i ? b(v, e) : ((c = `WHEELING`), (l = e), n?.(v));
            break;
          }
          d = e;
          break;
        }
      }
    };
  return (
    e.addEventListener(`wheel`, g, { passive: !1 }),
    () => {
      (h && clearTimeout(h), e.removeEventListener(`wheel`, g));
    }
  );
}
function yg() {
  let e = t(fD);
  return (kg(!!e, `useCarousel must be used within a Carousel component`), e);
}
function bg(e, t, n) {
  let r = Math.floor(e / n),
    i = r * n,
    a = 0;
  for (let n = 0; n < t.length; n++) {
    let { end: r } = t[n];
    if (((a = n), r + i > e)) break;
  }
  return a + r * t.length;
}
function xg(e, t, n, r, i) {
  if (t.length === 0) return 0;
  let a = t[t.length - 1].end + n,
    o = r ?? e - (i ?? 0),
    s = bg(e, t, a),
    c = e,
    l = !1;
  for (; !l;) {
    let { start: r, end: u } = t[Ee(0, t.length, s)],
      d = u - r,
      f = r + Math.floor(s / t.length) * a;
    o <= f + n || f >= e
      ? ((c = f), s--)
      : o <= f
        ? ((c = f), (l = !0))
        : (((i && d > i) || (c >= e && o >= f)) && (c = f), (l = !0));
  }
  return c;
}
function Sg(e, t, n, r, i) {
  return xg(e, n, r, e - t, i);
}
function Cg(e, t, n, r) {
  if (t.length === 0) return 0;
  let i = t[t.length - 1].end + n,
    a = r ?? e + (t[0]?.end ?? 0),
    o = bg(e, t, i) + 1,
    s = 0,
    c = !1;
  for (; !c;) {
    let { start: e, end: n } = t[Ee(0, t.length, o)],
      r = Math.floor(o / t.length) * i;
    ((s = e + r), n + r > a ? (c = !0) : o++);
  }
  return s;
}
function wg(e, t, n, r) {
  return Cg(e, n, r, e + t);
}
function Tg(e, t, n, r = !0) {
  let i = { insets: [], visibleLength: t };
  if (e.length === 0) return i;
  let a = [e[0].start];
  for (let r = 1; r < e.length; r++) {
    let { start: i, end: o } = e[r];
    if (a[a.length - 1] + t < o) {
      if (n !== null) {
        if (i <= n) a.push(i);
        else {
          a.push(n);
          break;
        }
      } else a.push(i);
    }
  }
  if (r && n !== null && a.length > 1) {
    let r = a[a.length - 1],
      i = [];
    for (let e = 0; e < a.length - 1; e++) i.push(a[e + 1] - a[e]);
    let o = i.reduce((e, t) => e + t, 0) / i.length;
    if (n - r < o * 0.5) {
      let r = Tg(e, t * 0.75, n, !1);
      if (r.insets.length === a.length) return r;
    }
  }
  return { insets: a, visibleLength: t };
}
function Eg(e, t, n, r, i) {
  let a = -e;
  if (i) {
    let e = t[0] ?? 0,
      i = a + pD,
      o = r === null && n > 0 ? Ee(e, e + n, i) : i,
      s = t.findLastIndex((e) => e <= o);
    return Math.max(0, s);
  }
  let o = r === null ? Math.floor(a / n) : 0,
    s = o * n;
  for (let e = t.length - 1; e >= 0; e--) {
    let r = t[e] + s,
      i = Ee(0, t.length, e - 1),
      c = (e === 0 ? o - 1 : o) * n,
      l = t[i] + c,
      u = (r - l) / 2,
      d = Ee(0, t.length, e + 1),
      f = (e === t.length - 1 ? o + 1 : o) * n,
      p = t[d] + f;
    if (a < p - (p - r) / 2 && a >= l + u) return e;
  }
  return 0;
}
function Dg({
  children: e,
  offset: t,
  targetOffset: n,
  tugOffset: r,
  loop: i = !0,
  transition: a,
  tickerRef: o,
  axis: s = `x`,
  snap: c = `page`,
  page: l,
  wheelSwipeThreshold: u,
}) {
  let d = _(void 0),
    f = ce(),
    {
      clampOffset: p,
      totalItemLength: m,
      itemPositions: g,
      containerLength: v,
      gap: y,
      maxInset: b,
      direction: x,
      isMeasured: S,
    } = ng(),
    w = m + y,
    { sign: T } = ag(s, x),
    D = i ? w : 0,
    O = C(() => ({ ...Tg(g, v, b), itemPositions: g, sign: T, loopLength: D }), [g, v, b, T, D]),
    k = O.insets.length,
    A = _(null),
    j = _(void 0),
    M = _(void 0),
    ee = (e) => ({
      current: Eg(e * T, O.insets, w, b, M.current === e),
      isNextActive: i ? !0 : e * -T < b,
      isPrevActive: i ? !0 : e * -T > 0,
    }),
    [P, te] = h(() => ee(n.get())),
    ne = () => {
      let e = ee(n.get());
      (e.current !== P.current ||
        e.isNextActive !== P.isNextActive ||
        e.isPrevActive !== P.isPrevActive) &&
        te(e);
    };
  (ae(n, `change`, (e) => {
    (M.current !== e && (M.current = void 0), t.set(e), ne());
  }),
    ge(() => {
      let e,
        n = () => {
          (e?.stop(), (e = void 0));
        };
      return (
        t.attach((r, i) => {
          n();
          let a = d.current;
          ((d.current = void 0),
            a
              ? (e = new ze({
                  keyframes: [t.get(), r],
                  velocity: xe(-2e3, 2e3, t.getVelocity()),
                  ...a,
                  duration: a.duration === void 0 ? void 0 : a.duration * 1e3,
                  delay: a.delay === void 0 ? void 0 : a.delay * 1e3,
                  repeatDelay: a.repeatDelay === void 0 ? void 0 : a.repeatDelay * 1e3,
                  onUpdate: i,
                  onComplete: () => {
                    e = void 0;
                  },
                }))
              : i(r));
        }, n),
        n
      );
    }, [t]),
    ge(() => {
      let e = A.current;
      A.current = S && k > 0 ? O : null;
      let r = n.get(),
        i,
        a;
      if (S && k > 0) {
        if (l !== void 0 && j.current !== l) {
          ((j.current = l), (M.current = void 0));
          let e = xe(0, k - 1, l);
          i = O.insets[e] * -T;
        } else if (e && e !== O) {
          let n = r * -e.sign,
            o = e.loopLength ? Math.floor((n - e.insets[0] + pD) / e.loopLength) : 0,
            s = n - o * e.loopLength;
          if (e.insets.some((e) => Math.abs(s - e) < pD) || M.current === r) {
            let c = Math.max(
                0,
                e.itemPositions.findLastIndex((e) => e.start <= s + pD)
              ),
              l = e.itemPositions[c],
              u = n + (g[Math.min(c, g.length - 1)].start - l.start + o * (D - e.loopLength)),
              d = p(-u) * T;
            if (((M.current = d), d !== r && ((i = d), !f))) {
              let n = t.get() * e.sign + o * (e.loopLength - D);
              a = {
                from: (D ? -u + Ee(-D / 2, D / 2, n + u) : p(n)) * T,
                velocity: t.getVelocity() * e.sign * T,
              };
            }
          }
        }
      }
      (i !== void 0 &&
        (a &&
          (Math.abs(a.from - t.get()) > pD && t.jump(a.from),
          Math.abs(a.from - i) > pD &&
            (d.current = { ...hD, velocity: xe(-2e3, 2e3, a.velocity) })),
        n.jump(i),
        a || t.jump(i)),
        (i === void 0 || i === r) && ne());
    }, [S, l, O, n, t, w, p, f]));
  let re = (e) => {
      let t = p(e);
      (n.stop(), (d.current = a), n.set(t * T), (d.current = void 0));
    },
    F = (e, t) => {
      let i = -e(-n.get() * T, O.visibleLength, g, y, v),
        a = p(i);
      a * T === n.get() ? Pe(r, 0, { velocity: t * T * 400, ...gD }) : re(a);
    },
    ie = () => F(wg, -1),
    oe = () => F(Sg, 1),
    se = (e) => {
      let t = (i ? Math.floor((-n.get() * T) / w) : 0) * -w;
      re(-O.insets[e] + t);
    },
    le = _({ nextPage: ie, prevPage: oe, clampOffset: p });
  return (
    N(() => {
      le.current = { nextPage: ie, prevPage: oe, clampOffset: p };
    }, [ie, oe, p]),
    N(() => {
      let e = o.current;
      if (e)
        return vg(e, {
          axis: s,
          swipeThreshold: u,
          onSwipe: c
            ? (e) => {
                let { nextPage: t, prevPage: n } = le.current;
                e * T === 1 ? t() : n();
              }
            : void 0,
          onWheel: (e) => {
            let { clampOffset: r } = le.current,
              i = t.get() + e,
              a = T > 0 ? r(i) : xe(0, b, i);
            n.jump(b ? a : i);
          },
        });
    }, [s, c, t, T]),
    /* @__PURE__ */ E(fD.Provider, {
      value: {
        currentPage: P.current,
        isNextActive: P.isNextActive,
        isPrevActive: P.isPrevActive,
        totalPages: k,
        nextPage: ie,
        prevPage: oe,
        gotoPage: se,
        offset: t,
        targetOffset: n,
      },
      children: e,
    })
  );
}
function Og({
  children: e,
  loop: t = !0,
  transition: n = mD,
  axis: r = `x`,
  snap: i = `page`,
  page: a,
  wheelSwipeThreshold: o,
  ...s
}) {
  let c = _(null),
    l = ve(0),
    u = ve(0),
    d = ve(0),
    f = I(() => d.get() + u.get());
  return /* @__PURE__ */ E(sD, {
    role: `region`,
    "aria-roledescription": `carousel`,
    offset: f,
    loop: t,
    ref: c,
    axis: r,
    drag: r,
    _dragX: r === `x` && l,
    _dragY: r === `y` && l,
    snap: i,
    pageTransition: n,
    ...s,
    children: /* @__PURE__ */ E(Dg, {
      tickerRef: c,
      loop: t,
      offset: u,
      tugOffset: d,
      targetOffset: l,
      transition: n,
      snap: i,
      axis: r,
      page: a,
      wheelSwipeThreshold: o,
      children: e,
    }),
  });
}
function kg(e, t) {
  if (!e) throw Error(t);
}
function Ag({ intervalSeconds: e }) {
  let { nextPage: t, currentPage: n, isNextActive: r } = yg();
  return (
    N(() => {
      if (!r) return;
      let n = new ze({ keyframes: [0, 1], duration: e * 1e3, ease: `linear`, onComplete: t });
      return () => n.stop();
    }, [e, n, r, t]),
    null
  );
}
function jg(e, t) {
  if (typeof e == `number` && Number.isFinite(e)) return e;
  if (!B(e)) return;
  let n = e.split(` `),
    r = n[0],
    i = n[1] ?? n[0],
    a = t === `x` ? i : r;
  if (!a) return;
  let o = parseInt(a);
  return Number.isNaN(o) ? void 0 : o;
}
function Mg(e, t) {
  if (q(e)) return e;
  if (!B(e)) return;
  let n = e.split(` `),
    r = n[0],
    i = n[1] ?? n[0];
  if (t === `x` && i) return Ng(parseInt(i));
  if (t === `y` && r) return Ng(parseInt(r));
}
function Ng(e) {
  return Number.isNaN(e) ? void 0 : e;
}
function Pg(e) {
  let {
    carouselEffectEnabled: t,
    carouselEffectAlign: n,
    carouselEffectAutoPlay: r,
    carouselEffectControls: i,
    carouselEffectGap: a,
    carouselEffectInterval: o,
    carouselEffectLoop: s,
    carouselEffectOverflow: c,
    carouselEffectSnap: l,
    carouselEffectStackDirection: u,
    carouselEffectTransition: d,
    carouselEffectXOverflow: f,
    carouselEffectYOverflow: p,
    tickerEffectEnabled: m,
    tickerEffectAlign: h,
    tickerEffectDirectionModifier: g,
    tickerEffectDraggable: _,
    tickerEffectGap: v,
    tickerEffectHoverModifier: y,
    tickerEffectIsDataRepeater: b,
    tickerEffectOverflow: x,
    tickerEffectPosition: S,
    tickerEffectStackDirection: C,
    tickerEffectVelocity: w,
    tickerEffectXOverflow: T,
    tickerEffectYOverflow: E,
    ...D
  } = e;
  return {
    carouselEffectProps: {
      carouselEffectAlign: n,
      carouselEffectAutoPlay: r,
      carouselEffectControls: i,
      carouselEffectGap: a,
      carouselEffectInterval: o,
      carouselEffectLoop: s,
      carouselEffectOverflow: c,
      carouselEffectSnap: l,
      carouselEffectStackDirection: u,
      carouselEffectTransition: d,
      carouselEffectXOverflow: f,
      carouselEffectYOverflow: p,
    },
    tickerEffectProps: {
      tickerEffectAlign: h,
      tickerEffectDirectionModifier: g,
      tickerEffectDraggable: _,
      tickerEffectGap: v,
      tickerEffectHoverModifier: y,
      tickerEffectIsDataRepeater: b,
      tickerEffectOverflow: x,
      tickerEffectPosition: S,
      tickerEffectStackDirection: C,
      tickerEffectVelocity: w,
      tickerEffectXOverflow: T,
      tickerEffectYOverflow: E,
    },
    domProps: D,
  };
}
function Fg(e, t, n, r = DD) {
  let [i, a] = M.useState(e),
    [o, s] = M.useState(e);
  return (
    t && e !== o && (s(e), a(e)),
    [
      i,
      a,
      M.useCallback(
        (e) => {
          ia(e) ||
            (t && a(r(e)),
            n &&
              M.startTransition(() => {
                n(e);
              }));
        },
        [r, n, t]
      ),
    ]
  );
}
function Ig(e, t) {
  return !e || t !== `date` ? e : e.includes(`T`) ? e.split(`T`)[0] : e;
}
function Lg() {
  return /* @__PURE__ */ E(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: /* @__PURE__ */ E(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`,
    }),
  });
}
function Rg(e) {
  return e === void 0 ? `__undefined__` : Xe(e) ? String(e) : e === `` ? `__empty__` : e;
}
function zg(e, t) {
  switch (e) {
    case `left`:
      return !1;
    case `right`:
      return !0;
    case `end`:
      return t === `ltr`;
    case void 0:
    case `start`:
    case `center`:
    case `justify`:
      return t === `rtl`;
    default:
      return U(e);
  }
}
function Bg(e, t) {
  N(() => {
    function n(n) {
      n.key === `Escape` && e && (n.preventDefault(), n.stopPropagation(), t());
    }
    return (f.addEventListener(`keyup`, n), () => f.removeEventListener(`keyup`, n));
  }, [e, t]);
}
function Vg(e, t, n, r) {
  let i = f.innerHeight - r,
    a = Math.min(f.innerWidth - n, t),
    o = i / e;
  return Math.min(a, o);
}
function Hg(e, { width: t, height: n }) {
  if (!e.src || !e.srcSet) return;
  let r = new f.Image();
  return (
    (r.src = e.src),
    (r.srcset = e.srcSet),
    (r.sizes = e.sizes || ``),
    (r.width = t),
    (r.height = n),
    r.decode()
  );
}
function Ug() {
  return (
    document.getElementById(`template-overlay`) ??
    document.getElementById(`overlay`) ??
    document.body
  );
}
function Wg(e, t) {
  return Xe(e) ? e : (t ?? 0);
}
function Gg(e) {
  return Wg(e?.paddingTop, e?.padding) + Wg(e?.paddingBottom, e?.padding);
}
function Kg(e) {
  return Wg(e?.paddingLeft, e?.padding) + Wg(e?.paddingRight, e?.padding);
}
function qg(e, t) {
  return !e || !t?.src ? t : { ...t, sizes: `min(100vw, ${e.maxWidth - Kg(e)}px)`, srcSet: void 0 };
}
function Jg(e) {
  if (!e) return !1;
  for (let t in e) {
    if (!(t in GD)) continue;
    let n = GD[t],
      r = e[t];
    if (Xe(n) && Xe(r) && n !== r) return !0;
  }
  return !1;
}
function Yg(e) {
  let t = ee.get(e.current);
  if (!t) return !1;
  if (Jg(t.projection?.latestValues)) return !0;
  let n = t.projection?.path;
  if (!n || n.length === 0) return !1;
  for (let e of n) if (Jg(e.latestValues)) return !0;
  return !1;
}
function Xg(e) {
  return D(function ({ lightbox: r, lightboxClassName: i, onClick: a, ...o }, s) {
    let c = t(Ie),
      f = t(xD),
      p = !!f,
      m = f?.stop,
      g = _(null),
      y = s ?? g,
      b = _(),
      x = C(() => qg(r, o.background), [r, o.background]),
      [T, D] = h(!1),
      [O, k] = h(),
      A = u(() => {
        r &&
          (T
            ? l(() => {
                D(!0);
              })
            : He.read(() => {
                if (!y.current) return;
                let e = getComputedStyle(y.current),
                  t =
                    y.current.getAttribute(`data-border`) === `true`
                      ? getComputedStyle(y.current, `::after`)
                      : void 0,
                  n = y.current.offsetWidth ?? 1,
                  i = y.current.offsetHeight ?? 1,
                  a = Yg(y) || p ? { duration: 0 } : r.transition;
                l(() => {
                  (k({
                    borderRadius: e.borderRadius,
                    aspectRatio: n / (i || 1),
                    borderTop: t?.borderTopWidth,
                    borderRight: t?.borderRightWidth,
                    borderBottom: t?.borderBottomWidth,
                    borderLeft: t?.borderLeftWidth,
                    borderStyle: t?.borderStyle,
                    borderColor: t?.borderColor,
                    transition: a,
                    imageRendering: e.imageRendering,
                    filter: e.filter,
                  }),
                    D(!0),
                    m?.());
                });
              }));
      }, [r, T, y, m, p]),
      j = O?.aspectRatio ?? 1,
      M = bh(() => {
        if (!r || !x?.src) return;
        let e = b.current?.[x.src];
        if (e) return e;
        let t = Vg(j, r.maxWidth, Kg(r), Gg(r)),
          n = Hg(x, { width: t, height: t * j });
        return ((b.current = { [x.src]: n }), n);
      }),
      ee = u(
        async (e) => {
          (a?.(e), !T && r && x && (await M(), A()));
        },
        [a, A, T, x, r, M]
      ),
      P = u((e) => {
        (e?.stopPropagation(),
          l(() => {
            D(!1);
          }));
      }, []);
    (Bg(T, P),
      N(() => {
        if (!r) return;
        let e;
        function t() {
          e = setTimeout(() => {
            M();
          }, 50);
        }
        function n() {
          clearTimeout(e);
        }
        let i = y.current;
        return (
          i?.addEventListener(`mouseenter`, t),
          i?.addEventListener(`mouseleave`, n),
          i?.addEventListener(`pointerdown`, M),
          () => {
            (n(),
              i?.removeEventListener(`mouseenter`, t),
              i?.removeEventListener(`mouseleave`, n),
              i?.removeEventListener(`pointerdown`, M));
          }
        );
      }, [M, y, r]));
    let te = n(),
      ne = O?.transition ?? o.transition ?? c.transition,
      re = O?.borderRadius,
      F = O?.imageRendering,
      ie = O?.filter,
      ae = O?.borderTop,
      oe = O?.borderRight,
      se = O?.borderBottom,
      ce = O?.borderLeft,
      le = O?.borderStyle,
      ue = O?.borderColor,
      de = !!(ae || oe || se || ce || le || ue),
      fe = de
        ? {
            "--border-top-width": ae,
            "--border-right-width": oe,
            "--border-bottom-width": se,
            "--border-left-width": ce,
            "--border-style": le,
            "--border-color": ue,
          }
        : void 0,
      pe = { [zC]: o.id, [BC]: `` },
      me = Wg(r?.paddingTop, r?.padding),
      I = Wg(r?.paddingBottom, r?.padding),
      L = Wg(r?.paddingLeft, r?.padding),
      he = Wg(r?.paddingRight, r?.padding),
      ge = O?.borderRadius ? { ...o.style, borderRadius: O.borderRadius } : o.style,
      _e = T ? (o.layoutDependency ? `${o.layoutDependency}-open` : `open`) : o.layoutDependency,
      ve = p && T ? void 0 : (o.layoutId ?? (r ? te : void 0));
    return /* @__PURE__ */ w(v, {
      children: [
        /* @__PURE__ */ E(e, {
          ...o,
          style: ge,
          onClick: ee,
          layoutId: ve,
          ref: y,
          layoutDependency: _e,
          transition: ne,
        }),
        /* @__PURE__ */ E(Fe, {
          onExitComplete: () => {
            l(() => {
              (k(void 0), f?.start());
            });
          },
          children:
            T &&
            r &&
            x &&
            /* @__PURE__ */ E(
              d,
              {
                children: S(
                  /* @__PURE__ */ w(v, {
                    children: [
                      /* @__PURE__ */ E(R.div, {
                        ...pe,
                        className: i,
                        onClick: P,
                        style: {
                          position: `fixed`,
                          inset: 0,
                          zIndex: r.zIndex,
                          backgroundColor: r.backdrop ?? `transparent`,
                        },
                        transition: ne,
                        initial: KD,
                        animate: qD,
                        exit: KD,
                      }),
                      /* @__PURE__ */ E(R.div, {
                        ...pe,
                        className: i,
                        style: {
                          alignItems: `center`,
                          display: `flex`,
                          inset: `${me}px ${he}px ${I}px ${L}px`,
                          justifyContent: `center`,
                          pointerEvents: `none`,
                          position: `fixed`,
                          zIndex: r.zIndex,
                        },
                        children: /* @__PURE__ */ E(`div`, {
                          style: {
                            alignItems: `center`,
                            aspectRatio: j,
                            display: `flex`,
                            justifyContent: `center`,
                            maxHeight: `100%`,
                            position: `relative`,
                            width: `100%`,
                            maxWidth: r.maxWidth,
                          },
                          children: /* @__PURE__ */ E(R.div, {
                            layoutId: ve,
                            transition: ne,
                            onClick: A,
                            className: `framer-lightbox-container`,
                            "data-border": de,
                            style: {
                              aspectRatio: j,
                              borderRadius: re,
                              bottom: 0,
                              position: `absolute`,
                              top: 0,
                              userSelect: `none`,
                              imageRendering: F,
                              filter: ie,
                              ...fe,
                            },
                            children: /* @__PURE__ */ E(Ko, {
                              image: x,
                              alt: x.alt,
                              draggable: o.draggable,
                            }),
                          }),
                        }),
                      }),
                    ],
                  }),
                  Ug()
                ),
              },
              `backdrop`
            ),
        }),
      ],
    });
  });
}
function Zg(e) {
  let t = {};
  for (let n in e) (Ue(n) || Vb(n)) && (t[n] = e[n]);
  return t;
}
function Qg(e, t) {
  return XD && !t
    ? Document.parseHTMLUnsafe(e)
    : ((YD ??= new DOMParser()), YD.parseFromString(e, t ?? `text/html`));
}
function $g(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`)
    .replaceAll(`'`, `&#39;`);
}
function e_(e, t, n, r) {
  return e.replace(ZD, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) return e;
    let u = s || c,
      d = od(u.replace(/&amp;/gu, `&`));
    if (!d?.target) return e;
    let f = t(d.target);
    if (!Ph(f) || !Ph(n)) return e;
    let p = f.path,
      m = n.path;
    if (!p || !m) return e;
    let h = ` data-framer-page-link-target="${d.target}"`,
      g = On(f, d.element ?? void 0);
    g && (h += ` data-framer-page-link-element="${d.element}"`);
    let _ = cd(u);
    if (!_ || B(_)) return e;
    Td(n, _, r) && (h += ` data-framer-page-link-current`);
    let v = p,
      y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (
      (Object.keys(y).length > 0 && (v = v.replace($C, (e, t) => `` + y[t])),
      d.collectionItem?.pathVariables)
    ) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    return ((v = Ui(m, v)), i + o + `"${$g(v + (g ? `#${g}` : ``))}"` + h + l);
  });
}
function t_(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function n_(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function r_(e, t, n) {
  let r = _([]);
  t_(r.current, e) ||
    ((r.current = e),
    Kb.fontStore.loadFonts(e).then(({ newlyLoadedFontCount: e }) => {
      t && n.current && W.current() === W.canvas && e > 0 && Hs(n.current);
    }));
}
function i_() {
  return { current: null };
}
async function a_(e, t) {
  let n = e.current;
  if (n) return n;
  let r,
    i = new Promise((e, n) => {
      ((r = e), t.signal.addEventListener(`abort`, () => n()));
    });
  return (
    Object.defineProperty(e, "current", {
      get() {
        return n;
      },
      set(e) {
        ((n = e), e === null ? t.abort() : r(e));
      },
      configurable: !0,
    }),
    i
  );
}
function o_(e) {
  return e in tO;
}
function s_(e, t) {
  let n = {};
  for (let r in e) {
    if (!o_(r)) continue;
    let i = e[r],
      a = tO[r];
    $e(i) || $e(a) || (t && r !== `opacity`) || (n[r] = [i, a]);
  }
  return n;
}
function c_(e, t = `character`, n, r, i) {
  if (r) {
    let t = i_();
    return (n.add(t), /* @__PURE__ */ E(`span`, { ref: t, style: i, children: e }));
  }
  switch (t) {
    case `character`:
    case `line`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = e.length <= 12;
        return /* @__PURE__ */ w(
          d,
          {
            children: [
              /* @__PURE__ */ E(`span`, {
                style: { whiteSpace: o ? `nowrap` : `unset` },
                children: e.match(nO)?.map((e, t) => {
                  let r = i_();
                  return (
                    n.add(r),
                    /* @__PURE__ */ E(`span`, { ref: r, style: i, children: e }, e + t)
                  );
                }),
              }),
              a ? null : ` `,
            ],
          },
          e + t + a
        );
      });
    }
    case `word`: {
      let t = e.split(` `),
        r = t.length - 1;
      return t.map((e, t) => {
        let a = t === r,
          o = i_();
        return (
          n.add(o),
          /* @__PURE__ */ w(
            d,
            {
              children: [
                /* @__PURE__ */ E(`span`, { ref: o, style: i, children: e }),
                a ? null : ` `,
              ],
            },
            e + t + a
          )
        );
      });
    }
    default:
      return e;
  }
}
function l_(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      U(t);
  }
}
function u_(e) {
  let t = [];
  return (
    Xe(e.x) && t.push(`translateX(${e.x}px)`),
    Xe(e.y) && t.push(`translateY(${e.y}px)`),
    Xe(e.scale) && t.push(`scale(${e.scale})`),
    Xe(e.rotate) && t.push(`rotate(${e.rotate}deg)`),
    Xe(e.rotateX) && t.push(`rotateX(${e.rotateX}deg)`),
    Xe(e.rotateY) && t.push(`rotateY(${e.rotateY}deg)`),
    Xe(e.skewX) && t.push(`skewX(${e.skewX}deg)`),
    Xe(e.skewY) && t.push(`skewY(${e.skewY}deg)`),
    t.join(` `)
  );
}
function d_(e, t, n, r) {
  if (!n?.effect) return;
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          return !e || !t
            ? void 0
            : {
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : u_(n.effect),
              };
        default:
          return !e || !t
            ? { display: `inline-block` }
            : {
                display: `inline-block`,
                opacity: n.effect.opacity,
                filter: r ? void 0 : n.effect.filter,
                transform: r ? void 0 : u_(n.effect),
              };
      }
    default:
      U(i);
  }
}
function f_(e, t, n) {
  let r = Mo(() => /* @__PURE__ */ new Set()),
    i = Fo(),
    a = n || !i,
    o = ce(),
    s = _({ hasMounted: !1, hasAnimatedOnce: !1, isAnimating: !1, effect: e });
  s.current.effect = e;
  let c = e?.trigger ?? `onMount`,
    l = e?.target,
    u = e?.threshold;
  N(() => {
    if (!a || n) return;
    s.current.hasMounted = !0;
    function e() {
      let { effect: e } = s.current;
      if (
        !a ||
        !e ||
        (e?.repeat !== !0 && s.current.hasAnimatedOnce) ||
        (e?.type === `appear` && s.current.isAnimating)
      )
        return;
      Object.assign(s.current, { hasAnimatedOnce: !0, isAnimating: !0 });
      let t = e.type;
      switch (t) {
        case `appear`: {
          let { transition: t, startDelay: n, repeat: i, tokenization: a } = e,
            c = { current: void 0 };
          return (
            m_(
              a,
              e.effect,
              r,
              t,
              n,
              i,
              o,
              () => {
                Object.assign(s.current, { isAnimating: !1 });
              },
              c
            ),
            () => c.current?.()
          );
        }
        default:
          U(t);
      }
    }
    switch (c) {
      case `onMount`:
        e();
        return;
      case `onInView`: {
        let n = t?.current;
        return n ? Ge(n, e, { amount: u ?? 0 }) : void 0;
      }
      case `onScrollTarget`: {
        let t = l?.ref?.current;
        return t
          ? Ge(t, e, {
              amount: u ?? 0,
              root: document,
              margin: l?.offset ? `${l.offset}px 0px 0px 0px` : void 0,
            })
          : void 0;
      }
      default:
        U(c);
    }
  }, [a, r, n, t, l, u, c]);
  let d = !!e,
    f = e ? l_(e) : void 0;
  return C(
    () => ({
      getTokenizer: () => {
        if ((r.clear(), !d)) return;
        let { hasMounted: e, hasAnimatedOnce: t, effect: i } = s.current,
          c = d_(a, n || p_(e, t, i), s.current.effect, o);
        return {
          text: (e) => c_(e, f, r, o, c),
          props: (e) => {
            if (i?.tokenization !== `element`) return;
            let t = i_();
            return (r.add(t), { ref: t, style: { ...e, ...c } });
          },
        };
      },
      play: () => {
        let { effect: e } = s.current;
        if (!e) return;
        let t = e.type;
        switch (t) {
          case `appear`: {
            let { transition: t, startDelay: n } = e;
            m_(f, e.effect, r, t, n, !1, o);
            break;
          }
          default:
            U(t);
        }
      },
    }),
    [a, d, r, n, f]
  );
}
function p_(e, t, n) {
  return !(
    (e && n?.trigger === `onMount`) ||
    (t && !n?.repeat && (n?.trigger === `onInView` || n?.trigger === `onScrollTarget`))
  );
}
async function m_(e = `character`, t, n, r, i = 0, a = !1, o, s, c) {
  let l = s_(t, o),
    u = new AbortController();
  switch ((c && (c.current = () => u.abort()), e)) {
    case `character`:
    case `element`:
    case `word`: {
      let e = await h_(n, u);
      if (
        e === null ||
        (Pe(e, l, { ...r, restDelta: 0.001, delay: fe(r?.delay ?? 0, { startDelay: i }) }).then(
          () => s?.()
        ),
        !a || !c)
      )
        return;
      c.current = () => {
        let n = o ? { opacity: t.opacity } : t;
        Pe(e, n, { ...r, restDelta: 0.001, delay: fe(r?.delay ?? 0, { startDelay: i }) });
      };
      return;
    }
    case `line`: {
      try {
        for (let e of n) await a_(e, u);
      } catch {
        return;
      }
      let e;
      if (
        (He.read(() => {
          ((e = g_(n)),
            e.length !== 0 &&
              He.update(() => {
                let t = e.map((e, t) =>
                  Pe(e, l, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) })
                );
                Promise.all(t).then(() => s?.());
              }));
        }),
        !a || !c)
      )
        return;
      c.current = () => {
        if (e.length === 0) return;
        let n = o ? { opacity: t.opacity } : t;
        e.forEach((e, t) => {
          Pe(e, n, { ...r, restDelta: 0.001, delay: i + t * (r?.delay ?? 0) });
        });
      };
      return;
    }
    default:
      U(e);
  }
}
async function h_(e, t) {
  if (e.size === 0) return null;
  let n = [];
  for (let r of e)
    try {
      let e = await a_(r, t);
      e && n.push(e);
    } catch {
      return null;
    }
  return n;
}
function g_(e) {
  let t = [],
    n = [],
    r = null;
  for (let i of e) {
    if (!i.current) continue;
    let e = i.current.offsetTop,
      a = i.current.offsetHeight;
    (!a || r === null || e === r ? n.push(i.current) : (t.push(n), (n = [i.current])),
      a && (r = e));
  }
  return (t.push(n), t);
}
function __(e) {
  return e.type === d;
}
function v_(e) {
  return e.type === `br`;
}
function y_(e, t, n, r, i = {}, o, s = __(e) ? -1 : 0) {
  let c = m.toArray(e.props.children);
  $e(n) || (c = c.slice(0, 1));
  let l = !0;
  c = c.map((e) => {
    if (((!T(e) || !v_(e)) && (l = !1), T(e))) return y_(e, t, n, r, i, o, s + 1);
    let a = $e(n) ? e : n;
    return B(a) && o ? o.text(a) : a;
  });
  let { "data-preset-tag": u, ...d } = e.props;
  if (B(e.type) || he(e.type)) {
    let n = se(e.type) || e.type,
      a = u || n,
      f = B(a) ? t?.[a] : void 0;
    ((d.className = jl(`framer-text`, d.className, f)),
      o && s === 0 && !l && Object.assign(d, o.props(d.style)));
    let p = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`,
      h = t?.anchor;
    if (p && h) {
      let e = b_(c, i);
      d.id = e;
      let t = jl(`framer-text`, h),
        n = /* @__PURE__ */ E(`a`, { href: `#${e}`, className: t, children: c });
      ((d.style = { ...d.style, scrollMarginTop: r }), (c = [n]));
    }
    a === `ol` &&
      (d.style = {
        ...d.style,
        [$t]: S_(d.start ?? 1, m.count(d.children), d.style?.[`--list-style-type`] ?? ``),
      });
  }
  return a(e, d, ...c);
}
function b_(e, t) {
  let n = Oi(e.map(x_).join(``)),
    r = t[n] ?? 0;
  return (r > 0 && (n += `-${r}`), (t[n] = r + 1), n);
}
function x_(e) {
  return B(e) || Xe(e)
    ? e.toString()
    : T(e)
      ? x_(e.props.children)
      : Array.isArray(e)
        ? e.map(x_).join(``)
        : ``;
}
function S_(e, t, n) {
  return xt(Number(e) || 1, t, n);
}
function C_(e) {
  let t = (e * Math.PI) / 180,
    n = { x: -Math.sin(t) * 100, y: Math.cos(t) * 100 },
    r = Wa(n.x, n.y),
    i = Qb(Wa(0.5, 0.5), r),
    a = Z.points({ x: 0, y: 0, width: 1, height: 1 }),
    o = a
      .map((e) => ({ point: e, distance: Wa.distance(r, e) }))
      .sort((e, t) => e.distance - t.distance),
    s = o[0]?.point,
    c = o[1]?.point;
  H(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter((e) => !Wa.isEqual(e, s) && !Wa.isEqual(e, c));
  H(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = Qb.intersection(i, Qb(s, c)),
    f = Qb.intersection(i, Qb(l, u));
  return (H(d && f, `linearGradientLine: Must have a start and end point.`), Qb(d, f));
}
function w_(e, t) {
  let n = C_(e.angle),
    r = Zs(e),
    i = r[0]?.position ?? 0,
    a = r[r.length - 1]?.position ?? 1,
    o = Qb.pointAtPercentDistance(n, i),
    s = Qb.pointAtPercentDistance(n, a),
    c = We([i, a], [0, 1]);
  return {
    id: `id${t}g${Ax.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map((t) => ({ color: t.value, alpha: e.alpha, position: c(t.position) })),
  };
}
function T_(e, t) {
  return {
    id: `id${t}g${Mx.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: Zs(e).map((t) => ({ color: t.value, alpha: e.alpha, position: t.position })),
  };
}
function E_(e) {
  if (!B(e) || e.charAt(e.length - 1) !== `%`) return !1;
  let t = e.slice(0, -1);
  return Xe(parseFloat(t));
}
function D_(e) {
  let t = e.slice(0, -1),
    n = parseFloat(t);
  return Xe(n) ? n : 50;
}
function O_(e) {
  return E_(e) ? D_(e) / 100 : e === `left` ? 0 : e === `right` ? 1 : 0.5;
}
function k_(e) {
  return E_(e) ? D_(e) / 100 : e === `top` ? 0 : e === `bottom` ? 1 : 0.5;
}
function A_(e, t, n, r) {
  if (((e = sb.get(e, `#09F`)), !Zb.isImageObject(e) || !e.pixelWidth || !e.pixelHeight)) return;
  let i = e.pixelWidth,
    a = e.pixelHeight,
    o,
    { fit: s } = e,
    c = 1,
    l = 1,
    u = 0,
    d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1,
      f = 1,
      p = i / a,
      m = t.height * p,
      h = t.width / p,
      g = m / t.width,
      _ = h / t.height;
    if (s === `tile`) {
      ((e.backgroundSize ??= 1),
        (c = Math.round(e.backgroundSize * (i / 2))),
        (l = Math.round(e.backgroundSize * (a / 2))));
      let n = t.x ?? 0,
        s = t.y ?? 0,
        f = 0,
        p = 0;
      (r && ((f = n), (p = s)),
        (u = (t.width - c) * O_(e.positionX) + f),
        (d = (t.height - l) * k_(e.positionY) + p),
        (o = `translate(${u + n}, ${d + s})`));
    } else
      ((s === `fill` || !s ? _ > g : _ < g)
        ? ((f = _), (d = (1 - _) * k_(e.positionY)))
        : ((n = g), (u = (1 - g) * O_(e.positionX))),
        (o = `translate(${u}, ${d}) scale(${n}, ${f})`));
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d,
  };
}
function j_(e) {
  return e.startsWith(`data:${uO}`);
}
function M_(e, t) {
  if (/^\w+:/u.test(e) && !j_(e)) return e;
  t = typeof t == `number` ? (t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096) : void 0;
  let n = W.current() === W.export;
  return Kb.assetResolver(e, { pixelSize: t, isExport: n }) ?? ``;
}
function N_(e, t) {
  return (N(() => gO.subscribeToTemplate(e), [e]), gO.template(e, t));
}
function P_(e) {
  try {
    let t = Qg(e).getElementsByTagName(`svg`)[0];
    if (!t) throw Error(`no svg element found`);
    return t;
  } catch {
    return;
  }
}
function F_(e, t) {
  L_(e, I_(t));
}
function I_(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function L_(e, t) {
  (R_(e, t),
    Array.from(e.children).forEach((e) => {
      L_(e, t);
    }));
}
function R_(e, t) {
  e.getAttributeNames().forEach((n) => {
    let r = e.getAttribute(n);
    if (!r) return;
    if ((n === `id` && e.setAttribute(n, `${t}_${r}`), n === `href` || n === `xlink:href`)) {
      let [i, a] = r.split(`#`);
      if (i) return;
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function z_(e) {
  if (!e) return;
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== void 0 && t?.[2] !== void 0 && !t[2]?.startsWith(`%`))
    return Math.round(parseFloat(t[1]) * (_O[t[2]] || 1));
}
function B_(e) {
  let t = z_(e.getAttribute(`width`)),
    n = z_(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0 || n <= 0))
    return { width: t, height: n };
}
function V_(e) {
  return e.indexOf(`image`) >= 0;
}
function H_(e) {
  return e.indexOf(`var(--`) >= 0;
}
function U_(e) {
  return !!(
    e.borderRadius ||
    e.borderBottomLeftRadius ||
    e.borderBottomRightRadius ||
    e.borderTopLeftRadius ||
    e.borderTopRightRadius
  );
}
function W_(e, t) {
  let n = e.current;
  if (!n) return;
  let r = t.providedWindow ?? Pt,
    i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) return;
  if (!i.getAttribute(`viewBox`)) {
    let e = gO.getViewBox(t.svg);
    e && i.setAttribute(`viewBox`, e);
  }
  let { withExternalLayout: a, parentSize: o } = t;
  if (!a && us(t) && o !== 1 && o !== 2) return;
  let { intrinsicWidth: s, intrinsicHeight: c, _constraints: l } = t;
  (i.viewBox?.baseVal?.width === 0 &&
    i.viewBox?.baseVal?.height === 0 &&
    q(s) &&
    q(c) &&
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`),
    l?.aspectRatio
      ? i.setAttribute(`preserveAspectRatio`, ``)
      : i.setAttribute(`preserveAspectRatio`, `none`),
    i.setAttribute(`width`, `100%`),
    i.setAttribute(`height`, `100%`));
}
function G_({ height: e, width: t, isCarouselControl: n, children: r }) {
  let i = K_();
  if (n) return null;
  if (!i || !r) return r;
  let { props: a } = i;
  return /* @__PURE__ */ E(R.li, {
    ...a,
    style: { ...a.style, width: t ?? `fit-content`, height: e ?? `fit-content` },
    children: r,
  });
}
function K_() {
  try {
    return rg();
  } catch {
    return;
  }
}
function q_(e) {
  return e > SO ? `lazy` : void 0;
}
function J_(e, t, n) {
  let r = Z_(t);
  (!n?.supportsExplicitInterCodegen &&
    !r.some((e) => e.explicitInter === !1) &&
    r.push({ explicitInter: !1, fonts: [] }),
    Object.assign(e, { fonts: r }));
}
function Y_(e) {
  return e ? (e.fonts ?? _a()) : _a();
}
function X_(e) {
  return e.length === 0 ? [{ explicitInter: !1, fonts: [] }] : Z_(e);
}
function Z_(e) {
  let t = { explicitInter: !1, fonts: [] },
    n = [];
  for (let r of e)
    Q_(r)
      ? n.push({ explicitInter: r.explicitInter, fonts: r.fonts.map($_) })
      : t.fonts.push($_(r));
  return (t.fonts.length > 0 && n.push(t), n);
}
function Q_(e) {
  return wO in e;
}
function $_(e) {
  let t = ev(e) || tv(e) ? e : nv(e);
  return tv(t) ? t : rv(t);
}
function ev(e) {
  return `source` in e;
}
function tv(e) {
  return `cssFamilyName` in e;
}
function nv(e) {
  let t;
  return (
    (t = e.url.startsWith(`https://fonts.gstatic.com/s/`)
      ? `google`
      : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`)
        ? `fontshare`
        : `custom`),
    { ...e, source: t }
  );
}
function rv(e) {
  let { family: t, ...n } = e,
    r = e.variationAxes && e.source !== `custom` ? `${t} ${CO}` : t;
  return { ...n, uiFamilyName: t, cssFamilyName: r };
}
function iv(e, t) {
  let n = `${e}-start`;
  (performance.mark(n), t());
  let r = `${e}-end`;
  (performance.mark(r), performance.measure(e, n, r));
}
function av(e, t) {
  let n = oy({ batch: !0, priority: t.priority, signal: t.signal });
  return n ? n.then(e) : e();
}
async function ov(e, t) {
  let n = [],
    r = !0;
  for (let i of e) {
    if (!r) {
      let e = oy({ batch: !0, priority: t.priority, signal: t.signal });
      e && (await e);
    }
    r = !1;
    try {
      let e = i();
      n.push(
        Promise.resolve(e).then(
          (e) => ({ status: `fulfilled`, value: e }),
          (e) => ({ status: `rejected`, reason: e })
        )
      );
    } catch (e) {
      n.push(Promise.resolve({ status: `rejected`, reason: e }));
    }
  }
  return Promise.all(n);
}
function sv(e) {
  return e.loader;
}
function cv(e, t, n) {
  let r = sv(e);
  return r ? r.load(t, n) : Promise.resolve(void 0);
}
var lv,
  uv,
  dv,
  fv,
  pv,
  mv,
  hv,
  gv,
  _v,
  vv,
  yv,
  bv,
  xv,
  Sv,
  Cv,
  wv,
  Tv,
  Ev,
  Dv,
  Ov,
  kv,
  Av,
  jv,
  Mv,
  Nv,
  Pv,
  Fv,
  Iv,
  Lv,
  Rv,
  zv,
  Bv,
  Vv,
  Hv,
  Uv,
  Wv,
  Gv,
  Kv,
  qv,
  Jv,
  Yv,
  Xv,
  Zv,
  Qv,
  $v,
  ey,
  ty,
  ny,
  ry,
  iy,
  ay,
  oy,
  sy,
  cy,
  ly,
  uy,
  dy,
  fy,
  py,
  my,
  hy,
  gy,
  _y,
  vy,
  yy,
  by,
  xy,
  Sy,
  Cy,
  wy,
  Ty,
  Ey,
  Dy,
  Oy,
  ky,
  Ay,
  jy,
  My,
  Ny,
  Py,
  Fy,
  Iy,
  Ly,
  Ry,
  zy,
  By,
  Vy,
  Hy,
  Uy,
  Wy,
  Gy,
  Ky,
  qy,
  Jy,
  Yy,
  Xy,
  Zy,
  Qy,
  $y,
  eb,
  tb,
  nb,
  rb,
  ib,
  ab,
  ob,
  sb,
  cb,
  lb,
  ub,
  db,
  fb,
  pb,
  mb,
  hb,
  gb,
  _b,
  vb,
  yb,
  bb,
  xb,
  X,
  Sb,
  Cb,
  wb,
  Tb,
  Eb,
  Db,
  Ob,
  kb,
  Ab,
  jb,
  Mb,
  Nb,
  Pb,
  Fb,
  Ib,
  Lb,
  Rb,
  zb,
  Bb,
  Vb,
  Hb,
  Ub,
  Wb,
  Gb,
  Kb,
  qb,
  Jb,
  Yb,
  Xb,
  Zb,
  Qb,
  Z,
  $b,
  ex,
  tx,
  nx,
  rx,
  ix,
  ax,
  ox,
  sx,
  cx,
  lx,
  ux,
  dx,
  fx,
  px,
  mx,
  hx,
  gx,
  _x,
  vx,
  yx,
  bx,
  xx,
  Sx,
  Cx,
  wx,
  Tx,
  Ex,
  Dx,
  Ox,
  kx,
  Ax,
  jx,
  Mx,
  Nx,
  Px,
  Fx,
  Ix,
  Lx,
  Rx,
  zx,
  Bx,
  Vx,
  Hx,
  Ux,
  Wx,
  Gx,
  Kx,
  qx,
  Jx,
  Yx,
  Xx,
  Zx,
  Qx,
  $x,
  eS,
  tS,
  nS,
  rS,
  iS,
  aS,
  oS,
  sS,
  cS,
  lS,
  uS,
  dS,
  fS,
  pS,
  mS,
  hS,
  gS,
  _S,
  vS,
  yS,
  bS,
  xS,
  SS,
  CS,
  wS,
  TS,
  ES,
  DS,
  OS,
  kS,
  AS,
  jS,
  MS,
  NS,
  PS,
  FS,
  IS,
  LS,
  RS,
  zS,
  BS,
  VS,
  HS,
  US,
  WS,
  GS,
  KS,
  qS,
  JS,
  YS,
  XS,
  ZS,
  QS,
  $S,
  eC,
  tC,
  nC,
  rC,
  iC,
  aC,
  oC,
  sC,
  cC,
  lC,
  uC,
  dC,
  fC,
  pC,
  mC,
  hC,
  gC,
  _C,
  vC,
  yC,
  bC,
  xC,
  SC,
  CC,
  wC,
  TC,
  EC,
  DC,
  OC,
  kC,
  AC,
  jC,
  MC,
  NC,
  PC,
  FC,
  IC,
  LC,
  RC,
  zC,
  BC,
  VC,
  HC,
  UC,
  WC,
  GC,
  KC,
  qC,
  JC,
  YC,
  XC,
  ZC,
  QC,
  $C,
  ew,
  tw,
  nw,
  rw,
  iw,
  aw,
  ow,
  sw,
  cw,
  lw,
  uw,
  dw,
  fw,
  pw,
  mw,
  hw,
  gw,
  _w,
  vw,
  yw,
  bw,
  xw,
  Sw,
  Cw,
  ww,
  Tw,
  Ew,
  Dw,
  Ow,
  kw,
  Aw,
  jw,
  Mw,
  Nw,
  Pw,
  Fw,
  Iw,
  Lw,
  Rw,
  zw,
  Bw,
  Vw,
  Hw,
  Uw,
  Ww,
  Gw,
  Kw,
  qw,
  Jw,
  Yw,
  Xw,
  Zw,
  Qw,
  $w,
  eT,
  tT,
  nT,
  rT,
  iT,
  aT,
  oT,
  sT,
  cT,
  lT,
  uT,
  dT,
  fT,
  pT,
  mT,
  hT,
  gT,
  _T,
  vT,
  yT,
  bT,
  xT,
  ST,
  CT,
  wT,
  Q,
  TT,
  ET,
  DT,
  OT,
  kT,
  AT,
  jT,
  MT,
  $,
  NT,
  PT,
  FT,
  IT,
  LT,
  RT,
  zT,
  BT,
  VT,
  HT,
  UT,
  WT,
  GT,
  KT,
  qT,
  JT,
  YT,
  XT,
  ZT,
  QT,
  $T,
  eE,
  tE,
  nE,
  rE,
  iE,
  aE,
  oE,
  sE,
  cE,
  lE,
  uE,
  dE,
  fE,
  pE,
  mE,
  hE,
  gE,
  _E,
  vE,
  yE,
  bE,
  xE,
  SE,
  CE,
  wE,
  TE,
  EE,
  DE,
  OE,
  kE,
  AE,
  jE,
  ME,
  NE,
  PE,
  FE,
  IE,
  LE,
  RE,
  zE,
  BE,
  VE,
  HE,
  UE,
  WE,
  GE,
  KE,
  qE,
  JE,
  YE,
  XE,
  ZE,
  QE,
  $E,
  eD,
  tD,
  nD,
  rD,
  iD,
  aD,
  oD,
  sD,
  cD,
  lD,
  uD,
  dD,
  fD,
  pD,
  mD,
  hD,
  gD,
  _D,
  vD,
  yD,
  bD,
  xD,
  SD,
  CD,
  wD,
  TD,
  ED,
  DD,
  OD,
  kD,
  AD,
  jD,
  MD,
  ND,
  PD,
  FD,
  ID,
  LD,
  RD,
  zD,
  BD,
  VD,
  HD,
  UD,
  WD,
  GD,
  KD,
  qD,
  JD,
  YD,
  XD,
  ZD,
  QD,
  $D,
  eO,
  tO,
  nO,
  rO,
  iO,
  aO,
  oO,
  sO,
  cO,
  lO,
  uO,
  dO,
  fO,
  pO,
  mO,
  hO,
  gO,
  _O,
  vO,
  yO,
  bO,
  xO,
  SO,
  CO,
  wO;
function TO() {
  return (TO = e(() => {
    (o(),
      Ce(),
      tn(),
      j(),
      O(),
      g(),
      (lv = /* @__PURE__ */ new Map()),
      (uv = /* @__PURE__ */ new Map()),
      (dv = /* @__PURE__ */ new Set()),
      (fv = `:`),
      (pv = Dt ? void 0 : /* @__PURE__ */ new Set()),
      (mv = `preload`),
      (hv = Object.keys),
      (gv = `equals`),
      (_v = /* @__PURE__ */ M.createContext({})),
      (vv = /* @__PURE__ */ M.createContext({})),
      (yv = []),
      (bv = `default`),
      (xv = { Pending: `pending`, Fulfilled: `fulfilled`, Rejected: `rejected` }),
      (Sv = class e {
        resolver;
        cacheHash;
        static is(t) {
          return t instanceof e;
        }
        promiseState = xv.Pending;
        preloadPromise;
        value;
        reason;
        get status() {
          return (this.preload(), this.state);
        }
        get state() {
          return this.promiseState;
        }
        constructor(e, t) {
          ((this.resolver = e), (this.cacheHash = t), t !== void 0 && rn(t, e));
        }
        then(e, t) {
          return this.promiseState === xv.Fulfilled
            ? Promise.resolve(this.value).then(e, t)
            : this.promiseState === xv.Rejected
              ? Promise.reject(this.reason).then(e, t)
              : this.readAsync().then(e, t);
        }
        preload() {
          if (this.promiseState !== xv.Pending) return;
          if (this.preloadPromise) return this.preloadPromise;
          this.cacheHash !== void 0 && pv !== void 0 && pv.add(this.cacheHash);
          let e = (e) => {
              ((this.promiseState = xv.Fulfilled), (this.value = e));
            },
            t = (e) => {
              ((this.promiseState = xv.Rejected), (this.reason = e));
            },
            n;
          try {
            n = this.cacheHash && lv.has(this.cacheHash) ? lv.get(this.cacheHash) : this.resolver();
          } catch (e) {
            t(e);
            return;
          }
          if (!at(n)) {
            e(n);
            return;
          }
          let r = n.then(e, t);
          return ((this.preloadPromise = r), r);
        }
        read = () => {
          if (this.promiseState === xv.Fulfilled) return this.value;
          throw this.promiseState === xv.Rejected
            ? this.reason
            : Error(`Need to call preload() before read()`);
        };
        async readAsync() {
          return this.readMaybeAsync();
        }
        readMaybeAsync() {
          let e = this.preload();
          return e ? e.then(this.read) : this.read();
        }
        use() {
          let e = this.preload();
          if (e) throw e;
          return this.read();
        }
      }),
      (Cv = 2 ** 32 - 1),
      (wv = Cv - 1),
      (Tv = typeof Uint8Array.fromBase64 == `function`),
      (Ev = typeof process == `object` && process.versions?.node !== void 0),
      (Dv = Tv ? Mn : Ev ? Nn : Pn),
      (Ov = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, `byteLength`).get),
      (kv =
        typeof SharedArrayBuffer > `u`
          ? void 0
          : Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, `byteLength`).get),
      (Av = /* @__PURE__ */ Object.freeze({
        fromPrimitive: (e) => e,
        fromISOString: (e) => new Date(e),
        fromStringValue: (e, t) =>
          e === `URL`
            ? new URL(t)
            : e === `URLSearchParams`
              ? new URLSearchParams(t)
              : Temporal[e.slice(9)].from(t),
        fromArrayBuffer: (e) => e,
        fromRegExpInfo: (e, t) => new RegExp(e, t),
        fromViewInfo: (e, t, n, r) => {
          try {
            Ov.call(t);
          } catch (e) {
            if (!kv) throw e;
            kv.call(t);
          }
          let i = globalThis[e];
          return n === void 0 ? new i(t) : new i(t, n, r);
        },
        box: (e) => Object(e),
        createArray: (e) => Array(e),
        createSparseArray: (e) => {
          let t = [];
          return ((t[wv] = void 0), delete t[wv], (t.length = e), t);
        },
        createObject: () => ({}),
        createNullPrototypeObject: () => Object.create(null),
        createSet: () => /* @__PURE__ */ new Set(),
        createMap: () => /* @__PURE__ */ new Map(),
        set: (e, t, n) => {
          e[t] = n;
        },
        addValue: (e, t) => {
          e.add(t);
        },
        addEntry: (e, t, n) => {
          e.set(t, n);
        },
      })),
      (jv = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u),
      (Mv = { QueryCache: 0, CollectionUtilsCache: 1 }),
      (Pv = class {
        payload = Hn();
        isEmpty = !0;
        set(e, t, n) {
          (this.payload[e].set(t, n), (this.isEmpty = !1));
        }
        has(e, t) {
          return this.payload[e].has(t);
        }
        get(e, t) {
          return this.payload[e].get(t);
        }
        getPayload() {
          return this.isEmpty ? void 0 : this.payload;
        }
        clear() {
          for (let e of Object.values(this.payload)) e.clear();
          this.isEmpty = !0;
        }
      }),
      (Fv = Dt ? void 0 : new Pv()),
      (Iv = Mv.CollectionUtilsCache),
      (Lv = /* @__PURE__ */ new WeakMap()),
      (Rv = /* @__PURE__ */ k(void 0)),
      (zv = class {
        collectionId;
        module;
        cacheMap = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.collectionId = t),
            (this.module = new Sv(async () => {
              try {
                let t = await e();
                return (H(t, `Couldn't find CollectionUtils`), t);
              } catch (e) {
                console.error(st(`Failed to import collection module.`, e));
                return;
              }
            })));
        }
        callUtilsMethod(e, t, n) {
          let r = qn(n),
            i = Jn(e, this.collectionId, r, t);
          if (this.cacheMap.has(i)) {
            let e = this.cacheMap.get(i)?.readMaybeAsync();
            if (Fv !== void 0) {
              if (at(e)) return e.then((e) => (Fv.set(Iv, i, e), e));
              Fv.set(Iv, i, e);
            }
            return e;
          }
          if (Gn(Iv, i)) {
            let e = Kn(Iv, i);
            return (this.cacheMap.set(i, new Sv(() => e)), e);
          }
          let a = this.module.readMaybeAsync(),
            o = at(a),
            s;
          try {
            s = o ? a.then((r) => r?.[e]?.(t, n)) : a?.[e]?.(t, n);
          } catch (e) {
            (console.error(st(`Failed to call CollectionUtils method.`, e)), (s = void 0));
          }
          if (s === void 0) {
            (Fv !== void 0 && Fv.set(Iv, i, s), this.cacheMap.set(i, s));
            return;
          }
          let c = new Sv(async () => {
            try {
              let e = at(s) ? await s : s;
              return (Fv !== void 0 && Fv.set(Iv, i, e), e);
            } catch (e) {
              console.error(st(`Failed to call CollectionUtils method.`, e));
              return;
            }
          });
          return (this.cacheMap.set(i, c), c.readMaybeAsync());
        }
        getSlugByRecordId(e, t) {
          return this.callUtilsMethod(`getSlugByRecordId`, e, t);
        }
        getRecordIdBySlug(e, t) {
          return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
        }
        getContentLocaleIdByRecordId(e, t) {
          return this.callUtilsMethod(`getContentLocaleIdByRecordId`, e, t);
        }
      }),
      (Bv = /Mac/u),
      (Vv = /iPhone|iPod|iPad/iu),
      (Hv = /MacIntel/iu),
      (Uv = /Edg\//u),
      (Wv = /Chrome/u),
      (Gv = /Google Inc/u),
      (Kv = /Safari/u),
      (qv = /Apple Computer/u),
      (Jv = /Firefox\/\d+\.\d+$/u),
      (Yv = /Version\/([\d.]+)/u),
      (Xv = /FramerX/u),
      (Zv = /tablet|iPad|Nexus 9/iu),
      (Qv = /mobi/iu),
      ($v = 1e3 / 60),
      (ey = 40),
      (ty = 500),
      (ny = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (ry = /* @__PURE__ */ Promise.resolve()),
      (iy = 100),
      (ay = (e) => {
        He.read(e, !1, !0);
      }),
      (oy = /* @__PURE__ */ br(ay)),
      (sy = `framer_variant`),
      (cy = /* @__PURE__ */ RegExp(`:([a-z]\\w*)`, `gi`)),
      (ly = async () => {}),
      (uy = { contentLocale: null, activeLocale: null, locales: [], setLocale: ly }),
      (dy = /* @__PURE__ */ (() => {
        let e = M.createContext(uy);
        return ((e.displayName = `LocaleInfoContext`), e);
      })()),
      (fy = /* @__PURE__ */ (() => {
        let e = M.createContext(`ltr`);
        return ((e.displayName = `LayoutDirectionContext`), e);
      })()),
      (py = !Ot),
      (my = !1),
      (hy = /* @__PURE__ */ M.createContext({ global: void 0, routes: {} })),
      (gy = 10),
      (_y = 1e4),
      (vy = (e) => `--view-transition-${e}`),
      (yy = {
        makeKeyframe: (e, t, n) => {
          let r = 0;
          return (
            ((n === `exit` && e.angularDirection === `clockwise` && t === `start`) ||
              (n === `exit` && e.angularDirection === `counter-clockwise` && t === `end`) ||
              (n === `enter` && e.angularDirection === `counter-clockwise` && t === `start`) ||
              (n === `enter` && e.angularDirection === `clockwise` && t === `end`)) &&
              (r = (e.sweepAngle / 360) * 100),
            `${vy(`conic-offset`)}: ${r}%;`
          );
        },
        makeStyles: (e, t) => {
          let n = `var(${vy(`conic-offset`)})`,
            r =
              (t === `exit` && e.angularDirection === `clockwise`) ||
              (t === `enter` && e.angularDirection === `counter-clockwise`),
            i = r ? `transparent` : `black`,
            a = r ? `black` : `transparent`,
            o = `conic-gradient(from `;
          return (
            (o += `${e.angle}deg at ${e.x} ${e.y}, `),
            (o += `${i} 0%, ${i} ${n}, `),
            (o += `${a} ${n}, ${a} 100%)`),
            `mask-image: ${o}; -webkit-mask-image: ${o};`
          );
        },
        makePropertyRules: () => `
        @property ${vy(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `,
      }),
      (by = {
        circle: {
          makeKeyframe: (e, t) => `${vy(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
          makeStyles: (e) => {
            let t = `calc(100% * ${`var(${vy(`circle-progress`)})`})`,
              n = `radial-gradient(circle ${qr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
            return `mask-image: ${n}; -webkit-mask-image: ${n};`;
          },
          makePropertyRules: () => `
        @property ${vy(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `,
        },
        conic: yy,
        inset: {
          makeKeyframe: (e, t) =>
            t === `start`
              ? `clip-path: inset(${e.y} ${Kr(e.x)} ${Kr(e.y)} ${e.x} round ${e.round}px);`
              : `clip-path: inset(0 round 0);`,
        },
        blinds: {
          makeKeyframe: (e, t, n) => {
            let [, r] = Wr(e.width),
              i = `0${r}`;
            return (
              ((t === `start` && n === `exit`) || (t === `end` && n === `enter`)) && (i = e.width),
              `${vy(`blinds-width`)}: ${i};`
            );
          },
          makeStyles: (e, t) => {
            let n = `var(${vy(`blinds-width`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `repeating-linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} 0px, ${r} ${n}, `),
              (a += `${i} ${n}, ${i} ${e.width})`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${vy(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `,
        },
        wipe: {
          makeKeyframe: (e, t, n) => {
            let r = +((t === `start` && n === `exit`) || (t === `end` && n === `enter`));
            return `${vy(`wipe-offset`)}: ${r};`;
          },
          makeStyles: (e, t) => {
            let n = `var(${vy(`wipe-offset`)})`,
              r = t === `exit` ? `transparent` : `black`,
              i = t === `exit` ? `black` : `transparent`,
              a = `linear-gradient(`;
            return (
              (a += e.angle + 90 + `deg, `),
              (a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `),
              (a += `${i} calc(calc(100% + ${e.width}) * ${n}))`),
              `mask-image: ${a}; -webkit-mask-image: ${a};`
            );
          },
          makePropertyRules: () => `
            @property ${vy(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `,
        },
      }),
      (xy = {
        opacity: 1,
        x: `0px`,
        y: `0px`,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
      }),
      (Sy = `view-transition-styles`),
      (Cy = {
        x: `0px`,
        y: `0px`,
        scale: 1,
        opacity: 1,
        rotate3d: !1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        mask: void 0,
        transition: {
          type: `tween`,
          delay: 0,
          duration: 0.2,
          ease: [0.27, 0, 0.51, 1],
          stiffness: 400,
          damping: 30,
          mass: 1,
        },
      }),
      (wy = () => {}),
      (Ey = () => {
        let e = document.title;
        e &&
          (document.ariaNotify
            ? document.ariaNotify(e, { priority: `high` })
            : (Ty ||
                ((Ty = document.createElement(`div`)),
                Ty.setAttribute(`aria-live`, `assertive`),
                Ty.setAttribute(`aria-atomic`, `true`),
                (Ty.style.position = `absolute`),
                (Ty.style.transform = `scale(0)`),
                document.body.append(Ty)),
              setTimeout(() => {
                Ty.textContent = e;
              }, 60)));
      }),
      (Oy =
        Dt &&
        typeof f.navigation?.back == `function` &&
        !(
          /* @__PURE__ */ (() => {
            if (s === void 0) return !1;
            let e = s.userAgent,
              t = e.indexOf(`Chrome/`),
              n = +e.slice(t + 7, e.indexOf(`.`, t));
            return n > 101 && n < 128;
          })()
        ) &&
        !ar()),
      (ky = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu),
      (Ay = /* @__PURE__ */ M.createContext(null)),
      (jy = /* @__PURE__ */ (() => {
        let e = k(`preview`);
        return ((e.displayName = `RenderTargetEnvironmentContext`), e);
      })()),
      (My = typeof document < `u` ? i : N),
      (Ny = /* @__PURE__ */ new Set()),
      (Py = /* @__PURE__ */ (() => {
        let e = k({ urlSearchParams: new URLSearchParams(), replaceSearchParams: async () => {} });
        return ((e.displayName = `URLSearchParamsContext`), e);
      })()),
      (Fy = 46),
      (Iy = 47),
      (Ly = (e, t) => e.charCodeAt(t)),
      (Ry = (e, t) => e.lastIndexOf(t)),
      (zy = (e, t, n) => e.slice(t, n)),
      (By = `/`),
      (Vy = (e) => e === Iy),
      (Hy = /* @__PURE__ */ new Set([`/404.html`, `/404`, `/404/`])),
      (Uy = `__f_replay`),
      (Wy = `__f_replay_ignore`),
      (Gy = `data-framer-form-hydrated`),
      (Ky = `data-framer-form-pending-submit`),
      (qy = () => Dt),
      (Jy =
        /* @__PURE__ */ `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(
          `.`
        )),
      (Yy = (e) => {
        e.target?.closest?.(`#main`) &&
          (ra(e) ||
            (e.stopPropagation(), performance.mark(`framer-react-event-handling-prevented`)));
      }),
      (Xy = !1),
      (Zy = class {
        markRenderStart = ca(() => {
          performance.mark(`framer-hydration-start`);
        });
        markRenderEnd = ca(() => {
          (performance.mark(`framer-hydration-render-end`),
            la(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`));
        });
        markUseInsertionEffectsStart = ca(() => {
          performance.mark(`framer-hydration-insertion-effects-start`);
        });
        markUseInsertionEffectRouterStart = ca(() => {
          performance.mark(`framer-hydration-router-insertion-effect`);
        });
        markUseInsertionEffectsEnd = ca(() => {
          (performance.mark(`framer-hydration-insertion-effects-end`),
            la(
              `framer-hydration-insertion-effects`,
              `framer-hydration-insertion-effects-start`,
              `framer-hydration-insertion-effects-end`
            ));
        });
        markUseLayoutEffectsStart = ca(() => {
          performance.mark(`framer-hydration-layout-effects-start`);
        });
        markRouterUseLayoutEffectStart = ca(() => {
          performance.mark(`framer-hydration-router-layout-effect`);
        });
        markUseLayoutEffectsEnd = ca(() => {
          (performance.mark(`framer-hydration-layout-effects-end`),
            la(
              `framer-hydration-layout-effects`,
              `framer-hydration-layout-effects-start`,
              `framer-hydration-layout-effects-end`
            ));
        });
        markUseEffectsStart = ca(() => {
          performance.mark(`framer-hydration-effects-start`);
        });
        markUseEffectsRouterStart = ca(() => {
          performance.mark(`framer-hydration-router-effect`);
        });
        markUseEffectsAreSynchronous = ca(() => {
          performance.mark(`framer-hydration-effects-sync`);
        });
        markUseEffectsEnd = ca(() => {
          (performance.mark(`framer-hydration-effects-end`),
            la(
              `framer-hydration-effects`,
              performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ??
                performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name,
              `framer-hydration-effects-end`
            ));
        });
        markRafStart = ca(() => {
          ((this.browserRendering.hasStarted = !0),
            performance.mark(`framer-hydration-browser-render-start`));
        });
        markRafEnd = ca(() => {
          (performance.mark(`framer-hydration-browser-raf-end`),
            la(
              `framer-hydration-raf`,
              `framer-hydration-browser-render-start`,
              `framer-hydration-browser-raf-end`
            ));
        });
        markLayoutStylePaintEnd = ca(() => {
          (performance.mark(`framer-hydration-first-paint`),
            la(
              `framer-hydration-time-to-first-paint`,
              `framer-hydration-start`,
              `framer-hydration-first-paint`
            ),
            la(
              `framer-hydration-browser-render`,
              `framer-hydration-browser-raf-end`,
              `framer-hydration-first-paint`
            ));
        });
        measureMutationEffects = ca(() => {
          la(
            `framer-hydration-commit`,
            `framer-hydration-layout-effects-end`,
            `framer-hydration-effects-start`
          );
        });
        measureUnattributedHydrationOverhead = ca(() => {
          la(
            `framer-hydration-uho`,
            performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ??
              performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name,
            `framer-hydration-browser-render-start`
          );
        });
        render = { markStart: () => this.markRenderStart(), markEnd: () => this.markRenderEnd() };
        mutationEffects = { measure: () => this.measureMutationEffects() };
        useInsertionEffects = {
          markStart: () => this.markUseInsertionEffectsStart(),
          markRouterStart: () => this.markUseInsertionEffectRouterStart(),
          markEnd: () => this.markUseInsertionEffectsEnd(),
        };
        useLayoutEffects = {
          markStart: () => this.markUseLayoutEffectsStart(),
          markRouterStart: () => this.markRouterUseLayoutEffectStart(),
          markEnd: () => this.markUseLayoutEffectsEnd(),
        };
        useEffects = {
          markStart: () => this.markUseEffectsStart(),
          markRouterStart: () => this.markUseEffectsRouterStart(),
          markEnd: () => this.markUseEffectsEnd(),
          markAreSynchronous: () => this.markUseEffectsAreSynchronous(),
        };
        browserRendering = {
          hasStarted: !1,
          requestAnimationFrame: {
            markStart: () => this.markRafStart(),
            markEnd: () => this.markRafEnd(),
          },
          layoutStylePaint: { markEnd: () => this.markLayoutStylePaintEnd() },
        };
        unattributedHydrationOverhead = {
          measure: () => this.measureUnattributedHydrationOverhead(),
        };
      }),
      ($y = !1),
      (eb = { Start: ma, End: ha }),
      (tb = class extends Error {}),
      (nb = class extends b {
        constructor(e) {
          (super(e), (this.state = { error: void 0, routerRenderKey: e.routerRenderKey }));
        }
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        static getDerivedStateFromProps(e, t) {
          if (e.routerRenderKey !== t.routerRenderKey) {
            let n = { routerRenderKey: e.routerRenderKey };
            return (t.error && (n.error = void 0), n);
          }
          return null;
        }
        render() {
          if (this.state.error === void 0) return this.props.children;
          if (!(this.state.error instanceof tb)) throw this.state.error;
          let { notFoundPage: e, defaultPageStyle: t } = this.props;
          if (!e) throw this.state.error;
          return ga(e, t);
        }
      }),
      (rb = /* @__PURE__ */ Object.freeze([])),
      (ab = /* @__PURE__ */ new Set()),
      (ob = class {
        observers = /* @__PURE__ */ new Set();
        transactions = {};
        add(e) {
          this.observers.add(e);
          let t = !1;
          return () => {
            t || ((t = !0), this.remove(e));
          };
        }
        remove(e) {
          this.observers.delete(e);
        }
        notify(e, t) {
          if (t) {
            let n = this.transactions[t] || e;
            ((n.value = e.value), (this.transactions[t] = n));
          } else this.callObservers(e);
        }
        finishTransaction(e) {
          let t = this.transactions[e];
          return (delete this.transactions[e], this.callObservers(t, e));
        }
        callObservers(e, t) {
          let n = [];
          return (
            new Set(this.observers).forEach((r) => {
              typeof r == `function` ? r(e, t) : (r.update(e, t), n.push(r.finish));
            }),
            n
          );
        }
      }),
      (sb = /* @__PURE__ */ (() => {
        function e(e) {
          return (
            Ra(
              `Animatable()`,
              `2.0.0`,
              `the new animation API (https://www.framer.com/api/animation/)`
            ),
            za(e) ? e : new ub(e)
          );
        }
        return (
          (e.transaction = (e) => {
            let t = Math.random(),
              n = /* @__PURE__ */ new Set();
            e((e, r) => {
              (e.set(r, t), n.add(e));
            }, t);
            let r = [];
            (n.forEach((e) => {
              r.push(...e.finishTransaction(t));
            }),
              r.forEach((e) => {
                e(t);
              }));
          }),
          (e.getNumber = (t, n = 0) => e.get(t, n)),
          (e.get = (e, t) => (e == null ? t : za(e) ? e.get() : e)),
          (e.objectToValues = (e) => {
            if (!e) return e;
            let t = {};
            for (let n in e) {
              let r = e[n];
              t[n] = za(r) ? r.get() : r;
            }
            return t;
          }),
          e
        );
      })()),
      (cb = `onUpdate`),
      (lb = `finishTransaction`),
      (ub = class {
        value;
        observers = new ob();
        constructor(e) {
          this.value = e;
        }
        static interpolationFor(e, t) {
          if (za(e)) return Ba(e, t);
        }
        get() {
          return this.value;
        }
        set(e, t) {
          let n = this.value;
          (za(e) && (e = e.get()), (this.value = e));
          let r = { value: e, oldValue: n };
          this.observers.notify(r, t);
        }
        finishTransaction(e) {
          return this.observers.finishTransaction(e);
        }
        onUpdate(e) {
          return this.observers.add(e);
        }
      }),
      (function (e) {
        ((e.isQuadrilateralPoints = (e) => e?.length === 4),
          (e.add = (...e) => e.reduce((e, t) => ({ x: e.x + t.x, y: e.y + t.y }), { x: 0, y: 0 })),
          (e.subtract = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
          (e.multiply = (e, t) => ({ x: e.x * t, y: e.y * t })),
          (e.divide = (e, t) => ({ x: e.x / t, y: e.y / t })),
          (e.absolute = (e) => ({ x: Math.abs(e.x), y: Math.abs(e.y) })),
          (e.reverse = (e) => ({ x: e.x * -1, y: e.y * -1 })),
          (e.pixelAligned = (e, t = { x: 0, y: 0 }) => ({ x: Ha(e.x, t.x), y: Ha(e.y, t.y) })),
          (e.distance = (e, t) => {
            let n = Math.abs(e.x - t.x),
              r = Math.abs(e.y - t.y);
            return Math.sqrt(n * n + r * r);
          }),
          (e.angle = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI - 90),
          (e.angleFromX = (e, t) => (Math.atan2(t.y - e.y, t.x - e.x) * 180) / Math.PI),
          (e.isEqual = (e, t) => e.x === t.x && e.y === t.y),
          (e.rotationNormalizer = () => {
            let e;
            return (t) => {
              typeof e != `number` && (e = t);
              let n = e - t,
                r = Math.abs(n) + 180,
                i = Math.floor(r / 360);
              return (n < 180 && (t -= i * 360), n > 180 && (t += i * 360), (e = t), t);
            };
          }));
        function t(e, t) {
          return { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 };
        }
        e.center = t;
        function n(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e) => {
              ((t += e.x), (n += e.y));
            }),
            { x: t / e.length, y: n / e.length }
          );
        }
        e.centroid = n;
        function r(e) {
          let t = Wa.centroid(e),
            n = /* @__PURE__ */ new Map();
          for (let r = 0; r < e.length; r++) {
            let i = e[r];
            i && n.set(i, Math.atan2(i.y - t.y, i.x - t.x));
          }
          return e.sort((e, t) => (n.get(e) ?? 0) - (n.get(t) ?? 0));
        }
        e.sortClockwise = r;
      })((Wa ||= {})),
      (db = {
        aliceblue: `f0f8ff`,
        antiquewhite: `faebd7`,
        aqua: `0ff`,
        aquamarine: `7fffd4`,
        azure: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `000`,
        blanchedalmond: `ffebcd`,
        blue: `00f`,
        blueviolet: `8a2be2`,
        brown: `a52a2a`,
        burlywood: `deb887`,
        burntsienna: `ea7e5d`,
        cadetblue: `5f9ea0`,
        chartreuse: `7fff00`,
        chocolate: `d2691e`,
        coral: `ff7f50`,
        cornflowerblue: `6495ed`,
        cornsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `0ff`,
        darkblue: `00008b`,
        darkcyan: `008b8b`,
        darkgoldenrod: `b8860b`,
        darkgray: `a9a9a9`,
        darkgreen: `006400`,
        darkgrey: `a9a9a9`,
        darkkhaki: `bdb76b`,
        darkmagenta: `8b008b`,
        darkolivegreen: `556b2f`,
        darkorange: `ff8c00`,
        darkorchid: `9932cc`,
        darkred: `8b0000`,
        darksalmon: `e9967a`,
        darkseagreen: `8fbc8f`,
        darkslateblue: `483d8b`,
        darkslategray: `2f4f4f`,
        darkslategrey: `2f4f4f`,
        darkturquoise: `00ced1`,
        darkviolet: `9400d3`,
        deeppink: `ff1493`,
        deepskyblue: `00bfff`,
        dimgray: `696969`,
        dimgrey: `696969`,
        dodgerblue: `1e90ff`,
        firebrick: `b22222`,
        floralwhite: `fffaf0`,
        forestgreen: `228b22`,
        fuchsia: `f0f`,
        gainsboro: `dcdcdc`,
        ghostwhite: `f8f8ff`,
        gold: `ffd700`,
        goldenrod: `daa520`,
        gray: `808080`,
        green: `008000`,
        greenyellow: `adff2f`,
        grey: `808080`,
        honeydew: `f0fff0`,
        hotpink: `ff69b4`,
        indianred: `cd5c5c`,
        indigo: `4b0082`,
        ivory: `fffff0`,
        khaki: `f0e68c`,
        lavender: `e6e6fa`,
        lavenderblush: `fff0f5`,
        lawngreen: `7cfc00`,
        lemonchiffon: `fffacd`,
        lightblue: `add8e6`,
        lightcoral: `f08080`,
        lightcyan: `e0ffff`,
        lightgoldenrodyellow: `fafad2`,
        lightgray: `d3d3d3`,
        lightgreen: `90ee90`,
        lightgrey: `d3d3d3`,
        lightpink: `ffb6c1`,
        lightsalmon: `ffa07a`,
        lightseagreen: `20b2aa`,
        lightskyblue: `87cefa`,
        lightslategray: `789`,
        lightslategrey: `789`,
        lightsteelblue: `b0c4de`,
        lightyellow: `ffffe0`,
        lime: `0f0`,
        limegreen: `32cd32`,
        linen: `faf0e6`,
        magenta: `f0f`,
        maroon: `800000`,
        mediumaquamarine: `66cdaa`,
        mediumblue: `0000cd`,
        mediumorchid: `ba55d3`,
        mediumpurple: `9370db`,
        mediumseagreen: `3cb371`,
        mediumslateblue: `7b68ee`,
        mediumspringgreen: `00fa9a`,
        mediumturquoise: `48d1cc`,
        mediumvioletred: `c71585`,
        midnightblue: `191970`,
        mintcream: `f5fffa`,
        mistyrose: `ffe4e1`,
        moccasin: `ffe4b5`,
        navajowhite: `ffdead`,
        navy: `000080`,
        oldlace: `fdf5e6`,
        olive: `808000`,
        olivedrab: `6b8e23`,
        orange: `ffa500`,
        orangered: `ff4500`,
        orchid: `da70d6`,
        palegoldenrod: `eee8aa`,
        palegreen: `98fb98`,
        paleturquoise: `afeeee`,
        palevioletred: `db7093`,
        papayawhip: `ffefd5`,
        peachpuff: `ffdab9`,
        peru: `cd853f`,
        pink: `ffc0cb`,
        plum: `dda0dd`,
        powderblue: `b0e0e6`,
        purple: `800080`,
        rebeccapurple: `663399`,
        red: `f00`,
        rosybrown: `bc8f8f`,
        royalblue: `4169e1`,
        saddlebrown: `8b4513`,
        salmon: `fa8072`,
        sandybrown: `f4a460`,
        seagreen: `2e8b57`,
        seashell: `fff5ee`,
        sienna: `a0522d`,
        silver: `c0c0c0`,
        skyblue: `87ceeb`,
        slateblue: `6a5acd`,
        slategray: `708090`,
        slategrey: `708090`,
        snow: `fffafa`,
        springgreen: `00ff7f`,
        steelblue: `4682b4`,
        tan: `d2b48c`,
        teal: `008080`,
        thistle: `d8bfd8`,
        tomato: `ff6347`,
        turquoise: `40e0d0`,
        violet: `ee82ee`,
        wheat: `f5deb3`,
        white: `fff`,
        whitesmoke: `f5f5f5`,
        yellow: `ff0`,
        yellowgreen: `9acd32`,
      }),
      (fb = class e {
        constructor() {
          ((this.hex = `#000000`),
            (this.rgb_r = 0),
            (this.rgb_g = 0),
            (this.rgb_b = 0),
            (this.xyz_x = 0),
            (this.xyz_y = 0),
            (this.xyz_z = 0),
            (this.luv_l = 0),
            (this.luv_u = 0),
            (this.luv_v = 0),
            (this.lch_l = 0),
            (this.lch_c = 0),
            (this.lch_h = 0),
            (this.hsluv_h = 0),
            (this.hsluv_s = 0),
            (this.hsluv_l = 0),
            (this.hpluv_h = 0),
            (this.hpluv_p = 0),
            (this.hpluv_l = 0),
            (this.r0s = 0),
            (this.r0i = 0),
            (this.r1s = 0),
            (this.r1i = 0),
            (this.g0s = 0),
            (this.g0i = 0),
            (this.g1s = 0),
            (this.g1i = 0),
            (this.b0s = 0),
            (this.b0i = 0),
            (this.b1s = 0),
            (this.b1i = 0));
        }
        static fromLinear(e) {
          return e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055;
        }
        static toLinear(e) {
          return e > 0.04045 ? ((e + 0.055) / 1.055) ** 2.4 : e / 12.92;
        }
        static yToL(t) {
          return t <= e.epsilon ? (t / e.refY) * e.kappa : 116 * (t / e.refY) ** (1 / 3) - 16;
        }
        static lToY(t) {
          return t <= 8 ? (e.refY * t) / e.kappa : e.refY * ((t + 16) / 116) ** 3;
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255),
            r = n % 16,
            i = ((n - r) / 16) | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n)),
            i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          return r < 0 ? 1 / 0 : r;
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          ((this.hex = `#`),
            (this.hex += e.rgbChannelToHex(this.rgb_r)),
            (this.hex += e.rgbChannelToHex(this.rgb_g)),
            (this.hex += e.rgbChannelToHex(this.rgb_b)));
        }
        hexToRgb() {
          ((this.hex = this.hex.toLowerCase()),
            (this.rgb_r = e.hexToRgbChannel(this.hex, 1)),
            (this.rgb_g = e.hexToRgbChannel(this.hex, 3)),
            (this.rgb_b = e.hexToRgbChannel(this.hex, 5)));
        }
        xyzToRgb() {
          ((this.rgb_r = e.fromLinear(
            e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z
          )),
            (this.rgb_g = e.fromLinear(
              e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z
            )),
            (this.rgb_b = e.fromLinear(
              e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z
            )));
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r),
            n = e.toLinear(this.rgb_g),
            r = e.toLinear(this.rgb_b);
          ((this.xyz_x = 0.41239079926595 * t + 0.35758433938387 * n + 0.18048078840183 * r),
            (this.xyz_y = 0.21263900587151 * t + 0.71516867876775 * n + 0.072192315360733 * r),
            (this.xyz_z = 0.019330818715591 * t + 0.11919477979462 * n + 0.95053215224966 * r));
        }
        xyzToLuv() {
          let t = this.xyz_x + 15 * this.xyz_y + 3 * this.xyz_z,
            n = 4 * this.xyz_x,
            r = 9 * this.xyz_y;
          (t === 0 ? ((n = NaN), (r = NaN)) : ((n /= t), (r /= t)),
            (this.luv_l = e.yToL(this.xyz_y)),
            this.luv_l === 0
              ? ((this.luv_u = 0), (this.luv_v = 0))
              : ((this.luv_u = 13 * this.luv_l * (n - e.refU)),
                (this.luv_v = 13 * this.luv_l * (r - e.refV))));
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            ((this.xyz_x = 0), (this.xyz_y = 0), (this.xyz_z = 0));
            return;
          }
          let t = this.luv_u / (13 * this.luv_l) + e.refU,
            n = this.luv_v / (13 * this.luv_l) + e.refV;
          ((this.xyz_y = e.lToY(this.luv_l)),
            (this.xyz_x = 0 - (9 * this.xyz_y * t) / ((t - 4) * n - t * n)),
            (this.xyz_z = (9 * this.xyz_y - 15 * n * this.xyz_y - n * this.xyz_x) / (3 * n)));
        }
        luvToLch() {
          if (
            ((this.lch_l = this.luv_l),
            (this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v)),
            this.lch_c < 1e-8)
          )
            this.lch_h = 0;
          else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            ((this.lch_h = (e * 180) / Math.PI), this.lch_h < 0 && (this.lch_h = 360 + this.lch_h));
          }
        }
        lchToLuv() {
          let e = (this.lch_h / 180) * Math.PI;
          ((this.luv_l = this.lch_l),
            (this.luv_u = Math.cos(e) * this.lch_c),
            (this.luv_v = Math.sin(e) * this.lch_c));
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896,
            r = n > e.epsilon ? n : t / e.kappa,
            i = r * (284517 * e.m_r0 - 94839 * e.m_r2),
            a = r * (838422 * e.m_r2 + 769860 * e.m_r1 + 731718 * e.m_r0),
            o = r * (632260 * e.m_r2 - 126452 * e.m_r1),
            s = r * (284517 * e.m_g0 - 94839 * e.m_g2),
            c = r * (838422 * e.m_g2 + 769860 * e.m_g1 + 731718 * e.m_g0),
            l = r * (632260 * e.m_g2 - 126452 * e.m_g1),
            u = r * (284517 * e.m_b0 - 94839 * e.m_b2),
            d = r * (838422 * e.m_b2 + 769860 * e.m_b1 + 731718 * e.m_b0),
            f = r * (632260 * e.m_b2 - 126452 * e.m_b1);
          ((this.r0s = i / o),
            (this.r0i = (a * t) / o),
            (this.r1s = i / (o + 126452)),
            (this.r1i = ((a - 769860) * t) / (o + 126452)),
            (this.g0s = s / l),
            (this.g0i = (c * t) / l),
            (this.g1s = s / (l + 126452)),
            (this.g1i = ((c - 769860) * t) / (l + 126452)),
            (this.b0s = u / f),
            (this.b0i = (d * t) / f),
            (this.b1s = u / (f + 126452)),
            (this.b1i = ((d - 769860) * t) / (f + 126452)));
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i),
            n = e.distanceFromOrigin(this.r1s, this.r1i),
            r = e.distanceFromOrigin(this.g0s, this.g0i),
            i = e.distanceFromOrigin(this.g1s, this.g1i),
            a = e.distanceFromOrigin(this.b0s, this.b0i),
            o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = (t / 360) * Math.PI * 2,
            r = e.distanceFromOriginAngle(this.r0s, this.r0i, n),
            i = e.distanceFromOriginAngle(this.r1s, this.r1i, n),
            a = e.distanceFromOriginAngle(this.g0s, this.g0i, n),
            o = e.distanceFromOriginAngle(this.g1s, this.g1i, n),
            s = e.distanceFromOriginAngle(this.b0s, this.b0i, n),
            c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hsluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hsluv_l), this.calculateBoundingLines(this.hsluv_l));
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = (e / 100) * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) ((this.hsluv_s = 0), (this.hsluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hsluv_s = 0), (this.hsluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            ((this.hsluv_s = (this.lch_c / e) * 100), (this.hsluv_l = this.lch_l));
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) ((this.lch_l = 100), (this.lch_c = 0));
          else if (this.hpluv_l < 1e-8) ((this.lch_l = 0), (this.lch_c = 0));
          else {
            ((this.lch_l = this.hpluv_l), this.calculateBoundingLines(this.hpluv_l));
            let e = this.calcMaxChromaHpluv();
            this.lch_c = (e / 100) * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) ((this.hpluv_p = 0), (this.hpluv_l = 100));
          else if (this.lch_l < 1e-8) ((this.hpluv_p = 0), (this.hpluv_l = 0));
          else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            ((this.hpluv_p = (this.lch_c / e) * 100), (this.hpluv_l = this.lch_l));
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          (this.hsluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hpluvToRgb() {
          (this.hpluvToLch(), this.lchToLuv(), this.luvToXyz(), this.xyzToRgb());
        }
        hsluvToHex() {
          (this.hsluvToRgb(), this.rgbToHex());
        }
        hpluvToHex() {
          (this.hpluvToRgb(), this.rgbToHex());
        }
        rgbToHsluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHsluv());
        }
        rgbToHpluv() {
          (this.rgbToXyz(), this.xyzToLuv(), this.luvToLch(), this.lchToHpluv(), this.lchToHpluv());
        }
        hexToHsluv() {
          (this.hexToRgb(), this.rgbToHsluv());
        }
        hexToHpluv() {
          (this.hexToRgb(), this.rgbToHpluv());
        }
      }),
      (fb.hexChars = `0123456789abcdef`),
      (fb.refY = 1),
      (fb.refU = 0.19783000664283),
      (fb.refV = 0.46831999493879),
      (fb.kappa = 903.2962962),
      (fb.epsilon = 0.0088564516),
      (fb.m_r0 = 3.240969941904521),
      (fb.m_r1 = -1.537383177570093),
      (fb.m_r2 = -0.498610760293),
      (fb.m_g0 = -0.96924363628087),
      (fb.m_g1 = 1.87596750150772),
      (fb.m_g2 = 0.041555057407175),
      (fb.m_b0 = 0.055630079696993),
      (fb.m_b1 = -0.20397695888897),
      (fb.m_b2 = 1.056971514242878),
      (pb = /* @__PURE__ */ new fb()),
      (mb = /* @__PURE__ */ (() => {
        let e = `(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)`,
          t = `[\\s|\\(]+(` + e + `)[,|\\s]+(` + e + `)[,|\\s]+(` + e + `)\\s*\\)?`,
          n =
            `[\\s|\\(]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)[,|\\s]+(` +
            e +
            `)\\s*\\)?`;
        return {
          rgb: RegExp(`rgb` + t),
          rgba: RegExp(`rgba` + n),
          hsl: RegExp(`hsl` + t),
          hsla: RegExp(`hsla` + n),
          hsv: RegExp(`hsv` + t),
          hsva: RegExp(`hsva` + n),
          hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
          hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
          hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
          hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
        };
      })()),
      (hb =
        /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u),
      (gb = (e) => {
        let { r: t, g: n, b: r, a: i } = ho(e);
        return {
          x: 0.486570948648216 * t + 0.265667693169093 * n + 0.1982172852343625 * r,
          y: 0.2289745640697487 * t + 0.6917385218365062 * n + 0.079286914093745 * r,
          z: 0 * t + 0.0451133818589026 * n + 1.043944368900976 * r,
          a: i,
        };
      }),
      (_b = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        _o({
          r: e * 3.2409699419045226 - t * 1.537383177570094 - 0.4986107602930034 * n,
          g: e * -0.9692436362808796 + t * 1.8759675015077204 + 0.0415550574071756 * n,
          b: e * 0.0556300796969936 - t * 0.2039769588889765 + 1.0569715142428784 * n,
          a: r,
        })),
      (vb = (e) => {
        let { r: t, g: n, b: r, a: i } = ho(e);
        return {
          x: 0.4123907992659593 * t + 0.357584339383878 * n + 0.1804807884018343 * r,
          y: 0.2126390058715102 * t + 0.715168678767756 * n + 0.0721923153607337 * r,
          z: 0.0193308187155918 * t + 0.119194779794626 * n + 0.9505321522496607 * r,
          a: i,
        };
      }),
      (yb = ({ x: e = 0, y: t = 0, z: n = 0, a: r = 1 }) =>
        _o({
          r: e * 2.4934969119414263 - t * 0.9313836179191242 - 0.402710784450717 * n,
          g: e * -0.8294889695615749 + t * 1.7626640603183465 + 0.0236246858419436 * n,
          b: e * 0.0358458302437845 - t * 0.0761723892680418 + 0.9568845240076871 * n,
          a: r,
        })),
      (bb = class e {
        format = `p3`;
        r;
        g;
        b;
        a;
        constructor(e) {
          ((this.r = e.r ?? 0), (this.g = e.g ?? 0), (this.b = e.b ?? 0), (this.a = e.a ?? 1));
        }
        hsv() {
          return vo(this);
        }
        rgb() {
          return So(this);
        }
        hsl() {
          return eo(this.r, this.g, this.b);
        }
        toString(e = `p3`, t) {
          switch (e) {
            case `p3`: {
              let e = t?.r ?? this.r,
                n = t?.g ?? this.g,
                r = t?.b ?? this.b,
                i = t?.a ?? this.a;
              return i === 1
                ? `color(display-p3 ${e} ${n} ${r})`
                : `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
            case `srgb`: {
              let e = this.rgb(),
                n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100,
                r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100,
                i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100,
                a = t?.r ?? n * 255,
                o = t?.g ?? r * 255,
                s = t?.b ?? i * 255,
                c = t?.a ?? e.a ?? 1;
              return c === 1 ? `rgb(${a}, ${o}, ${s})` : `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
        }
        static isP3String(e) {
          return e.startsWith(`color(display-p3`);
        }
        static fromHSV(t, n = `p3`) {
          switch (n) {
            case `p3`:
              return new e(bo(t));
            case `srgb`:
              return new e(xo(bo(t)));
          }
        }
        static fromRGB(t) {
          return new e(
            xo({
              r: Math.round((t.r / 255) * 1e4) / 1e4,
              g: Math.round((t.g / 255) * 1e4) / 1e4,
              b: Math.round((t.b / 255) * 1e4) / 1e4,
              a: t.a ?? 1,
            })
          );
        }
        static fromRGBString(t) {
          let n = X(t);
          if (n) return e.fromRGB(n);
        }
        static fromString(t) {
          if (!e.isP3String(t)) return;
          let n = po(t);
          if (n) return new e({ r: n.r, g: n.g, b: n.b, a: n.a });
        }
        static srgbFromValue(t) {
          if (!B(t)) return t;
          let n = e.fromString(t);
          return n ? n.toString(`srgb`) : t;
        }
        static multiplyAlpha(t, n) {
          return new e({ r: t.r, g: t.g, b: t.b, a: t.a * n });
        }
      }),
      (xb = /* @__PURE__ */ new Map()),
      (X = /* @__PURE__ */ (() => {
        function e(n, r, i, a) {
          if (typeof n == `string`) {
            let r = xb.get(n);
            return (
              r || ((r = t(n)), r === void 0 ? { ...e(`black`), isValid: !1 } : (xb.set(n, r), r))
            );
          }
          let o = t(n, r, i, a);
          return o === void 0 ? { ...e(`black`), isValid: !1 } : o;
        }
        function t(t, n, r, i) {
          if (t === ``) return;
          let a = Co(t, n, r, i);
          if (a) {
            let n = {
              r: a.r,
              g: a.g,
              b: a.b,
              a: a.a,
              h: a.h,
              s: a.s,
              l: a.l,
              initialValue: typeof t == `string` && a.format !== `hsv` ? t : void 0,
              roundA: Math.round(100 * a.a) / 100,
              format: a.format,
              mix: e.mix,
              toValue: () => e.toRgbString(n),
            };
            return n;
          }
        }
        let n = {
          isRGB(e) {
            return e === `rgb` || e === `rgba`;
          },
          isHSL(e) {
            return e === `hsl` || e === `hsla`;
          },
        };
        ((e.inspect = (e, t) =>
          e.format === `hsl`
            ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>`
            : e.format === `hex` || e.format === `name`
              ? `<${e.constructor.name} "${t}">`
              : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`),
          (e.isColor = (t) => (typeof t == `string` ? e.isColorString(t) : e.isColorObject(t))),
          (e.isColorString = (e) => typeof e == `string` && lo(e) !== !1),
          (e.isColorObject = (e) =>
            V(e) &&
            typeof e.r == `number` &&
            typeof e.g == `number` &&
            typeof e.b == `number` &&
            typeof e.h == `number` &&
            typeof e.s == `number` &&
            typeof e.l == `number` &&
            typeof e.a == `number` &&
            typeof e.roundA == `number` &&
            typeof e.format == `string`),
          (e.toString = (t) => e.toRgbString(t)),
          (e.toHex = (e, t = !1) => $a(e.r, e.g, e.b, t)),
          (e.toHexString = (t, n = !1) => `#${e.toHex(t, n)}`),
          (e.isP3String = (e) => typeof e == `string` && bb.isP3String(e)),
          (e.toRgbString = (e) =>
            e.a === 1
              ? `rgb(` + Math.round(e.r) + `, ` + Math.round(e.g) + `, ` + Math.round(e.b) + `)`
              : `rgba(` +
                Math.round(e.r) +
                `, ` +
                Math.round(e.g) +
                `, ` +
                Math.round(e.b) +
                `, ` +
                e.roundA +
                `)`),
          (e.toHusl = (e) => ({ ...Ya(e.r, e.g, e.b), a: e.roundA })),
          (e.toHslString = (t) => {
            let n = e.toHsl(t),
              r = Math.round(n.h),
              i = Math.round(n.s * 100),
              a = Math.round(n.l * 100);
            return t.a === 1
              ? `hsl(` + r + `, ` + i + `%, ` + a + `%)`
              : `hsla(` + r + `, ` + i + `%, ` + a + `%, ` + t.roundA + `)`;
          }),
          (e.toHsv = (e) => {
            let t = ro(e.r, e.g, e.b);
            return { h: t.h * 360, s: t.s, v: t.v, a: e.a };
          }),
          (e.toHsvString = (e) => {
            let t = ro(e.r, e.g, e.b),
              n = Math.round(t.h * 360),
              r = Math.round(t.s * 100),
              i = Math.round(t.v * 100);
            return e.a === 1
              ? `hsv(` + n + `, ` + r + `%, ` + i + `%)`
              : `hsva(` + n + `, ` + r + `%, ` + i + `%, ` + e.roundA + `)`;
          }),
          (e.toName = (e) => {
            if (e.a === 0) return `transparent`;
            if (e.a < 1) return !1;
            let t = $a(e.r, e.g, e.b, !0);
            for (let e of Object.keys(db)) if (db[e] === t) return e;
            return !1;
          }),
          (e.toHsl = (e) => ({ h: Math.round(e.h), s: e.s, l: e.l, a: e.a })),
          (e.toRgb = (e) => ({
            r: Math.round(e.r),
            g: Math.round(e.g),
            b: Math.round(e.b),
            a: e.a,
          })),
          (e.brighten = (t, n = 10) => {
            let r = e.toRgb(t);
            return (
              (r.r = Math.max(0, Math.min(255, r.r - Math.round(255 * -(n / 100))))),
              (r.g = Math.max(0, Math.min(255, r.g - Math.round(255 * -(n / 100))))),
              (r.b = Math.max(0, Math.min(255, r.b - Math.round(255 * -(n / 100))))),
              e(r)
            );
          }),
          (e.lighten = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l += n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.darken = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.l -= n / 100), (r.l = Math.min(1, Math.max(0, r.l))), e(r));
          }),
          (e.saturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s += n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.desaturate = (t, n = 10) => {
            let r = e.toHsl(t);
            return ((r.s -= n / 100), (r.s = Math.min(1, Math.max(0, r.s))), e(r));
          }),
          (e.grayscale = (t) => e.desaturate(t, 100)),
          (e.hueRotate = (t, n) => {
            let r = e.toHsl(t);
            return ((r.h += n), (r.h = r.h > 360 ? r.h - 360 : r.h), e(r));
          }),
          (e.alpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: n })),
          (e.transparent = (t) => e.alpha(t, 0)),
          (e.multiplyAlpha = (t, n = 1) => e({ r: t.r, g: t.g, b: t.b, a: t.a * n })),
          (e.alphaComposite = (t, n) => {
            if (t.a === 1) return t;
            if (n.a < 1)
              throw Error(
                "Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`"
              );
            return t.a === 0
              ? n
              : e({
                  r: Math.round(t.r * t.a + n.r * (1 - t.a)),
                  g: Math.round(t.g * t.a + n.g * (1 - t.a)),
                  b: Math.round(t.b * t.a + n.b * (1 - t.a)),
                  a: 1,
                });
          }),
          (e.interpolate = (t, n, r = `rgb`) => {
            if (!e.isColorObject(t) || !e.isColorObject(n))
              throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
            return (i) => e.mixAsColor(t, n, i, !1, r);
          }),
          (e.mix = (t, n, { model: r = `rgb` } = {}) => {
            let i = typeof t == `string` ? e(t) : t,
              a = e.interpolate(i, n, r);
            return (t) => e.toRgbString(a(t));
          }),
          (e.mixAsColor = (t, r, i = 0.5, a = !1, o = `rgb`) => {
            let s = null;
            if (n.isRGB(o))
              s = e({
                r: Ga(i, [0, 1], [t.r, r.r], a),
                g: Ga(i, [0, 1], [t.g, r.g], a),
                b: Ga(i, [0, 1], [t.b, r.b], a),
                a: Ga(i, [0, 1], [t.a, r.a], a),
              });
            else {
              let c, l;
              (n.isHSL(o)
                ? ((c = e.toHsl(t)), (l = e.toHsl(r)))
                : ((c = e.toHusl(t)), (l = e.toHusl(r))),
                c.s === 0 ? (c.h = l.h) : l.s === 0 && (l.h = c.h));
              let u = c.h,
                d = l.h,
                f = d - u;
              f > 180 ? (f = d - 360 - u) : f < -180 && (f = d + 360 - u);
              let p = {
                h: Ga(i, [0, 1], [u, u + f], a),
                s: Ga(i, [0, 1], [c.s, l.s], a),
                l: Ga(i, [0, 1], [c.l, l.l], a),
                a: Ga(i, [0, 1], [t.a, r.a], a),
              };
              s = n.isHSL(o) ? e(p) : e(Xa(p.h, p.s, p.l, p.a));
            }
            return s;
          }),
          (e.random = (t = 1) => {
            function n() {
              return Math.floor(Math.random() * 255);
            }
            return e(`rgba(` + n() + `, ` + n() + `, ` + n() + `, ` + t + `)`);
          }),
          (e.grey = (t = 0.5, n = 1) => (
            (t = Math.floor(t * 255)),
            e(`rgba(` + t + `, ` + t + `, ` + t + `, ` + n + `)`)
          )),
          (e.gray = e.grey),
          (e.rgbToHsl = (e, t, n) => eo(e, t, n)),
          (e.isValidColorProperty = (t, n) =>
            !(
              (t.toLowerCase().slice(-5) !== `color` && t !== `fill` && t !== `stroke`) ||
              typeof n != `string` ||
              !e.isColorString(n)
            )),
          (e.difference = (e, t) => {
            let n = (e.r + t.r) / 2,
              r = e.r - t.r,
              i = e.g - t.g,
              a = e.b - t.b,
              o = r ** 2,
              s = i ** 2,
              c = a ** 2;
            return Math.sqrt(2 * o + 4 * s + 3 * c + (n * (o - c)) / 256);
          }),
          (e.equal = (e, t, n = 0.1) =>
            !(
              Math.abs(e.r - t.r) >= n ||
              Math.abs(e.g - t.g) >= n ||
              Math.abs(e.b - t.b) >= n ||
              Math.abs(e.a - t.a) * 256 >= n
            )));
        function r(e) {
          e /= 255;
          let t = Math.abs(e);
          return t < 0.04045 ? e / 12.92 : (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
        }
        return (
          (e.luminance = (t) => {
            let { r: n, g: i, b: a } = e.toRgb(t);
            return 0.2126 * r(n) + 0.7152 * r(i) + 0.0722 * r(a);
          }),
          (e.contrast = (t, n) => {
            let r = e.luminance(t),
              i = e.luminance(n);
            return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
          }),
          e
        );
      })()),
      (Sb = (e) => e instanceof we),
      (Cb = /* @__PURE__ */ De((e, t) => {
        var n = Object.prototype.hasOwnProperty,
          r = `~`;
        function i() {}
        Object.create && ((i.prototype = Object.create(null)), new i().__proto__ || (r = !1));
        function a(e, t, n) {
          ((this.fn = e), (this.context = t), (this.once = n || !1));
        }
        function o(e, t, n, i, o) {
          if (typeof n != `function`) throw TypeError(`The listener must be a function`);
          var s = new a(n, i || e, o),
            c = r ? r + t : t;
          return (
            e._events[c]
              ? e._events[c].fn
                ? (e._events[c] = [e._events[c], s])
                : e._events[c].push(s)
              : ((e._events[c] = s), e._eventsCount++),
            e
          );
        }
        function s(e, t) {
          --e._eventsCount === 0 ? (e._events = new i()) : delete e._events[t];
        }
        function c() {
          ((this._events = new i()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var e = [],
            t,
            i;
          if (this._eventsCount === 0) return e;
          for (i in (t = this._events)) n.call(t, i) && e.push(r ? i.slice(1) : i);
          return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
        }),
          (c.prototype.listeners = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            if (!n) return [];
            if (n.fn) return [n.fn];
            for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
            return o;
          }),
          (c.prototype.listenerCount = function (e) {
            var t = r ? r + e : e,
              n = this._events[t];
            return n ? (n.fn ? 1 : n.length) : 0;
          }),
          (c.prototype.emit = function (e, t, n, i, a, o) {
            var s = r ? r + e : e;
            if (!this._events[s]) return !1;
            var c = this._events[s],
              l = arguments.length,
              u,
              d;
            if (c.fn) {
              switch ((c.once && this.removeListener(e, c.fn, void 0, !0), l)) {
                case 1:
                  return (c.fn.call(c.context), !0);
                case 2:
                  return (c.fn.call(c.context, t), !0);
                case 3:
                  return (c.fn.call(c.context, t, n), !0);
                case 4:
                  return (c.fn.call(c.context, t, n, i), !0);
                case 5:
                  return (c.fn.call(c.context, t, n, i, a), !0);
                case 6:
                  return (c.fn.call(c.context, t, n, i, a, o), !0);
              }
              for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
              c.fn.apply(c.context, u);
            } else {
              var f = c.length,
                p;
              for (d = 0; d < f; d++)
                switch ((c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l)) {
                  case 1:
                    c[d].fn.call(c[d].context);
                    break;
                  case 2:
                    c[d].fn.call(c[d].context, t);
                    break;
                  case 3:
                    c[d].fn.call(c[d].context, t, n);
                    break;
                  case 4:
                    c[d].fn.call(c[d].context, t, n, i);
                    break;
                  default:
                    if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
                    c[d].fn.apply(c[d].context, u);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (e, t, n) {
            return o(this, e, t, n, !1);
          }),
          (c.prototype.once = function (e, t, n) {
            return o(this, e, t, n, !0);
          }),
          (c.prototype.removeListener = function (e, t, n, i) {
            var a = r ? r + e : e;
            if (!this._events[a]) return this;
            if (!t) return (s(this, a), this);
            var o = this._events[a];
            if (o.fn) o.fn === t && (!i || o.once) && (!n || o.context === n) && s(this, a);
            else {
              for (var c = 0, l = [], u = o.length; c < u; c++)
                (o[c].fn !== t || (i && !o[c].once) || (n && o[c].context !== n)) && l.push(o[c]);
              l.length ? (this._events[a] = l.length === 1 ? l[0] : l) : s(this, a);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (e) {
            var t;
            return (
              e
                ? ((t = r ? r + e : e), this._events[t] && s(this, t))
                : ((this._events = new i()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          t !== void 0 && (t.exports = c));
      })),
      (wb = Cb().EventEmitter),
      (Tb = class {
        _emitter = new wb();
        eventNames() {
          return this._emitter.eventNames();
        }
        eventListeners() {
          let e = {};
          for (let t of this._emitter.eventNames()) e[t] = this._emitter.listeners(t);
          return e;
        }
        on(e, t) {
          this.addEventListener(e, t, !1, !1, this);
        }
        off(e, t) {
          this.removeEventListeners(e, t);
        }
        once(e, t) {
          this.addEventListener(e, t, !0, !1, this);
        }
        unique(e, t) {
          this.addEventListener(e, t, !1, !0, this);
        }
        addEventListener(e, t, n, r, i) {
          if (r) {
            for (let e of this._emitter.eventNames()) if (t === this._emitter.listeners(e)) return;
          }
          n === !0 ? this._emitter.once(e, t, i) : this._emitter.addListener(e, t, i);
        }
        removeEventListeners(e, t) {
          e ? this._emitter.removeListener(e, t) : this.removeAllEventListeners();
        }
        removeAllEventListeners() {
          this._emitter.removeAllListeners();
        }
        countEventListeners(e) {
          if (e) return this._emitter.listeners(e).length;
          {
            let e = 0;
            for (let t of this._emitter.eventNames()) e += this._emitter.listeners(t).length;
            return e;
          }
        }
        emit(e, ...t) {
          this._emitter.emit(e, ...t);
        }
      }),
      (Eb = (e) => {
        setTimeout(e, 1 / 60);
      }),
      (Db = Pt.requestAnimationFrame || Eb),
      (Ob = (e) => Db(e)),
      (kb = 1 / 60),
      (Ab = class extends Tb {
        _started = !1;
        _frame = 0;
        _frameTasks = [];
        addFrameTask(e) {
          this._frameTasks.push(e);
        }
        _processFrameTasks() {
          let e = this._frameTasks,
            t = e.length;
          if (t !== 0) {
            for (let n = 0; n < t; n++) e[n]?.();
            e.length = 0;
          }
        }
        static set TimeStep(e) {
          kb = e;
        }
        static get TimeStep() {
          return kb;
        }
        constructor(e = !1) {
          (super(), e && this.start());
        }
        start() {
          return (this._started || ((this._frame = 0), (this._started = !0), Ob(this.tick)), this);
        }
        stop() {
          return ((this._started = !1), this);
        }
        get frame() {
          return this._frame;
        }
        get time() {
          return this._frame * kb;
        }
        tick = () => {
          this._started &&
            (Ob(this.tick),
            this.emit(`update`, this._frame, kb),
            this.emit(`render`, this._frame, kb),
            this._processFrameTasks(),
            this._frame++);
        };
      }),
      (jb = /* @__PURE__ */ new Ab()),
      (Mb = (e) => ({
        correct: (t, { projectionDelta: n, treeScale: r }) => {
          if ((typeof t == `string` && (t = parseFloat(t)), t === 0)) return `0px`;
          let i = t;
          return (
            n && r && ((i = Math.round(t / n[e].scale / r[e])), (i = Math.max(i, 1))),
            i + `px`
          );
        },
      })),
      Le({
        borderTopWidth: Mb(`y`),
        borderLeftWidth: Mb(`x`),
        borderRightWidth: Mb(`x`),
        borderBottomWidth: Mb(`y`),
      }),
      (Nb = /* @__PURE__ */ M.createContext({
        getLayoutId: (e) => null,
        persistLayoutIdCache: () => {},
        top: !1,
        enabled: !0,
      })),
      (Pb = {
        background: void 0,
        display: `flex`,
        flexDirection: `column`,
        justifyContent: `center`,
        alignItems: `center`,
        lineHeight: `1.4em`,
        textOverflow: `ellipsis`,
        overflow: `hidden`,
        minHeight: 0,
        width: `100%`,
        height: `100%`,
      }),
      (Fb = {
        ...Pb,
        border: `1px solid rgba(149, 149, 149, 0.15)`,
        borderRadius: 6,
        fontSize: `12px`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        color: `#a5a5a5`,
      }),
      (Ib = {
        overflow: `hidden`,
        whiteSpace: `nowrap`,
        textOverflow: `ellipsis`,
        maxWidth: `100%`,
        flexShrink: 0,
        padding: `0 10px`,
      }),
      (Lb = { ...Ib, fontWeight: 500 }),
      (Rb = {
        ...Ib,
        whiteSpace: `pre`,
        maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
        WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`,
      }),
      (zb = (e) => e),
      (Bb =
        /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u),
      (Vb = /* #__PURE__ */ Lo(
        (e) =>
          Bb.test(e) || (e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91)
      )),
      (Hb = (e) => () => {
        La(e);
      }),
      (Ub = () => () => {}),
      (Wb = {
        imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
        useImageSource(e) {
          return e.src ?? ``;
        },
        useImageElement(e, t, n) {
          let r = Kb.useImageSource(e, t, n);
          return C(() => {
            let t = new Image();
            return ((t.src = r), e.srcSet && (t.srcset = e.srcSet), t);
          }, [r, e.srcSet]);
        },
        canRenderOptimizedCanvasImage() {
          return !1;
        },
        fontStore: {
          isSelectorLoaded() {
            return !0;
          },
          async loadFonts() {
            return { newlyLoadedFontCount: 0 };
          },
          async loadWebFontsFromSelectors() {
            return [];
          },
          async loadMissingFonts() {},
        },
        isOnPageCanvas: !1,
      }),
      (Gb = !1),
      (Kb = /* @__PURE__ */ new Proxy(Wb, {
        get(e, t, n) {
          return Reflect.has(e, t)
            ? Reflect.get(e, t, n)
            : [`getLogger`].includes(String(t))
              ? Ub()
              : Hb(
                  Gb
                    ? `${String(t)} is not available in this version of Framer.`
                    : `${String(t)} is only available inside of Framer. https://www.framer.com/`
                );
        },
      })),
      (qb = {
        isSelectorLoaded(e) {
          return Kb.fontStore.isSelectorLoaded(e);
        },
        loadFonts(e) {
          return Kb.fontStore.loadFonts(e);
        },
        loadWebFontsFromSelectors(e) {
          return Kb.fontStore.loadWebFontsFromSelectors(e);
        },
        loadMissingFonts(e, t) {
          return Kb.fontStore.loadMissingFonts(e, t);
        },
      }),
      (Jb = { borderRadius: `inherit`, cornerShape: `inherit` }),
      (Yb = { position: `absolute`, ...Jb, top: 0, right: 0, bottom: 0, left: 0 }),
      (Xb = `src`),
      (Zb = {
        isImageObject: function (e) {
          return !e || typeof e == `string` ? !1 : typeof e == `object` && Xb in e;
        },
      }),
      (Qb = /* @__PURE__ */ (() => {
        function e(e, t) {
          return { a: e, b: t };
        }
        return (
          (e.offset = (t, n) => {
            let r = es(Wa.angleFromX(t.a, t.b)),
              i = n * Math.sin(r),
              a = n * Math.cos(r);
            return e({ x: t.a.x + i, y: t.a.y - a }, { x: t.b.x + i, y: t.b.y - a });
          }),
          (e.intersection = (e, t, n) => {
            let r = e.a.x,
              i = e.a.y,
              a = e.b.x,
              o = e.b.y,
              s = t.a.x,
              c = t.a.y,
              l = t.b.x,
              u = t.b.y,
              d = (l - s) * (c - i) - (u - c) * (s - r),
              f = (l - s) * (o - i) - (u - c) * (a - r),
              p = (a - r) * (c - i) - (o - i) * (s - r);
            if ((d === 0 && f === 0) || f === 0) return null;
            let m = d / f,
              h = p / f;
            return n && (m < 0 || m > 1 || h < 0 || h > 1)
              ? null
              : { x: r + m * (a - r), y: i + m * (o - i) };
          }),
          (e.intersectionAngle = (e, t) => {
            let n = e.b.x - e.a.x,
              r = e.b.y - e.a.y,
              i = t.b.x - t.a.x,
              a = t.b.y - t.a.y;
            return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
          }),
          (e.isOrthogonal = (e) => e.a.x === e.b.x || e.a.y === e.b.y),
          (e.perpendicular = (t, n) => {
            let r = t.a.x - t.b.x,
              i = t.a.y - t.b.y;
            return e(Wa(n.x - i, n.y + r), n);
          }),
          (e.projectPoint = (t, n) => {
            let r = e.perpendicular(t, n);
            return e.intersection(t, r);
          }),
          (e.pointAtPercentDistance = (t, n) => {
            let r = e.distance(t),
              i = (n * r) / r;
            return { x: i * t.b.x + (1 - i) * t.a.x, y: i * t.b.y + (1 - i) * t.a.y };
          }),
          (e.distance = (e) => Wa.distance(e.a, e.b)),
          e
        );
      })()),
      (Z = {
        equals: function (e, t) {
          return e === t
            ? !0
            : !e || !t
              ? !1
              : e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        },
        from: (e) => ({ x: e.x, y: e.y, width: e.width, height: e.height }),
        atOrigin: (e) => ({ x: 0, y: 0, width: e.width, height: e.height }),
        fromTwoPoints: (e, t) => ({
          x: Math.min(e.x, t.x),
          y: Math.min(e.y, t.y),
          width: Math.abs(e.x - t.x),
          height: Math.abs(e.y - t.y),
        }),
        fromRect: (e) => ({
          x: e.left,
          y: e.top,
          width: e.right - e.left,
          height: e.bottom - e.top,
        }),
        multiply: (e, t) => ({ x: e.x * t, y: e.y * t, width: e.width * t, height: e.height * t }),
        divide: (e, t) => Z.multiply(e, 1 / t),
        offset: (e, t) => {
          let n = typeof t.x == `number` ? t.x : 0,
            r = typeof t.y == `number` ? t.y : 0;
          return { ...e, x: e.x + n, y: e.y + r };
        },
        inflate: (e, t) => {
          if (t === 0) return e;
          let n = 2 * t;
          return { x: e.x - t, y: e.y - t, width: e.width + n, height: e.height + n };
        },
        pixelAligned: (e) => {
          let t = Math.round(e.x),
            n = Math.round(e.y),
            r = Math.round(e.x + e.width),
            i = Math.round(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        halfPixelAligned: (e) => {
          let t = Math.round(e.x * 2) / 2,
            n = Math.round(e.y * 2) / 2,
            r = Math.round((e.x + e.width) * 2) / 2,
            i = Math.round((e.y + e.height) * 2) / 2;
          return { x: t, y: n, width: Math.max(r - t, 1), height: Math.max(i - n, 1) };
        },
        round: (e, t = 0) => ({
          x: Va(e.x, t),
          y: Va(e.y, t),
          width: Va(e.width, t),
          height: Va(e.height, t),
        }),
        roundToOutside: (e) => {
          let t = Math.floor(e.x),
            n = Math.floor(e.y),
            r = Math.ceil(e.x + e.width),
            i = Math.ceil(e.y + e.height);
          return { x: t, y: n, width: Math.max(r - t, 0), height: Math.max(i - n, 0) };
        },
        minX: (e) => e.x,
        maxX: (e) => e.x + e.width,
        minY: (e) => e.y,
        maxY: (e) => e.y + e.height,
        positions: (e) => ({
          minX: e.x,
          midX: e.x + e.width / 2,
          maxX: Z.maxX(e),
          minY: e.y,
          midY: e.y + e.height / 2,
          maxY: Z.maxY(e),
        }),
        center: (e) => ({ x: e.x + e.width / 2, y: e.y + e.height / 2 }),
        boundingRectFromPoints: (e) => {
          let t = 1 / 0,
            n = -1 / 0,
            r = 1 / 0,
            i = -1 / 0;
          for (let a = 0; a < e.length; a++) {
            let o = e[a];
            ((t = Math.min(t, o.x)),
              (n = Math.max(n, o.x)),
              (r = Math.min(r, o.y)),
              (i = Math.max(i, o.y)));
          }
          return { x: t, y: r, width: n - t, height: i - r };
        },
        fromPoints: (e) => {
          let [t, n, r, i] = e,
            { x: a, y: o } = t;
          return { x: a, y: o, width: Wa.distance(t, n), height: Wa.distance(t, i) };
        },
        merge: (...e) => {
          let t = { x: Math.min(...e.map(Z.minX)), y: Math.min(...e.map(Z.minY)) },
            n = { x: Math.max(...e.map(Z.maxX)), y: Math.max(...e.map(Z.maxY)) };
          return Z.fromTwoPoints(t, n);
        },
        intersection: (e, t) => {
          let n = Math.max(e.x, t.x),
            r = Math.min(e.x + e.width, t.x + t.width),
            i = Math.max(e.y, t.y),
            a = Math.min(e.y + e.height, t.y + t.height);
          return { x: n, y: i, width: r - n, height: a - i };
        },
        points: (e) => [
          { x: Z.minX(e), y: Z.minY(e) },
          { x: Z.minX(e), y: Z.maxY(e) },
          { x: Z.maxX(e), y: Z.minY(e) },
          { x: Z.maxX(e), y: Z.maxY(e) },
        ],
        pointsAtOrigin: (e) => [
          { x: 0, y: 0 },
          { x: e.width, y: 0 },
          { x: e.width, y: e.height },
          { x: 0, y: e.height },
        ],
        transform: (e, t) => {
          let { x: n, y: r } = t.transformPoint({ x: e.x, y: e.y }),
            { x: i, y: a } = t.transformPoint({ x: e.x + e.width, y: e.y }),
            { x: o, y: s } = t.transformPoint({ x: e.x + e.width, y: e.y + e.height }),
            { x: c, y: l } = t.transformPoint({ x: e.x, y: e.y + e.height }),
            u = Math.min(n, i, o, c),
            d = Math.max(n, i, o, c) - u,
            f = Math.min(r, a, s, l);
          return { x: u, y: f, width: d, height: Math.max(r, a, s, l) - f };
        },
        containsPoint: (e, t) =>
          !(
            t.x < Z.minX(e) ||
            t.x > Z.maxX(e) ||
            t.y < Z.minY(e) ||
            t.y > Z.maxY(e) ||
            Number.isNaN(e.x) ||
            Number.isNaN(e.y)
          ),
        containsRect: (e, t) => {
          for (let n of Z.points(t)) if (!Z.containsPoint(e, n)) return !1;
          return !0;
        },
        toCSS: (e) => ({
          display: `block`,
          transform: `translate(${e.x}px, ${e.y}px)`,
          width: `${e.width}px`,
          height: `${e.height}px`,
        }),
        inset: (e, t) => ({
          x: e.x + t,
          y: e.y + t,
          width: Math.max(0, e.width - 2 * t),
          height: Math.max(0, e.height - 2 * t),
        }),
        intersects: (e, t) =>
          !(t.x >= Z.maxX(e) || Z.maxX(t) <= e.x || t.y >= Z.maxY(e) || Z.maxY(t) <= e.y),
        overlapHorizontally: (e, t) => {
          let n = Z.maxX(e),
            r = Z.maxX(t);
          return n > t.x && r > e.x;
        },
        overlapVertically: (e, t) => {
          let n = Z.maxY(e),
            r = Z.maxY(t);
          return n > t.y && r > e.y;
        },
        doesNotIntersect: (e, t) => !t.some((t) => Z.intersects(t, e)),
        isEqual: (e, t) => Z.equals(e, t),
        cornerPoints: (e) => {
          let t = e.x,
            n = e.x + e.width,
            r = e.y,
            i = e.y + e.height;
          return [
            { x: t, y: r },
            { x: n, y: r },
            { x: n, y: i },
            { x: t, y: i },
          ];
        },
        midPoints: (e) => {
          let t = e.x,
            n = e.x + e.width / 2,
            r = e.x + e.width,
            i = e.y,
            a = e.y + e.height / 2,
            o = e.y + e.height;
          return [
            { x: n, y: i },
            { x: r, y: a },
            { x: n, y: o },
            { x: t, y: a },
          ];
        },
        pointDistance: (e, t) => {
          let n = 0,
            r = 0;
          return (
            t.x < e.x ? (n = e.x - t.x) : t.x > Z.maxX(e) && (n = t.x - Z.maxX(e)),
            t.y < e.y ? (r = e.y - t.y) : t.y > Z.maxY(e) && (r = t.y - Z.maxY(e)),
            Wa.distance({ x: n, y: r }, { x: 0, y: 0 })
          );
        },
        delta: (e, t) => {
          let n = { x: Z.minX(e), y: Z.minY(e) },
            r = { x: Z.minX(t), y: Z.minY(t) };
          return { x: n.x - r.x, y: n.y - r.y };
        },
        withMinSize: (e, t) => {
          let { width: n, height: r } = t,
            i = e.width - n,
            a = e.height - r;
          return {
            width: Math.max(e.width, n),
            height: Math.max(e.height, r),
            x: e.width < n ? e.x + i / 2 : e.x,
            y: e.height < r ? e.y + a / 2 : e.y,
          };
        },
        anyPointsOutsideRect: (e, t) => {
          let n = Z.minX(e),
            r = Z.minY(e),
            i = Z.maxX(e),
            a = Z.maxY(e);
          for (let e of t) if (e.x < n || e.x > i || e.y < r || e.y > a) return !0;
          return !1;
        },
        edges: (e) => {
          let [t, n, r, i] = Z.cornerPoints(e);
          return [Qb(t, n), Qb(n, r), Qb(r, i), Qb(i, t)];
        },
        rebaseRectOnto: (e, t, n, r) => {
          let i = { ...e };
          switch (n) {
            case `bottom`:
            case `top`:
              switch (r) {
                case `start`:
                  i.x = t.x;
                  break;
                case `center`:
                  i.x = t.x + t.width / 2 - e.width / 2;
                  break;
                case `end`:
                  i.x = t.x + t.width - e.width;
                  break;
                default:
                  U(r);
              }
              break;
            case `left`:
              i.x = t.x - e.width;
              break;
            case `right`:
              i.x = t.x + t.width;
              break;
            default:
              U(n);
          }
          switch (n) {
            case `left`:
            case `right`:
              switch (r) {
                case `start`:
                  i.y = t.y;
                  break;
                case `center`:
                  i.y = t.y + t.height / 2 - e.height / 2;
                  break;
                case `end`:
                  i.y = t.y + t.height - e.height;
                  break;
                default:
                  U(r);
              }
              break;
            case `top`:
              i.y = t.y - e.height;
              break;
            case `bottom`:
              i.y = t.y + t.height;
              break;
            default:
              U(n);
          }
          return i;
        },
        constrain: (e, t) => {
          if (!t) return e;
          let n = Math.max(e.y, t.y);
          n = Math.min(n, t.y + t.height - e.height);
          let r = Math.max(e.x, t.x);
          return (
            (r = Math.min(r, t.x + t.width - e.width)),
            { x: r, y: n, width: e.width, height: e.height }
          );
        },
        closestEdge: (e, t) => {
          let n = Z.center(e),
            r = Qb(t, n),
            i = Z.edges(e);
          for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t && Qb.intersection(r, t, !0)) {
              let n = $b[e];
              return (H(n, () => `Invalid edge name: ${JSON.stringify($b)}`), { edge: t, name: n });
            }
          }
        },
        closestRect: (e, t) => {
          let n = 0,
            r = e[0];
          H(r, `Rect array is empty`);
          let i = Z.pointDistance(r, t);
          for (let a = 1; a < e.length; a += 1) {
            let o = e[a];
            H(o);
            let s = Z.pointDistance(o, t);
            if ((s < i && ((n = a), (r = o), (i = s)), i === 0)) break;
          }
          return { rect: r, index: n };
        },
      }),
      ($b = [`top`, `right`, `bottom`, `left`]),
      (ex = {
        quickfix: (e) => (
          (ts(e.widthType) || ts(e.heightType)) && (e.aspectRatio = null),
          q(e.aspectRatio) &&
            (e.left && e.right && (e.widthType = 0),
            e.top && e.bottom && (e.heightType = 0),
            e.left && e.right && e.top && e.bottom && (e.bottom = !1),
            e.widthType !== 0 && e.heightType !== 0 && (e.heightType = 0)),
          e.left &&
            e.right &&
            ((e.fixedSize || ts(e.widthType) || q(e.maxWidth)) && (e.right = !1),
            (e.widthType = 0)),
          e.top &&
            e.bottom &&
            ((e.fixedSize || ts(e.heightType) || q(e.maxHeight)) && (e.bottom = !1),
            (e.heightType = 0)),
          e
        ),
      }),
      (tx = {
        fromProperties: (e) => {
          let {
              left: t,
              right: n,
              top: r,
              bottom: i,
              width: a,
              height: o,
              centerX: s,
              centerY: c,
              aspectRatio: l,
              autoSize: u,
            } = e,
            d = ex.quickfix({
              left: q(t) || za(t),
              right: q(n) || za(n),
              top: q(r) || za(r),
              bottom: q(i) || za(i),
              widthType: ns(a),
              heightType: ns(o),
              aspectRatio: l || null,
              fixedSize: u === !0,
            }),
            f = null,
            p = null,
            m = 0,
            h = 0;
          if (d.widthType !== 0 && typeof a == `string`) {
            let e = parseFloat(a);
            a.endsWith(`fr`)
              ? ((m = 3), (f = e))
              : a === `auto`
                ? (m = 2)
                : ((m = 1), (f = e / 100));
          } else a !== void 0 && typeof a != `string` && (f = sb.getNumber(a));
          if (d.heightType !== 0 && typeof o == `string`) {
            let e = parseFloat(o);
            o.endsWith(`fr`)
              ? ((h = 3), (p = e))
              : o === `auto`
                ? (h = 2)
                : ((h = 1), (p = parseFloat(o) / 100));
          } else o !== void 0 && typeof o != `string` && (p = sb.getNumber(o));
          let g = 0.5,
            _ = 0.5;
          return (
            s && (g = parseFloat(s) / 100),
            c && (_ = parseFloat(c) / 100),
            {
              left: d.left ? sb.getNumber(t) : null,
              right: d.right ? sb.getNumber(n) : null,
              top: d.top ? sb.getNumber(r) : null,
              bottom: d.bottom ? sb.getNumber(i) : null,
              widthType: m,
              heightType: h,
              width: f,
              height: p,
              aspectRatio: d.aspectRatio || null,
              centerAnchorX: g,
              centerAnchorY: _,
            }
          );
        },
        toSize: (e, t, n, r) => {
          let i = null,
            a = null,
            o = t?.sizing ? sb.getNumber(t?.sizing.width) : null,
            s = t?.sizing ? sb.getNumber(t?.sizing.height) : null,
            c = cs(e.left, e.right);
          if (o && q(c)) i = o - c;
          else if (n && ts(e.widthType)) i = n.width;
          else if (q(e.width))
            switch (e.widthType) {
              case 0:
                i = e.width;
                break;
              case 3:
                i = r ? (r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width) * e.width : null;
                break;
              case 1:
              case 4:
                o && (i = o * e.width);
                break;
              case 2:
              case 5:
                break;
              default:
                U(e.widthType);
            }
          let l = cs(e.top, e.bottom);
          if (s && q(l)) a = s - l;
          else if (n && ts(e.heightType)) a = n.height;
          else if (q(e.height))
            switch (e.heightType) {
              case 0:
                a = e.height;
                break;
              case 3:
                a = r
                  ? (r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height) * e.height
                  : null;
                break;
              case 1:
              case 4:
                s && (a = s * e.height);
                break;
              case 2:
              case 5:
                break;
              default:
                U(e.heightType);
            }
          return ss(i, a, e, { height: s ?? 0, width: o ?? 0 }, t?.viewport);
        },
        toRect: (e, t = null, n = null, r = !1, i = null) => {
          let a = e.left || 0,
            o = e.top || 0,
            { width: s, height: c } = tx.toSize(e, t, n, i),
            l = t?.positioning ?? null,
            u = l ? sb.getNumber(l.width) : null,
            d = l ? sb.getNumber(l.height) : null;
          (e.left === null
            ? u && e.right !== null
              ? (a = u - e.right - s)
              : u && (a = e.centerAnchorX * u - s / 2)
            : (a = e.left),
            e.top === null
              ? d && e.bottom !== null
                ? (o = d - e.bottom - c)
                : d && (o = e.centerAnchorY * d - c / 2)
              : (o = e.top));
          let f = { x: a, y: o, width: s, height: c };
          return r ? Z.pixelAligned(f) : f;
        },
      }),
      (nx = 200),
      (rx = 200),
      (ix = /* @__PURE__ */ M.createContext({ parentSize: 0 })),
      (ax = (e) => {
        let t = gs(),
          { parentSize: n, children: r } = e,
          i = M.useMemo(() => ({ parentSize: n }), [vs(n), ys(n)]);
        return t === 1 ? r || null : /* @__PURE__ */ E(ix.Provider, { value: i, children: r });
      }),
      (ox = /* @__PURE__ */ M.createContext(void 0)),
      (sx = `style[data-framer-css-ssr-minified]`),
      (cx = /* #__PURE__ */ (() => {
        if (!sr()) return /* @__PURE__ */ new Set();
        let e = document.querySelector(sx)?.getAttribute(`data-framer-components`);
        return e ? new Set(e.split(` `)) : /* @__PURE__ */ new Set();
      })()),
      (lx = `data-framer-css-ssr`),
      (ux = (e, t, n) => (
        Ts() &&
          n !== void 0 &&
          !Je(t) &&
          (Array.isArray(t)
            ? t
            : t.split(`
`)
          ).filter(Boolean),
        M.forwardRef((r, i) => {
          let { sheet: a, cache: o } = M.useContext(ox) ?? {},
            s = n;
          if (!sr()) {
            Je(t) && (t = t(Es(), r));
            let e = Array.isArray(t)
              ? t.join(`
`)
              : t;
            fx.add(e, s);
          }
          return (
            c(() => {
              (s && cx.has(s)) ||
                (Je(t)
                  ? t(Es(), r)
                  : Array.isArray(t)
                    ? t
                    : t.split(`
`)
                ).forEach((e) => e && lt(e, a, o));
            }, []),
            /* @__PURE__ */ E(e, { ...r, ref: i })
          );
        })
      )),
      (dx = class {
        styles = /* @__PURE__ */ new Set();
        componentIds = /* @__PURE__ */ new Set();
        add(e, t) {
          (this.styles.add(e), t && this.componentIds.add(t));
        }
        getStyles() {
          return this.styles;
        }
        getComponentIds() {
          return this.componentIds;
        }
        clear() {
          (this.styles.clear(), this.componentIds.clear());
        }
      }),
      (fx = /* @__PURE__ */ new dx()),
      (hx = /* @__PURE__ */ ir()),
      (gx = /* @__PURE__ */ M.createContext(!1)),
      (_x = class {
        sharedResizeObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor() {
          this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
        }
        updateResizedElements(e) {
          for (let t of e) {
            let e = this.callbacks.get(t.target);
            e && e(t.contentRect);
          }
        }
        observeElementWithCallback(e, t) {
          (this.sharedResizeObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          (this.sharedResizeObserver.unobserve(e), this.callbacks.delete(e));
        }
      }),
      (vx = sr() ? new _x() : void 0),
      (yx = `0.000001px`),
      (bx = ` translateZ(${yx})`),
      (xx = lr() || ar() || ur()),
      (Sx = /* @__PURE__ */ (() => {
        class e extends b {
          static defaultProps = {};
          static applyWillChange(e, t, n) {
            e.willChangeTransform && (n ? Us(t) : Ws(t));
          }
          layerElement = null;
          setLayerElement = (e) => {
            this.layerElement = e;
          };
          shouldComponentUpdate(e, t) {
            return e._needsMeasure || this.state !== t || !bn(this.props, e);
          }
          componentDidUpdate(e) {
            zb(this.props).clip &&
              zb(this.props).radius === 0 &&
              zb(e).radius !== 0 &&
              Ks(this.layerElement, `overflow`, `hidden`, !1);
          }
        }
        return e;
      })()),
      (Cx = (e) => {
        let t = 0,
          n,
          r;
        if (e.length === 0) return t;
        for (n = 0; n < e.length; n++) ((r = e.charCodeAt(n)), (t = (t << 5) - t + r), (t |= 0));
        return t;
      }),
      (wx = {
        hueRotate: (e, t) => X.toHslString(X.hueRotate(X(e), t)),
        setAlpha: (e, t) => X.toRgbString(X.alpha(X(e), t)),
        getAlpha: (e) => {
          let t = lo(e);
          return t ? t.a : 1;
        },
        multiplyAlpha: (e, t) => X.toRgbString(X.multiplyAlpha(X(e), t)),
        toHexValue: (e) => X.toHex(X(e)).toUpperCase(),
        toHex: (e) => X.toHexString(X(e)).toUpperCase(),
        toRgb: (e) => X.toRgb(X(e)),
        toRgbString: (e) => X.toRgbString(X(e)),
        toHSV: (e) => X.toHsv(X(e)),
        toHSL: (e) => X.toHsl(X(e)),
        toHslString: (e) => X.toHslString(X(e)),
        toHsvString: (e) => X.toHsvString(X(e)),
        hsvToHSLString: (e) => X.toHslString(X(Za(e.h, e.s, e.v, e.a))),
        hsvToHexValue: (e) => X.toHex(X(Za(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToHex: (e) => X.toHexString(X(Za(e.h, e.s, e.v, e.a))).toUpperCase(),
        hsvToRgbString: (e) => X.toRgbString(X(Za(e.h, e.s, e.v, e.a))),
        hsvToString: (e) => Za(e.h, e.s, e.v),
        rgbaToString: (e) => X.toRgbString(X(e)),
        rgbToHexValue: (e) => X.toHex(X(e)),
        rgbToHexString: (e) => X.toHexString(X(e)),
        hslToString: (e) => X.toHslString(X(e)),
        hslToRgbString: (e) => X.toRgbString(X(e)),
        toColorPickerSquare: (e) => X.toRgbString(X({ h: e, s: 1, l: 0.5, a: 1 })),
        isValid: (e) => X(e).isValid !== !1,
        equals: (e, t) =>
          X.isP3String(e) || X.isP3String(t)
            ? e === t
            : (typeof e == `string` && (e = X(e)),
              typeof t == `string` && (t = X(t)),
              X.equal(e, t)),
        toHexOrRgbaString: (e) => {
          let t = X(e);
          return t.a === 1 ? X.toHexString(t) : X.toRgbString(t);
        },
        toFormatString: (e) => (X.isP3String(e) ? e : X.toRgbString(X(e))),
      }),
      (Tx = /var\(.+\)/u),
      (Ex = /* @__PURE__ */ new Map()),
      (Dx = [`stops`]),
      (Ox = [`start`, `end`]),
      (kx = [`angle`, `alpha`]),
      (Ax = {
        isLinearGradient: (e) => V(e) && kx.every((t) => t in e) && (ec(e) || $s(e)),
        hash: (e) => e.angle ^ Qs(e, e.alpha),
        toCSS: (e, t, n) => {
          let r = Zs(e, e.alpha),
            i = t === void 0 ? e.angle : t;
          return `linear-gradient(${Math.round(i)}deg, ${r.map((e) => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
        },
      }),
      (jx = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`]),
      (Mx = {
        isRadialGradient: (e) => V(e) && jx.every((t) => t in e) && (ec(e) || $s(e)),
        hash: (e) =>
          e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ Qs(e, e.alpha),
        toCSS: (e, t) => {
          let { alpha: n, widthFactor: r, heightFactor: i, centerAnchorX: a, centerAnchorY: o } = e,
            s = Zs(e, n),
            c = s.map((e, n) => {
              let r = s[n + 1],
                i = e.position === 1 && r?.position === 1 ? e.position - 1e-4 : e.position;
              return `${t?.(e.value) ?? e.value} ${i * 100}%`;
            });
          return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
        },
      }),
      (Nx = [
        `onClick`,
        `onDoubleClick`,
        `onMouse`,
        `onMouseDown`,
        `onMouseUp`,
        `onTapDown`,
        `onTap`,
        `onTapUp`,
        `onPointer`,
        `onPointerDown`,
        `onPointerUp`,
        `onTouch`,
        `onTouchDown`,
        `onTouchUp`,
      ]),
      (Px = /* @__PURE__ */ new Set([...Nx, ...Nx.map((e) => `${e}Capture`)])),
      (Fx = `overflow`),
      (Ix = { x: 0, y: 0, width: 200, height: 200 }),
      (Lx = /* @__PURE__ */ new Set([
        `width`,
        `height`,
        `opacity`,
        `overflow`,
        `radius`,
        `background`,
        `color`,
        `x`,
        `y`,
        `z`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `skew`,
        `skewX`,
        `skewY`,
        `originX`,
        `originY`,
        `originZ`,
      ])),
      (Rx = /* @__PURE__ */ D(function (e, n) {
        let { name: r, center: i, border: a, _border: o, __portal: s } = e,
          { props: c, children: l } = Ns(e),
          u = dc(c),
          d = Fs(e),
          f = oc(e),
          p = _(null),
          m = n ?? p,
          h = {
            "data-framer-component-type": e.componentType ?? `Frame`,
            "data-framer-cursor": f,
            "data-framer-highlight": f === `pointer` || void 0,
            "data-layoutid": d,
            "data-framer-offset-parent-id": zb(e)[`data-framer-offset-parent-id`],
          };
        !fc(e) && r && (zb(h)[`data-framer-name`] = r);
        let [g, y] = uc(c),
          b = lc(c),
          x = Ss(b),
          S = i && !(y && !x && us(b)) ? i : void 0;
        (S ? (u.transformTemplate ||= Ps(i)) : (u.transformTemplate ||= void 0),
          Object.assign(h, js(S, c.style)),
          Vs(e, m));
        let C = Xo(e),
          T = pc(c, b, y, t(gx)),
          D = bs(
            /* @__PURE__ */ w(v, {
              children: [
                C
                  ? /* @__PURE__ */ E(Ko, {
                      alt: e.alt ?? ``,
                      image: C,
                      containerSize: y ?? void 0,
                      nodeId: e.id && Ms(e.id),
                      layoutId: d,
                    })
                  : null,
                l,
                /* @__PURE__ */ E(Jo, { ...o, border: a, layoutId: d }),
              ],
            }),
            T
          ),
          O = ws(e.as),
          k = Cs(C);
        return (
          e.fitImageDimension &&
            k &&
            ((g[e.fitImageDimension] = `auto`), (g.aspectRatio = k.width / k.height)),
          /* @__PURE__ */ w(O, { ...h, ...u, layoutId: d, style: g, ref: m, children: [D, s] })
        );
      })),
      (zx = /* @__PURE__ */ ks(
        /* @__PURE__ */ D(function (e, t) {
          let { visible: n = !0 } = e;
          return n ? /* @__PURE__ */ E(Rx, { ...e, ref: t }) : null;
        })
      )),
      (Bx = `__LAYOUT_TREE_ROOT`),
      (Vx = /* @__PURE__ */ M.createContext({
        schedulePromoteTree: () => {},
        scheduleProjectionDidUpdate: () => {},
        initLead: () => {},
      })),
      (Hx = class extends b {
        shouldAnimate = !1;
        transition;
        lead;
        follow;
        scheduledPromotion = !1;
        scheduledDidUpdate = !1;
        getSnapshotBeforeUpdate() {
          if (!this.scheduledPromotion || !this.lead || !this.follow) return null;
          let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
          return (
            this.lead.projectionNodes.forEach((t) => {
              t?.promote({
                needsReset: e,
                transition: this.shouldAnimate ? this.transition : void 0,
                preserveFollowOpacity:
                  t.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.follow?.isExiting,
              });
            }),
            this.shouldAnimate
              ? (this.follow.layoutMaybeMutated = !0)
              : this.scheduleProjectionDidUpdate(),
            (this.lead.layoutMaybeMutated = !1),
            (this.transition = void 0),
            (this.scheduledPromotion = !1),
            null
          );
        }
        componentDidUpdate() {
          if (!this.lead) return null;
          this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), !1);
        }
        scheduleProjectionDidUpdate = () => {
          this.scheduledDidUpdate = !0;
        };
        schedulePromoteTree = (e, t, n) => {
          ((this.follow = this.lead),
            (this.shouldAnimate = n),
            (this.lead = e),
            (this.transition = t),
            (this.scheduledPromotion = !0));
        };
        initLead = (e, t) => {
          ((this.follow = this.lead),
            (this.lead = e),
            this.follow && t && (this.follow.layoutMaybeMutated = !0));
        };
        sharedLayoutContext = {
          schedulePromoteTree: this.schedulePromoteTree,
          scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
          initLead: this.initLead,
        };
        render() {
          return /* @__PURE__ */ E(Vx.Provider, {
            value: this.sharedLayoutContext,
            children: this.props.children,
          });
        }
      }),
      (Ux = { width: `100%`, height: `100%`, backgroundColor: `none` }),
      (Wx = class {
        sharedIntersectionObserver;
        callbacks = /* @__PURE__ */ new WeakMap();
        constructor(e) {
          this.sharedIntersectionObserver = new IntersectionObserver(
            this.intersectionObserverCallback.bind(this),
            e
          );
        }
        intersectionObserverCallback(e, t) {
          for (let n of e) {
            let e = this.callbacks.get(n.target);
            e && e(n, t);
          }
        }
        observeElementWithCallback(e, t) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.observe(e), this.callbacks.set(e, t));
        }
        unobserve(e) {
          this.sharedIntersectionObserver &&
            (this.sharedIntersectionObserver.unobserve(e), this.callbacks.delete(e));
        }
        get root() {
          return this.sharedIntersectionObserver?.root;
        }
      }),
      (Gx = /* @__PURE__ */ k(/* @__PURE__ */ new Map())),
      (Kx = typeof IntersectionObserver > `u` ? Et : xc),
      (qx = /* @__PURE__ */ Array(100)
        .fill(void 0)
        .map((e, t) => t * 0.01)),
      (Jx = /* @__PURE__ */ M.createContext(null)),
      (Yx = class extends b {
        layoutMaybeMutated = !1;
        projectionNodes = /* @__PURE__ */ new Map();
        rootProjectionNode;
        isExiting;
        componentDidMount() {
          this.props.isLead &&
            this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
        }
        shouldComponentUpdate(e) {
          let {
            isLead: t,
            isExiting: n,
            isOverlayed: r,
            animatesLayout: i,
            transition: a,
            sharedLayoutContext: o,
          } = e;
          if (((this.isExiting = n), t === void 0)) return !0;
          let s = !this.props.isLead && t,
            c = this.props.isExiting && !n,
            l = s || c,
            u = !!this.props.isLead && !t,
            d = this.props.isOverlayed !== r;
          return (
            (l || u) && this.projectionNodes.forEach((e) => e?.willUpdate()),
            l ? o.schedulePromoteTree(this, a, !!i) : d && o.scheduleProjectionDidUpdate(),
            !!l && !!i
          );
        }
        shouldPreserveFollowOpacity = (e) =>
          e.options.layoutId === `__LAYOUT_TREE_ROOT` && !this.props.isExiting;
        switchLayoutGroupContext = {
          register: (e) => this.addChild(e),
          deregister: (e) => this.removeChild(e),
          transition:
            this.props.isLead !== void 0 && this.props.animatesLayout
              ? this.props.transition
              : void 0,
          shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity,
        };
        addChild(e) {
          let t = e.options.layoutId;
          t && (this.projectionNodes.set(t, e), this.setRootChild(e));
        }
        setRootChild(e) {
          if (!this.rootProjectionNode) return (this.rootProjectionNode = e);
          this.rootProjectionNode =
            this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
        }
        removeChild(e) {
          let t = e.options.layoutId;
          t && this.projectionNodes.delete(t);
        }
        render() {
          return /* @__PURE__ */ E(Ve.Provider, {
            value: this.switchLayoutGroupContext,
            children: this.props.children,
          });
        }
      }),
      (Xx = (e) => {
        let t = M.useContext(Vx);
        return /* @__PURE__ */ E(Yx, { ...e, sharedLayoutContext: t });
      }),
      (Zx = /* @__PURE__ */ M.createContext(!0)),
      (Qx = /* @__PURE__ */ k({ register: () => {}, deregister: () => {} })),
      ($x = ({ isCurrent: e, isOverlayed: t, children: n }) => {
        let r = Dc(),
          i = u(
            (e) => {
              r.has(e)
                ? console.warn(`NavigationTargetWrapper: already registered`)
                : r.set(e, void 0);
            },
            [r]
          ),
          a = u(
            (e) => {
              (r.get(e)?.(), r.delete(e));
            },
            [r]
          ),
          o = _({ register: i, deregister: a }).current;
        return (
          N(
            () => (
              r.forEach((n, i) => {
                let a = i(e, t);
                r.set(i, Je(a) ? a : void 0);
              }),
              () => {
                r.forEach((e, t) => {
                  e && (e(), r.set(t, void 0));
                });
              }
            ),
            [e, t, r]
          ),
          /* @__PURE__ */ E(Qx.Provider, { value: o, children: n })
        );
      }),
      (eS = /* @__PURE__ */ M.memo(function ({
        isLayeredContainer: e,
        isCurrent: n,
        isPrevious: r,
        isOverlayed: i = !1,
        visible: a,
        transitionProps: o,
        children: s,
        backdropColor: c,
        onTapBackdrop: l,
        backfaceVisible: u,
        exitBackfaceVisible: d,
        animation: f,
        exitAnimation: p,
        instant: m,
        initialProps: h,
        exitProps: g,
        position: v = { top: 0, right: 0, bottom: 0, left: 0 },
        withMagicMotion: y,
        index: b,
        areMagicMotionLayersPresent: x,
        id: S,
        isInitial: C,
      }) {
        let T = ue(),
          D = t(Ne),
          { persistLayoutIdCache: O } = t(Nb),
          k = _({
            wasCurrent: void 0,
            wasPrevious: !1,
            wasBeingRemoved: !1,
            wasReset: !0,
            origins: Ac({}, h, o),
          }),
          A = _(null),
          j = D !== null && !D.isPresent;
        (n && k.current.wasCurrent === void 0 && O(),
          N(() => {
            if (e || !T) return;
            if (j) {
              k.current = { ...k.current, wasBeingRemoved: j };
              return;
            }
            let { wasPrevious: t, wasCurrent: i } = k.current,
              a = (n && !i) || (!j && k.current.wasBeingRemoved && n),
              s = r && !t,
              c = Ac(k.current.origins, h, o),
              l = k.current.wasReset;
            (a || s
              ? (T.stop(), T.start({ zIndex: b, ...c, ...o }), (l = !1))
              : l === !1 && (T.stop(), T.set({ zIndex: b, ...tS, opacity: 0 }), (l = !0)),
              (k.current = {
                wasCurrent: !!n,
                wasPrevious: !!r,
                wasBeingRemoved: !1,
                wasReset: l,
                origins: c,
              }));
          }, [n, r, j]));
        let M = m ? { type: !1 } : `velocity` in f ? { ...f, velocity: 0 } : f,
          ee = m ? { type: !1 } : p || f,
          P = { ...v };
        ((P.left === void 0 || P.right === void 0) && (P.width = `auto`),
          (P.top === void 0 || P.bottom === void 0) && (P.height = `auto`));
        let te = (jc(o) || jc(h)) && (e || n || r) ? 1200 : void 0,
          ne = { ...tS, ...k.current.origins },
          re = e
            ? {
                initial: { ...ne, ...h },
                animate: { ...ne, ...o, transition: M },
                exit: { ...ne, ...g, transition: f },
              }
            : { animate: T, exit: { ...ne, ...g, transition: ee } },
          F = !(j || x === !1),
          ie = !!n && F,
          ae = n && C;
        return /* @__PURE__ */ w(zx, {
          "data-framer-component-type": `NavigationContainerWrapper`,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`,
            transformStyle: `flat`,
            backgroundColor: `transparent`,
            overflow: `hidden`,
            zIndex: e || j || (n && y) ? b : void 0,
            pointerEvents: void 0,
            visibility: a ? `visible` : `hidden`,
            perspective: te,
          },
          children: [
            e &&
              /* @__PURE__ */ E(zx, {
                width: `100%`,
                height: `100%`,
                "data-framer-component-type": `NavigationContainerBackdrop`,
                transition: f,
                initial: { opacity: m && a ? 1 : 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                backgroundColor: c || `transparent`,
                onTap: j ? void 0 : l,
              }),
            /* @__PURE__ */ E(zx, {
              ...P,
              ...re,
              transition: {
                default: M,
                originX: { type: !1 },
                originY: { type: !1 },
                originZ: { type: !1 },
              },
              backgroundColor: `transparent`,
              backfaceVisible: j ? d : u,
              "data-framer-component-type": `NavigationContainer`,
              "data-framer-is-current-navigation-target": !!n,
              style: { pointerEvents: void 0, opacity: ae || e || (n && y) ? 1 : 0 },
              "data-is-present": F ? void 0 : !1,
              ref: A,
              children: /* @__PURE__ */ E(Jx.Provider, {
                value: A,
                children: /* @__PURE__ */ E(Zx.Provider, {
                  value: ie,
                  children: /* @__PURE__ */ E($x, {
                    isCurrent: ie,
                    isOverlayed: i,
                    children: /* @__PURE__ */ E(Xx, {
                      isLead: n,
                      animatesLayout: !!y,
                      transition: M,
                      isExiting: !F,
                      isOverlayed: i,
                      id: S,
                      children: s,
                    }),
                  }),
                }),
              }),
            }),
          ],
        });
      }, kc)),
      (tS = {
        x: 0,
        y: 0,
        z: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: 0.5,
        originY: 0.5,
        originZ: 0,
        opacity: 1,
      }),
      (nS = class {
        warning = () => {
          La(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
        };
        goBack = () => this.warning();
        instant = () => this.warning();
        fade = () => this.warning();
        push = () => this.warning();
        modal = () => this.warning();
        overlay = () => this.warning();
        flip = () => this.warning();
        customTransition = () => this.warning();
        magicMotion = () => this.warning();
      }),
      (rS = /* @__PURE__ */ k(/* @__PURE__ */ new nS())),
      (iS = {
        Fade: { exit: { opacity: 0 }, enter: { opacity: 0 } },
        PushLeft: { exit: { x: `-30%` }, enter: { x: `100%` } },
        PushRight: { exit: { x: `30%` }, enter: { x: `-100%` } },
        PushUp: { exit: { y: `-30%` }, enter: { y: `100%` } },
        PushDown: { exit: { y: `30%` }, enter: { y: `-100%` } },
        Instant: { animation: { type: !1 }, enter: { opacity: 0 } },
        Modal: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { center: !0 },
          enter: { opacity: 0, scale: 1.2 },
        },
        OverlayLeft: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { right: 0, top: 0, bottom: 0 },
          enter: { x: `100%` },
        },
        OverlayRight: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { left: 0, top: 0, bottom: 0 },
          enter: { x: `-100%` },
        },
        OverlayUp: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { bottom: 0, left: 0, right: 0 },
          enter: { y: `100%` },
        },
        OverlayDown: {
          overCurrentContext: !0,
          goBackOnTapOutside: !0,
          position: { top: 0, left: 0, right: 0 },
          enter: { y: `-100%` },
        },
        FlipLeft: { backfaceVisible: !1, exit: { rotateY: -180 }, enter: { rotateY: 180 } },
        FlipRight: { backfaceVisible: !1, exit: { rotateY: 180 }, enter: { rotateY: -180 } },
        FlipUp: { backfaceVisible: !1, exit: { rotateX: 180 }, enter: { rotateX: -180 } },
        FlipDown: { backfaceVisible: !1, exit: { rotateX: -180 }, enter: { rotateX: 180 } },
        MagicMotion: { withMagicMotion: !0 },
      }),
      (aS = () => ({
        current: -1,
        previous: -1,
        currentOverlay: -1,
        previousOverlay: -1,
        visualIndex: 0,
        overlayItemId: 0,
        historyItemId: 0,
        history: [],
        overlayStack: [],
        containers: {},
        containerIndex: {},
        containerVisualIndex: {},
        containerIsRemoved: {},
        transitionForContainer: {},
        previousTransition: null,
      })),
      (oS = /* @__PURE__ */ hv(tS)),
      (sS = /* @__PURE__ */ M.createContext(void 0)),
      (cS = /* @__PURE__ */ M.createContext(void 0)),
      (lS = /* @__PURE__ */ (() => {
        class e extends b {
          #e = null;
          state = aS();
          static defaultProps = { enabled: !0 };
          static contextType = sS;
          constructor(e) {
            super(e);
            let t = this.props.children;
            if (!t || !$o(t) || !Qo(t)) return;
            let n = { ...iS.Instant },
              r = {
                type: `add`,
                key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
                transition: n,
                component: t,
              },
              i = Fc(this.state, r);
            i && (this.state = i);
          }
          componentDidMount() {
            let e = this.state.history[this.state.current];
            e && this.context?.(e.key);
          }
          UNSAFE_componentWillReceiveProps(e) {
            let t = e.children;
            if (!$o(t) || !Qo(t)) return;
            let n = t.key?.toString();
            n &&
              (this.state.history.length === 0
                ? this.#i(t, iS.Instant)
                : this.#r({ type: `update`, key: n, component: t }));
          }
          componentWillUnmount() {
            this.props.resetProjection?.();
          }
          #t(e) {
            let { current: t, previous: n, currentOverlay: r, previousOverlay: i } = this.state;
            return e.overCurrentContext
              ? { current: r, previous: i, history: this.state.overlayStack }
              : { current: t, previous: n, history: this.state.history };
          }
          #n() {
            return globalThis.event ? this.#e === globalThis.event.timeStamp : !1;
          }
          #r = (e) => {
            if (!this.props.enabled && this.state.history.length > 0) return;
            let t = Fc(this.state, e);
            if (!t) return;
            let { skipLayoutAnimation: n } = this.props,
              r = t.history[t.current],
              i =
                (e.type === `add` && e.transition.withMagicMotion) ||
                (e.type === `forward` && r?.transition.withMagicMotion) ||
                (e.type === `remove` && !!t.previousTransition),
              a = () => {
                (this.setState(t), r?.key && this.context?.(r.key));
              };
            n && !i ? n(a) : a();
          };
          #i(e, t, n) {
            if (
              this.#n() ||
              ((this.#e = globalThis.event?.timeStamp || null), !e || !$o(e) || !Qo(e))
            )
              return;
            let r = { ...t, ...n };
            if (r.overCurrentContext)
              return this.#r({ type: `addOverlay`, transition: r, component: e });
            let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
            this.#r({ type: `add`, key: i, transition: r, component: e });
          }
          goBack = () => {
            if (!this.#n())
              return (
                (this.#e = globalThis.event?.timeStamp || null),
                this.state.currentOverlay === -1
                  ? this.#r({ type: `remove` })
                  : this.#r({ type: `removeOverlay` })
              );
          };
          instant(e) {
            this.#i(e, iS.Instant, void 0);
          }
          fade(e, t) {
            this.#i(e, iS.Fade, t);
          }
          push(e, t) {
            this.#i(e, Mc(t), t);
          }
          modal(e, t) {
            this.#i(e, iS.Modal, t);
          }
          overlay(e, t) {
            this.#i(e, Nc(t), t);
          }
          flip(e, t) {
            this.#i(e, Pc(t), t);
          }
          magicMotion(e, t) {
            this.#i(e, iS.MagicMotion, t);
          }
          customTransition(e, t) {
            this.#i(e, t);
          }
          render() {
            let e = this.#t({ overCurrentContext: !1 }),
              t = this.#t({ overCurrentContext: !0 }),
              n = Xc(t),
              r = t.current > -1,
              i = this.state.history.length === 1,
              a = [];
            for (let [t, n] of Object.entries(this.state.containers)) {
              let o = this.state.containerIndex[t];
              H(o !== void 0, `Container's index must be registered`);
              let s = this.state.containerVisualIndex[t];
              H(s !== void 0, `Container's visual index must be registered`);
              let c = this.state.containerIsRemoved[t],
                l = this.state.history[o],
                u = this.state.transitionForContainer[t],
                d = o === this.state.current,
                f = o === this.state.previous,
                p = !d && c,
                m = l?.transition?.withMagicMotion || (d && !!this.state.previousTransition);
              a.push(
                /* @__PURE__ */ E(
                  eS,
                  {
                    id: t,
                    index: s,
                    isInitial: i,
                    isCurrent: d,
                    isPrevious: f,
                    isOverlayed: r,
                    visible: d || f,
                    position: l?.transition?.position,
                    instant: ol(o, e),
                    transitionProps: u,
                    animation: al(o, e),
                    backfaceVisible: rl(o, e),
                    exitAnimation: l?.transition?.animation,
                    exitBackfaceVisible: l?.transition?.backfaceVisible,
                    exitProps: l?.transition?.enter,
                    withMagicMotion: m,
                    areMagicMotionLayersPresent: !p && void 0,
                    children: /* @__PURE__ */ E(mc, {
                      children: cl({ component: n, transition: l?.transition }),
                    }),
                  },
                  t
                )
              );
            }
            let o = this.state.overlayStack.map((e, n) =>
              /* @__PURE__ */ E(
                eS,
                {
                  isLayeredContainer: !0,
                  isCurrent: n === this.state.currentOverlay,
                  position: e.transition.position,
                  initialProps: nl(n, t),
                  transitionProps: il(n, t),
                  instant: ol(n, t, !0),
                  animation: al(n, t),
                  exitProps: e.transition.enter,
                  visible: sl(n, t),
                  backdropColor: el(e.transition),
                  backfaceVisible: tl(n, t),
                  onTapBackdrop: ll(e.transition, this.goBack),
                  index: this.state.current + 1 + n,
                  children: cl({ component: e.component, transition: e.transition }),
                },
                e.key
              )
            );
            return /* @__PURE__ */ E(zx, {
              "data-framer-component-type": `NavigationRoot`,
              top: 0,
              left: 0,
              width: `100%`,
              height: `100%`,
              position: `relative`,
              style: {
                overflow: `hidden`,
                backgroundColor: `unset`,
                pointerEvents: void 0,
                ...this.props.style,
              },
              children: /* @__PURE__ */ E(rS.Provider, {
                value: this,
                children: /* @__PURE__ */ w(cS.Provider, {
                  value: i,
                  children: [
                    /* @__PURE__ */ E(eS, {
                      isLayeredContainer: !0,
                      position: void 0,
                      initialProps: {},
                      instant: !1,
                      transitionProps: Zc(n),
                      animation: Qc(n),
                      backfaceVisible: $c(n),
                      visible: !0,
                      backdropColor: void 0,
                      onTapBackdrop: void 0,
                      index: 0,
                      children: /* @__PURE__ */ E(ko, {
                        children: /* @__PURE__ */ E(Hx, {
                          children: /* @__PURE__ */ E(Fe, {
                            presenceAffectsLayout: !1,
                            children: a,
                          }),
                        }),
                      }),
                    }),
                    /* @__PURE__ */ E(Fe, { children: o }),
                  ],
                }),
              }),
            });
          }
        }
        return e;
      })()),
      (uS = { stiffness: 500, damping: 50, restDelta: 1, type: `spring` }),
      (dS = /* @__PURE__ */ ks(/* @__PURE__ */ M.forwardRef(ul))),
      (fS = /* @__PURE__ */ (function (e) {
        return (
          (e.Boolean = `boolean`),
          (e.Number = `number`),
          (e.MotionValue = `motionvalue`),
          (e.Dimension = `dimension`),
          (e.String = `string`),
          (e.RichText = `richtext`),
          (e.FusedNumber = `fusednumber`),
          (e.Enum = `enum`),
          (e.SegmentedEnum = `segmentedenum`),
          (e.Color = `color`),
          (e.Image = `image`),
          (e.ResponsiveImage = `responsiveimage`),
          (e.File = `file`),
          (e.ComponentInstance = `componentinstance`),
          (e.Slot = `slot`),
          (e.Array = `array`),
          (e.EventHandler = `eventhandler`),
          (e.ChangeHandler = `changehandler`),
          (e.Transition = `transition`),
          (e.BoxShadow = `boxshadow`),
          (e.Link = `link`),
          (e.Date = `date`),
          (e.Object = `object`),
          (e.Font = `font`),
          (e.PageScope = `pagescope`),
          (e.ScrollSectionRef = `scrollsectionref`),
          (e.Ref = `ref`),
          (e.CustomCursor = `customcursor`),
          (e.Border = `border`),
          (e.Cursor = `cursor`),
          (e.Padding = `padding`),
          (e.BorderRadius = `borderradius`),
          (e.Gap = `gap`),
          (e.CollectionReference = `collectionreference`),
          (e.MultiCollectionReference = `multicollectionreference`),
          (e.TrackingId = `trackingid`),
          (e.VectorSetItem = `vectorsetitem`),
          (e.LinkRelValues = `linkrelvalues`),
          (e.Location = `location`),
          (e.SharedType = `sharedtype`),
          e
        );
      })({})),
      (pS = /* @__PURE__ */ Symbol.for(`framer.sharedEnum`)),
      (mS = `optional`),
      (hS = `outputControls`),
      (gS = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
      (_S = /* @__PURE__ */ Symbol(`private`)),
      (vS = /* @__PURE__ */ (() => {
        function e(e = {}, t = !1, n = !0) {
          let r = {
              [_S]: {
                makeAnimatables: t,
                observeAnimatables: n,
                observers: new ob(),
                reset() {
                  for (let t in i)
                    if (gS(i, t)) {
                      let n = gS(e, t) ? zb(e)[t] : void 0;
                      n === void 0 ? delete i[t] : (i[t] = n);
                    }
                },
                transactions: /* @__PURE__ */ new Set(),
              },
            },
            i = new Proxy(r, bS);
          return (Object.assign(i, e), i);
        }
        return (
          (e.resetObject = (e) => e[_S].reset()),
          (e.addObserver = (e, t) => e[_S].observers.add(t)),
          e
        );
      })()),
      (yS = class {
        set = (e, t, n, r) => {
          if (t === _S) return !1;
          let i = e[_S],
            a,
            o;
          if (
            (za(n) ? ((a = n), (o = a.get())) : (o = n),
            i.makeAnimatables &&
              typeof n != `function` &&
              typeof n != `object` &&
              !a &&
              (a = sb(n)),
            i.observeAnimatables && a)
          ) {
            let e = i.transactions;
            a.onUpdate({
              update: (t, n) => {
                (n && e.add(n), i.observers.notify({ value: r }, n));
              },
              finish: (t) => {
                e.delete(t) && i.observers.finishTransaction(t);
              },
            });
          }
          let s = !1,
            c = !0,
            l = zb(e)[t];
          if (l !== void 0) {
            za(l) ? ((c = l.get() !== o), l.set(o)) : ((c = l !== o), (zb(e)[t] = o));
            let n = typeof o == `object` && !!o;
            ((Array.isArray(o) || n) && (c = !0), (s = !0));
          } else (a && (n = a), (s = Reflect.set(e, t, n)));
          return (c && i.observers.notify({ value: r }), s);
        };
        get = (e, t, n) => {
          if (t === _S) return zb(e)[t];
          let r = Reflect.get(e, t, n);
          return typeof r == `function` ? r.bind(n) : r;
        };
        deleteProperty(e, t) {
          let n = Reflect.deleteProperty(e, t);
          return (e[_S].observers.notify({ value: e }), n);
        }
        ownKeys(e) {
          let t = Reflect.ownKeys(e),
            n = t.indexOf(_S);
          return (n !== -1 && t.splice(n, 1), t);
        }
        getOwnPropertyDescriptor(e, t) {
          if (t !== _S) return Reflect.getOwnPropertyDescriptor(e, t);
        }
      }),
      (bS = /* @__PURE__ */ new yS()),
      (xS = `opacity`),
      (SS = /* @__PURE__ */ (() => {
        function e(t = {}) {
          let n = vS(t, !1, !1);
          return (e.addData(n), n);
        }
        return (
          (e._stores = []),
          (e.addData = (t) => {
            e._stores.push(t);
          }),
          (e.reset = () => {
            e._stores.forEach((e) => vS.resetObject(e));
          }),
          (e.addObserver = (e, t) => vS.addObserver(e, t)),
          e
        );
      })()),
      (CS = { update: 0 }),
      (wS = /* @__PURE__ */ M.createContext({ update: NaN })),
      (TS = class extends b {
        observers = [];
        state = CS;
        taskAdded = !1;
        frameTask = () => {
          (this.setState({ update: this.state.update + 1 }), (this.taskAdded = !1));
        };
        observer = () => {
          this.taskAdded || ((this.taskAdded = !0), jb.addFrameTask(this.frameTask));
        };
        componentWillUnmount() {
          (this.observers.map((e) => e()), SS.reset());
        }
        render() {
          let { children: e } = this.props;
          return (
            this.observers.map((e) => e()),
            (this.observers = []),
            SS._stores.forEach((e) => {
              let t = SS.addObserver(e, this.observer);
              this.observers.push(t);
            }),
            /* @__PURE__ */ E(wS.Provider, { value: { ...this.state }, children: e })
          );
        }
      }),
      (ES = `__framer__`),
      (DS = 10),
      (OS = /* @__PURE__ */ M.createContext(void 0)),
      (kS = /* @__PURE__ */ M.createContext(void 0)),
      (AS = `ssr-variant`),
      (jS = `ssr-variant-group-separator`),
      (MS = /* @__PURE__ */ M.forwardRef(function (e, t) {
        let n = Pl(t),
          r = M.useContext(kS),
          i = M.useSyncExternalStore(jt, Nt, Mt),
          a = Mo(() => (i ? (sr() ? 1 : 2) : 0)),
          o = M.useContext(OS);
        return ji(() => {
          let { breakpoint: t, overrides: i, children: s, ...c } = e;
          if (!o)
            return (
              console.warn(`PropertyOverrides is missing GeneratedComponentContext`),
              n(s, c)
            );
          let { primaryVariantId: l, variantClassNames: u } = o,
            d = r?.primaryVariantId === l ? r?.variants : void 0;
          switch (a) {
            case 0:
              return n(s, Hl(t, c, i));
            case 1:
              return Ll(i, s, c, u, l, d, n, t);
            case 2:
              return Ll(i, s, c, u, l, d, Nl, void 0);
            default:
              U(a);
          }
        }, [o, r, n, e, a]);
      })),
      (NS = /* @__PURE__ */ ux(MS, `.${AS} { display: contents }`, `PropertyOverrides`)),
      (PS = `default`),
      (FS = /* @__PURE__ */ new Set([PS])),
      (IS = class {
        entries = /* @__PURE__ */ new Map();
        set(e, t, n, r) {
          switch (t) {
            case `transformTemplate`:
              (H(typeof n == `string`, `transformTemplate must be a string, received: ${n}`),
                this.setHash(e, r, { transformTemplate: n, legacy: !0 }));
              break;
            case `initial`:
            case `animate`:
              (H(typeof n == `object`, `${t} must be a valid object, received: ${n}`),
                this.setHash(e, r, { [t]: n, legacy: !0 }));
          }
        }
        setHash(e, t = PS, n) {
          let r = this.entries.get(e) ?? {},
            i = r[t] ?? {};
          ((r[t] = n === null ? null : { ...i, ...n }), this.entries.set(e, r));
        }
        #e = {};
        variantHash(e, t) {
          if (e === t?.primaryVariantId) return PS;
          let n = this.#e[e];
          if (n) return n;
          let r = t?.variantClassNames[e];
          return r ? (this.#e[e] = Rl(r)) : PS;
        }
        setAll(e, t = FS, n, r) {
          if (n === null) {
            for (let n of t) this.setHash(e, this.variantHash(n, r), null);
            return;
          }
          let i = Je(n.transformTemplate) ? n.transformTemplate?.({}, RS) : void 0,
            a = n.__framer__presenceInitial ?? n.initial,
            o = n.__framer__presenceAnimate ?? n.animate,
            s = {
              initial: V(a) ? a : void 0,
              animate: V(o) ? o : void 0,
              transformTemplate: B(i) ? i : void 0,
            };
          for (let n of t) this.setHash(e, this.variantHash(n, r), s);
        }
        clear() {
          this.entries.clear();
        }
        toObject() {
          return Object.fromEntries(this.entries);
        }
      }),
      (LS = /* @__PURE__ */ new IS()),
      (RS = `__Appear_Animation_Transform__`),
      (zS = `data-framer-appear-id`),
      (BS = `data-framer-appear-animation`),
      (VS = (e) => {
        if (Fo())
          return {
            animate: Wl(e.animate) ? e.animate : void 0,
            initial: Wl(e.initial) ? e.initial : void 0,
            exit: void 0,
          };
      }),
      (HS = [
        `opacity`,
        `x`,
        `y`,
        `scale`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `skewX`,
        `skewY`,
        `transformPerspective`,
      ]),
      (US = (e) => ({
        x: F(e?.x ?? 0),
        y: F(e?.y ?? 0),
        opacity: F(e?.opacity ?? 1),
        scale: F(e?.scale ?? 1),
        rotate: F(e?.rotate ?? 0),
        rotateX: F(e?.rotateX ?? 0),
        rotateY: F(e?.rotateY ?? 0),
        skewX: F(e?.skewX ?? 0),
        skewY: F(e?.skewY ?? 0),
        transformPerspective: F(e?.transformPerspective ?? 0),
      })),
      (WS = {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        transformPerspective: 0,
      }),
      (GS = /* @__PURE__ */ Object.freeze({ willChange: `transform` })),
      (KS = /* @__PURE__ */ Object.freeze({})),
      (qS = /* @__PURE__ */ new Set([
        `loopEffectEnabled`,
        `loopTransition`,
        `loop`,
        `loopRepeatType`,
        `loopRepeatDelay`,
        `loopPauseOffscreen`,
      ])),
      (JS = () => {
        let e = _();
        return (
          N(
            () => () => {
              clearTimeout(e.current);
            },
            []
          ),
          async (t) =>
            new Promise((n) => {
              e.current = setTimeout(() => {
                n(!0);
              }, t * 1e3);
            })
        );
      }),
      (YS = /* @__PURE__ */ new Set([
        `speed`,
        `adjustPosition`,
        `offset`,
        `parallaxTransformEnabled`,
      ])),
      (XS = /* @__PURE__ */ new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`])),
      (ZS = 1),
      (QS = 4),
      ($S = /* @__PURE__ */ new Set([
        `threshold`,
        `animateOnce`,
        `opacity`,
        `targetOpacity`,
        `x`,
        `y`,
        `scale`,
        `transition`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `perspective`,
        `enter`,
        `exit`,
        `animate`,
        `styleAppearEffectEnabled`,
        `targets`,
        `scrollDirection`,
      ])),
      (eC = [`animate`, `animate`]),
      (tC = { inputRange: [], outputRange: [] }),
      (nC = /* @__PURE__ */ new Set([
        `transformViewportThreshold`,
        `styleTransformEffectEnabled`,
        `transformTargets`,
        `spring`,
        `transformTrigger`,
      ])),
      (rC = (e, t) => {
        let n = e?.[0]?.target;
        return t ? { opacity: n?.opacity ?? 1 } : n;
      }),
      (iC = () => ({
        opacity: [],
        x: [],
        y: [],
        scale: [],
        rotate: [],
        rotateX: [],
        rotateY: [],
        skewX: [],
        skewY: [],
        transformPerspective: [],
      })),
      (aC = [0, 1]),
      (oC = { parallax: YS, styleAppear: $S, styleTransform: nC, loop: qS, presence: XS }),
      (sC = /* @__PURE__ */ hv(oC)),
      (cC = (e) => e.reduce((e, t) => (e += t), 0)),
      (lC = (e) => e.reduce((e, t) => (e *= t), 1)),
      (uC = `current`),
      (dC = (e) =>
        M.forwardRef((t, n) => {
          let r = !he(e);
          if (t.__withFX) {
            let i = { ...t };
            return (
              r || Reflect.deleteProperty(i, `__withFX`),
              /* @__PURE__ */ E(e, { ...i, animate: void 0, initial: void 0, exit: void 0, ref: n })
            );
          }
          let i = VS(t);
          if (i) return /* @__PURE__ */ E(e, { ...pu(t).forwardedProps, ...i, ref: n });
          let {
              parallax: a = {},
              styleAppear: o = {},
              styleTransform: s = {},
              presence: c = {},
              loop: l = {},
              forwardedProps: u,
              targetOpacityValue: d,
              withPerspective: f,
              inSmartComponent: p = !1,
            } = pu(t),
            m = vc(n),
            { values: h, style: g } = $l(
              c,
              m,
              p,
              $e(d) ? t.style : { ...t.style, opacity: void 0 },
              t[pe]
            ),
            { values: _, style: v } = Yl(a, m, t.style?.visibility),
            { values: y, style: b } = du(s, m),
            { values: x, style: S } = su(o, m),
            { values: C, style: w } = ql(l, m),
            T = M.useMemo(() => {
              let e = new we(d ?? 1);
              return {
                scale: [x.scale, C.scale, h.scale, y.scale],
                opacity: [x.opacity, C.opacity, h.opacity, e, y.opacity],
                x: [x.x, C.x, h.x, y.x],
                y: [x.y, C.y, _.y, h.y, y.y],
                rotate: [x.rotate, C.rotate, h.rotate, y.rotate],
                rotateX: [x.rotateX, C.rotateX, h.rotateX, y.rotateX],
                rotateY: [x.rotateY, C.rotateY, h.rotateY, y.rotateY],
                skewX: [x.skewX, C.skewX, h.skewX, y.skewX],
                skewY: [x.skewY, C.skewY, h.skewY, y.skewY],
                transformPerspective: [y.transformPerspective, x.transformPerspective],
              };
            }, [d, y, _, x, C, h]);
          hu(t.style, T);
          let D = I(T.scale, lC),
            O = I(T.opacity, lC),
            k = I(T.x, cC),
            A = I(T.y, cC),
            j = I(T.rotate, cC),
            N = I(T.rotateX, cC),
            ee = I(T.rotateY, cC),
            P = I(T.skewX, cC),
            te = I(T.skewY, cC),
            ne = I(T.transformPerspective, cC),
            { drag: re, dragConstraints: F } = u;
          Ls(re && mu(F) ? F : void 0);
          let ie = {
            opacity: O,
            scale: D,
            x: k,
            y: A,
            rotate: j,
            rotateX: N,
            rotateY: ee,
            skewX: P,
            skewY: te,
          };
          $e(f) && (ie.transformPerspective = ne);
          let ae = gu(t.animate) ? t.animate : void 0,
            oe = gu(t.initial) ? t.initial : void 0,
            se = gu(t.exit) ? t.exit : void 0,
            ce = p && !c.presenceInitial ? { initial: oe, animate: ae, exit: se } : {},
            le = r ? { __withFX: !0 } : {};
          return /* @__PURE__ */ E(e, {
            ...u,
            ...ce,
            ...le,
            style: { ...t.style, ...v, ...b, ...w, ...ie, ...S, ...g },
            values: h,
            ref: m,
          });
        })),
      (fC = /* @__PURE__ */ k({})),
      (pC = /* @__PURE__ */ M.createContext({})),
      (mC = /* @__PURE__ */ M.forwardRef(function (
        { width: e, height: t, y: n, children: r, ...i },
        a
      ) {
        let o = M.useMemo(() => ({ width: e, height: t, y: n }), [e, t, n]),
          s = Pl(a);
        return /* @__PURE__ */ E(pC.Provider, { value: o, children: s(r, i) });
      })),
      (hC = (e) =>
        M.forwardRef((t, n) => {
          let r = yu(t);
          return /* @__PURE__ */ E(e, { ...r, ref: n });
        })),
      (gC = {}),
      (_C = () => gC),
      (vC = (e) => {
        gC = e;
      }),
      (yC = !1),
      (bC = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e, t) {
          if (!bu(e)) return;
          let n = t?.componentStack;
          console.error(
            `Caught an error in SynchronousSuspenseErrorBoundary:

`,
            e,
            `

Component stack:
`,
            n,
            `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ` +
              st(
                `If you are the author of this website, update external components and check recently added custom code or code overrides.`
              )
          );
          let r = e instanceof Error && typeof e.stack == `string` ? e.stack : void 0;
          Rn(`published_site_load_recoverable_error`, {
            message: String(e),
            stack: r,
            componentStack: r ? void 0 : n,
          });
        }
        render() {
          let e = this.state.error;
          if (e === void 0) return this.props.children;
          if (!bu(e)) throw e;
          return ((yC = !0), this.props.children);
        }
      }),
      (xC = f === void 0 ? null : new Promise(() => {})),
      (SC = /* @__PURE__ */ E(xu, {})),
      (CC = /* @__PURE__ */ (() => {
        let e = k(!1);
        return ((e.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`), e);
      })()),
      (wC = /* @__PURE__ */ E(Cu, {})),
      (TC = class extends b {
        state = { hasError: !1 };
        static getDerivedStateFromError() {
          return { hasError: !0 };
        }
        componentDidCatch(e, t) {
          (Tu(this.props.getErrorMessage(), t?.componentStack), wu(e, t));
        }
        render() {
          let { children: e, fallback: t = wC } = this.props,
            { hasError: n } = this.state;
          return n ? t : e;
        }
      }),
      (EC = class extends b {
        state = { hasError: !1 };
        componentDidCatch(e, t) {
          let n = t?.componentStack;
          (console.error(
            `Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`,
            n
          ),
            this.setState({ hasError: !0 }),
            wu(e, t));
        }
        render() {
          let { children: e } = this.props,
            { hasError: t } = this.state;
          return t ? null : e;
        }
      }),
      (DC = /* @__PURE__ */ M.createContext(void 0)),
      (OC = `code-crash:`),
      (kC = /* @__PURE__ */ hC(
        /* @__PURE__ */ M.forwardRef(function (
          {
            children: e,
            layoutId: t,
            as: n,
            scopeId: r,
            nodeId: i,
            isAuthoredByUser: a,
            isModuleExternal: o,
            inComponentSlot: s,
            rendersWithMotion: c,
            __withFX: l,
            ...u
          },
          d
        ) {
          let f = Mo(() => (t ? `${t}-container` : void 0)),
            p = ws(n),
            m = M.useId(),
            h = Bu(
              M.Children.map(e, (e) =>
                M.isValidElement(e) ? M.cloneElement(e, { layoutId: t ?? e.props.layoutId }) : e
              ),
              r,
              i,
              a,
              o,
              s
            );
          return /* @__PURE__ */ E(p, {
            layoutId: f,
            ...u,
            ref: d,
            children: /* @__PURE__ */ E(gx.Provider, {
              value: !0,
              children: /* @__PURE__ */ E(Ay.Provider, {
                value: i ?? null,
                children: /* @__PURE__ */ E(jo, {
                  enabled: !1,
                  children: /* @__PURE__ */ E(Ae, {
                    id: t ?? (s ? m : ``),
                    inherit: u.layout ? !0 : `id`,
                    children: h,
                  }),
                }),
              }),
            }),
          });
        })
      )),
      (AC = /* @__PURE__ */ M.forwardRef(function (e, t) {
        let {
            as: n,
            children: r,
            scopeId: i,
            nodeId: a,
            isAuthoredByUser: o,
            rendersWithMotion: s,
            isModuleExternal: c,
            inComponentSlot: l,
            ...u
          } = e,
          d = Bu(r, i, a, o, c, l),
          f = e.as ?? `div`;
        if (e.rendersWithMotion) {
          let n = ws(f);
          return /* @__PURE__ */ E(Ay.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ E(n, { ...u, ref: t, style: e.style, children: d }),
          });
        }
        {
          let n = f,
            { layoutId: r, layoutDependency: i, ...o } = u;
          return /* @__PURE__ */ E(Ay.Provider, {
            value: a ?? null,
            children: /* @__PURE__ */ E(n, { ...o, ref: t, style: e.style, children: d }),
          });
        }
      })),
      (MC = /* @__PURE__ */ new Set()),
      (NC = /* @__PURE__ */ k({ onRegisterCursors: () => () => {}, registerCursors: () => {} })),
      (PC = `framer-cursor-none`),
      (FC = `framer-pointer-events-none`),
      (IC = /* @__PURE__ */ p(function ({ children: e }) {
        let t = Mo(() => {
            let e = /* @__PURE__ */ new Set(),
              t = {},
              n = /* @__PURE__ */ new Map();
            return {
              onRegisterCursors: (n) => (n(t), e.add(n), () => e.delete(n)),
              registerCursors: (r, i) => {
                (n.set(i, Object.keys(r)), (t = Ku(n, t, r)));
                for (let n of e) n(t);
                return () => {
                  n.delete(i);
                };
              },
            };
          }),
          n = ce();
        return /* @__PURE__ */ w(NC.Provider, {
          value: t,
          children: [e, !n && /* @__PURE__ */ E(VC, {})],
        });
      })),
      (LC = /* @__PURE__ */ ux(
        IC,
        [
          `.${PC}, .${PC} * { cursor: none !important; }`,
          `.${FC}, .${FC} * { pointer-events: none !important; }`,
        ],
        `framer-lib-cursors-host`
      )),
      (RC = { position: `fixed`, top: 0, left: 0, zIndex: 13, pointerEvents: `none` }),
      (zC = `data-framer-portal-id`),
      (BC = `data-framer-lightbox-portal`),
      (VC = /* @__PURE__ */ p(function () {
        let { onRegisterCursors: e } = t(NC),
          n = Gu(!1),
          r = ve(0),
          a = ve(0),
          o = ve(0),
          s = _(null),
          c = _({ cursors: {}, cursorHash: void 0 }),
          l = Is();
        (N(() => {
          if (!n) return;
          let e = 0,
            t = 0;
          function i() {
            (r.set(e), a.set(t), Pe(o, 1, { type: `tween`, duration: 0.2 }));
          }
          let u = () => {
            if (Qe(c.current.cursors)) return;
            let n = Xu(e, t);
            n !== c.current.cursorHash && ((c.current.cursorHash = n), He.update(() => l()));
          };
          function d(n) {
            n.pointerType === `touch`
              ? Oe(u)
              : (He.read(u, !0), (e = n.clientX), (t = n.clientY), He.update(i));
          }
          function f(e) {
            if (e.target === s.current || !s.current) return;
            let t = new PointerEvent(e.type, {
              bubbles: !0,
              cancelable: e.cancelable,
              pointerType: e.pointerType,
              pointerId: e.pointerId,
              composed: e.composed,
              isPrimary: e.isPrimary,
              buttons: e.buttons,
              button: e.button,
            });
            He.update(() => {
              s.current?.dispatchEvent(t);
            });
          }
          return (
            Pt.addEventListener(`pointermove`, d),
            document.addEventListener(`pointerdown`, f),
            document.addEventListener(`pointerup`, f),
            He.read(u, !0),
            () => {
              (Pt.removeEventListener(`pointermove`, d),
                document.removeEventListener(`pointerdown`, f),
                document.removeEventListener(`pointerup`, f),
                Oe(u));
            }
          );
        }, [o, r, a, l, n]),
          N(() => {
            if (!n) return;
            function e() {
              Pe(o, 0, { type: `tween`, duration: 0.2 });
            }
            return (
              document.addEventListener(`mouseleave`, e),
              Pt.addEventListener(`blur`, e),
              () => {
                (document.removeEventListener(`mouseleave`, e), Pt.removeEventListener(`blur`, e));
              }
            );
          }, [o, n]),
          i(() => {
            function t(e) {
              ((c.current.cursors = e),
                (c.current.cursorHash = Qe(e) ? null : Xu(r.get(), a.get())),
                l());
            }
            let n = e(t);
            return () => {
              (n(), document.body.classList.toggle(PC, !1));
            };
          }, [r, a, e, l]));
        let { cursors: d, cursorHash: f } = c.current,
          p = f ? d[f] : null,
          m = qu(p);
        i(() => {
          n && document.body.classList.toggle(PC, m);
        }, [m, n]);
        let h = p?.component,
          g = p?.transition ?? { duration: 0 },
          v = g.duration === void 0 ? g : { ...g, duration: g.duration * 1e3 },
          y = be(r, v),
          b = be(a, v),
          S = I(() => y.get() + (p?.offset?.x ?? 0)),
          C = I(() => b.get() + (p?.offset?.y ?? 0)),
          w = p?.alignment,
          T = p?.placement,
          D = u((e, t) => `translate(${Yu(T, w)}) ${t}`, [w, T]);
        return !n || !p || !h
          ? null
          : /* @__PURE__ */ E(x, {
              children: /* @__PURE__ */ E(h, {
                transformTemplate: D,
                style: { ...RC, x: S, y: C, opacity: o },
                globalTapTarget: !0,
                variant: p?.variant,
                ref: s,
                className: FC,
              }),
            });
      })),
      (HC = `webPageId`),
      (UC = class {
        collectedLinks = /* @__PURE__ */ new Map();
        nestingInfo = /* @__PURE__ */ new Map();
        clear() {
          (this.collectedLinks.clear(), this.nestingInfo.clear());
        }
        getLinks() {
          let e = /* @__PURE__ */ new Map();
          for (let [t, n] of this.nestingInfo) {
            let r = this.collectedLinks.get(t);
            H(r, `Outer link not found: ${t}`);
            let i = Array.from(n).map((e) => {
              let t = this.collectedLinks.get(e);
              return (H(t, `Inner link not found: ${e}`), t);
            });
            e.set(r, i);
          }
          return e;
        }
        collectNestedLink(e, t) {
          if ((Dt && !ur()) || !e.nodeId || !t.nodeId) return;
          (this.collectedLinks.set(ed(e), e), this.collectedLinks.set(ed(t), t));
          let n = this.nestingInfo.get(ed(e)) ?? /* @__PURE__ */ new Set();
          (n.add(ed(t)), this.nestingInfo.set(ed(e), n));
        }
      }),
      (WC = /* @__PURE__ */ new UC()),
      (GC = `element`),
      (KC = `collection`),
      (qC = `collectionItemId`),
      (JC = `pathVariables`),
      (YC = `framer/page-link,`),
      (XC = /* @__PURE__ */ k(void 0)),
      (ZC = class extends b {
        state = { error: void 0 };
        message = `Made UI non-interactive due to an error.`;
        messageFatal = `Fatal error.`;
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        componentDidCatch(e) {
          if (
            ((f.__framer_hadFatalError = !0),
            `cause` in e && (e = e.cause),
            console.error(st(Ot ? this.message : this.messageFatal, e)),
            Math.random() > 0.5)
          )
            return;
          let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
          Rn(`published_site_load_error`, { message: String(e), stack: t });
        }
        render() {
          let e = this.state.error;
          if (!e) return this.props.children;
          let t = `cause` in e ? e.cause : e,
            n = /-->/gu,
            r = (Ot && document.getElementById(`main`)?.innerHTML) || ``;
          return /* @__PURE__ */ E(`div`, {
            style: { display: `contents` },
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
              __html:
                `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${st()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->` +
                r,
            },
          });
        }
      }),
      ($C = /:([a-z]\w*)/gi),
      (ew = /* @__PURE__ */ k(void 0)),
      (tw = /* @__PURE__ */ new Map()),
      (nw = 500),
      (rw = 500),
      (aw = !1),
      (ow = 500),
      (sw = 0.9),
      (cw = 1.7),
      (lw = 4),
      (uw = 1 / 0),
      (dw = /* @__PURE__ */ new WeakMap()),
      (fw = /* @__PURE__ */ new Set()),
      (pw = /* @__PURE__ */ new Map()),
      (mw = !py || typeof IntersectionObserver > `u` ? null : /* @__PURE__ */ Rd()),
      (hw = /* @__PURE__ */ bd(
        /* @__PURE__ */ D(function (
          {
            children: e,
            href: t,
            openInNewTab: n,
            smoothScroll: r,
            clickTrackingId: i,
            relValues: a,
            preserveParams: o,
            nodeId: s,
            scopeId: c,
            motionChild: l,
            ...u
          },
          d
        ) {
          let f = Cn(),
            p = Tn(),
            m = wd(),
            { activeLocale: h, locales: g } = jr(),
            _ = Gd(),
            v = Fr(),
            y = td(),
            b = Kd({ nodeId: s, clickTrackingId: i, router: f, href: t, activeLocale: h }),
            x = C(() => {
              if (!t) return {};
              let e = $u(t) ? t : cd(t);
              if (!e) return {};
              if (B(e))
                return nf(
                  e,
                  f,
                  p,
                  {
                    openInNewTab: n,
                    trackLinkClick: b,
                    rel: a?.join(` `),
                    preserveParams: o,
                    smoothScroll: r,
                  },
                  v,
                  h?.id,
                  g,
                  m
                );
              let { unresolvedPathSlugs: i, unresolvedHashSlugs: s } = e,
                c = _(i, s, h);
              if (at(c)) throw c;
              let {
                  routeId: l,
                  href: u,
                  elementId: d,
                  pathVariables: y,
                  locale: x,
                } = xd(f, p, e, h, c, m),
                S = Bd(n, !0),
                C = S === `_blank`,
                w = tf(u, C, f.siteCanonicalURL),
                T = { pathVariables: y, locale: x },
                E = Xd(u, w, (e) =>
                  Jd(
                    f,
                    l,
                    () =>
                      v(l, T, {
                        priority: `user-blocking`,
                        yieldBeforePreload: !1,
                        shouldLoadRouteData: !C,
                      }),
                    d,
                    y,
                    r,
                    e
                  )
                );
              return {
                href: u,
                target: S,
                onClick: Yd(u, b, E),
                "data-framer-page-link-current": (p && Td(p, e, m)) || void 0,
                navigate: E,
                preload: () =>
                  v(l, T, {
                    priority: `background`,
                    yieldBeforePreload: !0,
                    shouldLoadRouteData: !C,
                  }),
                _routeId: l,
                _pathVariables: y,
                _locale: x,
                _navigationUrl: w,
              };
            }, [t, f, h, m, n, p, r, b, a, g, o, _, v]),
            S = vc(T(e) && `ref` in e ? e.ref : void 0),
            {
              navigate: w,
              preload: E,
              _routeId: D,
              _pathVariables: O,
              _locale: k,
              _navigationUrl: A,
              ...j
            } = x;
          yc(
            S,
            (e) => {
              if (e !== null && D && E && A && !y)
                return mw?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`, A);
            },
            [E, D, O, k, A, y]
          );
          let M = !!w;
          return ud(
            Pl(d).cloneAsArray(e, (e) => rf(e, { ...u, ...of(j, l, M) }, S)),
            c,
            s,
            t,
            x,
            S
          );
        })
      )),
      (gw = `framer`),
      (_w = 3),
      (vw = 30),
      (yw = 1e4),
      (bw = `3`),
      (xw = [
        `website`,
        `company`,
        `message`,
        `subject`,
        `title`,
        `description`,
        `feedback`,
        `notes`,
        `details`,
        `remarks`,
        `comments`,
      ]),
      (Sw = /* @__PURE__ */ Date.now()),
      (Cw = {
        name: 0,
        value: 1,
        setAttribute: 2,
        valueProperty: 3,
        isInputEventTrusted: 4,
        inputChangeTimeSinceModuleLoad: 5,
        wasFilledBeforeHydration: 6,
      }),
      (ww = {
        fieldData: 0,
        fieldCount: 1,
        fieldFilledCount: 2,
        hpVersion: 3,
        siteId: 4,
        timeToSubmissionSinceModuleLoad: 5,
      }),
      (Tw = () => ((Date.now() - Sw) / 1e3).toFixed(2)),
      (Ew = ({ inputStateRef: e }) => {
        let { inputRef: t, originalName: n } = e;
        return (
          M.useLayoutEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed;
            n.value && (r.wasFilledBeforeHydration = !0);
          }, [t, e]),
          M.useEffect(() => {
            let n = t.current;
            if (!n) return;
            let r = e.methodsUsed,
              i = Element.prototype.setAttribute,
              a = i.bind(n);
            n.setAttribute = function (e, t) {
              (e === `value` && ((r.setAttribute = !0), (r.inputChangeTimeSinceModuleLoad = Tw())),
                a(e, t));
            };
            let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
            o &&
              Object.defineProperty(n, "value", {
                configurable: !0,
                enumerable: !0,
                get: function () {
                  return o.get?.call(this) ?? ``;
                },
                set: function (e) {
                  ((r.valueProperty = !0),
                    (r.inputChangeTimeSinceModuleLoad = Tw()),
                    o.set?.call(this, e));
                },
              });
            let s = (e) => {
              ((r.isInputEventTrusted = e.isTrusted), (r.inputChangeTimeSinceModuleLoad = Tw()));
            };
            return (
              n.addEventListener(`input`, s),
              () => {
                ((n.setAttribute = i.bind(n)),
                  o && Object.defineProperty(n, "value", o),
                  n.removeEventListener(`input`, s));
              }
            );
          }, [t, e]),
          /* @__PURE__ */ E(`input`, {
            ref: t,
            type: `text`,
            name: n,
            suppressHydrationWarning: !0,
            tabIndex: -1,
            autoComplete: `one-time-code`,
            "aria-hidden": `true`,
            style: { position: `absolute`, transform: `scale(0)` },
            defaultValue: ``,
            "data-1p-ignore": !0,
            "data-lpignore": `true`,
            "data-form-type": `other`,
            "data-bwignore": !0,
          })
        );
      }),
      (Dw = { state: `pending` }),
      (Ow = { state: `success` }),
      (kw = { state: `incomplete` }),
      (Aw = { state: `complete` }),
      (jw = { state: `error` }),
      (Mw = /* @__PURE__ */ M.createContext(void 0)),
      (Nw = /* @__PURE__ */ M.forwardRef(function (
        {
          action: e,
          children: n,
          redirectUrl: r,
          onSuccess: i,
          onError: a,
          onLoading: o,
          submitTrackingId: s,
          nodeId: c,
          ...u
        },
        d
      ) {
        let f = M.useRef(null),
          p = Ke(d, f),
          {
            states: m,
            convertHoneypotFieldsForSubmission: h,
            replaceHoneypotWithMetadata: g,
          } = df(),
          _ = Cn(),
          v = Tn(),
          y = wd(),
          b = Zn(),
          [x, S] = M.useReducer(hf, kw),
          { activeLocale: C, locales: T } = jr(),
          D = t(Mw),
          O = M.useRef({ onSuccess: i, onError: a, onLoading: o });
        O.current = { onSuccess: i, onError: a, onLoading: o };
        let k = M.useRef(!1);
        async function A(e) {
          if (B(e)) {
            let t = Sd(_, e, y, T);
            if (!t) {
              vf(e, f);
              return;
            }
            let { routeId: n, elementId: r, pathVariables: i } = t;
            _.navigate?.(n, r, i);
            return;
          }
          H(
            $u(e),
            () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`
          );
          let t = await Ud(e.unresolvedPathSlugs, e.unresolvedHashSlugs, C, b),
            { routeId: n, elementId: r, pathVariables: i } = xd(_, v, e, C, t, y);
          _.navigate?.(n, r, i);
        }
        let j = (e) => {
          (e.preventDefault(), N(e.currentTarget));
        };
        async function N(t) {
          if (!e || !D || k.current) return;
          ((k.current = !0), h());
          let n = new FormData(t),
            i = dt(t);
          (await oy({ priority: `user-visible`, continueAfter: `paint` }),
            g(n),
            l(() => S({ type: `submit` })),
            mt(n, Pt.document));
          for (let [e, t] of n) t instanceof File && n.delete(e);
          try {
            (O.current.onLoading?.(),
              pf({ router: _, nodeId: c, submitTrackingId: s, activeLocale: C }),
              await bf(e, n, i, D),
              l(() => S({ type: `success` })),
              O.current.onSuccess?.(),
              r && (await A(r)));
          } catch (e) {
            (l(() => S({ type: `error` })), O.current.onError?.(), console.error(e));
          }
          k.current = !1;
        }
        let ee = (e) => {
            let { target: t, currentTarget: n, key: r } = e;
            t instanceof HTMLTextAreaElement ||
              (r === `Enter` && n.checkValidity() && (e.preventDefault(), j(e)));
          },
          P = async (e) => {
            let t = e.currentTarget;
            (await oy({ priority: `background`, continueAfter: `paint` }),
              l(() => S({ type: yf(t) ? `incomplete` : `complete` })));
          };
        $i(f, (e) => void N(e));
        let te = M.useMemo(() => n(x), [n, x]);
        return /* @__PURE__ */ w(R.form, {
          ...u,
          method: `post`,
          "data-framer-form": ``,
          onSubmit: gf(x) ? j : _f,
          onKeyDown: ee,
          onChange: P,
          ref: p,
          children: [
            te,
            /* @__PURE__ */ E(ff, { states: m }),
            /* @__PURE__ */ E(`script`, { dangerouslySetInnerHTML: { __html: Qi() } }),
            /* @__PURE__ */ w(`noscript`, {
              children: [
                /* @__PURE__ */ E(`style`, {
                  children: `[data-framer-form] input[name=framer-noscript] { position: absolute; transform: scale(0); }`,
                }),
                /* @__PURE__ */ E(`input`, {
                  required: !0,
                  pattern: `(?!)`,
                  name: `framer-noscript`,
                  tabIndex: -1,
                  "aria-label": `Enable JavaScript to submit this form`,
                  title: `Enable JavaScript to submit this form`,
                }),
                /* @__PURE__ */ E(`p`, { children: `Enable JavaScript to submit this form.` }),
              ],
            }),
          ],
        });
      })),
      (Pw = `__framer_force_showing_editorbar_since`),
      (Fw = class extends b {
        state = { error: void 0 };
        static getDerivedStateFromError(e) {
          return { error: e };
        }
        render() {
          return this.state.error ? null : this.props.children;
        }
      }),
      (Iw = () => {
        try {
          return !!localStorage[Pw];
        } catch {
          return !1;
        }
      }),
      (Lw = () => !Iw()),
      (Rw = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `TriggerStateContext`), e);
      })()),
      (zw = null),
      (Bw = null),
      At(Of),
      (Vw = (e, n, r, i, a, o) => {
        let s = t(Mw),
          c = _(),
          l = Zn(),
          u = _(!0);
        return (
          N(() => {
            function t() {
              (!zw || !Bw) && Of();
              let t = r ? new URL(r, Pt.location.href) : Pt.location,
                c = e?.abTestingVariantId,
                d = {
                  version: 2,
                  abTestId: e?.abTestId,
                  framerSiteId: s ?? null,
                  webPageId: c ?? n,
                  routePath: e?.path || `/`,
                  collectionItemId: null,
                  framerLocale: a?.code || null,
                  referrer: null,
                  url: t.href,
                  hostname: t.hostname,
                  pathname: t.pathname,
                  search: t.search || null,
                  hash: t.hash || null,
                  timezone: zw,
                  locale: Bw,
                };
              c !== void 0 &&
                ((d.controlWebPageId = n), (d.abTestingVariantName = e?.abTestingVariantName));
              let f = u.current && o !== void 0 ? o : void 0;
              return e?.collectionId && i
                ? (async () => {
                    let t = f ?? null;
                    if (f === void 0) {
                      let n = e.collectionId && l?.get(e.collectionId),
                        [r] = Object.values(i);
                      if (n && B(r)) {
                        let e = n.getRecordIdBySlug(r, a || void 0);
                        t = (at(e) ? await e : e) ?? null;
                      }
                    }
                    return { ...d, collectionItemId: t };
                  })()
                : d;
            }
            (async () => {
              let e = (c.current = t()),
                n = e instanceof Promise ? await e : e;
              ((c.current = n),
                u.current ? (u.current = !1) : Rn(`published_site_pageview`, n, `eager`));
            })();
            let d = async (e) => {
              if (e.persisted) {
                let e = (c.current = t()),
                  n = e instanceof Promise ? await e : e;
                ((c.current = n), Rn(`published_site_pageview`, n, `eager`));
              }
            };
            return (
              f.addEventListener(`pageshow`, d),
              () => {
                f.removeEventListener(`pageshow`, d);
              }
            );
          }, [e, n, r, i, a, s, l, o]),
          c
        );
      }),
      (Hw = 0),
      (Uw = 500),
      (Ww = 200),
      (Gw = `main`),
      (Kw = `framerGeneratedPage`),
      (qw = `<!-- Start of headStart -->`),
      (Jw = `<!-- End of headStart -->`),
      (Yw = `<!-- Start of headEnd -->`),
      (Xw = `<!-- End of headEnd -->`),
      (Zw = `<!-- Start of bodyStart -->`),
      (Qw = `<!-- End of bodyStart -->`),
      ($w = `<!-- Start of bodyEnd -->`),
      (eT = `<!-- End of bodyEnd -->`),
      (tT = /* @__PURE__ */ M.createContext(void 0)),
      (nT = { status: `loading`, data: void 0 }),
      (rT = 5e3),
      (iT = () => {}),
      (aT = class e {
        static cacheKey = `framer-fetch-client-cache`;
        responseValues = /* @__PURE__ */ new Map();
        #e = /* @__PURE__ */ new Map();
        #t = /* @__PURE__ */ new Set();
        #n = /* @__PURE__ */ new Map();
        #r = /* @__PURE__ */ new Map();
        #i = /* @__PURE__ */ new Map();
        #a = /* @__PURE__ */ new Map();
        unmount() {
          for (let [e, t] of this.#a) (clearInterval(t), this.#a.delete(e));
        }
        stopQueryRefetching(e) {
          let t = xp(e),
            n = this.#a.get(t);
          n && (clearInterval(n), this.#a.delete(t));
        }
        startQueryRefetching(e) {
          let t = xp(e),
            n = this.#a.get(t),
            r = this.#n.get(t);
          if (n || !r) return;
          let i = Math.min(Tp(r), 2 ** 31 - 1),
            a = Pt.setInterval(() => {
              if (document.visibilityState === `hidden`) return;
              let n = this.#r.get(t);
              r && n && this.fetchWithCache({ ...e, cacheDuration: r });
            }, i);
          this.#a.set(t, a);
        }
        hydrateCache() {
          try {
            let t = localStorage.getItem(e.cacheKey);
            if (!t) return;
            let n = JSON.parse(t);
            if (typeof n != `object`) throw Error(`Invalid cache data`);
            for (let e in n) {
              let t = n[e];
              if (!Array.isArray(t) || t.length !== 3) throw Error(`Invalid cache data`);
              let [r, i, a] = t;
              Ep(r, i) ||
                (this.#r.set(e, r),
                this.#n.set(e, i),
                this.responseValues.set(e, { status: `success`, data: a }));
            }
          } catch {
            try {
              localStorage.removeItem(e.cacheKey);
            } catch {}
          }
        }
        setResponseValue(e, t) {
          (this.responseValues.set(e, t), this.persistCache());
          let n = this.#e.get(e);
          if (n) for (let e of n) e();
        }
        persistCache = Al(() => {
          let t = {};
          for (let [e, n] of this.responseValues) {
            if (!n || n.status !== `success`) continue;
            let r = this.#n.get(e);
            if (!r || r === 0) continue;
            let i = this.#r.get(e);
            i && ((i && Ep(i, r)) || (t[e] = [i, r, n.data]));
          }
          try {
            localStorage.setItem(e.cacheKey, JSON.stringify(t));
          } catch {}
        }, 500);
        async prefetch(e) {
          if (!sr() || !rd(e.url, !1)) return;
          let t = xp(e);
          (this.#t.add(t), await this.fetchWithCache(e));
          let n = this.getValue(t);
          if (!n || n.status === `loading`) throw Error(`Unexpected result status for prefetch`);
          let r = this.#e.get(t);
          for (let e of r ?? []) e();
          let i = wp(n, e);
          return (e.resultOutputType === `image` && B(i) && (await vp(i).catch(iT)), i);
        }
        async fetchWithCache(e) {
          if (!sr()) return;
          let t = xp(e),
            n = this.#i.get(t);
          if (n) return n;
          let r = this.#r.get(t),
            i = r && Ep(r, e.cacheDuration);
          if (this.responseValues.has(t) && !i) return;
          this.responseValues.get(t) || this.setResponseValue(t, nT);
          let a = (async () => {
            try {
              let n = await fetch(e.url, { method: `GET`, credentials: e.credentials });
              if (!n.ok) {
                this.setResponseValue(t, {
                  status: `error`,
                  error: /* @__PURE__ */ Error(`Invalid Response Status`),
                  data: void 0,
                });
                return;
              }
              let r = await n.json();
              (this.setResponseValue(t, { status: `success`, data: r }),
                this.#r.set(t, Date.now()));
            } catch (e) {
              this.setResponseValue(t, { status: `error`, error: e, data: void 0 });
            }
          })();
          return (
            this.#i.set(t, a),
            a.finally(() => {
              this.#i.delete(t);
            }),
            a
          );
        }
        getValue(e, t = !1) {
          if (!t || this.#t.has(e)) return this.responseValues.get(e);
        }
        subscribe(e, t, n = !1) {
          let { url: r, cacheDuration: i } = e;
          if (!rd(r, !1)) return iT;
          let a = xp(e),
            o = this.#n.get(a);
          ((!o || i < o) && this.#n.set(a, i),
            n || (this.startQueryRefetching(e), this.fetchWithCache(e)));
          let s = this.#e.get(a) ?? /* @__PURE__ */ new Set();
          return (
            s.add(t),
            this.#e.set(a, s),
            () => {
              let n = this.#e.get(a);
              n && (n.delete(t), n.size === 0 && (this.#e.delete(a), this.stopQueryRefetching(e)));
            }
          );
        }
      }),
      (oT = /* @__PURE__ */ k(void 0)),
      (sT = /* @__PURE__ */ k(!0)),
      (cT = ({ children: e, client: t }) => {
        let [n] = h(() => t ?? new aT()),
          [r, i] = h(!0);
        return (
          N(
            () => (
              n.hydrateCache(),
              l(() => {
                i(!1);
              }),
              () => n.unmount()
            ),
            [n]
          ),
          /* @__PURE__ */ E(sT.Provider, {
            value: r,
            children: /* @__PURE__ */ E(oT.Provider, { value: n, children: e }),
          })
        );
      }),
      (lT = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `ServerDatabaseClientContext`), e);
      })()),
      (Be.WillChange = class extends Te {
        add(e) {
          e !== `backgroundColor` && super.add(e);
        }
      }),
      (uT = /* @__PURE__ */ bd(
        /* @__PURE__ */ D(function ({ links: e, children: t, ...n }, r) {
          return Pl(r)(t(kp((t) => e.map(t), [e])), n);
        })
      )),
      (dT = /* @__PURE__ */ new Map()),
      (fT = /* @__PURE__ */ new WeakMap()),
      (pT = `$r_`),
      (mT = Mv.QueryCache),
      (hT = class {
        queryEngine;
        maxSize;
        cache = /* @__PURE__ */ new Map();
        serializedCache = Fv === void 0 ? void 0 : /* @__PURE__ */ new Map();
        constructor(e, t = 1 / 0) {
          ((this.queryEngine = e), (this.maxSize = t));
        }
        clear() {
          for (let e of this.cache.values()) (clearTimeout(e.eviction), e.unsubscribe?.());
          (this.cache.clear(), this.serializedCache?.clear());
        }
        async scheduleEviction(e, t) {
          (await t.value.preload(),
            clearTimeout(t.eviction),
            (t.eviction = setTimeout(() => {
              this.cache.get(e) !== t ||
                t.listeners?.size ||
                (t.unsubscribe?.(), this.cache.delete(e), this.serializedCache?.delete(e));
            }, 1e3)));
        }
        prune() {
          if (!(this.cache.size <= this.maxSize))
            for (let [e, t] of this.cache) {
              if (this.cache.size <= this.maxSize) break;
              t.value.state === `pending` ||
                t.listeners?.size ||
                (clearTimeout(t.eviction), this.cache.delete(e), this.serializedCache?.delete(e));
            }
        }
        get(e, t, n) {
          return this.getEntry(e, t, Gp(e, t), n).value;
        }
        getEntry(e, t, n, r) {
          let i = this.cache.get(n);
          if (i) {
            let a = Hp(r) ?? `user-visible`,
              o = Hp(i.priority);
            if (o === void 0 && r !== void 0 && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, r));
            if (o !== void 0 && _r(a, o) && i.value.state === `pending`)
              return (this.cache.delete(n), this.getEntry(e, t, n, a));
            if (
              (this.cache.delete(n),
              this.cache.set(n, i),
              Fv !== void 0 &&
                this.serializedCache !== void 0 &&
                !Rp(n) &&
                i.value.state === `fulfilled`)
            ) {
              let e = this.serializedCache.get(n);
              e !== void 0 && Fv.set(mT, n, e);
            }
            return i;
          }
          let a = {
            value: new Sv(() => {
              let i = Rp(n),
                o = i ? void 0 : Kn(mT, n);
              if (o)
                try {
                  return this.queryEngine.resolveSerializableQueryResult(o, e, t);
                } catch (e) {
                  Wn(e, n);
                }
              return (
                (a.rows = void 0),
                a.rows && Promise.resolve().then(() => this.scheduleEviction(n, a)),
                Fv !== void 0 && !i
                  ? this.queryEngine
                      .serializeableQuery(e, t, r)
                      .then(([e, t]) => (this.serializedCache?.set(n, t), Fv.set(mT, n, t), e))
                  : this.queryEngine.query(e, t, r, a.rows)
              );
            }),
            priority: r,
          };
          return (this.cache.set(n, a), this.prune(), a);
        }
        getStore(e, t) {
          let n = Gp(e, t),
            r = this.getEntry(e, t, n);
          return (r.store ??= { getSnapshot: () => r.value, subscribe: (e) => () => {} });
        }
      }),
      (gT = { priority: void 0, canYield: !0 }),
      (_T = {
        cast: rm,
        parse(e) {
          return Ye(e)
            ? { type: `boolean`, value: e }
            : nt(e)
              ? { type: `date`, value: e.toISOString() }
              : Xe(e)
                ? { type: `number`, value: e }
                : B(e)
                  ? { type: `string`, value: e }
                  : Ze(e)
                    ? { type: `array`, value: e.map(_T.parse) }
                    : null;
        },
        equal(e, t, n) {
          return e?.type === t?.type && Mm(e, t, n) === 0;
        },
        lessThan(e, t, n) {
          return e?.type === t?.type && Mm(e, t, n) < 0;
        },
        lessThanOrEqual(e, t, n) {
          return e?.type === t?.type && Mm(e, t, n) <= 0;
        },
        greaterThan(e, t, n) {
          return e?.type === t?.type && Mm(e, t, n) > 0;
        },
        greaterThanOrEqual(e, t, n) {
          return e?.type === t?.type && Mm(e, t, n) >= 0;
        },
        in(e, t, n) {
          return t?.type === `array` && t.value.some((t) => _T.equal(t, e, n));
        },
        indexOf(e, t, n) {
          return e?.type === `array` ? e.value.findIndex((e) => _T.equal(e, t, n)) : -1;
        },
        contains(e, t, n) {
          let r = jm(e),
            i = jm(t);
          return et(r) || et(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.includes(i));
        },
        startsWith(e, t, n) {
          let r = jm(e),
            i = jm(t);
          return et(r) || et(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.startsWith(i));
        },
        endsWith(e, t, n) {
          let r = jm(e),
            i = jm(t);
          return et(r) || et(i)
            ? !1
            : (n.type === 0 && ((r = r.toLowerCase()), (i = i.toLowerCase())), r.endsWith(i));
        },
        length(e) {
          return e?.type === `array` ? e.value.length : 0;
        },
        stringify(e) {
          if (e === null) return `null`;
          switch (e.type) {
            case `array`:
              return `[${e.value.map(_T.stringify).join(`, `)}]`;
            case `boolean`:
            case `number`:
              return String(e.value);
            case `string`:
              return `'${e.value}'`;
            case `enum`:
              return `'${e.value}' /* Enum */`;
            case `color`:
              return `'${e.value}' /* Color */`;
            case `date`:
              return `'${e.value}' /* Date */`;
            case `richtext`:
              return `RichText`;
            case `vectorsetitem`:
              return `VectorSetItem`;
            case `responsiveimage`:
              return `ResponsiveImage`;
            case `file`:
              return `File`;
            case `link`:
              return B(e.value) ? `'${e.value}' /* Link */` : `Link`;
            case `object`:
              return `Object`;
            default:
              U(e);
          }
        },
      }),
      (vT = { type: `unknown`, isNullable: !0 }),
      (yT = class {
        collection;
        locale;
        schema;
        indexes = [];
        constructor(e, t) {
          ((this.collection = e), (this.locale = t));
          let n = xl(e);
          H(n, `Collection does not have properties`);
          let r = { id: { type: `string`, isNullable: !1 } },
            i = Object.entries(n);
          for (let [e, t] of i) {
            if (!t) continue;
            let n = t.type;
            (H(n !== `array`, `Array properties are not supported`),
              H(n !== `object`, `Object properties are not supported`),
              (r[e] = { type: n, isNullable: !0 }));
          }
          this.schema = r;
        }
        getDatabaseItem(e, t) {
          let n = {},
            r = Number(t);
          for (let t in this.schema) {
            let i = e[t];
            if (tt(i)) continue;
            let a = this.schema[t];
            $e(a) ||
              (H(a.type !== `unknown`, `Invalid definition type`),
              (n[t] =
                a.type === `richtext`
                  ? { type: a.type, value: { itemIndex: r, key: t } }
                  : { type: a.type, value: i }));
          }
          return { pointer: t, data: n };
        }
        async resolveRichText(e) {
          let { itemIndex: t, key: n } = e,
            r = (await Nm(this.collection, this.locale))[t]?.[n];
          return Sv.is(r) ? r.readMaybeAsync() : r;
        }
        async scanItems(e) {
          let t = await Nm(this.collection, this.locale),
            n = [];
          for (let r = 0; r < t.length; r++) {
            let i = Xp(e);
            i && (await i);
            let a = t[r];
            H(a, `Can't find collection item`);
            let o = String(r);
            n.push(this.getDatabaseItem(a, o));
          }
          return n;
        }
        async resolveItems(e, t) {
          let n = await Nm(this.collection, this.locale),
            r = [];
          for (let i of e) {
            let e = Xp(t);
            e && (await e);
            let a = n[Number(i)];
            (H(a, `Can't find collection item`), r.push(this.getDatabaseItem(a, i)));
          }
          return r;
        }
        compareItems(e, t) {
          return Number(e.pointer) - Number(t.pointer);
        }
      }),
      (bT = /* @__PURE__ */ new Map()),
      (xT = class {
        collections;
        priority;
        constructor(e, t, n) {
          ((this.collections = Vm(e, t)), (this.priority = Vp(n)));
        }
        *resolveArrayValue(e) {
          return yield* tm(e.value.map((e) => this.resolveValue(e)));
        }
        *resolveObjectValue(e) {
          let t = {};
          for (let n in e.value) {
            let r = e.value[n];
            t[n] = this.resolveValue(r);
          }
          return yield* em(t);
        }
        richTextCache = /* @__PURE__ */ new WeakMap();
        loadRichTextValue(e) {
          let t = e.value;
          H(Rm(t), `Rich text pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          H(n, `Can't find collection for rich text pointer`);
          let r = this.richTextCache.get(n) ?? /* @__PURE__ */ new Map();
          this.richTextCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveRichText(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadRichTextValue(e) {
          this.loadRichTextValue(e);
        }
        *resolveRichTextValue(e) {
          let t = this.loadRichTextValue(e);
          return it(t) ? yield t : t;
        }
        vectorSetItemCache = /* @__PURE__ */ new WeakMap();
        loadVectorSetItemValue(e) {
          let t = e.value;
          H(Bm(t), `Vector set item pointer must be wrapped`);
          let n = this.collections.get(t.collectionId);
          (H(n, `Can't find collection for vector set item pointer`),
            H(n.resolveVectorSetItem, `Can't resolve vector set item pointer`));
          let r = this.vectorSetItemCache.get(n) ?? /* @__PURE__ */ new Map();
          this.vectorSetItemCache.set(n, r);
          let i = r.get(t.pointer);
          if (i) return i;
          let a = n.resolveVectorSetItem(t.pointer);
          return (r.set(t.pointer, a), a);
        }
        preloadVectorSetItemValue(e) {
          this.loadVectorSetItemValue(e);
        }
        *resolveVectorSetItemValue(e) {
          let t = this.loadVectorSetItemValue(e);
          return it(t) ? yield t : t;
        }
        *resolveValue(e) {
          switch (e?.type) {
            case `array`:
              return yield* this.resolveArrayValue(e);
            case `object`:
              return yield* this.resolveObjectValue(e);
            case `richtext`:
              return yield* this.resolveRichTextValue(e);
            case `vectorsetitem`:
              return yield* this.resolveVectorSetItemValue(e);
          }
          return e?.value ?? null;
        }
      }),
      (ST = `index`),
      (CT = class extends Set {
        merge(e) {
          for (let t of e) this.add(t);
        }
        equals(e) {
          if (this === e) return !0;
          if (this.size !== e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        subsetOf(e) {
          if (this === e) return !0;
          if (this.size > e.size) return !1;
          for (let t of this) if (!e.has(t)) return !1;
          return !0;
        }
        getHash() {
          let e = [];
          for (let t of this) e.push(t.id);
          return (e.sort((e, t) => e - t), Y(this.name, ...e));
        }
      }),
      (wT = class extends CT {
        name = `Indexes`;
      }),
      (Q = class extends CT {
        name = `Fields`;
      }),
      (TT = class {
        id;
        name;
        data;
        indexes = new wT();
        fields = new Q();
        fieldByName = /* @__PURE__ */ new Map();
        constructor(e, t, n) {
          ((this.id = e), (this.name = t), (this.data = n));
        }
        addNamedField(e, t) {
          (this.fields.add(t), this.fieldByName.set(e, t));
        }
        getFieldByName(e) {
          return this.fieldByName.get(e);
        }
      }),
      (ET = class {
        id;
        data;
        collection;
        lookupNodes;
        constraint;
        ordering;
        resolvedFields = new Q();
        constructor(e, t, n, r, i, a) {
          ((this.id = e),
            (this.data = t),
            (this.collection = n),
            (this.lookupNodes = r),
            (this.constraint = i),
            (this.ordering = a));
          for (let e in t.schema) {
            let t = n.getFieldByName(e);
            t && this.resolvedFields.add(t);
          }
        }
      }),
      (DT = class {
        id;
        name;
        definition;
        collection;
        constructor(e, t, n, r) {
          ((this.id = e), (this.name = t), (this.definition = n), (this.collection = r));
        }
        isProvidedByScan() {
          let e = this.collection?.data.scannedFields;
          return !e || (this.name !== void 0 && this.name in e);
        }
        getValue(e) {
          H(this.name, `Can only get value of field with a name`);
          let t = e.data[this.name];
          return t ? this.wrapPointers(t) : null;
        }
        wrapPointers(e) {
          switch (e?.type) {
            case `array`:
              return { type: `array`, value: e.value.map((e) => this.wrapPointers(e)) };
            case `object`: {
              let t = {};
              for (let n in e.value) t[n] = this.wrapPointers(e.value[n]);
              return { type: `object`, value: t };
            }
            case `richtext`:
              return (
                H(this.collection, `Rich text field must have a collection`),
                { type: `richtext`, value: Lm(this.collection.data, e.value) }
              );
            case `vectorsetitem`:
              return (
                H(this.collection, `Vector set item field must have a collection`),
                { type: `vectorsetitem`, value: zm(this.collection.data, e.value) }
              );
          }
          return e;
        }
      }),
      (OT = class {
        field;
        direction;
        constructor(e, t = `asc`) {
          ((this.field = e), (this.direction = t));
        }
        getHash() {
          return Y(`OrderingField`, this.field.id, this.direction);
        }
      }),
      (kT = class {
        fields = [];
        constructor(e) {
          e && this.merge(e);
        }
        get length() {
          return this.fields.length;
        }
        getHash() {
          return Y(`Ordering`, ...this.fields);
        }
        push(e) {
          this.fields.push(e);
        }
        merge(e) {
          this.fields.push(...e.fields);
        }
        equals(e) {
          return this === e || (this.length === e.length && this.getHash() === e.getHash());
        }
        providedByFields(e) {
          for (let { field: t } of this.fields) if (!e.has(t) && t.name !== `index`) return !1;
          return !0;
        }
      }),
      (AT = class {
        ordering;
        resolvedFields;
        constructor(e, t) {
          ((this.ordering = e), (this.resolvedFields = t));
        }
        getHash() {
          return Y(`RequiredProps`, this.ordering, this.resolvedFields);
        }
        get isMinimal() {
          return this.ordering.length === 0 && this.resolvedFields.size === 0;
        }
        canProvide(e) {
          return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
        }
        canProvideOrdering(e) {
          return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
        }
        canProvideResolvedFields(e) {
          return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
        }
      }),
      (jT = class e {
        parent;
        node;
        takeNode() {
          let e = this.node;
          return (H(e, `Node is missing`), (this.node = void 0), e);
        }
        setNode(e) {
          (H(!this.node, `Node already set`), (this.node = e));
        }
        ordering;
        setOrdering(e) {
          this.ordering = e;
        }
        fields = [];
        fieldsByName = /* @__PURE__ */ new Map();
        constructor(e) {
          this.parent = e;
        }
        push() {
          return new e(this);
        }
        replace() {
          return new e(this.parent);
        }
        addField(e) {
          this.fields.push(e);
          let t = this.fieldsByName.get(e.name);
          t ? t.push(e) : this.fieldsByName.set(e.name, [e]);
        }
        addFieldsFromScope(e) {
          for (let t of e.fields) this.fields.push(t);
          for (let [t, n] of e.fieldsByName) {
            let e = this.fieldsByName.get(t);
            e ? e.push(...n) : this.fieldsByName.set(t, n.slice());
          }
        }
        resolveField(e, t) {
          let n = this.fieldsByName.get(e);
          if (n) {
            let e;
            for (let r of n)
              if (!(t && r.collectionName !== t)) {
                if (e) throw Error(`Ambiguous fields`);
                e = r;
              }
            if (e) return e;
          }
          return this.parent?.resolveField(e, t);
        }
        has(e) {
          return this.fieldsByName.get(e.name)?.includes(e) ? !0 : (this.parent?.has(e) ?? !1);
        }
        getRequiredOrdering() {
          return this.ordering ?? new kT();
        }
        getRequiredResolvedFields() {
          let e = new Q();
          for (let { field: t } of this.fields) t.collection && e.add(t);
          return e;
        }
        getRequiredProps() {
          return new AT(this.getRequiredOrdering(), this.getRequiredResolvedFields());
        }
        getNamedFields() {
          let e = {};
          for (let { name: t, field: n } of this.fields) e[t] = n;
          return e;
        }
        getSingleField() {
          H(this.fields.length === 1, `Scope must contain exactly one field`);
          let e = this.fields[0];
          return (H(e, `Field must exist`), e.field);
        }
      }),
      (MT = 1e3),
      ($ = class e {
        network;
        constructor(e) {
          this.network = e;
        }
        static estimate(t, n) {
          let r = Gm(),
            i = Km(),
            a = t * r + n / i;
          return new e(a);
        }
        static max(t, n) {
          let r = Math.max(t.network, n.network);
          return new e(r);
        }
        static compare(e, t) {
          return e.network < t.network ? -1 : +(e.network > t.network);
        }
        add(e) {
          return ((this.network += e.network), this);
        }
        toString() {
          return `${this.network}ms`;
        }
      }),
      (NT = class e {
        pointers = /* @__PURE__ */ new Map();
        values = /* @__PURE__ */ new Map();
        static fromItem(t, n, r) {
          let i = new e();
          for (let e of r) {
            let r = e.getValue(n);
            (i.addPointer(t, n.pointer), i.addValue(e, r));
          }
          return i;
        }
        getKey() {
          let e = [];
          for (let [t, n] of this.pointers) e.push(`${t.id}-${n}`);
          return e.sort().join(`-`);
        }
        addValue(e, t) {
          this.values.set(e, t);
        }
        getValue(e) {
          return this.values.get(e) ?? null;
        }
        mergeValues(e) {
          for (let [t, n] of e.values) this.addValue(t, n);
        }
        addPointer(e, t) {
          this.pointers.set(e, t);
        }
        getPointer(e) {
          return this.pointers.get(e);
        }
        mergePointers(e) {
          for (let [t, n] of e.pointers) this.addPointer(t, n);
        }
        merge(e) {
          (this.mergeValues(e), this.mergePointers(e));
        }
      }),
      (PT = class e {
        fields;
        tuples;
        constructor(e, t = []) {
          ((this.fields = e), (this.tuples = t));
        }
        push(e) {
          this.tuples.push(e);
        }
        filter(t) {
          let n = this.tuples.filter(t);
          return new e(this.fields, n);
        }
        map(t, n) {
          let r = this.tuples.map(n);
          return new e(t, r);
        }
        sort(t) {
          let n = Array.from(this.tuples).sort(t);
          return new e(this.fields, n);
        }
        slice(t, n) {
          let r = this.tuples.slice(t, n);
          return new e(this.fields, r);
        }
        union(t) {
          let n = new Q();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            (r.add(t), i.push(e));
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) || i.push(e);
          }
          return i;
        }
        intersection(t) {
          let n = new Q();
          for (let e of this.fields) t.fields.has(e) && n.add(e);
          let r = /* @__PURE__ */ new Set(),
            i = new e(n);
          for (let e of this.tuples) {
            let t = e.getKey();
            r.add(t);
          }
          for (let e of t.tuples) {
            let t = e.getKey();
            r.has(t) && i.push(e);
          }
          return i;
        }
      }),
      (FT = class {
        isSynchronous;
        constructor(e) {
          this.isSynchronous = e;
        }
      }),
      (IT = class extends FT {
        group;
        getGroup() {
          return (H(this.group, `Node must be in a group`), this.group);
        }
        setGroup(e) {
          (H(!this.group, `Node is already in a group`), (this.group = e));
        }
        evaluateSync() {
          return Zp(this.evaluate(void 0));
        }
        evaluateAsync(e) {
          return Qp(this.evaluate(void 0), void 0, e);
        }
      }),
      (LT = class {
        input;
        field;
        constructor(e, t) {
          ((this.input = e), (this.field = t));
        }
        getHash() {
          return Y(`ProjectionField`, this.input, this.field.id);
        }
      }),
      (RT = class e extends IT {
        input;
        projections;
        passthrough;
        inputGroup;
        constructor(e, t, n) {
          let r = e.isSynchronous;
          for (let e of t) r &&= e.input.isSynchronous;
          (super(r),
            (this.input = e),
            (this.projections = t),
            (this.passthrough = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
        }
        getOutputFields() {
          let e = new Q();
          e.merge(this.passthrough);
          for (let t of this.projections) e.add(t.field);
          return e;
        }
        canProvideOrdering(e) {
          let t = new Q();
          for (let e of this.projections) t.add(e.field);
          for (let { field: n } of e.fields) if (t.has(n)) return !1;
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          for (let e of this.projections) (t.merge(e.input.referencedFields), t.delete(e.field));
          return new AT(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = new $(0);
          for (let t of this.projections) {
            let n = t.input.optimize(e);
            i = $.max(i, n);
          }
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.projections.map((e) => new LT(e.input.getOptimized(), e.field));
          return new e(r, i, this.passthrough);
        }
        *evaluate(e) {
          let t = this.getOutputFields(),
            n = yield* this.input.evaluate(e),
            r = yield* tm(
              n.tuples.map((t) =>
                tm(
                  this.projections.map((n) => em({ field: n.field, value: n.input.evaluate(e, t) }))
                )
              )
            );
          return n.map(t, (e, t) => {
            let n = new NT();
            n.mergePointers(e);
            for (let t of this.passthrough) {
              let r = e.getValue(t);
              n.addValue(t, r);
            }
            let i = r[t];
            H(i, `Projections must exist`);
            for (let { field: e, value: t } of i) n.addValue(e, t);
            return n;
          });
        }
      }),
      (zT = { type: 0 }),
      (BT = class extends FT {
        referencedFields;
        referencedOuterFields;
        isSynchronous;
        constructor(e, t, n) {
          (super(n),
            (this.referencedFields = e),
            (this.referencedOuterFields = t),
            (this.isSynchronous = n));
        }
        evaluateSync() {
          return Zp(this.evaluate(void 0, void 0));
        }
        evaluateAsync() {
          return Qp(this.evaluate(void 0, void 0));
        }
      }),
      (VT = { type: 0 }),
      (HT = class {
        when;
        then;
        constructor(e, t) {
          ((this.when = e), (this.then = t));
        }
        getHash() {
          return Y(`CaseCondition`, this.when, this.then);
        }
      }),
      (UT = class e extends BT {
        input;
        conditions;
        otherwise;
        definition = { type: `unknown`, isNullable: !0 };
        constructor(e, t, n) {
          let r = new Q(),
            i = new Q(),
            a = !0;
          e &&
            (r.merge(e.referencedFields),
            i.merge(e.referencedOuterFields),
            (a &&= e.isSynchronous));
          for (let { when: e, then: n } of t)
            (r.merge(e.referencedFields),
              i.merge(e.referencedOuterFields),
              (a &&= e.isSynchronous),
              r.merge(n.referencedFields),
              i.merge(n.referencedOuterFields),
              (a &&= n.isSynchronous));
          (n &&
            (r.merge(n.referencedFields),
            i.merge(n.referencedOuterFields),
            (a &&= n.isSynchronous)),
            super(r, i, a),
            (this.input = e),
            (this.conditions = t),
            (this.otherwise = n));
        }
        getHash() {
          return Y(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
        }
        optimize(e) {
          this.input?.optimize(e);
          for (let t of this.conditions) (t.when.optimize(e), t.then.optimize(e));
          return (this.otherwise?.optimize(e), new $(0));
        }
        getOptimized() {
          let t = this.input?.getOptimized(),
            n = this.conditions.map((e) => new HT(e.when.getOptimized(), e.then.getOptimized())),
            r = this.otherwise?.getOptimized();
          return new e(t, n, r);
        }
        *evaluate(e, t) {
          let {
            input: n,
            conditions: r,
            otherwise: i,
          } = yield* em({
            input: this.input?.evaluate(e, t) ?? null,
            conditions: tm(
              this.conditions.map((n) =>
                em({ when: n.when.evaluate(e, t), then: n.then.evaluate(e, t) })
              )
            ),
            otherwise: this.otherwise?.evaluate(e, t) ?? null,
          });
          if (this.input) {
            for (let { when: e, then: t } of r) if (_T.equal(n, e, VT)) return t;
          } else for (let { when: e, then: t } of r) if (sm(e)) return t;
          return i;
        }
      }),
      (WT = class {
        normalizer;
        query;
        locale;
        collectionId = 0;
        indexId = 0;
        fieldId = 0;
        subqueries = [];
        constructor(e, t, n) {
          ((this.normalizer = e), (this.query = t), (this.locale = n));
        }
        build() {
          let e = new jT();
          return this.buildQuery(e, this.query);
        }
        buildQuery(e, t) {
          let n = { type: `Select`, ...t };
          return this.buildSelect(e, n);
        }
        buildSelect(e, t) {
          let n = this.buildFrom(e, t.from),
            r = n.getRequiredOrdering();
          if (t.where) {
            let e = n.takeNode(),
              r = this.buildExpression(n, t.where),
              i = this.normalizer.newRelationalFilter(e, r);
            n.setNode(i);
          }
          let i = [],
            a = new Q(),
            o;
          if (t.orderBy) {
            o = new kT();
            for (let e of t.orderBy)
              if (e.type === `Identifier`) {
                let t = n.resolveField(e.name, e.collection);
                if ($e(t)) continue;
                a.add(t.field);
                let r = new OT(t.field, e.direction);
                o.push(r);
              } else {
                let t = this.buildExpression(n, e),
                  r = new DT(Wm(this.fieldId++), void 0, t.definition, void 0),
                  a = new LT(t, r);
                i.push(a);
                let s = new OT(r, e.direction);
                o.push(s);
              }
            o.merge(r);
          } else o = r;
          let s = this.buildSelectList(n, t.select, a, i);
          if ((s.setOrdering(o), t.offset)) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.offset),
              i = this.normalizer.newRelationalOffset(n, r, o);
            s.setNode(i);
          }
          if (t.limit) {
            let n = s.takeNode(),
              r = this.buildExpression(e, t.limit),
              i = this.normalizer.newRelationalLimit(n, r, o);
            s.setNode(i);
          }
          return s;
        }
        buildSelectList(e, t, n, r) {
          let i = e.push(),
            a = new Q(n),
            o = [...r];
          for (let n of t)
            if (n.type === `Identifier`) {
              let t = e.resolveField(n.name, n.collection);
              if ($e(t)) continue;
              (a.add(t.field), i.addField({ ...t, name: n.alias ?? t.name }));
            } else {
              let t = this.buildExpression(e, n);
              H(n.alias, `Subqueries should have an alias`);
              let r = Wm(this.fieldId++),
                a = n.alias,
                s = new DT(r, a, t.definition, void 0),
                c = new LT(t, s);
              (o.push(c), i.addField({ field: s, name: a }));
            }
          let s = e.takeNode(),
            c = this.normalizer.newRelationalProject(s, o, a);
          return (i.setNode(c), i);
        }
        buildFrom(e, t) {
          switch (t.type) {
            case `Collection`:
              return this.buildCollection(e, t);
            case `LeftJoin`:
              return this.buildJoin(e, t);
            default:
              U(t, `Unsupported from type`);
          }
        }
        buildCollection(e, t) {
          let n = e.push(),
            r = Pm(t.data, this.locale),
            i = t.alias,
            a = new TT(Hm(this.collectionId++), i, r);
          for (let [e, t] of Object.entries(r.schema)) {
            let r = new DT(Wm(this.fieldId++), e, t, a);
            (n.addField({ field: r, name: e, collectionName: i }), a.addNamedField(e, r));
          }
          {
            let e = new DT(Wm(this.fieldId++), ST, { type: `number`, isNullable: !1 }, a);
            n.addField({ field: e, name: ST, collectionName: i });
            let t = new kT(),
              r = new OT(e);
            (t.push(r), n.setOrdering(t));
          }
          for (let e of r.indexes) {
            let t = [];
            for (let r of e.fields) {
              let e = this.buildExpression(n, r);
              t.push(e);
            }
            let r;
            e.where && (r = this.buildExpression(n, e.where));
            let i = new kT(),
              o = new ET(Um(this.indexId++), e, a, t, r, i);
            a.indexes.add(o);
          }
          let o = this.normalizer.newRelationalScan(a);
          return (n.setNode(o), n);
        }
        buildJoin(e, t) {
          let n = this.buildFrom(e, t.left),
            r = this.buildFrom(e, t.right),
            i = new kT(),
            a = n.getRequiredOrdering();
          i.merge(a);
          let o = r.getRequiredOrdering();
          i.merge(o);
          let s = e.push();
          (s.addFieldsFromScope(n), s.addFieldsFromScope(r), s.setOrdering(i));
          let c = this.buildExpression(s, t.constraint),
            l = n.takeNode(),
            u = r.takeNode(),
            d;
          switch (t.type) {
            case `LeftJoin`:
              d = this.normalizer.newRelationalLeftJoin(l, u, c);
              break;
            default:
              U(t.type, `Unsupported join type`);
          }
          return (s.setNode(d), s);
        }
        buildExpression(e, t) {
          switch (t.type) {
            case `Identifier`:
              return this.buildIdentifier(e, t);
            case `LiteralValue`:
              return this.buildLiteralValue(t);
            case `FunctionCall`:
              return this.buildFunctionCall(e, t);
            case `Case`:
              return this.buildCase(e, t);
            case `UnaryOperation`:
              return this.buildUnaryOperation(e, t);
            case `BinaryOperation`:
              return this.buildBinaryOperation(e, t);
            case `TypeCast`:
              return this.buildTypeCast(e, t);
            case `Select`:
              throw Error(`Subqueries are only supported inside subquery function calls`);
            default:
              U(t, `Unsupported expression`);
          }
        }
        buildIdentifier(e, t) {
          let n = e.resolveField(t.name, t.collection);
          if (n) {
            let e = !1;
            for (let t of this.subqueries)
              e
                ? t.referencedOuterFields.add(n.field)
                : ((e = t.inScope.has(n)), e && t.referencedFields.add(n.field));
            return this.normalizer.newScalarVariable(n.field, e);
          }
          return this.normalizer.newScalarConstant(vT, null);
        }
        buildLiteralValue(e) {
          let t = _T.parse(e.value);
          return this.normalizer.newScalarConstant(vT, t);
        }
        buildFunctionCall(e, t) {
          let n = (n) => {
              let r = t.arguments[n];
              return (H(r, `Missing argument`), this.buildExpression(e, r));
            },
            r = t.functionName;
          switch (r) {
            case `CONTAINS`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarContains(e, t);
            }
            case `STARTS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarStartsWith(e, t);
            }
            case `ENDS_WITH`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarEndsWith(e, t);
            }
            case `LENGTH`: {
              let e = n(0);
              return this.normalizer.newScalarLength(e);
            }
            case `INDEX_OF`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIndexOf(e, t);
            }
            case `ARRAY`: {
              let n = t.arguments[0];
              return (
                H(n, `Missing argument`),
                H(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryArray(e, n)
              );
            }
            case `FLAT_ARRAY`: {
              let n = t.arguments[0];
              return (
                H(n, `Missing argument`),
                H(n.type === `Select`, `Subqueries require a select expression`),
                this.buildSubqueryFlatArray(e, n)
              );
            }
            case `INTERSECT`: {
              let e = n(0),
                t = n(1);
              return this.normalizer.newScalarIntersection(e, t);
            }
            default:
              U(r, `Unsupported function name`);
          }
        }
        buildSubqueryArray(e, t) {
          try {
            let n = new GT(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getNamedFields(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildSubqueryFlatArray(e, t) {
          try {
            let n = new GT(e);
            this.subqueries.push(n);
            let r = this.buildSelect(e, t),
              i = r.takeNode(),
              a = r.getSingleField(),
              o = r.getRequiredOrdering(),
              s = n.referencedFields,
              c = n.referencedOuterFields;
            return this.normalizer.newScalarFlatArray(i, a, o, s, c);
          } finally {
            this.subqueries.pop();
          }
        }
        buildCase(e, t) {
          let n;
          t.value && (n = this.buildExpression(e, t.value));
          let r = t.conditions.map(
              (t) => new HT(this.buildExpression(e, t.when), this.buildExpression(e, t.then))
            ),
            i;
          return (
            t.else && (i = this.buildExpression(e, t.else)),
            this.normalizer.newScalarCase(n, r, i)
          );
        }
        buildUnaryOperation(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.operator) {
            case `not`:
              return this.normalizer.newScalarNot(n);
            default:
              U(t.operator, `Unsupported unary operator`);
          }
        }
        buildBinaryOperation(e, t) {
          let n = this.buildExpression(e, t.left),
            r = this.buildExpression(e, t.right);
          switch (t.operator) {
            case `and`:
              return this.normalizer.newScalarAnd(n, r);
            case `or`:
              return this.normalizer.newScalarOr(n, r);
            case `==`:
              return this.normalizer.newScalarEquals(n, r);
            case `!=`:
              return this.normalizer.newScalarNotEquals(n, r);
            case `<`:
              return this.normalizer.newScalarLessThan(n, r);
            case `<=`:
              return this.normalizer.newScalarLessThanOrEqual(n, r);
            case `>`:
              return this.normalizer.newScalarGreaterThan(n, r);
            case `>=`:
              return this.normalizer.newScalarGreaterThanOrEqual(n, r);
            case `in`:
              return this.normalizer.newScalarIn(n, r);
            default:
              U(t.operator, `Unsupported binary operator`);
          }
        }
        buildTypeCast(e, t) {
          let n = this.buildExpression(e, t.value);
          switch (t.dataType) {
            case `BOOLEAN`:
              return this.normalizer.newScalarCast(n, { type: `boolean`, isNullable: !0 });
            case `DATE`:
              return this.normalizer.newScalarCast(n, { type: `date`, isNullable: !0 });
            case `NUMBER`:
              return this.normalizer.newScalarCast(n, { type: `number`, isNullable: !0 });
            case `STRING`:
              return this.normalizer.newScalarCast(n, { type: `string`, isNullable: !0 });
            default:
              throw Error(`Unsupported data type`);
          }
        }
      }),
      (GT = class {
        inScope;
        referencedFields = new Q();
        referencedOuterFields = new Q();
        constructor(e) {
          this.inScope = e;
        }
      }),
      (KT = class e extends IT {
        input;
        predicate;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.predicate = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`RelationalFilter`, this.inputGroup.id, this.predicate);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.predicate.referencedFields), new AT(e.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.predicate.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.predicate.getOptimized();
          return new e(r, i);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e),
            n = yield* tm(t.tuples.map((t) => this.predicate.evaluate(e, t)));
          return t.filter((e, t) => sm(n[t] ?? null));
        }
      }),
      (qT = class e extends IT {
        index;
        query;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.query = t));
        }
        getHash() {
          return Y(`RelationalIndexLookup`, this.index.id, ...this.query);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.equals(this.index.ordering);
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize() {
          let e = this.query.every((e) => e.type === `All`);
          return $.estimate(1, e ? 100 * MT : 50 * MT);
        }
        getOptimized() {
          return new e(this.index, this.query);
        }
        *evaluate() {
          let e = this.index,
            t = e.collection,
            n = this.getOutputFields(),
            r = yield e.data.lookupItems(this.query, Jp()),
            i = Jp(),
            a = [];
          for (let n of r) {
            let r = Xp(i);
            (r && (yield r), a.push(NT.fromItem(t, n, e.resolvedFields)));
          }
          return new PT(n, a);
        }
      }),
      (JT = class e extends IT {
        index;
        values;
        constructor(e, t) {
          (super(!1), (this.index = e), (this.values = t));
        }
        getHash() {
          return Y(`RelationalIndexLookupIn`, this.index.id, this.values);
        }
        getOutputFields() {
          return this.index.collection.fields;
        }
        canProvideOrdering(e) {
          return e.length === 0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.index.resolvedFields);
        }
        optimize(e) {
          let t = $.estimate(1, 50 * MT),
            n = this.values.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          return new e(this.index, this.values.getOptimized());
        }
        *evaluate(e) {
          let t = this.index,
            n = t.collection,
            r = this.getOutputFields(),
            i = yield* this.values.evaluate(e, void 0);
          if (i?.type !== `array`) return new PT(r, []);
          let a = i.value.map((e) => {
              let n = qm(t.lookupNodes.length);
              return ((n[0] = { type: `Equals`, value: e }), t.data.lookupItems(n, Jp()));
            }),
            o = yield Promise.all(a),
            s = Jp(),
            c = /* @__PURE__ */ new Set(),
            l = [];
          for (let e of o)
            for (let r of e) {
              if (c.has(r.pointer)) continue;
              c.add(r.pointer);
              let e = Xp(s);
              (e && (yield e), l.push(NT.fromItem(n, r, t.resolvedFields)));
            }
          return new PT(r, l);
        }
      }),
      (YT = class e extends IT {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return Y(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Q(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new AT(new kT(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return $.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* em({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.intersection(n);
        }
      }),
      (XT = class e extends IT {
        collection;
        constructor(e) {
          (super(!1), (this.collection = e));
        }
        getHash() {
          return Y(`RelationalScan`, this.collection.id);
        }
        getOutputFields() {
          return this.collection.fields;
        }
        canProvideOrdering() {
          return !1;
        }
        getScanFields() {
          return this.collection.data.scannedFields
            ? new Q(Array.from(this.collection.fields).filter((e) => e.isProvidedByScan()))
            : this.collection.fields;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.getScanFields());
        }
        optimize() {
          return $.estimate(1, 200 * MT);
        }
        getOptimized() {
          return new e(this.collection);
        }
        *evaluate() {
          let e = this.collection,
            t = this.getOutputFields(),
            n = this.getScanFields(),
            r = yield e.data.scanItems(Jp()),
            i = Jp(),
            a = [];
          for (let t of r) {
            let r = Xp(i);
            (r && (yield r), a.push(NT.fromItem(e, t, n)));
          }
          return new PT(t, a);
        }
      }),
      (ZT = class e extends IT {
        left;
        right;
        leftGroup;
        rightGroup;
        constructor(e, t) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return Y(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
        }
        getOutputFields() {
          let e = new Q(),
            t = this.leftGroup.relational.outputFields,
            n = this.rightGroup.relational.outputFields;
          for (let r of t) n.has(r) && e.add(r);
          return e;
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e) {
          return new AT(new kT(), e.resolvedFields);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(t),
            a = e.optimizeGroup(this.rightGroup, i);
          return $.max(r, a);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(t),
            a = this.rightGroup.getOptimized(i);
          return new e(r, a);
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* em({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          return t.union(n);
        }
      }),
      (QT = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarAnd`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: sm(n) && sm(r) };
        }
      }),
      ($T = class extends BT {
        definition;
        value;
        constructor(e, t) {
          let n = new Q(),
            r = new Q();
          (super(n, r, !0), (this.definition = e), (this.value = t));
        }
        getHash() {
          return Y(`ScalarConstant`, this.definition, this.value);
        }
        optimize() {
          return new $(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate() {
          return this.value;
        }
      }),
      (eE = { type: 0 }),
      (tE = class e extends BT {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return Y(`ScalarContains`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* em({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.contains(n, r, eE) };
        }
      }),
      (nE = { type: 0 }),
      (rE = class e extends BT {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return Y(`ScalarEndsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* em({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.endsWith(n, r, nE) };
        }
      }),
      (iE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.equal(n, r, zT) };
        }
      }),
      (aE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarGreaterThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.greaterThan(n, r, zT) };
        }
      }),
      (oE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarGreaterThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.greaterThanOrEqual(n, r, zT) };
        }
      }),
      (sE = { type: 0 }),
      (cE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.in(n, r, sE) };
        }
      }),
      (lE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarLessThan`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.lessThan(n, r, zT) };
        }
      }),
      (uE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarLessThanOrEqual`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.lessThanOrEqual(n, r, zT) };
        }
      }),
      (dE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarNotEquals`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !_T.equal(n, r, zT) };
        }
      }),
      (fE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarOr`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: sm(n) || sm(r) };
        }
      }),
      (pE = { type: 0 }),
      (mE = class e extends BT {
        source;
        target;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return Y(`ScalarStartsWith`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* em({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `boolean`, value: _T.startsWith(n, r, pE) };
        }
      }),
      (hE = class {
        normalizer;
        memo;
        constructor(e) {
          ((this.normalizer = e), (this.memo = e.memo));
        }
        explore(e) {
          let t = e.getGroup();
          if (e instanceof KT) {
            if (e.predicate instanceof QT) {
              let n = new YT(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
            if (e.predicate instanceof fE) {
              let n = new ZT(
                this.normalizer.newRelationalFilter(e.input, e.predicate.left),
                this.normalizer.newRelationalFilter(e.input, e.predicate.right)
              );
              this.memo.addRelational(n, t);
            }
          }
          if (e instanceof XT)
            for (let n of e.collection.indexes) {
              if (n.constraint) continue;
              let e = new qT(n, qm(n.lookupNodes.length));
              this.memo.addRelational(e, t);
            }
          if (e instanceof KT) {
            for (let n of e.inputGroup.nodes)
              if (n instanceof XT)
                for (let r of n.collection.indexes) {
                  if (
                    e.predicate instanceof iE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `Equals`, value: e.predicate.right.value };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof cE &&
                    !r.constraint &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right.referencedFields.size === 0 &&
                    r.data.supportedLookupTypes.includes(`Equals`)
                  ) {
                    let n = new JT(r, e.predicate.right);
                    this.memo.addRelational(n, t);
                  }
                  if (
                    e.predicate instanceof dE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`NotEquals`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `NotEquals`, value: e.predicate.right.value };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof lE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof uE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`LessThan`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `LessThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof aE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !1 };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof oE &&
                    e.predicate.left === r.lookupNodes[0] &&
                    e.predicate.right instanceof $T &&
                    r.data.supportedLookupTypes.includes(`GreaterThan`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `GreaterThan`, value: e.predicate.right.value, inclusive: !0 };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof tE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof $T &&
                    r.data.supportedLookupTypes.includes(`Contains`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `Contains`, value: e.predicate.target.value };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof mE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof $T &&
                    r.data.supportedLookupTypes.includes(`StartsWith`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `StartsWith`, value: e.predicate.target.value };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                  if (
                    e.predicate instanceof rE &&
                    e.predicate.source === r.lookupNodes[0] &&
                    e.predicate.target instanceof $T &&
                    r.data.supportedLookupTypes.includes(`EndsWith`)
                  ) {
                    let n = qm(r.lookupNodes.length);
                    n[0] = { type: `EndsWith`, value: e.predicate.target.value };
                    let i = new qT(r, n);
                    this.memo.addRelational(i, t);
                  }
                }
          }
        }
      }),
      (gE = class {
        id;
        relational;
        nodes = [];
        winners = /* @__PURE__ */ new Map();
        constructor(e, t) {
          ((this.id = e), (this.relational = t));
        }
        addNode(e) {
          (this.nodes.push(e), e.setGroup(this));
        }
        getWinner(e) {
          let t = e.getHash(),
            n = this.winners.get(t);
          if (n) return n;
          let r = new _E();
          return (this.winners.set(t, r), r);
        }
        getOptimized(e) {
          let t = this.getWinner(e);
          H(t.node, `Group not optimized`);
          let n = t.node.getOptimized(e);
          return (n.setGroup(this), n);
        }
      }),
      (_E = class {
        node;
        cost = new $(1 / 0);
        nodes = [];
        update(e, t) {
          (this.nodes.push(e), $.compare(t, this.cost) < 0 && ((this.node = e), (this.cost = t)));
        }
      }),
      (vE = class {
        outputFields;
        constructor(e) {
          this.outputFields = e;
        }
        isCompatible(e) {
          return this.outputFields.equals(e.outputFields);
        }
      }),
      (yE = class {
        nodes = /* @__PURE__ */ new Map();
        groups = [];
        addGroup(e) {
          let t = new gE(Jm(this.groups.length), e);
          return (this.groups.push(t), t);
        }
        addRelational(e, t) {
          let n = e.getHash(),
            r = this.nodes.get(n);
          if (r) return r;
          this.nodes.set(n, e);
          let i = new vE(e.getOutputFields());
          return (
            (t ??= this.addGroup(i)),
            t.addNode(e),
            H(i.isCompatible(t.relational), `Group has inconsistent relational props`),
            e
          );
        }
        addScalar(e) {
          let t = e.getHash();
          return this.nodes.get(t) || (this.nodes.set(t, e), e);
        }
      }),
      (bE = class e extends IT {
        left;
        right;
        constraint;
        leftGroup;
        rightGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous && n.isSynchronous),
            (this.left = e),
            (this.right = t),
            (this.constraint = n),
            (this.leftGroup = e.getGroup()),
            (this.rightGroup = t.getGroup()));
        }
        getHash() {
          return Y(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
        }
        getOutputFields() {
          let e = new Q();
          return (
            e.merge(this.leftGroup.relational.outputFields),
            e.merge(this.rightGroup.relational.outputFields),
            e
          );
        }
        canProvideOrdering() {
          return !1;
        }
        canProvideResolvedFields() {
          return !0;
        }
        getChildRequiredProps(e, t) {
          let n = new Q(),
            r = e.relational.outputFields;
          for (let e of t.resolvedFields) r.has(e) && n.add(e);
          for (let e of this.constraint.referencedFields) r.has(e) && n.add(e);
          return new AT(new kT(), n);
        }
        optimize(e, t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = e.optimizeGroup(this.leftGroup, n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = e.optimizeGroup(this.rightGroup, i),
            o = this.constraint.optimize(e);
          return $.max($.max(r, a), o);
        }
        getOptimized(t) {
          let n = this.getChildRequiredProps(this.leftGroup, t),
            r = this.leftGroup.getOptimized(n),
            i = this.getChildRequiredProps(this.rightGroup, t),
            a = this.rightGroup.getOptimized(i),
            o = this.constraint.getOptimized();
          return new e(r, a, o);
        }
        *evaluateScalarEquals(e, t, n, r, i) {
          let a = /* @__PURE__ */ new Map();
          for (let e of t.tuples) {
            let t = yield* r.evaluate(i, e),
              n = JSON.stringify(t?.value ?? null),
              o = a.get(n) ?? [];
            (o.push(e), a.set(n, o));
          }
          let o = new PT(this.getOutputFields());
          for (let t of e.tuples) {
            let e = yield* n.evaluate(i, t),
              r = JSON.stringify(e?.value ?? null),
              s = a.get(r) ?? [];
            if (s.length === 0) o.push(t);
            else
              for (let e of s) {
                let n = new NT();
                (n.merge(t), n.merge(e), o.push(n));
              }
          }
          return o;
        }
        *evaluate(e) {
          let { left: t, right: n } = yield* em({
            left: this.left.evaluate(e),
            right: this.right.evaluate(e),
          });
          if (this.constraint instanceof iE) {
            if (
              this.constraint.left.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.right.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.left,
                this.constraint.right,
                e
              );
            if (
              this.constraint.right.referencedFields.subsetOf(
                this.leftGroup.relational.outputFields
              ) &&
              this.constraint.left.referencedFields.subsetOf(
                this.rightGroup.relational.outputFields
              )
            )
              return yield* this.evaluateScalarEquals(
                t,
                n,
                this.constraint.right,
                this.constraint.left,
                e
              );
          }
          let r = new PT(this.getOutputFields());
          for (let i of t.tuples) {
            let t = !1;
            for (let a of n.tuples) {
              let n = new NT();
              (n.merge(i),
                n.merge(a),
                sm(yield* this.constraint.evaluate(e, n)) && (r.push(n), (t = !0)));
            }
            t || r.push(i);
          }
          return r;
        }
      }),
      (xE = class e extends IT {
        input;
        limit;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.limit = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`RelationalLimit`, this.inputGroup.id, this.limit);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields(e) {
          return Array.from(e).every((e) => e.isProvidedByScan());
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.limit.referencedFields), new AT(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.limit.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.limit.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, limit: n } = yield* em({
              input: this.input.evaluate(e),
              limit: this.limit.evaluate(e, void 0),
            }),
            r = bm(n) ?? 1 / 0;
          return r === 1 / 0 ? t : t.slice(0, r);
        }
      }),
      (SE = class e extends IT {
        input;
        offset;
        ordering;
        inputGroup;
        constructor(e, t, n) {
          (super(e.isSynchronous && t.isSynchronous),
            (this.input = e),
            (this.offset = t),
            (this.ordering = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`RelationalOffset`, this.inputGroup.id, this.offset);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          return (t.merge(this.offset.referencedFields), new AT(this.ordering, t));
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n),
            i = this.offset.optimize(e);
          return new $(0).add($.max(r, i));
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n),
            i = this.offset.getOptimized();
          return new e(r, i, this.ordering);
        }
        *evaluate(e) {
          let { input: t, offset: n } = yield* em({
              input: this.input.evaluate(e),
              offset: this.offset.evaluate(e, void 0),
            }),
            r = bm(n) ?? 0;
          return r === 0 ? t : t.slice(r);
        }
      }),
      (CE = class e extends BT {
        input;
        namedFields;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.namedFields = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()));
          let a = {},
            o = Object.entries(t);
          for (let [e, t] of o) a[e] = t.definition;
          this.definition = {
            type: `array`,
            isNullable: !1,
            definition: { type: `object`, isNullable: !1, definitions: a },
          };
        }
        getHash() {
          let e = {},
            t = Object.entries(this.namedFields);
          for (let [n, r] of t) e[n] = r.id;
          return Y(
            `ScalarArray`,
            this.inputGroup.id,
            e,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Q(),
            t = Object.values(this.namedFields);
          for (let n of t) $e(n.collection) || e.add(n);
          return new AT(this.ordering, e);
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new $(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.namedFields,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new NT();
          (e && n.merge(e), t && n.merge(t));
          let r = yield* this.input.evaluate(n),
            i = Object.entries(this.namedFields);
          return {
            type: `array`,
            value: r.tuples.map((e) => {
              let t = {};
              for (let [n, r] of i) t[n] = e.getValue(r);
              return { type: `object`, value: t };
            }),
          };
        }
      }),
      (wE = class e extends BT {
        input;
        definition;
        constructor(e, t) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous),
            (this.input = e),
            (this.definition = t),
            H(t.isNullable, `Unsupported non-nullable cast`));
        }
        getHash() {
          return Y(`ScalarCast`, this.input, this.definition);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t, this.definition);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return _T.cast(n, this.definition);
        }
      }),
      (TE = class e extends BT {
        input;
        field;
        ordering;
        referencedFields;
        referencedOuterFields;
        inputGroup;
        definition;
        constructor(e, t, n, r, i) {
          (super(r, i, e.isSynchronous),
            (this.input = e),
            (this.field = t),
            (this.ordering = n),
            (this.referencedFields = r),
            (this.referencedOuterFields = i),
            (this.inputGroup = e.getGroup()),
            (this.definition = { type: `array`, isNullable: !1, definition: t.definition }));
        }
        getHash() {
          return Y(
            `ScalarFlatArray`,
            this.inputGroup.id,
            this.field.id,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        getInputRequiredProps() {
          let e = new Q();
          return ($e(this.field.collection) || e.add(this.field), new AT(this.ordering, e));
        }
        optimize(e) {
          let t = this.getInputRequiredProps(),
            n = e.optimizeGroup(this.inputGroup, t);
          return new $(0).add(n);
        }
        getOptimized() {
          let t = this.getInputRequiredProps(),
            n = this.inputGroup.getOptimized(t);
          return new e(
            n,
            this.field,
            this.ordering,
            this.referencedFields,
            this.referencedOuterFields
          );
        }
        *evaluate(e, t) {
          let n = new NT();
          return (
            e && n.merge(e),
            t && n.merge(t),
            {
              type: `array`,
              value: (yield* this.input.evaluate(n)).tuples.map((e) => e.getValue(this.field)),
            }
          );
        }
      }),
      (EE = { type: 1 }),
      (DE = class e extends BT {
        source;
        target;
        definition = { type: `number`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.source = e), (this.target = t));
        }
        getHash() {
          return Y(`ScalarIndexOf`, this.source, this.target);
        }
        optimize(e) {
          let t = this.source.optimize(e),
            n = this.target.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.source.getOptimized(),
            n = this.target.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { source: n, target: r } = yield* em({
            source: this.source.evaluate(e, t),
            target: this.target.evaluate(e, t),
          });
          return { type: `number`, value: _T.indexOf(n, r, EE) };
        }
      }),
      (OE = class extends Error {}),
      (kE = class e extends BT {
        left;
        right;
        definition = {
          type: `array`,
          definition: { type: `string`, isNullable: !1 },
          isNullable: !1,
        };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarIntersection`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
              left: this.left.evaluate(e, t),
              right: this.right.evaluate(e, t),
            }),
            i = Xm(n),
            a = Xm(r),
            o = [],
            s = i.size < a.size ? i : a,
            c = s === i ? a : i;
          for (let e of s) c.has(e) && o.push({ type: `string`, value: e });
          return { type: `array`, value: o };
        }
      }),
      (AE = class e extends BT {
        input;
        definition = { type: `number`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return Y(`ScalarLength`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          let n = yield* this.input.evaluate(e, t);
          return { type: `number`, value: _T.length(n) };
        }
      }),
      (jE = class e extends BT {
        input;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e) {
          (super(e.referencedFields, e.referencedOuterFields, e.isSynchronous), (this.input = e));
        }
        getHash() {
          return Y(`ScalarNot`, this.input);
        }
        optimize(e) {
          return this.input.optimize(e);
        }
        getOptimized() {
          let t = this.input.getOptimized();
          return new e(t);
        }
        *evaluate(e, t) {
          return { type: `boolean`, value: !sm(yield* this.input.evaluate(e, t)) };
        }
      }),
      (ME = { type: 0 }),
      (NE = class e extends BT {
        left;
        right;
        definition = { type: `boolean`, isNullable: !1 };
        constructor(e, t) {
          let n = new Q();
          (n.merge(e.referencedFields), n.merge(t.referencedFields));
          let r = new Q();
          (r.merge(e.referencedOuterFields), r.merge(t.referencedOuterFields));
          let i = e.isSynchronous && t.isSynchronous;
          (super(n, r, i), (this.left = e), (this.right = t));
        }
        getHash() {
          return Y(`ScalarNotIn`, this.left, this.right);
        }
        optimize(e) {
          let t = this.left.optimize(e),
            n = this.right.optimize(e);
          return $.max(t, n);
        }
        getOptimized() {
          let t = this.left.getOptimized(),
            n = this.right.getOptimized();
          return new e(t, n);
        }
        *evaluate(e, t) {
          let { left: n, right: r } = yield* em({
            left: this.left.evaluate(e, t),
            right: this.right.evaluate(e, t),
          });
          return { type: `boolean`, value: !_T.in(n, r, ME) };
        }
      }),
      (PE = class extends BT {
        field;
        isOuterField;
        definition;
        constructor(e, t) {
          H(e.name !== ST, `Invalid field name`);
          let n = new Q(),
            r = new Q();
          (t ? r.add(e) : n.add(e),
            super(n, r, !0),
            (this.field = e),
            (this.isOuterField = t),
            (this.definition = e.definition));
        }
        getHash() {
          return Y(`ScalarVariable`, this.field.id, this.isOuterField);
        }
        optimize() {
          return new $(0);
        }
        getOptimized() {
          return this;
        }
        *evaluate(e, t) {
          return this.isOuterField
            ? (H(e, `Context must exist`), e.getValue(this.field))
            : (H(t, `Tuple must exist`), t.getValue(this.field));
        }
      }),
      (FE = class {
        memo;
        constructor(e) {
          this.memo = e;
        }
        finishRelational(e) {
          return this.memo.addRelational(e);
        }
        newRelationalScan(e) {
          let t = new XT(e);
          return this.finishRelational(t);
        }
        newRelationalIndexLookup(e, t) {
          let n = new qT(e, t);
          return this.finishRelational(n);
        }
        newRelationalLeftJoin(e, t, n) {
          let r = new bE(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalRightJoin(e, t, n) {
          return this.newRelationalLeftJoin(t, e, n);
        }
        newRelationalFilter(e, t) {
          if (t instanceof $T && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (e instanceof bE && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
            let n = this.newRelationalFilter(e.left, t);
            return this.newRelationalLeftJoin(n, e.right, e.constraint);
          }
          let n = new KT(e, t);
          return this.finishRelational(n);
        }
        newRelationalProject(e, t, n) {
          let r = new RT(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalLimit(e, t, n) {
          if (
            e instanceof RT &&
            t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) &&
            n.providedByFields(e.inputGroup.relational.outputFields)
          ) {
            let r = this.newRelationalLimit(e.input, t, n);
            return this.newRelationalProject(r, e.projections, e.passthrough);
          }
          let r = new xE(e, t, n);
          return this.finishRelational(r);
        }
        newRelationalOffset(e, t, n) {
          let r = new SE(e, t, n);
          return this.finishRelational(r);
        }
        finishScalar(e) {
          if (
            !(e instanceof $T) &&
            e.isSynchronous &&
            e.referencedFields.size === 0 &&
            e.referencedOuterFields.size === 0
          ) {
            let t = e.evaluateSync();
            return this.newScalarConstant(e.definition, t);
          }
          return this.memo.addScalar(e);
        }
        removeUnknown(e, t) {
          if (e.definition.type !== `unknown` || t.type === `unknown`) return e;
          let n = { ...t, isNullable: !0 };
          return this.newScalarCast(e, n);
        }
        newScalarVariable(e, t) {
          let n = new PE(e, t);
          return this.finishScalar(n);
        }
        newScalarConstant(e, t) {
          let n = new $T(e, t);
          return this.finishScalar(n);
        }
        newScalarNot(e) {
          if (e instanceof jE)
            return e.input.definition.type === `boolean`
              ? e.input
              : this.newScalarCast(e.input, { type: `boolean`, isNullable: !0 });
          if (e instanceof iE) return this.newScalarNotEquals(e.left, e.right);
          if (e instanceof dE) return this.newScalarEquals(e.left, e.right);
          if (e instanceof lE) return this.newScalarGreaterThanOrEqual(e.left, e.right);
          if (e instanceof uE) return this.newScalarGreaterThan(e.left, e.right);
          if (e instanceof aE) return this.newScalarLessThanOrEqual(e.left, e.right);
          if (e instanceof oE) return this.newScalarLessThan(e.left, e.right);
          if (e instanceof QT) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarOr(t, n);
          }
          if (e instanceof fE) {
            let t = this.newScalarNot(e.left),
              n = this.newScalarNot(e.right);
            return this.newScalarAnd(t, n);
          }
          let t = new jE(e);
          return this.finishScalar(t);
        }
        newScalarAnd(e, t) {
          if (t instanceof $T && t.value?.type === `boolean` && t.value.value === !0) return e;
          if (
            (e instanceof $T && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof $T && t.value?.type === `boolean` && t.value.value === !1)
          )
            return t;
          if (e instanceof $T && e.value?.type === `boolean` && e.value.value === !1) return e;
          let n = new QT(e, t);
          return this.finishScalar(n);
        }
        newScalarOr(e, t) {
          if (t instanceof $T && t.value?.type === `boolean` && t.value.value === !0) return t;
          if (
            (e instanceof $T && e.value?.type === `boolean` && e.value.value === !0) ||
            (t instanceof $T && t.value?.type === `boolean` && t.value.value === !1)
          )
            return e;
          if (e instanceof $T && e.value?.type === `boolean` && e.value.value === !1) return t;
          let n = new fE(e, t);
          return this.finishScalar(n);
        }
        newScalarEquals(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new iE(e, t);
          return this.finishScalar(r);
        }
        newScalarNotEquals(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarNotEquals(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new dE(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThan(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarGreaterThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new lE(e, t);
          return this.finishScalar(r);
        }
        newScalarLessThanOrEqual(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarGreaterThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new uE(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThan(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarLessThan(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new aE(e, t);
          return this.finishScalar(r);
        }
        newScalarGreaterThanOrEqual(e, t) {
          let n = e instanceof PE;
          if (t instanceof PE && !n) return this.newScalarLessThanOrEqual(t, e);
          ((e = this.removeUnknown(e, t.definition)), (t = this.removeUnknown(t, e.definition)));
          let r = new oE(e, t);
          return this.finishScalar(r);
        }
        newScalarIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new cE(e, t);
          return this.finishScalar(r);
        }
        newScalarNotIn(e, t) {
          t.definition.type === `array` && (e = this.removeUnknown(e, t.definition.definition));
          let n = { type: `array`, isNullable: !0, definition: e.definition };
          t = this.removeUnknown(t, n);
          let r = new NE(e, t);
          return this.finishScalar(r);
        }
        newScalarCase(e, t, n) {
          if (e) {
            let n = [];
            for (let { when: r, then: i } of t) {
              let t = new HT(this.removeUnknown(r, e.definition), i);
              n.push(t);
            }
            t = n;
          }
          let r = new UT(e, t, n);
          return this.finishScalar(r);
        }
        newScalarContains(e, t) {
          let n = new tE(e, t);
          return this.finishScalar(n);
        }
        newScalarStartsWith(e, t) {
          let n = new mE(e, t);
          return this.finishScalar(n);
        }
        newScalarEndsWith(e, t) {
          let n = new rE(e, t);
          return this.finishScalar(n);
        }
        newScalarLength(e) {
          let t = new AE(e);
          return this.finishScalar(t);
        }
        newScalarIndexOf(e, t) {
          let n = new DE(e, t);
          return this.finishScalar(n);
        }
        newScalarArray(e, t, n, r, i) {
          let a = new CE(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarFlatArray(e, t, n, r, i) {
          let a = new TE(e, t, n, r, i);
          return this.finishScalar(a);
        }
        newScalarIntersection(e, t) {
          let n = new kE(e, t);
          return this.finishScalar(n);
        }
        newScalarCast(e, t) {
          if (e.definition.type === t.type) return e;
          let n = new wE(e, t);
          return this.finishScalar(n);
        }
      }),
      (IE = class extends IT {}),
      (LE = class e extends IE {
        input;
        fields;
        resolver;
        inputGroup;
        constructor(e, t, n) {
          (super(!1),
            (this.input = e),
            (this.fields = t),
            (this.resolver = n),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`EnforcerResolve`, this.inputGroup.id, this.fields);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering() {
          return !0;
        }
        canProvideResolvedFields(e) {
          return e.subsetOf(this.fields);
        }
        getInputRequiredProps(e) {
          let t = new Q();
          return new AT(e.ordering, t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return $.estimate(0, 100 * MT).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.fields, this.resolver);
        }
        *evaluate(e) {
          let t = yield* this.input.evaluate(e);
          H(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
          let n = /* @__PURE__ */ new Map();
          for (let e of this.fields) {
            H(e.collection, `Collection required to resolve field`);
            let t = n.get(e.collection);
            (t || ((t = new Q()), n.set(e.collection, t)), t.add(e));
          }
          for (let e of t.tuples) for (let t of this.fields) Zm(e.getValue(t), this.resolver);
          let r = yield Promise.all(
            Array.from(n).map(async ([e, n]) => {
              let r = [];
              for (let n of t.tuples) {
                let t = n.getPointer(e);
                t && r.push(t);
              }
              let i = await e.data.resolveItems(r, this.resolver.priority);
              return (
                H(i.length === r.length, `Invalid number of items`),
                { collection: e, fields: n, items: i, nextItemIndex: 0 }
              );
            })
          );
          return t.map(t.fields, (e) => {
            let t = new NT();
            t.merge(e);
            for (let n of r) {
              let { collection: r, fields: i, items: a } = n,
                o = e.getPointer(r);
              if (!o) continue;
              let s = a[n.nextItemIndex++];
              (H(s, `Item not found`), H(s.pointer === o, `Pointer mismatch`));
              for (let e of i) {
                let n = e.getValue(s);
                t.addValue(e, n);
              }
            }
            return t;
          });
        }
      }),
      (RE = { type: 0 }),
      (zE = class e extends IE {
        input;
        ordering;
        inputGroup;
        constructor(e, t) {
          (super(e.isSynchronous),
            (this.input = e),
            (this.ordering = t),
            (this.inputGroup = e.getGroup()));
        }
        getHash() {
          return Y(`EnforcerSort`, this.inputGroup.id, this.ordering);
        }
        getOutputFields() {
          return this.inputGroup.relational.outputFields;
        }
        canProvideOrdering(e) {
          return e.equals(this.ordering);
        }
        canProvideResolvedFields() {
          return !0;
        }
        getInputRequiredProps(e) {
          let t = new Q(e.resolvedFields);
          for (let { field: e } of this.ordering.fields)
            e.name !== `index` && ($e(e.collection) || t.add(e));
          return new AT(new kT(), t);
        }
        optimize(e, t) {
          let n = this.getInputRequiredProps(t),
            r = e.optimizeGroup(this.inputGroup, n);
          return new $(0).add(r);
        }
        getOptimized(t) {
          let n = this.getInputRequiredProps(t),
            r = this.inputGroup.getOptimized(n);
          return new e(r, this.ordering);
        }
        *evaluate(e) {
          return (yield* this.input.evaluate(e)).sort((e, t) => {
            for (let { field: n, direction: r } of this.ordering.fields) {
              let i = r === `asc`;
              if (n.name === `index`) {
                let r = n.collection;
                H(r, `Collection required for sorting`);
                let a = e.getPointer(r);
                H(a, `Pointer required for sorting`);
                let o = { pointer: a, data: {} },
                  s = t.getPointer(r);
                H(s, `Pointer required for sorting`);
                let c = { pointer: s, data: {} },
                  l = r.data.compareItems(o, c);
                return i ? l : -l;
              }
              let a = e.getValue(n),
                o = t.getValue(n);
              if (!_T.equal(a, o, RE)) {
                if (et(a) || _T.lessThan(a, o, RE)) return i ? -1 : 1;
                if (et(o) || _T.greaterThan(a, o, RE)) return i ? 1 : -1;
                throw Error(`Invalid comparison`);
              }
            }
            return 0;
          });
        }
      }),
      (BE = class {
        query;
        locale;
        resolver;
        memo = new yE();
        normalizer = new FE(this.memo);
        explorer = new hE(this.normalizer);
        constructor(e, t, n) {
          ((this.query = e), (this.locale = t), (this.resolver = n));
        }
        optimize(e) {
          let t = new WT(this.normalizer, this.query, this.locale).build(),
            n = Xp(e);
          return n ? n.then(() => this.optimizeBuiltQuery(t)) : this.optimizeBuiltQuery(t);
        }
        optimizeBuiltQuery(e) {
          let t = e.takeNode().getGroup(),
            n = e.getRequiredProps();
          return (this.optimizeGroup(t, n), [t.getOptimized(n), e.getNamedFields()]);
        }
        optimizeGroup(e, t) {
          let n = e.getWinner(t);
          if (n.node) return n.cost;
          let r = e.nodes[0];
          (H(r, `Normalized node not found`), this.createEnforcer(n, r, t));
          for (let r of e.nodes) {
            if (t.canProvide(r)) {
              let e = r.optimize(this, t);
              n.update(r, e);
            }
            t.isMinimal && this.explorer.explore(r);
          }
          return n.cost;
        }
        createEnforcer(e, t, n) {
          if (n.resolvedFields.size > 0) {
            let r = new LE(t, n.resolvedFields, this.resolver),
              i = r.optimize(this, n);
            e.update(r, i);
          }
          if (n.ordering.length > 0) {
            let r = new zE(t, n.ordering),
              i = r.optimize(this, n);
            e.update(r, i);
          }
        }
      }),
      (VE = /* @__PURE__ */ Ap(`query-engine`)),
      (HE = class {
        options;
        constructor(e) {
          this.options = e;
        }
        async evalQuery(e, t, n, r, i) {
          let a = !this.options?.localOnly && void 0;
          if (a) {
            let o = await a;
            if (o) {
              let a = await this.resolveSerializableQueryResult(o.rows, o.query ?? e, t, r, i);
              return n ? [a, o.rows] : a;
            }
          }
          VE.enabled && VE.debug(`Query:\n${uh(e)}`);
          let o = new xT(e, t, r),
            s = new BE(e, t, o),
            c = Xp(o.priority);
          c && (await c);
          let l = s.optimize(r),
            [u, d] = at(l) ? await l : l,
            f = Xp(r);
          f && (await f);
          let p = await u.evaluateAsync(r),
            m = Object.entries(d),
            h = [],
            g = [];
          for (let e of p.tuples) {
            let t = Xp(r);
            t && (await t);
            let i = {},
              a = {};
            for (let [t, r] of m) {
              let s = e.getValue(r);
              ((i[t] = o.resolveValue(s)), n && (a[t] = s));
            }
            (n && h.push(a), g.push(em(i, r)));
          }
          let _ = $p(tm(g, r), r);
          return n ? [at(_) ? await _ : _, h] : _;
        }
        async serializeableQuery(e, t, n) {
          return this.evalQuery(e, t, !0, n);
        }
        async query(e, t, n, r) {
          return this.evalQuery(e, t, !1, n, r);
        }
        resolveSerializableQueryResult(e, t, n, r, i) {
          let a = new xT(t, n, r);
          return $p(
            tm(
              e.map(function* (e) {
                let t = i?.get(e);
                if (t) return t;
                let n = {},
                  r;
                for (r in e) {
                  let t = e[r];
                  n[r] = a.resolveValue(t);
                }
                let o = yield* em(n);
                return (i?.set(e, o), o);
              })
            ),
            void 0,
            !1
          );
        }
      }),
      (UE = /* @__PURE__ */ new hT(/* @__PURE__ */ new HE())),
      (WE = `__all__`),
      (GE = `__true__`),
      (KE = `__false__`),
      (qE = { boolean: mh, collectionreference: hh, enum: gh }),
      (JE = `style[data-framer-breakpoint-css]`),
      (YE = `page`),
      (XE = /* @__PURE__ */ Symbol(`cycle`)),
      ($E = /* @__PURE__ */ new WeakMap()),
      (eD = /* @__PURE__ */ (() => {
        let e = k(null);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (tD = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `TickerItemContext`), e);
      })()),
      (nD = (e, t, n, r, i) => ({
        sign: 1,
        direction: i,
        lengthProp: t,
        viewportLengthProp: n,
        paddingStartProp: r,
        measureItem: (n) => ({ start: n[e], end: n[e] + n[t] }),
        getCumulativeInset: (t) => {
          let n = 0,
            r = t;
          for (; r;) ((n += r[e]), (r = r.offsetParent));
          return n;
        },
      })),
      (rD = /* @__PURE__ */ nD(`offsetLeft`, `offsetWidth`, `innerWidth`, `paddingLeft`, `right`)),
      (iD = /* @__PURE__ */ nD(`offsetTop`, `offsetHeight`, `innerHeight`, `paddingTop`, `bottom`)),
      (aD = {
        ...rD,
        sign: -1,
        direction: `left`,
        paddingStartProp: `paddingRight`,
        measureItem: (e, t) => {
          let n = e.offsetWidth,
            r = ig(e, t);
          return { start: r, end: r + n };
        },
        getCumulativeInset: (e) => {
          let t = 0,
            n = e;
          for (; n;) ((t += ig(n, n.offsetParent)), (n = n.offsetParent));
          return t;
        },
      }),
      (oD = { start: `flex-start`, end: `flex-end` }),
      (sD = /* @__PURE__ */ D(mg)),
      (cD = { start: 0, end: 0 }),
      (lD = { display: `flex`, position: `relative` }),
      (uD = {
        display: `flex`,
        position: `relative`,
        willChange: `transform`,
        listStyleType: `none`,
        padding: 0,
        margin: 0,
        justifyContent: `flex-start`,
      }),
      (dD = { duration: 0.2, ease: `linear` }),
      (fD = /* @__PURE__ */ (() => {
        let e = k(null);
        return ((e.displayName = `CarouselContext`), e);
      })()),
      (pD = 0.001),
      (mD = { type: `spring`, stiffness: 200, damping: 40 }),
      (hD = { type: `spring`, stiffness: 700, damping: 53 }),
      (gD = { type: `spring`, stiffness: 80, damping: 10 }),
      (_D = { height: `100%`, width: `100%` }),
      (vD = /* @__PURE__ */ D(function (e, t) {
        let {
            children: n,
            carouselEffectStackDirection: r,
            carouselEffectAlign: i,
            carouselEffectGap: a,
            carouselEffectXOverflow: o,
            carouselEffectYOverflow: s,
            carouselEffectOverflow: c,
            carouselEffectLoop: l,
            carouselEffectAutoPlay: u,
            carouselEffectInterval: d,
            carouselEffectSnap: f,
            carouselEffectTransition: p,
            carouselEffectControls: m,
            as: h,
            ...g
          } = e,
          _ = Io(),
          v = r?.startsWith(`column`) ? `y` : `x`,
          y = (v === `x` ? (o ?? c ?? `visible`) : (s ?? c ?? `visible`)) === `visible`,
          b = jg(a, v),
          x = f === !0 ? `page` : f,
          S = Qh(n),
          T = C(() => R.create(h), [h]);
        return /* @__PURE__ */ E(T, {
          ...g,
          ref: t,
          children: /* @__PURE__ */ w(Og, {
            axis: v,
            align: i ?? `center`,
            gap: b,
            isStatic: _,
            itemSize: `manual`,
            overflow: y,
            loop: l,
            snap: x,
            transition: p,
            items: S,
            style: _D,
            children: [u && /* @__PURE__ */ E(Ag, { intervalSeconds: d ?? 1.5 }), m],
          }),
        });
      })),
      (yD = /* @__PURE__ */ D(function (e, t) {
        let {
            children: n,
            as: r,
            tickerEffectVelocity: i,
            tickerEffectAlign: a,
            axis: o,
            directionModifier: s,
            hoverModifier: c,
            gap: l,
            overflow: u,
            playState: d,
            ...f
          } = e,
          p = r ?? R.div,
          m = Io(),
          h = (d === `paused` ? 0 : (i ?? 100)) * s;
        return /* @__PURE__ */ E(sD, {
          ref: t,
          as: p,
          ...f,
          gap: l,
          axis: o,
          align: a ?? `center`,
          isStatic: m,
          velocity: h,
          hoverFactor: c,
          itemSize: `manual`,
          overflow: u,
        });
      })),
      (bD = /* @__PURE__ */ D(function (e, t) {
        let {
            children: n,
            as: r,
            tickerEffectVelocity: i,
            tickerEffectAlign: a,
            axis: o,
            directionModifier: s,
            hoverModifier: c,
            gap: l,
            overflow: u,
            playState: d,
            ...f
          } = e,
          p = r ?? R.div,
          m = _(null),
          h = Ke(t, m),
          g = te(m, { margin: `100px` }),
          v = le(),
          y = g && v,
          b = Pr() === `rtl` && o === `x` ? -1 : 1,
          x = (d === `paused` ? 0 : (i ?? 100)) * s * b,
          S = ve(0),
          C = _(0),
          w = _(!1),
          T = _(!1),
          D = _(!1),
          O = (e) => {
            D.current &&
              e.target &&
              e.target !== e.currentTarget &&
              (e.preventDefault(), e.stopPropagation());
          };
        return (
          L(
            y
              ? (e, t) => {
                  let n = Math.abs(S.getVelocity()),
                    r = T.current ? x * c : x;
                  if (performance.now() > C.current && (!w.current || n < Math.abs(r))) {
                    let e = (t / 1e3) * r,
                      n = S.get() - e;
                    ((w.current &&= (S.stop(), !1)), S.set(n));
                  }
                }
              : re
          ),
          N(() => {
            d === `paused` && S.stop();
          }, [d, S]),
          /* @__PURE__ */ E(sD, {
            ref: h,
            as: p,
            ...f,
            gap: l,
            axis: o,
            align: a ?? `center`,
            itemSize: `manual`,
            overflow: u,
            _dragX: o === `x` ? S : void 0,
            _dragY: o === `y` ? S : void 0,
            offset: S,
            drag: o,
            dragMomentum: !0,
            onClickCapture: O,
            onDragStart: () => {
              D.current = !0;
            },
            onDragEnd: () => {
              ((C.current = performance.now()),
                (w.current = !0),
                setTimeout(() => {
                  D.current = !1;
                }, 5));
            },
            onMouseEnter: () => {
              T.current = !0;
            },
            onMouseLeave: () => {
              T.current = !1;
            },
          })
        );
      })),
      (xD = /* @__PURE__ */ (() => {
        let e = k(void 0);
        return ((e.displayName = `TickerContext`), e);
      })()),
      (SD = ({ onPlayStateChange: e, children: t }) => {
        let n = C(
          () => ({ start: () => l(() => e(`running`)), stop: () => l(() => e(`paused`)) }),
          [e]
        );
        return /* @__PURE__ */ E(xD.Provider, { value: n, children: t });
      }),
      (CD = /* @__PURE__ */ D(function (e, t) {
        let {
            children: n,
            tickerEffectDraggable: r,
            tickerEffectStackDirection: i,
            tickerEffectXOverflow: a,
            tickerEffectYOverflow: o,
            tickerEffectOverflow: s,
            tickerEffectGap: c,
            tickerEffectDirectionModifier: l,
            tickerEffectHoverModifier: u,
            tickerEffectPosition: d,
            tickerEffectIsDataRepeater: f,
            style: p,
            ...m
          } = e,
          g = Io(),
          [_, v] = h(`running`),
          y = i?.startsWith(`column`) ? `y` : `x`,
          b = l === `reverse` ? -1 : 1,
          x = q(u) ? u / 100 : 1,
          S = (y === `x` ? (a ?? s ?? `visible`) : (o ?? s ?? `visible`)) === `visible`,
          C = Mg(c, y),
          w = Qh(n),
          T = { ...p, "--ticker-cms-total-children": f ? w.length : void 0, position: d };
        return g || !r
          ? /* @__PURE__ */ E(SD, {
              onPlayStateChange: v,
              children: /* @__PURE__ */ E(yD, {
                ...m,
                style: T,
                ref: t,
                axis: y,
                gap: C,
                overflow: S,
                directionModifier: b,
                hoverModifier: x,
                items: w,
                playState: _,
              }),
            })
          : /* @__PURE__ */ E(SD, {
              onPlayStateChange: v,
              children: /* @__PURE__ */ E(bD, {
                ...m,
                style: T,
                ref: t,
                axis: y,
                gap: C,
                overflow: S,
                directionModifier: b,
                hoverModifier: x,
                items: w,
                playState: _,
              }),
            });
      })),
      (wD = (e) => (t) => {
        let { carouselEffectProps: n, tickerEffectProps: r, domProps: i } = Pg(t);
        return t.carouselEffectEnabled
          ? /* @__PURE__ */ E(vD, { ...n, ...i, as: e })
          : t.tickerEffectEnabled
            ? /* @__PURE__ */ E(CD, { ...r, ...i, as: e })
            : /* @__PURE__ */ E(e, { ...i });
      }),
      (TD = /* @__PURE__ */ M.createContext(void 0)),
      (ED = () => M.useContext(TD)),
      (DD = (e) => e.target.value),
      (OD = {
        "data-1p-ignore": !0,
        "data-lpignore": !0,
        "data-form-type": `other`,
        autocomplete: `off`,
      }),
      (kD = /* @__PURE__ */ D(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            max: c,
            min: d,
            placeholder: f,
            required: p,
            step: m,
            style: h,
            type: g,
            maxLength: _,
            value: v,
            defaultValue: y,
            autofillEnabled: b,
            onChange: x,
            onBlur: S,
            onInvalid: C,
            onFocus: T,
            onValid: D,
            onClear: O,
            ...k
          } = e,
          A = Ig(v ?? y, g),
          [j, M, N] = Fg(A ?? ``, !0, x),
          ee = aa(A),
          P = u(() => {
            (M(``), O && l(() => O()));
          }, [O, M]),
          te = bt({ controlRef: ee, onValid: D, onInvalid: C, onChange: N, onBlur: S, onFocus: T }),
          ne = u(
            (e) => {
              e.target === e.currentTarget && ee.current?.focus();
            },
            [ee]
          );
        if (g === `hidden`)
          return /* @__PURE__ */ E(R.input, { type: `hidden`, name: s, defaultValue: y });
        let re = b === !1 ? OD : void 0,
          F = !!j,
          ie = !!O && F,
          ae = jl(AD, Vt, o, g === `text` && jD, g === `textarea` && MD);
        return /* @__PURE__ */ w(R.div, {
          ref: t,
          onClick: ne,
          style: h,
          className: ae,
          ...k,
          children: [
            g === `textarea`
              ? /* @__PURE__ */ E(R.textarea, {
                  ref: ee,
                  ...re,
                  ...te,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  required: p,
                  autoFocus: a,
                  name: s,
                  placeholder: f,
                  className: Bt,
                  value: j,
                  maxLength: _,
                })
              : /* @__PURE__ */ E(R.input, {
                  ref: ee,
                  ...re,
                  ...te,
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  type: g,
                  required: p,
                  autoFocus: a,
                  name: s,
                  placeholder: f,
                  className: jl(Bt, !F && `framer-form-input-empty`),
                  value: j,
                  min: d,
                  max: c,
                  step: m,
                  maxLength: _,
                }),
            ie &&
              /* @__PURE__ */ E(`button`, {
                type: `button`,
                className: ND,
                onClick: P,
                "aria-label": `Clear`,
                children: /* @__PURE__ */ E(Lg, {}),
              }),
          ],
        });
      })),
      (AD = `framer-form-text-input`),
      (jD = `framer-form-text-input-type`),
      (MD = `framer-form-textarea-input-type`),
      (ND = `framer-form-text-input-clear`),
      (PD = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (FD = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`),
      (ID = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`),
      (LD = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`),
      (RD = /* @__PURE__ */ ux(
        kD,
        [
          ...Wt,
          ...qt,
          ...Gt,
          K(`.${Vt}`, {
            boxShadow: K.variable(`--framer-input-box-shadow`),
            borderTopLeftRadius: K.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: K.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: K.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: K.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: K.variable(`--framer-input-corner-shape`),
            background: K.variable(`--framer-input-background`),
            transition: K.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          K(`.${AD} .${Bt}::placeholder`, {
            color: K.variable(`--framer-input-placeholder-color`),
          }),
          K(`.${AD}`, {
            display: `flex`,
            alignItems: `center`,
            padding: K.variable(`--framer-input-padding`),
          }),
          K(`.${AD} .${Bt}`, { flex: 1, minWidth: 0, width: `auto`, padding: 0 }),
          K(`.${AD}.${MD}`, { padding: 0 }),
          K(`.${AD}.${MD} textarea.${Bt}`, {
            width: `100%`,
            padding: K.variable(`--framer-input-padding`),
          }),
          K(`.${AD} .${Bt}[type="date"], .${AD} .${Bt}[type="time"]`, {
            "-webkit-appearance": `none`,
            appearance: `none`,
          }),
          K(`.${AD} .${Bt}::-webkit-date-and-time-value`, { textAlign: `start` }),
          K(`.${AD} textarea`, {
            display: `flex`,
            resize: K.variable(`--framer-textarea-resize`),
            overflowY: `auto`,
            minHeight: `inherit`,
            maxHeight: `inherit`,
            whiteSpace: `break-spaces`,
          }),
          K(`.${AD} textarea::-webkit-resizer`, { background: `no-repeat ${ot(PD)}` }),
          K(`.${AD}:dir(rtl) textarea::-webkit-resizer`, { background: `no-repeat ${ot(FD)}` }),
          K(`.${AD} textarea::-webkit-scrollbar`, { cursor: `pointer`, background: `transparent` }),
          K(`.${AD} textarea::-webkit-scrollbar-thumb:window-inactive`, { opacity: 0 }),
          K(`.${AD} textarea::-webkit-scrollbar-corner`, {
            background: `none`,
            backgroundColor: `transparent`,
            outline: `none`,
          }),
          K(`.${AD} .${Bt}::-webkit-datetime-edit`, {
            height: K.variable(`--framer-input-font-line-height`),
          }),
          K(`.${AD} .${Bt}.${Ht}::-webkit-datetime-edit`, {
            color: K.variable(`--framer-input-placeholder-color`),
            "-webkit-text-fill-color": K.variable(`--framer-input-placeholder-color`),
            overflow: `visible`,
          }),
          K(`.${AD}.${jD}::before`, {
            content: K.variable(`--framer-input-icon-content`, `none`),
            display: `block`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginRight: `8px`,
            ...Xt,
            backgroundPosition: `center`,
            maskPosition: `center`,
            maskImage: K.variable(`--framer-input-icon-mask-image`),
            backgroundImage: K.variable(`--framer-input-icon-image`),
          }),
          K(`.${AD} .${Bt}[type="date"]::before, .${AD} .${Bt}[type="time"]::before`, {
            ...Zt,
            paddingLeft: `10px`,
            maskPosition: `10px center`,
            backgroundPosition: `10px center`,
          }),
          K(`.${AD} .${Bt}[type="date"]::before`, {
            maskImage: K.variable(`--framer-input-icon-mask-image`, ot(ID)),
            backgroundImage: K.variable(`--framer-input-icon-image`),
          }),
          K(`.${AD} .${Bt}[type="time"]::before`, {
            maskImage: K.variable(`--framer-input-icon-mask-image`, ot(LD)),
            backgroundImage: K.variable(`--framer-input-icon-image`),
          }),
          K(`.${AD} .${Bt}::-webkit-calendar-picker-indicator`, {
            opacity: 0,
            position: `absolute`,
            right: 0,
            top: 0,
            bottom: 0,
            padding: K.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            width: `16px`,
            height: `100%`,
          }),
          K(`.${AD}:focus-within, .${AD}.${Ut}`, {
            boxShadow: K.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
            background: K.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
          }),
          K(`.${AD}:focus-within::after, .${AD}.${Ut}::after`, {
            borderColor: K.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: K.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: K.variable(`--framer-input-focused-border-width`, Kt),
          }),
          K(`.${ND}`, {
            display: `flex`,
            order: 2,
            alignItems: `center`,
            justifyContent: `center`,
            flexShrink: 0,
            width: `16px`,
            height: `16px`,
            marginLeft: `8px`,
            padding: 0,
            border: `none`,
            background: `transparent`,
            cursor: `pointer`,
            color: K.variable(`--framer-input-placeholder-color`),
            transition: `color 0.15s ease`,
            outline: `none`,
          }),
          K(`.${ND}:hover, .${ND}:focus-visible`, {
            color: K.variable(`--framer-input-font-color`),
          }),
        ],
        `framer-lib-form-plain-text-input`
      )),
      (zD = /* @__PURE__ */ M.forwardRef(function (e, t) {
        let {
            "aria-label": n,
            "aria-labelledby": r,
            "aria-describedby": i,
            autoFocus: a,
            className: o,
            inputName: s,
            required: c,
            hidden: l,
            defaultValue: u,
            value: d,
            selectOptions: f,
            textAlignment: p,
            style: m,
            onValid: h,
            onChange: g,
            onBlur: _,
            onInvalid: v,
            onFocus: y,
            ...b
          } = e,
          x = td(),
          S = Pr(),
          C = !x && d !== void 0,
          w = d ?? ``,
          [T, , D] = Fg(w, C, g),
          O = aa(C ? w : u),
          k = bt({ controlRef: O, onValid: h, onInvalid: v, onChange: D, onBlur: _, onFocus: y });
        return l
          ? /* @__PURE__ */ E(R.input, { type: `hidden`, name: s, defaultValue: u })
          : /* @__PURE__ */ E(R.div, {
              ref: t,
              style: m,
              className: jl(Vt, BD, zg(p, S) && VD, o),
              ...b,
              children: /* @__PURE__ */ E(
                R.select,
                {
                  "aria-label": n,
                  "aria-labelledby": r,
                  "aria-describedby": i,
                  ref: O,
                  name: s,
                  autoFocus: a,
                  required: c,
                  className: Bt,
                  defaultValue: u,
                  value: C ? T : void 0,
                  ...k,
                  children: f?.map((e, t) => {
                    switch (e.type) {
                      case `divider`:
                        return /* @__PURE__ */ E(`hr`, {}, t);
                      case `option`:
                        return /* @__PURE__ */ E(
                          `option`,
                          {
                            value: e.value ?? e.title,
                            disabled: e.disabled,
                            children: e.title ?? e.value,
                          },
                          t
                        );
                      default:
                        return U(e);
                    }
                  }),
                },
                x ? Rg(u) : void 0
              ),
            });
      })),
      (BD = `framer-form-select-wrapper`),
      (VD = `framer-form-select-caret-left`),
      (HD = 16),
      (UD = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${HD}" height="${HD}"><path d="M 3.5 6 L 8 10.5 L 12.5 6" fill="transparent" stroke-width="1.5" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`),
      (WD = /* @__PURE__ */ ux(
        zD,
        [
          ...Wt,
          ...qt,
          ...Gt,
          K(`.${BD}`, {
            padding: K.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: 0,
            background: K.variable(`--framer-input-background`),
            borderTopLeftRadius: K.variable(`--framer-input-border-radius-top-left`),
            borderTopRightRadius: K.variable(`--framer-input-border-radius-top-right`),
            borderBottomRightRadius: K.variable(`--framer-input-border-radius-bottom-right`),
            borderBottomLeftRadius: K.variable(`--framer-input-border-radius-bottom-left`),
            cornerShape: K.variable(`--framer-input-corner-shape`),
            boxShadow: K.variable(`--framer-input-box-shadow`),
            transition: K.variable(`--framer-input-focused-transition`),
            transitionProperty: `background, box-shadow`,
          }),
          K(`.${BD} select`, {
            appearance: `none`,
            "-webkit-appearance": `none`,
            padding: K.variable(`--framer-input-padding`),
            background: `transparent`,
          }),
          K(`.${BD}::before`, {
            ...Zt,
            paddingLeft: `10px`,
            backgroundPosition: `10px center`,
            maskPosition: `10px center`,
            backgroundImage: K.variable(`--framer-input-icon-image`),
            maskImage: K.variable(`--framer-input-icon-mask-image`, `url('${UD}')`),
          }),
          K(`.${VD}`, {
            padding: K.variable(`--framer-input-padding`),
            paddingTop: 0,
            paddingRight: 0,
            paddingBottom: 0,
          }),
          K(`.${VD}::before`, {
            left: 0,
            right: `auto`,
            padding: K.variable(`--framer-input-padding`),
            paddingRight: `10px`,
            backgroundPosition: `right 10px center`,
            maskPosition: `right 10px center`,
          }),
          K(`.${BD} select:required:invalid`, {
            color: K.variable(`--framer-input-invalid-text-color`),
          }),
          K(`.${BD}:focus-within, .${BD}.${Ut}`, {
            background: K.variable(
              `--framer-input-focused-background`,
              `--framer-input-background`
            ),
            boxShadow: K.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
          }),
          K(`.${BD}:focus-within::after, .${BD}.${Ut}::after`, {
            borderColor: K.variable(
              `--framer-input-focused-border-color`,
              `--framer-input-border-color`
            ),
            borderStyle: K.variable(
              `--framer-input-focused-border-style`,
              `--framer-input-border-style`
            ),
            borderWidth: K.variable(`--framer-input-focused-border-width`, Kt),
          }),
          K(`.${BD} select option`, { color: `#000` }),
          K(`.${BD} select option:disabled`, { color: `rgba(0, 0, 0, 0.4)` }),
        ],
        `framer-lib-form-select`
      )),
      (GD = {
        x: void 0,
        y: void 0,
        z: 0,
        translateX: void 0,
        translateY: void 0,
        translateZ: 0,
        rotate: void 0,
        rotateX: 0,
        rotateY: 0,
        rotateZ: void 0,
        scale: 1,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        skew: 0,
        skewX: 0,
        skewY: 0,
        originX: void 0,
        originY: void 0,
        originZ: void 0,
        perspective: 0,
        transformPerspective: 0,
      }),
      (KD = { opacity: 0 }),
      (qD = { opacity: 1 }),
      (JD = /* @__PURE__ */ Xg(
        /* @__PURE__ */ M.forwardRef(function (e, t) {
          let {
              background: n,
              children: r,
              alt: i,
              draggable: a,
              fitImageDimension: o,
              style: s,
              ...c
            } = e,
            u = { ...s },
            d = C(() => Cs(n), [n]),
            [f, p] = h();
          M.useEffect(() => {
            if (!n?.src || !o || d) return;
            let e = document.createElement(`img`);
            ((e.onload = () => {
              e.naturalWidth &&
                e.naturalHeight &&
                l(() => p({ width: e.naturalWidth, height: e.naturalHeight }));
            }),
              (e.src = n.src));
          }, [n?.src, o, d]);
          let m = d ?? f;
          (o && m && ((u[o] = `auto`), (u.aspectRatio = m.width / m.height)),
            n && delete u.background);
          let g = ws(e.as);
          return /* @__PURE__ */ w(g, {
            ...c,
            style: u,
            ref: t,
            draggable: a,
            children: [n && /* @__PURE__ */ E(Ko, { image: n, alt: i, draggable: a }), r],
          });
        })
      )),
      (XD = !or() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`),
      (ZD =
        /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi),
      (QD = `{{ text-placeholder }}`),
      ($D = `rich-text-wrapper`),
      (eO = /* @__PURE__ */ ks(
        /* @__PURE__ */ D(function (e, n) {
          let {
              id: r,
              name: i,
              html: a,
              htmlFromDesign: o,
              text: s,
              textFromDesign: c,
              fonts: l = [],
              width: u,
              height: d,
              left: f,
              right: p,
              top: m,
              bottom: h,
              center: g,
              className: v,
              stylesPresetsClassName: y,
              visible: b = !0,
              opacity: x,
              rotation: S = 0,
              verticalAlignment: w = `top`,
              isEditable: T = !1,
              environment: D = W.current,
              withExternalLayout: O = !1,
              positionSticky: k,
              positionStickyTop: A,
              positionStickyRight: j,
              positionStickyBottom: M,
              positionStickyLeft: ee,
              __htmlStructure: P,
              __fromCanvasComponent: te = !1,
              _forwardedOverrideId: ne,
              _forwardedOverrides: re,
              _usesDOMRect: F,
              children: ie,
              ...ae
            } = e,
            oe = gs(),
            se = Fs(e),
            ce = _(null),
            le = n ?? ce,
            { navigate: ue, getRoute: de } = Cn(),
            fe = Tn();
          (Ir(e.preload ?? []), Vs(e, le));
          let pe = t(gx),
            me = td(),
            I = s,
            L = ne ?? r;
          if (L && re) {
            let e = re[L];
            typeof e == `string` && (I = e);
          }
          let he = ``;
          if (I) {
            let e = $g(I);
            he = P ? P.replace(QD, e) : `<p>${e}</p>`;
          } else if (a) he = a;
          else if (c) {
            let e = $g(c);
            he = P ? P.replace(QD, e) : `<p>${e}</p>`;
          } else o && (he = o);
          let ge = wd(),
            _e = C(() => (me || !de || !fe ? he : e_(he, de, fe, ge)), [he, de, fe, ge]);
          if (
            (N(() => {
              let e = le.current;
              if (e === null) return;
              function t(e) {
                let t = vd(e.target, le.current);
                !pr(e) &&
                  ue &&
                  t &&
                  t.getAttribute(`target`) !== `_blank` &&
                  sd(ue, t, ge) &&
                  e.preventDefault();
              }
              return (
                e.addEventListener(`click`, t),
                () => {
                  e.removeEventListener(`click`, t);
                }
              );
            }, [ue, ge]),
            r_(l, te, le),
            !b)
          )
            return null;
          let ve = T && D() === W.canvas,
            z = {
              outline: `none`,
              display: `flex`,
              flexDirection: `column`,
              justifyContent: n_(w),
              opacity: ve ? 0 : x,
              flexShrink: 0,
            },
            ye = W.hasRestrictions(),
            be = ps(e, oe || 0, !1),
            xe = F && (u === `auto` || d === `auto`),
            Se = !!e.transformTemplate || !be || !ye || te || xe,
            Ce = Se ? (e.transformTemplate ?? Ps(g)) : void 0;
          if (!O) {
            if (be && ye && !xe) {
              let e = sb.getNumber(S).toFixed(4);
              ((z.transform = `translate(${be.x}px, ${be.y}px) rotate(${e}deg)`),
                (z.width = be.width),
                (z.minWidth = be.width),
                (z.height = be.height));
            } else
              ((z.left = f),
                (z.right = p),
                (z.top = m),
                (z.bottom = h),
                (z.width = u),
                (z.height = d),
                (z.rotate = S));
            k
              ? (!me || pe) &&
                ((z.position = `sticky`),
                (z.willChange = `transform`),
                (z.top = A),
                (z.right = j),
                (z.bottom = M),
                (z.left = ee))
              : me && (e.positionFixed || e.positionAbsolute) && (z.position = `absolute`);
          }
          return (
            kl(e, z),
            El(e, z),
            Object.assign(z, e.style),
            /* @__PURE__ */ E(R.div, {
              id: r,
              ref: le,
              ...Zg(zb(ae)),
              ...js(Se ? g : void 0, e.style),
              style: z,
              layoutId: se,
              "data-framer-name": i,
              "data-framer-component-type": `DeprecatedRichText`,
              "data-center": g,
              className: jl(v, y, $D),
              transformTemplate: Ce,
              dangerouslySetInnerHTML: { __html: _e },
            })
          );
        })
      )),
      (tO = {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        skewX: 0,
        skewY: 0,
        filter: `none`,
      }),
      (nO =
        /\p{Regional_Indicator}{2}|\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?(?:\u{200d}\p{Emoji}\p{Emoji_Modifier}?\p{Variation_Selector}?)*|./gu),
      (rO = /* @__PURE__ */ D(function (e, t) {
        return /* @__PURE__ */ E(`svg`, { ...e, ref: t, children: e.children });
      })),
      (iO = /* @__PURE__ */ R.create(rO)),
      (aO = /* @__PURE__ */ D(function ({ viewBoxScale: e, viewBox: t, children: n, ...r }, i) {
        return /* @__PURE__ */ E(iO, {
          ...r,
          ref: i,
          viewBox: t,
          children: /* @__PURE__ */ E(R.foreignObject, {
            width: `100%`,
            height: `100%`,
            className: `framer-fit-text`,
            transform: `scale(${e})`,
            style: { overflow: `visible`, transformOrigin: `center center` },
            children: n,
          }),
        });
      })),
      (oO = []),
      (sO = `RichTextContainer`),
      (cO = /* @__PURE__ */ D(function (e, n) {
        let {
            __fromCanvasComponent: r = !1,
            _forwardedOverrideId: i,
            _forwardedOverrides: a,
            _usesDOMRect: o,
            anchorLinkOffsetY: s,
            as: c,
            bottom: l,
            center: u,
            children: d,
            environment: f = W.current,
            fonts: p = oO,
            height: m,
            isEditable: h = !1,
            left: g,
            name: v,
            opacity: y,
            positionSticky: b,
            positionStickyBottom: x,
            positionStickyLeft: S,
            positionStickyRight: w,
            positionStickyTop: T,
            right: D,
            rotation: O = 0,
            style: k,
            _initialStyle: A,
            stylesPresetsClassNames: j,
            text: M,
            top: N,
            verticalAlignment: ee = `top`,
            visible: P = !0,
            width: te,
            withExternalLayout: ne = !1,
            viewBox: re,
            viewBoxScale: F = 1,
            effect: ie,
            ...ae
          } = e,
          oe = gs(),
          se = f(),
          ce = se === W.canvas,
          le = ce || se === W.export,
          ue = t(gx),
          de = Fs(e),
          fe = _(null),
          pe = n ?? fe;
        (Vs(e, pe), r_(p, r, pe));
        let me = f_(ie, pe),
          I = C(() => {
            if (d) return y_(d, j, M, s, void 0, me.getTokenizer());
          }, [d, j, M, s, me]);
        if (!P) return null;
        let L = { opacity: h && ce ? 0 : y },
          he = n_(ee);
        he !== Qt.justifyContent && (L.justifyContent = he);
        let R = {},
          ge = W.hasRestrictions(),
          _e = ps(e, oe || 0, !1),
          ve = o && (te === `auto` || m === `auto`),
          z = !!e.transformTemplate || !_e || !ge || r || ve,
          ye = z ? (e.transformTemplate ?? Ps(u)) : void 0;
        (ne ||
          (_e && ge && !ve
            ? ((R.x = _e.x + (Xe(k?.x) ? k.x : 0)),
              (R.y = _e.y + (Xe(k?.y) ? k.y : 0)),
              (R.left = 0),
              (R.top = 0),
              (L.rotate = sb.getNumber(O)),
              (L.width = _e.width),
              (L.minWidth = _e.width),
              (L.height = _e.height))
            : ((L.left = g),
              (L.right = D),
              (L.top = N),
              (L.bottom = l),
              (L.width = te),
              (L.height = m),
              (L.rotate = O)),
          b
            ? (!le || ue) &&
              ((L.position = `sticky`),
              (L.willChange = `transform`),
              (L.top = T),
              (L.right = w),
              (L.bottom = x),
              (L.left = S))
            : ce && (e.positionFixed || e.positionAbsolute) && (L.position = `absolute`)),
          kl(e, L),
          El(e, L),
          Object.assign(L, A, k, R),
          de && (ae.layout = `preserve-aspect`));
        let be = ws(e.as),
          xe = ae[`data-framer-name`] ?? v,
          Se = Zg(zb(ae)),
          Ce = js(z ? u : void 0, k);
        return B(e.viewBox)
          ? e.as === void 0
            ? /* @__PURE__ */ E(aO, {
                ...Se,
                ...Ce,
                ref: pe,
                style: L,
                layoutId: de,
                viewBox: re,
                viewBoxScale: F,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": sO,
                children: I,
              })
            : /* @__PURE__ */ E(be, {
                ...Se,
                ...Ce,
                ref: pe,
                style: L,
                layoutId: de,
                transformTemplate: ye,
                "data-framer-name": xe,
                "data-framer-component-type": sO,
                children: /* @__PURE__ */ E(aO, {
                  viewBox: re,
                  viewBoxScale: F,
                  style: { width: `100%`, height: `100%` },
                  children: I,
                }),
              })
          : /* @__PURE__ */ E(be, {
              ...Se,
              ...Ce,
              ref: pe,
              style: L,
              layoutId: de,
              transformTemplate: ye,
              "data-framer-name": xe,
              "data-framer-component-type": sO,
              children: I,
            });
      })),
      (lO = /* @__PURE__ */ ks(
        /* @__PURE__ */ D(function ({ children: e, html: t, htmlFromDesign: n, ...r }, i) {
          let a = t || e || n;
          if (B(a)) {
            !r.stylesPresetsClassName &&
              V(r.stylesPresetsClassNames) &&
              (r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `));
            let e = { [B(t) ? `html` : `htmlFromDesign`]: a };
            return /* @__PURE__ */ E(eO, { ...r, ...e, ref: i });
          }
          if (!r.stylesPresetsClassNames && B(r.stylesPresetsClassName)) {
            let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
            e === void 0 || t === void 0 || n === void 0 || i === void 0 || a === void 0
              ? console.warn(
                  `Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`
                )
              : (r.stylesPresetsClassNames = { h1: e, h2: t, h3: n, p: i, a });
          }
          return /* @__PURE__ */ E(cO, { ...r, ref: i, children: T(a) ? a : void 0 });
        })
      )),
      (uO = `framer/asset-reference,`),
      (dO = ({
        id: e,
        path: t,
        transform: n,
        repeat: r,
        width: i,
        height: a,
        offsetX: o,
        offsetY: s,
      }) => {
        let c = M_(t);
        return /* @__PURE__ */ E(`pattern`, {
          id: e,
          width: r ? i : `100%`,
          height: r ? a : `100%`,
          patternContentUnits: r ? void 0 : `objectBoundingBox`,
          patternUnits: r ? `userSpaceOnUse` : void 0,
          x: r ? o : void 0,
          y: r ? s : void 0,
          children: /* @__PURE__ */ E(
            `image`,
            {
              width: r ? i : 1,
              height: r ? a : 1,
              href: c,
              preserveAspectRatio: `none`,
              transform: r ? void 0 : n,
              x: r ? 0 : void 0,
              y: r ? 0 : void 0,
            },
            c
          ),
        });
      }),
      (fO = /* @__PURE__ */ sr()),
      (pO = class {
        id;
        svg;
        innerHTML;
        viewBox;
        count;
        constructor(e, t, n, r, i = 0) {
          ((this.id = e),
            (this.svg = t),
            (this.innerHTML = n),
            (this.viewBox = r),
            (this.count = i));
        }
      }),
      (mO = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`),
      (hO = class {
        entries = /* @__PURE__ */ new Map();
        vectorSetItems = /* @__PURE__ */ new Map();
        debugGetEntries() {
          return this.entries;
        }
        subscribe(e, t, n, r) {
          if (!e || e === ``) return ``;
          let i = this.entries.get(e);
          if (!i) {
            n ||= `svg${String(Cx(e))}_${String(e.length)}`;
            let a = e,
              o,
              s = P_(e);
            (s &&
              (t && F_(s, n),
              (s.id = n),
              (o = B_(s)),
              s.removeAttribute(`xmlns`),
              s.removeAttribute(`xlink`),
              s.removeAttribute(`xmlns:xlink`),
              (a = s.outerHTML)),
              (i = this.createDOMElementFor(a, n, o, r)),
              this.entries.set(e, i));
          }
          return ((i.count += 1), i.innerHTML);
        }
        getViewBox(e) {
          if (e && e !== ``) return this.entries.get(e)?.viewBox;
        }
        unsubscribe(e) {
          if (!e || e === ``) return;
          let t = this.entries.get(e);
          t && (--t.count, !(t.count > 0) && setTimeout(() => this.maybeRemoveEntry(e), 5e3));
        }
        maybeRemoveEntry(e) {
          let t = this.entries.get(e);
          t && (t.count > 0 || (this.entries.delete(e), this.removeDOMElement(t)));
        }
        removeDOMElement(e) {
          fO && document?.getElementById(e.id)?.remove();
        }
        getOrCreateTemplateContainer() {
          let e = document.getElementById(`svg-templates`);
          if (e) return e;
          let t = document.createElement(`div`);
          return (
            (t.id = `svg-templates`),
            (t.ariaHidden = `true`),
            (t.style.cssText = mO),
            document.body.appendChild(t),
            t
          );
        }
        maybeAppendTemplate(e, t) {
          if (document.getElementById(e)) return;
          let n = document.createElement(`div`);
          n.innerHTML = t;
          let r = n.firstElementChild;
          r && ((r.id = e), this.getOrCreateTemplateContainer().appendChild(r));
        }
        createDOMElementFor(e, t, n, r) {
          fO && this.maybeAppendTemplate(t, e);
          let i = n ? `0 0 ${n.width} ${n.height}` : void 0,
            a = i ? ` viewBox="${i}"` : ``;
          return new pO(
            t,
            e,
            `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`,
            i
          );
        }
        template(e, t) {
          return (
            this.vectorSetItems.get(e) ||
              (this.vectorSetItems.set(e, { svg: t, count: 0 }), !fO) ||
              this.maybeAppendTemplate(e, t),
            `#${e}`
          );
        }
        subscribeToTemplate(e) {
          let t = this.vectorSetItems.get(e);
          if (t)
            return (
              t.count++,
              () => {
                let t = this.vectorSetItems.get(e);
                t &&
                  (t.count--,
                  !(t.count > 0) &&
                    setTimeout(() => {
                      this.vectorSetItems.get(e)?.count ||
                        (this.vectorSetItems.delete(e),
                        fO && document?.getElementById(e)?.remove());
                    }, 5e3));
              }
            );
        }
        clear() {
          this.entries.clear();
        }
        generateTemplates() {
          let e = [];
          return (
            e.push(`<div id="svg-templates" style="${mO}" aria-hidden="true">`),
            this.entries.forEach((t) => e.push(t.svg)),
            this.vectorSetItems.forEach((t, n) => {
              let r = t.svg;
              e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/u, `<svg id="${n}"`));
            }),
            e.push(`</div>`),
            e.join(`
`)
          );
        }
      }),
      (gO = /* @__PURE__ */ new hO()),
      (_O = {
        cm: 96 / 2.54,
        mm: 96 / 2.54 / 10,
        Q: 96 / 2.54 / 40,
        in: 96,
        pc: 16,
        pt: 96 / 72,
        px: 1,
        em: 16,
        ex: 8,
        ch: 8,
        rem: 16,
      }),
      (vO = /* @__PURE__ */ D(function (e, t) {
        let n = gs(),
          r = Fs(e),
          i = M.useRef(null),
          a = t ?? i,
          o = ED();
        return (
          Vs(e, i),
          /* @__PURE__ */ E(bO, {
            ...e,
            innerRef: a,
            parentSize: n,
            layoutId: r,
            providedWindow: o,
          })
        );
      })),
      (yO = 5e4),
      (bO = class e extends Sx {
        static supportsConstraints = !0;
        static defaultSVGProps = {
          left: void 0,
          right: void 0,
          top: void 0,
          bottom: void 0,
          style: void 0,
          _constraints: { enabled: !0, aspectRatio: null },
          parentSize: 0,
          rotation: 0,
          visible: !0,
          svg: ``,
          shadows: [],
        };
        static defaultProps = { ...Sx.defaultProps, ...e.defaultSVGProps };
        static frame(e) {
          return ps(e, e.parentSize || 0);
        }
        container = M.createRef();
        svgElement = null;
        setSVGElement = (e) => {
          ((this.svgElement = e), this.setLayerElement(e));
        };
        previouslyRenderedSVG = ``;
        get frame() {
          return ps(this.props, this.props.parentSize || 0);
        }
        unmountedSVG = ``;
        componentDidMount() {
          if (this.unmountedSVG) {
            let { svgContentId: e } = this.props,
              t = e ? `svg${e}` : null;
            (gO.subscribe(this.unmountedSVG, !e, t),
              (this.previouslyRenderedSVG = this.unmountedSVG));
          }
          this.props.svgContentId || W_(this.container, this.props);
        }
        componentWillUnmount() {
          (gO.unsubscribe(this.previouslyRenderedSVG),
            (this.unmountedSVG = this.previouslyRenderedSVG),
            (this.previouslyRenderedSVG = ``));
        }
        componentDidUpdate(e) {
          if ((super.componentDidUpdate(e), this.props.svgContentId)) return;
          let { fill: t } = this.props;
          (Zb.isImageObject(t) &&
            Zb.isImageObject(e.fill) &&
            t.src !== e.fill.src &&
            Ks(this.svgElement, `fill`, null, !1),
            W_(this.container, this.props));
        }
        collectLayout(e, t) {
          if (this.props.withExternalLayout) {
            ((t.width = `100%`), (t.height = `100%`), (t.aspectRatio = `inherit`));
            return;
          }
          let n = this.frame,
            {
              rotation: r,
              intrinsicWidth: i,
              intrinsicHeight: a,
              width: o,
              height: s,
            } = this.props,
            c = sb.getNumber(r);
          if (
            ((e.opacity = q(this.props.opacity) ? this.props.opacity : 1), W.hasRestrictions() && n)
          ) {
            (Object.assign(e, {
              transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
              width: `${n.width}px`,
              height: `${n.height}px`,
            }),
              us(this.props) && (e.position = `absolute`));
            let r = n.width / (i || 1),
              o = n.height / (a || 1);
            t.transformOrigin = `top left`;
            let { zoom: s, target: l } = Ft;
            if (l === W.export) {
              let e = s > 1 ? s : 1;
              ((t.transform = `scale(${r * e}, ${o * e})`), (t.zoom = 1 / e));
            } else t.transform = `scale(${r}, ${o})`;
            i && a && ((t.width = i), (t.height = a));
            return;
          }
          let { left: l, right: u, top: d, bottom: f } = this.props;
          (Object.assign(e, {
            left: l,
            right: u,
            top: d,
            bottom: f,
            width: o,
            height: s,
            rotate: c,
          }),
            Object.assign(t, { left: 0, top: 0, bottom: 0, right: 0, position: `absolute` }));
        }
        render() {
          let {
            id: e,
            visible: t,
            style: n,
            fill: r,
            svg: i,
            intrinsicHeight: a,
            intrinsicWidth: o,
            title: s,
            description: c,
            layoutId: l,
            className: u,
            variants: d,
            withExternalLayout: f,
            innerRef: p,
            svgContentId: m,
            height: h,
            opacity: g,
            width: _,
            requiresOverflowVisible: y,
            ...b
          } = this.props;
          if (!f && (!t || !e)) return null;
          let x = e ?? l ?? `svg`,
            S = this.frame,
            C = S || { width: o || 100, height: a || 100 },
            T = { ...n, imageRendering: `pixelated`, flexShrink: 0 },
            D = {};
          (this.collectLayout(T, D),
            Cl(this.props, T),
            kl(this.props, T),
            Sx.applyWillChange(this.props, T, !1));
          let O = null;
          if (typeof r == `string` || X.isColorObject(r)) {
            let e = X.isColorObject(r) ? r.initialValue || X.toRgbString(r) : r;
            ((T.fill = e), (T.color = e));
          } else if (Ax.isLinearGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${Ax.hash(t)}`;
            T.fill = `url(#${n})`;
            let { stops: i, x1: a, x2: o, y1: s, y2: c } = w_(t, x);
            O = /* @__PURE__ */ E(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ E(`linearGradient`, {
                id: n,
                x1: a,
                x2: o,
                y1: s,
                y2: c,
                children: i.map((e, t) =>
                  /* @__PURE__ */ E(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (Mx.isRadialGradient(r)) {
            let t = r,
              n = `${encodeURI(e || ``)}g${Mx.hash(t)}`;
            T.fill = `url(#${n})`;
            let i = T_(t, x);
            O = /* @__PURE__ */ E(`svg`, {
              ref: this.setSVGElement,
              width: `100%`,
              height: `100%`,
              style: { position: `absolute` },
              role: `presentation`,
              children: /* @__PURE__ */ E(`radialGradient`, {
                id: n,
                cy: t.centerAnchorY,
                cx: t.centerAnchorX,
                r: t.widthFactor,
                children: i.stops.map((e, t) =>
                  /* @__PURE__ */ E(
                    `stop`,
                    { offset: e.position, stopColor: e.color, stopOpacity: e.alpha },
                    t
                  )
                ),
              }),
            });
          } else if (Zb.isImageObject(r)) {
            let e = A_(r, C, x);
            e &&
              ((T.fill = `url(#${e.id})`),
              (O = /* @__PURE__ */ E(`svg`, {
                ref: this.setSVGElement,
                width: `100%`,
                height: `100%`,
                style: { position: `absolute` },
                role: `presentation`,
                children: /* @__PURE__ */ E(`defs`, { children: /* @__PURE__ */ E(dO, { ...e }) }),
              })));
          }
          let k = { "data-framer-component-type": `SVG` },
            A = !S;
          Object.assign(k, js(A ? this.props.center : void 0, this.props.style));
          let j =
              !y &&
              !O &&
              !T.fill &&
              !T.background &&
              !T.backgroundImage &&
              i.length < yO &&
              !V_(i) &&
              !H_(i),
            M = null;
          if (j)
            ((T.backgroundSize = `100% 100%`),
              (T.backgroundImage = ot(i)),
              gO.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = ``));
          else {
            let e = m ? `svg${m}` : null,
              t = gO.subscribe(i, !m, e, y);
            (gO.unsubscribe(this.previouslyRenderedSVG),
              (this.previouslyRenderedSVG = i),
              U_(T) && (T.overflow = `hidden`),
              (M = /* @__PURE__ */ w(v, {
                children: [
                  O,
                  /* @__PURE__ */ E(
                    `div`,
                    {
                      className: `svgContainer`,
                      style: D,
                      ref: this.container,
                      dangerouslySetInnerHTML: { __html: t },
                    },
                    Zb.isImageObject(r) ? r.src : ``
                  ),
                ],
              })));
          }
          let N = ws(this.props.as),
            { href: ee, target: P, rel: te, onClick: ne, onTap: re } = this.props,
            F = s || c;
          return /* @__PURE__ */ E(N, {
            ...k,
            ...Zg(zb(b)),
            layoutId: l,
            transformTemplate: A ? Ps(this.props.center) : void 0,
            id: e,
            ref: p,
            style: T,
            className: u,
            variants: d,
            tabIndex: this.props.tabIndex,
            role: F ? `img` : void 0,
            "aria-label": s,
            "aria-description": c,
            "aria-hidden": F ? void 0 : `true`,
            onTap: re,
            onClick: ne,
            href: ee,
            target: P,
            rel: te,
            children: M,
          });
        }
      }),
      (xO = /* @__PURE__ */ ks(vO)),
      (SO = 1e3),
      (CO = `Variable`),
      (wO = `explicitInter`),
      (we.prototype.addChild = function ({ transformer: e = (e) => e }) {
        let t = F(e(this.get()));
        return (this.onChange((n) => t.set(e(n))), t);
      }));
  }))();
}
export {
  UE as $,
  fx as A,
  iv as At,
  X_ as B,
  uT as C,
  N_ as Ct,
  G_ as D,
  Yh as Dt,
  AC as E,
  ux as Et,
  LS as F,
  Qt as Ft,
  an as G,
  fh as H,
  zS as I,
  tn as It,
  pv as J,
  TO as K,
  RS as L,
  lt as Lt,
  qb as M,
  oy as Mt,
  cv as N,
  W as Nt,
  J_ as O,
  dC as Ot,
  BS as P,
  K as Pt,
  Fa as Q,
  lx as R,
  $t as Rt,
  HE as S,
  Cn as St,
  xO as T,
  Jh as Tt,
  Fv as U,
  q_ as V,
  ya as W,
  ua as X,
  Ds as Y,
  WC as Z,
  tb as _,
  Nr as _t,
  kC as a,
  vC as at,
  ew as b,
  Ia as bt,
  No as c,
  Ch as ct,
  WD as d,
  Tn as dt,
  jh as et,
  OS as f,
  Qu as ft,
  hw as g,
  td as gt,
  Sv as h,
  Tc as ht,
  mC as i,
  gd as it,
  jl as j,
  wD as jt,
  yl as k,
  Ul as kt,
  Nw as l,
  Bi as lt,
  JD as m,
  Dh as mt,
  yd as n,
  ov as nt,
  fS as o,
  gO as ot,
  ZC as p,
  ph as pt,
  cn as q,
  _u as r,
  av as rt,
  XE as s,
  oa as st,
  hd as t,
  wa as tt,
  RD as u,
  vu as ut,
  Br as v,
  jr as vt,
  lO as w,
  zi as wt,
  NS as x,
  dh as xt,
  Op as y,
  Mr as yt,
  Y_ as z,
};
//# sourceMappingURL=framer.BN-HHr3n.mjs.map
