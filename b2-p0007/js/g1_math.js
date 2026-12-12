/* Genus-1 torus math for the B2-p0007 page (JavaScript double precision, CPU only).
 *   u in C  --(reduce mod Lambda = Z W1 + Z W2)-->  u_c in the centred parallelogram {a W1 + b W2 : |a|, |b| <= 1/2}
 *   --(Jacobi theta series, DLMF 23.6.2)-->  (X, Y) = (wp(u), wp'(u)) on E: Y^2 = 4 X^3 - g2 X - g3
 *   --(psi, robust form x = 1/q = D/Qn, y = 1/p = D/Pn)-->  (x, y) on the plane model F = 0 of B2-p0007.
 * Theta: z = pi u / W1, nome q = exp(i pi tau), tau = W2 / W1 (|q| ~ 0.064 here, so 10 terms are far below 1 ulp).
 *   wp  = e1 + A^2 f^2,  f = th2(z) / th1(z),  A = pi th3(0) th4(0) / W1,  e1 = pi^2 / (3 W1^2) (th2(0)^4 + 2 th4(0)^4)
 *   wp' = 2 A^2 f f'(z) pi / W1,  f' = (th2' th1 - th2 th1') / th1^2   (the same formulas as numerics.py's wp2 at 50 digits).
 *   The page uses e1 = 7 exactly (a root of 4X^3 - 12X - 1288) and xi = wp - e1 = A^2 f^2 straight from the theta quotient.
 * psi: polynomials from torus_data.json via page_tools/make_page_data.py, rewritten in xi = X - e1 (G1DATA.psiD, psiPn, psiQn;
 *   terms [a, b, c] = c xi^a Y^b); this keeps relative accuracy next to the 2-torsion place X = e1 (x = infinity there).
 *   For |xi| > 1e20 (u within ~1e-10 of the lattice) every monomial is divided by X^3 Y, the top weight, to avoid overflow.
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
  const W1 = G.W1, W2 = G.W2, W1r = W1[0];           // W1 is real (AGM real period): W1[1] = 0
  if (W1[1] !== 0) throw new Error('g1_math: W1 must be real');
  const TAU = cd(W2, W1), NT = 10;
  // q^((n+1/2)^2) and q^(n^2), as exp(i pi tau m)
  const QH = [], QI = [];
  for (let n = 0; n < NT; n++) { QH.push(cexp(csc([-PI*TAU[1], PI*TAU[0]], (n + 0.5)*(n + 0.5)))); QI.push(cexp(csc([-PI*TAU[1], PI*TAU[0]], n*n))); }
  let th3 = [1, 0], th4 = [1, 0], th20 = [0, 0];
  for (let n = 1; n < NT; n++) { th3 = ca(th3, csc(QI[n], 2)); th4 = ca(th4, csc(QI[n], n % 2 ? -2 : 2)); }
  for (let n = 0; n < NT; n++) th20 = ca(th20, csc(QH[n], 2));
  const AMP = csc(cm(th3, th4), PI/W1r), AMP2 = cm(AMP, AMP);
  const th24 = cm(cm(th20, th20), cm(th20, th20)), th44 = cm(cm(th4, th4), cm(th4, th4));
  const E1 = csc(ca(th24, csc(th44, 2)), PI*PI/(3*W1r*W1r));
  // lattice coordinates: u = a W1 + b W2
  function coords(u) { const b = u[1]/W2[1]; return [(u[0] - b*W2[0])/W1r, b]; }
  function fromCoords(a, b) { return [a*W1r + b*W2[0], b*W2[1]]; }
  // centred representative (|a|, |b| <= 1/2), and the parallelogram [0,1)^2 representative
  function reduce(u) { const [a, b] = coords(u); const a1 = a - Math.round(a), b1 = b - Math.round(b); return fromCoords(a1, b1); }
  function reduce01(u) { const [a, b] = coords(u); return fromCoords(a - Math.floor(a), b - Math.floor(b)); }
  // distance on the torus
  function tdist(u, v) { const r = reduce(cs(u, v)); let m = Infinity;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const w = ca(r, fromCoords(i, j)); m = Math.min(m, cabs(w)); } return m; }
  // th1, th2 and their z-derivatives at complex z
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
    const uc = reduce(u), z = [PI*uc[0]/W1r, PI*uc[1]/W1r];
    const [t1, t2, d1, d2] = thetas(z);
    if (t1[0] === 0 && t1[1] === 0) return null;
    const f = cd(t2, t1), fp = cd(cs(cm(d2, t1), cm(t2, d1)), cm(t1, t1));
    const XI = cm(AMP2, cm(f, f));                     // xi = wp - e1, with relative accuracy near e1
    const X = ca([G.e1, 0], XI);
    const Y = csc(cm(AMP2, cm(f, fp)), 2*PI/W1r);
    return [X, Y, XI];
  }
  function polyXY(T, Xp, Yp) { let r = [0, 0]; for (const [a, b, c] of T) r = ca(r, csc(cm(Xp[a], Yp[b]), c)); return r; }
  function powsZ(z, lo, hi) { const o = {}; o[0] = [1, 0]; for (let k = 1; k <= hi; k++) o[k] = cm(o[k - 1], z);
    const zi = cd([1, 0], z); for (let k = -1; k >= lo; k--) o[k] = cm(o[k + 1], zi); return o; }
  // (x, y) = psi(X, Y) in the robust form; returns null if a denominator vanishes
  function psi(X, Y, XI) {
    if (!XI) XI = cs(X, [G.e1, 0]);
    let Xp, Yp, sD, sP, sQ; X = XI;   // the term lists are in xi = X - e1
    if (cabs(X) > 1e20) {            // divide every monomial by xi^3 Y
      Xp = powsZ(X, -3, 1); Yp = powsZ(Y, -1, 0);
      const sh = T => T.map(([a, b, c]) => [a - 3, b - 1, c]);
      sD = polyXY(sh(G.psiD), Xp, Yp); sP = polyXY(sh(G.psiPn), Xp, Yp); sQ = polyXY(sh(G.psiQn), Xp, Yp);
    } else {
      Xp = powsZ(X, 0, 4); Yp = powsZ(Y, 0, 1);
      sD = polyXY(G.psiD, Xp, Yp); sP = polyXY(G.psiPn, Xp, Yp); sQ = polyXY(G.psiQn, Xp, Yp);
    }
    if (cabs(sQ) === 0 || cabs(sP) === 0) return null;
    return { x: cd(sD, sQ), y: cd(sD, sP) };
  }
  // u -> (x, y); u on the lattice is the base point P0 = (1, 1)
  function xyAtU(u) {
    const w = wp(u);
    if (!w || !isFinite(w[0][0]) || !isFinite(w[0][1])) return { x: [1, 0], y: [1, 0], X: null, Y: null, lattice: true };
    const r = psi(w[0], w[1], w[2]);
    if (!r) return null;
    return { x: r.x, y: r.y, X: w[0], Y: w[1] };
  }
  const api = { W1, W2, TAU, E1, E1T: E1, AMP, NT, coords, fromCoords, reduce, reduce01, tdist, thetas, wp, psi, xyAtU,
                cm, cd, ca, cs, cabs, csc };
  root.G1MATH = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
