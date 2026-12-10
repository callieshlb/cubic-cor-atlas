/* Cubic PCF COR atlas: pure logic of the curve viewer (no DOM).
 * Browser: window.CubicCore. Node: module.exports.
 *
 * Complex numbers are [re, im] pairs (double precision). Points of the sphere are homogeneous
 * pairs Z = [z1, z2] of complex numbers, z = z1 / z2 (z2 = 0 is infinity), kept at unit norm.
 * A member's map is (z1 : z2) -> (N(z1, z2) : D(z1, z2)) with
 *   N(z1, z2) = sum_k a_k z1^k z2^(3-k),  a_k = N[k](t)  (and the same for D with b_k = D[k](t)).
 *
 * Chordal distance used everywhere (here, in the shader, and to be used by any reimplementation):
 *   chordal(Z, W) = |z1 w2 - z2 w1| / (|Z| |W|),   |Z| = sqrt(|z1|^2 + |z2|^2).
 * It lies in [0, 1]; it is half the usual chordal distance 2|z - w| / sqrt((1+|z|^2)(1+|w|^2)).
 *
 * Colouring rule (REGISTRATION section 3), implemented by fate():
 *   marked attracting cycles = cycles of the member's map on marked points that contain a marked
 *   critical point, numbered 0, 1, 2 in the order of their least marked index.
 *   For k = 0, 1, ..., K: if chordal(Z_k, p) < eps1 for a point p of a marked attracting cycle
 *   (tested in cycle order, then in order of marked index), the fate is that cycle, with k.
 *   Otherwise, if k < K, Z_{k+1} = f(Z_k). (So the start point itself is tested, and f is applied
 *   K times.) After that, with Z = Z_K: if chordal(Z, f^p(Z)) < eps2 for some p in {1, 2, 3},
 *   the fate is "other", else "none". If an iterate degenerates (N = D = 0, possible only where the
 *   degree drops) the fate is "none" at once.
 * Before iterating, the 8 coefficients at t are divided by the largest modulus among them
 * (projectively nothing changes; the shader does the same).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CubicCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var CPU = { K: 500, eps1: 1e-6, eps2: 1e-6 };     // CPU reference (double precision)
  var SHADER = { K: 200, eps1: 1e-3, eps2: 1e-3 };  // shader values (single precision)

  /* ---------- complex arithmetic ---------- */
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function csub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cmul(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cabs(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1]); }
  function cscale(a, s) { return [a[0] * s, a[1] * s]; }
  function cdiv(a, b) {
    var d = b[0] * b[0] + b[1] * b[1];
    return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
  }

  /* Horner, real coefficients in increasing powers of t, complex t. */
  function evalPoly(coeffs, t) {
    var re = 0, im = 0;
    for (var i = coeffs.length - 1; i >= 0; i--) {
      var nr = re * t[0] - im * t[1] + coeffs[i];
      im = re * t[1] + im * t[0];
      re = nr;
    }
    return [re, im];
  }

  /* The 8 coefficients [a0, a1, a2, a3, b0, b1, b2, b3] at t (not normalised). */
  function coeffsAt(member, t) {
    var out = [];
    for (var k = 0; k < 4; k++) out.push(evalPoly(member.N[k], t));
    for (k = 0; k < 4; k++) out.push(evalPoly(member.D[k], t));
    return out;
  }

  /* Divide the 8 coefficients by the largest modulus (returns a new list; unchanged if all zero). */
  function normalizeCoefs(c) {
    var m = 0;
    for (var i = 0; i < 8; i++) m = Math.max(m, Math.abs(c[i][0]), Math.abs(c[i][1]));
    if (!(m > 0) || !isFinite(m)) return c.slice();
    var s = 1 / m;
    return c.map(function (x) { return [x[0] * s, x[1] * s]; });
  }

  function normalize(Z) {
    var n = Math.sqrt(Z[0][0] * Z[0][0] + Z[0][1] * Z[0][1] + Z[1][0] * Z[1][0] + Z[1][1] * Z[1][1]);
    if (!(n > 0) || !isFinite(n)) return null;
    return [[Z[0][0] / n, Z[0][1] / n], [Z[1][0] / n, Z[1][1] / n]];
  }

  /* homogeneous cubic forms at (z1, z2) */
  function forms(coefs, Z) {
    var z1 = Z[0], z2 = Z[1];
    var z1s = cmul(z1, z1), z2s = cmul(z2, z2);
    var m = [cmul(z2s, z2), cmul(z1, z2s), cmul(z1s, z2), cmul(z1s, z1)];   // z1^k z2^(3-k)
    var n = [0, 0], d = [0, 0];
    for (var k = 0; k < 4; k++) {
      n = cadd(n, cmul(coefs[k], m[k]));
      d = cadd(d, cmul(coefs[4 + k], m[k]));
    }
    return [n, d];
  }

  /* One step (z1 : z2) -> (N : D), normalised to unit norm; null if N = D = 0. */
  function step(coefs, Z) { return normalize(forms(coefs, Z)); }

  function chordal(Z, W) {
    var x = csub(cmul(Z[0], W[1]), cmul(Z[1], W[0]));
    var nz = Math.sqrt(Z[0][0] * Z[0][0] + Z[0][1] * Z[0][1] + Z[1][0] * Z[1][0] + Z[1][1] * Z[1][1]);
    var nw = Math.sqrt(W[0][0] * W[0][0] + W[0][1] * W[0][1] + W[1][0] * W[1][0] + W[1][1] * W[1][1]);
    return cabs(x) / (nz * nw);
  }

  /* A position {num, den} | {inf: true} at t, as a normalised homogeneous point (null if 0/0). */
  function ratPoint(r, t) {
    if (!r || r.inf) return [[1, 0], [0, 0]];
    return normalize([evalPoly(r.num, t), evalPoly(r.den, t)]);
  }
  function markedPoints(cls, t) { return cls.marked.map(function (m) { return ratPoint(m.pos, t); }); }
  function freeCritical(cls, t) { return ratPoint(cls.w, t); }

  /* Affine value of a homogeneous point: [re, im], or null at infinity. */
  function affine(Z) {
    if (!Z) return null;
    if (cabs(Z[1]) <= 1e-300 || cabs(Z[1]) < 1e-14 * cabs(Z[0])) return null;
    return cdiv(Z[0], Z[1]);
  }

  /* Marked attracting cycles of a member: cycles of map containing a marked critical point,
   * ordered by least marked index. Returns {cycles: [[...]], cycleOf: [index or -1 per marked]}. */
  function markedCycles(member, cls) {
    var mp = member.map, n = mp.length, seen = {}, out = [];
    for (var s = 0; s < n; s++) {
      var path = [], x = s;
      while (path.indexOf(x) < 0) { path.push(x); x = mp[x]; }
      var cyc = path.slice(path.indexOf(x));
      var key = Math.min.apply(null, cyc);
      if (seen[key]) continue;
      seen[key] = true;
      if (cyc.some(function (i) { return cls.marked[i].critical; })) out.push(cyc);
    }
    out.sort(function (a, b) { return Math.min.apply(null, a) - Math.min.apply(null, b); });
    var cycleOf = [];
    for (var i = 0; i < n; i++) cycleOf.push(-1);
    out.forEach(function (c, j) { c.forEach(function (i) { cycleOf[i] = j; }); });
    return { cycles: out, cycleOf: cycleOf };
  }

  /* Fate of Zstart under the member's map at t. opts {K, eps1, eps2}; defaults: CPU reference.
   * Optional opts.coefs (8 complex, already normalised) and opts.cyclePts (list of {pt, cyc})
   * to skip recomputation. Returns {kind: 'cycle'|'other'|'none', index, k}. */
  function fate(member, cls, t, Zstart, opts) {
    opts = opts || {};
    var K = opts.K !== undefined ? opts.K : CPU.K;
    var e1 = opts.eps1 !== undefined ? opts.eps1 : CPU.eps1;
    var e2 = opts.eps2 !== undefined ? opts.eps2 : CPU.eps2;
    var coefs = opts.coefs || normalizeCoefs(coeffsAt(member, t));
    var cp = opts.cyclePts || cyclePoints(member, cls, t);
    var Z = Zstart ? normalize(Zstart) : null;
    if (!Z) return { kind: "none", index: -1, k: 0 };
    for (var k = 0; k <= K; k++) {
      for (var j = 0; j < cp.length; j++) {
        if (cp[j].pt && chordal(Z, cp[j].pt) < e1) return { kind: "cycle", index: cp[j].cyc, k: k };
      }
      if (k < K) {
        Z = step(coefs, Z);
        if (!Z) return { kind: "none", index: -1, k: k + 1 };
      }
    }
    var W = Z;
    for (var p = 1; p <= 3; p++) {
      W = step(coefs, W);
      if (!W) return { kind: "none", index: -1, k: K };
      if (chordal(Z, W) < e2) return { kind: "other", index: -1, k: K };
    }
    return { kind: "none", index: -1, k: K };
  }

  /* Points of the marked attracting cycles at t, in cycle order then marked order. */
  function cyclePoints(member, cls, t) {
    var mc = markedCycles(member, cls), pts = markedPoints(cls, t), out = [];
    mc.cycles.forEach(function (c, j) {
      c.slice().sort(function (a, b) { return a - b; }).forEach(function (i) { out.push({ pt: pts[i], cyc: j, i: i }); });
    });
    return out;
  }

  function paramFate(member, cls, t, opts) {
    return fate(member, cls, t, freeCritical(cls, t), opts);
  }

  /* Integer code of a fate (used by the GPU self-check): none 0, other 1, cycle j -> 2 + j. */
  function fateCode(f) { return f.kind === "none" ? 0 : f.kind === "other" ? 1 : 2 + f.index; }

  /* Maximum degree in t over a list of classes: {nd, pos, marked}. */
  function maxDegrees(classes) {
    var deg = function (p) { var d = p.length - 1; while (d > 0 && p[d] === 0) d--; return d; };
    var r = { nd: 0, pos: 0, marked: 0 };
    var rat = function (q) { if (q && !q.inf) r.pos = Math.max(r.pos, deg(q.num), deg(q.den)); };
    classes.forEach(function (c) {
      r.marked = Math.max(r.marked, c.marked.length);
      c.marked.forEach(function (m) { rat(m.pos); });
      rat(c.w);
      c.members.forEach(function (m) {
        m.N.concat(m.D).forEach(function (p) { r.nd = Math.max(r.nd, deg(p)); });
      });
    });
    return r;
  }

  return {
    CPU: CPU, SHADER: SHADER,
    cadd: cadd, csub: csub, cmul: cmul, cdiv: cdiv, cabs: cabs, cscale: cscale,
    evalPoly: evalPoly, coeffsAt: coeffsAt, normalizeCoefs: normalizeCoefs, normalize: normalize,
    forms: forms, step: step, chordal: chordal, ratPoint: ratPoint, markedPoints: markedPoints,
    freeCritical: freeCritical, affine: affine, markedCycles: markedCycles, cyclePoints: cyclePoints,
    fate: fate, paramFate: paramFate, fateCode: fateCode, maxDegrees: maxDegrees
  };
});
