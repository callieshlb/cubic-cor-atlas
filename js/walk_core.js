/* walk_core.js: the curves S(k,n) of cubic polynomials in the canonical coordinate t (double precision).
 * Browser: window.WalkCore. Node: module.exports.
 * f(z) = z^3 - 3a^2 z + 2a^3 + v, marked critical point a (preperiod k, period n), free critical point -a.
 * With y = f^{k-1}(a), y' = f^{k+n-1}(a):  k = 0: P = f^n(a) - a;  k = 1: P = y' + 2a;
 * k >= 2: P = y^2 + y y' + y'^2 - 3a^2.  Field: da/dt = P_v / Q, dv/dt = -P_a / Q; Q = 1 for k = 0, and for k >= 1
 * Q = P / (equation of S(k,n) alone): the factors of P on which a has a smaller preperiod or period (plan()).
 * Method and checks: runs/2026-12-09-cubic-cor-atlas/walk/REGISTRATION.md */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WalkCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
  function mu(n) { var m = 1; for (var p = 2; p <= n; p++) if (n % p === 0) { n /= p; if (n % p === 0) return 0; m = -m; } return m; }
  /* Q as a product of powers: psi[d] = exponent of P_{k,d} (d < n), phi[g] = exponent of f^g(a) - a */
  var PLANS = {};
  function plan(k, n) {
    var key = k + "," + n; if (PLANS[key]) return PLANS[key];
    var psi = [], phi = [], i; for (i = 0; i <= 8; i++) { psi.push(0); phi.push(0); }
    if (k > 0) for (var d = 1; d <= n; d++) if (n % d === 0) {
      var e = d === n ? 1 : -mu(n / d);            // S(k,n) alone = prod H_d^mu(n/d); Q = P_{k,n} / that
      if (d < n) psi[d] += e;
      if (k >= 2) phi[gcd(k - 1, d)] += d === n ? 1 : -e;
    }
    return (PLANS[key] = { psi: psi, phi: phi });
  }

  /* P, P_a, P_v, Q at (a, v): out = [P, Pa, Pv, Q] as 8 reals */
  function equation(k, n, ar, ai, vr, vi, out) {
    var c = 3 * (ar * ar - ai * ai), d = 6 * ar * ai;                          // 3a^2
    var zr = ar, zi = ai, dar = 1, dai = 0, dvr = 0, dvi = 0;
    var J = k === 0 ? n : k + n - 1, y = null, Qr = 1, Qi = 0, pl = plan(k, n), res = null;
    function mulQ(r, i, e) {
      for (; e > 0; e--) { var t = Qr * r - Qi * i; Qi = Qr * i + Qi * r; Qr = t; }
      for (; e < 0; e++) { var m = r * r + i * i, u = (Qr * r + Qi * i) / m; Qi = (Qi * r - Qr * i) / m; Qr = u; }
    }
    for (var j = 0; j <= J; j++) {
      if (k > 0 && j === k - 1) y = [zr, zi, dar, dai, dvr, dvi];
      if (k > 0 && j > 0 && j < k && pl.phi[j]) mulQ(zr - ar, zi - ai, pl.phi[j]);
      if (k > 0 && j >= k) {
        var e = j - k + 1, last = j === J;
        if (last || pl.psi[e]) {
          var Pr, Pi, Par, Pai, Pvr, Pvi;
          if (k === 1) { Pr = zr + 2 * ar; Pi = zi + 2 * ai; Par = dar + 2; Pai = dai; Pvr = dvr; Pvi = dvi; }
          else {
            var yr = y[0], yi = y[1], ur = 2 * yr + zr, ui = 2 * yi + zi, wr = 2 * zr + yr, wi = 2 * zi + yi;
            Pr = yr * yr - yi * yi + yr * zr - yi * zi + zr * zr - zi * zi - c;
            Pi = 2 * yr * yi + yr * zi + yi * zr + 2 * zr * zi - d;
            Par = ur * y[2] - ui * y[3] + wr * dar - wi * dai - 6 * ar; Pai = ur * y[3] + ui * y[2] + wr * dai + wi * dar - 6 * ai;
            Pvr = ur * y[4] - ui * y[5] + wr * dvr - wi * dvi; Pvi = ur * y[5] + ui * y[4] + wr * dvi + wi * dvr;
          }
          if (last) res = [Pr, Pi, Par, Pai, Pvr, Pvi];
          else mulQ(Pr, Pi, pl.psi[e]);
        }
      }
      if (j === J) break;
      // f(z) = (z - a)^2 (z + 2a) + v, f' = 3 (z - a)(z + a), f_a = -6a (z - a), f_v = 1: no cancellation at z = a
      var er = zr - ar, ei = zi - ai, pr = zr + ar, pi = zi + ai, mr = 3 * (er * pr - ei * pi), mi = 3 * (er * pi + ei * pr);
      var gr = -6 * (ar * er - ai * ei), gi = -6 * (ar * ei + ai * er), na = mr * dar - mi * dai + gr, ni = mr * dai + mi * dar + gi;
      var wv = mr * dvr - mi * dvi + 1; dvi = mr * dvi + mi * dvr; dvr = wv; dar = na; dai = ni;
      var sr = er * er - ei * ei, si = 2 * er * ei, hr = zr + 2 * ar, hi = zi + 2 * ai;
      zr = sr * hr - si * hi + vr; zi = sr * hi + si * hr + vi;
    }
    if (k === 0) res = [zr - ar, zi - ai, dar - 1, dai, dvr, dvi];
    for (j = 0; j < 6; j++) out[j] = res[j];
    out[6] = Qr; out[7] = Qi;
    return out;
  }
  var E = new Float64Array(8);
  /* the field times the complex number s: out = [a', v'] */
  function field(k, n, x, s, out) {
    equation(k, n, x[0], x[1], x[2], x[3], E);
    var sr = s[0], si = s[1];
    if (k > 0) { var m = E[6] * E[6] + E[7] * E[7]; var r = (s[0] * E[6] + s[1] * E[7]) / m; si = (s[1] * E[6] - s[0] * E[7]) / m; sr = r; }
    out[0] = E[4] * sr - E[5] * si; out[1] = E[4] * si + E[5] * sr;
    out[2] = -(E[2] * sr - E[3] * si); out[3] = -(E[2] * si + E[3] * sr);
    return out;
  }
  /* Newton steps back to the curve, in the weighted gradient direction */
  function project(k, n, x, steps) {
    for (var i = 0; i < steps; i++) {
      equation(k, n, x[0], x[1], x[2], x[3], E);
      var wa = 1 + Math.hypot(x[0], x[1]), wv = 1 + Math.hypot(x[2], x[3]);
      var m = Math.max(Math.hypot(E[2], E[3]) * wa, Math.hypot(E[4], E[5]) * wv);
      if (!(m > 0) || !isFinite(m)) return false;
      var p = E[0] / m, q = E[1] / m, g = E[2] * wa / m, h = E[3] * wa / m, b = E[4] * wv / m, c = E[5] * wv / m;
      var D = g * g + h * h + b * b + c * c;
      x[0] -= wa * (p * g + q * h) / D; x[1] -= wa * (q * g - p * h) / D;
      x[2] -= wv * (p * b + q * c) / D; x[3] -= wv * (q * b - p * c) / D;
    }
    return true;
  }
  var A = [[], [1 / 5], [3 / 40, 9 / 40], [44 / 45, -56 / 15, 32 / 9], [19372 / 6561, -25360 / 2187, 64448 / 6561, -212 / 729],
    [9017 / 3168, -355 / 33, 46732 / 5247, 49 / 176, -5103 / 18656], [35 / 384, 0, 500 / 1113, 125 / 192, -2187 / 6784, 11 / 84]];
  var B4 = [71 / 57600, 0, -71 / 16695, 71 / 1920, -17253 / 339200, 22 / 525, -1 / 40];
  /* One stage: y is moved onto the curve along the fixed direction N (Newton), then the field at y goes to out.
   * Off the curve the field is steep (the sheets of P = 0 lie close together for large |a|), so it is only used on it.
   * Returns the relative size of the first correction, or Infinity. */
  function stage(k, n, y, N, T, out) {
    var first = -1;
    for (var i = 0; i < 12; i++) {
      equation(k, n, y[0], y[1], y[2], y[3], E);
      var dr = E[2] * N[0] - E[3] * N[1] + E[4] * N[2] - E[5] * N[3], di = E[2] * N[1] + E[3] * N[0] + E[4] * N[3] + E[5] * N[2];
      var m = Math.max(Math.abs(dr), Math.abs(di)); dr /= m; di /= m; var q = (dr * dr + di * di) * m;
      var lr = (E[0] * dr + E[1] * di) / q, li = (E[1] * dr - E[0] * di) / q, c = Math.hypot(lr, li);
      if (!isFinite(c)) return Infinity;
      y[0] -= lr * N[0] - li * N[1]; y[1] -= lr * N[1] + li * N[0]; y[2] -= lr * N[2] - li * N[3]; y[3] -= lr * N[3] + li * N[2];
      if (first < 0) first = c;
      if (c < 1e-9) break;                                        // the next correction would be about c^2
    }
    if (i === 12) return Infinity;
    var sr = T[0], si = T[1];
    if (k > 0) { m = E[6] * E[6] + E[7] * E[7]; sr = (T[0] * E[6] + T[1] * E[7]) / m; si = (T[1] * E[6] - T[0] * E[7]) / m; }
    out[0] = E[4] * sr - E[5] * si; out[1] = E[4] * si + E[5] * sr; out[2] = -(E[2] * sr - E[3] * si); out[3] = -(E[2] * si + E[3] * sr);
    return first;
  }
  /* the direction N = weighted conjugate gradient at the point of the last evaluation, of weighted length 1 */
  function normal(x) {
    var wa = 1 + Math.hypot(x[0], x[1]), wv = 1 + Math.hypot(x[2], x[3]), g = [E[2] * wa, -E[3] * wa, E[4] * wv, -E[5] * wv];
    var m = Math.max(Math.abs(g[0]), Math.abs(g[1]), Math.abs(g[2]), Math.abs(g[3])); g = g.map(function (u) { return u / m; });
    var l = Math.hypot(g[0], g[1], g[2], g[3]); return [g[0] * wa / l, g[1] * wa / l, g[2] * wv / l, g[3] * wv / l];
  }
  /* from x0 = [Re a, Im a, Re v, Im v] along the segment 0 -> T in the t-plane: Dormand-Prince in the local chart
   * "curve as a graph over its tangent line", one chart per step.  Returns {x, ok, steps, amax} */
  function walk(k, n, x0, T, opts) {
    opts = opts || {};
    var tol = opts.tol || 1e-11, max = opts.max || 4000, x = x0.slice(0, 4), s = 0, K = [], i, j, q, steps = 0, amax = 0, N, bad;
    if (!(Math.hypot(T[0], T[1]) > 0)) return { x: x, ok: true, steps: 0, amax: 0 };
    for (i = 0; i < 7; i++) K.push([0, 0, 0, 0]);
    field(k, n, x, T, K[0]); N = normal(x);
    var rate = Math.hypot(K[0][0], K[0][1]) / (1 + Math.hypot(x[0], x[1])) + Math.hypot(K[0][2], K[0][3]) / (1 + Math.hypot(x[2], x[3]));
    var h = Math.min(1, 0.02 / (rate + 1e-300));
    while (s < 1 && steps < max) {
      steps++;
      if (s + h > 1) h = 1 - s;
      var y = x, c = 0; bad = false;
      for (i = 1; i < 7 && !bad; i++) {
        y = x.slice();
        for (j = 0; j < i; j++) if (A[i][j]) for (q = 0; q < 4; q++) y[q] += h * A[i][j] * K[j][q];
        c = stage(k, n, y, N, T, K[i]); if (!(c < 0.1)) bad = true;
      }
      var e = Infinity;
      if (!bad) {
        var er = [0, 0, 0, 0], wa = 1 + Math.hypot(y[0], y[1]), wv = 1 + Math.hypot(y[2], y[3]);
        for (i = 0; i < 7; i++) for (q = 0; q < 4; q++) er[q] += h * B4[i] * K[i][q];
        // only the part along the curve counts: take out the component along N
        var ga = 1 / (wa * wa), gv = 1 / (wv * wv), nn = (N[0] * N[0] + N[1] * N[1]) * ga + (N[2] * N[2] + N[3] * N[3]) * gv;
        var pr = ((er[0] * N[0] + er[1] * N[1]) * ga + (er[2] * N[2] + er[3] * N[3]) * gv) / nn, pi = ((er[1] * N[0] - er[0] * N[1]) * ga + (er[3] * N[2] - er[2] * N[3]) * gv) / nn;
        er[0] -= pr * N[0] - pi * N[1]; er[1] -= pr * N[1] + pi * N[0]; er[2] -= pr * N[2] - pi * N[3]; er[3] -= pr * N[3] + pi * N[2];
        e = Math.max(Math.hypot(er[0], er[1]) / wa, Math.hypot(er[2], er[3]) / wv) / tol;
      }
      if (e <= 1) {
        s += h; x = y; amax = Math.max(amax, Math.hypot(x[0], x[1]));
        for (q = 0; q < 4; q++) K[0][q] = K[6][q];
        N = normal(x);                                            // E still holds the gradient at x
      }
      if (!isFinite(e)) h *= 0.25; else h *= Math.min(4, Math.max(0.2, 0.9 * Math.pow(Math.max(e, 1e-10), -0.2)));
      if (!(h > 1e-16)) return { x: x, ok: false, steps: steps, amax: amax };
      if (1 - s < 1e-15) s = 1;
    }
    return { x: x, ok: s >= 1, steps: steps, amax: amax };
  }
  /* the map at x: 8 complex coefficients as CubicCore.orbitFate wants them, and the marked attracting points */
  function coefs(x) {
    var a2r = x[0] * x[0] - x[1] * x[1], a2i = 2 * x[0] * x[1], a3r = a2r * x[0] - a2i * x[1], a3i = a2r * x[1] + a2i * x[0];
    return [[2 * a3r + x[2], 2 * a3i + x[3]], [-3 * a2r, -3 * a2i], [0, 0], [1, 0], [1, 0], [0, 0], [0, 0], [0, 0]];
  }
  function f(x, z) {
    var er = z[0] - x[0], ei = z[1] - x[1], sr = er * er - ei * ei, si = 2 * er * ei, hr = z[0] + 2 * x[0], hi = z[1] + 2 * x[1];
    return [sr * hr - si * hi + x[2], sr * hi + si * hr + x[3]];
  }
  function orbit(x, z, N) { var o = [z.slice()]; for (var i = 0; i < N; i++) { z = f(x, z); o.push(z); } return o; }
  function hom(z) { var m = Math.sqrt(1 + z[0] * z[0] + z[1] * z[1]); return [[z[0] / m, z[1] / m], [1 / m, 0]]; }
  /* infinity (base 0), and for k = 0 the cycle a, f(a), ... (base 1), in the form of CubicCore.cyclePoints */
  function cyclePts(k, n, x) {
    var out = [{ pt: [[1, 0], [0, 0]], cyc: 0, i: 0, pos: 0, n: 1, base: 0, g: 0, entry: 0 }];
    if (k === 0) orbit(x, [x[0], x[1]], n - 1).forEach(function (z, j) {
      out.push({ pt: hom(z), cyc: 1, i: j + 1, pos: j, n: n, base: 1, g: j + 1, entry: 1 + ((j - 1) % n + n) % n });
    });
    return out;
  }
  function fate(C, k, n, x, z, opts) {
    var cp = cyclePts(k, n, x), co = C.normalizeCoefs(coefs(x));
    return C.fate(null, null, null, hom(z), { coefs: co, cyclePts: cp, th: C.thresholds(cp, opts.delta), K: opts.K, delta: opts.delta, tolP: opts.tolP });
  }
  /* exact type of the marked critical point, read off the orbit: {k, n, err} with the least k + n whose error is below eps */
  function orbitType(x, N, eps) {
    var o = orbit(x, [x[0], x[1]], N), sz = 1 + Math.max.apply(null, o.map(function (z) { return Math.hypot(z[0], z[1]); }));
    for (var s = 1; s <= N; s++) for (var k = 0; k < s; k++) {
      var e = Math.hypot(o[s][0] - o[k][0], o[s][1] - o[k][1]) / sz;
      if (e < eps) return { k: k, n: s - k, err: e };
    }
    return null;
  }
  return { equation: equation, field: field, project: project, walk: walk, coefs: coefs, f: f, orbit: orbit, hom: hom,
    cyclePts: cyclePts, fate: fate, orbitType: orbitType, plan: plan };
});
