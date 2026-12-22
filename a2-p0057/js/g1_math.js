/* Genus-1 torus math for the A2-p0057 page (JavaScript double precision, CPU only). The code is A2-p0055's g1_math.js unchanged (same chart; only this comment differs):
 *   u --(theta series)--> (X, Y) = (wp(u), wp'(u)) on E: Y^2 = 4 X^3 - 108 X + 945 --(psi, with X(2,2)'s local series)--> (A, c) on X(2,2)
 *     --(iota^-1, below)--> (x, y) on the plane model F(x, y) = 0 of A2-t016 (x = v3, y = v2).
 * Everything up to acAtU is X(2,2)'s code unchanged (its xyAtU, returning (A, c), is renamed acAtU).
 *   iota^-1: K = A (c - 1)(c + 2), x = -1/K, y = -1/(K (K + 1)^2 (A (c - 1)^2 + 1)).
 *   At the 15 places where X(2,2)'s page uses local series, iota^-1 loses accuracy too (c - 1, c + 2, K + 1 or A (c - 1)^2 + 1 cancels),
 *   so (x, y) has exact local series of its own there (page_tools/make_page_data.py; G1DATA.local[k].x, .y, used for |s| < rxy).
 * Theta: z = pi u / W1, nome q = exp(i pi tau), tau = W2 / W1 = 0.5 + 0.2493i; formulas as in X(2,2)'s file.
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
  const TAU = cd(W2, W1), NT = 12;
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
  // psi in steps (page_tools/make_page_data.py asserts each step exactly against weierstrass.json / torus_data.json):
  //   t = -(X + 6)/9, w = Y/27, p = (3 S(t) w - b(t)) / (2 a(t)), q0 = -L0(p, t) / L1(p, t);
  //   q0 is 0/0 where the conic of the pencil degenerates (t = 0, line p = 1), so q is polished by Newton on H(p, q) = 0 at fixed p
  //   (at most 4 steps; a step is kept only while |H| decreases and q stays within 1e-3 (1 + |q0|) of q0);
  //   on the curve s - 3 = Q1 + Q2 = (1 + t) Q2(q), Q2 = (q - 1)(q + 2), so A = -1/((1 + t) Q2) and c = q + (p - 1)^2 (p + 2) / ((1 + t) Q2);
  //   within 2 (max-norm) of the nearest listed singular point (p0, q0) of H, p - p0 = (3 S w - (b + 2 p0 a)) / (2 a) and V = q - q0 is polished by Newton on
  //   H(p0 + P1, q0 + V) expanded exactly in (P1, V) (G1DATA.sing), and the factors vanishing there are taken from P1 and V.
  //   Chart value (x, y) = (A, c).
  function horner1(C, z) { let r = [0, 0]; for (let k = C.length - 1; k >= 0; k--) r = ca(cm(r, z), [C[k], 0]); return r; }
  function pows(z, n) { const o = [[1, 0]]; for (let k = 1; k <= n; k++) o.push(cm(o[k - 1], z)); return o; }
  function poly2(T, P, Tt) { let r = [0, 0]; for (const [i, j, c] of T) r = ca(r, csc(cm(P[i], Tt[j]), c)); return r; }
  // H(p, q) and dH/dq at fixed p (powers of p precomputed)
  function Hval(P, q) { const Q = pows(q, 6); let h = [0, 0], d = [0, 0];
    for (const [i, j, c] of G.H) { h = ca(h, csc(cm(P[i], Q[j]), c)); if (j > 0) d = ca(d, csc(cm(P[i], Q[j - 1]), c * j)); } return [h, d]; }
  function psi(X, Y) {
    if (!(cabs(X) < 1e40) || !isFinite(Y[0]) || !isFinite(Y[1])) return null;       // u within ~1e-20 of the lattice (the base end)
    const t = csc(ca(X, [6, 0]), -1 / 9), w = csc(Y, 1 / 27);
    const a = horner1(G.a, t), b = horner1(G.b, t), S = horner1(G.S, t);
    if (cabs(a) === 0) return null;
    const p = cd(cs(csc(cm(S, w), 3), b), csc(a, 2));
    const P = pows(p, 6), Tt = pows(t, 5);
    const l1 = poly2(G.L1, P, Tt), l0 = poly2(G.L0, P, Tt);
    if (cabs(l1) === 0) return null;
    const q0 = csc(cd(l0, l1), -1);
    let q = q0, [h, d] = Hval(P, q), nst = 0;
    if (isFinite(q[0]) && isFinite(q[1])) for (let k = 0; k < 4; k++) {
      if (cabs(d) === 0) break;
      const qn = cs(q, cd(h, d));
      if (!(cabs(cs(qn, q0)) <= 1e-3 * (1 + cabs(q0)))) break;
      const [hn, dn] = Hval(P, qn);
      if (!(cabs(hn) < cabs(h))) break;
      q = qn; h = hn; d = dn; nst++;
    }
    // near a singular point (p0, q0) of H (the ends over A = infinity), refine P1 = p - p0 and V = q - q0 in shifted variables
    let pm1 = cs(p, [1, 0]), pp2 = ca(p, [2, 0]), qm1 = cs(q, [1, 0]), qp2 = ca(q, [2, 0]), loc = -1;
    for (let k = 0; k < G.sing.length; k++) {
      const Sg = G.sing[k];
      if (Math.max(cabs(cs(p, [Sg.p0, 0])), cabs(cs(q, [Sg.q0, 0]))) >= 2) continue;
      const P1 = cd(cs(csc(cm(S, w), 3), horner1(Sg.B, t)), csc(a, 2)), PP = pows(P1, 6);
      const Hs = V => { const VV = pows(V, 6); let h = [0, 0], d = [0, 0];
        for (const [i, j, c] of Sg.Hs) { h = ca(h, csc(cm(PP[i], VV[j]), c)); if (j > 0) d = ca(d, csc(cm(PP[i], VV[j - 1]), c * j)); } return [h, d]; };
      let V = cs(q, [Sg.q0, 0]), [hs, ds] = Hs(V);
      for (let it = 0; it < 4; it++) {
        if (cabs(ds) === 0) break;
        const Vn = cs(V, cd(hs, ds));
        if (!(cabs(cs(Vn, V)) <= 1e-3 * (1e-300 + cabs(V)))) break;
        const [hn, dn] = Hs(Vn);
        if (!(cabs(hn) < cabs(hs))) break;
        V = Vn; hs = hn; ds = dn;
      }
      if (Sg.p0 === 1) { pm1 = P1; pp2 = ca(P1, [3, 0]); } else { pp2 = P1; pm1 = cs(P1, [3, 0]); }
      if (Sg.q0 === 1) { qm1 = V; qp2 = ca(V, [3, 0]); } else { qp2 = V; qm1 = cs(V, [3, 0]); }
      q = ca(V, [Sg.q0, 0]); loc = k; break;
    }
    const Q2 = cm(qm1, qp2), den = cm(ca([1, 0], t), Q2);     // 1 + t = 1 - (X + 6)/9 = (3 - X)/9
    if (cabs(den) === 0) return null;
    const x = cd([-1, 0], den), y = ca(q, cd(cm(cm(pm1, pm1), pp2), den));
    if (!isFinite(x[0]) || !isFinite(x[1]) || !isFinite(y[0]) || !isFinite(y[1])) return null;
    return { x, y, p, q, q0, t, nst, loc };
  }
  // Amendment 22 (c): local Laurent series of (A, c) at the 15 places where psi above is ill-conditioned (the 13 ends and the
  // interior punctures (-1/4, -1), (1/2, -1)); exact derivation and assertions in page_tools/make_page_data.py (G1DATA.local).
  //   A = s^vA sum_n A_n s^n, c = s^vc sum_n c_n s^n, s = u - (u_place + m W1 + n W2), used when |s| < r (r = 0.3 x the radius of convergence).
  //   s is formed from the raw u in double-double (u_place, W1, W2 stored as hi + lo; Dekker products), so that s keeps its
  //   relative accuracy near the place: u - T_hi is exact (Sterbenz) when u is close to T_hi.
  const LOC = G.local || [], LDD = G.latdd;
  function twoSum(a, b) { const s = a + b, bb = s - a; return [s, (a - (s - bb)) + (b - bb)]; }
  function split(a) { const c = 134217729 * a, h = c - (c - a); return [h, a - h]; }
  function twoProd(a, b) { const p = a * b, [ah, al] = split(a), [bh, bl] = split(b); return [p, ((ah * bh - p) + ah * bl + al * bh) + al * bl]; }
  function ddAdd(x, y) { const [s, e] = twoSum(x[0], y[0]); const e2 = e + x[1] + y[1], h = s + e2; return [h, e2 - (h - s)]; }
  function ddMulInt(x, m) { const [p, e] = twoProd(x[0], m); const e2 = e + x[1] * m, h = p + e2; return [h, e2 - (h - p)]; }
  function localS(L, u) {          // s = u - nearest lattice translate of u_place, or null if |s| >= r
    const d = [u[0] - L.u[0][0], u[1] - L.u[1][0]], [a, b] = coords(d), m = Math.round(a), n = Math.round(b);
    const ap = cs(d, fromCoords(m, n));
    if (!(cabs(ap) < 1.5 * L.r)) return null;
    const Tre = ddAdd(L.u[0], ddAdd(ddMulInt(LDD.W1[0], m), ddMulInt(LDD.W2[0], n))), Tim = ddAdd(L.u[1], ddAdd(ddMulInt(LDD.W1[1], m), ddMulInt(LDD.W2[1], n)));
    const s = [(u[0] - Tre[0]) - Tre[1], (u[1] - Tim[0]) - Tim[1]];
    return cabs(s) < L.r ? s : null;
  }
  function lseries(C, v, s) {
    let r = [0, 0]; for (let k = C.length - 1; k >= 0; k--) r = ca(cm(r, s), C[k]);
    if (v > 0) for (let k = 0; k < v; k++) r = cm(r, s);
    else if (v < 0) { let sp = [1, 0]; for (let k = 0; k < -v; k++) sp = cm(sp, s); r = cd(r, sp); }
    return r;
  }
  function local(u) {              // { k, s, x, y } at the nearest local-series place within its radius, else null
    let best = null;
    for (let k = 0; k < LOC.length; k++) {
      const s = localS(LOC[k], u); if (!s) continue;
      const q = cabs(s) / LOC[k].r; if (!best || q < best.q) best = { k, s, q };
    }
    if (!best) return null;
    const L = LOC[best.k];
    return { k: best.k, place: L.place, s: best.s, x: lseries(L.A, L.vA, best.s), y: lseries(L.c, L.vc, best.s) };
  }
  // u -> (A, c), returned as x = A, y = c (X(2,2)'s xyAtU, unchanged); u on the lattice is the base point: null
  function acAtU(u) {
    const w = wp(u);
    if (!w || !isFinite(w[0][0]) || !isFinite(w[0][1])) return null;
    const l = local(u);
    if (l) {
      if (!isFinite(l.x[0]) || !isFinite(l.x[1]) || !isFinite(l.y[0]) || !isFinite(l.y[1])) return null;
      return { x: l.x, y: l.y, X: w[0], Y: w[1], local: l.place };
    }
    const r = psi(w[0], w[1]);
    if (!r) return null;
    return { x: r.x, y: r.y, X: w[0], Y: w[1], local: -1 };
  }
  // iota^-1 : (A, c) on X(2,2) -> (x, y) on A2-t016's plane model (T1, exact; factored so that only the listed places cancel)
  function iotaInv(A, c) {
    const c1 = cs(c, [1, 0]), Ac1 = cm(A, c1), K = cm(Ac1, ca(c, [2, 0])), K1 = ca(K, [1, 0]), V = ca(cm(Ac1, c1), [1, 0]);
    return { x: cd([-1, 0], K), y: cd([-1, 0], cm(cm(K, cm(K1, K1)), V)) };
  }
  const fin = z => isFinite(z[0]) && isFinite(z[1]);
  // u -> (x, y) on A2-t016's model, with the point (A, c) of X(2,2) and (X, Y) on E; null at a place itself
  function xyAtU(u) {
    const r = acAtU(u);
    if (!r) return null;
    let p = null, lxy = -1;
    if (r.local >= 0) {
      const l = local(u), L = LOC[l.k];
      if (cabs(l.s) < L.rxy) { p = { x: lseries(L.x, L.vx, l.s), y: lseries(L.y, L.vy, l.s) }; lxy = L.place; }
    }
    if (!p) p = iotaInv(r.x, r.y);
    if (!fin(p.x) || !fin(p.y)) return null;
    return { x: p.x, y: p.y, A: r.x, c: r.y, X: r.X, Y: r.Y, local: lxy, localAc: r.local };
  }
  const api = { W1, W2, TAU, E1, E1T: E1, AMP, NT, coords, fromCoords, reduce, reduce01, tdist, thetas, wp, psi, local, acAtU, iotaInv, xyAtU,
                cm, cd, ca, cs, cabs, csc };
  root.G1MATH = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
