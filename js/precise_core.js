/* Pictures computed on the processor in double precision: pure logic (no DOM). Browser and worker: self.PreciseCore; Node: module.exports(CubicCore, CubicCoreStrict).
 * The rule is js/cubic_core_strict.js: a marked capture must be confirmed (rule H), and "other cycle" is shown only if Newton finds an attracting cycle (strict cycle rule); in the parameter picture an undecided
 * orbit of the free critical point is searched for its attracting cycle; in the dynamical picture an undecided orbit is followed to LONG steps, and longer (4 times the steps the free critical orbit needs, at most LONGEST) where that orbit itself comes to its cycle slowly. Estimates, tested, not proved. New is only the evaluation in t: within RADIUS of a finite puncture p of the map the polynomials are re-expanded about the nearest one,
 *   P(t) = sum_k c_k (t - p)^k,  and c_k is set to 0 for k < (exact order of vanishing of P at p), which member.pord lists: [[re p, im p, [order per polynomial]], ...],
 *   polynomials in the order N[0..3], D[0..3], num and den of w, num and den of each marked point (positions at infinity skipped). Without this, P(t) loses its digits close to p. */
(function (root, factory) { if (typeof module === "object" && module.exports) module.exports = factory; else root.PreciseCore = factory(root.CubicCore, root.CubicCoreStrict); })(typeof self !== "undefined" ? self : this, function (C, S) {
  "use strict";
  var RADIUS = 0.5, BG = 17, LONG = 2000, LONGEST = 20000;
  function shift(c, p, ord) {
    var q = c.map(C.coefPair), n = q.length, k, i;
    for (k = 0; k < n; k++) for (i = n - 2; i >= k; i--) q[i] = C.cadd(q[i], C.cmul(q[i + 1], p));
    for (k = 0; k < n && k < ord; k++) q[k] = [0, 0];
    return q;
  }
  function Family(mem, cls) { this.mem = mem; this.cls = cls; this.P = mem.pord || []; this.cache = []; }
  Family.prototype.about = function (i) {
    if (this.cache[i]) return this.cache[i];
    var P = this.P[i], p = [P[0], P[1]], o = P[2], j = 0, mem = {}, cls = {}, k;
    var next = function (c) { return shift(c, p, o[j++]); }, rat = function (r) { return !r || r.inf ? r : { num: next(r.num), den: next(r.den) }; };
    for (k in this.mem) mem[k] = this.mem[k];
    for (k in this.cls) cls[k] = this.cls[k];
    mem.N = this.mem.N.map(next); mem.D = this.mem.D.map(next); cls.w = rat(this.cls.w);
    cls.marked = this.cls.marked.map(function (m) { var q = {}; for (var a in m) q[a] = m[a]; q.pos = rat(m.pos); return q; });
    return (this.cache[i] = { mem: mem, cls: cls, p: p });
  };
  /* as CubicCore.familyAt: {mem, cls, t} with t the variable of the returned polynomials */
  Family.prototype.at = function (T) {
    var f = C.familyAt(this.mem, this.cls, T), b = -1, m = RADIUS, i, d;
    if (f.mem !== this.mem) return f;                      // near infinity: the chart 1/t of the core
    for (i = 0; i < this.P.length; i++) { d = Math.hypot(f.t[0] - this.P[i][0], f.t[1] - this.P[i][1]); if (d < m) { m = d; b = i; } }
    if (b < 0) return f;
    var g = this.about(b);
    return { mem: g.mem, cls: g.cls, t: [f.t[0] - g.p[0], f.t[1] - g.p[1]] };
  };
  Family.prototype.paramFate = function (T, opts) { var f = this.at(T), o = { free: true, slow: this.mem.slow === true }; for (var k in opts) o[k] = opts[k]; return S.paramFate(f.mem, f.cls, f.t, o); };
  Family.prototype.dyn = function (T, delta) {
    var f = this.at(T), cp = C.cyclePoints(f.mem, f.cls, f.t);
    var co = C.normalizeCoefs(C.coeffsAt(f.mem, f.t)), L = LONG, ks = [500, 1000, 2000, 5000], i;
    /* number of steps only, no colour: at a t whose attracting cycle attracts slowly, all orbits of the picture are slow */
    if (S.paramFate(f.mem, f.cls, f.t, { K: LONG, delta: delta, tolP: 1e-5, free: true }).kind === "other") {
      for (i = 0; i < 4 && S.paramFate(f.mem, f.cls, f.t, { K: ks[i], delta: delta, tolP: 1e-5 }).kind !== "other"; i++) { /* next */ }
      L = i === 4 ? LONGEST : Math.min(LONGEST, Math.max(LONG, 4 * ks[i]));
    }
    var cyc = null;
    if (this.mem.right === true) { S.FOUND.v = null; if (S.paramFate(f.mem, f.cls, f.t, { K: LONG, delta: delta, tolP: 1e-5, free: true, slow: true }).kind === "other") cyc = S.FOUND.v; }
    return { f: f, cyc: cyc, long: L, coefs: co, cyclePts: cp, th: C.thresholds(cp, delta), ra: S.confirmRadii(co, cp, cp.map(function (p) { return !!f.cls.marked[p.i].critical; })) };
  };
  Family.prototype.dynFate = function (D, Z, opts) {
    var o = { K: opts.K, delta: opts.delta, tolP: opts.tolP, coefs: D.coefs, cyclePts: D.cyclePts, th: D.th, ra: D.ra }, r = S.fate(D.f.mem, D.f.cls, D.f.t, Z, o);
    if (r.kind === "none" && o.K < (opts.long || D.long)) { o.K = opts.long || D.long; r = S.fate(D.f.mem, D.f.cls, D.f.t, Z, o); }
    if (r.kind === "none" && D.cyc && r.last && S.toCycle(D.coefs, r.last, D.cyc, D.cyclePts)) { r = S.result("other", o.K); r.period = D.cyc.p; }
    return r;
  };
  /* rows row0 .. row1 - 1 (row 0 = top) of a picture. j: {mode, nx, ny, x0, y1, dx, dy, sph: null or {w, h, rho}, R (chart rotation of the pane), T (dynamical: the parameter), K, delta, tolP, bands, perCol}. pick (optional): one byte per pixel of these rows, 0 = leave it out (it stays transparent) */
  function rows(F, j, row0, row1, pick) {
    var n = (row1 - row0) * j.nx, rgba = new Uint8ClampedArray(4 * n), code = new Uint8Array(n), kk = new Uint8Array(n), D = j.mode === "dyn" ? F.dyn(j.T, j.delta) : null, o = 0, r, c;
    var id = C.rotIsIdentity(j.R), opts = { K: j.K, delta: j.delta, tolP: j.tolP }, copt = { bands: j.bands, perCol: j.perCol, K: j.K };
    for (r = row0; r < row1; r++) for (c = 0; c < j.nx; c++, o++) {
      if (pick && !pick[o]) continue;
      var x, y, f;
      if (j.sph) {
        var qx = ((c + 0.5) * j.sph.w / j.nx - j.sph.w / 2) / j.sph.rho, qy = (j.sph.h / 2 - (r + 0.5) * j.sph.h / j.ny) / j.sph.rho, r2 = qx * qx + qy * qy;
        if (r2 > 1) { rgba[4 * o] = rgba[4 * o + 1] = rgba[4 * o + 2] = BG; rgba[4 * o + 3] = 255; continue; }
        var s = 1 + Math.sqrt(1 - r2); x = qx / s; y = qy / s;
      } else { x = j.x0 + (c + 0.5) * j.dx; y = j.y1 - (r + 0.5) * j.dy; }
      var H = id ? [[x, y], [1, 0]] : C.rotApplyH(j.R, [[x, y], [1, 0]]);
      try { f = D ? F.dynFate(D, H, opts) : F.paramFate(H, opts); } catch (e) { f = { kind: "degenerate", k: 0 }; }
      var q = C.colourOf(f, copt);
      rgba[4 * o] = Math.round(q[0]); rgba[4 * o + 1] = Math.round(q[1]); rgba[4 * o + 2] = Math.round(q[2]); rgba[4 * o + 3] = 255; code[o] = C.fateCode(f); kk[o] = Math.min(255, f.k || 0);
    }
    return { rgba: rgba, code: code, k: kk };
  }
  return { Family: Family, rows: rows, shift: shift, RADIUS: RADIUS, LONG: LONG };
});
