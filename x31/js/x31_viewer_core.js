// X31 viewer core (copy of surface_x04/x04_viewer_core.js; F_Ac of X_{3,1}, X31Core; fate texts for the X31 marking): the CORE interface, for X_{3,1}.
// Chart values: y = c = g(1), x = A; B = c + 2A; g(w) = A (w^3 - 3w) + B. F_Ac(A, c) = 0 (88 terms, |coef| <= 4074, double).
// newton: exact root in A at fixed c by Newton's method from the chart value (double precision). fate: the cubic rule (x31_core.js
// on site/js/cubic_core.js, Amendment 2), free critical point -1.
(function (root) {
  'use strict';
  const TERMS = [[8,17,-1], [8,16,-1], [8,15,17], [8,14,5], [8,13,-130], [8,12,50], [8,11,530], [8,10,-550], [8,9,-1045], [8,8,2035], [8,7,253], [8,6,-3167], [8,5,2344], [8,4,940], [8,3,-2480], [8,2,1648], [8,1,-512], [8,0,64], [7,15,-6], [7,14,-6], [7,13,84], [7,12,24], [7,11,-516], [7,10,204], [7,9,1584], [7,8,-1656], [7,7,-1926], [7,6,4074], [7,5,-948], [7,4,-2928], [7,3,3072], [7,2,-1248], [7,1,192], [6,13,-15], [6,12,-15], [6,11,171], [6,10,51], [6,9,-831], [6,8,297], [6,7,1881], [6,6,-1791], [6,5,-1350], [6,4,2706], [6,3,-912], [6,2,-576], [6,1,480], [6,0,-96], [5,11,-21], [5,10,-21], [5,9,195], [5,8,63], [5,7,-747], [5,6,225], [5,5,1233], [5,4,-1035], [5,3,-468], [5,2,912], [5,1,-384], [5,0,48], [4,9,-21], [4,8,-21], [4,7,159], [4,6,51], [4,5,-471], [4,4,141], [4,3,501], [4,2,-399], [4,1,24], [4,0,36], [3,7,-18], [3,6,-18], [3,5,99], [3,4,27], [3,3,-189], [3,2,63], [3,1,72], [3,0,-36], [2,5,-12], [2,4,-12], [2,3,42], [2,2,12], [2,1,-42], [2,0,12], [1,3,-6], [1,2,-6], [1,1,12], [0,1,-3], [0,0,-3]];
  const cm = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]];
  const cd = (a, b) => { const d = b[0]*b[0] + b[1]*b[1]; return [(a[0]*b[0] + a[1]*b[1])/d, (a[1]*b[0] - a[0]*b[1])/d]; };
  const cabs = a => Math.hypot(a[0], a[1]), csub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const cpow = (z, n) => { let r = [1, 0]; for (let k = 0; k < n; k++) r = cm(r, z); return r; };
  // coefficients of F_Ac(., c) in A (9 complex, index = power of A)
  function coeffs(y) {
    const out = Array.from({ length: 9 }, () => [0, 0]), pw = [[1, 0]];
    for (let j = 1; j <= 17; j++) pw.push(cm(pw[j - 1], y));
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
  function fate(MM, pit, delta, tolP) { return root.X31Core.paramFate(MM.A, MM.B, { K: pit, delta: delta, tolP: tolP }); }
  function fateText(f) {
    if (f.kind === 'cycle') return `escapes to infinity (captured by the fixed point infinity, time ${f.k})`;   // X31: (inf) is the only marked cycle
    if (f.kind === 'other') return f.period === 1 ? 'attracting fixed point' : `other attracting cycle, period ${f.period}`;
    return f.kind === 'degenerate' ? 'degenerate' : 'undecided (bifurcation locus)';
  }
  root.CORE = { init() {}, coeffs, newton, mapData, fate, fateText, Frel, cabs, csub, TERMS };
})(typeof self !== 'undefined' ? self : this);
