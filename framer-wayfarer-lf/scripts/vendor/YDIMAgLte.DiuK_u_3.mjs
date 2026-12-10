import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { I as t, P as n, R as r, d as i, m as a, o, s, w as c } from "./react.Dxe_2v0O.mjs";
import { T as l } from "./motion.7CMlxStm.mjs";
import {
  K as u,
  Mt as d,
  S as ee,
  g as te,
  k as ne,
  o as f,
  r as re,
  t as ie,
} from "./framer.BN-HHr3n.mjs";
function p(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function m(e) {
  return typeof e == `function` ? e() : e;
}
function ae(e, t) {
  return D[e] > D[t];
}
function oe(e) {
  let t;
  for (let n of e) {
    let e = m(n);
    if (((t === void 0 || ae(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function h(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function g(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function _(e) {
  throw Error(`Unexpected value: ${e}`);
}
function v(e, t, n, r) {
  (g(e >= t, e, `outside lower bound for`, r), g(e <= n, e, `outside upper bound for`, r));
}
function y(e) {
  return typeof e == `string`;
}
function b(e) {
  return Number.isFinite(e);
}
function x(e) {
  return e === null;
}
function S(e) {
  if (x(e)) return 0;
  switch (e.type) {
    case f.Array:
      return 1;
    case f.Boolean:
      return 2;
    case f.Color:
      return 3;
    case f.Date:
      return 4;
    case f.Enum:
      return 5;
    case f.File:
      return 6;
    case f.ResponsiveImage:
      return 10;
    case f.Link:
      return 7;
    case f.Number:
      return 8;
    case f.Object:
      return 9;
    case f.RichText:
      return 11;
    case f.String:
      return 12;
    case f.VectorSetItem:
      return 13;
    default:
      _(e);
  }
}
function se(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = w.read(e);
    n.push(t);
  }
  return { type: f.Array, value: n };
}
function ce(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) w.write(e, n);
}
function le(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = w.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function ue(e) {
  return { type: f.Boolean, value: e.readUint8() !== 0 };
}
function de(e, t) {
  e.writeUint8(+!!t.value);
}
function fe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function pe(e) {
  return { type: f.Color, value: e.readString() };
}
function me(e, t) {
  e.writeString(t.value);
}
function he(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ge(e) {
  let t = e.readInt64(),
    n = new Date(t);
  return { type: f.Date, value: n.toISOString() };
}
function _e(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function ve(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function ye(e) {
  return { type: f.Enum, value: e.readString() };
}
function be(e, t) {
  e.writeString(t.value);
}
function xe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Se(e) {
  return { type: f.File, value: e.readString() };
}
function Ce(e, t) {
  e.writeString(t.value);
}
function we(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Te(e) {
  return { type: f.Link, value: e.readJson() };
}
function Ee(e, t) {
  e.writeJson(t.value);
}
function De(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Oe(e) {
  return { type: f.Number, value: e.readFloat64() };
}
function ke(e, t) {
  e.writeFloat64(t.value);
}
function Ae(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function je(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = w.read(e);
  }
  return { type: f.Object, value: n };
}
function Me(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), w.write(e, r));
}
function Ne(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = e.value[o] ?? null,
      l = t.value[s] ?? null,
      u = w.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Pe(e) {
  return { type: f.ResponsiveImage, value: e.readJson() };
}
function Fe(e, t) {
  e.writeJson(t.value);
}
function Ie(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Le(e) {
  let t = e.readInt8();
  if (t === 0) return { type: f.RichText, value: e.readUint32() };
  if (t === 1) return { type: f.RichText, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Re(e, t) {
  if (b(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (y(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function ze(e, t) {
  let n = e.value,
    r = t.value;
  if ((b(n) && b(r)) || (y(n) && y(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Be(e) {
  return { type: f.String, value: e.readString() };
}
function Ve(e, t) {
  e.writeString(t.value);
}
function He(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Ue(e) {
  return { type: f.VectorSetItem, value: e.readUint32() };
}
function We(e, t) {
  e.writeUint32(t.value);
}
function Ge(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ke(e) {
  let t = Math.floor(ut * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function qe(e, t) {
  let n = Ye(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await L(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new ft(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function Je(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Ye(e) {
  g(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function Xe(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = w.read(e);
  }
  return t;
}
function* Ze(e) {
  for (let t of e) yield* t.prioritySources;
}
var C,
  w,
  Qe,
  T,
  $e,
  E,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  D,
  O,
  k,
  ot,
  st,
  A,
  j,
  M,
  N,
  P,
  ct,
  F,
  lt,
  I,
  ut,
  dt,
  L,
  ft,
  R,
  pt,
  z;
function mt() {
  return (mt = e(() => {
    (t(),
      u(),
      (Qe = Object.create),
      (T = Object.defineProperty),
      ($e = Object.getOwnPropertyDescriptor),
      (E = Object.getOwnPropertyNames),
      (et = Object.getPrototypeOf),
      (tt = Object.prototype.hasOwnProperty),
      (nt = (e, t) =>
        function () {
          try {
            return (t || (0, e[E(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (rt = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of E(t))
            tt.call(e, i) ||
              i === n ||
              T(e, i, { get: () => t[i], enumerable: !(r = $e(t, i)) || r.enumerable });
        return e;
      }),
      (it = (e, t, n) => (
        (n = e == null ? {} : Qe(et(e))),
        rt(!t && e && e.__esModule ? n : T(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (at = it(
        nt({
          "../../../node_modules/dataloader/index.js"(e, t) {
            var n,
              r = /* @__PURE__ */ (function () {
                function e(e, t) {
                  if (typeof e != `function`)
                    throw TypeError(
                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: ` +
                        e +
                        `.`
                    );
                  ((this._batchLoadFn = e),
                    (this._maxBatchSize = (function (e) {
                      if (e && !1 === e.batch) return 1;
                      var t = e && e.maxBatchSize;
                      if (t === void 0) return 1 / 0;
                      if (typeof t != `number` || t < 1)
                        throw TypeError(`maxBatchSize must be a positive number: ` + t);
                      return t;
                    })(t)),
                    (this._batchScheduleFn = (function (e) {
                      var t = e && e.batchScheduleFn;
                      if (t === void 0) return i;
                      if (typeof t != `function`)
                        throw TypeError(`batchScheduleFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheKeyFn = (function (e) {
                      var t = e && e.cacheKeyFn;
                      if (t === void 0)
                        return function (e) {
                          return e;
                        };
                      if (typeof t != `function`)
                        throw TypeError(`cacheKeyFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheMap = (function (e) {
                      if (e && !1 === e.cache) return null;
                      var t = e && e.cacheMap;
                      if (t === void 0) return /* @__PURE__ */ new Map();
                      if (t !== null) {
                        var n = [`get`, `set`, `delete`, `clear`].filter(function (e) {
                          return t && typeof t[e] != `function`;
                        });
                        if (n.length !== 0)
                          throw TypeError(`Custom cacheMap missing methods: ` + n.join(`, `));
                      }
                      return t;
                    })(t)),
                    (this._batch = null),
                    (this.name = t && t.name ? t.name : null));
                }
                var t = e.prototype;
                return (
                  (t.load = function (e) {
                    if (e == null)
                      throw TypeError(
                        `The loader.load() function must be called with a value, but got: ` +
                          String(e) +
                          `.`
                      );
                    var t = (function (e) {
                        var t = e._batch;
                        if (t !== null && !t.hasDispatched && t.keys.length < e._maxBatchSize)
                          return t;
                        var n = { hasDispatched: !1, keys: [], callbacks: [] };
                        return (
                          (e._batch = n),
                          e._batchScheduleFn(function () {
                            (function (e, t) {
                              var n;
                              if (((t.hasDispatched = !0), t.keys.length === 0)) o(t);
                              else {
                                try {
                                  n = e._batchLoadFn(t.keys);
                                } catch (n) {
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                }
                                if (!n || typeof n.then != `function`)
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                n.then(function (e) {
                                  if (!s(e))
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: ` +
                                        String(e) +
                                        `.`
                                    );
                                  if (e.length !== t.keys.length)
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.

Keys:
` +
                                        String(t.keys) +
                                        `

Values:
` +
                                        String(e)
                                    );
                                  o(t);
                                  for (var n = 0; n < t.callbacks.length; n++) {
                                    var r = e[n];
                                    r instanceof Error
                                      ? t.callbacks[n].reject(r)
                                      : t.callbacks[n].resolve(r);
                                  }
                                }).catch(function (n) {
                                  a(e, t, n);
                                });
                              }
                            })(e, n);
                          }),
                          n
                        );
                      })(this),
                      n = this._cacheMap,
                      r = this._cacheKeyFn(e);
                    if (n) {
                      var i = n.get(r);
                      if (i) {
                        var c = (t.cacheHits ||= []);
                        return new Promise(function (e) {
                          c.push(function () {
                            e(i);
                          });
                        });
                      }
                    }
                    t.keys.push(e);
                    var l = new Promise(function (e, n) {
                      t.callbacks.push({ resolve: e, reject: n });
                    });
                    return (n && n.set(r, l), l);
                  }),
                  (t.loadMany = function (e) {
                    if (!s(e))
                      throw TypeError(
                        `The loader.loadMany() function must be called with Array<key> but got: ` +
                          e +
                          `.`
                      );
                    for (var t = [], n = 0; n < e.length; n++)
                      t.push(
                        this.load(e[n]).catch(function (e) {
                          return e;
                        })
                      );
                    return Promise.all(t);
                  }),
                  (t.clear = function (e) {
                    var t = this._cacheMap;
                    if (t) {
                      var n = this._cacheKeyFn(e);
                      t.delete(n);
                    }
                    return this;
                  }),
                  (t.clearAll = function () {
                    var e = this._cacheMap;
                    return (e && e.clear(), this);
                  }),
                  (t.prime = function (e, t) {
                    var n = this._cacheMap;
                    if (n) {
                      var r,
                        i = this._cacheKeyFn(e);
                      n.get(i) === void 0 &&
                        (t instanceof Error
                          ? (r = Promise.reject(t)).catch(function () {})
                          : (r = Promise.resolve(t)),
                        n.set(i, r));
                    }
                    return this;
                  }),
                  e
                );
              })(),
              i =
                typeof process == `object` && typeof process.nextTick == `function`
                  ? function (e) {
                      ((n ||= Promise.resolve()),
                        n.then(function () {
                          process.nextTick(e);
                        }));
                    }
                  : typeof setImmediate == `function`
                    ? function (e) {
                        setImmediate(e);
                      }
                    : function (e) {
                        setTimeout(e);
                      };
            function a(e, t, n) {
              o(t);
              for (var r = 0; r < t.keys.length; r++)
                (e.clear(t.keys[r]), t.callbacks[r].reject(n));
            }
            function o(e) {
              if (e.cacheHits) for (var t = 0; t < e.cacheHits.length; t++) e.cacheHits[t]();
            }
            function s(e) {
              return (
                typeof e == `object` &&
                !!e &&
                typeof e.length == `number` &&
                (e.length === 0 ||
                  (e.length > 0 && Object.prototype.hasOwnProperty.call(e, e.length - 1)))
              );
            }
            t.exports = r;
          },
        })(),
        1
      )),
      (D = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (O = {
        Uint8: 1,
        Uint16: 2,
        Uint32: 4,
        BigUint64: 8,
        Int8: 1,
        Int16: 2,
        Int32: 4,
        BigInt64: 8,
        Float32: 4,
        Float64: 8,
      }),
      (k =
        ((C = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = O.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = O.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = O.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = O.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = O.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = O.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = O.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = O.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = O.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = O.Float64;
            this.ensureLength(e);
            let t = this.view.getFloat64(this.offset);
            return ((this.offset += e), t);
          }
          readBytes(e) {
            let t = this.offset,
              n = t + e,
              r = this.bytes.subarray(t, n);
            return ((this.offset = n), r);
          }
          readString() {
            let t = this.readUint32(),
              n = this.readBytes(t);
            return e.textDecoder.decode(n);
          }
          readJson() {
            let e = this.readString();
            return JSON.parse(e);
          }
          constructor(e) {
            (p(this, `bytes`, void 0),
              p(this, `offset`, 0),
              p(this, `view`, void 0),
              (this.bytes = e),
              (this.view = h(this.bytes)));
          }
        }),
        p(C, `textDecoder`, new TextDecoder()),
        C)),
      r !== void 0 && r.requestIdleCallback,
      (ot = 1024),
      (st = 1.5),
      (A = (e) => 2 ** e - 1),
      (j = (e) => -(2 ** (e - 1))),
      (M = (e) => 2 ** (e - 1) - 1),
      (N = {
        Uint8: 0,
        Uint16: 0,
        Uint32: 0,
        Uint64: 0,
        BigUint64: 0,
        Int8: j(8),
        Int16: j(16),
        Int32: j(32),
        Int64: -(2 ** 53 - 1),
        BigInt64: -(BigInt(2) ** BigInt(63)),
      }),
      (P = {
        Uint8: A(8),
        Uint16: A(16),
        Uint32: A(32),
        Uint64: 2 ** 53 - 1,
        BigUint64: BigInt(2) ** BigInt(64) - BigInt(1),
        Int8: M(8),
        Int16: M(16),
        Int32: M(32),
        Int64: 2 ** 53 - 1,
        BigInt64: BigInt(2) ** BigInt(63) - BigInt(1),
      }),
      (ct = class {
        getOffset() {
          return this.offset;
        }
        slice(e = 0, t = this.offset) {
          return this.bytes.slice(e, t);
        }
        subarray(e = 0, t = this.offset) {
          return this.bytes.subarray(e, t);
        }
        ensureLength(e) {
          let t = this.bytes.length;
          if (this.offset + e <= t) return;
          let n = new Uint8Array(Math.ceil(t * st) + e);
          (n.set(this.bytes), (this.bytes = n), (this.view = h(n)));
        }
        writeUint8(e) {
          v(e, N.Uint8, P.Uint8, `Uint8`);
          let t = O.Uint8;
          (this.ensureLength(t), this.view.setUint8(this.offset, e), (this.offset += t));
        }
        writeUint16(e) {
          v(e, N.Uint16, P.Uint16, `Uint16`);
          let t = O.Uint16;
          (this.ensureLength(t), this.view.setUint16(this.offset, e), (this.offset += t));
        }
        writeUint32(e) {
          v(e, N.Uint32, P.Uint32, `Uint32`);
          let t = O.Uint32;
          (this.ensureLength(t), this.view.setUint32(this.offset, e), (this.offset += t));
        }
        writeUint64(e) {
          v(e, N.Uint64, P.Uint64, `Uint64`);
          let t = BigInt(e);
          this.writeBigUint64(t);
        }
        writeBigUint64(e) {
          v(e, N.BigUint64, P.BigUint64, `BigUint64`);
          let t = O.BigUint64;
          (this.ensureLength(t), this.view.setBigUint64(this.offset, e), (this.offset += t));
        }
        writeInt8(e) {
          v(e, N.Int8, P.Int8, `Int8`);
          let t = O.Int8;
          (this.ensureLength(t), this.view.setInt8(this.offset, e), (this.offset += t));
        }
        writeInt16(e) {
          v(e, N.Int16, P.Int16, `Int16`);
          let t = O.Int16;
          (this.ensureLength(t), this.view.setInt16(this.offset, e), (this.offset += t));
        }
        writeInt32(e) {
          v(e, N.Int32, P.Int32, `Int32`);
          let t = O.Int32;
          (this.ensureLength(t), this.view.setInt32(this.offset, e), (this.offset += t));
        }
        writeInt64(e) {
          v(e, N.Int64, P.Int64, `Int64`);
          let t = BigInt(e);
          this.writeBigInt64(t);
        }
        writeBigInt64(e) {
          v(e, N.BigInt64, P.BigInt64, `BigInt64`);
          let t = O.BigInt64;
          (this.ensureLength(t), this.view.setBigInt64(this.offset, e), (this.offset += t));
        }
        writeFloat32(e) {
          let t = O.Float32;
          (this.ensureLength(t), this.view.setFloat32(this.offset, e), (this.offset += t));
        }
        writeFloat64(e) {
          let t = O.Float64;
          (this.ensureLength(t), this.view.setFloat64(this.offset, e), (this.offset += t));
        }
        writeBytes(e) {
          let t = e.length;
          (this.ensureLength(t), this.bytes.set(e, this.offset), (this.offset += t));
        }
        encodeString(e) {
          let t = this.encodedStrings.get(e);
          if (t) return t;
          let n = this.encoder.encode(e);
          return (this.encodedStrings.set(e, n), n);
        }
        writeString(e) {
          let t = this.encodeString(e),
            n = t.length;
          (this.writeUint32(n), this.writeBytes(t));
        }
        writeJson(e) {
          let t = JSON.stringify(e);
          this.writeString(t);
        }
        constructor() {
          (p(this, `offset`, 0),
            p(this, `bytes`, new Uint8Array(ot)),
            p(this, `view`, h(this.bytes)),
            p(this, `encoder`, new TextEncoder()),
            p(this, `encodedStrings`, /* @__PURE__ */ new Map()));
        }
      }),
      (F = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            g(b(n), `Invalid chunkId`),
            g(b(r), `Invalid offset`),
            g(b(i), `Invalid length`),
            new e(n, r, i)
          );
        }
        toString() {
          return `${this.chunkId}/${this.offset}/${this.length}`;
        }
        static read(t) {
          let n = t.readUint16(),
            r = t.readUint32(),
            i = t.readUint32();
          return new e(n, r, i);
        }
        write(e) {
          (e.writeUint16(this.chunkId), e.writeUint32(this.offset), e.writeUint32(this.length));
        }
        compare(e) {
          return this.chunkId < e.chunkId
            ? -1
            : this.chunkId > e.chunkId
              ? 1
              : this.offset < e.offset
                ? -1
                : this.offset > e.offset
                  ? 1
                  : (g(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          (p(this, `chunkId`, void 0),
            p(this, `offset`, void 0),
            p(this, `length`, void 0),
            (this.chunkId = e),
            (this.offset = t),
            (this.length = n));
        }
      }),
      ((e) => {
        ((e.read = function (e) {
          let t = e.readUint8();
          switch (t) {
            case 0:
              return null;
            case 1:
              return se(e);
            case 2:
              return ue(e);
            case 3:
              return pe(e);
            case 4:
              return ge(e);
            case 5:
              return ye(e);
            case 6:
              return Se(e);
            case 7:
              return Te(e);
            case 8:
              return Oe(e);
            case 9:
              return je(e);
            case 10:
              return Pe(e);
            case 11:
              return Le(e);
            case 12:
              return Be(e);
            case 13:
              return Ue(e);
            default:
              _(t);
          }
        }),
          (e.write = function (e, t) {
            let n = S(t);
            if ((e.writeUint8(n), !x(t)))
              switch (t.type) {
                case f.Array:
                  return ce(e, t);
                case f.Boolean:
                  return de(e, t);
                case f.Color:
                  return me(e, t);
                case f.Date:
                  return _e(e, t);
                case f.Enum:
                  return be(e, t);
                case f.File:
                  return Ce(e, t);
                case f.Link:
                  return Ee(e, t);
                case f.Number:
                  return ke(e, t);
                case f.Object:
                  return Me(e, t);
                case f.ResponsiveImage:
                  return Fe(e, t);
                case f.RichText:
                  return Re(e, t);
                case f.VectorSetItem:
                  return We(e, t);
                case f.String:
                  return Ve(e, t);
                default:
                  _(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = S(e),
              i = S(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (x(e) || x(t)) return 0;
            switch (e.type) {
              case f.Array:
                return (g(t.type === f.Array), le(e, t, n));
              case f.Boolean:
                return (g(t.type === f.Boolean), fe(e, t));
              case f.Color:
                return (g(t.type === f.Color), he(e, t));
              case f.Date:
                return (g(t.type === f.Date), ve(e, t));
              case f.Enum:
                return (g(t.type === f.Enum), xe(e, t));
              case f.File:
                return (g(t.type === f.File), we(e, t));
              case f.Link:
                return (g(t.type === f.Link), De(e, t));
              case f.Number:
                return (g(t.type === f.Number), Ae(e, t));
              case f.Object:
                return (g(t.type === f.Object), Ne(e, t, n));
              case f.ResponsiveImage:
                return (g(t.type === f.ResponsiveImage), Ie(e, t));
              case f.RichText:
                return (g(t.type === f.RichText), ze(e, t));
              case f.VectorSetItem:
                return (g(t.type === f.VectorSetItem), Ge(e, t));
              case f.String:
                return (g(t.type === f.String), He(e, t, n));
              default:
                _(e);
            }
          }));
      })((w ||= {})),
      (lt = class e {
        sortEntries() {
          this.entries.sort((e, t) => {
            for (let n = 0; n < this.fieldNames.length; n++) {
              let r = e.values[n],
                i = t.values[n],
                a = w.compare(r, i, this.options.collation);
              if (a !== 0) return a;
            }
            return e.pointer.compare(t.pointer);
          });
        }
        static async deserialize(t, n) {
          let r = new k(t),
            i = r.readJson(),
            a = r.readUint8(),
            o = [];
          for (let e = 0; e < a; e++) {
            let e = r.readString();
            o.push(e);
          }
          let s = new e(o, { collation: i }),
            c = r.readUint32(),
            l = () => {
              let e = [];
              for (let t = 0; t < a; t++) {
                let t = w.read(r);
                e.push(t);
              }
              let t = F.read(r);
              s.entries.push({ values: e, pointer: t });
            };
          for (let e = 0; e < c; e++) {
            let e = n?.();
            (e && (await e), l());
          }
          return s;
        }
        serialize() {
          let e = new ct();
          for (let t of (e.writeJson(this.options.collation),
          e.writeUint8(this.fieldNames.length),
          this.fieldNames))
            e.writeString(t);
          for (let t of (this.sortEntries(), e.writeUint32(this.entries.length), this.entries)) {
            let { values: n, pointer: r } = t;
            for (let t of n) w.write(e, t);
            r.write(e);
          }
          return e.subarray();
        }
        addItem(e, t) {
          let n = this.fieldNames.map((t) => e.getField(t) ?? null);
          this.entries.push({ values: n, pointer: t });
        }
        constructor(e, t) {
          (p(this, `fieldNames`, void 0),
            p(this, `options`, void 0),
            p(this, `entries`, []),
            (this.fieldNames = e),
            (this.options = t));
        }
      }),
      (I = 3),
      (ut = 250),
      (dt = [408, 429, 500, 502, 503, 504]),
      (L = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!dt.includes(r.status) || ++n > I) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > I) throw e;
          }
          await Ke(n);
        }
      }),
      (ft = class {
        read(e, t) {
          for (let n of this.chunks) {
            if (e < n.start) break;
            if (e > n.end) continue;
            if (e + t > n.end) break;
            let r = e - n.start,
              i = r + t;
            return n.data.slice(r, i);
          }
          throw Error(`Missing data`);
        }
        write(e, t) {
          let n = e,
            r = n + t.length,
            i = 0,
            a = this.chunks.length;
          for (; i < a; i++) {
            let e = this.chunks[i];
            if ((g(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = Je(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((g(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = Je(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          p(this, `chunks`, []);
        }
      }),
      (R = class {
        async loadModel() {
          let [e] = await qe(this.options.url, [this.options.range]);
          return (
            g(e, `Failed to load model`),
            lt.deserialize(e, () => {
              let e = oe(this.modelPrioritySources);
              return e ? d({ batch: !0, priority: e }) : void 0;
            })
          );
        }
        async getModel(e) {
          return (
            this.model ||
              (e && this.modelPrioritySources.add(e),
              (this.modelPromise ??= this.loadModel().finally(() => {
                this.modelPrioritySources.clear();
              })),
              (this.model ??= await this.modelPromise)),
            this.model
          );
        }
        async lookupItems(e, t) {
          g(e.length === this.fields.length, `Invalid query length`);
          let n = [(await this.getModel(t)).entries];
          for (let [r, i] of e.entries()) {
            let e = [];
            for (let a of n) {
              let n,
                o = t ? d({ batch: !0, priority: m(t) }) : void 0;
              switch ((o && (await o), i.type)) {
                case `All`:
                  n = [a];
                  break;
                case `Equals`:
                  n = this.queryEquals(a, i, r);
                  break;
                case `NotEquals`:
                  n = this.queryNotEquals(a, i, r);
                  break;
                case `LessThan`:
                  n = this.queryLessThan(a, i, r);
                  break;
                case `GreaterThan`:
                  n = this.queryGreaterThan(a, i, r);
                  break;
                case `Contains`:
                  n = await this.queryContains(a, i, r, t);
                  break;
                case `StartsWith`:
                  n = await this.queryStartsWith(a, i, r, t);
                  break;
                case `EndsWith`:
                  n = await this.queryEndsWith(a, i, r, t);
                  break;
                default:
                  _(i);
              }
              e.push(...n);
            }
            n = e;
          }
          let r = [];
          for (let e of n)
            for (let n of e) {
              let e = t ? d({ batch: !0, priority: m(t) }) : void 0;
              e && (await e);
              let i = {};
              for (let e = 0; e < this.options.fieldNames.length; e++) {
                let t = this.options.fieldNames[e];
                i[t] = n.values[e];
              }
              r.push({ pointer: n.pointer.toString(), data: i });
            }
          return r;
        }
        queryEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = e.slice(r, i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryNotEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = [],
            o = e.slice(0, r);
          o.length > 0 && a.push(o);
          let s = e.slice(i + 1);
          return (s.length > 0 && a.push(s), a);
        }
        queryLessThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getRightMost(e, n, t.value),
              i = e.slice(0, r + 1);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getLeftMost(e, n, t.value),
            a = e.slice(0, i);
          return a.length > 0 ? [a] : [];
        }
        queryGreaterThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getLeftMost(e, n, t.value),
              i = e.slice(r);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getRightMost(e, n, t.value),
            a = e.slice(i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryContains(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== f.String || t.value?.type !== f.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.includes(r)
            );
          });
        }
        queryStartsWith(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== f.String || t.value?.type !== f.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.startsWith(r)
            );
          });
        }
        queryEndsWith(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== f.String || t.value?.type !== f.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.endsWith(r)
            );
          });
        }
        getLeftMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            0 > w.compare(o, n, this.collation) ? (r = a + 1) : (i = a);
          }
          return r;
        }
        getRightMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            w.compare(o, n, this.collation) > 0 ? (i = a) : (r = a + 1);
          }
          return i - 1;
        }
        async findItems(e, t, n, r) {
          let i = [],
            a = 0;
          for (let o = 0; o < e.length; o++) {
            let s = n ? d({ batch: !0, priority: m(n) }) : void 0;
            s && (await s);
            let c = e[o].values[t];
            if (!r(c)) {
              if (a < o) {
                let t = e.slice(a, o);
                i.push(t);
              }
              a = o + 1;
            }
          }
          if (a < e.length) {
            let t = e.slice(a);
            i.push(t);
          }
          return i;
        }
        constructor(e) {
          (p(this, `options`, void 0),
            p(this, `schema`, void 0),
            p(this, `fields`, void 0),
            p(this, `supportedLookupTypes`, [
              `All`,
              `Equals`,
              `NotEquals`,
              `LessThan`,
              `GreaterThan`,
              `Contains`,
              `StartsWith`,
              `EndsWith`,
            ]),
            p(this, `modelPromise`, void 0),
            p(this, `model`, void 0),
            p(this, `modelPrioritySources`, /* @__PURE__ */ new Set()),
            p(this, `collation`, void 0),
            (this.options = e));
          let t = {},
            n = [];
          for (let e of this.options.fieldNames) {
            let r = this.options.collectionSchema[e];
            (g(r, `Missing definition for field`, e),
              (t[e] = r),
              n.push({ type: `Identifier`, name: e }));
          }
          ((this.schema = t), (this.fields = n), (this.collation = this.options.collation));
        }
      }),
      (pt = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = L(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new k(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = oe(this.scanPrioritySources),
                        t = e ? d({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = Xe(n),
                        o = n.getOffset() - i,
                        s = new F(this.id, i, o).toString(),
                        c = { pointer: s, data: a };
                      (this.itemLoader.prime(
                        { pointer: s, prioritySources: /* @__PURE__ */ new Set() },
                        c
                      ),
                        r.push(c));
                    }
                    return r;
                  })
                  .finally(() => {
                    ((this.isScanning = !1), this.scanPrioritySources.clear());
                  }))),
            this.itemsPromise
          );
        }
        resolveItem(e, t) {
          let n = this.itemPrioritySources.get(e);
          (n || ((n = /* @__PURE__ */ new Set()), this.itemPrioritySources.set(e, n)),
            t && n.add(t));
          let r = this.itemLoader.load({ pointer: e, prioritySources: n }),
            i = () => this.itemPrioritySources.delete(e);
          return (r.then(i, i), r);
        }
        constructor(e, t) {
          (p(this, `id`, void 0),
            p(this, `url`, void 0),
            p(this, `itemsPromise`, void 0),
            p(this, `isScanning`, !1),
            p(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            p(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            p(
              this,
              `itemLoader`,
              new at.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = F.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await qe(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = oe(Ze(e)),
                      a = i ? d({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    g(o, `Missing range bytes`);
                    let s = Xe(new k(o)),
                      c = e[t]?.pointer;
                    (g(c, `Missing pointer`), r.push({ pointer: c, data: s }));
                  }
                  return r;
                },
                { maxBatchSize: 250, cacheKeyFn: (e) => e.pointer }
              )
            ),
            (this.id = e),
            (this.url = t));
        }
      }),
      (z = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = F.fromString(e),
                r = this.chunks[n.chunkId];
              return (g(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = F.fromString(e.pointer),
            r = F.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return w.compare(e, t, n);
        }
        constructor(e) {
          (p(this, `options`, void 0),
            p(this, `id`, void 0),
            p(this, `schema`, void 0),
            p(this, `indexes`, void 0),
            p(this, `resolveRichText`, void 0),
            p(this, `resolveVectorSetItem`, void 0),
            p(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new pt(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function ht(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ a(e)) && vt in e;
}
function gt(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function _t(e) {
  let t = /* @__PURE__ */ new Map();
  return (r) => {
    let a = t.get(r);
    if (a) return a;
    let s = (function t(r) {
      switch (r[0]) {
        case 1: {
          let [, ...e] = r,
            a = e.map(t);
          return /*#__PURE__*/ i(n, void 0, ...a);
        }
        case 2: {
          let [, e, ...n] = r,
            a = n.map(t);
          return /*#__PURE__*/ i(te, e, ...a);
        }
        case 3: {
          let [, n, i, a, s] = r;
          for (let e of a) {
            let n = i[e];
            n && (i[e] = t(n));
          }
          for (let t of s) {
            let n = i[t];
            if (typeof n != `string`) continue;
            let r = e[n];
            r && (ht(r) && r.preload(), (i[t] = r));
          }
          let c = e[n];
          return (
            gt(c, `Module not found`),
            ht(c) && c.preload(),
            /*#__PURE__*/ o(re, {
              componentIdentifier: n,
              children: (e) => /*#__PURE__*/ o(ie, { component: c, props: { ...e, ...i } }),
            })
          );
        }
        case 4: {
          let [, e, n, ...a] = r,
            o = a.map(t);
          return i(e === `a` ? l.a : e, n, ...o);
        }
        case 5: {
          let [, e] = r;
          return e;
        }
      }
    })(JSON.parse(r));
    return (t.set(r, s), s);
  };
}
var B, vt, yt;
function bt() {
  return (bt = e(() => {
    (t(),
      s(),
      u(),
      c(),
      r !== void 0 && r.requestIdleCallback,
      (vt = `preload`),
      (yt =
        (((B = yt || {})[(B.Fragment = 1)] = `Fragment`),
        (B[(B.Link = 2)] = `Link`),
        (B[(B.Module = 3)] = `Module`),
        (B[(B.Tag = 4)] = `Tag`),
        (B[(B.Text = 5)] = `Text`),
        B)));
  }))();
}
var V, H, U, W, G, K, q, J, Y, X, Z, xt, St, Ct, wt, Tt, Et, Dt, Ot, kt, Q, $, At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    (u(),
      mt(),
      bt(),
      (V = {
        bHSE9m0SK: { isNullable: !0, type: f.RichText },
        bPYcWBbA_: { isNullable: !0, type: f.String },
        createdAt: { isNullable: !0, type: f.Date },
        dQbt1uH7o: { isNullable: !0, type: f.Date },
        G6ExDRwv0: { isNullable: !0, type: f.String },
        id: { isNullable: !1, type: f.String },
        nextItemId: { isNullable: !0, type: f.String },
        oNyBubO08: { isNullable: !0, type: f.String },
        previousItemId: { isNullable: !0, type: f.String },
        PRy0CUzuq: { isNullable: !0, type: f.String },
        QfiKlmV1r: { isNullable: !0, type: f.ResponsiveImage },
        updatedAt: { isNullable: !0, type: f.Date },
        WynXT4tvE: { isNullable: !0, type: f.String },
        yz1RC24lW: { isNullable: !0, type: f.Number },
      }),
      (H = [`id`]),
      (U = { type: 1 }),
      (W = [`previousItemId`]),
      (G = [`nextItemId`]),
      (K = [`id`, `bPYcWBbA_`]),
      (q = [`bPYcWBbA_`, `id`]),
      (J = { type: 0 }),
      (Y = [`oNyBubO08`]),
      (X = [`bPYcWBbA_`]),
      (Z = [`dQbt1uH7o`]),
      (xt = [`yz1RC24lW`]),
      (St = [`WynXT4tvE`]),
      (Ct = [`PRy0CUzuq`]),
      (wt = [`QfiKlmV1r`]),
      (Tt = [`G6ExDRwv0`]),
      (Et = [`bHSE9m0SK`]),
      (Dt = []),
      (Ot = (e) => {
        let t = Dt[e];
        if (t) return t().then((e) => e.default);
      }),
      (kt = _t({})),
      (Q = new ee()),
      ($ = {
        collectionByLocaleId: {
          default: new z({
            chunks: [
              new URL(
                `./YDIMAgLte-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `4c2b36dd-e8b0-45b7-b81f-2857c0ab45d2default`,
            indexes: [
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: H,
                range: { from: 0, to: 169 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: W,
                range: { from: 169, to: 337 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: G,
                range: { from: 337, to: 501 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: K,
                range: { from: 501, to: 856 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: q,
                range: { from: 856, to: 1211 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Y,
                range: { from: 1211, to: 1601 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: X,
                range: { from: 1601, to: 1866 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Z,
                range: { from: 1866, to: 2012 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: xt,
                range: { from: 2012, to: 2158 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: St,
                range: { from: 2158, to: 2348 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Ct,
                range: { from: 2348, to: 2542 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: wt,
                range: { from: 2542, to: 5844 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Tt,
                range: { from: 5844, to: 6480 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Et,
                range: { from: 6480, to: 11264 },
                url: new URL(
                  `./YDIMAgLte-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
            ],
            resolveRichText: kt,
            resolveVectorSetItem: Ot,
            schema: V,
          }),
          QcuJV1_G9: new z({
            chunks: [
              new URL(
                `./YDIMAgLte-chunk-QcuJV1_G9-0.framercms`,
                `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `4c2b36dd-e8b0-45b7-b81f-2857c0ab45d2QcuJV1_G9`,
            indexes: [
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: H,
                range: { from: 0, to: 169 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: W,
                range: { from: 169, to: 337 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: G,
                range: { from: 337, to: 501 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: U,
                collectionSchema: V,
                fieldNames: K,
                range: { from: 501, to: 856 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: q,
                range: { from: 856, to: 1211 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Y,
                range: { from: 1211, to: 1616 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: X,
                range: { from: 1616, to: 1881 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Z,
                range: { from: 1881, to: 2027 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: xt,
                range: { from: 2027, to: 2173 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: St,
                range: { from: 2173, to: 2362 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Ct,
                range: { from: 2362, to: 2556 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: wt,
                range: { from: 2556, to: 5873 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Tt,
                range: { from: 5873, to: 6584 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new R({
                collation: J,
                collectionSchema: V,
                fieldNames: Et,
                range: { from: 6584, to: 11871 },
                url: new URL(
                  `./YDIMAgLte-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/RVt8J92HPuP4AR12LX8V/4W9mTJ7T5OIGSaZsNc0C/YDIMAgLte.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
            ],
            resolveRichText: kt,
            resolveVectorSetItem: Ot,
            schema: V,
          }),
        },
        displayName: `Journal`,
        id: `4c2b36dd-e8b0-45b7-b81f-2857c0ab45d2`,
      }),
      ne($, {
        oNyBubO08: { defaultValue: ``, title: `Title`, type: f.String },
        bPYcWBbA_: { preventLocalization: !1, title: `Slug`, type: f.String },
        dQbt1uH7o: { title: `Date`, type: f.Date },
        yz1RC24lW: { defaultValue: 0, title: `Read Time`, type: f.Number },
        WynXT4tvE: { defaultValue: ``, title: `Category`, type: f.String },
        PRy0CUzuq: { defaultValue: ``, title: `Author`, type: f.String },
        QfiKlmV1r: { title: `Cover`, type: f.ResponsiveImage },
        G6ExDRwv0: { defaultValue: ``, displayTextArea: !0, title: `Excerpt`, type: f.String },
        bHSE9m0SK: {
          defaultValue: `<p dir="auto"><br class="trailing-break"></p>`,
          title: `Body`,
          type: f.RichText,
        },
        createdAt: { title: `Created`, type: f.Date },
        updatedAt: { title: `Updated`, type: f.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/YDIMAgLte:default`,
          title: `Previous`,
          type: f.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/YDIMAgLte:default`,
          title: `Next`,
          type: f.CollectionReference,
        },
      }),
      (At = {}),
      (jt = {
        async getSlugByRecordId(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `bPYcWBbA_`, type: `Identifier` }],
              where: {
                left: { name: `id`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
            },
            t
          );
          return n?.bPYcWBbA_;
        },
        async getRecordIdBySlug(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `id`, type: `Identifier` }],
              where: {
                left: { name: `bPYcWBbA_`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
            },
            t
          );
          return n?.id;
        },
      }),
      (Mt = {
        exports: {
          default: {
            type: `data`,
            name: `data`,
            annotations: {
              framerData: `true`,
              framerContractVersion: `1`,
              framerCollectionId: `YDIMAgLte`,
              framerCollectionUtils: `1`,
              framerSlug: `bPYcWBbA_`,
              framerColorSyntax: `false`,
              framerAutoSizeImages: `true`,
              framerRecordIdKey: `id`,
              framerEnumToDisplayNameUtils: `2`,
            },
          },
          utils: { type: `variable`, annotations: { framerContractVersion: `1` } },
          enumToDisplayNameFunctions: {
            type: `variable`,
            annotations: { framerContractVersion: `1` },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { jt as a, Nt as i, Mt as n, At as r, $ as t };
//# sourceMappingURL=YDIMAgLte.DiuK_u_3.mjs.map
