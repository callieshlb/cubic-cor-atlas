/* Genus-1 torus math for the torus pages (JavaScript double precision, CPU only). Generalised from the B2-p0007 page
 * (g1/B2-p0007/page/js/g1_math.js on cubic-viewer-template): W1 may be complex; psi is a pair of rational functions.
 *   u in C  --(reduce mod Lambda = Z W1 + Z W2)-->  u_c in the centred parallelogram {a W1 + b W2 : |a|, |b| <= 1/2}
 *   --(Jacobi theta series, DLMF 23.6.2)-->  (X, Y) = (wp(u), wp'(u)) on E: Y^2 = 4 X^3 - g2 X - g3
 *   --(psi: x = Xn/Xd, y = Yn/Yd, polynomials in (X - e0, Y))-->  (x, y) on the plane model F = 0.
 * Theta: z = pi u / W1, nome q = exp(i pi tau), tau = W2 / W1 (Im tau >= sqrt(3)/2 for a reduced basis, |q| <= 0.066,
 *   so NT = 10 terms are far below 1 ulp).
 *   wp  = e1t + A^2 f^2,  f = th2(z) / th1(z),  A = pi th3(0) th4(0) / W1,  e1t = pi^2 / (3 W1^2) (th2(0)^4 + 2 th4(0)^4)
 *   wp' = 2 A^2 f f'(z) pi / W1,  f' = (th2' th1 - th2 th1') / th1^2   (the same formulas as g1num.py's wp2 at 50 digits).
 * psi term lists [a, b, c] = c (X - e0)^a Y^b, with e0 = G1DATA.e0 (0 unless the data says otherwise).
 * Browser / worker: self.G1MATH. Node: module.exports. Needs G1DATA. */
