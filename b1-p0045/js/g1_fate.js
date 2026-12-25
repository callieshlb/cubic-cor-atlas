/* Fates for the torus pages (from the B2-p0007 page, unchanged code), shared by the main thread (cards, test hooks) and the render workers, so that both
 * run the same code. Double precision, CPU.
 *   parameter u:  (x, y) = G1MATH.xyAtU(u)  ->  CORE.fate(CORE.mapData(x, y), K, delta, tolP)   (as n4.js, N4)
 *   dynamical z of the map at (x, y): CubicCore.fate (= CubicCore.pointFate) of the start z, with the core's coefficients,
 *     cycle points and thresholds at (x, y) (as CORE.fate, whose start is the free critical point instead of z). */
(function (root) {
  'use strict';
  const M = root.G1MATH, CC = root.CubicCore, CORE = root.CORE;
  function degen() { return { kind: 'degenerate', index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: 0, ts: 0, d: NaN, th: NaN, phase: -1, entry: -1, period: 0, tconv: -1 }; }
  function paramAtU(u, K, delta, tolP) {
    const r = M.xyAtU(u);
    if (!r) return { f: degen(), code: 1, x: null, y: null, X: null, Y: null };
    const f = CORE.fate(CORE.mapData(r.x, r.y), K, delta, tolP);
    return { f, code: CC.fateCode(f), x: r.x, y: r.y, X: r.X, Y: r.Y };
  }
  function dynSetup(x, y, K, delta, tolP) {
    const MM = CORE.mapData(x, y), cyclePts = CORE.cyclePtsOf(MM);
    const o = { coefs: CC.normalizeCoefs(MM.coefs), cyclePts, th: CC.thresholds(cyclePts, delta === undefined ? CC.CPU.delta : delta), K, delta, tolP };
    o.ra = CC.confirmRadii(o.coefs, cyclePts, cyclePts.map(p => { const m = CORE.CLS.marked[p.i]; return m.local_degree || (m.critical ? 2 : 1); }), o.th);          // confirmation radii once per map, not once per pixel
    return { MM, o };
  }
  function dynAt(S, z) {
    const Z = CC.normalize([[z[0], z[1]], [1, 0]]);
    if (!Z) return degen();
    return CC.fate(CORE.MEMBER, CORE.CLS, [0, 0], Z, S.o);
  }
  const api = { paramAtU, dynSetup, dynAt, degen };
  root.G1FATE = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
