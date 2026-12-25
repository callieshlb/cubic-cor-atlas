// Generic curve core of the hyperbolic page builder (builder/template/curve_core.js; the data line is written by page.py). Same arithmetic as builder/emu.py and as the generated GLSL.
// 2026-12-22-quadfield: a coefficient is a number, or [re, im] for a curve over a quadratic field (D.cplx true). With D.cplx false every line of arithmetic and of GLSL is the old one.
// A chart value is a pair of unit vectors (ny, nx); x = v or 1/v (fx), y = w or 1/w (fy), |v|, |w| <= 1; every polynomial is bihomogeneous.
(function (root) {
  'use strict';
  const CC = root.CubicCore, D = root.CURVE, NP = D.pt.length, M = NP - 1, CX = !!D.cplx, cc = c => typeof c === 'number' ? [c, 0] : c, DM = [D, ...D.models]; let A_ = D;          // A_: the formula of the chart in use, 0 in (x, y), 1 and up in (q, y)
  const cm = (a, b) => [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]], cabs = a => Math.hypot(a[0], a[1]);
  const MEMBER = { map: D.tau }, CLS = { marked: D.names.map((n, i) => ({ name: n, critical: D.critical[i] })) }, STRUCT = CC.cycleStructure(MEMBER, CLS);
  function loc(n) { const f = n[2] > 0; return f ? [[n[0]/(1 + n[2]), -n[1]/(1 + n[2])], true] : [[n[0]/(1 - n[2]), n[1]/(1 - n[2])], false]; }
  function pows(v, n) { const P = [[1, 0]]; for (let k = 1; k <= n; k++) P.push(cm(P[k - 1], v)); return P; }
  function polyC(T, d, PV, PW, fx, fy, g) {        // the same with complex coefficients
    const h = [0, 0], a1 = [0, 0], a2 = [0, 0]; let s = 0;
    for (const [i, j, c0] of T) { const c = cc(c0), a = fx ? d[0] - i : i, b = fy ? d[1] - j : j, m = cm(c, cm(PV[a], PW[b])); h[0] += m[0]; h[1] += m[1]; s += cabs(m);
      if (g) { if (a) { const q = cm(c, cm(PV[a - 1], PW[b])); a1[0] += a*q[0]; a1[1] += a*q[1]; } if (b) { const q = cm(c, cm(PV[a], PW[b - 1])); a2[0] += b*q[0]; a2[1] += b*q[1]; } } }
    return g ? [h, a1, a2, s] : h; }
  function poly(T, d, PV, PW, fx, fy, g) {        // value; with g also the two partial derivatives and sum |terms|
    if (CX) return polyC(T, d, PV, PW, fx, fy, g);
    const h = [0, 0], a1 = [0, 0], a2 = [0, 0]; let s = 0;
    for (const [i, j, c] of T) { const a = fx ? d[0] - i : i, b = fy ? d[1] - j : j, m = cm(PV[a], PW[b]); h[0] += c*m[0]; h[1] += c*m[1]; s += Math.abs(c)*cabs(m);
      if (g) { if (a) { const q = cm(PV[a - 1], PW[b]); a1[0] += c*a*q[0]; a1[1] += c*a*q[1]; } if (b) { const q = cm(PV[a], PW[b - 1]); a2[0] += c*b*q[0]; a2[1] += c*b*q[1]; } } }
    return g ? [h, a1, a2, s] : h; }
  const NX = Math.max(...DM.flatMap(D => [D.Fd[0], D.cod[0], ...D.ptd.map(d => d[0])])), NY = Math.max(...DM.flatMap(D => [D.Fd[1], D.cod[1], ...D.ptd.map(d => d[1])]));
  function polish(v, fx, w, fy, steps) {
    for (let k = 0; k < steps; k++) { const [h, a, b] = poly(A_.F, A_.Fd, pows(v, NX), pows(w, NY), fx, fy, true), m = a[0]*a[0] + a[1]*a[1] + b[0]*b[0] + b[1]*b[1];
      const dv = cm(h, [-a[0]/m, a[1]/m]), dw = cm(h, [-b[0]/m, b[1]/m]); if (!(dv[0]*dv[0] + dv[1]*dv[1] + dw[0]*dw[0] + dw[1]*dw[1] < 1e-8)) break;
      v = [v[0] + dv[0], v[1] + dv[1]]; w = [w[0] + dw[0], w[1] + dw[1]]; }
    return [v, w]; }
  function Frel(v, fx, w, fy) { const [h, , , s] = poly(A_.F, A_.Fd, pows(v, NX), pows(w, NY), fx, fy, true); return s > 0 ? cabs(h)/s : 0; }
  function evalMap(v, fx, w, fy) { const PV = pows(v, NX), PW = pows(w, NY);
    return { coefs: A_.co.map(T => poly(T, A_.cod, PV, PW, fx, fy)), pts: A_.pt.map((P, i) => CC.normalize(P.map(T => poly(T, A_.ptd[i], PV, PW, fx, fy)))) }; }
  // L = { nx, ny } from the page's chart reader. raw: the rule of the shader (moved onto the curve, then the map), in double
  function xOf(v, fx, w, fy) { const PV = pows(v, NX), PW = pows(w, NY), [n, d] = A_.X.map(T => poly(T, A_.Xd, PV, PW, fx, fy)), m = d[0]*d[0] + d[1]*d[1]; return m > 0 ? cm(n, [d[0]/m, -d[1]/m]) : [Infinity, Infinity]; }
  function mapRaw(L) { A_ = DM[L.m]; let [v, fx] = loc(L.nx), [w, fy] = loc(L.ny); [v, w] = polish(v, fx, w, fy, 4); return evalMap(v, fx, w, fy); }
  const unitC = c => { const n = Math.sqrt(c.reduce((s, z) => s + z[0]*z[0] + z[1]*z[1], 0)); return c.map(z => [z[0]/n, z[1]/n]); };
  function dist8(a, b) { a = unitC(a); b = unitC(b); let re = 0, im = 0; for (let i = 0; i < 8; i++) { re += a[i][0]*b[i][0] + a[i][1]*b[i][1]; im += a[i][1]*b[i][0] - a[i][0]*b[i][1]; } return Math.sqrt(Math.max(0, 1 - re*re - im*im)); }
  // a click: the point is moved onto the curve in double precision (nearest point, first order). Kept if the move is small and the map agrees with the chart's
  function mapClick(L) { const raw = mapRaw(L); const [v0, fx] = loc(L.nx), [w0, fy] = loc(L.ny), [v, w] = polish(v0, fx, w0, fy, 40), F = Frel(v, fx, w, fy), mv = Math.hypot(v[0] - v0[0], v[1] - v0[1], w[0] - w0[0], w[1] - w0[1]);
    const inv = (z, f) => { if (!f) return z; const d = z[0]*z[0] + z[1]*z[1]; return d > 0 ? [z[0]/d, -z[1]/d] : [Infinity, Infinity]; }, ex = evalMap(v, fx, w, fy), dd = dist8(ex.coefs, raw.coefs), good = F < 1e-12 && mv < 1e-2 && dd < 3e-2 && ex.pts.every(p => p);
    return Object.assign({}, good ? ex : raw, { x: A_ === D ? inv(good ? v : v0, fx) : xOf(good ? v : v0, fx, good ? w : w0, fy), y: inv(good ? w : w0, fy), Frel: F, move: mv, dmap: dd, exact: good }); }
  // the marked cycles of the map m itself: orbit of a critical marked point after four turns, kept if it stays within 0.3 of the smallest gap
  const CYC = [...new Set(STRUCT.map(s => s.cyc))].map(c => STRUCT.map((s, j) => [s, j]).filter(q => q[0].cyc === c).sort((a, b) => a[0].pos - b[0].pos)).map(L => { const r = L.findIndex(q => D.critical[q[0].i]); return r < 0 ? null : L.slice(r).concat(L.slice(0, r)).map(q => q[1]); }).filter(L => L);
  function ownCycle(m) { const co = norm8(m.coefs), P = STRUCT.map(s => m.pts[s.i]), Q = P.slice(); let g = 1; if (!co || P.some(p => !p)) return m; P.forEach((p, i) => P.forEach((q, j) => { if (i < j) g = Math.min(g, CC.chordal(p, q)); }));
    for (const L of CYC) { let Z = P[L[0]]; for (let t = 0; t < 4*L.length && Z; t++) Z = CC.step(co, Z); const N = []; let ok = !!Z; for (const j of L) { if (!ok) break; N.push(Z); ok = CC.chordal(Z, P[j]) < 0.3*g; Z = CC.step(co, Z); ok = ok && !!Z; } if (ok) L.forEach((j, i) => { Q[j] = N[i]; }); }
    return Object.assign({}, m, { cyc: Q }); }
  function norm8(c) { return CC.normalizeCoefs(c); }
  const cyclePtsOf = m => STRUCT.map((s, k) => ({ pt: m.cyc ? m.cyc[k] : m.pts[s.i], cyc: s.cyc, i: s.i, pos: s.pos, n: s.n, base: s.base, g: s.g, entry: s.entry }));
  function fate(m, K, delta, tolP) { return CC.fate(MEMBER, CLS, [0, 0], m.pts[M], { coefs: norm8(m.coefs), cyclePts: cyclePtsOf(m), K, delta, tolP, free: true }); }
  function fateText(f) {
    if (f.kind === 'cycle') { const c = STRUCT.filter(s => s.cyc === f.cyc).map(s => D.names[s.i]); return (c.length === 1 ? `captured by the marked critical fixed point ${c[0]}` : `captured by the marked critical cycle (${c.join(' ')})`) + `, phase ${f.phase}, time ${f.k}`; }
    if (f.kind === 'other') return f.period === 1 ? 'attracted to a fixed point that is not marked and critical' : `attracted to another cycle, period ${f.period}`;
    return f.kind === 'degenerate' ? 'degenerate' : 'undecided'; }
  root.CORE = { D, NP, M, MEMBER, CLS, STRUCT, loc, polish, Frel, mapRaw, mapClick, ownCycle, cyclePtsOf, fate, fateText, fateCode: CC.fateCode, dist8, norm8 };
  // ---------------- GLSL
  const g = c => { const s = String(Math.fround(c)); return /[.e]/.test(s) ? s.replace(/^(-?\d+)e/, '$1.0e') : s + '.0'; };
  // every polynomial as a run of terms (coefficient hi, lo, exponents) in one float texture; one loop evaluates them in df64. With complex coefficients: two texels per term, (re hi, re lo, i, j) and (im hi, im lo, 0, 0)
  const PL = DM.flatMap(D => [[D.F, D.Fd], ...D.co.map(t => [t, D.cod]), ...D.pt.flatMap((P, i) => P.map(t => [t, D.ptd[i]]))]), TW = 256; let nT = 0; const PB = PL.map(([t]) => { nT += t.length; return nT - t.length; }).concat([PL.reduce((s, q) => s + q[0].length, 0)]);
  const TS = CX ? 2 : 1, TX = new Float32Array(4*TW*Math.ceil(TS*nT/TW)); PL.forEach(([t], k) => t.forEach(([i, j, c], n) => { if (!CX) { const hi = Math.fround(c); TX.set([hi, Math.fround(c - hi), i, j], 4*(PB[k] + n)); } else { const z = cc(c), h0 = Math.fround(z[0]), h1 = Math.fround(z[1]); TX.set([h0, Math.fround(z[0] - h0), i, j, h1, Math.fround(z[1] - h1), 0, 0], 8*(PB[k] + n)); } })); root.CORE.polyTex = { data: TX, w: TW, h: TX.length/(4*TW) };
  const SG = STRUCT.length ? STRUCT : [{ i: 0, pos: 0, n: 1, base: 0 }], nP = SG.length, arr = L => `float[${L.length}](${L.map(g).join(', ')})`;
  const NPL = PL.length, NQ = NPL/DM.length, ia = L => `int[${L.length}](${L.join(', ')})`;
  root.CORE.glsl = [`uniform highp sampler2D polyT; const int PB[${NPL + 1}] = ${ia(PB)}; const int PDX[${NPL}] = ${ia(PL.map(q => q[1][0]))}; const int PDY[${NPL}] = ${ia(PL.map(q => q[1][1]))};`,
    `vec4 PV[${NX + 1}]; vec4 PW[${NY + 1}]; int MO; bool FX, FY; vec4 CO64[8]; vec4 CPA[${NP}]; vec4 CPB[${NP}]; vec2 CO[8]; vec4 CP[${NP}]; const vec4 ONE64 = vec4(1., 0., 0., 0.);`,
    `void setP(vec4 v, vec4 w) { PV[0] = ONE64; PW[0] = ONE64; for (int k = 1; k <= ${NX}; k++) PV[k] = df64_cmul(PV[k - 1], v); for (int k = 1; k <= ${NY}; k++) PW[k] = df64_cmul(PW[k - 1], w); }`,
    !CX ? `vec4 pol(int k) { k += MO*${NQ}; vec4 h = vec4(0.); for (int n = PB[k]; n < PB[k + 1]; n++) { vec4 t = texelFetch(polyT, ivec2(n % ${TW}, n / ${TW}), 0); int i = int(t.z), j = int(t.w); vec4 m = df64_cmul(PV[FX ? PDX[k] - i : i], PW[FY ? PDY[k] - j : j]); h = df64_cadd(h, vec4(df64_mul(t.xy, m.xy), df64_mul(t.xy, m.zw))); } return h; }` :
    `vec4 pol(int k) { k += MO*${NQ}; vec4 h = vec4(0.); for (int n = PB[k]; n < PB[k + 1]; n++) { vec4 t = texelFetch(polyT, ivec2((2*n) % ${TW}, (2*n) / ${TW}), 0), t2 = texelFetch(polyT, ivec2((2*n + 1) % ${TW}, (2*n + 1) / ${TW}), 0); int i = int(t.z), j = int(t.w); vec4 m = df64_cmul(PV[FX ? PDX[k] - i : i], PW[FY ? PDY[k] - j : j]); h = df64_cadd(h, df64_cmul(vec4(t.xy, t2.xy), m)); } return h; }`,
    `void gradF(out vec2 gv, out vec2 gw) { int k0 = MO*${NQ}; gv = vec2(0.); gw = vec2(0.); for (int n = PB[k0]; n < PB[k0 + 1]; n++) {          // single precision is enough for the direction of a Newton step`,
    !CX ? ` vec4 t = texelFetch(polyT, ivec2(n % ${TW}, n / ${TW}), 0); int i = int(t.z), j = int(t.w), a = FX ? PDX[k0] - i : i, b = FY ? PDY[k0] - j : j; if (a > 0) gv += t.x*float(a)*cm(PV[a - 1].xz, PW[b].xz); if (b > 0) gw += t.x*float(b)*cm(PV[a].xz, PW[b - 1].xz); } }` :
    ` vec4 t = texelFetch(polyT, ivec2((2*n) % ${TW}, (2*n) / ${TW}), 0); vec2 c = vec2(t.x, texelFetch(polyT, ivec2((2*n + 1) % ${TW}, (2*n + 1) / ${TW}), 0).x); int i = int(t.z), j = int(t.w), a = FX ? PDX[k0] - i : i, b = FY ? PDY[k0] - j : j; if (a > 0) gv += float(a)*cm(c, cm(PV[a - 1].xz, PW[b].xz)); if (b > 0) gw += float(b)*cm(c, cm(PV[a].xz, PW[b - 1].xz)); } }`,
    'vec4 sc64(vec4 a, float s) { return vec4(df64_mul(a.xy, vec2(s, 0.)), df64_mul(a.zw, vec2(s, 0.))); }',
    '// a df64 pair of complex numbers scaled to length 1 (the factor in single precision: a pair counts up to a factor)',
    'bool unit64(inout vec4 a, inout vec4 b) { vec4 q = vec4(a.xz, b.xz); float m = max(max(abs(q.x), abs(q.y)), max(abs(q.z), abs(q.w))); if (!(m > 1e-30)) return false; float s = 1./(m*length(q/m)); a = sc64(a, s); b = sc64(b, s); return true; }',
    'void mapXY(vec3 ny, vec3 nx) { FX = nx.z > 0.; FY = ny.z > 0.; vec2 v0 = FX ? vec2(nx.x, -nx.y)/(1. + nx.z) : nx.xy/(1. - nx.z), w0 = FY ? vec2(ny.x, -ny.y)/(1. + ny.z) : ny.xy/(1. - ny.z); vec4 v = vec4(v0.x, 0., v0.y, 0.), w = vec4(w0.x, 0., w0.y, 0.); setP(v, w);',
    ' for (int k = 0; k < 4; k++) { vec2 a, b; vec4 h = pol(0); gradF(a, b); float m = dot(a, a) + dot(b, b); vec2 dv = -cm(h.xz, vec2(a.x, -a.y))/m, dw = -cm(h.xz, vec2(b.x, -b.y))/m; if (!(dot(dv, dv) + dot(dw, dw) < 1e-8)) break; v = df64_cadd(v, vec4(dv.x, 0., dv.y, 0.)); w = df64_cadd(w, vec4(dw.x, 0., dw.y, 0.)); setP(v, w); }',
    ` float mx = 0.; for (int q = 0; q < 8; q++) { CO64[q] = pol(1 + q); mx = max(mx, max(abs(CO64[q].x), abs(CO64[q].z))); } if (mx > 1e-30) for (int q = 0; q < 8; q++) CO64[q] = sc64(CO64[q], 1./mx); for (int q = 0; q < 8; q++) CO[q] = mx > 1e-30 ? CO64[q].xz : vec2(0.);
 for (int q = 0; q < ${NP}; q++) { CPA[q] = pol(9 + 2*q); CPB[q] = pol(10 + 2*q); if (!unit64(CPA[q], CPB[q])) { CPA[q] = vec4(0.); CPB[q] = vec4(0.); } CP[q] = vec4(CPA[q].xz, CPB[q].xz); } }`,
    `const int NPT = ${nP}; const int CI[${nP}] = int[${nP}](${SG.map(s => s.i).join(', ')}); const float CPOS[${nP}] = ${arr(SG.map(s => s.pos))}; const float CN[${nP}] = ${arr(SG.map(s => s.n))}; const float CB[${nP}] = ${arr(SG.map(s => s.base))};`,
    `const bool HASC = ${STRUCT.length > 0}; const int IFREE = ${M};`].join('\n');
  root.CORE.glslCycle = 'void ownCycle(inout vec4 P[NPT]) { float g = 1., ok; vec4 Z; bool good; for (int j = 0; j < NPT; j++) for (int h = j + 1; h < NPT; h++) g = min(g, chH(P[j], P[h]));\n' +
    CYC.map(L => ` { vec4 N[${L.length}]; Z = P[${L[0]}]; good = true; for (int t = 0; t < ${4*L.length}; t++) { Z = stepg(Z, ok); if (ok < .5) good = false; }\n` +
      L.map((j, i) => `  N[${i}] = Z; if (!(chH(Z, P[${j}]) < .3*g)) good = false; Z = stepg(Z, ok); if (ok < .5) good = false;`).join('\n') + `\n  if (good) { ${L.map((j, i) => `P[${j}] = N[${i}];`).join(' ')} } }`).join('\n') + ' }';
  // the same in df64: P[j] = (A[j], B[j])
  root.CORE.glslCycle += '\nvoid ownCycle64(inout vec4 A[NPT], inout vec4 B[NPT]) { float g = 1.; vec4 a, b; bool good; for (int j = 0; j < NPT; j++) for (int h = j + 1; h < NPT; h++) g = min(g, chH(vec4(A[j].xz, B[j].xz), vec4(A[h].xz, B[h].xz)));\n' +
    CYC.map(L => ` { vec4 N[${L.length}]; vec4 O[${L.length}]; a = A[${L[0]}]; b = B[${L[0]}]; good = true; for (int t = 0; t < ${4*L.length}; t++) if (!step64(a, b)) good = false;\n` +
      L.map((j, i) => `  N[${i}] = a; O[${i}] = b; if (!(chH(vec4(a.xz, b.xz), vec4(A[${j}].xz, B[${j}].xz)) < .3*g)) good = false; if (!step64(a, b)) good = false;`).join('\n') + `\n  if (good) { ${L.map((j, i) => `A[${j}] = N[${i}]; B[${j}] = O[${i}];`).join(' ')} } }`).join('\n') + ' }';
  if (typeof module === 'object' && module.exports) module.exports = root.CORE;
})(typeof self !== 'undefined' ? self : globalThis);