(function (root) {
  'use strict';
  const G = root.G1DATA || (typeof require === 'function' ? require('./g1_data.js') : null);
  const PI = Math.PI;
  const cm = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
  const cd = (a, b) => { const d = b[0]*b[0] + b[1]*b[1]; return [(a[0]*b[0] + a[1]*b[1])/d, (a[1]*b[0] - a[0]*b[1])/d]; };
  const ca = (a, b) => [a[0] + b[0], a[1] + b[1]], cs = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cabs = a => Math.hypot(a[0], a[1]), csc = (a, s) => [a[0]*s, a[1]*s];
  const cexp = a => { const r = Math.exp(a[0]); return [r*Math.cos(a[1]), r*Math.sin(a[1])]; };
  const csin = a => [Math.sin(a[0])*Math.cosh(a[1]), Math.cos(a[0])*Math.sinh(a[1])];
  const ccos = a => [Math.cos(a[0])*Math.cosh(a[1]), -Math.sin(a[0])*Math.sinh(a[1])];
  const W1 = G.W1, W2 = G.W2;
  const TAU = cd(W2, W1), NT = 10, PIW = cd([PI, 0], W1);       // PIW = pi / W1
  const QH = [], QI = [];
  for (let n = 0; n < NT; n++) { QH.push(cexp(csc([-PI*TAU[1], PI*TAU[0]], (n + 0.5)*(n + 0.5)))); QI.push(cexp(csc([-PI*TAU[1], PI*TAU[0]], n*n))); }
  let th3 = [1, 0], th4 = [1, 0], th20 = [0, 0];
  for (let n = 1; n < NT; n++) { th3 = ca(th3, csc(QI[n], 2)); th4 = ca(th4, csc(QI[n], n % 2 ? -2 : 2)); }
  for (let n = 0; n < NT; n++) th20 = ca(th20, csc(QH[n], 2));
  const AMP = cm(cm(th3, th4), PIW), AMP2 = cm(AMP, AMP);
  const th24 = cm(cm(th20, th20), cm(th20, th20)), th44 = cm(cm(th4, th4), cm(th4, th4));
  const E1 = cm(ca(th24, csc(th44, 2)), csc(cm(PIW, PIW), 1/3));
  const DET = W1[0]*W2[1] - W1[1]*W2[0];
  function coords(u) { return [(u[0]*W2[1] - u[1]*W2[0]) / DET, (W1[0]*u[1] - W1[1]*u[0]) / DET]; }
  function fromCoords(a, b) { return [a*W1[0] + b*W2[0], a*W1[1] + b*W2[1]]; }
  function reduce(u) { const [a, b] = coords(u); return fromCoords(a - Math.round(a), b - Math.round(b)); }
  function reduce01(u) { const [a, b] = coords(u); return fromCoords(a - Math.floor(a), b - Math.floor(b)); }
  function tdist(u, v) { const r = reduce(cs(u, v)); let m = Infinity;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const w = ca(r, fromCoords(i, j)); m = Math.min(m, cabs(w)); } return m; }
  function thetas(z) {
    let t1 = [0, 0], t2 = [0, 0], d1 = [0, 0], d2 = [0, 0];
    for (let n = 0; n < NT; n++) {
      const m = 2*n + 1, w = [m*z[0], m*z[1]], s = csin(w), c = ccos(w), q = QH[n], sg = n % 2 ? -2 : 2;
      t1 = ca(t1, csc(cm(q, s), sg)); d1 = ca(d1, csc(cm(q, c), sg*m));
      t2 = ca(t2, csc(cm(q, c), 2)); d2 = ca(d2, csc(cm(q, s), -2*m));
    }
    return [t1, t2, d1, d2];
  }
  // (wp(u), wp'(u)); null at a lattice point (th1 = 0)
  function wp(u) {
    const uc = reduce(u), z = cm(uc, PIW);
    const [t1, t2, d1, d2] = thetas(z);
    if (t1[0] === 0 && t1[1] === 0) return null;
    const f = cd(t2, t1), fp = cd(cs(cm(d2, t1), cm(t2, d1)), cm(t1, t1));
    const X = ca(E1, cm(AMP2, cm(f, f)));
    const Y = cm(csc(cm(AMP2, cm(f, fp)), 2), PIW);
    return [X, Y];
  }
  const E0 = G.e0 || 0;
  function polyXY(T, Xp, Yp) { let r = [0, 0]; for (const [a, b, c] of T) r = ca(r, csc(cm(Xp[a], Yp[b]), c)); return r; }
  function pows(z, n) { const o = [[1, 0]]; for (let k = 1; k <= n; k++) o.push(cm(o[k - 1], z)); return o; }
  const DX = Math.max(...[G.psiXn, G.psiXd, G.psiYn, G.psiYd].flat().map(t => t[0])), DY = Math.max(...[G.psiXn, G.psiXd, G.psiYn, G.psiYd].flat().map(t => t[1]));
  // (x, y) = psi(X, Y); null if a denominator vanishes or the values are not finite
  function psi(X, Y) {
    const Xs = cs(X, [E0, 0]);
    if (!(cabs(Xs) < 1e30)) return null;
    const Xp = pows(Xs, DX), Yp = pows(Y, DY);
    const xd = polyXY(G.psiXd, Xp, Yp), yd = polyXY(G.psiYd, Xp, Yp);
    if (cabs(xd) === 0 || cabs(yd) === 0) return null;
    const x = cd(polyXY(G.psiXn, Xp, Yp), xd), y = cd(polyXY(G.psiYn, Xp, Yp), yd);
    if (!isFinite(x[0]) || !isFinite(x[1]) || !isFinite(y[0]) || !isFinite(y[1])) return null;
    return { x, y };
  }
  // u -> (x, y); null at the lattice (u = 0 is the base point O of the Weierstrass model) or where psi is undefined
  // Amendment T5: near a place (|s| < r0, s = u - u_p the shortest representative mod Lambda) the coordinates come from
  // the place's Laurent expansions x = sum_{k >= k0} a_k s^k, y = sum b_k s^k (coefficients from LOCAL at 50 digits).
  const LOC = G.local || [];
  // s = u - (u_p + n1 W1 + n2 W2) in double-double: the centre and the lattice vectors carry hi + lo parts from their
  // 50-digit values (G.local[n].ulo, G.W1lo, G.W2lo); exact two-sum / two-product (Dekker split), so the rounding of the
  // place position (~1e-16 absolute) does not enter s.
  const SPL = 134217729;
  function twoSum(a, b) { const s = a + b, bb = s - a; return [s, (a - (s - bb)) + (b - bb)]; }
  function twoProd(a, b) { const p = a * b; let t = SPL * a; const ah = t - (t - a), al = a - ah; t = SPL * b; const bh = t - (t - b), bl = b - bh;
    return [p, ((ah * bh - p) + ah * bl + al * bh) + al * bl]; }
  function ddsum(terms) { let hi = 0, lo = 0; for (const t of terms) { const r = twoSum(hi, t); hi = r[0]; lo += r[1]; } const r = twoSum(hi, lo); return r; }
  const W1lo = G.W1lo || [0, 0], W2lo = G.W2lo || [0, 0];
  function centreDiff(u, P, n1, n2) {
    const out = [0, 0];
    for (const c of [0, 1]) {
      const p1 = twoProd(n1, W1[c]), p2 = twoProd(n2, W2[c]);
      const ctr = ddsum([P.u[c], (P.ulo || [0, 0])[c], p1[0], p1[1], n1 * W1lo[c], p2[0], p2[1], n2 * W2lo[c]]);
      const d = twoSum(u[c], -ctr[0]);
      out[c] = (d[0] + (d[1] - ctr[1]));
    }
    return out;
  }
  function shortest(u, up, P) {
    const ab0 = coords(cs(u, up)), a0 = Math.round(ab0[0]), b0 = Math.round(ab0[1]);
    let best = null, bm = Infinity;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const w = P ? centreDiff(u, P, a0 + i, b0 + j) : ca(cs(u, up), fromCoords(-(a0 + i), -(b0 + j))), m = cabs(w);
      if (m < bm) { bm = m; best = w; } }
    return best; }
  function series(e, sv) { let acc = [0, 0]; for (let i = e.c.length - 1; i >= 0; i--) acc = ca(cm(acc, sv), e.c[i]);
    let p = [1, 0]; const k0 = e.k0; if (k0 < 0) { const si = cd([1, 0], sv); for (let k = 0; k < -k0; k++) p = cm(p, si); } else for (let k = 0; k < k0; k++) p = cm(p, sv);
    return cm(acc, p); }
  function localAt(u) {
    // Amendment T5b precedence: a place's own disc first; then the discs of the 0/0 points of psi that are not places (z = 1)
    let best = null;
    for (const z of [0, 1]) {
      for (let n = 0; n < LOC.length; n++) { if ((LOC[n].z || 0) !== z) continue;
        const sv = shortest(u, LOC[n].u, LOC[n]), m = cabs(sv); if (m < LOC[n].r0 && (!best || m < best.m)) best = { n, sv, m }; }
      if (best) break;
    }
    if (!best || best.m === 0) return best ? { degenerate: true } : null;
    return seriesAt(u, best.n, best.sv);
  }
  function seriesAt(u, n, sv) { const P = LOC[n]; if (!sv) sv = shortest(u, P.u, P);
    return { x: series(P.x, sv), y: series(P.y, sv), X: null, Y: null, local: n }; }
  function xyAtU(u) {
    const lo = localAt(u);
    if (lo) { if (lo.degenerate) return null; if (!isFinite(lo.x[0]) || !isFinite(lo.y[0])) return null; return lo; }
    const w = wp(u);
    if (!w || !isFinite(w[0][0]) || !isFinite(w[0][1])) return null;
    const r = psi(w[0], w[1]);
    if (!r) return null;
    return { x: r.x, y: r.y, X: w[0], Y: w[1] };
  }
  const api = { W1, W2, TAU, E1, E1T: E1, AMP, NT, coords, fromCoords, reduce, reduce01, tdist, thetas, wp, psi, xyAtU, localAt, seriesAt,
                cm, cd, ca, cs, cabs, csc };
  root.G1MATH = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
