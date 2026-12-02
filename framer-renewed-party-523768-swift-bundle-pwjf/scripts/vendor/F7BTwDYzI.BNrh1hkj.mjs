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
  return O[e] > O[t];
}
function h(e) {
  let t;
  for (let n of e) {
    let e = m(n);
    if (((t === void 0 || ae(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function g(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function _(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function v(e) {
  throw Error(`Unexpected value: ${e}`);
}
function y(e, t, n, r) {
  (_(e >= t, e, `outside lower bound for`, r), _(e <= n, e, `outside upper bound for`, r));
}
function b(e) {
  return typeof e == `string`;
}
function x(e) {
  return Number.isFinite(e);
}
function S(e) {
  return e === null;
}
function C(e) {
  if (S(e)) return 0;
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
      v(e);
  }
}
function oe(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = T.read(e);
    n.push(t);
  }
  return { type: f.Array, value: n };
}
function se(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) T.write(e, n);
}
function ce(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = T.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function le(e) {
  return { type: f.Boolean, value: e.readUint8() !== 0 };
}
function ue(e, t) {
  e.writeUint8(+!!t.value);
}
function de(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function fe(e) {
  return { type: f.Color, value: e.readString() };
}
function pe(e, t) {
  e.writeString(t.value);
}
function me(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function he(e) {
  let t = e.readInt64(),
    n = new Date(t);
  return { type: f.Date, value: n.toISOString() };
}
function ge(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function _e(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function ve(e) {
  return { type: f.Enum, value: e.readString() };
}
function ye(e, t) {
  e.writeString(t.value);
}
function be(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function xe(e) {
  return { type: f.File, value: e.readString() };
}
function Se(e, t) {
  e.writeString(t.value);
}
function Ce(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function we(e) {
  return { type: f.Link, value: e.readJson() };
}
function Te(e, t) {
  e.writeJson(t.value);
}
function Ee(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function De(e) {
  return { type: f.Number, value: e.readFloat64() };
}
function Oe(e, t) {
  e.writeFloat64(t.value);
}
function ke(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Ae(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = T.read(e);
  }
  return { type: f.Object, value: n };
}
function je(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), T.write(e, r));
}
function Me(e, t, n) {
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
      u = T.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Ne(e) {
  return { type: f.ResponsiveImage, value: e.readJson() };
}
function Pe(e, t) {
  e.writeJson(t.value);
}
function Fe(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Ie(e) {
  let t = e.readInt8();
  if (t === 0) return { type: f.RichText, value: e.readUint32() };
  if (t === 1) return { type: f.RichText, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Le(e, t) {
  if (x(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (b(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function Re(e, t) {
  let n = e.value,
    r = t.value;
  if ((x(n) && x(r)) || (b(n) && b(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function ze(e) {
  return { type: f.String, value: e.readString() };
}
function Be(e, t) {
  e.writeString(t.value);
}
function Ve(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function He(e) {
  return { type: f.VectorSetItem, value: e.readUint32() };
}
function Ue(e, t) {
  e.writeUint32(t.value);
}
function We(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ge(e) {
  let t = Math.floor(lt * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function Ke(e, t) {
  let n = Je(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await R(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new dt(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function qe(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Je(e) {
  _(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function Ye(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = T.read(e);
  }
  return t;
}
function* Xe(e) {
  for (let t of e) yield* t.prioritySources;
}
var w,
  T,
  Ze,
  E,
  Qe,
  D,
  $e,
  et,
  tt,
  nt,
  rt,
  it,
  O,
  k,
  A,
  at,
  ot,
  j,
  M,
  N,
  P,
  F,
  st,
  I,
  ct,
  L,
  lt,
  ut,
  R,
  dt,
  z,
  ft,
  B;
function pt() {
  return (pt = e(() => {
    (t(),
      u(),
      (Ze = Object.create),
      (E = Object.defineProperty),
      (Qe = Object.getOwnPropertyDescriptor),
      (D = Object.getOwnPropertyNames),
      ($e = Object.getPrototypeOf),
      (et = Object.prototype.hasOwnProperty),
      (tt = (e, t) =>
        function () {
          try {
            return (t || (0, e[D(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (nt = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of D(t))
            et.call(e, i) ||
              i === n ||
              E(e, i, { get: () => t[i], enumerable: !(r = Qe(t, i)) || r.enumerable });
        return e;
      }),
      (rt = (e, t, n) => (
        (n = e == null ? {} : Ze($e(e))),
        nt(!t && e && e.__esModule ? n : E(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (it = rt(
        tt({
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
      (O = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (k = {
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
      (A =
        ((w = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = k.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = k.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = k.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = k.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = k.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = k.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = k.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = k.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = k.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = k.Float64;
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
              (this.view = g(this.bytes)));
          }
        }),
        p(w, `textDecoder`, new TextDecoder()),
        w)),
      r !== void 0 && r.requestIdleCallback,
      (at = 1024),
      (ot = 1.5),
      (j = (e) => 2 ** e - 1),
      (M = (e) => -(2 ** (e - 1))),
      (N = (e) => 2 ** (e - 1) - 1),
      (P = {
        Uint8: 0,
        Uint16: 0,
        Uint32: 0,
        Uint64: 0,
        BigUint64: 0,
        Int8: M(8),
        Int16: M(16),
        Int32: M(32),
        Int64: -(2 ** 53 - 1),
        BigInt64: -(BigInt(2) ** BigInt(63)),
      }),
      (F = {
        Uint8: j(8),
        Uint16: j(16),
        Uint32: j(32),
        Uint64: 2 ** 53 - 1,
        BigUint64: BigInt(2) ** BigInt(64) - BigInt(1),
        Int8: N(8),
        Int16: N(16),
        Int32: N(32),
        Int64: 2 ** 53 - 1,
        BigInt64: BigInt(2) ** BigInt(63) - BigInt(1),
      }),
      (st = class {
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
          let n = new Uint8Array(Math.ceil(t * ot) + e);
          (n.set(this.bytes), (this.bytes = n), (this.view = g(n)));
        }
        writeUint8(e) {
          y(e, P.Uint8, F.Uint8, `Uint8`);
          let t = k.Uint8;
          (this.ensureLength(t), this.view.setUint8(this.offset, e), (this.offset += t));
        }
        writeUint16(e) {
          y(e, P.Uint16, F.Uint16, `Uint16`);
          let t = k.Uint16;
          (this.ensureLength(t), this.view.setUint16(this.offset, e), (this.offset += t));
        }
        writeUint32(e) {
          y(e, P.Uint32, F.Uint32, `Uint32`);
          let t = k.Uint32;
          (this.ensureLength(t), this.view.setUint32(this.offset, e), (this.offset += t));
        }
        writeUint64(e) {
          y(e, P.Uint64, F.Uint64, `Uint64`);
          let t = BigInt(e);
          this.writeBigUint64(t);
        }
        writeBigUint64(e) {
          y(e, P.BigUint64, F.BigUint64, `BigUint64`);
          let t = k.BigUint64;
          (this.ensureLength(t), this.view.setBigUint64(this.offset, e), (this.offset += t));
        }
        writeInt8(e) {
          y(e, P.Int8, F.Int8, `Int8`);
          let t = k.Int8;
          (this.ensureLength(t), this.view.setInt8(this.offset, e), (this.offset += t));
        }
        writeInt16(e) {
          y(e, P.Int16, F.Int16, `Int16`);
          let t = k.Int16;
          (this.ensureLength(t), this.view.setInt16(this.offset, e), (this.offset += t));
        }
        writeInt32(e) {
          y(e, P.Int32, F.Int32, `Int32`);
          let t = k.Int32;
          (this.ensureLength(t), this.view.setInt32(this.offset, e), (this.offset += t));
        }
        writeInt64(e) {
          y(e, P.Int64, F.Int64, `Int64`);
          let t = BigInt(e);
          this.writeBigInt64(t);
        }
        writeBigInt64(e) {
          y(e, P.BigInt64, F.BigInt64, `BigInt64`);
          let t = k.BigInt64;
          (this.ensureLength(t), this.view.setBigInt64(this.offset, e), (this.offset += t));
        }
        writeFloat32(e) {
          let t = k.Float32;
          (this.ensureLength(t), this.view.setFloat32(this.offset, e), (this.offset += t));
        }
        writeFloat64(e) {
          let t = k.Float64;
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
            p(this, `bytes`, new Uint8Array(at)),
            p(this, `view`, g(this.bytes)),
            p(this, `encoder`, new TextEncoder()),
            p(this, `encodedStrings`, /* @__PURE__ */ new Map()));
        }
      }),
      (I = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            _(x(n), `Invalid chunkId`),
            _(x(r), `Invalid offset`),
            _(x(i), `Invalid length`),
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
                  : (_(this.length === e.length), 0);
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
              return oe(e);
            case 2:
              return le(e);
            case 3:
              return fe(e);
            case 4:
              return he(e);
            case 5:
              return ve(e);
            case 6:
              return xe(e);
            case 7:
              return we(e);
            case 8:
              return De(e);
            case 9:
              return Ae(e);
            case 10:
              return Ne(e);
            case 11:
              return Ie(e);
            case 12:
              return ze(e);
            case 13:
              return He(e);
            default:
              v(t);
          }
        }),
          (e.write = function (e, t) {
            let n = C(t);
            if ((e.writeUint8(n), !S(t)))
              switch (t.type) {
                case f.Array:
                  return se(e, t);
                case f.Boolean:
                  return ue(e, t);
                case f.Color:
                  return pe(e, t);
                case f.Date:
                  return ge(e, t);
                case f.Enum:
                  return ye(e, t);
                case f.File:
                  return Se(e, t);
                case f.Link:
                  return Te(e, t);
                case f.Number:
                  return Oe(e, t);
                case f.Object:
                  return je(e, t);
                case f.ResponsiveImage:
                  return Pe(e, t);
                case f.RichText:
                  return Le(e, t);
                case f.VectorSetItem:
                  return Ue(e, t);
                case f.String:
                  return Be(e, t);
                default:
                  v(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = C(e),
              i = C(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (S(e) || S(t)) return 0;
            switch (e.type) {
              case f.Array:
                return (_(t.type === f.Array), ce(e, t, n));
              case f.Boolean:
                return (_(t.type === f.Boolean), de(e, t));
              case f.Color:
                return (_(t.type === f.Color), me(e, t));
              case f.Date:
                return (_(t.type === f.Date), _e(e, t));
              case f.Enum:
                return (_(t.type === f.Enum), be(e, t));
              case f.File:
                return (_(t.type === f.File), Ce(e, t));
              case f.Link:
                return (_(t.type === f.Link), Ee(e, t));
              case f.Number:
                return (_(t.type === f.Number), ke(e, t));
              case f.Object:
                return (_(t.type === f.Object), Me(e, t, n));
              case f.ResponsiveImage:
                return (_(t.type === f.ResponsiveImage), Fe(e, t));
              case f.RichText:
                return (_(t.type === f.RichText), Re(e, t));
              case f.VectorSetItem:
                return (_(t.type === f.VectorSetItem), We(e, t));
              case f.String:
                return (_(t.type === f.String), Ve(e, t, n));
              default:
                v(e);
            }
          }));
      })((T ||= {})),
      (ct = class e {
        sortEntries() {
          this.entries.sort((e, t) => {
            for (let n = 0; n < this.fieldNames.length; n++) {
              let r = e.values[n],
                i = t.values[n],
                a = T.compare(r, i, this.options.collation);
              if (a !== 0) return a;
            }
            return e.pointer.compare(t.pointer);
          });
        }
        static async deserialize(t, n) {
          let r = new A(t),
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
                let t = T.read(r);
                e.push(t);
              }
              let t = I.read(r);
              s.entries.push({ values: e, pointer: t });
            };
          for (let e = 0; e < c; e++) {
            let e = n?.();
            (e && (await e), l());
          }
          return s;
        }
        serialize() {
          let e = new st();
          for (let t of (e.writeJson(this.options.collation),
          e.writeUint8(this.fieldNames.length),
          this.fieldNames))
            e.writeString(t);
          for (let t of (this.sortEntries(), e.writeUint32(this.entries.length), this.entries)) {
            let { values: n, pointer: r } = t;
            for (let t of n) T.write(e, t);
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
      (L = 3),
      (lt = 250),
      (ut = [408, 429, 500, 502, 503, 504]),
      (R = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!ut.includes(r.status) || ++n > L) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > L) throw e;
          }
          await Ge(n);
        }
      }),
      (dt = class {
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
            if ((_(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = qe(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((_(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = qe(t, i)), (r = e.end));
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
      (z = class {
        async loadModel() {
          let [e] = await Ke(this.options.url, [this.options.range]);
          return (
            _(e, `Failed to load model`),
            ct.deserialize(e, () => {
              let e = h(this.modelPrioritySources);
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
          _(e.length === this.fields.length, `Invalid query length`);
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
                  v(i);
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
            0 > T.compare(o, n, this.collation) ? (r = a + 1) : (i = a);
          }
          return r;
        }
        getRightMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            T.compare(o, n, this.collation) > 0 ? (i = a) : (r = a + 1);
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
            (_(r, `Missing definition for field`, e),
              (t[e] = r),
              n.push({ type: `Identifier`, name: e }));
          }
          ((this.schema = t), (this.fields = n), (this.collation = this.options.collation));
        }
      }),
      (ft = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = R(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new A(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = h(this.scanPrioritySources),
                        t = e ? d({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = Ye(n),
                        o = n.getOffset() - i,
                        s = new I(this.id, i, o).toString(),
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
              new it.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = I.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await Ke(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = h(Xe(e)),
                      a = i ? d({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    _(o, `Missing range bytes`);
                    let s = Ye(new A(o)),
                      c = e[t]?.pointer;
                    (_(c, `Missing pointer`), r.push({ pointer: c, data: s }));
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
      (B = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = I.fromString(e),
                r = this.chunks[n.chunkId];
              return (_(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = I.fromString(e.pointer),
            r = I.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return T.compare(e, t, n);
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
            (this.chunks = this.options.chunks.map((e, t) => new ft(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function mt(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ a(e)) && _t in e;
}
function ht(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function gt(e) {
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
            r && (mt(r) && r.preload(), (i[t] = r));
          }
          let c = e[n];
          return (
            ht(c, `Module not found`),
            mt(c) && c.preload(),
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
var V, _t, vt;
function yt() {
  return (yt = e(() => {
    (t(),
      s(),
      u(),
      c(),
      r !== void 0 && r.requestIdleCallback,
      (_t = `preload`),
      (vt =
        (((V = vt || {})[(V.Fragment = 1)] = `Fragment`),
        (V[(V.Link = 2)] = `Link`),
        (V[(V.Module = 3)] = `Module`),
        (V[(V.Tag = 4)] = `Tag`),
        (V[(V.Text = 5)] = `Text`),
        V)));
  }))();
}
var H,
  bt,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  Z,
  It,
  Lt,
  Rt,
  zt,
  Q,
  $,
  Bt,
  Vt,
  Ht;
function Ut() {
  return (Ut = e(() => {
    (u(),
      pt(),
      yt(),
      (H = {
        b7MX7ABjm: { isNullable: !0, type: f.Number },
        BuzYUWWBH: { isNullable: !0, type: f.ResponsiveImage },
        createdAt: { isNullable: !0, type: f.Date },
        D0EcEc7Nv: { isNullable: !0, type: f.String },
        F1DgsRXtO: { isNullable: !0, type: f.Boolean },
        id: { isNullable: !1, type: f.String },
        JWq0HijDM: { isNullable: !0, type: f.ResponsiveImage },
        krwcCFH4l: { isNullable: !0, type: f.String },
        L7mYFNkaN: { isNullable: !0, type: f.String },
        nextItemId: { isNullable: !0, type: f.String },
        nwXD2vqRx: { isNullable: !0, type: f.String },
        o_eCkRGhI: { isNullable: !0, type: f.Number },
        OlmgI5To1: { isNullable: !0, type: f.String },
        previousItemId: { isNullable: !0, type: f.String },
        QMTANccrL: { isNullable: !0, type: f.ResponsiveImage },
        QUP1Zg7Lw: { isNullable: !0, type: f.RichText },
        RQk3CgO8W: { isNullable: !0, type: f.String },
        sle6ZgyZz: { isNullable: !0, type: f.RichText },
        updatedAt: { isNullable: !0, type: f.Date },
        UrhFNntz4: { isNullable: !0, type: f.String },
        wPltJXMT5: { isNullable: !0, type: f.String },
        wPY3R_ody: { isNullable: !0, type: f.String },
        xFcMxNI8v: { isNullable: !0, type: f.String },
        yoJH68K3x: { isNullable: !0, type: f.RichText },
      }),
      (bt = [`id`]),
      (U = { type: 1 }),
      (W = [`previousItemId`]),
      (G = [`nextItemId`]),
      (K = [`id`, `OlmgI5To1`]),
      (q = [`OlmgI5To1`, `id`]),
      (J = { type: 0 }),
      (Y = [`L7mYFNkaN`]),
      (X = [`OlmgI5To1`]),
      (xt = [`b7MX7ABjm`]),
      (St = [`o_eCkRGhI`]),
      (Ct = [`wPY3R_ody`]),
      (wt = [`nwXD2vqRx`]),
      (Tt = [`D0EcEc7Nv`]),
      (Et = [`krwcCFH4l`]),
      (Dt = [`wPltJXMT5`]),
      (Ot = [`xFcMxNI8v`]),
      (kt = [`BuzYUWWBH`]),
      (At = [`QMTANccrL`]),
      (jt = [`JWq0HijDM`]),
      (Mt = [`QUP1Zg7Lw`]),
      (Nt = [`yoJH68K3x`]),
      (Pt = [`sle6ZgyZz`]),
      (Ft = [`F1DgsRXtO`]),
      (Z = [`RQk3CgO8W`]),
      (It = [`UrhFNntz4`]),
      (Lt = []),
      (Rt = (e) => {
        let t = Lt[e];
        if (t) return t().then((e) => e.default);
      }),
      (zt = gt({})),
      (Q = new ee()),
      ($ = {
        collectionByLocaleId: {
          default: new B({
            chunks: [
              new URL(
                `./F7BTwDYzI-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `1be35218-0006-4b89-a667-03179d686e9adefault`,
            indexes: [
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: bt,
                range: { from: 0, to: 313 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: W,
                range: { from: 313, to: 625 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: G,
                range: { from: 625, to: 933 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: K,
                range: { from: 933, to: 1568 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: q,
                range: { from: 1568, to: 2203 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Y,
                range: { from: 2203, to: 2863 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: X,
                range: { from: 2863, to: 3324 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: xt,
                range: { from: 3324, to: 3584 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: St,
                range: { from: 3584, to: 3844 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ct,
                range: { from: 3844, to: 4260 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: wt,
                range: { from: 4260, to: 4540 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Tt,
                range: { from: 4540, to: 5022 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Et,
                range: { from: 5022, to: 5398 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Dt,
                range: { from: 5398, to: 5845 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ot,
                range: { from: 5845, to: 7237 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: kt,
                range: { from: 7237, to: 13725 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: At,
                range: { from: 13725, to: 20100 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: jt,
                range: { from: 20100, to: 26455 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Mt,
                range: { from: 26455, to: 30760 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Nt,
                range: { from: 30760, to: 40280 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Pt,
                range: { from: 40280, to: 47860 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ft,
                range: { from: 47860, to: 48036 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Z,
                range: { from: 48036, to: 48356 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: It,
                range: { from: 48356, to: 48676 },
                url: new URL(
                  `./F7BTwDYzI-indexes-default-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
            ],
            resolveRichText: zt,
            resolveVectorSetItem: Rt,
            schema: H,
          }),
          QcuJV1_G9: new B({
            chunks: [
              new URL(
                `./F7BTwDYzI-chunk-QcuJV1_G9-0.framercms`,
                `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `1be35218-0006-4b89-a667-03179d686e9aQcuJV1_G9`,
            indexes: [
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: bt,
                range: { from: 0, to: 313 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: W,
                range: { from: 313, to: 625 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: G,
                range: { from: 625, to: 933 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: U,
                collectionSchema: H,
                fieldNames: K,
                range: { from: 933, to: 1568 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: q,
                range: { from: 1568, to: 2203 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Y,
                range: { from: 2203, to: 2944 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: X,
                range: { from: 2944, to: 3405 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: xt,
                range: { from: 3405, to: 3665 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: St,
                range: { from: 3665, to: 3925 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ct,
                range: { from: 3925, to: 4364 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: wt,
                range: { from: 4364, to: 4656 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Tt,
                range: { from: 4656, to: 5134 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Et,
                range: { from: 5134, to: 5575 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Dt,
                range: { from: 5575, to: 6061 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ot,
                range: { from: 6061, to: 7722 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: kt,
                range: { from: 7722, to: 14291 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: At,
                range: { from: 14291, to: 20751 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: jt,
                range: { from: 20751, to: 27171 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Mt,
                range: { from: 27171, to: 31904 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Nt,
                range: { from: 31904, to: 42128 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Pt,
                range: { from: 42128, to: 49912 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Ft,
                range: { from: 49912, to: 50088 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: Z,
                range: { from: 50088, to: 50408 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
              new z({
                collation: J,
                collectionSchema: H,
                fieldNames: It,
                range: { from: 50408, to: 50728 },
                url: new URL(
                  `./F7BTwDYzI-indexes-QcuJV1_G9-0.framercms`,
                  `https://framerusercontent.com/modules/WaSRhbdPInUzowSP1NrK/CHmuNLZ30lcS5G4aXNXF/F7BTwDYzI.js`
                ).href.replace(`/modules/`, `/cms/`),
              }),
            ],
            resolveRichText: zt,
            resolveVectorSetItem: Rt,
            schema: H,
          }),
        },
        displayName: `Trips`,
        id: `1be35218-0006-4b89-a667-03179d686e9a`,
      }),
      ne($, {
        L7mYFNkaN: { defaultValue: ``, title: `Name`, type: f.String },
        OlmgI5To1: { preventLocalization: !1, title: `Slug`, type: f.String },
        b7MX7ABjm: { defaultValue: 0, title: `Days`, type: f.Number },
        o_eCkRGhI: { defaultValue: 0, title: `Price`, type: f.Number },
        wPY3R_ody: { defaultValue: ``, title: `Group Size`, type: f.String },
        nwXD2vqRx: { defaultValue: ``, title: `Pace`, type: f.String },
        D0EcEc7Nv: { defaultValue: ``, title: `Season`, type: f.String },
        krwcCFH4l: { defaultValue: ``, title: `Next Departure`, type: f.String },
        wPltJXMT5: { defaultValue: ``, title: `Place`, type: f.String },
        xFcMxNI8v: { defaultValue: ``, displayTextArea: !0, title: `Summary`, type: f.String },
        BuzYUWWBH: { title: `Photo`, type: f.ResponsiveImage },
        QMTANccrL: { title: `Photo 2`, type: f.ResponsiveImage },
        JWq0HijDM: { title: `Photo 3`, type: f.ResponsiveImage },
        QUP1Zg7Lw: {
          defaultValue: `<p dir="auto"><br class="trailing-break"></p>`,
          title: `Overview`,
          type: f.RichText,
        },
        yoJH68K3x: {
          defaultValue: `<p dir="auto"><br class="trailing-break"></p>`,
          title: `Itinerary`,
          type: f.RichText,
        },
        sle6ZgyZz: {
          defaultValue: `<p dir="auto"><br class="trailing-break"></p>`,
          title: `Included`,
          type: f.RichText,
        },
        F1DgsRXtO: { defaultValue: !1, title: `Featured`, type: f.Boolean },
        RQk3CgO8W: {
          dataIdentifier: `local-module:collection/hJxcFKCHH:default`,
          title: `Destination`,
          type: f.CollectionReference,
        },
        UrhFNntz4: {
          dataIdentifier: `local-module:collection/mjvGhV1C3:default`,
          title: `Style`,
          type: f.CollectionReference,
        },
        createdAt: { title: `Created`, type: f.Date },
        updatedAt: { title: `Updated`, type: f.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/F7BTwDYzI:default`,
          title: `Previous`,
          type: f.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/F7BTwDYzI:default`,
          title: `Next`,
          type: f.CollectionReference,
        },
      }),
      (Bt = {}),
      (Vt = {
        async getSlugByRecordId(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `OlmgI5To1`, type: `Identifier` }],
              where: {
                left: { name: `id`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
            },
            t
          );
          return n?.OlmgI5To1;
        },
        async getRecordIdBySlug(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `id`, type: `Identifier` }],
              where: {
                left: { name: `OlmgI5To1`, type: `Identifier` },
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
      (Ht = {
        exports: {
          enumToDisplayNameFunctions: {
            type: `variable`,
            annotations: { framerContractVersion: `1` },
          },
          utils: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `data`,
            name: `data`,
            annotations: {
              framerSlug: `OlmgI5To1`,
              framerData: `true`,
              framerRecordIdKey: `id`,
              framerCollectionUtils: `1`,
              framerEnumToDisplayNameUtils: `2`,
              framerContractVersion: `1`,
              framerColorSyntax: `false`,
              framerCollectionId: `F7BTwDYzI`,
              framerAutoSizeImages: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { $ as a, Vt as i, Bt as n, Ut as r, Ht as t };
//# sourceMappingURL=F7BTwDYzI.BNrh1hkj.mjs.map
