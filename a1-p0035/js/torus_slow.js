/* Shared by the torus pages (Amendment T33). Loaded only by a page that is switched on (tools/slow_on.py); after g1_fate.js, in the page and in its render workers.
 * After the last pass of the parameter picture the pixels with code 0 (undecided) are asked again, and nothing else is touched:
 *   search: from the end z_K of the free critical orbit, d = 1 .. 24, Newton for f^d(w) = w; accepted if the computed multiplier m satisfies 1e-3 < m < 1 - 1e-5 and the cycle is not a captured marked cycle.
 *           An attracting cycle attracts a critical point, the marked critical points end in marked cycles, so it attracts the free one.
 *   P: a shown period p > 1 is replaced by its first divisor d with an attracting cycle at z_K (m < 1 - 1e-5); none: p stays.
 *   L: an orbit still undecided is followed to step 3000 by the page's own capture rule.
 *   A marked cycle counts at every multiple of its length; m and the answer are those of the least period; the multiplier over all computed steps must be below 1 - 1e-5 too.
 *   At an undecided point (not for P) going round the cycle four more times must give the same multiplier within 1e-5, else it is not trusted and the search ends without an answer (going on could meet the same cycle at a multiple of its length).
 *   Both end without an answer at an unmarked cycle with |1 - m| <= 1e-5.
 * Double precision; the multiplier is trusted to about 5e-7 (t33/DEV.md), hence the margin 1e-5. */
