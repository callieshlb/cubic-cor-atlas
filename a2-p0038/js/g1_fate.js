/* Fates for a torus page with the rule of Amendment T17 (repelRule in g1_data.js); otherwise the same as the template's g1_fate.js. Shared by the main
 * thread (cards, test hooks) and the render workers, so that both run the same code. Double precision, CPU.
 *   parameter u:  (x, y) = G1MATH.xyAtU(u)  ->  CORE.fate(CORE.mapData(x, y), K, delta, tolP), then the rule
 *   dynamical z of the map at (x, y): CubicCore.fate of the start z, then the rule
 * Rule: the period test at step K also accepts an orbit that only passes a marked cycle which repels. So a fate "other" becomes "none" if z_K is within
 * chordal distance 1e-5 of a point of a marked cycle without a marked critical point and that cycle has absolute multiplier above 1. The multiplier is
 * computed at the marked points themselves. */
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
  function rule(f, coefs, rep, Z, K) {
    if (f.kind !== 'other' || !rep.length) return f;
    const z = endPoint(coefs, Z, K);
    return rep.some(P => CC.chordal(z, P) < NEAR) ? Object.assign({}, f, { kind: 'none', period: 0, tconv: -1 }) : f;
  }
  const kOf = K => K === undefined ? CC.CPU.K : K;
  function paramAtU(u, K, delta, tolP) {
    const r = M.xyAtU(u);
    if (!r) return { f: degen(), code: 1, x: null, y: null, X: null, Y: null };
    const MM = CORE.mapData(r.x, r.y); let f = CORE.fate(MM, K, delta, tolP);
    if (ON && f.kind === 'other') { const c = CC.normalizeCoefs(MM.coefs); f = rule(f, c, repelling(c, MM.marked), MM.free, kOf(K)); }
    return { f, code: CC.fateCode(f), x: r.x, y: r.y, X: r.X, Y: r.Y };
  }
  function dynSetup(x, y, K, delta, tolP) {
    const MM = CORE.mapData(x, y), cyclePts = CORE.cyclePtsOf(MM), coefs = CC.normalizeCoefs(MM.coefs);
    return { MM, rep: ON ? repelling(coefs, MM.marked) : [], o: { coefs, cyclePts, th: CC.thresholds(cyclePts, delta), K, delta, tolP } };
  }
  function dynAt(S, z) {
    const Z = CC.normalize([[z[0], z[1]], [1, 0]]);
    if (!Z) return degen();
    return rule(CC.fate(CORE.MEMBER, CORE.CLS, [0, 0], Z, S.o), S.o.coefs, S.rep, Z, kOf(S.o.K));
  }
  const api = { paramAtU, dynSetup, dynAt, degen, endPoint, repelling, CYCLES };
  root.G1FATE = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
