import {
  $j as ze,
  Dk as _e,
  Se as E,
  Vj as je,
  Yj as B,
  _j as Ge,
  ge as P,
  he as O,
  jh as U,
  nd as Be,
  pb as A,
  qb as Pe,
  rb as Oe,
  vh as We,
  wh as L,
  yh as $e,
} from "./chunk-HR3BTUJD.mjs";
import { h as Ae } from "./chunk-OLLJ53MP.mjs";
import { q as we, t as Re, yd as Fe } from "./chunk-2ZGOC7KK.mjs";
import { g as F } from "./chunk-TNU2WELE.mjs";
import { La as ve, Ma as Ve, Rk as w, vk as De, yk as be } from "./chunk-6GRUUG5U.mjs";
import { Kk as b, Mk as ge, di as Se, dl as ke, im as Me, lb as K } from "./chunk-NPASYYSI.mjs";
import {
  $f as ue,
  Bi as ye,
  Cf as pe,
  Gi as he,
  Ii as xe,
  Ji as Te,
  Mi as Ne,
  Um as Ee,
  hb as D,
  nb as ce,
  pc as J,
  qb as v,
  ub as H,
  yg as fe,
  yi as Ie,
} from "./chunk-G76ZYJ7Q.mjs";
import { c as ie, d as ae, f as h, g as se, o as N, q as de } from "./chunk-OM5O5ZR7.mjs";
import { d as W } from "./chunk-XAYUJFM5.mjs";
import { c as S, e as Ue } from "./chunk-6TBK5B5Q.mjs";
import { g as R } from "./chunk-MTRTLFIP.mjs";
import { b as Le } from "./chunk-PMESDX5V.mjs";
import { f as Z } from "./chunk-S6N4NBFT.mjs";
import { j as me } from "./chunk-JUJ47JSX.mjs";
import { a as y } from "./chunk-MSHSIAEI.mjs";
import { a as Ce } from "./chunk-K6OVAZNO.mjs";
import { b as q, p as le } from "./chunk-ARJ7WQTJ.mjs";
import { b as M, j as ne } from "./chunk-K6IAUEDL.mjs";
import { b as C } from "./chunk-4JY5UMT2.mjs";
function $(e, t = e.id) {
  if (ue(e)) {
    if (e.usesLayoutTemplateRectForModuleIdentifierCached() && !e.cache.layoutTemplateRects)
      return !0;
    if (e.usesDOMRectCached()) return e.cache.getRawDOMRect(t) === null;
  }
  return t !== e.id && !at(e, t);
}
function at(e, t) {
  let r = e.tree();
  if (!r) return e.cache.getRawDOMRect(t) !== null;
  let n = t,
    o = e;
  for (; o;) {
    if (o.cache.getRawDOMRect(n) !== null) return !0;
    let i = o.cache.getRenderInstance(n)?.parentRenderId;
    if (!i || ke(i, o.id) !== n) return !1;
    ((n = i), (o = r.get(o.parentid)));
  }
  return !1;
}
async function st(e, t, r) {
  let n = $(t);
  for (; n;) {
    if (r?.aborted) return;
    (await new Promise((o) => e.scheduler.runBeforeNextFrame(o)), (n = $(t)));
  }
}
async function bt(e, t, r = 2e3) {
  let n = Array.isArray(t) ? t : [t],
    o = new AbortController(),
    i = Promise.all(n.map((a) => st(e, a, o.signal))),
    s = (async () => {
      (await Ce(r), o.abort());
    })();
  await Promise.race([i, s]);
}
function qe(e, t, r = !0) {
  e.scheduler.process(() => {
    let {
      overlayStore: n,
      selectionStore: o,
      scopeStore: i,
      canvasStore: s,
      persistedUserDefaults: a,
    } = e.stores;
    i.selectByNode(t.id);
    let l = K(t) ? t : e.tree.getNodeWithTrait(t.cache.overlayAncestorId, K);
    if ((l ? n.showOverlay(o, l, l.parentid) : n.hideAll(), o.set(t.id), r)) {
      let m = Ve(e.tree, [t]);
      s.zoomToCenter(m, { animated: a.animateOnZoom, maxZoom: 1 });
    }
  });
}
var V = ne("unlinking");
async function dt(e, t, r) {
  let { codeEditorStore: n, selectionStore: o, treeStore: i } = e.stores;
  n.closeEditor();
  let [s] = o.nodes;
  if (o.nodes.length === 1 && v(s) && s.codeComponentIdentifier === t) return !0;
  let a;
  for (let l of i.query().whereClass(w).iterate())
    if (l.codeComponentIdentifier === t) {
      a = l;
      break;
    }
  return a
    ? (qe(e, a), !0)
    : (S({
        type: "add",
        variant: "info",
        key: "add-component-instance-to-edit-in-plugin",
        primaryText: "Add component to canvas",
        secondaryText: `to edit in ${r.name}.`,
      }),
      !1);
}
async function j(e, t, r) {
  return (await dt(e, t, r)) ? (e.stores.pluginStore.openPlugin(r, e, { mode: "canvas" }), !0) : !1;
}
function G(e, t) {
  let r = e.componentForIdentifier(t);
  if (r) return r;
  let n = N(t);
  return !h(n) || !se(n) ? null : e.componentForIdentifier(ie(n));
}
var lt = 0;
async function z(e, t, r = lt) {
  if (r === 0) {
    let o = N(t),
      i = A(e.stores.treeStore, e.stores.modulesStore, e.stores.pluginStore, o);
    if (i && (await j(e, t, i))) return;
  }
  let n = G(e.componentLoader, t);
  n && e.stores.codeEditorStore.editFile(n.file);
}
async function Je(
  e,
  {
    identifier: t,
    info: r,
    instance: n,
    enterIsolation: o,
    codeComponentIsolationMode: i,
    scheduleTreeUpdate: s = async (a) => e.scheduler.processOrThrow(a),
  }
) {
  let a = r.module.baseURL + r.module.files.source,
    m = await (await fetch(a)).text(),
    [f, u] = await Promise.all([Be(m), e.stores.modulesStore.getModuleDependencies(t)]);
  if (f.ok) {
    let c = new Map();
    for (let p of f.value.relative) {
      let T = Se(p.specifier, `${r.module.type}/`);
      if (!T) {
        V.warn("Failed to normalize relative import", p.specifier);
        continue;
      }
      let k = c.get(T) ?? [];
      (k.push(p), c.set(T, k));
    }
    let I;
    for (let p of u.imports) {
      if (p.type !== "local") continue;
      let T = `${p.moduleType}/${p.moduleName}`,
        k = c.get(T);
      if (!k) {
        V.warn("Unable to get source location of import", T, "when unlinking");
        continue;
      }
      for (let te of k) {
        I ||
          (I = m.split(`
`));
        let oe = te.specifierLine,
          re = I[oe];
        (C(re !== void 0, "Import source line must exist"),
          (I[oe] = re.replace(JSON.stringify(te.specifier), JSON.stringify(p.importURL))));
      }
    }
    I &&
      (m = I.join(`
`));
  }
  let x = await e.stores.modulesStore
      .forType("codeFile")
      .createWithUniqueName({
        name: r.module.name,
        source: m,
        metadata: { pluginId: r.module.metadata.pluginId },
      }),
    g = de(t, x).value;
  if (
    (n &&
      (await s(() => {
        let c = e.tree.get(n.getPrimaryId());
        c && c.set({ codeComponentIdentifier: g });
      })),
    o)
  ) {
    let { chromeStore: c } = e.stores;
    ((c.activeContentPanelTab = "Assets"), z(e, g, i));
  }
  return g;
}
var Ke = { canvasComponent: $e, codeFile: Je };
function Q(e) {
  return q(e) ? e in Ke : !1;
}
async function X(
  e,
  {
    identifier: t,
    moduleType: r,
    instance: n,
    enterIsolation: o = !0,
    codeComponentIsolationMode: i,
    renamedIds: s = new U(),
    isAutoDetach: a = !1,
    scheduleTreeUpdate: l,
  }
) {
  if (!Q(r)) throw Error(`Cannot import external module of type ${r}`);
  let [m] = await e.stores.modulesStore.preloadExternalModules([t]);
  C(m, "external module must exist on preload");
  let f = {
      identifier: t,
      info: m,
      instance: n,
      enterIsolation: o,
      codeComponentIsolationMode: i,
      renamedIds: s,
      isAutoDetach: a,
      scheduleTreeUpdate: l,
    },
    u = Ke[r],
    d = await u(e, f);
  if (!le(d))
    return !q(d) && D(d)
      ? { ...m, codeComponentIdentifier: d.instanceIdentifier, node: d }
      : { ...m, codeComponentIdentifier: d, node: void 0 };
}
function _(e, t, r) {
  return r && t === "canvasComponent" ? B(e) : !P(e, { scope: "assets" }) && (!r || !O(e));
}
var Y = new Set();
async function ee(e, t) {
  let { instance: r, withUnlinkModal: n, ...o } = t,
    i = F(e.stores.treeStore.tree, t.identifier),
    s = e.stores.insertSidebarStore.getEditBehavior(t.identifier.moduleId);
  if (n && s !== "autoUnlink" && (!i || Le.isOn("openPrimaryForBuiltInModules"))) {
    e.stores.modalStore.set({
      type: "UnlinkComponent",
      source: "edit_action",
      ...o,
      nodeId: r?.id,
    });
    return;
  }
  if (Y.has(t.identifier)) return;
  Y.add(t.identifier);
  let a = t.skipUndoGroup !== !0;
  a &&
    e.scheduler.process(() => {
      e.beginUndoGroup();
    });
  try {
    return (await X(e, { instance: r, enterIsolation: s !== "autoDetach", ...o }))
      ?.codeComponentIdentifier;
  } catch (l) {
    (V.reportError(l),
      S({
        type: "add",
        variant: "error",
        primaryText: "Failed to unlink",
        secondaryText: "component.",
        key: "external-component-unlink-error",
      }));
  } finally {
    (a &&
      e.scheduler.process(() => {
        e.endUndoGroup();
      }),
      Y.delete(t.identifier));
  }
}
async function Ze(e, t) {
  let { instance: r, moduleType: n, enterIsolation: o, codeComponentIsolationMode: i } = t,
    s = t.scheduleTreeUpdate ?? ((f) => e.scheduler.processOrThrow(f));
  if (!v(r)) return;
  let a = await ee(e, { ...t, enterIsolation: !1 });
  if (!a) return;
  await Ae(e.componentLoader, [a], e.stores.modulesStore, "component-unlinking");
  let l = e.componentLoader.componentForIdentifier(a);
  if (!l) return;
  let m = ze(l);
  m &&
    (await s(() => {
      let f = e.stores.treeStore
        .query()
        .whereClass(w)
        .wherePropertyEquals("codeComponentIdentifier", r.codeComponentIdentifier)
        .iterateIds();
      if (
        (Array.from(f, (d) => e.tree.getNodeWithTrait(d, v)).forEach((d) => {
          if (
            !m ||
            !d ||
            m.id === d.id ||
            d.codeComponentIdentifier !== r.codeComponentIdentifier ||
            pe(d) ||
            !je(d, { allowLockedNodes: !0 })
          )
            return;
          let x = e.cloneNode(m, !1, !1);
          Ge(e, [d], x);
        }),
        !!o)
      )
        if (n === "canvasComponent") {
          let d = De(a);
          d && E(e, { type: "page", nodeId: d });
        } else n === "codeFile" && z(e, a, i);
    }));
}
function Ye(e, t, r) {
  if (!_(e, "vectorSet", r !== void 0)) return;
  let o = e.tree.getNodeWithTrait(t, J)?.annotation("framerVector");
  if (!b(o)) return;
  let i = o.set.moduleId,
    a = e.tree.getNodeWithTrait(i, J)?.annotation("framerVectorSet");
  ge(a) &&
    (L(e, i) ||
      e.stores.modalStore.set({
        type: "EditVector",
        source: "edit_action",
        vectorSetNodeId: i,
        moduleId: t,
        itemCount: a.items.length,
        instanceNodeId: r,
      }));
}
function Qe(e) {
  let { newContentAsDraft: t } = e.stores.persistedUserDefaults;
  return !(!t || e.stores.publishStore.publishStatus === 1);
}
function Lo(e = !0) {
  return e && me.isOn("canvasRepeatSelection") ? pt : Xe;
}
function Xe({ node: e, renderId: t }) {
  return t === e.id;
}
function pt(e) {
  return Xe(e) || !$(e.node, e.renderId);
}
function zo(e) {
  return Ne(e) ? Ct(e) : Fe(e).childNodes.map(tt).join("");
}
var ut = new Set(["class", "style", "data-styles-preset"]),
  ft = new Set([
    "area",
    "base",
    "br",
    "col",
    "embed",
    "hr",
    "img",
    "input",
    "link",
    "meta",
    "source",
    "track",
    "wbr",
  ]);
