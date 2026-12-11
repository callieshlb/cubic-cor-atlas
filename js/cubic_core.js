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
 *   Relative capture radius: th_g = delta * min(1, min over ALL OTHER marked points b of chordal(a_g, b))
 *   (changed 2026-12-11 from "the other marked-cycle points", site_build/parity/PARITY.md section 1).
 *   For k = 0, 1, ..., K: if chordal(Z_k, a_g) < th_g for a marked-cycle point (tested in global order),
 *   the orbit is captured at a_g at time k. (The start point is tested: a start at a_g is captured at
 *   time 0.) Otherwise, if k < K, Z_{k+1} = f(Z_k).
 *   Captured: phase = (pos - 1 - k) mod n (the rat2 rule "(j - 1 - t) mod n"; with the start tested at
 *   time 0 this gives the rat2 colours exactly: a start near a_pos gets phase pos - 1 there and here),
 *   palette entry = base(c) + phase, colour PALETTE[entry mod 9], shaded by the smooth capture time
 *   ts = max(0, k - log(max(1, ln d / ln th_g)) / log(e_c)), d = chordal(Z_k, a_g), e_c = the largest local degree
 *   (the data's weight, 2 or 3) of the marked critical points on cycle c (2026-12-11; before: log2, i.e. e_c = 2).
 *   Not captured after K steps: with Z = Z_K, the least p in 1..24 with chordal(Z, f^p(Z)) < tolP is the
 *   period ("other"; p = 1 is an attracting fixed point). No such p: "none" (undecided).
 *   Degenerate: the start point is 0/0, or an iterate has N = D = 0 (only where the degree drops), or
 *   the 8 coefficients at t all vanish; in the parameter plane (paramFate) also "too close to a puncture": two
 *   marked points within chordal distance PUNCT = 1e-7 of each other at t (2026-12-11).
 * Rotation of the parameter sphere (2026-12-11, PARITY.md section 3): rotateFamily(member, cls, R) returns the
 *   member and class re-written in the chart u, t = R(u) = (a u - conj b) / (b u + conj a), by
 *   P_u(u) = P(R(u)) (b u + conj a)^m (m = the largest degree of the eight map polynomials, resp. of num and den of
 *   one position); the common factor cancels projectively, so every function below works unchanged in u.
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
  var PERIOD_MAX = 24;                                // l.39, l.149
  var ITER = { min: 50, max: 4000, step: 50, key: 100 };                // l.144
  var DELTA = { def: 1e-3, log10min: -5, log10max: -1, log10step: 0.25 };   // l.146-147
  var COARSE = { scale: 0.4, K: 150, idleMs: 220 };   // l.113-114, l.145
  var FIT = { maxAbs: 1e3, minSpan: 1.5, factor: 1.8 };                // l.195-196

  var CPU = { K: 600, delta: 1e-3, tolP: 1e-7 };                         // double precision (l.160: tolP 1e-7)
  // SHADER: the rat2 defaults; since 2026-12-11 the fixed reference settings of the float32 emulation test
  // (site_build/port_test_core.js). The page's own defaults are VIEW (parameter iterates 2000, the owner's choice).
  var SHADER = { K: 600, Kparam: 600, Kdyn: 500, delta: 1e-3, tolP: 1e-5 };   // l.143, l.146, l.148
  var VIEW = { Kparam: 2000, Kdyn: 500, delta: 1e-3, tolP: 1e-5 };    // E96 A.5 (2000); rat2 l.143 (500)
  var PUNCT = 1e-7;                                   // "too close to a puncture": two marked points this close (chordal)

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

  /* Horner, coefficients in increasing powers of t, complex t. A coefficient is a number (real) or, in the
   * classes over Q(omega) added 2026-12-11, a pair [re, im]; a list of numbers is evaluated exactly as before. */
  function evalPoly(coeffs, t) {
    var re = 0, im = 0;
    for (var i = coeffs.length - 1; i >= 0; i--) {
      var c = coeffs[i];
      if (typeof c === "number") {
        var nr = re * t[0] - im * t[1] + c;
        im = re * t[1] + im * t[0];
        re = nr;
      } else {
        var nr2 = re * t[0] - im * t[1] + c[0];
        im = re * t[1] + im * t[0] + c[1];
        re = nr2;
      }
    }
    return [re, im];
  }
  /* a coefficient as [re, im] (numbers or pairs) */
  function coefPair(c) { return typeof c === "number" ? [c, 0] : [c[0], c[1]]; }
  function coefIsZero(c) { return typeof c === "number" ? c === 0 : (c[0] === 0 && c[1] === 0); }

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
      var n = cyc.length, e = 2;
      cyc.forEach(function (i) { var m = cls.marked[i]; if (m.critical) e = Math.max(e, m.weight >= 2 ? m.weight : 2); });
      cyc.forEach(function (i, pos) {
        out.push({ i: i, cyc: c, pos: pos, n: n, base: base, g: out.length, entry: base + ((pos - 1) % n + n) % n, e: e });
      });
      base += n;
    });
    return out;
  }

  /* Points of the marked attracting cycles at t, in global order: cycleStructure entries plus pt.
   * The list carries .all = every marked point at t (by marked index), used by thresholds. Optional pts: the
   * marked points at t, already computed. */
  function cyclePoints(member, cls, t, pts) {
    pts = pts || markedPoints(cls, t);
    var out = cycleStructure(member, cls).map(function (s) {
      return { pt: pts[s.i], cyc: s.cyc, i: s.i, pos: s.pos, n: s.n, base: s.base, g: s.g, entry: s.entry, e: s.e };
    });
    out.all = pts;
    return out;
  }

  /* Relative capture radii th_g = delta * min(1, min over the other marked points b of chordal(a_g, b)) (E l.152-154;
   * "the other marked points" since 2026-12-11). all: every marked point by marked index (default cp.all); without
   * it (a list made by hand) the other marked-cycle points are used, the rule before 2026-12-11.
   * A point that is 0/0 gets th = 0 (never captures) and is not used for the others. */
  function thresholds(cp, delta, all) {
    all = all || cp.all;
    return cp.map(function (p, g) {
      if (!p.pt) return 0;
      var m = 1;
      if (all) { for (var i = 0; i < all.length; i++) if (i !== p.i && all[i]) m = Math.min(m, chordal(p.pt, all[i])); }
      else { for (var h = 0; h < cp.length; h++) if (h !== g && cp[h].pt) m = Math.min(m, chordal(p.pt, cp[h].pt)); }
      return delta * m;
    });
  }
  /* least chordal distance between two marked points (0/0 points skipped); Infinity if fewer than two */
  function minMarkedGap(pts) {
    var m = Infinity;
    for (var i = 0; i < pts.length; i++) for (var j = i + 1; j < pts.length; j++) if (pts[i] && pts[j]) m = Math.min(m, chordal(pts[i], pts[j]));
    return m;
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
    return orbitFate(coefs, cp, th, Zstart, K, tolP);
  }

  function result(kind, k) {
    return { kind: kind, index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: k, ts: k, d: NaN, th: NaN,
             phase: -1, entry: -1, period: 0, tconv: -1 };
  }

  function orbitFate(coefs, cp, th, Zstart, K, tolP) {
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
    if (Math.abs(nn - 1) > 1e-12) { x1 /= nn; y1 /= nn; x2 /= nn; y2 /= nn; }
    var px1 = 0, py1 = 0, px2 = 0, py2 = 0, tconv = -1, st = new Float64Array(4);
    for (var k = 0; k <= K; k++) {
      for (j = 0; j < np; j++) {
        if (!(th[j] > 0)) continue;
        var b = 4 * j;
        // chordal distance |z1 w2 - z2 w1| (both of unit norm)
        var re = (x1 * P[b + 2] - y1 * P[b + 3]) - (x2 * P[b] - y2 * P[b + 1]);
        var im = (x1 * P[b + 3] + y1 * P[b + 2]) - (x2 * P[b + 1] + y2 * P[b]);
        var d = Math.sqrt(re * re + im * im);
        if (d < th[j]) {
          var s = cp[j], ce = captureEntry(s, k);
          var q = Math.max(1, Math.log(Math.max(d, 1e-30)) / Math.log(th[j]));
          var ts = k - (s.e === 3 ? Math.log(q) / LN3 : Math.log2(q));   // log base e_c (2: log2 exactly as before)
          var r = result("cycle", k);
          r.index = r.cyc = s.cyc; r.i = s.i; r.g = j; r.pos = s.pos; r.n = s.n;
          r.ts = Math.max(ts, 0); r.d = d; r.th = th[j]; r.phase = ce.phase; r.entry = ce.entry;
          return r;
        }
      }
      if (k >= 2) {
        var cr = (x1 * px2 - y1 * py2) - (x2 * px1 - y2 * py1), ci = (x1 * py2 + y1 * px2) - (x2 * py1 + y2 * px1);
        var dc = Math.sqrt(cr * cr + ci * ci);
        if (tconv < 0 && dc < TCONV.inside) tconv = k - 1;
        if (tconv >= 0 && dc > TCONV.outside) tconv = -1;
      }
      if (k < K) {
        px1 = x1; py1 = y1; px2 = x2; py2 = y2;
        if (!stepScalar(a, x1, y1, x2, y2, st)) return result("degenerate", k + 1);
        x1 = st[0]; y1 = st[1]; x2 = st[2]; y2 = st[3];
      }
    }
    var w1 = x1, v1 = y1, w2 = x2, v2 = y2;
    for (var p = 1; p <= PERIOD_MAX; p++) {
      if (!stepScalar(a, w1, v1, w2, v2, st)) return result("degenerate", K);
      w1 = st[0]; v1 = st[1]; w2 = st[2]; v2 = st[3];
      var er = (x1 * w2 - y1 * v2) - (x2 * w1 - y2 * v1), ei = (x1 * v2 + y1 * w2) - (x2 * v1 + y2 * w1);
      if (Math.sqrt(er * er + ei * ei) < tolP) {
        var o = result("other", K);
        o.period = p; o.tconv = p === 1 ? tconv : -1;
        return o;
      }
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

  /* the fate of the free critical point at t; "degenerate" with .puncture = true where two marked points are within
   * PUNCT (chordal) of each other (too close to a puncture of the curve) */
  function paramFate(member, cls, t, opts) {
    opts = opts || {};
    var pts = markedPoints(cls, t);
    if (minMarkedGap(pts) < PUNCT) { var r = result("degenerate", 0); r.puncture = true; return r; }
    var o = {};
    for (var key in opts) o[key] = opts[key];
    if (!o.cyclePts) o.cyclePts = cyclePoints(member, cls, t, pts);
    return fate(member, cls, t, freeCritical(cls, t), o);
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

  /* ---------- rotations of the parameter sphere (PARITY.md section 3) ---------- */
  var LN3 = Math.log(3);
  function conj(a) { return [a[0], -a[1]]; }
  function rotIdentity() { return { a: [1, 0], b: [0, 0] }; }
  function rotIsIdentity(R) { return !R || (R.b[0] === 0 && R.b[1] === 0 && R.a[0] === 1 && R.a[1] === 0); }
  function rotNormalize(R) {
    var n = Math.sqrt(R.a[0] * R.a[0] + R.a[1] * R.a[1] + R.b[0] * R.b[0] + R.b[1] * R.b[1]);
    return { a: [R.a[0] / n, R.a[1] / n], b: [R.b[0] / n, R.b[1] / n] };
  }
  /* t = R(u), homogeneous: [a u1 - conj(b) u2 : b u1 + conj(a) u2] */
  function rotApplyH(R, U) {
    return [csub(cmul(R.a, U[0]), cmul(conj(R.b), U[1])), cadd(cmul(R.b, U[0]), cmul(conj(R.a), U[1]))];
  }
  /* u = R^-1(t), homogeneous: [conj(a) t1 + conj(b) t2 : -b t1 + a t2] */
  function rotInvH(R, T) {
    return [cadd(cmul(conj(R.a), T[0]), cmul(conj(R.b), T[1])), csub(cmul(R.a, T[1]), cmul(R.b, T[0]))];
  }
  /* (R1 o R2)(u) = R1(R2(u)) */
  function rotCompose(R1, R2) {
    var a = csub(cmul(R1.a, R2.a), cmul(conj(R1.b), R2.b)), b = cadd(cmul(R1.b, R2.a), cmul(conj(R1.a), R2.b));
    return rotNormalize({ a: a, b: b });
  }
  function rotInverse(R) { return { a: conj(R.a), b: [-R.b[0], -R.b[1]] }; }
  /* u -> 1/u (rotation by pi about the real axis): a = 0, b = i */
  var ROT_SWAP = { a: [0, 0], b: [0, 1] };
  /* stereographic image on the unit sphere of the affine point u (null = infinity, the north pole) */
  function sphereOf(u) {
    if (!u) return [0, 0, 1];
    var r2 = u[0] * u[0] + u[1] * u[1];
    return [2 * u[0] / (r2 + 1), 2 * u[1] / (r2 + 1), (r2 - 1) / (r2 + 1)];
  }
  /* the rotation of the sphere (right hand, angle th) about the unit axis n, as an R (stereographic projection from
   * the north pole (0, 0, 1) = infinity): a = cos(th/2) + i n_z sin(th/2), b = (n_y + i n_x) sin(th/2).
   * Checked against Rodrigues' formula on the sphere (relative error 1.6e-15 over 50 random axes and angles, 2026-12-11). */
  function rotAxisAngle(n, th) {
    var c = Math.cos(th / 2), s = Math.sin(th / 2);
    return rotNormalize({ a: [c, n[2] * s], b: [n[1] * s, n[0] * s] });
  }
  /* the rotation along the great circle that takes the affine point p to q (null = infinity) */
  function rotTaking(p, q) {
    var P = sphereOf(p), Q = sphereOf(q);
    var ax = [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]];
    var sn = Math.sqrt(ax[0] * ax[0] + ax[1] * ax[1] + ax[2] * ax[2]), cs = P[0] * Q[0] + P[1] * Q[1] + P[2] * Q[2];
    if (!(sn > 1e-300)) {
      if (cs > 0) return rotIdentity();
      // antipodal: any axis orthogonal to P
      var o = Math.abs(P[2]) < 0.9 ? [P[1], -P[0], 0] : [0, P[2], -P[1]], on = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]);
      return rotAxisAngle([o[0] / on, o[1] / on, o[2] / on], Math.PI);
    }
    return rotAxisAngle([ax[0] / sn, ax[1] / sn, ax[2] / sn], Math.atan2(sn, cs));
  }
  /* polynomial products (coefficient lists of complex numbers, increasing powers) */
  function pmul(p, q) {
    var out = [];
    for (var i = 0; i < p.length + q.length - 1; i++) out.push([0, 0]);
    for (i = 0; i < p.length; i++) for (var j = 0; j < q.length; j++) out[i + j] = cadd(out[i + j], cmul(p[i], q[j]));
    return out;
  }
  function polyDeg(p) { var d = p.length - 1; while (d > 0 && coefIsZero(p[d])) d--; return d; }
  /* P_u(u) = sum_i c_i (a u - conj b)^i (b u + conj a)^(m - i); a zero polynomial stays [0] */
  function rotatePoly(c, m, R) {
    if (c.every(coefIsZero)) return [0];
    var A = [[-R.b[0], R.b[1]], R.a.slice()], B = [conj(R.a), R.b.slice()];
    var Ap = [[[1, 0]]], Bp = [[[1, 0]]];
    for (var k = 1; k <= m; k++) { Ap.push(pmul(Ap[k - 1], A)); Bp.push(pmul(Bp[k - 1], B)); }
    var out = [];
    for (k = 0; k <= m; k++) out.push([0, 0]);
    for (var i = 0; i < c.length; i++) {
      if (coefIsZero(c[i])) continue;
      var term = pmul(Ap[i], Bp[m - i]), ci = coefPair(c[i]);
      for (k = 0; k < term.length; k++) out[k] = cadd(out[k], cmul(ci, term[k]));
    }
    return out;
  }
  function rotateRat(r, R) {
    if (!r || r.inf) return r;
    var m = Math.max(polyDeg(r.num), polyDeg(r.den));
    return { num: rotatePoly(r.num, m, R), den: rotatePoly(r.den, m, R) };
  }
  /* the member and class in the chart u (t = R(u)); with R the identity the originals are returned */
  function rotateFamily(member, cls, R) {
    if (rotIsIdentity(R)) return { mem: member, cls: cls };
    var m = 0;
    member.N.concat(member.D).forEach(function (p) { m = Math.max(m, polyDeg(p)); });
    var mem = {}, c = {}, k;
    for (k in member) mem[k] = member[k];
    for (k in cls) c[k] = cls[k];
    mem.N = member.N.map(function (p) { return rotatePoly(p, m, R); });
    mem.D = member.D.map(function (p) { return rotatePoly(p, m, R); });
    mem.rotatedFrom = member;
    c.marked = cls.marked.map(function (q) { var o = {}; for (var kk in q) o[kk] = q[kk]; o.pos = rotateRat(q.pos, R); return o; });
    c.w = rotateRat(cls.w, R);
    c.rotatedFrom = cls;
    return { mem: mem, cls: c };
  }
  /* Where to evaluate the family at the homogeneous parameter T = [t1, t2]: {mem, cls, t}. For |t| <= 1e6 the
   * originals at the affine t (exactly as before 2026-12-11); beyond, and at t = infinity, the family in the chart
   * s = 1/t (the reversed polynomials, rotateFamily with u -> 1/u), at s. */
  function familyAt(member, cls, T) {
    var t = affine(normalize(T));
    if (t && cabs(t) <= 1e6) {
      var a = cabs(T[1]) > 0 && T[1][0] === 1 && T[1][1] === 0 ? T[0].slice() : t;   // [t, 1] exactly as given
      return { mem: member, cls: cls, t: a };
    }
    var f = rotateFamily(member, cls, ROT_SWAP), s = t ? cdiv([1, 0], t) : [0, 0];
    // u -> 1/u is t = R(u) with R = ROT_SWAP: t = -conj(b) / (b u) = 1/u, so u = s
    return { mem: f.mem, cls: f.cls, t: s };
  }

  /* Maximum degree in t over a list of classes: {nd, pos, marked}. */
  function maxDegrees(classes) {
    var deg = function (p) { var d = p.length - 1; while (d > 0 && coefIsZero(p[d])) d--; return d; };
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
    CPU: CPU, SHADER: SHADER, VIEW: VIEW, PUNCT: PUNCT, PALETTE: PALETTE, PALETTE_NAMES: PALETTE_NAMES, PERPAL: PERPAL,
    GREY_FIXED: GREY_FIXED, GREY_OTHER: GREY_OTHER, UNDECIDED: UNDECIDED, DEGENERATE: DEGENERATE,
    SHADE: SHADE, BANDS: BANDS, TCONV: TCONV, PERIOD_MAX: PERIOD_MAX, ITER: ITER, DELTA: DELTA, COARSE: COARSE, FIT: FIT,
    cadd: cadd, csub: csub, cmul: cmul, cdiv: cdiv, cabs: cabs, cscale: cscale,
    evalPoly: evalPoly, coefPair: coefPair, coefIsZero: coefIsZero, coeffsAt: coeffsAt, normalizeCoefs: normalizeCoefs, normalize: normalize,
    forms: forms, step: step, chordal: chordal, ratPoint: ratPoint, markedPoints: markedPoints,
    freeCritical: freeCritical, affine: affine, markedCycles: markedCycles, cycleStructure: cycleStructure,
    cyclePoints: cyclePoints, thresholds: thresholds, captureEntry: captureEntry,
    fate: fate, paramFate: paramFate, pointFate: pointFate, criticalFate: criticalFate, fateCode: fateCode,
    shadeT: shadeT, greyT: greyT, perColor: perColor, paletteColour: paletteColour, colourOf: colourOf,
    fitDyn: fitDyn, criticalOrbit: criticalOrbit, maxDegrees: maxDegrees, minMarkedGap: minMarkedGap,
    rotIdentity: rotIdentity, rotIsIdentity: rotIsIdentity, rotNormalize: rotNormalize, rotApplyH: rotApplyH, rotInvH: rotInvH,
    rotCompose: rotCompose, rotInverse: rotInverse, ROT_SWAP: ROT_SWAP, sphereOf: sphereOf, rotAxisAngle: rotAxisAngle,
    rotTaking: rotTaking, rotatePoly: rotatePoly, rotateRat: rotateRat, rotateFamily: rotateFamily, familyAt: familyAt, polyDeg: polyDeg
  };
});
