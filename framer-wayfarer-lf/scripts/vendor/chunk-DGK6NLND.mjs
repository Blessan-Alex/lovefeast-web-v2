import { b as p } from "./chunk-PMESDX5V.mjs";
import { a as b } from "./chunk-LSLC6PWZ.mjs";
import { b as f, f as m, g as s } from "./chunk-ARJ7WQTJ.mjs";
import { s as u } from "./chunk-7TIAP3O4.mjs";
var M = "CanvasEventTarget";
var a = { mobile: 480, tabletSmall: 640, tabletMedium: 750, tabletBig: 1100 };
var R = a.tabletSmall,
  C = a.mobile,
  g = a.tabletMedium;
var r = typeof window < "u" && window.self !== window.top && !u();
function x() {
  return r || p.isOn("simulateMcpEmbeddedEditor");
}
p.addListener("simulateMcpEmbeddedEditor", () => window.location.reload());
function w(e) {
  return m(e) && e >= 0;
}
function S(e) {
  return e === "inline" || e === "pip";
}
function N(e, t) {
  return x() && (S(e) || t <= g);
}
function v(e) {
  return e === "inline" || e === "pip" || e === "fullscreen";
}
function O(e, t) {
  if (!x() || (e.target instanceof Element && e.target.closest(`#${M}`))) return !1;
  let { menu: n } = t;
  return !(n && n.startTime >= e.timeStamp);
}
function U() {
  window.parent.postMessage({ apiVersion: 1, type: "goToDashboard" }, "*");
}
var D = {
  getDisplayMode: { type: "displayMode", read: ({ displayMode: e }) => (v(e) ? e : void 0) },
  getSafeAreaInsets: {
    type: "safeAreaInsets",
    read: ({ safeAreaInsets: e }) => {
      if (!s(e)) return;
      let { top: t, bottom: n } = e;
      if (w(t) && w(n)) return { top: t, bottom: n };
    },
  },
  getDashboard: { type: "dashboard", read: () => !0 },
};
function d(e, t, n) {
  if (!r) return;
  let o = D[e];
  (window.addEventListener(
    "message",
    ({ source: c, data: i }) => {
      if (c !== window.parent || !s(i) || i.apiVersion !== 1 || i.type !== o.type) return;
      let l = o.read(i);
      l !== void 0 && t(l);
    },
    { signal: n }
  ),
    window.parent.postMessage({ apiVersion: 1, type: e }, "*"));
}
function $(e, t) {
  d("getDisplayMode", e, t);
}
function j(e, t) {
  d("getSafeAreaInsets", e, t);
}
function z(e, t) {
  d("getDashboard", e, t);
}
function y(e) {
  return !r || !h(e)
    ? !1
    : (window.parent.postMessage({ apiVersion: 1, type: "openLink", url: e }, "*"), !0);
}
function h(e) {
  try {
    let { protocol: t } = new URL(e);
    return t === "https:" || t === "http:";
  } catch {
    return !1;
  }
}
var k = !1;
function W() {
  if (!r || k) return;
  k = !0;
  let e = window.open;
  ((window.open = (t, n, o) =>
    !(n === "_self" || n === "_parent" || n === "_top") && y(String(t))
      ? null
      : e.call(window, t, n, o)),
    document.addEventListener("click", (t) => {
      if (t.defaultPrevented || !(t.target instanceof Element)) return;
      let n = t.target.closest('a[target="_blank"]');
      n && y(n.href) && t.preventDefault();
    }));
}
function G(e, t) {
  r &&
    (window.addEventListener(
      "message",
      ({ source: n, data: o }) => {
        n !== window.parent ||
          !s(o) ||
          o.apiVersion !== 1 ||
          o.type !== "switchBranch" ||
          !f(o.branchId) ||
          e(o.branchId || b);
      },
      { signal: t }
    ),
    window.parent.postMessage({ apiVersion: 1, type: "getAgentState" }, "*"));
}
export {
  M as a,
  a as b,
  R as c,
  C as d,
  x as e,
  S as f,
  N as g,
  O as h,
  U as i,
  $ as j,
  j as k,
  z as l,
  y as m,
  W as n,
  G as o,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-DGK6NLND.mjs.map
