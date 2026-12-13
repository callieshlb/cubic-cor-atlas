/* X04 colouring rule with capture confirmed by contraction (features bundle 1b, Amendment A; verifier atlas-verify-x04-f1a 185ef9f8).
 * The CubicCore rule (js/cubic_core.js, unchanged) captures an orbit at time k as soon as chord(Z_k, X) < th_X for a point X of a marked
 * attracting cycle. Near a NON-critical cycle point (c = g(1), g^2(1), g^3(1)) the radius th_X can exceed the true immediate basin, and
 * escaping orbits that pass by are called captured (the verifier: about 60 of 81 coloured cells at C k=1 #7). Here a hit is accepted only
 * if the orbit comes back closer after one and after two turns of the cycle: chord(Z_{k+n}, X) < th_X and chord(Z_{k+2n}, X) < th_X, each
 * strictly smaller than the previous distance (or below min(max(1e-5 th_X, 1e-6), 1e-2 th_X), bundle 1c / Amendment F). Otherwise iteration continues and the point is tested again later.
 * The pane uses this test (js/dynpane.js shader and fate()). The DISK does not (Amendment C, 2026-12-12): its shader and its CPU path
 * keep the 1a rule (X04Core.paramFate / CubicCore.fate, no contraction test); paramFate below is no longer called by the page.
 * Unmarked attracting cycle Q (the cycle that attracts -1, if it is neither the +1 cycle nor infinity) is found by otherCycle and shaded by
 * phase (j - k) mod p and time, palette entries 5 + (phase mod 4); flat code 100 + phase.
 * Amendment B (pane only): escape is tested before capture: |z| > R (escapeRadius) at step k is a capture by infinity at k.
 * Codes (code()): none 0, degenerate 1, other (period test) 1 + p, capture by a marked cycle 32 + entry, capture by Q 100 + phase.
 * Browser: window.X04Rule (needs window.CubicCore, window.X04Core). Complex numbers [re, im]; points homogeneous, unit norm. */
