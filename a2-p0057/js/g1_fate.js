/* Fates for the A2-p0057 torus page (as X(2,2)'s; A, c added to the result), shared by the main thread (cards, test hooks) and the render workers, so that both
 * run the same code. Double precision, CPU.
 *   parameter u:  (x, y) = G1MATH.xyAtU(u) on A2-t016's model  ->  CORE.fate(CORE.mapData(x, y), K, delta, tolP)   (as n4.js, N4)
 *   dynamical z of the map at (x, y): CubicCore.fate (= CubicCore.pointFate) of the start z, with the core's coefficients,
 *     cycle points and thresholds at (x, y) (as CORE.fate, whose start is the free critical point instead of z).
 * Amendment 26, this page only (cubic_core.js is unchanged): where the shared rule reports a cycle (kind 'other'), attracting() below repeats its
 * period search from the same Z_K. For each p in 1..24 with chordal(Z_K, f^p(Z_K)) < tolP it solves f^p(z) = z by Newton from Z_K, reduces p to the exact
 * period q, and keeps the first cycle whose multiplier modulus is < 1; none: undecided. Captures and degenerate maps are untouched. */
(function (root) {
  'use strict';
  const M = root.G1MATH, CC = root.CubicCore, CORE = root.CORE;
  function degen() { return { kind: 'degenerate', index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: 0, ts: 0, d: NaN, th: NaN, phase: -1, entry: -1, period: 0, tconv: -1 }; }
  // one step with cubic_core.js's arithmetic, operation for operation (stepScalar), in place on s = [x1, y1, x2, y2]; false if N = D = 0
  function stepIn(a, s) {
    const x1 = s[0], y1 = s[1], x2 = s[2], y2 = s[3];
    const s1r = x1 * x1 - y1 * y1, s1i = 2 * x1 * y1, s2r = x2 * x2 - y2 * y2, s2i = 2 * x2 * y2;
    const m0r = s2r * x2 - s2i * y2, m0i = s2r * y2 + s2i * x2, m1r = x1 * s2r - y1 * s2i, m1i = x1 * s2i + y1 * s2r;
    const m2r = s1r * x2 - s1i * y2, m2i = s1r * y2 + s1i * x2, m3r = s1r * x1 - s1i * y1, m3i = s1r * y1 + s1i * x1;
    const nr = a[0] * m0r - a[1] * m0i + a[2] * m1r - a[3] * m1i + a[4] * m2r - a[5] * m2i + a[6] * m3r - a[7] * m3i;
    const ni = a[0] * m0i + a[1] * m0r + a[2] * m1i + a[3] * m1r + a[4] * m2i + a[5] * m2r + a[6] * m3i + a[7] * m3r;
    const dr = a[8] * m0r - a[9] * m0i + a[10] * m1r - a[11] * m1i + a[12] * m2r - a[13] * m2i + a[14] * m3r - a[15] * m3i;
    const di = a[8] * m0i + a[9] * m0r + a[10] * m1i + a[11] * m1r + a[12] * m2i + a[13] * m2r + a[14] * m3i + a[15] * m3r;
    const n = Math.sqrt(nr * nr + ni * ni + dr * dr + di * di);
    if (!(n > 0) || !isFinite(n)) return false;
    s[0] = nr / n; s[1] = ni / n; s[2] = dr / n; s[3] = di / n; return true;
  }
  const flat = C => { const a = new Float64Array(16); for (let q = 0; q < 8; q++) { a[2 * q] = C[q][0]; a[2 * q + 1] = C[q][1]; } return a; };
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const conj = a => [a[0], -a[1]], abs = a => Math.hypot(a[0], a[1]), dvd = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
  const chord = (s, w) => { const er = (s[0] * w[2] - s[1] * w[3]) - (s[2] * w[0] - s[3] * w[1]), ei = (s[0] * w[3] + s[1] * w[2]) - (s[2] * w[1] + s[3] * w[0]); return Math.sqrt(er * er + ei * ei); };
  const quad = (c0, c1, c2, z1, z2) => add(add(mul(c0, mul(z2, z2)), mul(c1, mul(z1, z2))), mul(c2, mul(z1, z1)));
  // F = (N, D) and DF applied to v at s, both divided by |F| (F(z1, z2) = sum_k C[k] z1^k z2^(3-k), F = (z1 dF/dz1 + z2 dF/dz2) / 3)
  function stepT(a, s, v) {
    const z1 = [s[0], s[1]], z2 = [s[2], s[3]], c = (o, k, m) => [m * a[o + 2 * k], m * a[o + 2 * k + 1]];
    const N1 = quad(c(0, 1, 1), c(0, 2, 2), c(0, 3, 3), z1, z2), N2 = quad(c(0, 0, 3), c(0, 1, 2), c(0, 2, 1), z1, z2);
    const D1 = quad(c(8, 1, 1), c(8, 2, 2), c(8, 3, 3), z1, z2), D2 = quad(c(8, 0, 3), c(8, 1, 2), c(8, 2, 1), z1, z2);
    const n = add(mul(N1, z1), mul(N2, z2)), d = add(mul(D1, z1), mul(D2, z2)), m = Math.hypot(n[0], n[1], d[0], d[1]) / 3;
    if (!(m > 0) || !isFinite(m)) return null;
    const vn = add(mul(N1, v[0]), mul(N2, v[1])), vd = add(mul(D1, v[0]), mul(D2, v[1]));
    return [[n[0] / 3 / m, n[1] / 3 / m, d[0] / 3 / m, d[1] / 3 / m], [[vn[0] / m, vn[1] / m], [vd[0] / m, vd[1] / m]]];
  }
  // f^p in the unitary chart t -> S + t S^perp at the unit vector S: g = f^p(0), lam = |(f^p)'(0)|, and one Newton step for f^p(t) = t from t = 0
  function newton(a, S, p) {
    const s1 = [S[0], S[1]], s2 = [S[2], S[3]], P = [[-s2[0], s2[1]], [s1[0], -s1[1]]]; let s = S, v = P;
    for (let k = 0; k < p; k++) { const r = stepT(a, s, v); if (!r) return null; s = r[0]; v = r[1]; }
    const dot = (x, y, q) => add(mul(x, conj(q[0])), mul(y, conj(q[1]))), B = [s1, s2];
    const al = dot([s[0], s[1]], [s[2], s[3]], B), be = dot([s[0], s[1]], [s[2], s[3]], P), dal = dot(v[0], v[1], B), dbe = dot(v[0], v[1], P);
    const g = dvd(be, al), dg = dvd(sub(mul(dbe, al), mul(be, dal)), mul(al, al)), t = dvd([-g[0], -g[1]], [dg[0] - 1, dg[1]]);
    const x = add(s1, mul(t, P[0])), y = add(s2, mul(t, P[1])), n = Math.hypot(x[0], x[1], y[0], y[1]);
    return { S: [x[0] / n, x[1] / n, y[0] / n, y[1] / n], g: abs(g), lam: abs(dg), size: abs(t) };
  }
  // the cycle of f^p near the unit vector s: { q exact period, lam multiplier modulus, dist chordal distance to s }, or null
  function cycleNear(a, s, p) {
    let S = s, ok = false, last = 1;
    for (let i = 0; i < 30 && !ok; i++) {
      const r = newton(a, S, p); if (!r || !isFinite(r.size)) return null;
      S = r.S; ok = r.size < 1e-13 || (r.size < 1e-10 && r.size >= last / 2); last = r.size;
    }
    const dist = chord(S, s); if (!ok || !(dist < 1e-3)) return null;
    for (let q = 1; q <= p; q++) if (p % q === 0) { const r = newton(a, S, q); if (q === p ? r : r && r.g < 1e-9) return { q, lam: r.lam, dist }; }
    return null;
  }
  function cycleAt(coefs, Z, p) { return cycleNear(flat(coefs), [Z[0][0], Z[0][1], Z[1][0], Z[1][1]], p); }
  function attracting(f, coefs, Zstart, K, tolP) {
    if (f.kind !== 'other') return f;
    const a = flat(coefs), s = [Zstart[0][0], Zstart[0][1], Zstart[1][0], Zstart[1][1]], n0 = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2] + s[3] * s[3]);
    if (Math.abs(n0 - 1) > 1e-12) for (let i = 0; i < 4; i++) s[i] /= n0;
    for (let k = 0; k < K; k++) stepIn(a, s);
    const w = s.slice();
    for (let p = 1; p <= CC.PERIOD_MAX; p++) {
      if (!stepIn(a, w)) break;
      if (!(chord(s, w) < tolP)) continue;
      const c = cycleNear(a, s, p);
      if (c && c.lam < 1) return Object.assign({}, f, { period: c.q, tconv: c.q === 1 ? f.tconv : -1, mult: c.lam });
    }
    return Object.assign({}, f, { kind: 'none', period: 0, tconv: -1 });
  }
  function paramAtU(u, K, delta, tolP) {
    const r = M.xyAtU(u);
    if (!r) return { f: degen(), code: 1, x: null, y: null, A: null, c: null, X: null, Y: null };
    const MM = CORE.mapData(r.x, r.y), f = attracting(CORE.fate(MM, K, delta, tolP), CC.normalizeCoefs(MM.coefs), MM.free, K, tolP);
    return { f, code: CC.fateCode(f), x: r.x, y: r.y, A: r.A, c: r.c, X: r.X, Y: r.Y };
  }
  function dynSetup(x, y, K, delta, tolP) {
    const MM = CORE.mapData(x, y), cyclePts = CORE.cyclePtsOf(MM);
    return { MM, o: { coefs: CC.normalizeCoefs(MM.coefs), cyclePts, th: CC.thresholds(cyclePts, delta), K, delta, tolP } };
  }
  function dynAt(S, z) {
    const Z = CC.normalize([[z[0], z[1]], [1, 0]]);
    if (!Z) return degen();
    return attracting(CC.fate(CORE.MEMBER, CORE.CLS, [0, 0], Z, S.o), S.o.coefs, Z, S.o.K, S.o.tolP);
  }
  const api = { paramAtU, dynSetup, dynAt, degen, attracting, cycleAt };
  root.G1FATE = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
