/* A1-p0117 only, repair R23 (t33/REGISTRATION_R23.md). Loaded after g1_fate.js and before js/torus_slow.js, in the page and in its render workers; no other file is changed.
 * Within 0.02 of puncture 23, where (x, y) -> (1, 1), the coefficients of the map in z lose z - 1 in double precision. There the parameter picture uses the same map in the
 * coordinate tau = (z - 1) / |y - 1|, with a = x - 1 and b = y - 1 from the series of that place without its constant term 1. The dynamical plane is not changed.
 * How: G1MATH.xyAtU marks x with a hidden property `near` = { coefs, marked, free }, CORE.mapData returns it. So G1FATE.paramAtU and TORUS_SLOW work as they are. */
(function (root) {
  'use strict';
  const M = root.G1MATH, CC = root.CubicCore, CORE = root.CORE, F = root.G1FATE, G = root.G1DATA, P = G.local[22], RAD = 0.02, W1lo = G.W1lo || [0, 0], W2lo = G.W2lo || [0, 0], ulo = P.ulo || [0, 0];
  const mul = M.cm, sc = (k, ...v) => v.reduce((p, q) => mul(p, q), [k, 0]), sum = (...v) => v.reduce((p, q) => [p[0] + q[0], p[1] + q[1]]);
  /* s = u - (centre + n1 W1 + n2 W2) in double-double, as g1_math.js */
  function twoSum(a, b) { const s = a + b, bb = s - a; return [s, (a - (s - bb)) + (b - bb)]; }
  function twoProd(a, b) { const p = a * b; let t = 134217729 * a; const ah = t - (t - a), al = a - ah; t = 134217729 * b; const bh = t - (t - b), bl = b - bh; return [p, ((ah * bh - p) + ah * bl + al * bh) + al * bl]; }
  function offset(u) {
    const ab = M.coords([u[0] - P.u[0], u[1] - P.u[1]]), n1 = Math.round(ab[0]), n2 = Math.round(ab[1]);      // the disc is far smaller than the cell: this is the nearest copy for every u inside it
    return [0, 1].map(c => {
      const p1 = twoProd(n1, M.W1[c]), p2 = twoProd(n2, M.W2[c]); let hi = 0, lo = 0;
      for (const t of [P.u[c], ulo[c], p1[0], p1[1], n1 * W1lo[c], p2[0], p2[1], n2 * W2lo[c]]) { const r = twoSum(hi, t); hi = r[0]; lo += r[1]; }
      const k = twoSum(hi, lo), d = twoSum(u[c], -k[0]); return d[0] + (d[1] - k[1]);
    });
  }
  function tail(c, s) { let r = [0, 0]; for (let i = c.length - 1; i >= 1; i--) r = sum(mul(r, s), c[i]); return mul(r, s); }       // series without its constant term
  function nearMap(u) {      // null outside the disc and at its centre
    const s = offset(u), m = Math.hypot(s[0], s[1]); if (!(m < RAD) || m === 0) return null;
    const a = tail(P.x.c, s), b = tail(P.y.c, s), l = Math.hypot(b[0], b[1]), bb = mul(b, b), abb = mul(a, bb), aab = sc(1, a, a, b), aabb = mul(a, abb), f = sum(sc(2, a), sc(-1, a, a));
    const n = [sum(aabb, sc(-2, abb)), sum(sc(2, aabb), sc(-5, abb), sc(2, bb)), sum(sc(-2, aab), sc(-1, a, a), sc(-2, abb), sc(4, a, b), sc(2, a), sc(4, bb)), sum(sc(2, a, b), a, sc(2, bb))];      // numerator of f - 1 in t = z - 1
    const d = [abb, sum(sc(2, abb), sc(-1, bb)), sum(sc(-2, a, b), sc(-1, a), sc(4, b), [2, 0]), sum(sc(2, b), [1, 0])];                                                                              // denominator
    return { coefs: n.map((v, k) => M.csc(v, Math.pow(l, k - 3))).concat(d.map((v, k) => M.csc(v, Math.pow(l, k - 2)))), marked: [], free: CC.normalize([[f[0] / l, f[1] / l], sum([1, 0], sc(-2, a))]), a, b };
  }
  const xy = M.xyAtU, map = CORE.mapData, dyn = F.dynSetup;
  M.xyAtU = u => { const r = xy(u), near = r && nearMap(u); if (near) { r.x = r.x.slice(); Object.defineProperty(r.x, 'near', { value: near }); } return r; };
  CORE.mapData = (x, y) => x.near || map(x, y);
  F.dynSetup = (x, y, K, delta, tolP) => dyn(x.slice(), y, K, delta, tolP);      // a copy has no mark
  root.G1NEAR = { nearMap, RAD };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
