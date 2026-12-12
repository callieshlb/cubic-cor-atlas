// X04 viewer core: the CORE interface of the PP35 live page (init, coeffs, newton, mapData, fate, fateText, Frel), for X_{0,4}.
// Chart values: y = c = g(1), x = A; B = c + 2A; g(w) = A (w^3 - 3w) + B. F_Ac(A, c) = 0 (165 terms, |coef| <= 209052, double).
// newton: exact root in A at fixed c by Newton's method from the chart value (double precision). fate: the cubic rule (x04_core.js
// on site/js/cubic_core.js, Amendment 2), free critical point -1.
(function (root) {
  'use strict';
  const TERMS = [[12, 24, 1], [12, 22, -24], [12, 21, 16], [12, 20, 252], [12, 19, -336], [12, 18, -1400], [12, 17, 3024], [12, 16, 3654], [12, 15, -14672], [12, 14, 1512], [12, 13, 38640], [12, 12, -38948], [12, 11, -41328], [12, 10, 105144], [12, 9, -37520], [12, 8, -96255], [12, 7, 130320], [12, 6, -37520], [12, 5, -60480], [12, 4, 79968], [12, 3, -47360], [12, 2, 16128], [12, 1, -3072], [12, 0, 256], [11, 22, 8], [11, 21, 1], [11, 20, -168], [11, 19, 91], [11, 18, 1526], [11, 17, -1827], [11, 16, -7140], [11, 15, 14259], [11, 14, 14490], [11, 13, -56665], [11, 12, 12376], [11, 11, 111657], [11, 10, -122486], [11, 9, -59353], [11, 8, 209052], [11, 7, -128103], [11, 6, -61698], [11, 5, 143892], [11, 4, -98728], [11, 3, 33712], [11, 2, -4704], [11, 1, -320], [11, 0, 128], [10, 20, 28], [10, 19, 7], [10, 18, -512], [10, 17, 210], [10, 16, 4008], [10, 15, -4191], [10, 14, -15780], [10, 13, 28320], [10, 12, 25260], [10, 11, -91415], [10, 10, 24376], [10, 9, 132874], [10, 8, -144624], [10, 7, -26625], [10, 6, 149676], [10, 5, -102876], [10, 4, 4224], [10, 3, 32016], [10, 2, -19520], [10, 1, 5056], [10, 0, -512], [9, 18, 56], [9, 17, 21], [9, 16, -888], [9, 15, 243], [9, 14, 5970], [9, 13, -5280], [9, 12, -19740], [9, 11, 30990], [9, 10, 25140], [9, 9, -80515], [9, 8, 22632], [9, 7, 83967], [9, 6, -87246], [9, 5, 1806], [9, 4, 49020], [9, 3, -35808], [9, 2, 10752], [9, 1, -1056], [9, 0, -64], [8, 16, 73], [8, 15, 35], [8, 14, -1005], [8, 13, 160], [8, 12, 5795], [8, 11, -4350], [8, 10, -15950], [8, 9, 22100], [8, 8, 15435], [8, 7, -44965], [8, 6, 14491], [8, 5, 29940], [8, 4, -30895], [8, 3, 7480], [8, 2, 3720], [8, 1, -2464], [8, 0, 400], [7, 14, 71], [7, 13, 38], [7, 12, -844], [7, 11, 85], [7, 10, 4096], [7, 9, -2780], [7, 8, -8916], [7, 7, 11406], [7, 6, 5331], [7, 5, -15998], [7, 4, 6544], [7, 3, 4213], [7, 2, -4402], [7, 1, 1244], [7, 0, -88], [6, 12, 58], [6, 11, 33], [6, 10, -573], [6, 9, 38], [6, 8, 2223], [6, 7, -1386], [6, 6, -3513], [6, 5, 4122], [6, 4, 927], [6, 3, -3283], [6, 2, 1398], [6, 1, 60], [6, 0, -104], [5, 10, 38], [5, 9, 25], [5, 8, -297], [5, 7, -6], [5, 6, 870], [5, 5, -459], [5, 4, -885], [5, 3, 912], [5, 2, -54], [5, 1, -200], [5, 0, 56], [4, 8, 19], [4, 7, 13], [4, 6, -119], [4, 5, -2], [4, 4, 253], [4, 3, -131], [4, 2, -125], [4, 1, 112], [4, 0, -20], [3, 6, 9], [3, 5, 6], [3, 4, -39], [3, 3, -3], [3, 2, 48], [3, 1, -15], [3, 0, -6], [2, 4, 3], [2, 3, 3], [2, 2, -9], [2, 1, -3], [2, 0, 6], [0, 0, 1]];
  const cm = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
  const cd = (a, b) => { const d = b[0]*b[0] + b[1]*b[1]; return [(a[0]*b[0] + a[1]*b[1])/d, (a[1]*b[0] - a[0]*b[1])/d]; };
  const cabs = a => Math.hypot(a[0], a[1]), csub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cpow = (z, n) => { let r = [1, 0]; for (let k = 0; k < n; k++) r = cm(r, z); return r; };
  // coefficients of F_Ac(., c) in A (13 complex, index = power of A)
  function coeffs(y) {
    const out = Array.from({ length: 13 }, () => [0, 0]), pw = [[1, 0]];
    for (let j = 1; j <= 24; j++) pw.push(cm(pw[j - 1], y));
    for (const [i, j, k] of TERMS) { out[i][0] += k*pw[j][0]; out[i][1] += k*pw[j][1]; }
    return out;
  }
  function horner(co, x) { let p = [0, 0], d = [0, 0];
    for (let i = co.length - 1; i >= 0; i--) { d = [d[0]*1, d[1]*1]; d = [cm(d, x)[0] + p[0], cm(d, x)[1] + p[1]]; p = cm(p, x); p = [p[0] + co[i][0], p[1] + co[i][1]]; }
    return [p, d]; }
  function newton(x, co) {
    const x0 = x; let it = 0;
    for (; it < 60; it++) { const [p, d] = horner(co, x); const dx = cd(p, d); x = csub(x, dx); if (cabs(dx) <= 1e-16*(1 + cabs(x))) break; }
    return [x, it >= 60 ? -1 : it + 1, cabs(csub(x, x0))/(1 + cabs(x0))];
  }
  function Frel(Av, cv) { let s = [0, 0], t = 0;
    for (const [i, j, k] of TERMS) { const m = cm(cpow(Av, i), cpow(cv, j)); s[0] += k*m[0]; s[1] += k*m[1]; t += Math.abs(k)*cabs(m); }
    return cabs(s)/t; }
  function mapData(x, y) { return { A: x, c: y, B: [y[0] + 2*x[0], y[1] + 2*x[1]] }; }
  function fate(MM, pit, delta, tolP) { return root.X04Core.paramFate(MM.A, MM.B, { K: pit, delta: delta, tolP: tolP }); }
  function fateText(f) {
    if (f.kind === 'cycle') return f.cyc === 1 ? `escapes to infinity (captured by the fixed point infinity, time ${f.k})`
      : `captured by the cycle of +1, phase ${f.phase} (palette entry ${f.entry}), time ${f.k}`;
    if (f.kind === 'other') return f.period === 1 ? 'attracting fixed point' : `other attracting cycle, period ${f.period}`;
    return f.kind === 'degenerate' ? 'degenerate' : 'undecided (bifurcation locus)';
  }
  root.CORE = { init() {}, coeffs, newton, mapData, fate, fateText, Frel, cabs, csub, TERMS };
})(typeof self !== 'undefined' ? self : this);
