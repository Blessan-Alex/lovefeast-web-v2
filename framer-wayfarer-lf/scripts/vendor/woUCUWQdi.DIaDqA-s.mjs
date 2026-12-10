import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
function t(e, t) {
  for (; t;) {
    let n = r[t.id];
    if (n) {
      let t = n[e];
      if (t) return t;
    }
    t = t.fallback;
  }
}
function n(e, n) {
  return {
    breakpoints: [
      { hash: `13n9ejl`, mediaQuery: `(min-width: 1440px)` },
      { hash: `1117gah`, mediaQuery: `(min-width: 1200px) and (max-width: 1439.98px)` },
      { hash: `qwbf9d`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `3a3gpp`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: t(`v1`, n) ?? `Deposits, payments, changes and cancellations for Wayfare trips.`,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-EinoG`,
    socialImage: `../../assets/misc/O8fVhlFoR7keS5IgmcEyPXwn7mM.jpg`,
    title: t(`v0`, n) ?? `Booking Terms | Wayfare`,
    viewport: `width=device-width`,
  };
}
var r, i, a;
function o() {
  return (o = e(() => {
    ((r = {
      QcuJV1_G9: {
        v0: `Condiciones de reserva | Wayfare`,
        v1: `Depósitos, pagos, cambios y cancelaciones de los viajes de Wayfare.`,
      },
    }),
      (i = 1),
      (a = {
        exports: {
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { i, o as n, n as r, a as t };
//# sourceMappingURL=woUCUWQdi.DIaDqA-s.mjs.map
