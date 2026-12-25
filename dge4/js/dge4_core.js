/* Core of the "Degree 4 and up" viewers: rational maps of any degree in complex double precision, CPU only.
 * Shared by the page (cards, test hooks), the render workers and the node tests, so that all three run the same code.
 * Complex numbers are [re, im]; polynomials are arrays of complex numbers, index = power; a rational map is {N, D}.
 * Colouring rule B' (runs/2026-12-24-dge4-special/RULEB.md, REGISTRATION.md): blocks of 120 steps; inside a block the smallest
 * p <= 60 with chordal d(z_p, z_0) < eps and d(z_2p, z_p) < eps, then its smallest divisor returning within 100 eps;
 * eps = 1e-10 at the end of every block but the last, 1e-6 at the last. */
(function (root) {
  'use strict';
  const c = (a, b) => [a, b || 0];
  const cx = v => (typeof v === 'number' ? [v, 0] : v);
  const add = (a, b) => [a[0] + b[0], a[1] + b[1]], sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const div = (a, b) => { const m = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; };
  const abs = a => Math.hypot(a[0], a[1]);
  const csqrt = a => { const r = abs(a), s = Math.sqrt((r + Math.abs(a[0])) / 2); if (s === 0) return [0, 0];
    return a[0] >= 0 ? [s, a[1] / (2 * s)] : [Math.abs(a[1]) / (2 * s), a[1] >= 0 ? s : -s]; };
  const cpow = (a, e) => { const r = Math.pow(abs(a), e), t = Math.atan2(a[1], a[0]) * e; return [r * Math.cos(t), r * Math.sin(t)]; };

  /* ---- polynomials and rational maps ---- */
  const poly = arr => arr.map(cx);
  function padd(a, b) { const n = Math.max(a.length, b.length), o = []; for (let i = 0; i < n; i++) o.push(add(a[i] || [0, 0], b[i] || [0, 0])); return o; }
  function pmul(a, b) { const o = []; for (let i = 0; i < a.length + b.length - 1; i++) o.push([0, 0]);
    for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) { const m = mul(a[i], b[j]); o[i + j][0] += m[0]; o[i + j][1] += m[1]; } return o; }
  const pscale = (a, s) => a.map(v => mul(v, s));
  function ptrim(a, tol) { let n = a.length, mx = 0; for (const v of a) mx = Math.max(mx, abs(v)); const t = (tol === undefined ? 1e-14 : tol) * mx; while (n > 1 && abs(a[n - 1]) <= t) n--; return a.slice(0, n); }
  const rat = (N, D) => ({ N: poly(N), D: poly(D) });
  const mobius = (a, b, cc, d) => rat([b, a], [d, cc]);                 // (a z + b)/(c z + d)
  function compose(F, G) {                                              // F o G
    const d = Math.max(F.N.length, F.D.length) - 1, pw = [[[1, 0]]], qw = [[[1, 0]]];
    for (let j = 1; j <= d; j++) { pw.push(pmul(pw[j - 1], G.N)); qw.push(pmul(qw[j - 1], G.D)); }
    const h = P => { let o = [[0, 0]]; for (let j = 0; j < P.length; j++) o = padd(o, pscale(pmul(pw[j], qw[d - j]), P[j])); return o; };
    return normalize({ N: h(F.N), D: h(F.D) });
  }
  function normalize(R) { let mx = 0; for (const v of R.N) mx = Math.max(mx, abs(v)); for (const v of R.D) mx = Math.max(mx, abs(v));
    if (!(mx > 0) || !isFinite(mx)) return null; const s = [1 / mx, 0]; return { N: ptrim(pscale(R.N, s), 0), D: ptrim(pscale(R.D, s), 0) }; }      // only exact zeros are dropped: a small leading coefficient is a real one
  const degree = R => Math.max(R.N.length, R.D.length) - 1;
  function pderiv(a) { const o = []; for (let i = 1; i < a.length; i++) o.push([a[i][0] * i, a[i][1] * i]); return o.length ? o : [[0, 0]]; }
  function peval(a, z) { let r = [0, 0]; for (let i = a.length - 1; i >= 0; i--) r = add(mul(r, z), a[i]); return r; }
  function roots(a) {                                                   // Durand-Kerner, all roots of a polynomial
    a = ptrim(a); const n = a.length - 1; if (n < 1) return [];
    const lead = a[n], m = a.map(v => div(v, lead)); let z = [];
    for (let i = 0; i < n; i++) z.push(cpow([0.4, 0.9], i));
    let R = 0; for (let i = 0; i < n; i++) R = Math.max(R, abs(m[i])); R = 1 + R; z = z.map((v, i) => mul(v, [Math.min(R, 1 + 0.1 * i), 0]));
    for (let it = 0; it < 400; it++) { let mv = 0;
      for (let i = 0; i < n; i++) { let den = [1, 0]; for (let j = 0; j < n; j++) if (j !== i) den = mul(den, sub(z[i], z[j]));
        const dz = div(peval(m, z[i]), den); z[i] = sub(z[i], dz); mv = Math.max(mv, abs(dz)); }
      if (mv < 1e-14) break; }
    return z;
  }
  /* critical points of R as homogeneous pairs [x, y]; infinity as often as the Wronskian's degree falls short of 2d-2 */
  function criticalPoints(R) {
    const W = ptrim(padd(pmul(pderiv(R.N), R.D), pscale(pmul(R.N, pderiv(R.D)), [-1, 0]))), d = degree(R), out = roots(W).map(r => [r, [1, 0]]);
    for (let i = W.length - 1; i < 2 * d - 2; i++) out.push([[1, 0], [0, 0]]);
    return out;
  }
  /* multiplier of R at a finite point z, and fixed points */
  function derivAt(R, z) { const n = peval(R.N, z), d = peval(R.D, z); return div(sub(mul(peval(pderiv(R.N), z), d), mul(n, peval(pderiv(R.D), z))), mul(d, d)); }
  function fixedPoints(R) { return roots(padd(R.N, pscale(pmul([[0, 0], [1, 0]], R.D), [-1, 0]))); }

  /* ---- compiled maps: flat arrays, homogeneous points (xr, xi, yr, yi) of Euclidean norm 1 ---- */
  function compile(R) {
    const d = degree(R), Nr = new Float64Array(d + 1), Ni = new Float64Array(d + 1), Dr = new Float64Array(d + 1), Di = new Float64Array(d + 1);
    for (let j = 0; j <= d; j++) { if (R.N[j]) { Nr[j] = R.N[j][0]; Ni[j] = R.N[j][1]; } if (R.D[j]) { Dr[j] = R.D[j][0]; Di[j] = R.D[j][1]; } }
    return { d, Nr, Ni, Dr, Di };
  }
  /* one step: reads p[o..o+3], writes p[o+4..o+7] */
  function step(M, p, o) {
    const xr = p[o], xi = p[o + 1], yr = p[o + 2], yi = p[o + 3], d = M.d, Nr = M.Nr, Ni = M.Ni, Dr = M.Dr, Di = M.Di;
    let ar = 0, ai = 0, br = 0, bi = 0, ur, ui, t;
    if (xr * xr + xi * xi <= yr * yr + yi * yi) {                       // u = x/y, Horner from the top
      const m = yr * yr + yi * yi; ur = (xr * yr + xi * yi) / m; ui = (xi * yr - xr * yi) / m;
      for (let j = d; j >= 0; j--) { t = ar * ur - ai * ui + Nr[j]; ai = ar * ui + ai * ur + Ni[j]; ar = t; t = br * ur - bi * ui + Dr[j]; bi = br * ui + bi * ur + Di[j]; br = t; }
    } else {                                                            // v = y/x, Horner on the reversed coefficients
      const m = xr * xr + xi * xi; ur = (yr * xr + yi * xi) / m; ui = (yi * xr - yr * xi) / m;
      for (let j = 0; j <= d; j++) { t = ar * ur - ai * ui + Nr[j]; ai = ar * ui + ai * ur + Ni[j]; ar = t; t = br * ur - bi * ui + Dr[j]; bi = br * ui + bi * ur + Di[j]; br = t; }
    }
    const s = 1 / Math.sqrt(ar * ar + ai * ai + br * br + bi * bi);
    p[o + 4] = ar * s; p[o + 5] = ai * s; p[o + 6] = br * s; p[o + 7] = bi * s;
  }
  const BLOCK = 120, PMAX = 60, EPS_EARLY = 1e-10, EPS_FINAL = 1e-6;
  const buf = new Float64Array(4 * (BLOCK + 1));
  function chord(a, b) { const re = buf[a] * buf[b + 2] - buf[a + 1] * buf[b + 3] - buf[a + 2] * buf[b] + buf[a + 3] * buf[b + 1],
    im = buf[a] * buf[b + 3] + buf[a + 1] * buf[b + 2] - buf[a + 2] * buf[b + 1] - buf[a + 3] * buf[b]; return Math.sqrt(re * re + im * im); }
  /* rule B': returns {p: period found (0 = undecided, -1 = degenerate), n: steps done, z: last point [xr, xi, yr, yi]} */
  function fate(M, x, y, blocks) {
    const s0 = Math.sqrt(x[0] * x[0] + x[1] * x[1] + y[0] * y[0] + y[1] * y[1]);
    if (!(s0 > 0) || !isFinite(s0)) return { p: -1, n: 0, z: null };
    buf[0] = x[0] / s0; buf[1] = x[1] / s0; buf[2] = y[0] / s0; buf[3] = y[1] / s0;
    for (let b = 0; b < blocks; b++) {
      for (let n = 0; n < BLOCK; n++) step(M, buf, 4 * n);
      const e = 4 * BLOCK;
      if (!(buf[e] === buf[e]) || !(buf[e + 2] === buf[e + 2])) return { p: -1, n: (b + 1) * BLOCK, z: null };
      const eps = b === blocks - 1 ? EPS_FINAL : EPS_EARLY;
      for (let p = 1; p <= PMAX; p++) if (chord(4 * p, 0) < eps && chord(8 * p, 4 * p) < eps) {
        /* near a cycle the test can pass for a multiple of the period first: take the smallest divisor that returns within 100 eps */
        for (let q = 1; q < p; q++) if (p % q === 0 && chord(4 * q, 0) < 100 * eps && chord(8 * q, 4 * q) < 100 * eps) { p = q; break; }
        /* repair 2: the orbit must still return at the end of the block; a stay near a repelling cycle does not */
        if (chord(e, e - 4 * p) < 100 * eps) return { p, n: (b + 1) * BLOCK, z: [buf[e], buf[e + 1], buf[e + 2], buf[e + 3]] };
        break; }
      buf[0] = buf[e]; buf[1] = buf[e + 1]; buf[2] = buf[e + 2]; buf[3] = buf[e + 3];
    }
    return { p: 0, n: blocks * BLOCK, z: [buf[0], buf[1], buf[2], buf[3]] };
  }
  /* shading only (never changes a code): the first step n at which the orbit is within 1e-3 of its own p-th image */
  const big = new Float64Array(4 * (BLOCK * 17 + PMAX + 2));
  function arrival(M, x, y, p, nmax) {
    const s0 = Math.sqrt(x[0] * x[0] + x[1] * x[1] + y[0] * y[0] + y[1] * y[1]); big[0] = x[0] / s0; big[1] = x[1] / s0; big[2] = y[0] / s0; big[3] = y[1] / s0;
    for (let n = 0; n < p; n++) step(M, big, 4 * n);
    for (let n = 0; n < nmax; n++) { const a = 4 * n, b = 4 * (n + p);
      const re = big[a] * big[b + 2] - big[a + 1] * big[b + 3] - big[a + 2] * big[b] + big[a + 3] * big[b + 1], im = big[a] * big[b + 3] + big[a + 1] * big[b + 2] - big[a + 2] * big[b + 1] - big[a + 3] * big[b];
      if (re * re + im * im < 1e-6) return n; step(M, big, b); }
    return nmax; }
  const BLOCKS_PARAM = 17, BLOCKS_DYN = 5;
  function chordPts(a, b) { const re = a[0] * b[2] - a[1] * b[3] - a[2] * b[0] + a[3] * b[1], im = a[0] * b[3] + a[1] * b[2] - a[2] * b[1] - a[3] * b[0];
    return Math.hypot(re, im) / (Math.hypot(a[0], a[1], a[2], a[3]) * Math.hypot(b[0], b[1], b[2], b[3])); }

  /* ---- a family at a parameter ----
   * fam.build(k) -> { maps: {f, g?, U?} rational maps, start: [x, y] homogeneous free critical value for maps[fam.paramMap],
   *                   forced: [{name, map, at: [x, y], mult: [re, im], captures: bool}] } or null where the family degenerates */
  function setup(fam, k) {
    let B = null; try { B = fam.build(k); } catch (e) { B = null; }
    if (!B) return null;
    for (const key in B.maps) { if (!B.maps[key] || degree(B.maps[key]) !== fam.deg) return null; }
    const S = { B, C: {} }; for (const key in B.maps) S.C[key] = compile(B.maps[key]);
    return S;
  }
  /* result: {code, how, n, forced} ; code = period (0 undecided, -1 degenerate); how = 'formula' | 'orbit' */
  function paramFate(fam, k, shade) {
    if (!(isFinite(k[0]) && isFinite(k[1]))) return { code: -1, how: 'orbit', n: 0, forced: -1, inf: false };
    const S = setup(fam, k); if (!S) return { code: -1, how: 'orbit', n: 0, forced: -1, inf: false };
    const F = S.B.forced || [];
    for (let i = 0; i < F.length; i++) if (F[i].captures && F[i].map === fam.paramMap && abs(F[i].mult) < 1) return { code: 1, how: 'formula', n: 0, forced: i, inf: false };
    const r = fate(S.C[fam.paramMap], S.B.start[0], S.B.start[1], BLOCKS_PARAM), t = tag(r, F, fam.paramMap);
    if (shade && r.p > 0) t.arr = arrival(S.C[fam.paramMap], S.B.start[0], S.B.start[1], r.p, r.n);
    return t;
  }
  function tag(r, F, which) {
    let forced = -1, inf = false;
    if (r.p === 1 && r.z) { inf = Math.hypot(r.z[2], r.z[3]) < 1e-5;
      for (let i = 0; i < F.length; i++) if (F[i].map === which && chordPts(r.z, [F[i].at[0][0], F[i].at[0][1], F[i].at[1][0], F[i].at[1][1]]) < 1e-4) forced = i; }
    return { code: r.p, how: 'orbit', n: r.n, forced, inf };
  }
  function dynFate(S, which, x, y, shade) { const F = S.B.forced || [], r = fate(S.C[which], x, y || [1, 0], BLOCKS_DYN), t = tag(r, F, which);
    if (shade && r.p > 0) t.arr = arrival(S.C[which], x, y || [1, 0], r.p, r.n);
    return t; }

  /* ---- colours ---- */
  const PAL = [[0, 0, 0], [45, 110, 190], [240, 135, 30], [50, 160, 60], [205, 50, 50], [140, 100, 190], [140, 90, 75], [225, 120, 190], [30, 185, 200], [185, 185, 40],
    [100, 100, 100], [240, 200, 20], [0, 105, 70]];
  const FIX_OTHER = [150, 190, 235], PAL_HIGH = [70, 70, 150], COL_UNDECIDED = [215, 215, 215], COL_DEGENERATE = [110, 20, 20];
  function colourOf(r, escape) {
    if (r.code < 0) return [110, 20, 20];
    if (r.code === 0) return [215, 215, 215];
    if (escape && r.inf) { const t = Math.min(1, Math.log(1 + (r.arr === undefined ? r.n : r.arr)) / Math.log(400)); return [250 - 110 * t, 246 - 116 * t, 235 - 125 * t]; }
    const base = r.code === 1 && r.forced < 0 ? FIX_OTHER : (r.code < PAL.length ? PAL[r.code] : PAL_HIGH), s = r.how === 'formula' || r.arr === undefined ? 1 : 0.4 + 0.6 / (1 + r.arr / 20);
    return [base[0] * s, base[1] * s, base[2] * s];
  }
  const api = { c, cx, add, sub, mul, div, abs, csqrt, cpow, poly, padd, pmul, pscale, rat, mobius, compose, normalize, degree, peval, pderiv, roots, criticalPoints, derivAt, fixedPoints,
    compile, step, fate, setup, paramFate, dynFate, colourOf, chordPts, PAL, FIX_OTHER, PAL_HIGH, COL_UNDECIDED, COL_DEGENERATE, BLOCK, PMAX, BLOCKS_PARAM, BLOCKS_DYN, EPS_EARLY, EPS_FINAL };
  root.DGE4 = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
