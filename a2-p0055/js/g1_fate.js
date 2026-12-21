/* Fates for the A2-p0055 torus page (as X(2,2)'s; A, c added to the result), shared by the main thread (cards, test hooks) and the render workers, so that both
 * run the same code. Double precision, CPU.
 *   parameter u:  (x, y) = G1MATH.xyAtU(u) on A2-t016's model  ->  CORE.fate(CORE.mapData(x, y), K, delta, tolP)   (as n4.js, N4)
 *   dynamical z of the map at (x, y): CubicCore.fate (= CubicCore.pointFate) of the start z, with the core's coefficients,
 *     cycle points and thresholds at (x, y) (as CORE.fate, whose start is the free critical point instead of z). */
(function (root) {
  'use strict';
  const M = root.G1MATH, CC = root.CubicCore, CORE = root.CORE;
  function degen() { return { kind: 'degenerate', index: -1, cyc: -1, i: -1, g: -1, pos: -1, n: 0, k: 0, ts: 0, d: NaN, th: NaN, phase: -1, entry: -1, period: 0, tconv: -1 }; }
  function paramAtU(u, K, delta, tolP) {
    const r = M.xyAtU(u);
    if (!r) return { f: degen(), code: 1, x: null, y: null, A: null, c: null, X: null, Y: null };
    const f = CORE.fate(CORE.mapData(r.x, r.y), K, delta, tolP);
    return { f, code: CC.fateCode(f), x: r.x, y: r.y, A: r.A, c: r.c, X: r.X, Y: r.Y };
  }
  function dynSetup(x, y, K, delta, tolP) {
    const MM = CORE.mapData(x, y), cyclePts = CORE.cyclePtsOf(MM);
    return { MM, o: { coefs: CC.normalizeCoefs(MM.coefs), cyclePts, th: CC.thresholds(cyclePts, delta), K, delta, tolP } };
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
