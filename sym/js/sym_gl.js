/* Drawing of the ten symmetric curves (S1, S2, S3, E1, E2, V1, V1b, V2, V2b, V3) with the look of the main cubic viewer, and of the
 * C2 family (spec, kind "N": curves in the odd surfaces, no capture step, only step 2 and 3, symmetries z and -z).
 * window.SymGL (browser, needs CubicCore) / module.exports (node). RAW: not yet independently verified.
 *
 * One rule in two programs: a WebGL fragment shader (fragSource) and the same operations in JavaScript (makeKernel), in double
 * precision (fallback without WebGL, and deep zooms) or in single precision (Math.fround after every operation: tests).
 *
 * Map: (z1 : z2) -> (sum a_k z1^k z2^(3-k) : sum b_k z1^k z2^(3-k)), 8 coefficients divided by the largest, points of unit norm.
 * Distance: chordal, |z1 w2 - z2 w1|. G = the symmetries of the curve; every free critical point is s(c), s in G, and f s = phi(s) f.
 * 1. Capture by a critical fixed point present on the whole curve (S1, S3: infinity; E1, E2: +1, -1): d < th. With s = C^(1/(e-1)),
 *    d' = C d^e near it, th = 1e-3 min(1, 1/s); smooth time k - log_e(max(1, ln(s d) / ln(s th))).
 * 2. Else the orbit runs to K, or until it is back within 1e-6 of an iterate saved at a power of two. Candidate: the least m <= 24 with
 *    dist(f^m Z, Z) < 1e-4 (V pages, parameter plane: dist(f^m Z, s Z) with s = t phi^-m(t) for some t, which gives the least period among the
 *    four critical orbits from one orbit). Near the edge of a component m can be a multiple of the period, so Newton steps for s^-1 f^m move
 *    Z to the cycle point A, and the period p is the least number <= m that closes A up to 1e-5 (m if none does). It gives the hue.
 * 3. Smooth convergence time (brightness only), in the quotient by G: q = least with f^q(A) in G A; a* = the
 *    point of the cycle nearest to the critical points; d_k = min over s in G of dist(Z_k, s a*)
 *    at the times k = 0, q, 2q, ... of the right residue class. At the last crossing of delta = 1e-3:
 *    ts = k - q ln(delta / d_k) / ln(d_(k-q) / d_k); the ratio d_k / d_(k-q) tends to |multiplier of s^-1 f^q|.
 * Codes: 0 undecided, 1..24 period, 32 to infinity, 33 to +1, 34 to -1. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("../../js/cubic_core.js"));
  else root.SymGL = factory(root.CubicCore);
})(typeof self !== "undefined" ? self : this, function (C) {
  "use strict";
  var DELTA = C.VIEW.delta, TOLP = C.VIEW.tolP, PMAX = C.PERIOD_MAX, KMAX = C.ITER.max, TAU2 = 1e-12, CAND = 1e-4, NEWTON = 4, OM = [-0.5, Math.sqrt(3) / 2];
  var IDS = ["S1", "S2", "S3", "E1", "E2", "V1", "V1b", "V2", "V2b", "V3"];
  /* group: symmetries as [name, code]; phiInv on the V pages; caps: fixed critical points [z1, z2, e, code] */
  var U = { V1: 0, V2: 1, V3: 2, V1b: 3, V2b: 4 }, PHI = { V1: [0, 1, 2, 3], V1b: [0, 1, 2, 3], V2: [0, 2, 1, 3], V2b: [0, 2, 1, 3], V3: [0, 2, 3, 1] };
  function kindOf(id) { return id.charAt(0); }
  function nSym(id) { return kindOf(id) === "V" ? 4 : id === "S2" || id === "S3" ? 3 : 2; }
  function caps(id) { return id === "S1" ? [[1, 0, 3, 32]] : id === "S3" ? [[1, 0, 2, 32]] : kindOf(id) === "E" ? [[1, 1, 2, 33], [-1, 1, 2, 34]] : []; }
  /* V pages: for the residue r of p modulo the order of phi, the list of s = t phi^-p(t) */
  function phiSets(id) {
    var ph = PHI[id], out = [], b = [0, 1, 2, 3], n = 0;
    do {
      var S = [];
      for (var t = 0; t < 4; t++) if (S.indexOf(t ^ b[t]) < 0) S.push(t ^ b[t]);
      out.push(S.sort()); b = b.map(function (x) { return ph[x]; }); n++;
    } while (b.join() !== "0,1,2,3" && n < 6);
    return out;
  }

  /* ---------- hues: CubicCore's palette. 0 (blue): infinity, or +1 on the E pages; periods 1..7: entries 1..7; -1: entry 8; longer periods grey ---------- */
  function hueOf(id, code) {
    if (code === 34) return C.PALETTE[8];
    if (code === 33 || (code === 32 && kindOf(id) === "S")) return C.PALETTE[0];
    if (code === 32) return C.PALETTE[1];                         // E1: infinity attracting, a fixed point (period 1)
    if (code >= 1 && code <= 7) return C.PALETTE[code];
    return [C.GREY_OTHER, C.GREY_OTHER, C.GREY_OTHER];
  }
  /* shading: CubicCore.shadeT; for the cycles of step 2 the rings fade out as 1 / (1 + (t / FADE)^2), since t grows without bound at the edge of a component */
  var FADE = 24;
  function colourOf(id, code, ts, bands) {
    if (!code) return C.UNDECIDED.slice();
    var h = hueOf(id, code), t = Math.max(ts, 0), S = C.SHADE, B = C.BANDS;
    if (code >= 32 || bands === false) return C.shadeT(h, t, bands !== false);
    var s = Math.max(S.floor, Math.min(1, 1 - S.a * Math.log(1 + t) / Math.log(S.logBase))) * (B.c0 + B.c1 * Math.cos(B.w * t) / (1 + t * t / (FADE * FADE)));
    return h.map(function (x) { return x * s + S.grey * (1 - s); });
  }

  /* ---------- the JavaScript copy; R = the rounding after every operation ---------- */
  function makeKernel(id, R, tolP, spec) {   // tolP: both closing distances; only the canary of the tests changes it; spec: a C2 family (below)
    var K0 = spec ? "N" : kindOf(id), NS = spec ? 2 : nSym(id), CAP = spec ? [] : caps(id), sets = K0 === "V" ? phiSets(id) : null, o0 = R(OM[0]), o1 = R(OM[1]), del = R(DELTA), tol2 = R(R(tolP || TOLP) * R(tolP || TOLP)), cand2 = R(R(tolP || CAND) * R(tolP || CAND)), tau2 = R(TAU2), third = R(1 / 3);
    var sqrt = function (x) { return R(Math.sqrt(x)); }, log = function (x) { return R(Math.log(x)); };
    function cm(a, b) { return [R(R(a[0] * b[0]) - R(a[1] * b[1])), R(R(a[0] * b[1]) + R(a[1] * b[0]))]; }
    /* (z + a)(z + b), a and b real, with one factor z.im (compilers turn a b + a c into a (b + c)) */
    function shp(z, a, b) { var u = R(z[0] + a), v = R(z[0] + b); return [R(R(u * v) - R(z[1] * z[1])), R(z[1] * R(u + v))]; }
    /* ln(a / b) for a > b > 0; by the series of artanh for a < 2 b, where a graphics processor's log is not accurate enough */
    function lnq(a, b) {
      if (!(a < R(2 * b))) return log(R(a / b));
      var r = R(R(a - b) / R(a + b)), t = R(r * r);
      return R(R(2 * r) * R(1 + R(t * R(third + R(t * R(R(0.2) + R(t * R(R(1 / 7) + R(t * R(1 / 9))))))))));
    }
    function add(a, b) { return [R(a[0] + b[0]), R(a[1] + b[1])]; }
    function sub(a, b) { return [R(a[0] - b[0]), R(a[1] - b[1])]; }
    function sc(s, a) { return [R(s * a[0]), R(s * a[1])]; }
    function n2(a) { return R(R(a[0] * a[0]) + R(a[1] * a[1])); }
    function cdiv(a, b) { var d = n2(b); return [R(R(R(a[0] * b[0]) + R(a[1] * b[1])) / d), R(R(R(a[1] * b[0]) - R(a[0] * b[1])) / d)]; }
    function csqrt(z) {
      var s = sqrt(R(0.5 * R(sqrt(n2(z)) + Math.abs(z[0]))));
      if (!(s > 0)) return [0, 0];
      var h = R(z[1] / R(2 * s));
      return z[0] >= 0 ? [s, h] : (z[1] >= 0 ? [h, s] : [R(-h), R(-s)]);
    }
    /* principal cube root: z^(1/4) z^(1/16) z^(1/64), then Newton */
    function ccbrt(z) {
      if (!(n2(z) > 0)) return [0, 0];
      var a = csqrt(csqrt(z)), b = csqrt(csqrt(a)), c = csqrt(csqrt(b)), x = cm(cm(a, b), c);
      for (var i = 0; i < 4; i++) x = sc(third, add(sc(2, x), cdiv(z, cm(x, x))));
      return x;
    }
    function bigRoot(b, q) { var p = add(b, q), m = sub(b, q); return n2(p) >= n2(m) ? p : m; }
    function aV12(j) {   // a^2 - j a + 3 - j = 0, the root of smaller modulus
      var q = csqrt(shp(j, 6, -2));
      return cdiv([R(3 - j[0]), R(-j[1])], sc(0.5, bigRoot(j, q)));
    }
    function aV3(j) {   // a^3 - j a^2 - 9 a + j = 0
      var j3 = sc(third, j), s2 = cm(j3, j3), P = [R(-3 - s2[0]), R(-s2[1])], h = add(cm(s2, j3), j);   // a = j/3 + t, t^3 + 3 P t - 2 h = 0
      var q = csqrt(add(cm(h, h), cm(cm(P, P), P))), t = ccbrt(bigRoot(h, q)), a = add(j3, sub(t, cdiv(P, t)));
      for (var i = 0; i < 2; i++) {
        var a2 = cm(a, a), v = add(sub(cm(a2, sub(a, j)), sc(9, a)), j), d = sub([R(R(3 * a2[0]) - 9), R(3 * a2[1])], sc(2, cm(j, a)));
        if (n2(d) > R(1e-6)) a = sub(a, cdiv(v, d));
      }
      return a;
    }
    var Q0 = [0, 0], Q1 = [1, 0], ONE = [0];
    /* the auxiliary number of a parameter: c on E1, E2, a on the V pages (null on the S pages) */
    /* C2 family: a rational function [num, den] of t, coefficients [re, im] from the constant term up */
    function ev(P, t) {
      var h = function (cs) { var r = [0, 0]; for (var i = cs.length - 1; i >= 0; i--) r = add(cm(r, t), [R(cs[i][0]), R(cs[i][1])]); return r; };
      return cdiv(h(P[0]), h(P[1]));
    }
    function auxOf(p) {
      if (spec) {   // [v, C]; form rS: r, S with D = sqrt(S), y = r D, v = (1 + y)/(1 - y), C = (3 + D)/(1 - D)
        var A = ev(spec.P, p), B = ev(spec.Q, p);
        if (spec.form === "rS") { var Dd = csqrt(B), y = cm(A, Dd); A = cdiv([R(1 + y[0]), y[1]], [R(1 - y[0]), R(-y[1])]); B = cdiv([R(3 + Dd[0]), Dd[1]], [R(1 - Dd[0]), R(-Dd[1])]); }
        return [A, B];
      }
      if (id === "E1") { var b1 = [R(R(2 * p[0]) - 6), R(2 * p[1])], c0 = [R(R(2 * p[0]) - 3), R(2 * p[1])]; return cdiv(c0, sc(0.5, bigRoot(b1, csqrt(sub(cm(b1, b1), sc(4, c0)))))); }
      if (id === "E2") { var b2 = [R(p[0] - 3), p[1]]; return cdiv([2, 0], bigRoot(b2, csqrt(sub(cm(b2, b2), sc(4, p))))); }
      if (id === "V3") return aV3(p);
      if (id === "V1b") return aV3(csqrt(p));
      return K0 === "V" ? aV12(p) : null;
    }
    /* {co: 8 coefficients, s: C^(1/(e-1)) of the captures, inf: infinity attracts} */
    function mapOf(p, x) {
      var a, s = 1, inf = 0;
      if (spec) {   // type I: v z((C-1)z^2 + C + 3)/(2(Cz^2 + 1)); type II: its reciprocal
        var vv = x[0], Cc = x[1], n1 = cm(vv, [R(Cc[0] + 3), Cc[1]]), n3 = cm(vv, [R(Cc[0] - 1), Cc[1]]), d2 = sc(2, Cc);
        a = spec.type === "I" ? [Q0, n1, Q0, n3, [2, 0], Q0, d2, Q0] : [[2, 0], Q0, d2, Q0, Q0, n1, Q0, n3];
      }
      else if (id === "S1") { a = [Q0, sc(-3, p), Q0, p, Q1, Q0, Q0, Q0]; s = R(1 / sqrt(sqrt(n2(p)))); }
      else if (id === "S2") { a = [Q1, Q0, Q0, p, Q0, Q0, Q1, Q0]; inf = n2(p) > 1 ? 1 : 0; }
      else if (id === "S3") { a = [p, Q0, Q0, Q1, Q0, Q1, Q0, Q0]; s = Math.max(1, sqrt(n2(p))); }
      else if (id === "E1") {
        a = [Q0, [R(x[0] + 3), x[1]], Q0, [R(x[0] - 1), x[1]], [2, 0], Q0, sc(2, x), Q0];
        s = sqrt(R(n2([R(x[0] - 3), x[1]]) / n2([R(x[0] + 1), x[1]]))); inf = R(4 * n2(x)) < n2([R(x[0] - 1), x[1]]) ? 1 : 0;
      } else if (id === "E2") {
        a = [[R(1 - x[0]), R(-x[1])], Q0, [R(R(3 * x[0]) + 1), R(3 * x[1])], Q0, Q0, [2, 0], Q0, sc(2, x)];
        s = sqrt(R(n2([R(1 - R(3 * x[0])), R(3 * x[1])]) / n2([R(x[0] + 1), x[1]])));
      } else {
        var nx = R(-x[0]), ny = R(-x[1]);
        a = [[Q0, x, Q0, Q1, Q1, Q0, x, Q0], [Q1, x, x, Q1, [-1, 0], x, [nx, ny], Q1], [[0, 1], [ny, x[0]], [ny, x[0]], [0, 1], [-1, 0], x, [nx, ny], Q1],
          [[-1, 0], Q0, [nx, ny], Q0, Q0, x, Q0, Q1], [[-1, 0], [nx, ny], [nx, ny], [-1, 0], [-1, 0], x, [nx, ny], Q1]][U[id]];
      }
      var m = 0, i;
      for (i = 0; i < 8; i++) m = Math.max(m, Math.abs(a[i][0]), Math.abs(a[i][1]));
      var co = new Float64Array(16);
      for (i = 0; i < 8; i++) { co[2 * i] = R(a[i][0] / m); co[2 * i + 1] = R(a[i][1] / m); }
      return { co: co, s: s, inf: inf, ok: m > 0 && m < 1e30 };
    }
    /* one free critical point, homogeneous, unit norm */
    function critOf(p, x) {
      var z = Q1, w = Q1;
      if (spec) { if (spec.free !== "pm1") { z = csqrt([R(x[1][0] + 3), x[1][1]]); w = csqrt(shp(x[1], 0, -1)); } }   // q^2 = (C+3)/(C(C-1)), or the pair +-1
      else if (id === "S2") z = ccbrt(cdiv([2, 0], p));
      else if (id === "S3") z = ccbrt(sc(0.5, p));
      else if (id === "E1") { z = csqrt([R(x[0] + 3), x[1]]); w = csqrt(shp(x, 0, -1)); }
      else if (id === "E2") { z = csqrt([R(1 - x[0]), R(-x[1])]); w = csqrt(cm(x, [R(R(3 * x[0]) + 1), R(3 * x[1])])); }
      else if (K0 === "V") {
        var x2 = cm(x, x), B = [R(x2[0] - 3), x2[1]], D = cm(shp(x, -3, 1), shp(x, 3, -1));
        z = csqrt(bigRoot(B, csqrt(D))); w = csqrt(sc(2, x));
      }
      var o = new Float64Array(4);
      return unit(z[0], z[1], w[0], w[1], o) ? o : null;
    }
    var nn = 0;
    function unit(a, b, c, d, o) {
      nn = sqrt(R(R(R(R(a * a) + R(b * b)) + R(c * c)) + R(d * d)));
      if (!(nn > 1e-18 && nn < 1e18)) return false;
      o[0] = R(a / nn); o[1] = R(b / nn); o[2] = R(c / nn); o[3] = R(d / nn);
      return true;
    }
    function step(c, Z, o) {
      var x1 = Z[0], y1 = Z[1], x2 = Z[2], y2 = Z[3];
      var pr = R(R(x1 * x1) - R(y1 * y1)), pi = R(R(x1 * y1) + R(y1 * x1)), qr = R(R(x2 * x2) - R(y2 * y2)), qi = R(R(x2 * y2) + R(y2 * x2));
      var m0r = R(R(qr * x2) - R(qi * y2)), m0i = R(R(qr * y2) + R(qi * x2)), m1r = R(R(x1 * qr) - R(y1 * qi)), m1i = R(R(x1 * qi) + R(y1 * qr));
      var m2r = R(R(pr * x2) - R(pi * y2)), m2i = R(R(pr * y2) + R(pi * x2)), m3r = R(R(pr * x1) - R(pi * y1)), m3i = R(R(pr * y1) + R(pi * x1));
      var nr = R(R(R(R(R(c[0] * m0r) - R(c[1] * m0i)) + R(R(c[2] * m1r) - R(c[3] * m1i))) + R(R(c[4] * m2r) - R(c[5] * m2i))) + R(R(c[6] * m3r) - R(c[7] * m3i)));
      var ni = R(R(R(R(R(c[0] * m0i) + R(c[1] * m0r)) + R(R(c[2] * m1i) + R(c[3] * m1r))) + R(R(c[4] * m2i) + R(c[5] * m2r))) + R(R(c[6] * m3i) + R(c[7] * m3r)));
      var dr = R(R(R(R(R(c[8] * m0r) - R(c[9] * m0i)) + R(R(c[10] * m1r) - R(c[11] * m1i))) + R(R(c[12] * m2r) - R(c[13] * m2i))) + R(R(c[14] * m3r) - R(c[15] * m3i)));
      var di = R(R(R(R(R(c[8] * m0i) + R(c[9] * m0r)) + R(R(c[10] * m1i) + R(c[11] * m1r))) + R(R(c[12] * m2i) + R(c[13] * m2r))) + R(R(c[14] * m3i) + R(c[15] * m3r)));
      return unit(nr, ni, dr, di, o);
    }
    function ch2(a, b) {   // squared chordal distance
      var r = R(R(R(a[0] * b[2]) - R(a[1] * b[3])) - R(R(a[2] * b[0]) - R(a[3] * b[1]))), i = R(R(R(a[0] * b[3]) + R(a[1] * b[2])) - R(R(a[2] * b[1]) + R(a[3] * b[0])));
      return R(R(r * r) + R(i * i));
    }
    function sym(s, Z, o) {   // the s-th symmetry
      var a = Z[0], b = Z[1], c = Z[2], d = Z[3];
      if (NS === 3) { if (s === 0) { o[0] = a; o[1] = b; } else { var w = s === 1 ? o1 : R(-o1); o[0] = R(R(o0 * a) - R(w * b)); o[1] = R(R(o0 * b) + R(w * a)); } o[2] = c; o[3] = d; return o; }
      if (s === 0) { o[0] = a; o[1] = b; o[2] = c; o[3] = d; } else if (s === 1) { o[0] = -a; o[1] = -b; o[2] = c; o[3] = d; }
      else if (s === 2) { o[0] = c; o[1] = d; o[2] = a; o[3] = b; } else { o[0] = -c; o[1] = -d; o[2] = a; o[3] = b; }
      return o;
    }
    var T1 = new Float64Array(4), Z = new Float64Array(4), T = new Float64Array(4), A = new Float64Array(4), W = new Float64Array(4), S = new Float64Array(4);
    function dG2(X, Y) { var m = 4; for (var s = 0; s < NS; s++) m = Math.min(m, ch2(sym(s, X, T1), Y)); return m; }
    function jac(c, X) {   // N_1 D_2 - N_2 D_1
      var a = [X[0], X[1]], b = [X[2], X[3]], aa = cm(a, a), ab = cm(a, b), bb = cm(b, b), k = function (i) { return [c[2 * i], c[2 * i + 1]]; };
      var d1 = function (i) { return add(add(cm(k(i + 1), bb), sc(2, cm(k(i + 2), ab))), sc(3, cm(k(i + 3), aa))); };
      var d2 = function (i) { return add(add(sc(3, cm(k(i), bb)), sc(2, cm(k(i + 1), ab))), cm(k(i + 2), aa)); };
      return sub(cm(d1(0), d2(4)), cm(d2(0), d1(4)));
    }
    var res = { code: 0, ts: 0, mu: 0, q: 0 };
    /* fate of the start point z0 (unit norm) under the map g; cr = a free critical point; least: the rule of the V parameter planes */
    function run(g, cr, z0, K, least) {
      res.code = 0; res.ts = 0; res.mu = 0; res.q = 0;
      if (!g.ok || !z0 || !cr) return res;
      var c = g.co, k = 0, pow = 1, i, j, s, th = R(del * Math.min(1, R(1 / g.s)));
      Z.set(z0); T.set(z0);
      for (k = 0; k <= KMAX; k++) {
        for (i = 0; i < CAP.length; i++) {
          var a = CAP[i], h = a[1] ? R(Math.SQRT1_2) : 0, dr = a[1] ? R(h * R(Z[0] - R(a[0] * Z[2]))) : Z[2], di = a[1] ? R(h * R(Z[1] - R(a[0] * Z[3]))) : Z[3], d = sqrt(R(R(dr * dr) + R(di * di)));
          if (d < th) {
            res.code = a[3]; res.ts = R(k - R(log(Math.max(1, R(log(R(g.s * Math.max(d, 1e-18))) / log(R(g.s * th))))) * R(1 / Math.log(a[2]))));
            return res;
          }
        }
        if (k > 0 && ch2(Z, T) < tau2) break;
        if (k === pow) { T.set(Z); pow *= 2; }
        if (k >= K) break;
        if (!step(c, Z, Z)) return res;
      }
      /* the candidate m, closing up to s */
      A.set(Z); W.set(Z);
      var m = 0, sm = 0, q = 0, p = 0, jb = 0, db;
      for (j = 1; j <= PMAX && !m; j++) {
        if (!step(c, W, W)) return res;
        var L = least ? sets[j % sets.length] : ONE;
        for (s = 0; s < L.length && !m; s++) if (ch2(W, sym(L[s], A, S)) < cand2) { m = j; sm = L[s]; }
      }
      if (!m) return res;
      /* Newton for s^-1 f^m: X = s^-1 f^m(A), lambda = <X, A>, mu = M det(s^-1) / lambda^2, w = det(A, X) / lambda, A + w / (1 - mu) A^perp */
      for (i = 0; i < NEWTON; i++) {
        var M = [1, 0]; W.set(A);
        for (j = 0; j < m; j++) { var J = jac(c, W); if (!step(c, W, W)) return res; M = cm(M, sc(R(third / R(nn * nn)), J)); }
        var X = sym(sm, W, new Float64Array(4)); if (sm === 1 || sm === 2) M = [R(-M[0]), R(-M[1])];
        var la = add(cm([X[0], X[1]], [A[0], R(-A[1])]), cm([X[2], X[3]], [A[2], R(-A[3])])), mu = cdiv(M, cm(la, la)), e = [R(1 - mu[0]), R(-mu[1])];
        var w = cdiv(sub(cm([A[0], A[1]], [X[2], X[3]]), cm([A[2], A[3]], [X[0], X[1]])), la);
        if (!(n2(e) > R(1e-8))) break;
        w = cdiv(w, e);
        if (!(n2(w) < R(1e-3))) break;
        if (!unit(R(A[0] - R(R(w[0] * A[2]) + R(w[1] * A[3]))), R(A[1] - R(R(w[1] * A[2]) - R(w[0] * A[3]))), R(A[2] + R(R(w[0] * A[0]) + R(w[1] * A[1]))), R(A[3] + R(R(w[1] * A[0]) - R(w[0] * A[1]))), A)) return res;
        res.mu = Math.hypot(mu[0], mu[1]);
        if (n2(w) < R(1e-13)) break;
      }
      /* the least period at A; q in the quotient; jb: the point of the cycle nearest to the critical points */
      W.set(A); db = dG2(A, cr);
      for (j = 1; j <= m && !p; j++) {
        if (!step(c, W, W)) return res;
        for (s = 0; s < NS && !q; s++) if (ch2(W, sym(s, A, S)) < tol2) q = j;
        if (!q) { var dc = dG2(W, cr); if (dc < db) { db = dc; jb = j; } }
        L = least ? sets[j % sets.length] : ONE;
        for (s = 0; s < L.length && !p; s++) if (ch2(W, sym(L[s], A, S)) < tol2) p = j;
      }
      if (!p) p = m;
      if (!q) { q = m; if (jb >= m) jb = 0; }
      res.q = q;
      /* the smooth convergence time */
      for (j = 0; j < jb; j++) if (!step(c, A, A)) return res;
      res.code = p === 1 && g.inf && ch2(A, [1, 0, 0, 0]) < R(1e-8) ? 32 : p;
      var ke = k, nx = (ke + jb) % q, dp = 1, ts = ke;
      Z.set(z0);
      for (k = 0; k <= ke; k++) {
        if (k === nx) {
          var dk = Math.max(sqrt(dG2(Z, A)), R(1e-9));
          if (dk < del && dp >= del) ts = Math.max(0, R(k - R(R(q * log(R(del / dk))) / lnq(dp, dk))));
          dp = dk; nx += q;
        }
        if (k < ke && !step(c, Z, Z)) break;
      }
      res.ts = ts;
      return res;
    }
    /* parameter plane at p = [re, im] */
    function param(p, K) {
      if (K0 === "S" && !(n2(p) > R(1e-24))) { res.code = 0; res.ts = 0; return res; }
      var x = auxOf(p), cr = critOf(p, x);
      run(mapOf(p, x), cr, cr, K, K0 === "V");
      if (res.code === 34) res.code = 33;   // which of +-1 receives the critical point q depends on the branch of q
      return res;
    }
    function start(z) { var o = new Float64Array(4); return unit(z[0], z[1], z[2], z[3], o) ? o : null; }
    return { id: id, param: param, run: run, auxOf: auxOf, mapOf: mapOf, critOf: critOf, start: start, R: R,
      /* data of a dynamical plane; x, z: the exact auxiliary number and critical point of a chosen dot, if any */
      dyn: function (p, x, z) { x = x || auxOf(p); return { g: mapOf(p, x), cr: z ? start([z[0], z[1], 1, 0]) : critOf(p, x) }; },
      dynPoint: function (d, z, K) { return run(d.g, d.cr, start(z), K, false); } };
  }
  /* the single-precision copy of a dynamical plane's data, as the uniforms carry it */
  function dynF32(d) { var f = Math.fround; return { g: { co: d.g.co.map(f), s: f(d.g.s), inf: d.g.inf, ok: d.g.ok }, cr: d.cr && d.cr.map(f) }; }

  /* ---------- the shader ---------- */
  function fl(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }
  function v3(c) { return "vec3(" + c.map(fl).join(", ") + ")"; }
  function fragSource(id, mode, prec, spec) {
    var K0 = spec ? "N" : kindOf(id), NS = spec ? 2 : nSym(id), CAP = spec ? [] : caps(id), L = [], S = C.SHADE, B = C.BANDS, V = K0 === "V", par = mode === "param", i;
    var P = function () { for (var q = 0; q < arguments.length; q++) L.push(arguments[q]); };
    P("precision " + prec + " float;",
      "uniform vec4 uCen; uniform vec2 uPitch; uniform vec3 uSph; uniform vec4 uRot; uniform float uId, uK, uFlat, uBands;",   // uCen = centre (chart), half buffer size
      par ? "" : "uniform vec4 uC[4]; uniform vec4 uCr; uniform float uS, uInf, uOk;",
      "vec2 cm(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }",
      "vec2 shp(vec2 z, float a, float b) { float u = z.x + a, v = z.x + b; return vec2(u * v - z.y * z.y, z.y * (u + v)); }",
      "float lnq(float a, float b) { if (!(a < 2.0 * b)) return log(a / b); float r = (a - b) / (a + b), t = r * r; return (2.0 * r) * (1.0 + t * (" + [1 / 3, 0.2, 1 / 7, 1 / 9].map(function (x) { return fl(Math.fround(x)); }).join(" + t * (") + "))))); }",
      "float n2(vec2 a) { return a.x * a.x + a.y * a.y; }",
      "vec2 cdiv(vec2 a, vec2 b) { float d = n2(b); return vec2((a.x * b.x + a.y * b.y) / d, (a.y * b.x - a.x * b.y) / d); }",
      "vec2 csqrt(vec2 z) { float s = sqrt(0.5 * (sqrt(n2(z)) + abs(z.x))); if (!(s > 0.0)) return vec2(0.0); float h = z.y / (2.0 * s); return z.x >= 0.0 ? vec2(s, h) : (z.y >= 0.0 ? vec2(h, s) : vec2(-h, -s)); }",
      "vec2 ccbrt(vec2 z) { if (!(n2(z) > 0.0)) return vec2(0.0); vec2 a = csqrt(csqrt(z)); vec2 b = csqrt(csqrt(a)); vec2 c = csqrt(csqrt(b)); vec2 x = cm(cm(a, b), c);",
      "  for (int i = 0; i < 4; i++) x = " + fl(Math.fround(1 / 3)) + " * (2.0 * x + cdiv(z, cm(x, x))); return x; }",
      "vec2 bigRoot(vec2 b, vec2 q) { vec2 p = b + q, m = b - q; return n2(p) >= n2(m) ? p : m; }",
      "vec4 a0, a1; vec4 b0, b1; float nn; float cS, cInf;",   // a0 = (a_0, a_1), a1 = (a_2, a_3); the same for b
      "bool unit(inout vec4 Z) { nn = sqrt(((Z.x * Z.x + Z.y * Z.y) + Z.z * Z.z) + Z.w * Z.w); if (!(nn > 1e-18 && nn < 1e18)) return false; Z = Z / nn; return true; }",
      "bool stepf(inout vec4 Z) {",
      "  vec2 z1 = Z.xy, z2 = Z.zw, p = cm(z1, z1), q = cm(z2, z2), m0 = cm(q, z2), m1 = cm(z1, q), m2 = cm(p, z2), m3 = cm(p, z1);",
      "  vec2 n = ((cm(a0.xy, m0) + cm(a0.zw, m1)) + cm(a1.xy, m2)) + cm(a1.zw, m3);",
      "  vec2 d = ((cm(b0.xy, m0) + cm(b0.zw, m1)) + cm(b1.xy, m2)) + cm(b1.zw, m3);",
      "  Z = vec4(n, d); return unit(Z);",
      "}",
      "float ch2(vec4 a, vec4 b) { return n2(cm(a.xy, b.zw) - cm(a.zw, b.xy)); }");
    var ox = fl(Math.fround(OM[0])), oy = fl(Math.fround(OM[1]));
    if (NS === 3) P("vec4 sym(int s, vec4 Z) { if (s == 0) return Z; return vec4(cm(vec2(" + ox + ", s == 1 ? " + oy + " : -" + oy + "), Z.xy), Z.zw); }");
    else P("vec4 sym(int s, vec4 Z) { if (s == 0) return Z; if (s == 1) return vec4(-Z.xy, Z.zw); if (s == 2) return vec4(Z.zw, Z.xy); return vec4(-Z.zw, Z.xy); }");
    P("float dG2(vec4 X, vec4 Y) { float m = 4.0; for (int s = 0; s < " + NS + "; s++) m = min(m, ch2(sym(s, X), Y)); return m; }",
      "vec2 jac(vec4 X) {",
      "  vec2 aa = cm(X.xy, X.xy), ab = cm(X.xy, X.zw), bb = cm(X.zw, X.zw);",
      "  vec2 n1 = (cm(a0.zw, bb) + 2.0 * cm(a1.xy, ab)) + 3.0 * cm(a1.zw, aa), n2_ = (3.0 * cm(a0.xy, bb) + 2.0 * cm(a0.zw, ab)) + cm(a1.xy, aa);",
      "  vec2 d1 = (cm(b0.zw, bb) + 2.0 * cm(b1.xy, ab)) + 3.0 * cm(b1.zw, aa), d2 = (3.0 * cm(b0.xy, bb) + 2.0 * cm(b0.zw, ab)) + cm(b1.xy, aa);",
      "  return cm(n1, d2) - cm(n2_, d1);",
      "}");
    if (par) {
      if (V) P("vec2 aV12(vec2 j) { vec2 q = csqrt(shp(j, 6.0, -2.0)); return cdiv(vec2(3.0 - j.x, -j.y), 0.5 * bigRoot(j, q)); }",
        "vec2 aV3(vec2 j) {",
        "  vec2 j3 = " + fl(Math.fround(1 / 3)) + " * j, s2 = cm(j3, j3), P = vec2(-3.0 - s2.x, -s2.y), h = cm(s2, j3) + j;",
        "  vec2 q = csqrt(cm(h, h) + cm(cm(P, P), P)), t = ccbrt(bigRoot(h, q)), a = j3 + (t - cdiv(P, t));",
        "  for (int i = 0; i < 2; i++) { vec2 a2 = cm(a, a), v = (cm(a2, a - j) - 9.0 * a) + j, d = vec2(3.0 * a2.x - 9.0, 3.0 * a2.y) - 2.0 * cm(j, a); if (n2(d) > 1e-6) a = a - cdiv(v, d); }",
        "  return a;",
        "}");
      if (spec) {
        var cf = function (c) { return "vec2(" + fl(Math.fround(c[0])) + ", " + fl(Math.fround(c[1])) + ")"; };
        var hz = function (cs) { return cs.slice().reverse().reduce(function (e, c, i) { return i ? "cm(" + e + ", t) + " + cf(c) : cf(c); }, ""); };
        P("vec2 evP(vec2 t) { return cdiv(" + hz(spec.P[0]) + ", " + hz(spec.P[1]) + "); }", "vec2 evQ(vec2 t) { return cdiv(" + hz(spec.Q[0]) + ", " + hz(spec.Q[1]) + "); }");
      }
      P("vec4 crit; void setup(vec2 p) {", "  vec2 O = vec2(0.0), I = vec2(1.0, 0.0), x = O, z = I, w = I; cS = 1.0; cInf = 0.0;");
      if (spec) {
        P("  vec2 v = evP(p), C = evQ(p);");
        if (spec.form === "rS") P("  vec2 D = csqrt(C), y = cm(v, D); v = cdiv(vec2(1.0 + y.x, y.y), vec2(1.0 - y.x, -y.y)); C = cdiv(vec2(3.0 + D.x, D.y), vec2(1.0 - D.x, -D.y));");
        P("  vec2 n1 = cm(v, vec2(C.x + 3.0, C.y)), n3 = cm(v, vec2(C.x - 1.0, C.y));",
          spec.type === "I" ? "  a0 = vec4(O, n1); a1 = vec4(O, n3); b0 = vec4(2.0, 0.0, O); b1 = vec4(2.0 * C, O);" : "  a0 = vec4(2.0, 0.0, O); a1 = vec4(2.0 * C, O); b0 = vec4(O, n1); b1 = vec4(O, n3);");
        if (spec.free !== "pm1") P("  z = csqrt(vec2(C.x + 3.0, C.y)); w = csqrt(shp(C, 0.0, -1.0));");
      }
      if (id === "S1") P("  a0 = vec4(O, -3.0 * p); a1 = vec4(O, p); b0 = vec4(I, O); b1 = vec4(O, O); cS = 1.0 / sqrt(sqrt(n2(p)));");
      if (id === "S2") P("  a0 = vec4(I, O); a1 = vec4(O, p); b0 = vec4(O, O); b1 = vec4(I, O); cInf = n2(p) > 1.0 ? 1.0 : 0.0; z = ccbrt(cdiv(vec2(2.0, 0.0), p));");
      if (id === "S3") P("  a0 = vec4(p, O); a1 = vec4(O, I); b0 = vec4(O, I); b1 = vec4(O, O); cS = max(1.0, sqrt(n2(p))); z = ccbrt(0.5 * p);");
      if (id === "E1") P("  vec2 b = vec2(2.0 * p.x - 6.0, 2.0 * p.y), c0 = vec2(2.0 * p.x - 3.0, 2.0 * p.y); x = cdiv(c0, 0.5 * bigRoot(b, csqrt(cm(b, b) - 4.0 * c0)));",
        "  vec2 x3 = vec2(x.x + 3.0, x.y), xm = vec2(x.x - 1.0, x.y); a0 = vec4(O, x3); a1 = vec4(O, xm); b0 = vec4(2.0, 0.0, O); b1 = vec4(2.0 * x, O);",
        "  cS = sqrt(n2(vec2(x.x - 3.0, x.y)) / n2(vec2(x.x + 1.0, x.y))); cInf = 4.0 * n2(x) < n2(xm) ? 1.0 : 0.0; z = csqrt(x3); w = csqrt(shp(x, 0.0, -1.0));");
      if (id === "E2") P("  vec2 b = vec2(p.x - 3.0, p.y); x = cdiv(vec2(2.0, 0.0), bigRoot(b, csqrt(cm(b, b) - 4.0 * p)));",
        "  vec2 x1 = vec2(1.0 - x.x, -x.y), x3 = vec2(3.0 * x.x + 1.0, 3.0 * x.y); a0 = vec4(x1, O); a1 = vec4(x3, O); b0 = vec4(O, 2.0, 0.0); b1 = vec4(O, 2.0 * x);",
        "  cS = sqrt(n2(vec2(1.0 - 3.0 * x.x, 3.0 * x.y)) / n2(vec2(x.x + 1.0, x.y))); z = csqrt(x1); w = csqrt(cm(x, x3));");
      if (V) {
        P("  x = " + (id === "V3" ? "aV3(p)" : id === "V1b" ? "aV3(csqrt(p))" : "aV12(p)") + "; vec2 y = vec2(-x.y, x.x);");
        P("  " + ["a0 = vec4(O, x); a1 = vec4(O, I); b0 = vec4(I, O); b1 = vec4(x, O);", "a0 = vec4(I, x); a1 = vec4(x, I); b0 = vec4(-I, x); b1 = vec4(-x, I);",
          "a0 = vec4(0.0, 1.0, y); a1 = vec4(y, 0.0, 1.0); b0 = vec4(-I, x); b1 = vec4(-x, I);", "a0 = vec4(-I, O); a1 = vec4(-x, O); b0 = vec4(O, x); b1 = vec4(O, I);",
          "a0 = vec4(-I, -x); a1 = vec4(-x, -I); b0 = vec4(-I, x); b1 = vec4(-x, I);"][U[id]]);
        P("  vec2 x2 = cm(x, x), B = vec2(x2.x - 3.0, x2.y), D = cm(shp(x, -3.0, 1.0), shp(x, 3.0, -1.0));",
          "  z = csqrt(bigRoot(B, csqrt(D))); w = csqrt(2.0 * x);");
      }
      P("  vec4 m4 = max(max(abs(a0), abs(a1)), max(abs(b0), abs(b1))); float m = max(max(m4.x, m4.y), max(m4.z, m4.w));",
        "  a0 /= m; a1 /= m; b0 /= m; b1 /= m; crit = vec4(z, w); if (!unit(crit) || !(m > 0.0 && m < 1e30)) crit = vec4(0.0);",
        "}");
    }
    /* does X close up to an allowed s Y at step jf? then act (% = the number of s) */
    function closes(X, Y, t, act) {
      var one = function (S1) { return S1.map(function (s, i) { return (i ? "else " : "") + "if (ch2(" + X + ", sym(" + s + ", " + Y + ")) < " + t + ") { " + act.replace("%", s) + " }"; }).join(" "); };
      if (!(V && par)) return "    " + one([0]);
      var sets = phiSets(id), n = sets.length;
      return "    { float r = jf - " + fl(n) + " * floor((jf + 0.5) / " + fl(n) + ");" + sets.map(function (S1, r) { return " if (r == " + fl(r) + ") { " + one(S1) + " }"; }).join("") + " }";
    }
    /* fate: kind code and smooth time */
    P("float code, ts;", "void fate(vec4 cr, vec4 z0) {",
      "  code = 0.0; ts = 0.0; vec4 Z = z0, T = z0; float pw = 1.0, ke = 0.0, th = " + fl(DELTA) + " * min(1.0, 1.0 / cS);",
      "  for (int k = 0; k <= " + KMAX + "; k++) {",
      "    float kf = float(k); ke = kf;");
    CAP.forEach(function (a) {
      var h = fl(Math.fround(Math.SQRT1_2)), d = a[1] ? "vec2(" + h + " * (Z.x " + (a[0] > 0 ? "-" : "+") + " Z.z), " + h + " * (Z.y " + (a[0] > 0 ? "-" : "+") + " Z.w))" : "Z.zw";
      P("    { float d = sqrt(n2(" + d + ")); if (d < th) { code = " + fl(a[3]) + "; ts = kf - log(max(1.0, log(cS * max(d, 1e-18)) / log(cS * th))) * " + fl(Math.fround(1 / Math.log(a[2]))) + "; return; } }");
    });
    P("    if (k > 0 && ch2(Z, T) < " + fl(TAU2) + ") break;",
      "    if (kf == pw) { T = Z; pw *= 2.0; }",
      "    if (kf >= uK) break;",
      "    if (!stepf(Z)) return;",
      "  }",
      "  vec4 A = Z, W = Z; float m = 0.0, q = 0.0, p = 0.0, jb = 0.0; int sm = 0;",
      "  for (int j = 1; j <= " + PMAX + "; j++) {",
      "    float jf = float(j); if (!stepf(W)) return;",
      closes("W", "A", fl(Math.fround(Math.fround(CAND) * Math.fround(CAND))), "m = jf; sm = %;"),
      "    if (m > 0.5) break;",
      "  }",
      "  if (m < 0.5) return;",
      "  for (int i = 0; i < " + NEWTON + "; i++) {",
      "    vec2 M = vec2(1.0, 0.0); W = A;",
      "    for (int j = 0; j < " + PMAX + "; j++) { if (float(j) >= m) break; vec2 J = jac(W); if (!stepf(W)) return; M = cm(M, (" + fl(Math.fround(1 / 3)) + " / (nn * nn)) * J); }",
      "    vec4 X = sym(sm, W); if (sm == 1 || sm == 2) M = -M;",
      "    vec2 la = cm(X.xy, vec2(A.x, -A.y)) + cm(X.zw, vec2(A.z, -A.w)), mu = cdiv(M, cm(la, la)), e = vec2(1.0 - mu.x, -mu.y), w = cdiv(cm(A.xy, X.zw) - cm(A.zw, X.xy), la);",
      "    if (!(n2(e) > 1e-8)) break;",
      "    w = cdiv(w, e); if (!(n2(w) < 1e-3)) break;",
      "    A = vec4(A.x - (w.x * A.z + w.y * A.w), A.y - (w.y * A.z - w.x * A.w), A.z + (w.x * A.x + w.y * A.y), A.w + (w.y * A.x - w.x * A.y)); if (!unit(A)) return;",
      "    if (n2(w) < 1e-13) break;",
      "  }",
      "  W = A; float db = dG2(A, cr); const float tol2 = " + fl(Math.fround(Math.fround(TOLP) * Math.fround(TOLP))) + ";",
      "  for (int j = 1; j <= " + PMAX + "; j++) {",
      "    float jf = float(j); if (jf > m || p > 0.5) break;",
      "    if (!stepf(W)) return;",
      "    if (q < 0.5 && dG2(A, W) < tol2) q = jf;",
      "    if (q < 0.5) { float dc = dG2(W, cr); if (dc < db) { db = dc; jb = jf; } }",
      closes("W", "A", "tol2", "p = jf;"),
      "  }",
      "  if (p < 0.5) p = m;",
      "  if (q < 0.5) { q = m; if (jb >= m) jb = 0.0; }",
      "  for (int j = 0; j < " + PMAX + "; j++) { if (float(j) >= jb) break; if (!stepf(A)) return; }",
      "  code = p < 1.5 && cInf > 0.5 && ch2(A, vec4(1.0, 0.0, 0.0, 0.0)) < 1e-8 ? 32.0 : p;",
      "  float t0 = ke + jb, nx = t0 - q * floor((t0 + 0.5) / q), dp = 1.0; ts = ke; Z = z0;",
      "  for (int k = 0; k <= " + KMAX + "; k++) {",
      "    float kf = float(k); if (kf > ke) break;",
      "    if (kf == nx) {",
      "      float d = max(sqrt(dG2(Z, A)), 1e-9);",
      "      if (d < " + fl(DELTA) + " && dp >= " + fl(DELTA) + ") ts = max(0.0, kf - (q * log(" + fl(DELTA) + " / d)) / lnq(dp, d));",
      "      dp = d; nx += q;",
      "    }",
      "    if (kf < ke) { if (!stepf(Z)) break; }",
      "  }",
      "}");
    /* colours, constants from CubicCore */
    P("vec3 hue(float c) {");
    [1, 2, 3, 4, 5, 6, 7, 32, 33, 34].forEach(function (c) { P("  if (c == " + fl(c) + ") return " + v3(hueOf(id, c)) + ";"); });
    P("  return " + v3(hueOf(id, 8)) + ";", "}",
      "vec3 shadeT(vec3 c, float t) {",
      "  float s = max(" + fl(S.floor) + ", min(1.0, 1.0 - " + fl(S.a) + " * log(1.0 + t) / log(" + fl(S.logBase) + ")));",
      "  if (uBands > 0.5) s *= " + fl(B.c0) + " + " + fl(B.c1) + " * cos(" + fl(B.w) + " * t) / (code > 31.5 ? 1.0 : 1.0 + t * t / " + fl(FADE * FADE) + ");",
      "  return (c * s + " + fl(S.grey) + " * (1.0 - s)) / 255.0;",
      "}",
      "void main() {",
      "  vec2 c = uCen.xy + (gl_FragCoord.xy - uCen.zw) * uPitch;",
      "  if (uSph.z > 0.0) { vec2 q = (gl_FragCoord.xy - uSph.xy) / uSph.z; float r2 = n2(q); if (r2 > 1.0) { gl_FragColor = uFlat > 0.5 ? vec4(1.0, 0.0, 0.0, 1.0) : vec4(vec3(17.0 / 255.0), 1.0); return; } c = q / (1.0 + sqrt(1.0 - r2)); }",
      "  vec4 H = uId > 0.5 ? vec4(c, 1.0, 0.0) : vec4(cm(uRot.xy, c) - vec2(uRot.z, -uRot.w), cm(uRot.zw, c) + vec2(uRot.x, -uRot.y));");
    if (par) P("  code = 0.0; ts = 0.0; vec2 t = uId > 0.5 ? c : cdiv(H.xy, H.zw);",
      "  if ((uId > 0.5 || n2(H.zw) > 1e-24)" + (K0 === "S" ? " && n2(t) > 1e-24" : "") + ") { setup(t); if (n2(crit.xy) + n2(crit.zw) > 0.5) fate(crit, crit); }",
      "  if (code == 34.0) code = 33.0;");
    else P("  a0 = uC[0]; a1 = uC[1]; b0 = uC[2]; b1 = uC[3]; cS = uS; cInf = uInf; code = 0.0; ts = 0.0; if (uOk > 0.5 && unit(H)) fate(uCr, H);");
    P("  if (uFlat > 0.5) { float v = floor(clamp(ts, 0.0, 511.0) * 128.0 + 0.5), hi = floor(v / 256.0); gl_FragColor = vec4(code / 255.0, hi / 255.0, (v - 256.0 * hi) / 255.0, 1.0); return; }",
      "  gl_FragColor = vec4(code < 0.5 ? " + v3(C.UNDECIDED) + " / 255.0 : shadeT(hue(code), max(ts, 0.0)), 1.0);",
      "}");
    return L.join("\n");
  }

  /* ---------- the renderer: one offscreen WebGL canvas for both panes; pictures are copied to the 2D canvases of the page ---------- */
  var VS = "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }";
  var UN = ["uCen", "uPitch", "uSph", "uRot", "uId", "uK", "uFlat", "uBands", "uC", "uCr", "uS", "uInf", "uOk"];
  function Renderer(id, spec) {
    var cv = document.createElement("canvas"), o = { antialias: false, depth: false, stencil: false, alpha: false, preserveDrawingBuffer: false }, gl = null, self = this;
    this.ok = false; this.id = id; this.canvas = cv; this.jobs = {}; this.pending = false; this.turn = 0;
    try { gl = cv.getContext("webgl2", o) || cv.getContext("webgl", o); } catch (e) { gl = null; }
    if (!gl) { this.error = "no WebGL"; return; }
    var hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!hp || hp.precision < 23) { this.error = "no single precision in fragment shaders"; return; }
    this.gl = gl; this.prog = {}; var vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS); this.maxDim = Math.min(vp[0], vp[1], gl.getParameter(gl.MAX_RENDERBUFFER_SIZE), 8192);
    var vs = this.compile(gl.VERTEX_SHADER, VS);
    for (var i = 0; i < 2; i++) {
      var m = ["param", "dyn"][i], fs = this.compile(gl.FRAGMENT_SHADER, fragSource(id, m, "highp", spec)), p = gl.createProgram();
      if (!vs || !fs) return;
      gl.attachShader(p, vs); gl.attachShader(p, fs); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = gl.getProgramInfoLog(p); return; }
      p.loc = {}; UN.forEach(function (n) { p.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]"); });
      this.prog[m] = p;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.enable(gl.SCISSOR_TEST);
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); self.ok = false; self.jobs = {}; if (self.onlost) self.onlost(); });
    this.ok = true;
  }
  Renderer.prototype.compile = function (type, src) {
    var gl = this.gl, s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { this.error = gl.getShaderInfoLog(s); return null; }
    return s;
  };
  /* v = {cx, cy, pitch (chart units per buffer pixel), rho (3D radius in buffer pixels, 0 flat), R {a, b}, id (R is the identity)}; d = data of the dynamical plane */
  Renderer.prototype.uniforms = function (mode, w, h, v, d, K, flat, bands) {
    var gl = this.gl, p = this.prog[mode], l = p.loc;
    gl.useProgram(p); gl.viewport(0, 0, w, h);
    gl.uniform4f(l.uCen, v.cx, v.cy, w / 2, h / 2); gl.uniform2f(l.uPitch, v.pitch, v.pitch); gl.uniform3f(l.uSph, w / 2, h / 2, v.rho || 0);
    gl.uniform4f(l.uRot, v.R.a[0], v.R.a[1], v.R.b[0], v.R.b[1]); gl.uniform1f(l.uId, v.id ? 1 : 0); gl.uniform1f(l.uK, K); gl.uniform1f(l.uFlat, flat ? 1 : 0); gl.uniform1f(l.uBands, bands === false ? 0 : 1);
    if (mode === "dyn") { gl.uniform4fv(l.uC, new Float32Array(d.g.co)); gl.uniform4fv(l.uCr, new Float32Array(d.cr || [0, 0, 0, 0])); gl.uniform1f(l.uS, d.g.s); gl.uniform1f(l.uInf, d.g.inf); gl.uniform1f(l.uOk, d.g.ok && d.cr ? 1 : 0); }
  };
  /* codes and times of an n x m grid (row 0 = bottom), for the tests */
  Renderer.prototype.read = function (mode, n, m, v, d, K) {
    var gl = this.gl, t = gl.createTexture(), fb = gl.createFramebuffer(), px = new Uint8Array(4 * n * m), out = { code: [], ts: [] };
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, m, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    this.uniforms(mode, n, m, v, d, K, true); gl.scissor(0, 0, n, m); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, 0, n, m, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteTexture(t);
    for (var i = 0; i < n * m; i++) { out.code.push(px[4 * i]); out.ts.push((256 * px[4 * i + 1] + px[4 * i + 2]) / 128); }
    return out;
  };
  /* Draw into the 2D canvas `to`. A first picture at CubicCore's coarse scale and iterates comes in the next frame; the full picture follows in strips that keep a
   * frame short (at once, or when the movement has stopped for idleMs). done() after the last strip. */
  Renderer.prototype.request = function (key, to, mode, view, data, K, moving, done) {
    var j = this.jobs[key] = { to: to, mode: mode, view: view, data: data, K: K, done: done, row: -1, wait: moving ? performance.now() + C.COARSE.idleMs : 0, strip: 48 }, self = this;
    if (moving) { clearTimeout(this["t" + key]); this["t" + key] = setTimeout(function () { if (self.jobs[key] === j) self.kick(); }, C.COARSE.idleMs + 5); }
    this.kick();
  };
  Renderer.prototype.cancel = function (key) { delete this.jobs[key]; };
  Renderer.prototype.kick = function () { var self = this; if (this.pending) return; this.pending = true; requestAnimationFrame(function () { self.pending = false; self.frame(); }); };
  Renderer.prototype.frame = function () {
    if (!this.ok) return;
    var gl = this.gl, cv = this.canvas, self = this, again = false, keys = Object.keys(this.jobs), t0 = performance.now(), one = new Uint8Array(4);
    keys.forEach(function (key) {   // canvas large enough for every job
      var j = self.jobs[key]; if (cv.width < j.to.width || cv.height < j.to.height) { cv.width = Math.max(cv.width, j.to.width); cv.height = Math.max(cv.height, j.to.height); } });
    if (this.turn++ % 2) keys.reverse();
    keys.forEach(function (key) {
      var j = self.jobs[key], W = j.to.width, H = j.to.height, ctx = j.to.getContext("2d");
      if (j.row < 0) {   // coarse
        var s = C.COARSE.scale, w = Math.max(8, Math.round(s * W)), h = Math.max(8, Math.round(s * H)), v = { cx: j.view.cx, cy: j.view.cy, pitch: j.view.pitch * W / w, rho: j.view.rho * w / W, R: j.view.R, id: j.view.id };
        self.uniforms(j.mode, w, h, v, j.data, Math.min(j.K, C.COARSE.K)); gl.scissor(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3);
        ctx.imageSmoothingEnabled = true; ctx.drawImage(cv, 0, cv.height - h, w, h, 0, 0, W, H);
        j.row = 0; again = again || !j.wait; return;
      }
      if (j.wait && performance.now() < j.wait) return;
      self.uniforms(j.mode, W, H, j.view, j.data, j.K);
      while (j.row < H) {
        var n = Math.min(Math.round(j.strip), H - j.row), t1 = performance.now(), y = H - j.row - n;
        gl.scissor(0, y, W, n); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.readPixels(0, y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, one);   // waits for the strip
        ctx.imageSmoothingEnabled = false; ctx.drawImage(cv, 0, cv.height - y - n, W, n, 0, j.row, W, n);
        j.row += n; j.strip = Math.max(8, Math.min(512, j.strip * Math.max(0.3, Math.min(3, 9 / Math.max(0.5, performance.now() - t1)))));
        if (performance.now() - t0 > 14) break;
      }
      if (j.row >= H) { delete self.jobs[key]; if (j.done) j.done(); } else again = true;
    });
    if (again) this.kick();
  };

  return { IDS: IDS, makeKernel: makeKernel, dynF32: dynF32, fragSource: fragSource, Renderer: Renderer, hueOf: hueOf, colourOf: colourOf, phiSets: phiSets, nSym: nSym, DELTA: DELTA, TOLP: TOLP };
});