function tt(e) {
  if (e.nodeName === "#text") return et(e.value);
  if (e.nodeName === "#comment") return `<!--${e.data}-->`;
  let t = e,
    r = t.tagName === "br" ? t.attrs : t.attrs.filter((i) => !ut.has(i.name)),
    n = `<${t.tagName}`;
  for (let i of r) n += ` ${i.name}="${et(i.value).replaceAll('"', "&quot;")}"`;
  if (((n += ">"), ft.has(t.tagName))) return n;
  let o = t.tagName === "template" ? t.content.childNodes : t.childNodes;
  return `${n}${o.map(tt).join("")}</${t.tagName}>`;
}
function et(e) {
  return e
    .replaceAll("&", "&amp;")
    .replaceAll("\xA0", "&nbsp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
function Ct(e) {
  let t = e.variant;
  if (!he(e)) return e;
  let r = Ee(e, {
    textBlock(n) {
      if (!Te(n)) return n;
      let o = { ...n };
      for (let i of Ie) delete o[i];
      return o;
    },
    text(n) {
      if (!xe(n)) return n;
      let o = { ...n };
      for (let i of ye) delete o[i];
      return o;
    },
  });
  return (C(r.variant === t, "mapRichTextDocument must not change the document variant"), r);
}
function ot(e, t, r, n) {
  let o = E(t, { type: "page", nodeId: e }, { deferPageSelection: !0, selectScopeOptions: n });
  try {
    if (!o) {
      if (t.tree.has(e)) return;
      (R("open_primary_component_fail", {}),
        S({
          type: "add",
          variant: "error",
          key: "invalid-deep-link",
          primaryText: "Primary component",
          secondaryText: "has been deleted.",
          duration: 1e4,
        }));
      return;
    }
    if (!r) return;
    t.scheduler.runBeforeNextFrame(() => {
      let i = t.tree.getNode(r);
      i &&
        t.tree.getScopeNodeFor(i)?.id === e &&
        (t.stores.selectionStore.set(i.id),
        t.stores.canvasStore.zoomToCenter(ve(t.tree, i), { animated: !1, maxZoom: 1 }));
    });
  } catch (i) {
    M(i);
  }
}
function rt(e, t) {
  let r = e.stores.insertSidebarStore.getEditBehavior(t.moduleId),
    n = F(e.stores.treeStore.tree, t),
    o = e.componentLoader.componentForIdentifier(t.value)?.annotations;
  if ((n && r === "block") || fe(o, "framerDisableUnlink")) return !0;
  let i = Me(e.stores.modulesStore, e.tree, t.value);
  return i !== void 0 && (We(i.moduleId) || L(e, i.moduleId));
}
function nt(e, t, r, n) {
  let o = N(e),
    i = P(t, { scope: "assets" }),
    { includeAccelerator: s = !0 } = n;
  if (h(o) && o.type === "shader") {
    let u = t.stores.modulesStore.getModuleEntryByLocalId(o.localId)?.name;
    return u
      ? [
          {
            label: `${i ? "View" : "Edit"} ${Z("Code")}`,
            click: () => t.stores.codeEditorStore.editFile(u),
          },
        ]
      : y();
  }
  if (h(o) && (o.type === "canvasComponent" || o.type === "screen" || o.type === "vector"))
    return [
      {
        label: i ? "View" : "Edit",
        accelerator: s ? W.fakeSelectChildren : void 0,
        click: () => {
          if (o.type === "vector") {
            let d = t.stores.modulesStore
              .forType("vector")
              .getByStableName(o.localIdName)
              ?.annotations(null, "default")?.framerVector;
            if (!b(d)) return;
            let { set: x } = d;
            ot(x.id, t, o.localIdName, n);
            return;
          }
          let [, u] = o.localId.split("/");
          u && ot(u, t, r, n);
        },
      },
    ];
  if (ae(o) && o.kind === "externalModuleExport") {
    if (n.node?.isVectorInstance)
      return rt(t, o)
        ? y()
        : [
            {
              label: "Edit",
              accelerator: s ? W.fakeSelectChildren : void 0,
              click: () => Ye(t, o.moduleId, n.node?.id),
              enabled: _(t, "vectorSet", n.node !== void 0),
            },
          ];
    let u = t.stores.insertSidebarStore.getEditBehavior(o.moduleId),
      d = t.stores.treeStore.tree.get(o.moduleId),
      g = n.externalModuleType === "canvasComponent" && d?.ownerId === "1h0OTH9KlHTd4pyc9CLt";
    if (rt(t, o)) return y();
    if (!Q(n.externalModuleType)) return y();
    let { node: c, withUnlinkModal: I, externalModuleType: p } = n;
    return c && u === "autoDetach"
      ? [
          {
            label: "Detach instance",
            enabled: !O(t),
            click: async () => {
              (t.beginUndoGroup(),
                Ue(
                  {
                    key: "auto-detach",
                    progress: {
                      variant: "progress",
                      primaryText: "Detaching component",
                      secondaryText: "instance\u2026",
                    },
                    error: {
                      variant: "error",
                      primaryText: "Failed to detach",
                      secondaryText: "component instance.",
                    },
                  },
                  async () => {
                    await It(c, t, o, p);
                  }
                ).catch(M),
                t.endUndoGroup());
            },
          },
        ]
      : g
        ? [
            {
              label: "Edit",
              accelerator: s ? W.fakeSelectChildren : void 0,
              click: () => {
                Ze(t, { identifier: o, moduleType: p, instance: c, enterIsolation: !0 }).catch(M);
              },
              enabled: B(t),
            },
          ]
        : [
            {
              label: "Unlink",
              click: () => {
                ee(t, {
                  identifier: o,
                  moduleType: p,
                  instance: c,
                  withUnlinkModal: I,
                  enterIsolation: !0,
                }).catch(M);
              },
              enabled: _(t, p, c !== void 0),
            },
          ];
  }
  let a = G(t.componentLoader, e);
  if (a?.type !== "component" || a.depth !== 0) return y();
  let l = n.keepHistory
      ? void 0
      : () => {
          t.stores.scopeStore.goBack();
        },
    m = A(t.stores.treeStore, t.stores.modulesStore, t.stores.pluginStore, o);
  return [
    ...(m && Oe(t.stores.modulesStore, o) && !i && h(e)
      ? [
          {
            label: Pe(m),
            click: () => {
              (l?.(), j(t, e, m));
            },
          },
        ]
      : []),
    {
      label: `${i ? "View" : "Edit"} ${Z("Code")}`,
      click: () => {
        (l?.(), t.stores.codeEditorStore.editFile(a.file));
      },
      enabled: h(e),
    },
  ];
}
async function It(e, t, r, n) {
  let o = new U(),
    i = await X(t, {
      identifier: r,
      moduleType: n,
      instance: e,
      renamedIds: o,
      isAutoDetach: !0,
      enterIsolation: !1,
    });
  if (!i) return null;
  let { node: s } = i;
  return D(s)
    ? t.scheduler.processOrThrow(() => {
        let a = _e.detachSmartComponentOrWebPageInstance(t, e.draftOrCurrent(), s, o);
        return (a && t.stores.selectionStore.set(a.id), a);
      })
    : null;
}
function it(e) {
  return e?.find((r) => r.enabled !== !1)?.click;
}
function yt(e, t, r) {
  return nt(e, t, null, r);
}
function xr(e, t, r) {
  return it(yt(e, t, r));
}
function ht(
  e,
  t,
  { withUnlinkModal: r = !0, externalModuleType: n, activateContentPanel: o } = {}
) {
  let i = be(t.tree, e);
  return nt(e.codeComponentIdentifier, t, i, {
    keepHistory: !0,
    node: e,
    withUnlinkModal: r,
    externalModuleType: n,
    activateContentPanel: o,
  });
}
function Tr(e, t, r = {}) {
  return it(ht(e, t, r));
}
function Rr(e) {
  e.engine.scheduler.process(() => {
    xt(e);
  });
}
function xt({ collectionId: e, engine: t, saveAction: r, source: n }) {
  let o = t.tree.getNodeWithTrait(e, H);
  C(o, "Collection needs to exist to allow creation of new item");
  let i = t.stores.selectionStore.ids[0],
    s = t.tree.getNodeWithTrait(i, H);
  (s && s.id !== o.id && C(r, "saveAction is required when creating a nested private draft item"),
    Tt({ collection: o, engine: t, saveAction: r }),
    R("collection_record_create", { source: n }));
}
function Tt({ collection: e, engine: t, saveAction: r }) {
  let n = Nt(t, e, 0),
    { chromeStore: o, contentManagementStore: i, scopeStore: s } = t.stores,
    a = { collectionId: e.id, itemId: n.id, saveAction: r };
  if (o.contentManagementOverlayStack.length === 0 && ce(s.active)) {
    let l = { collectionId: e.id, itemId: n.id, showErrors: !1, type: "privateDraft" };
    (r && (l.saveAction = r), E(t, { type: "collectionItem", nodeId: n.id, stack: [l] }));
    return;
  }
  i.openPrivateDraftCollectionItem(a);
}
function Nt(e, t, r) {
  let n = e.stores.sessionStore.user.id,
    o = St(t, n);
  if (o) return o;
  let i = Re.create({ privateToUserId: n, ...we(e.tree.root.locales ?? y()) });
  return (e.stores.scopeStore.insertNode(i, t.id, r), gt(t, i), Qe(e) && i.set({ isDraft: !0 }), i);
}
function St(e, t) {
  let r,
    n = 0;
  for (let o of e.children) {
    if (o.privateToUserId !== t) continue;
    let i = Et(o);
    (!r || i > n) && ((r = o), (n = i));
  }
  return r;
}
function Et(e) {
  if (!e.createdAt) return 0;
  let t = new Date(e.createdAt).getTime();
  return Number.isNaN(t) ? 0 : t;
}
function gt(e, t) {
  let r = kt(t);
  for (let n of e.variables)
    n.type === "date" &&
      t.setControlProp(n.id, { type: "date", value: Mt(r, n.options?.displayTime) });
}
function kt(e) {
  if (!e.createdAt) return new Date();
  let t = new Date(e.createdAt);
  return Number.isNaN(t.getTime()) ? new Date() : t;
}
function Mt(e, t) {
  return t
    ? new Date(
        Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), 0, 0)
      ).toJSON()
    : new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate())).toJSON();
}
export {
  $ as a,
  bt as b,
  Lo as c,
  zo as d,
  qe as e,
  G as f,
  Q as g,
  X as h,
  ee as i,
  Ze as j,
  ot as k,
  rt as l,
  It as m,
  yt as n,
  xr as o,
  ht as p,
  Tr as q,
  Qe as r,
  Rr as s,
  xt as t,
  Nt as u,
  St as v,
  gt as w,
  Mt as x,
};
//# sourceMappingURL=https://app.framerstatic.com/chunk-BC3SZEEM.mjs.map