(function (root) {
  'use strict';
  const CC = root.CubicCore, CORE = root.CORE, F = root.G1FATE, DMAX = 24, NEWTON = 40, ROUNDS = 5, MARGIN = 1e-5, FLOOR = 1e-3, LATE = 3000, plain = F.paramAtU;
  const WORKER = typeof document === 'undefined', SET = WORKER ? null : { P: /P/.test(document.currentScript.dataset.set || ''), L: /L/.test(document.currentScript.dataset.set || '') };
  /* one step of the orbit and, for the tangent, of the derivative; c = 16 numbers (N0..N3, D0..D3), v = a, b, da, db (8 numbers) */
  function push(c, v, tangent) {
    const ar = v[0], ai = v[1], br = v[2], bi = v[3];
    const sr = ar * ar - ai * ai, si = 2 * ar * ai, tr = br * br - bi * bi, ti = 2 * br * bi, qr = ar * br - ai * bi, qi = ar * bi + ai * br;      // a^2, b^2, ab
    const m0r = tr * br - ti * bi, m0i = tr * bi + ti * br, m1r = ar * tr - ai * ti, m1i = ar * ti + ai * tr, m2r = sr * br - si * bi, m2i = sr * bi + si * br, m3r = sr * ar - si * ai, m3i = sr * ai + si * ar;
    const nr = c[0] * m0r - c[1] * m0i + c[2] * m1r - c[3] * m1i + c[4] * m2r - c[5] * m2i + c[6] * m3r - c[7] * m3i, ni = c[0] * m0i + c[1] * m0r + c[2] * m1i + c[3] * m1r + c[4] * m2i + c[5] * m2r + c[6] * m3i + c[7] * m3r;
    const er = c[8] * m0r - c[9] * m0i + c[10] * m1r - c[11] * m1i + c[12] * m2r - c[13] * m2i + c[14] * m3r - c[15] * m3i, ei = c[8] * m0i + c[9] * m0r + c[10] * m1i + c[11] * m1r + c[12] * m2i + c[13] * m2r + c[14] * m3i + c[15] * m3r;
    const r = 1 / Math.sqrt(nr * nr + ni * ni + er * er + ei * ei);
    if (tangent) {
      const xr = v[4], xi = v[5], yr = v[6], yi = v[7];
      for (let o = 0; o < 16; o += 8) {
        const c0 = c[o], d0 = c[o + 1], c1 = c[o + 2], d1 = c[o + 3], c2 = c[o + 4], d2 = c[o + 5], c3 = c[o + 6], d3 = c[o + 7];
        const pr = c1 * tr - d1 * ti + 2 * (c2 * qr - d2 * qi) + 3 * (c3 * sr - d3 * si), pi = c1 * ti + d1 * tr + 2 * (c2 * qi + d2 * qr) + 3 * (c3 * si + d3 * sr);      // d/da
        const wr = 3 * (c0 * tr - d0 * ti) + 2 * (c1 * qr - d1 * qi) + c2 * sr - d2 * si, wi = 3 * (c0 * ti + d0 * tr) + 2 * (c1 * qi + d1 * qr) + c2 * si + d2 * sr;      // d/db
        const k = o ? 6 : 4; v[k] = r * (pr * xr - pi * xi + wr * yr - wi * yi); v[k + 1] = r * (pr * xi + pi * xr + wr * yi + wi * yr);
      }
    }
    v[0] = r * nr; v[1] = r * ni; v[2] = r * er; v[3] = r * ei;
  }
  const V = new Float64Array(8), G = new Float64Array(6);
  /* w = G[0..1] in the chart b = 1: Newton for f^d(w) = w; true if the last step is below 1e-10 */
  function newton(c, d) {
    let q = Infinity;
    for (let s = 0; s < NEWTON; s++) {
      V[0] = G[0]; V[1] = G[1]; V[2] = 1; V[3] = 0; V[4] = 1; V[5] = V[6] = V[7] = 0;
      for (let k = 0; k < d; k++) push(c, V, true);
      const h = V[2] * V[2] + V[3] * V[3], gr = (V[0] * V[2] + V[1] * V[3]) / h, gi = (V[1] * V[2] - V[0] * V[3]) / h;                           // a / b
      const ur = V[4] - (gr * V[6] - gi * V[7]), ui = V[5] - (gr * V[7] + gi * V[6]), dr = (ur * V[2] + ui * V[3]) / h, di = (ui * V[2] - ur * V[3]) / h;     // (da - g db) / b
      const er = 1 - dr, ei = -di, e = er * er + ei * ei, xr = gr - G[0], xi = gi - G[1], pr = (xr * er + xi * ei) / e, pi = (xi * er - xr * ei) / e;
      q = Math.sqrt(pr * pr + pi * pi); if (!(q <= 0.5)) return false;
      G[0] += pr; G[1] += pi; if (q <= 2.3e-16 * Math.sqrt(G[0] * G[0] + G[1] * G[1])) return true;
    }
    return q < 1e-10;
  }
  /* chordal derivative |det DF| / (3 |F|^2) at the unit vector (a, b) = V[0..3]; moves V one step on */
  function deriv(c) {
    const n = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2] + V[3] * V[3]); for (let k = 0; k < 4; k++) V[k] /= n;
    const ar = V[0], ai = V[1], br = V[2], bi = V[3]; V[4] = -br; V[5] = bi; V[6] = ar; V[7] = -ai;                                       // unit tangent (-conj b, conj a)
    push(c, V, true);
    const xr = V[0] * V[6] - V[1] * V[7] - V[2] * V[4] + V[3] * V[5], xi = V[0] * V[7] + V[1] * V[6] - V[2] * V[5] - V[3] * V[4]; return Math.sqrt(xr * xr + xi * xi);
  }
  /* V = the cycle point after round 1, all its multiplier over d steps: the multiplier of rounds 2 to 5 stays within MARGIN of round 1. Near a puncture the double multiplier can be rounding noise (t33/RESULT.md, "Cause") */
  function steady(c, d, all) {
    for (let r = 1; r < ROUNDS; r++) { let m = 1; for (let k = 0; k < d; k++) m *= deriv(c); if (!(Math.abs(m / all - 1) <= MARGIN)) return false; }
    return true;
  }
  /* p = 0: d = 1 .. 24, first accepted; p > 0: divisors of p only. { d = least period, mu } or null. from: first d tried (tests only) */
  function search(coefs, marked, z, p, from) {
    const sw = Math.hypot(z[0][0], z[0][1]) > Math.hypot(z[1][0], z[1][1]), c = new Float64Array(16), A = sw ? z[1] : z[0], B = sw ? z[0] : z[1], h = B[0] * B[0] + B[1] * B[1];
    for (let i = 0; i < 8; i++) { const s = coefs[sw ? 7 - i : i]; c[2 * i] = s[0]; c[2 * i + 1] = s[1]; }
    const wr = (A[0] * B[0] + A[1] * B[1]) / h, wi = (A[1] * B[0] - A[0] * B[1]) / h;
    for (let d = from || 1; d <= (p || DMAX); d++) {
      if (p && p % d) continue;
      G[0] = wr; G[1] = wi; if (!newton(c, d)) continue;
      const pts = [], mul = []; let hit = 0; V[0] = G[0]; V[1] = G[1]; V[2] = 1; V[3] = 0;
      for (let k = 0; k < d; k++) {
        const n = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2] + V[3] * V[3]), a = [V[0] / n, V[1] / n], b = [V[2] / n, V[3] / n], Q = sw ? [b, a] : [a, b];
        if (marked.some(m => d % m.n === 0 && CC.chordal(m.pt, Q) < m.th)) hit++;
        pts.push(Q); mul.push(deriv(c));
      }
      if (hit === d) continue;                                       // a captured marked cycle, met at its length or at a multiple of it
      let e = 1; while (e < d && !(d % e === 0 && CC.chordal(pts[0], pts[e]) < 1e-10)) e++;        // least period
      let mu = 1; for (let k = 0; k < e; k++) mu *= mul[k];
      if (Math.abs(1 - mu) <= MARGIN) return null;                   // too close to 1 to trust: stop
      const all = mul.reduce((x, y) => x * y, 1);
      if (mu < 1 - MARGIN && all < 1 - MARGIN && (p || mu > FLOOR)) return p || steady(c, d, all) ? { d: e, mu } : null;      // over all d steps: mu^(d/e) for a true cycle; a failed check ends the search
    }
    return null;
  }
  /* z_K, the arithmetic of CubicCore's inner loop */
  function endPoint(coefs, Z, K) {
    const c = new Float64Array(16), v = new Float64Array(8); for (let i = 0; i < 8; i++) { c[2 * i] = coefs[i][0]; c[2 * i + 1] = coefs[i][1]; }
    v[0] = Z[0][0]; v[1] = Z[0][1]; v[2] = Z[1][0]; v[3] = Z[1][1]; for (let k = 0; k < K; k++) push(c, v, false);
    return [[v[0], v[1]], [v[2], v[3]]];
  }
  /* Amendment T43b: L = max_j (sum of |terms| of coefficient j) / max_j |coefficient j|, at the page's (x, y). The rounding error of the normalised map is about 2^-52 L; above the page's own tolerance 1e-7 the search is not asked. */
  const LOSS = 1e-7 / Number.EPSILON;
  function loss(x, y, coefs) {
    const T = CORE.DATA.N.concat(CORE.DATA.D), ax = Math.hypot(x[0], x[1]), ay = Math.hypot(y[0], y[1]); let s = 0, c = 0;
    for (let j = 0; j < 8; j++) { let q = 0; for (const [i, k, a, b] of T[j]) q += Math.hypot(a, b) * Math.pow(ax, i) * Math.pow(ay, k); s = Math.max(s, q); c = Math.max(c, Math.hypot(coefs[j][0], coefs[j][1])); }
    return s / c;
  }
  /* r = result of G1FATE.paramAtU; returned unchanged unless one of the three parts has an answer */
  function extend(r, K, delta, tolP, set) {
    const f = r.f, p = f.kind === 'other' ? f.period : 0; if (r.x === null || !(f.kind === 'none' || (set.P && p > 1))) return r;
    const MM = CORE.mapData(r.x, r.y); if (!(loss(r.x, r.y, MM.coefs) <= LOSS)) return r;
    const coefs = CC.normalizeCoefs(MM.coefs), cp = CORE.cyclePtsOf(MM), th = CC.thresholds(cp, delta), marked = cp.map((q, i) => ({ pt: q.pt, n: q.n, th: th[i] })).filter(q => q.pt);
    const e = search(coefs, marked, endPoint(coefs, MM.free, K), p); let g = null;
    if (e && e.d !== p) g = Object.assign({}, f, { kind: 'other', period: e.d, tconv: e.d === 1 ? K : -1, slow: p ? 'P' : 'S', mu: e.mu });
    else if (!e && !p && set.L && K < LATE) { const l = CORE.fate(MM, LATE, delta, tolP); if (l.kind === 'cycle') g = Object.assign({}, l, { slow: 'L' }); }
    return g ? Object.assign({}, r, { f: g, code: CC.fateCode(g) }) : r;
  }
  const api = { loss, extend, search, endPoint, SET, plain };
  /* worker: task { mode: 'slow', idx (pixel numbers), and the fields of a render task } -> { idx, px, codes } of the changed pixels */
  api.task = function (t) {
    const idx = [], px = [], codes = [], copt = { bands: t.bands, perCol: t.perCol, K: t.K };
    for (const q of t.idx) {
      const i = q % t.w, j = (q - i) / t.w, cx = (i + 0.5) * t.s / t.dpr, re = t.cx + (cx - t.W / 2) * t.upp, cy = (j + 0.5) * t.s / t.dpr, im = t.cy - (cy - t.H / 2) * t.upp;
      const r = plain([re, im], t.K, t.delta, t.tolP), e = extend(r, t.K, t.delta, t.tolP, t.set); if (e === r) continue;
      const c = CC.colourOf(e.f, copt); idx.push(q); px.push(c[0], c[1], c[2]); codes.push(e.code);
    }
    return { id: t.id, idx, px, codes };
  };
  if (!WORKER) {
    F.paramAtU = (u, K, delta, tolP) => extend(plain(u, K, delta, tolP), K === undefined ? CC.CPU.K : K, delta === undefined ? CC.CPU.delta : delta, tolP, SET);
    /* page: called where the last pass of a pane ends */
    api.after = function (P, submit, status) {
      if (P.mode !== 'param') return;
      const L = P.lastCodes, v = P.view0, S = P.set0, gen = P.gen, all = [], t0 = performance.now(), CH = 48; P.slow = null;
      for (let q = 0; q < L.codes.length; q++) { const c = L.codes[q]; if (c === 0 || (SET.P && c > 2 && c < 32)) all.push(q); }
      if (!all.length) return;
      P.slow = { gen, n: all.length, left: Math.ceil(all.length / CH), changed: 0, ms: 0 };
      for (let k = 0; k < all.length; k += CH) {
        submit({ mode: 'slow', idx: all.slice(k, k + CH), w: L.pw, s: L.s, cx: v.cx, cy: v.cy, upp: v.upp, W: v.W, H: v.H, dpr: v.dpr, K: S.K, delta: S.delta, tolP: S.tolP, bands: S.bands, perCol: S.perCol, set: SET }, d => {
          if (gen !== P.gen) return;
          const c = P.ctx; c.setTransform(1, 0, 0, 1, 0, 0);
          d.idx.forEach((q, i) => { const x = q % L.pw, y = (q - x) / L.pw; c.fillStyle = 'rgb(' + d.px[3 * i] + ',' + d.px[3 * i + 1] + ',' + d.px[3 * i + 2] + ')'; c.fillRect(x * L.s, y * L.s, L.s, L.s); L.codes[q] = d.codes[i]; });
          P.slow.changed += d.idx.length; if (--P.slow.left === 0) P.slow.ms = performance.now() - t0;
          status();
        }, P);
      }
    };
    api.text = P => P.mode === 'param' && !P.running && P.slow && P.slow.gen === P.gen ? (P.slow.left ? ', searching slow cycles' : ', slow cycles searched in ' + (P.slow.ms / 1000).toFixed(1) + ' s') : '';
  }
  root.TORUS_SLOW = api;
})(typeof self !== 'undefined' ? self : this);
