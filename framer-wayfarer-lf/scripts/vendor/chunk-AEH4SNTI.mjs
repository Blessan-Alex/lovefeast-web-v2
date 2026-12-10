import { a as c } from "./chunk-OYHAC6MY.mjs";
import { a as i } from "./chunk-MEHS7ZZ2.mjs";
import { a as o } from "./chunk-FXDPCFZA.mjs";
import { j as a } from "./chunk-K6IAUEDL.mjs";
async function u(e, t) {
  let r = await i.post(`/web/projects/${e}/acl/validate`, t);
  if (!r.valid) throw new o({ message: r.error.message, status: r.error.status, data: r.data });
}
var E = a("invite");
async function w(e, t) {
  try {
    let r = await i.post(`/web/projects/${e}/acl`, p(t));
    return { status: 0, aclEntry: { ...r, kind: r.pending ? "invite" : "user" } };
  } catch (r) {
    let s = m(r);
    return ((s.status === 2 || s.status === 3) && E.reportError(r), s);
  }
}
async function S(e, t) {
  try {
    return (await u(e, { action: "invite", ...p(t) }), { status: 0 });
  } catch (r) {
    return m(r);
  }
}
function p({ permissions: e, ...t }) {
  return { ...t, permissions: e ?? void 0 };
}
function m(e) {
  let t = c(e, { workspace: 1, project: 4 });
  return (
    t ||
    (e instanceof o && e.status === 429
      ? { status: 5 }
      : { status: e instanceof o && e.isTemporary ? 2 : 3 })
  );
}
var R = a("invite");
async function q(e, { id: t, role: r, permissions: s }) {
  try {
    return (
      await i.post(`/web/projects/${e}/acl/${t}`, { role: r, permissions: s ?? void 0 }),
      { status: 0 }
    );
  } catch (n) {
    let d = l(n);
    return (d.status === 2 && R.reportError(n), d);
  }
}
async function B(e, { id: t, role: r, permissions: s }) {
  try {
    return (
      await u(e, { action: "updateAcl", userId: t, role: r, permissions: s ?? void 0 }),
      { status: 0 }
    );
  } catch (n) {
    return l(n);
  }
}
function l(e) {
  return c(e, { workspace: 1, project: 3 }) ?? { status: 2 };
}
export { w as a, S as b, q as c, B as d };
//# sourceMappingURL=https://app.framerstatic.com/chunk-AEH4SNTI.mjs.map
