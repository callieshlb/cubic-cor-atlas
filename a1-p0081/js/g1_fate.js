/* TEST COPY (T3-p): exact cycle in place of the rule of Amendment T17; otherwise the same as the template's g1_fate.js. Shared by the main
 * thread (cards, test hooks) and the render workers, so that both run the same code. Double precision, CPU.
 *   parameter u:  (x, y) = G1MATH.xyAtU(u)  ->  CORE.fate(CORE.mapData(x, y), K, delta, tolP), then the rule
 *   dynamical z of the map at (x, y): CubicCore.fate of the start z, then the rule
 * Rule: see exact() below. */
(function (root) {
  'use strict';
  const M = root.G1MATH, CC = root.CubicCore, CORE = root.CORE, ON = !!root.G1DATA.repelRule, NEAR = 1e-5;
  function degen() { return { kind: 'degenerate', index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: 0, ts: 0, d: NaN, th: NaN, phase: -1, entry: -1, period: 0, tconv: -1 }; }
  /* marked cycles without a marked critical point: lists of marked indices in cycle order */
  const CYCLES = (() => {
    const mp = CORE.MEMBER.map, seen = new Set(), out = [];
    for (let s = 0; s < mp.length; s++) {
      const path = []; let x = s;
      while (!path.includes(x)) { path.push(x); x = mp[x]; }
      const c = path.slice(path.indexOf(x)), key = Math.min(...c);
      if (seen.has(key)) continue;
      seen.add(key);
      if (!c.some(i => CORE.CLS.marked[i].critical)) out.push(c);
    }
    return out;
  })();
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  /* chordal derivative of the map at Z (unit norm): |det DF(Z)| / (3 |F(Z)|^2), F = (N, D) homogeneous of degree 3 */
  function deriv(c, Z) {
    const a = Z[0], b = Z[1], aa = mul(a, a), ab = mul(a, b), bb = mul(b, b), m = [mul(bb, b), mul(ab, b), mul(ab, a), mul(aa, a)];
    const lin = L => { const s = [0, 0]; for (const [q, v] of L) { const t = mul(q, v); s[0] += t[0]; s[1] += t[1]; } return s; }, k = (r, v) => [r * v[0], r * v[1]];
    const F = o => lin([0, 1, 2, 3].map(i => [c[o + i], m[i]]));
    const Fa = o => lin([[c[o + 1], bb], [c[o + 2], k(2, ab)], [c[o + 3], k(3, aa)]]), Fb = o => lin([[c[o], k(3, bb)], [c[o + 1], k(2, ab)], [c[o + 2], aa]]);
    const n = F(0), d = F(4), p = mul(Fa(0), Fb(4)), q = mul(Fb(0), Fa(4));
    return Math.hypot(p[0] - q[0], p[1] - q[1]) / (3 * (n[0] * n[0] + n[1] * n[1] + d[0] * d[0] + d[1] * d[1]));
  }
  function repelling(coefs, marked) {      // points of the marked cycles that repel at this map
    const out = [];
    for (const c of CYCLES) {
      if (c.some(i => !marked[i])) continue;
      let mu = 1; for (const i of c) mu *= deriv(coefs, marked[i]);
      if (mu > 1) for (const i of c) out.push(marked[i]);
    }
    return out;
  }
  /* z_K; the same arithmetic, operation for operation, as CubicCore's inner loop */
  function endPoint(coefs, Z, K) {
    const a = new Float64Array(16); for (let q = 0; q < 8; q++) { a[2 * q] = coefs[q][0]; a[2 * q + 1] = coefs[q][1]; }
    let x1 = Z[0][0], y1 = Z[0][1], x2 = Z[1][0], y2 = Z[1][1]; const nn = Math.sqrt(x1 * x1 + y1 * y1 + x2 * x2 + y2 * y2);
    if (Math.abs(nn - 1) > 1e-12) { x1 /= nn; y1 /= nn; x2 /= nn; y2 /= nn; }
    for (let k = 0; k < K; k++) {
      const s1r = x1 * x1 - y1 * y1, s1i = 2 * x1 * y1, s2r = x2 * x2 - y2 * y2, s2i = 2 * x2 * y2;
      const m0r = s2r * x2 - s2i * y2, m0i = s2r * y2 + s2i * x2, m1r = x1 * s2r - y1 * s2i, m1i = x1 * s2i + y1 * s2r;
      const m2r = s1r * x2 - s1i * y2, m2i = s1r * y2 + s1i * x2, m3r = s1r * x1 - s1i * y1, m3i = s1r * y1 + s1i * x1;
      const nr = a[0] * m0r - a[1] * m0i + a[2] * m1r - a[3] * m1i + a[4] * m2r - a[5] * m2i + a[6] * m3r - a[7] * m3i;
      const ni = a[0] * m0i + a[1] * m0r + a[2] * m1i + a[3] * m1r + a[4] * m2i + a[5] * m2r + a[6] * m3i + a[7] * m3r;
      const dr = a[8] * m0r - a[9] * m0i + a[10] * m1r - a[11] * m1i + a[12] * m2r - a[13] * m2i + a[14] * m3r - a[15] * m3i;
      const di = a[8] * m0i + a[9] * m0r + a[10] * m1i + a[11] * m1r + a[12] * m2i + a[13] * m2r + a[14] * m3i + a[15] * m3r;
      const n = Math.sqrt(nr * nr + ni * ni + dr * dr + di * di);
      x1 = nr / n; y1 = ni / n; x2 = dr / n; y2 = di / n;
    }
    return [[x1, y1], [x2, y2]];
  }
  /* T3-p: exact cycle instead of the T17 rule. A fate "other" (z_K returns after p steps) stands only if Newton finds a cycle at z_K whose multiplier is below 1; the period shown is the exact one. */
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], dv = (a, b) => { const q = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / q, (a[1] * b[0] - a[0] * b[1]) / q]; };
  /* f^n and its derivative at z in the chart c = [N0..N3, D0..D3] (coefficients of 1, z, z^2, z^3), homogeneous with running normalisation */
  function iter(c, z, n) {
    let a = z, b = [1, 0], da = [1, 0], db = [0, 0]; const k = (r, v) => [r * v[0], r * v[1]];
    for (let s = 0; s < n; s++) {
      const aa = mul(a, a), ab = mul(a, b), bb = mul(b, b), m = [mul(bb, b), mul(ab, b), mul(ab, a), mul(aa, a)], sum = L => { let x = 0, y = 0; for (const [p, q] of L) { x += p[0] * q[0] - p[1] * q[1]; y += p[0] * q[1] + p[1] * q[0]; } return [x, y]; };
      const F = o => sum([[c[o], m[0]], [c[o + 1], m[1]], [c[o + 2], m[2]], [c[o + 3], m[3]]]), Fa = o => sum([[c[o + 1], bb], [c[o + 2], k(2, ab)], [c[o + 3], k(3, aa)]]), Fb = o => sum([[c[o], k(3, bb)], [c[o + 1], k(2, ab)], [c[o + 2], aa]]);
      const n0 = F(0), d0 = F(4), na = sum([[Fa(0), da], [Fb(0), db]]), nb = sum([[Fa(4), da], [Fb(4), db]]), r = 1 / Math.sqrt(n0[0] * n0[0] + n0[1] * n0[1] + d0[0] * d0[0] + d0[1] * d0[1]);
      a = k(r, n0); b = k(r, d0); da = k(r, na); db = k(r, nb);
    }
    return [dv(a, b), dv(sub(mul(da, b), mul(a, db)), mul(b, b))];
  }
  function newton(c, z, n) {                // null unless the last step is below 1e-10
    let q = Infinity;
    for (let s = 0; s < 100; s++) {
      const [g, dg] = iter(c, z, n), st = dv(sub(g, z), sub([1, 0], dg)); q = Math.hypot(st[0], st[1]);
      if (!isFinite(q) || q > 0.5) return null;
      z = add(z, st); if (q <= 2.3e-16 * Math.hypot(z[0], z[1])) break;
    }
    return q < 1e-10 ? z : null;
  }
  const pt = (sw, z) => { const r = Math.sqrt(1 + z[0] * z[0] + z[1] * z[1]), u = [z[0] / r, z[1] / r], o = [1 / r, 0]; return sw ? [o, u] : [u, o]; };
  function exact(coefs, Z, K, p) {          // { d, mu } or null
    const z = endPoint(coefs, Z, K), sw = Math.hypot(z[0][0], z[0][1]) > Math.hypot(z[1][0], z[1][1]), c = sw ? [7, 6, 5, 4, 3, 2, 1, 0].map(i => coefs[i]) : coefs, w0 = sw ? dv(z[1], z[0]) : dv(z[0], z[1]);
    let r = null;
    for (let d = 1; d <= p; d++) {
      if (p % d) continue;
      const w = newton(c, w0, d); if (!w || CC.chordal(pt(sw, w), z) > 1e-3) continue;
      let mu = 1, Q = pt(sw, w); for (let s = 0; s < d; s++) { mu *= deriv(coefs, Q); Q = CC.step(coefs, Q); }
      r = { d, mu }; if (mu < 1) return r;
    }
    return r;
  }
  function rule(f, coefs, rep, Z, K) {
    if (f.kind !== 'other') return f;
    const e = exact(coefs, Z, K, f.period);
    return e && e.mu < 1 ? Object.assign({}, f, { period: e.d }) : Object.assign({}, f, { kind: 'none', period: 0, tconv: -1 });
  }
  const kOf = K => K === undefined ? CC.CPU.K : K;
  function paramAtU(u, K, delta, tolP) {
    const r = M.xyAtU(u);
    if (!r) return { f: degen(), code: 1, x: null, y: null, X: null, Y: null };
    const MM = CORE.mapData(r.x, r.y); let f = CORE.fate(MM, K, delta, tolP);
    if (ON && f.kind === 'other') { const c = CC.normalizeCoefs(MM.coefs); f = rule(f, c, null, MM.free, kOf(K)); }
    return { f, code: CC.fateCode(f), x: r.x, y: r.y, X: r.X, Y: r.Y };
  }
  function dynSetup(x, y, K, delta, tolP) {
    const MM = CORE.mapData(x, y), cyclePts = CORE.cyclePtsOf(MM), coefs = CC.normalizeCoefs(MM.coefs);
    return { MM, rep: null, o: { coefs, cyclePts, th: CC.thresholds(cyclePts, delta), K, delta, tolP } };
  }
  function dynAt(S, z) {
    const Z = CC.normalize([[z[0], z[1]], [1, 0]]);
    if (!Z) return degen();
    return rule(CC.fate(CORE.MEMBER, CORE.CLS, [0, 0], Z, S.o), S.o.coefs, S.rep, Z, kOf(S.o.K));
  }
  const api = { paramAtU, dynSetup, dynAt, degen, endPoint, repelling, CYCLES, exact, iter };
  root.G1FATE = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