(function (root) {
  "use strict";
  var C = root.CubicCore, X = root.X04Core;
  var QMAX = 24;
  function chordH(Z, W) {     // |z1 w2 - z2 w1| for unit-norm Z, W (CubicCore.orbitFate's arithmetic)
    var re = (Z[0][0] * W[1][0] - Z[0][1] * W[1][1]) - (Z[1][0] * W[0][0] - Z[1][1] * W[0][1]);
    var im = (Z[0][0] * W[1][1] + Z[0][1] * W[1][0]) - (Z[1][0] * W[0][1] + Z[1][1] * W[0][0]);
    return Math.sqrt(re * re + im * im);
  }
  /* contraction test after a hit at distance d0 of X (cycle length n) */
  function confirm(coefs, Z, X0, th, d0, n) {
    var W = Z, prev = d0;
    for (var m = 0; m < 2; m++) {
      for (var s = 0; s < n; s++) { W = C.step(coefs, W); if (!W) return false; }
      var d = chordH(W, X0);
      if (!(d < th && (d < prev || d < Math.min(Math.max(1e-5 * th, 1e-6), 1e-2 * th)))) return false;   // bundle 1c (Amendment F): floor min(max(1e-5 th, 1e-6), 1e-2 th)
      prev = d;
    }
    return true;
  }
  /* the unmarked attracting cycle that attracts -1, or null: {pts: [Q_0 .. Q_{p-1}], p} */
  function otherCycle(A, B) {
    var coefs = X.coefsOf(A, B), Z = C.normalize([[-1, 0], [1, 0]]);
    for (var k = 0; k < 2000 && Z; k++) Z = C.step(coefs, Z);
    if (!Z) return null;
    var p = 0, W = Z;
    for (var q = 1; q <= QMAX; q++) { W = C.step(coefs, W); if (!W) return null; if (chordH(Z, W) < 1e-10) { p = q; break; } }
    if (!p) return null;
    var cp = X.cyclePtsOf(A, B);
    for (var j = 0; j < cp.length; j++) if (cp[j].pt && chordH(Z, cp[j].pt) < 1e-6) return null;   // -1 goes to a marked cycle
    var pts = [Z];
    for (q = 1; q < p; q++) pts.push(C.step(coefs, pts[q - 1]));
    return { pts: pts, p: p };
  }
  /* everything the pane needs at (A, B): coefficients, marked cycle points + thresholds, Q + thresholds */
  function pre(A, B, delta, withQ) {
    var coefs = X.coefsOf(A, B), cp = X.cyclePtsOf(A, B), th = C.thresholds(cp, delta), Q = withQ ? otherCycle(A, B) : null, thQ = [];
    if (Q) Q.pts.forEach(function (P, j) {
      var m = 1;
      Q.pts.forEach(function (R, h) { if (h !== j) m = Math.min(m, chordH(P, R)); });
      cp.forEach(function (c) { if (c.pt) m = Math.min(m, chordH(P, c.pt)); });
      thQ.push(delta * m);
    });
    return { coefs: coefs, cyclePts: cp, th: th, Q: Q, thQ: thQ, delta: delta, R: withQ ? escapeRadius(A, B) : Infinity };
  }
  function res(kind, k) { return { kind: kind, index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: k, ts: k, d: NaN, th: NaN, phase: -1, entry: -1, period: 0, tconv: -1 }; }
  /* fate of Zstart (homogeneous) under the map of P = pre(...); opts {K, tolP} */
  function fate(P, Zstart, opts) {
    var K = opts.K, tolP = opts.tolP, coefs = P.coefs, cp = P.cyclePts, th = P.th, Q = P.Q, thQ = P.thQ;
    if (!Zstart) return res("degenerate", 0);
    var Z = C.normalize(Zstart); if (!Z) return res("degenerate", 0);
    var Zp = Z, tconv = -1;
    var Rr = P.R, jInf = -1;
    for (var q0 = 0; q0 < cp.length; q0++) if (cp[q0].i === 4) jInf = q0;
    for (var k = 0; k <= K; k++) {
      if (isFinite(Rr) && jInf >= 0 && Math.hypot(Z[0][0], Z[0][1]) > Rr * Math.hypot(Z[1][0], Z[1][1])) {   // Amendment B: escape first
        var sI = cp[jInf], rI = res("cycle", k), ceI = C.captureEntry(sI, k);
        rI.index = rI.cyc = sI.cyc; rI.i = sI.i; rI.g = jInf; rI.pos = sI.pos; rI.n = sI.n; rI.ts = k; rI.phase = ceI.phase; rI.entry = ceI.entry; rI.escR = true;
        return rI;
      }
      for (var j = 0; j < cp.length; j++) {
        if (!(th[j] > 0) || !cp[j].pt) continue;
        var d = chordH(Z, cp[j].pt);
        if (d < th[j] && confirm(coefs, Z, cp[j].pt, th[j], d, cp[j].n)) {
          var s = cp[j], ce = C.captureEntry(s, k), r = res("cycle", k);
          r.index = r.cyc = s.cyc; r.i = s.i; r.g = j; r.pos = s.pos; r.n = s.n; r.d = d; r.th = th[j];
          r.ts = Math.max(0, k - Math.log2(Math.max(1, Math.log(Math.max(d, 1e-30)) / Math.log(th[j])))); r.phase = ce.phase; r.entry = ce.entry;
          return r;
        }
      }
      if (Q) for (j = 0; j < Q.p; j++) {
        var dq = chordH(Z, Q.pts[j]);
        if (dq < thQ[j] && confirm(coefs, Z, Q.pts[j], thQ[j], dq, Q.p)) {
          var r2 = res("qcycle", k), ph = ((j - k) % Q.p + Q.p) % Q.p;
          r2.phase = ph; r2.period = Q.p; r2.d = dq; r2.th = thQ[j]; r2.g = j;
          r2.ts = Math.max(0, k - Math.log2(Math.max(1, Math.log(Math.max(dq, 1e-30)) / Math.log(thQ[j]))));
          return r2;
        }
      }
      if (k >= 2) { var dc = chordH(Z, Zp); if (tconv < 0 && dc < C.TCONV.inside) tconv = k - 1; if (tconv >= 0 && dc > C.TCONV.outside) tconv = -1; }
      if (k < K) { Zp = Z; Z = C.step(coefs, Z); if (!Z) return res("degenerate", k + 1); }
    }
    var W = Z;
    for (var p = 1; p <= C.PERIOD_MAX; p++) {
      W = C.step(coefs, W); if (!W) return res("degenerate", K);
      if (chordH(Z, W) < tolP) { var o = res("other", K); o.period = p; o.tconv = p === 1 ? tconv : -1; return o; }
    }
    return res("none", K);
  }
  function code(f) {
    if (f.kind === "qcycle") return 100 + f.phase;
    return C.fateCode(f);
  }
  /* the disk: fate of the free critical point -1 at (A, B), marked targets only (CubicCore.fate's result shape) */
  function paramFate(A, B, opts) {
    var P = pre(A, B, opts.delta, false);
    return fate(P, C.normalize([[-1, 0], [1, 0]]), { K: opts.K, tolP: opts.tolP });
  }
  /* escape radius: the smallest R >= 2 with |A| R^3 - 3 |A| R - |B| >= 2 R (then |g(w)| > |w| beyond R) */
  function escapeRadius(A, B) {
    var a = Math.hypot(A[0], A[1]), b = Math.hypot(B[0], B[1]), f = function (R) { return a * R * R * R - 3 * a * R - b - 2 * R; };
    if (!(a > 0)) return Infinity;
    var lo = 2, hi = 2;
    if (f(lo) >= 0) return lo;
    while (f(hi) < 0 && hi < 1e300) hi *= 2;
    for (var i = 0; i < 100; i++) { var m = (lo + hi) / 2; if (f(m) >= 0) hi = m; else lo = m; }
    return hi;
  }
  root.X04Rule = { chordH: chordH, confirm: confirm, otherCycle: otherCycle, pre: pre, fate: fate, code: code, paramFate: paramFate,
                   escapeRadius: escapeRadius, QMAX: QMAX };
})(typeof self !== "undefined" ? self : this);
