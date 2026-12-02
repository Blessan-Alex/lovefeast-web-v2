import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as b,
} from "./react.Dxe_2v0O.mjs";
import {
  At as x,
  G as S,
  K as C,
  Mt as w,
  Q as T,
  St as E,
  W as D,
  X as O,
  Y as k,
  at as ee,
  c as te,
  dt as ne,
  et as re,
  h as ie,
  it as ae,
  p as A,
  q as j,
  st as M,
  tt as N,
  v as P,
  vt as F,
  y as I,
} from "./framer.BN-HHr3n.mjs";
import { n as L, t as R } from "./toplevel-deps.CskXM9Ge.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `GstMZ6Ge3`:
    case `lFKa3CRCG`:
    case `gPcqglkMU`:
    case `Fn8eUN33E`:
    case `BrW5J8JjT`:
    case `ySjt3R5Bh`:
    case `woUCUWQdi`:
    case `PVjXmzAji`:
    case `xWYOSqZVq`:
    case `CqDb6JNJb`:
    case `qxU2rE4Cw`:
    case `FWf3vcveS`:
      return f(R, { ...i, key: `SiteLayout`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `augiA20Il`:
    case `GstMZ6Ge3`:
    case `lFKa3CRCG`:
    case `gPcqglkMU`:
    case `Fn8eUN33E`:
    case `BrW5J8JjT`:
    case `ySjt3R5Bh`:
    case `woUCUWQdi`:
    case `PVjXmzAji`:
    case `xWYOSqZVq`:
    case `CqDb6JNJb`:
    case `qxU2rE4Cw`:
    case `FWf3vcveS`:
      return [
        { hash: `7n42yc`, mediaQuery: `(min-width: 1440px)` },
        { hash: `1ajqrxs`, mediaQuery: `(min-width: 1200px) and (max-width: 1439.98px)` },
        { hash: `x1i0ey`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `kd3v8u`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= N({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  (ee({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    ae(Y));
  let g = !X && G[e].abTestingParentId ? { ...G } : G;
  g !== G && T(g, e);
  let _ = G[e].page.preload(),
    v = G[e];
  if (m && u === void 0 && v.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let y = f(I, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: g,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: j(() => import("./WPdKet-PrZ3e9dIqFGHVNittJNiuzXnwm2yyVRTrIwE.CfR0BDNy.mjs")),
      isReducedMotion: !0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://renewed-party-523768.framer.app`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return j(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: ne, useLocaleInfo: F, useRouter: E },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: b,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !1,
      LayoutTemplate: z,
      loadSnippetsModule: new ie(
        () => import("./H3xwsQ8ahixSfmfr6jx3n_ku-fxlKJvTXXgBdwz9neg.C093EDhI.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    x = f(A, { children: y }),
    S = f(P, { children: x, value: { routes: {} } });
  return (await _, S);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = T(G, r)));
    else {
      T(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = D(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await w({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, {
              detail: {
                framerLocale: t || null,
                abTestId: e?.abTestId,
                abTestingVariantId: e?.abTestingVariantId,
                abTestingVariantName: e?.abTestingVariantName,
                webPageId: r,
              },
            })
          ));
      })();
    let p = await f;
    e
      ? (x(`framer-rewrite-breakpoints`, () => {
          (re(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (O(), M(), v(t, p, { onRecoverableError: n }));
        }))
      : (await k(), _(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      C(),
      y(),
      u(),
      g(),
      L(),
      (G = {
        augiA20Il: {
          elements: { zfNlCbdu_: `trips` },
          page: j(() => import("./LO9BRGdmAWYaWQ0XlWmro9X5cczOth2Ktx8iViOq_hs.B1tsoC1w.mjs")),
          path: `/`,
        },
        GstMZ6Ge3: {
          elements: {},
          page: j(() => import("./ergxJUFQRCeLQ9mVJe0v4S-UsJpiLHLDTd4EiOXIOCI.DR0-HNcR.mjs")),
          path: `/trips`,
        },
        lFKa3CRCG: {
          elements: {},
          page: j(() => import("./esw39UwjIti8Cy3_l98lWk5UUgtcHgWBIDozkcmbl04.ChJbumGD.mjs")),
          path: `/activities`,
        },
        gPcqglkMU: {
          elements: {},
          page: j(() => import("./IZQZ60IhXziTn9KCVSoJwNCGmzcggosblISXXNEkzbw.DcfAVq0r.mjs")),
          path: `/about`,
        },
        Fn8eUN33E: {
          elements: {},
          page: j(() => import("./s8jGWgW_Onu1tT6BVtjcyETuPORnL6z2OPPT2D1X-4A.CACi6ufW.mjs")),
          path: `/journal`,
        },
        BrW5J8JjT: {
          elements: {},
          page: j(() => import("./jcgOVoQtKBt_uEAi-FDL3Dgvda4OsqYNu1CICS8rcQw.B1-GLhBU.mjs")),
          path: `/contact`,
        },
        ySjt3R5Bh: {
          elements: {},
          page: j(() => import("./lzzvTIvfO_QyTIfk4u2_kOuYFttH0mZ88M2ihH_a00s.CPKmqoUe.mjs")),
          path: `/privacy`,
        },
        woUCUWQdi: {
          elements: {},
          page: j(() => import("./elKRkc-YiRu2rmDOb0bJBQ0FZxYHv8iNTaYLCJ4rQpg.MJyWtrUB.mjs")),
          path: `/terms`,
        },
        PVjXmzAji: {
          elements: {},
          page: j(() => import("./WPdKet-PrZ3e9dIqFGHVNittJNiuzXnwm2yyVRTrIwE.CfR0BDNy.mjs")),
          path: `/404`,
        },
        xWYOSqZVq: {
          elements: {},
          page: j(() => import("./HguAGEMTCcMMfvv9dEq6rbo30f_4zmNYl_7t2WlOZi0.CGDb_L3Z.mjs")),
          path: `/style-guide`,
        },
        CqDb6JNJb: {
          collectionId: `F7BTwDYzI`,
          elements: {},
          page: j(() => import("./pVyYQ3031cDIe8ramQdzR_zi__qe_xo8R3B-A7wc9rM.YUTNo9PX.mjs")),
          path: `/trips/:OlmgI5To1`,
        },
        qxU2rE4Cw: {
          collectionId: `hJxcFKCHH`,
          elements: {},
          page: j(() => import("./_Zl8HByCpBU9nKzRdIsHAyLmlJd_bgDZnOmJ-e0r4G8.CDH49uyy.mjs")),
          path: `/activities/:Xz6U7caFY`,
        },
        FWf3vcveS: {
          collectionId: `YDIMAgLte`,
          elements: {},
          page: j(() => import("./NliZIAt_6tVCh66WDYACdNdKnGrInyoxD1WRdAeJYZY.w_wxc7_2.mjs")),
          path: `/journal/:bPYcWBbA_`,
        },
      }),
      (K = [
        { code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` },
        { code: `es`, id: `QcuJV1_G9`, name: `Español`, slug: `es`, textDirection: `ltr` },
      ]),
      (q = {
        F7BTwDYzI: async () =>
          (await import("./Tu2hwPPxEWqnMI27EuB61LE30gSBDxWo3zIq_tNPFkU.BwmSYtz6.mjs"))?.utils,
        hJxcFKCHH: async () =>
          (await import("./ScRwN7JZffFzgd4C37YXtvjNOzsc7bwGBnFXsLNBLX8.B2zk87X7.mjs"))?.utils,
        mjvGhV1C3: async () =>
          (await import("./mjvGhV1C3.BWsMoYOu.mjs").then((e) => (e.n(), e.r)))?.utils,
        YDIMAgLte: async () =>
          (await import("./wOWPcqA-apOejBHLQFZ4o65TYl7z-OnfRdESrS9uBjU.DTvXSdk3.mjs"))?.utils,
      }),
      (J = void 0),
      (Y = `3b17d1eb9c51463a199a0664c6179554b66b532b626a9ed8fabab97b7e6115a8`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(te, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        S());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.BfObRWsp.mjs.map
