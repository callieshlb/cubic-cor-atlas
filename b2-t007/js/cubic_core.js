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
 * The rat2 (Per_n(0)) site's chF(a, b) = |a - b| / sqrt((1+|a|^2)(1+|b|^2)) is the SAME function
 * (reading/E_rat2_calibrations.md line 58-60), so its capture radius delta needs no rescaling here:
 * delta = 1e-3 means the same disc on the sphere on both sites.
 *
 * Colouring rule (ported 2026-12-09 from the rat2 site's fateColour, E_rat2_calibrations.md 1a-1c, 3):
 *   Marked attracting cycles = cycles of the member's map on marked points that contain a marked
 *   critical point, numbered 0, 1, 2 in the order of their least marked index; each is listed in
 *   cycle order starting from its least marked index (position pos = 0, ..., n - 1).
 *   The points of all marked cycles are numbered consecutively (global number g): cycle 0's points,
 *   then cycle 1's, ...; base(c) = global number of cycle c's position 0.
 *   Relative capture radius: th_g = delta * min(1, min over the OTHER marked-cycle points h of chordal(a_g, a_h)).
 *   For k = 0, 1, ..., K: if chordal(Z_k, a_g) < th_g for a marked-cycle point (tested in global order),
 *   the orbit is captured at a_g at time k. (The start point is tested: a start at a_g is captured at
 *   time 0.) Otherwise, if k < K, Z_{k+1} = f(Z_k).
 *   The capture must be confirmed (2026-12-22): the orbit goes on; at each further round of the cycle its distance to the
 *   same a_g is taken: not < th_g: dropped, the search goes on from there; < r_g (confirmRadii): confirmed, and k, d and
 *   the colour are those of the first contact (at most 8 rounds after the last step K).
 *   (Near a puncture the basin of the cycle can be smaller than the disc of radius th_g; such orbits leave again.)
 *   Captured: phase = (pos - 1 - k) mod n (the rat2 rule "(j - 1 - t) mod n"; with the start tested at
 *   time 0 this gives the rat2 colours exactly: a start near a_pos gets phase pos - 1 there and here),
 *   palette entry = base(c) + phase, colour PALETTE[entry mod 9], shaded by the smooth capture time
 *   ts = max(0, k - log2(max(1, ln d / ln th_g))), d = chordal(Z_k, a_g).
 *   Not captured after K steps: with Z = Z_K, the least p in 1..24 with chordal(Z, f^p(Z)) < tolP is the
 *   period ("other"; p = 1 is an attracting fixed point). No such p: "none" (undecided).
 *   Degenerate: the start point is 0/0, or an iterate has N = D = 0 (only where the degree drops), or
 *   the 8 coefficients at t all vanish.
 *   (The rat2 site compares Z_K with the iterate p steps EARLIER from a ring buffer; here Z_K is compared
 *   with f^p(Z_K), p steps later: the same test of the same orbit, without a ring buffer, which GLSL ES
 *   1.00 could not index. It costs at most 24 more steps.)
 * Before iterating, the 8 coefficients at t are divided by the largest modulus among them
 * (projectively nothing changes; the shader does the same).
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CubicCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* ---------- constants ported from the rat2 site (E_rat2_calibrations.md, line numbers there) ---------- */
  // DEFPAL, l.64-76 (glsl.js:166): capture colours by phase, 0..255
  var PALETTE = [[42, 120, 214], [235, 104, 52], [27, 175, 122], [237, 161, 0], [232, 123, 164],
                 [127, 63, 191], [160, 82, 45], [0, 150, 160], [110, 110, 30]];
  var PALETTE_NAMES = ["blue", "orange", "green", "amber", "pink", "violet", "sienna", "teal", "olive"];
  // PERPAL, l.81-84 (glsl.js:82, 165): other attracting cycles by period 2..9; period >= 10 grey 163
  var PERPAL = { 2: [214, 170, 170], 3: [170, 205, 175], 4: [170, 185, 225], 5: [225, 212, 160],
                 6: [200, 172, 220], 7: [160, 210, 212], 8: [228, 190, 150], 9: [190, 200, 140] };
  var GREY_FIXED = 85, GREY_OTHER = 163;             // l.50, l.53
  var UNDECIDED = [18, 18, 18];                       // l.54
  var DEGENERATE = [85, 20, 20];                      // l.55
  var SHADE = { grey: 20, floor: 0.3, a: 0.6, logBase: 81 };            // l.90, l.96-98
  var BANDS = { c0: 0.72, c1: 0.28, w: 0.55, g0: 0.78, g1: 0.22, gw: 0.5, g2: 12, g3: 0.02 };   // l.91, l.93, l.99-104
  var TCONV = { inside: 1e-3, outside: 1e-2 };        // l.36-37, l.51
  var RULE = { mult: true };                          // a return counts as an attracting cycle by cycle3; false: any return counts
  /* one step with its derivative in the unitary charts; s = [x, y, D] as complex pairs */
  function stepD(a, s) {
    var X = s[0], Y = s[1], M = function (u, v) { return [u[0]*v[0] - u[1]*v[1], u[0]*v[1] + u[1]*v[0]]; }, xx = M(X, X), xy = M(X, Y), yy = M(Y, Y), m = [M(yy, Y), M(xy, Y), M(xx, Y), M(xx, X)], o = [];
    for (var h = 0; h < 8; h += 4) {
      var c = function (i) { return [a[2*(h + i)], a[2*(h + i) + 1]]; }, S = function (l) { var r = 0, i = 0; l.forEach(function (e) { var q = M(e[1], e[2]); r += e[0]*q[0]; i += e[0]*q[1]; }); return [r, i]; };
      var gx = S([[1, c(1), yy], [2, c(2), xy], [3, c(3), xx]]), gy = S([[3, c(0), yy], [2, c(1), xy], [1, c(2), xx]]);
      o.push(S([[1, c(0), m[0]], [1, c(1), m[1]], [1, c(2), m[2]], [1, c(3), m[3]]]), S([[1, gx, [-Y[0], Y[1]]], [1, gy, [X[0], -X[1]]]]));
    }
    var l = Math.hypot(o[0][0], o[0][1], o[2][0], o[2][1]); if (!(l > 1e-15)) { var ts = 0; for (var k = 0; k < 4; k++) ts += (Math.hypot(a[2*k], a[2*k + 1]) + Math.hypot(a[8 + 2*k], a[9 + 2*k]))*Math.hypot(m[k][0], m[k][1]); if (!(l > 1e-27 && l > 1e-3*ts)) return false; }          // small terms that do not cancel: go on
    var x = [o[0][0]/l, o[0][1]/l], y = [o[2][0]/l, o[2][1]/l], p = M(x, o[3]), q = M(y, o[1]); s[0] = x; s[1] = y; s[2] = M(s[2], [(p[0] - q[0])/l, (p[1] - q[1])/l]); return true;
  }
  /* fixed point rule (last resort for the free critical point): true if one of the four fixed points attracts; i = 1/(1 - multiplier), sum 1, |m| < 1 <=> Re i > 1/2 */
  function fixedAtt(a, hasc) {
    var M = function (u, v) { return [u[0]*v[0] - u[1]*v[1], u[0]*v[1] + u[1]*v[0]]; }, Q = function (u, v) { var n = v[0]*v[0] + v[1]*v[1]; return [(u[0]*v[0] + u[1]*v[1])/n, (u[1]*v[0] - u[0]*v[1])/n]; }, A = function (u, v) { return [u[0] + v[0], u[1] + v[1]]; }, B = function (u, v) { return [u[0] - v[0], u[1] - v[1]]; }, H = function (u) { return Math.hypot(u[0], u[1]); };
    var c = function (i) { return [a[2*i], a[2*i + 1]]; }, kk = [0.5, 0.75], i, j, mx = 0; for (i = 0; i < 8; i++) mx = Math.max(mx, H(c(i)));
    var ends = function (z) { var X = B(z, [0.5, -0.75]), Y = A(M(kk, z), [1, 0]), n = [0, 0], e = [0, 0], w = [1, 0]; for (var j = 3; j >= 0; j--) { n = A(M(n, X), M(c(j), w)); e = A(M(e, X), M(c(4 + j), w)); w = M(w, Y); } return [B(M(X, e), M(Y, n)), B(e, M(kk, n))]; };
    var n = c(0), e = c(4); for (j = 1; j < 4; j++) { n = A(M(n, kk), c(j)); e = A(M(e, kk), c(4 + j)); } var L = B(e, M(kk, n)); if (!(H(L) > 1e-9*mx)) return false;
    var z = [[1.3, 0]], v = [], big = 1; for (i = 1; i < 4; i++) z.push(M(z[i - 1], [0.4, 0.9]));
    for (var it = 0; it <= 70; it++) { var last = it === 70 || big < 1e-13; big = 0;
      for (i = 0; i < 4; i++) { var d = L; for (j = 0; j < 4; j++) if (j !== i) d = M(d, B(z[i], z[j])); if (!(H(d) > 1e-30*mx)) return false; var f = ends(z[i]); if (last) v[i] = Q(f[1], d); else { var h = Q(f[0], d); z[i] = B(z[i], h); big = Math.max(big, H(h)/(1 + H(z[i]))); } }
      if (last) break; }
    var s = A(A(v[0], v[1]), A(v[2], v[3])), top = 1, b = 0; for (i = 0; i < 4; i++) { top = Math.max(top, H(v[i])); if (v[i][0] > v[b][0]) b = i; }
    if (!(Math.hypot(s[0] - 1, s[1]) < 1e-4*top)) return false; if (hasc && Math.hypot(v[b][0] - 1, v[b][1]) < 1e-3) return false;
    var k = -1, r = 1e9, r2 = 1e9; for (j = 0; j < 4; j++) if (j !== b) { var l = H(B(z[b], z[j]))/(1 + H(z[b])); if (l < r) { r2 = r; r = l; k = j; } else r2 = Math.min(r2, l); }
    var g = H(v[b]); if (r > 1e-2) return v[b][0] - 0.5 > 1e-6*g*g; if (r2 < 1e-2) return false; var S = 0; for (j = 0; j < 4; j++) if (j !== b && j !== k) S += v[j][0];
    var nu = g*Math.min(1, 3e-14/(r*r)); return S < 0 || v[b][0] - v[k][0] > S + 4*nu || S < 1e-3*nu;
  }
  /* period of the attracting cycle for the return at p of the last point, 0 if none: the search of find5, near by only */
  function cycle3(a, x1, y1, x2, y2, p) { return find5(a, x1, y1, x2, y2, p, [], 0.1); }
  RULE.search = true;                                 // undecided orbit of the free critical point: search for its attracting cycle; false: stays undecided
  /* every critical point but the free one is preperiodic, so a cycle with multiplier 0 < |m| < 1 attracts the free one: Newton for f^p from the last point; period, 0 if none found */
  function find5(a, x1, y1, x2, y2, p, cp, reach) {
    var M = function (u, v) { return [u[0]*v[0] - u[1]*v[1], u[0]*v[1] + u[1]*v[0]]; }, Q = function (u, v) { var n = v[0]*v[0] + v[1]*v[1]; return [(u[0]*v[0] + u[1]*v[1])/n, (u[1]*v[0] - u[0]*v[1])/n]; }, J = function (u) { return [u[0], -u[1]]; };
    var U = function (x, y) { var n = Math.hypot(x[0], x[1], y[0], y[1]); return [[x[0]/n, x[1]/n], [y[0]/n, y[1]/n]]; }, C = function (u, v) { var g = M(u[0], v[1]), h = M(u[1], v[0]); return Math.hypot(g[0] - h[0], g[1] - h[1]); };
    var F = function (z, s) { var g = M(J(z[0]), s[0]), h = M(J(z[1]), s[1]); return [g[0] + h[0], g[1] + h[1]]; };
    var z = U([x1, y1], [x2, y2]), far = 0, last = 1, ok = false, bb = null, s, i;
    for (var k = 0; k <= 12; k++) {
      s = [z[0], z[1], [1, 0]]; for (i = 0; i < p; i++) if (!stepD(a, s)) return 0;
      var f = F(z, s); if (!(Math.hypot(f[0], f[1]) > 1e-3)) return 0;
      var g = M(z[0], s[1]), h = M(z[1], s[0]), e = Q([g[0] - h[0], g[1] - h[1]], f), b = Q(s[2], M(f, f));
      var L = Math.hypot(1 - b[0], b[1]); if (!(L > 1e-12)) return 0;
      var bend = bb ? Math.hypot(b[0] - bb[0], b[1] - bb[1])/Math.max(last, 1e-20) : 0, dc = Math.hypot(e[0], e[1])/L; bb = b;          // bend: how fast the multiplier changes; dc: distance to the cycle
      if (Math.hypot(e[0], e[1]) < 1e-9 && last < 1e-8 && bend*dc/L < 0.125 && Math.hypot(b[0], b[1]) + 4*bend*dc < 1 - 1e-6) { ok = true; break; } if (k === 12) break;
      var t = Q(e, [1 - b[0], -b[1]]); last = Math.hypot(t[0], t[1]); far += last; if (!(far < (reach || 1))) return 0;
      g = M(t, J(z[1])); h = M(t, J(z[0])); z = U([z[0][0] - g[0], z[0][1] - g[1]], [z[1][0] + h[0], z[1][1] + h[1]]);
    }
    if (!ok) return 0;
    for (i = 0; i < cp.length; i++) if (cp[i].pt && C(z, U(cp[i].pt[0], cp[i].pt[1])) < 1e-4) return 0;
    s = [z[0], z[1], [1, 0]];
    for (i = 1; i <= p; i++) { if (!stepD(a, s)) return 0; if (p % i === 0 && C(z, s) < 1e-7) { f = F(z, s); b = Q(s[2], M(f, f)); return Math.hypot(b[0], b[1]) < 1 - 1e-6 ? i : 0; } }
    return 0;
  }
  var PERIOD_MAX = 24;                                // l.39, l.149
  var ITER = { min: 50, max: 4000, step: 50, key: 100 };                // l.144
  var DELTA = { def: 1e-3, log10min: -5, log10max: -1, log10step: 0.25 };   // l.146-147
  var COARSE = { scale: 0.4, K: 150, idleMs: 220 };   // l.113-114, l.145
  var FIT = { maxAbs: 1e3, minSpan: 1.5, factor: 1.8 };                // l.195-196

  var CPU = { K: 600, delta: 1e-3, tolP: 1e-7 };                         // double precision (l.160: tolP 1e-7)
  var SHADER = { K: 600, Kparam: 600, Kdyn: 500, delta: 1e-3, tolP: 1e-5 };   // l.143, l.146, l.148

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

  /* One step (z1 : z2) -> (N : D), normalised to unit norm; null if N = D = 0.
   * Same arithmetic, operation for operation, as the inner loop of fate (stepScalar), so that
   * fate(step(Z)) follows the orbit of fate(Z) bit for bit. */
  function step(coefs, Z) {
    var a = new Float64Array(16), out = new Float64Array(4);
    for (var q = 0; q < 8; q++) { a[2 * q] = coefs[q][0]; a[2 * q + 1] = coefs[q][1]; }
    if (!stepScalar(a, Z[0][0], Z[0][1], Z[1][0], Z[1][1], out)) return null;
    return [[out[0], out[1]], [out[2], out[3]]];
  }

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
   * ordered by least marked index, each in cycle order starting from its least marked index.
   * Returns {cycles: [[...]], cycleOf: [index or -1 per marked]}. */
  function markedCycles(member, cls) {
    var mp = member.map, n = mp.length, seen = {}, out = [];
    for (var s = 0; s < n; s++) {
      var path = [], x = s;
      while (path.indexOf(x) < 0) { path.push(x); x = mp[x]; }
      var cyc = path.slice(path.indexOf(x));
      var key = Math.min.apply(null, cyc);
      if (seen[key]) continue;
      seen[key] = true;
      var r = cyc.indexOf(key);
      cyc = cyc.slice(r).concat(cyc.slice(0, r));       // start at the least index
      if (cyc.some(function (i) { return cls.marked[i].critical; })) out.push(cyc);
    }
    out.sort(function (a, b) { return a[0] - b[0]; });
    var cycleOf = [];
    for (var i = 0; i < n; i++) cycleOf.push(-1);
    out.forEach(function (c, j) { c.forEach(function (i) { cycleOf[i] = j; }); });
    return { cycles: out, cycleOf: cycleOf };
  }

  /* The structure of the marked-cycle points (no t): list in global order of
   * {i: marked index, cyc, pos, n: cycle length, base, g: global number, entry: legend palette entry}.
   * entry = base + ((pos - 1) mod n): the colour of the basin component that contains a_g itself. */
  function cycleStructure(member, cls) {
    var mc = markedCycles(member, cls), out = [], base = 0;
    mc.cycles.forEach(function (cyc, c) {
      var n = cyc.length;
      cyc.forEach(function (i, pos) {
        out.push({ i: i, cyc: c, pos: pos, n: n, base: base, g: out.length, entry: base + ((pos - 1) % n + n) % n });
      });
      base += n;
    });
    return out;
  }

  /* Points of the marked attracting cycles at t, in global order: cycleStructure entries plus pt. */
  function cyclePoints(member, cls, t) {
    var pts = markedPoints(cls, t);
    return cycleStructure(member, cls).map(function (s) {
      return { pt: pts[s.i], cyc: s.cyc, i: s.i, pos: s.pos, n: s.n, base: s.base, g: s.g, entry: s.entry };
    });
  }

  /* Relative capture radii th_g = delta * min(1, min_{h != g} chordal(a_g, a_h)) (E l.152-154).
   * A point that is 0/0 gets th = 0 (never captures) and is not used for the others. */
  function thresholds(cp, delta) {
    return cp.map(function (p, g) {
      if (!p.pt) return 0;
      var m = 1;
      for (var h = 0; h < cp.length; h++) if (h !== g && cp[h].pt) m = Math.min(m, chordal(p.pt, cp[h].pt));
      return delta * m;
    });
  }

  /* Confirmation radii: one round of a cycle maps the chordal distance d to c d^m (leading term; m = 2^number of simple
   * critical points in the cycle), c by the chain rule: spherical derivative at noncritical points, half its slope at critical
   * ones. Below r_g = (1/(4 c))^(1/(m - 1)) one round divides d by 4 or more. crit[g]: the cycle point g is critical. */
  function confirmRadii(co, cp, crit) {
    var mul = cmul, sub = csub, add = function (p, q) { return [p[0] + q[0], p[1] + q[1]]; }, sc = function (s, p) { return [s * p[0], s * p[1]]; }, ab = function (p) { return Math.sqrt(p[0] * p[0] + p[1] * p[1]); };
    var D = cp.map(function (p, g) {
      if (!p.pt) return NaN;
      var x = p.pt[0], y = p.pt[1], xx = mul(x, x), xy = mul(x, y), yy = mul(y, y);
      function G(o) { return [add(add(mul(co[o + 1], yy), sc(2, mul(co[o + 2], xy))), sc(3, mul(co[o + 3], xx))), add(add(sc(3, mul(co[o], yy)), sc(2, mul(co[o + 1], xy))), mul(co[o + 2], xx))]; }
      var n = G(0), d = G(4), N = ab(add(mul(n[0], x), mul(n[1], y))), Q = ab(add(mul(d[0], x), mul(d[1], y))), F2 = (N * N + Q * Q) / 9;
      if (!crit[g]) return Math.log(ab(sub(mul(n[0], d[1]), mul(n[1], d[0]))) / 3 / F2);
      function H(o) { return [add(sc(2, mul(co[o + 2], y)), sc(6, mul(co[o + 3], x))), add(sc(2, mul(co[o + 1], y)), sc(2, mul(co[o + 2], x))), add(sc(6, mul(co[o], y)), sc(2, mul(co[o + 1], x)))]; }
      var a = H(0), b = H(4), W = [0, 1].map(function (i) { return sub(add(mul(a[i], d[1]), mul(n[0], b[i + 1])), add(mul(a[i + 1], d[0]), mul(n[1], b[i]))); });
      return Math.log(ab(add(mul(W[0], [-y[0], y[1]]), mul(W[1], [x[0], -x[1]]))) / 6 / F2);
    });
    return cp.map(function (p, g) {
      var L = 0, m = 1;
      for (var i = 0, h = g; i < p.n; i++, h = g - p.pos + (p.pos + i) % p.n) { if (crit[h]) { L = D[h] + 2 * L; m *= 2; } else L += D[h]; }
      return m > 1 ? Math.exp(-(L + Math.log(4)) / (m - 1)) : 0;
    });
  }

  /* phase and palette entry of a capture at the cycle point s at time k */
  function captureEntry(s, k) {
    var ph = ((s.pos - 1 - k) % s.n + s.n) % s.n;
    return { phase: ph, entry: s.base + ph };
  }

  /* ---------- the fate of one point (double precision, scalar inner loop) ---------- */
  /* Fate of Zstart under the member's map at t. opts {K, delta, tolP} (defaults: CPU), optional
   * opts.coefs (8 complex, normalised), opts.cyclePts (from cyclePoints at t), opts.th (thresholds).
   * Returns {kind: 'cycle'|'other'|'none'|'degenerate', index (= cyc, -1 if not captured), cyc,
   *   i (marked index of the cycle point), g (its global number), pos, n, k (integer time: capture time,
   *   else the number of steps done), ts (smooth capture time), d, th, phase, entry (palette entry,
   *   before mod 9), period (other: 1..24), tconv (fixed-point shading time, -1 if none)}. */
  function fate(member, cls, t, Zstart, opts) {
    opts = opts || {};
    var K = opts.K !== undefined ? opts.K : CPU.K;
    var delta = opts.delta !== undefined ? opts.delta : CPU.delta;
    var tolP = opts.tolP !== undefined ? opts.tolP : CPU.tolP;
    var coefs = opts.coefs || normalizeCoefs(coeffsAt(member, t));
    var cp = opts.cyclePts || cyclePoints(member, cls, t);
    var th = opts.th || thresholds(cp, delta);
    return orbitFate(coefs, cp, th, Zstart, K, tolP, opts.ra || confirmRadii(coefs, cp, cp.map(function (p) { return !!cls.marked[p.i].critical; })), opts.free);
  }

  function result(kind, k) {
    return { kind: kind, index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: k, ts: k, d: NaN, th: NaN,
             phase: -1, entry: -1, period: 0, tconv: -1 };
  }

  function orbitFate(coefs, cp, th, Zstart, K, tolP, ra, free) {
    var a = new Float64Array(16), cm = 0;
    for (var q = 0; q < 8; q++) { a[2 * q] = coefs[q][0]; a[2 * q + 1] = coefs[q][1]; cm = Math.max(cm, Math.abs(coefs[q][0]), Math.abs(coefs[q][1])); }
    if (!(cm > 0)) return result("degenerate", 0);
    var np = cp.length, P = new Float64Array(4 * np);
    for (var j = 0; j < np; j++) {
      var pt = cp[j].pt;
      if (pt) { P[4 * j] = pt[0][0]; P[4 * j + 1] = pt[0][1]; P[4 * j + 2] = pt[1][0]; P[4 * j + 3] = pt[1][1]; }
    }
    if (!Zstart) return result("degenerate", 0);
    var x1 = Zstart[0][0], y1 = Zstart[0][1], x2 = Zstart[1][0], y2 = Zstart[1][1];
    var nn = Math.sqrt(x1 * x1 + y1 * y1 + x2 * x2 + y2 * y2);
    if (!(nn > 0) || !isFinite(nn)) return result("degenerate", 0);
    // a start that is already of unit norm (e.g. an iterate returned by step) is not rescaled, so that
    // fate(f(Z)) follows exactly the orbit of fate(Z) shifted by one step
    function caught() {
      var s = cp[pj], ce = captureEntry(s, pk), r = result("cycle", pk);
      r.index = r.cyc = s.cyc; r.i = s.i; r.g = pj; r.pos = s.pos; r.n = s.n;
      r.ts = Math.max(pk - Math.log2(Math.max(1, Math.log(Math.max(pf, 1e-30)) / Math.log(th[pj]))), 0); r.d = pf; r.th = th[pj]; r.phase = ce.phase; r.entry = ce.entry;
      return r;
    }
    if (Math.abs(nn - 1) > 1e-12) { x1 /= nn; y1 /= nn; x2 /= nn; y2 /= nn; }
    var px1 = 0, py1 = 0, px2 = 0, py2 = 0, tconv = -1, st = new Float64Array(4);
    var pk = -1, pj = 0, pf = 0;          // contact waiting to be confirmed: step, point, distance
    for (var k = 0; k <= K || (pk >= 0 && k <= K + 8 * cp[pj].n); k++) {
      if (pk >= 0 && (k - pk) % cp[pj].n === 0) {          // full rounds later: distance to the same point
        var c4 = 4 * pj, cr0 = (x1 * P[c4 + 2] - y1 * P[c4 + 3]) - (x2 * P[c4] - y2 * P[c4 + 1]), ci0 = (x1 * P[c4 + 3] + y1 * P[c4 + 2]) - (x2 * P[c4 + 1] + y2 * P[c4]), dn = Math.sqrt(cr0 * cr0 + ci0 * ci0);
        if (!(dn < th[pj])) pk = -1; else if (dn < ra[pj]) return caught(dn);
      }
      for (j = 0; j < np && pk < 0 && k <= K; j++) {
        if (!(th[j] > 0)) continue;
        var b = 4 * j;
        // chordal distance |z1 w2 - z2 w1| (both of unit norm)
        var re = (x1 * P[b + 2] - y1 * P[b + 3]) - (x2 * P[b] - y2 * P[b + 1]);
        var im = (x1 * P[b + 3] + y1 * P[b + 2]) - (x2 * P[b + 1] + y2 * P[b]);
        var d = Math.sqrt(re * re + im * im);
        if (d < th[j]) { pk = k; pj = j; pf = d; if (d < ra[j]) return caught(d); }
      }
      if (k >= 2) {
        var cr = (x1 * px2 - y1 * py2) - (x2 * px1 - y2 * py1), ci = (x1 * py2 + y1 * px2) - (x2 * py1 + y2 * px1);
        var dc = Math.sqrt(cr * cr + ci * ci);
        if (tconv < 0 && dc < TCONV.inside) tconv = k - 1;
        if (tconv >= 0 && dc > TCONV.outside) tconv = -1;
      }
      if (k < K || pk >= 0) {
        px1 = x1; py1 = y1; px2 = x2; py2 = y2;
        if (!stepScalar(a, x1, y1, x2, y2, st)) return result("degenerate", k + 1);
        x1 = st[0]; y1 = st[1]; x2 = st[2]; y2 = st[3];
      }
    }
    if (pk >= 0) return result("none", K);          // a contact that still waits for its confirmation: undecided
    var w1 = x1, v1 = y1, w2 = x2, v2 = y2, ret = [];
    for (var p = 1; p <= PERIOD_MAX; p++) {
      if (!stepScalar(a, w1, v1, w2, v2, st)) return result("degenerate", K);
      w1 = st[0]; v1 = st[1]; w2 = st[2]; v2 = st[3];
      var er = (x1 * w2 - y1 * v2) - (x2 * w1 - y2 * v1), ei = (x1 * v2 + y1 * w2) - (x2 * v1 + y2 * w1);
      ret.push([Math.sqrt(er * er + ei * ei), p]);
      var pc = Math.sqrt(er * er + ei * ei) < tolP ? (RULE.mult ? cycle3(a, x1, y1, x2, y2, p) : p) : 0;
      if (pc) {
        var o = result("other", K);
        o.period = pc; o.tconv = pc === 1 ? tconv : -1;
        return o;
      }
    }
    if (free && RULE.mult && RULE.search) {
      ret.sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; });
      for (p = 0; p < 6; p++) { var ps = find5(a, x1, y1, x2, y2, ret[p][1], cp); if (ps) { var os = result("other", K); os.period = ps; os.tconv = -1; return os; } }
      if (fixedAtt(a, cp.length > 0)) { var of = result("other", K); of.period = 1; of.tconv = -1; return of; }
    }
    return result("none", K);
  }

  /* (z1 : z2) -> (N : D) normalised, written into out; false if N = D = 0 */
  function stepScalar(a, x1, y1, x2, y2, out) {
    var s1r = x1 * x1 - y1 * y1, s1i = 2 * x1 * y1, s2r = x2 * x2 - y2 * y2, s2i = 2 * x2 * y2;
    var m0r = s2r * x2 - s2i * y2, m0i = s2r * y2 + s2i * x2;    // z2^3
    var m1r = x1 * s2r - y1 * s2i, m1i = x1 * s2i + y1 * s2r;    // z1 z2^2
    var m2r = s1r * x2 - s1i * y2, m2i = s1r * y2 + s1i * x2;    // z1^2 z2
    var m3r = s1r * x1 - s1i * y1, m3i = s1r * y1 + s1i * x1;    // z1^3
    var nr = a[0] * m0r - a[1] * m0i + a[2] * m1r - a[3] * m1i + a[4] * m2r - a[5] * m2i + a[6] * m3r - a[7] * m3i;
    var ni = a[0] * m0i + a[1] * m0r + a[2] * m1i + a[3] * m1r + a[4] * m2i + a[5] * m2r + a[6] * m3i + a[7] * m3r;
    var dr = a[8] * m0r - a[9] * m0i + a[10] * m1r - a[11] * m1i + a[12] * m2r - a[13] * m2i + a[14] * m3r - a[15] * m3i;
    var di = a[8] * m0i + a[9] * m0r + a[10] * m1i + a[11] * m1r + a[12] * m2i + a[13] * m2r + a[14] * m3i + a[15] * m3r;
    var n = Math.sqrt(nr * nr + ni * ni + dr * dr + di * di);
    if (!(n > 0) || !isFinite(n)) return false;
    out[0] = nr / n; out[1] = ni / n; out[2] = dr / n; out[3] = di / n;
    return true;
  }

  function paramFate(member, cls, t, opts) {
    return fate(member, cls, t, freeCritical(cls, t), opts);
  }
  /* named aliases of the two pure functions of the rule */
  var pointFate = fate, criticalFate = paramFate;

  /* Integer code of a fate (used by the GPU self-check; the shader writes the same code into red):
   * none 0, degenerate 1, other of period p -> 1 + p (2..25), capture with palette entry e -> 32 + e. */
  function fateCode(f) {
    if (f.kind === "cycle") return 32 + f.entry;
    if (f.kind === "other") return 1 + f.period;
    return f.kind === "degenerate" ? 1 : 0;
  }

  /* ---------- colours (0..255 floats, as the shader's before /255) ---------- */
  function shadeT(c, t, bands) {      // E l.88-92
    var s = Math.max(SHADE.floor, Math.min(1, 1 - SHADE.a * Math.log(1 + t) / Math.log(SHADE.logBase)));
    if (bands) s *= BANDS.c0 + BANDS.c1 * Math.cos(BANDS.w * t);
    return [c[0] * s + SHADE.grey * (1 - s), c[1] * s + SHADE.grey * (1 - s), c[2] * s + SHADE.grey * (1 - s)];
  }
  function greyT(base, t, bands) {    // E l.93
    var v = base;
    if (bands) v = base * (BANDS.g0 + BANDS.g1 * Math.cos(BANDS.gw * t)) + BANDS.g2 * (1 - Math.exp(-BANDS.g3 * t));
    return [v, v, v];
  }
  function perColor(p) { return PERPAL[p] ? PERPAL[p].slice() : [GREY_OTHER, GREY_OTHER, GREY_OTHER]; }
  function paletteColour(entry) { return PALETTE[((entry % 9) + 9) % 9]; }
  /* colour of a fate; opts {bands (default true), perCol (default false), K (the iterates used)} */
  function colourOf(f, opts) {
    opts = opts || {};
    var bands = opts.bands !== false, K = opts.K !== undefined ? opts.K : f.k;
    if (f.kind === "cycle") return shadeT(paletteColour(f.entry), f.ts, bands);
    if (f.kind === "other") {
      if (f.period === 1) return greyT(GREY_FIXED, Math.max(f.tconv, 0), bands);
      return opts.perCol ? perColor(f.period) : greyT(GREY_OTHER, K, bands);
    }
    return f.kind === "degenerate" ? DEGENERATE.slice() : UNDECIDED.slice();
  }

  /* ---------- dynamical-plane view fitted to the marked points, w and 0 (E l.194-196) ---------- */
  function fitDyn(cls, t) {
    var pts = markedPoints(cls, t).concat([freeCritical(cls, t)]).map(affine);
    pts.push([0, 0]);
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.forEach(function (z) {
      if (!z || !(cabs(z) < FIT.maxAbs)) return;
      x0 = Math.min(x0, z[0]); x1 = Math.max(x1, z[0]); y0 = Math.min(y0, z[1]); y1 = Math.max(y1, z[1]);
    });
    var span = Math.max(x1 - x0, y1 - y0, FIT.minSpan) * FIT.factor;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, r: span / 2 };
  }

  /* the first N iterates of the free critical point at t (homogeneous; null entries if degenerate) */
  function criticalOrbit(member, cls, t, N) {
    var coefs = normalizeCoefs(coeffsAt(member, t)), Z = freeCritical(cls, t), out = [];
    for (var k = 0; k < N && Z; k++) { out.push(Z); Z = step(coefs, Z); }
    return out;
  }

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
    CPU: CPU, SHADER: SHADER, PALETTE: PALETTE, PALETTE_NAMES: PALETTE_NAMES, PERPAL: PERPAL,
    GREY_FIXED: GREY_FIXED, GREY_OTHER: GREY_OTHER, UNDECIDED: UNDECIDED, DEGENERATE: DEGENERATE,
    RULE: RULE, cycle3: cycle3, find5: find5, SHADE: SHADE, BANDS: BANDS, TCONV: TCONV, PERIOD_MAX: PERIOD_MAX, ITER: ITER, DELTA: DELTA, COARSE: COARSE, FIT: FIT,
    cadd: cadd, csub: csub, cmul: cmul, cdiv: cdiv, cabs: cabs, cscale: cscale,
    evalPoly: evalPoly, coeffsAt: coeffsAt, normalizeCoefs: normalizeCoefs, normalize: normalize,
    forms: forms, step: step, chordal: chordal, ratPoint: ratPoint, markedPoints: markedPoints,
    freeCritical: freeCritical, affine: affine, markedCycles: markedCycles, cycleStructure: cycleStructure,
    cyclePoints: cyclePoints, thresholds: thresholds, confirmRadii: confirmRadii, captureEntry: captureEntry,
    fate: fate, paramFate: paramFate, pointFate: pointFate, criticalFate: criticalFate, fateCode: fateCode,
    shadeT: shadeT, greyT: greyT, perColor: perColor, paletteColour: paletteColour, colourOf: colourOf,
    fitDyn: fitDyn, criticalOrbit: criticalOrbit, maxDegrees: maxDegrees
  };
});
