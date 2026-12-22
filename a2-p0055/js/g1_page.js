/* A2-p0055 genus-1 page (T8, Amendments 19, 20, 21, 22), ported from the X(2,2) page: two panes, CPU double precision,
 * progressive rendering in Web Workers. Each pane's controls sit in a collapsible -/+ box in its top-right corner (Amendment 20.2).
 * Left: the parameter torus C/Lambda, tiled by the lattice; a pixel gives u -> (wp, wp') -> psi -> (A, c) -> iota^-1 -> (x, y) -> CORE.fate.
 * Markers: punctures (red: 13 ends, 5 interior punctures) and the 12 points where the free critical point w is on the marked cycle (9) or equals v3 (3) (white; not punctures).
 * Right: the dynamical plane of the selected map, CubicCore's per-point fate (pointFate) at each z.
 * Test hooks: window.__g1 (see the bottom of this file). */
(function () {
  'use strict';
  const M = window.G1MATH, CC = window.CubicCore, CORE = window.CORE, F = window.G1FATE, D = window.G1DATA;
  const $ = id => document.getElementById(id);
  const PASSES = [8, 3, 1];                                   // device pixels per sample, coarse to full
  const UPP = { param: [1e-12, 0.01], dyn: [1e-13, 1] };      // units per CSS pixel, clamped
  const WHEEL_K = 0.0015, ZKEY = 1.6;
  const st = {
    K: 2000, Kd: 600, delta: CC.CPU.delta, tolP: CC.CPU.tolP,
    show: { punct: true, edges: false, orbit: false, bands: true, perCol: false },
    sel: null, selR: null, dynS: null, zClick: null, hoverPane: null, hoverTxt: '', msg: ''
  };
  const fmt = (v, n) => (Math.abs(v) < 5e-324 ? 0 : v).toPrecision(n || 10);
  const cfmt = (z, n) => z ? fmt(z[0], n) + (z[1] < 0 ? ' − ' : ' + ') + fmt(Math.abs(z[1]), n) + 'i' : '∞';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------------- honest punctures and points of potential good reduction ----------------
   * D.kinds: one letter per entry of D.punctures: h honest puncture, g potential good reduction, u undecided (drawn as honest, with "?").
   * Without D.kinds every listed point counts as a puncture. Only drawing, list and texts read this; series and capture use every point. */
  const GOODKEY = 'atlas-show-good-reduction', kindOf = n => (D.kinds ? D.kinds[n - 1] : 'h'), nGood = D.punctures.filter(P => kindOf(P.n) === 'g').length;
  st.show.good = false;
  try { st.show.good = nGood > 0 && window.localStorage.getItem(GOODKEY) === '1'; } catch (e) { /* no storage: off */ }
  const pname = n => (kindOf(n) === 'g' ? 'point of potential good reduction ' : 'puncture ') + n + (kindOf(n) === 'u' ? ' (undecided)' : '');
  const listed = () => D.punctures.filter(P => kindOf(P.n) !== 'g' || st.show.good);
  const kindNote = (n, src) => !D.kinds ? '' : (kindOf(n) === 'g'
    ? 'Not a puncture of this map: in suitable coordinates the map keeps degree 3 here. The line above says what happens in the coordinates of this page.'
    : kindOf(n) === 'u' ? 'Not decided whether the map keeps degree 3 here in suitable coordinates; shown as a puncture.'
      : 'The map degenerates here in every choice of coordinates.') + ' This classification is RAW, not yet checked by an independent verifier. Position: ' + src + '.';
  function goodRing(g, s) {
    g.setLineDash([4, 2.3]);
    for (const [c, w] of [['rgba(0,0,0,.85)', 4], ['#9fe0ff', 2.2]]) { g.beginPath(); g.arc(s[0], s[1], 6, 0, 2 * Math.PI); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }
    g.setLineDash([]);
  }
  function markPuncture(g, n, s) {
    if (kindOf(n) === 'g') { goodRing(g, s); return; }
    dot(g, s, 4, '#ff3030', '#000');
    if (kindOf(n) === 'u') { g.font = 'bold 13px system-ui'; g.lineWidth = 3; g.strokeStyle = '#000'; g.strokeText('?', s[0] + 6, s[1] - 5); g.fillStyle = '#fff'; g.fillText('?', s[0] + 6, s[1] - 5); }
  }
  function toggleGood() {
    if (!nGood) return;
    st.show.good = !st.show.good;
    try { window.localStorage.setItem(GOODKEY, st.show.good ? '1' : '0'); } catch (e) { /* no storage */ }
    syncControls(); renderList(); left.drawOverlay();
  }
  function kindControls() {      // the switch below "punctures", and the count in the list title
    if (!nGood) return;
    const lab = $('t-punct').closest('label'), l = document.createElement('label');
    l.innerHTML = '<input type="checkbox" id="t-good"> also show points of potential good reduction <kbd>g</kbd>';
    lab.after(document.createElement('br'), l); $('t-good').onchange = toggleGood;
    const c = document.createElement('div'); c.className = 'note'; c.id = 'pcount'; $('plist').before(c);
  }

  /* ---------------- worker pool ---------------- */
  const NW = Math.max(1, Math.min(8, navigator.hardwareConcurrency || 4));
  const pool = [], cbs = new Map();
  let queue = [], nextId = 1;
  function pump() {
    for (const w of pool) {
      if (w.busy) continue;
      const job = queue.shift(); if (!job) return;
      w.busy = true; cbs.set(job.task.id, job.cb); w.postMessage(job.task);
    }
  }
  for (let i = 0; i < NW; i++) {
    const w = new Worker('js/g1_worker.js'); w.busy = false;
    w.onmessage = e => { w.busy = false; const cb = cbs.get(e.data.id); cbs.delete(e.data.id); if (cb) cb(e.data); pump(); };
    w.onerror = e => { w.busy = false; console.error('render worker: ' + (e.message || e)); pump(); };
    pool.push(w);
  }
  function submit(task, cb, owner) { task.id = nextId++; queue.push({ task, cb, owner }); pump(); }
  function dropQueued(owner) { queue = queue.filter(j => j.owner !== owner); }

  /* ---------------- panes ---------------- */
  function Pane(key, mode) {
    this.key = key; this.mode = mode;
    this.wrap = $(key + '-wrap'); this.img = $(key + '-img'); this.ov = $(key + '-ov');
    this.ctx = this.img.getContext('2d'); this.octx = this.ov.getContext('2d');
    this.ctr = [0, 0]; this.upp = 0.01; this.hist = []; this.zoomKind = null; this.zoomAt = 0;
    this.gen = 0; this.passDone = -1; this.running = false; this.W = 0; this.H = 0; this.dpr = 1;
    this.imgView = null; this.snap = null; this.snapView = null; this.timer = null; this.box = null; this.cursor = null;
    this.markers = []; this.t0 = 0; this.ms = 0;
    this.bind();
    const ro = new ResizeObserver(() => this.resize()); ro.observe(this.wrap);
  }
  Pane.prototype.resize = function () {
    const W = this.wrap.clientWidth, H = this.wrap.clientHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    if (W === this.W && H === this.H && dpr === this.dpr) return;
    this.W = W; this.H = H; this.dpr = dpr;
    this.img.width = Math.max(1, Math.round(W * dpr)); this.img.height = Math.max(1, Math.round(H * dpr));
    this.ov.width = this.img.width; this.ov.height = this.img.height;
    this.imgView = null; this.snap = null;
    if (this.onResize) this.onResize();
    this.drawOverlay(); this.request();
  };
  Pane.prototype.view = function () { return { cx: this.ctr[0], cy: this.ctr[1], upp: this.upp, W: this.W, H: this.H, dpr: this.dpr }; };
  Pane.prototype.toPlane = function (sx, sy) { return [this.ctr[0] + (sx - this.W / 2) * this.upp, this.ctr[1] - (sy - this.H / 2) * this.upp]; };
  Pane.prototype.toScreen = function (p) { return [this.W / 2 + (p[0] - this.ctr[0]) / this.upp, this.H / 2 - (p[1] - this.ctr[1]) / this.upp]; };
  Pane.prototype.setView = function (ctr, upp) {
    const lim = UPP[this.mode];
    this.ctr = [ctr[0], ctr[1]]; this.upp = Math.max(lim[0], Math.min(lim[1], upp));
  };
  /* the parameter pane stays in one fundamental domain: the centre is moved by a lattice vector (the picture is periodic) */
  Pane.prototype.recentre = function () {
    if (this.mode !== 'param') return;
    const c = M.reduce01(this.ctr), dx = c[0] - this.ctr[0], dy = c[1] - this.ctr[1];
    if (dx === 0 && dy === 0) return;
    this.ctr = c;
    [this.imgView, this.snapView].forEach(v => { if (v) { v.cx += dx; v.cy += dy; } });
    this.hist.forEach(v => { v.cx += dx; v.cy += dy; });
  };
  Pane.prototype.moved = function (delay) {
    this.preview(); this.drawOverlay();
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.request(), delay === undefined ? 120 : delay);
  };
  /* while waiting for the workers: the last finished image, moved and scaled to the current view */
  Pane.prototype.preview = function () {
    if (!this.imgView) return;
    if (!this.snap) {
      this.snap = document.createElement('canvas'); this.snap.width = this.img.width; this.snap.height = this.img.height;
      this.snap.getContext('2d').drawImage(this.img, 0, 0); this.snapView = Object.assign({}, this.imgView);
    }
    const v = this.snapView, s = v.upp / this.upp, p0 = [v.cx - v.W / 2 * v.upp, v.cy + v.H / 2 * v.upp], q = this.toScreen(p0);
    const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false;
    c.fillStyle = '#000'; c.fillRect(0, 0, this.img.width, this.img.height);
    c.drawImage(this.snap, q[0] * this.dpr, q[1] * this.dpr, this.snap.width * s, this.snap.height * s);
  };
  Pane.prototype.settings = function () {
    return this.mode === 'param' ? { K: st.K, delta: st.delta, tolP: st.tolP, bands: st.show.bands, perCol: st.show.perCol }
                                 : { K: st.Kd, delta: st.delta, tolP: st.tolP, bands: st.show.bands, perCol: false };
  };
  Pane.prototype.request = function () {
    clearTimeout(this.timer);
    if (!(this.W > 0 && this.H > 0)) return;
    this.gen++; dropQueued(this);
    if (this.mode === 'dyn' && !st.selR) { this.running = false; return; }
    this.view0 = this.view(); this.set0 = this.settings(); this.passDone = -1; this.running = true; this.t0 = performance.now();
    this.startPass(0);
  };
  Pane.prototype.startPass = function (p) {
    const gen = this.gen, s = PASSES[p], BW = this.img.width, BH = this.img.height;
    const pw = Math.ceil(BW / s), ph = Math.ceil(BH / s), pc = document.createElement('canvas');
    pc.width = pw; pc.height = ph;
    const pctx = pc.getContext('2d'), n = Math.min(ph, NW * 6), rows = Math.ceil(ph / n);
    let left = 0;
    const codes = new Int16Array(pw * ph);
    for (let y0 = 0; y0 < ph; y0 += rows) {
      const y1 = Math.min(ph, y0 + rows), v = this.view0, S = this.set0;
      const task = { mode: this.mode, cx: v.cx, cy: v.cy, upp: v.upp, W: v.W, H: v.H, dpr: v.dpr, s, w: pw, y0, y1,
                     K: S.K, delta: S.delta, tolP: S.tolP, bands: S.bands, perCol: S.perCol };
      if (this.mode === 'dyn') { task.x = st.selR.x; task.y = st.selR.y; }
      left++;
      submit(task, data => {
        if (gen !== this.gen) return;
        pctx.putImageData(new ImageData(data.px, pw, y1 - y0), 0, y0);
        codes.set(data.codes, y0 * pw);
        const c = this.ctx; c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false;
        c.drawImage(pc, 0, y0, pw, y1 - y0, 0, y0 * s, pw * s, (y1 - y0) * s);
        if (--left === 0) {
          this.passDone = p;
          if (p === 0) { this.imgView = Object.assign({}, this.view0); this.snap = null; }
          this.lastCodes = { s, pw, ph, codes };
          if (p + 1 < PASSES.length) this.startPass(p + 1);
          else { this.running = false; this.ms = performance.now() - this.t0; }
          status();
        }
      }, this);
    }
    status();
  };

  /* ---------------- overlays ---------------- */
  function dot(g, p, r, fill, stroke) { g.beginPath(); g.arc(p[0], p[1], r, 0, 2 * Math.PI); g.fillStyle = fill; g.fill(); if (stroke) { g.lineWidth = 1; g.strokeStyle = stroke; g.stroke(); } }
  function cross(g, p) { g.lineWidth = 3; g.strokeStyle = '#000'; g.beginPath(); g.moveTo(p[0] - 7, p[1]); g.lineTo(p[0] + 7, p[1]); g.moveTo(p[0], p[1] - 7); g.lineTo(p[0], p[1] + 7); g.stroke();
    g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.stroke(); }
  /* lattice index ranges (a, b) covering the visible rectangle, with a margin of one tile */
  Pane.prototype.latticeRange = function () {
    const cs = [this.toPlane(0, 0), this.toPlane(this.W, 0), this.toPlane(0, this.H), this.toPlane(this.W, this.H)].map(M.coords);
    const a = cs.map(c => c[0]), b = cs.map(c => c[1]);
    return [Math.floor(Math.min(...a)) - 1, Math.ceil(Math.max(...a)) + 1, Math.floor(Math.min(...b)) - 1, Math.ceil(Math.max(...b)) + 1];
  };
  Pane.prototype.drawOverlay = function () {
    const g = this.octx; g.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); g.clearRect(0, 0, this.W, this.H);
    if (this.mode === 'param') this.drawParamOverlay(g); else this.drawDynOverlay(g);
    if (this.box) { const [a, b] = this.box; g.setLineDash([5, 4]); g.lineWidth = 1.5; g.strokeStyle = '#fff';
      g.strokeRect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); g.setLineDash([]); }
  };
  Pane.prototype.drawParamOverlay = function (g) {
    const [a0, a1, b0, b1] = this.latticeRange(), W = this.W, H = this.H, inb = (s, m) => s[0] > -m && s[0] < W + m && s[1] > -m && s[1] < H + m;
    if (st.show.edges) {
      g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,0.55)'; g.beginPath();
      for (let a = a0; a <= a1; a++) { const p = this.toScreen(M.fromCoords(a, b0)), q = this.toScreen(M.fromCoords(a, b1)); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
      for (let b = b0; b <= b1; b++) { const p = this.toScreen(M.fromCoords(a0, b)), q = this.toScreen(M.fromCoords(a1, b)); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); }
      g.stroke();
    }
    this.markers = [];
    if (st.show.punct) {
      for (const [kind, L, col] of [['puncture', listed(), '#ff3030'], ['critical', D.critpts, '#ffffff']])
        for (const P of L) for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) {
          const u = M.fromCoords(a, b), p = [P.u[0] + u[0], P.u[1] + u[1]], s = this.toScreen(p);
          if (!inb(s, 6)) continue;
          if (kind === 'puncture') markPuncture(g, P.n, s); else dot(g, s, 4, col, '#000');
          this.markers.push({ kind, n: P.n, u: p, px: s });
        }
    }
    if (st.sel) for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) {
      const u = M.fromCoords(a, b), s = this.toScreen([st.sel[0] + u[0], st.sel[1] + u[1]]);
      if (inb(s, 10)) cross(g, s);
    }
  };
  Pane.prototype.drawDynOverlay = function (g) {
    if (!st.selR) { g.fillStyle = '#ccc'; g.font = '13px system-ui'; g.fillText('click the parameter torus to choose a map', 12, 40); return; }
    const MM = st.dynS.MM, cyc = new Set(CORE.STRUCT.map(s => s.i));
    if (st.show.orbit) {
      let Z = MM.free;
      for (let k = 0; k < 200 && Z; k++) { const z = CC.affine(Z); if (z) dot(g, this.toScreen(z), 2, '#ffe14d'); Z = CC.step(st.dynS.o.coefs, Z); }
    }
    MM.marked.forEach((Z, i) => { const z = CC.affine(Z); if (z) dot(g, this.toScreen(z), 4, cyc.has(i) ? '#ffffff' : '#bbbbbb', '#000'); });
    if (st.zClick) { const s = this.toScreen(st.zClick); g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.beginPath(); g.arc(s[0], s[1], 6, 0, 2 * Math.PI); g.stroke(); }
  };

  /* ---------------- zoom and pointer (A13) ---------------- */
  Pane.prototype.pushZoom = function (kind) {
    const now = Date.now(), merge = kind === 'wheel' && this.zoomKind === kind && now - this.zoomAt < 600;
    if (!merge) { this.hist.push({ cx: this.ctr[0], cy: this.ctr[1], upp: this.upp }); if (this.hist.length > 200) this.hist.shift(); }
    this.zoomKind = kind; this.zoomAt = now;
  };
  Pane.prototype.undoZoom = function () { const v = this.hist.pop(); if (!v) return; this.setView([v.cx, v.cy], v.upp); this.zoomKind = null; this.moved(); };
  Pane.prototype.zoomBy = function (p, f, kind) {
    const z = this.toPlane(p[0], p[1]), lim = UPP[this.mode], nu = Math.max(lim[0], Math.min(lim[1], this.upp / f)), s = nu / this.upp;
    this.pushZoom(kind);
    this.setView([z[0] + (this.ctr[0] - z[0]) * s, z[1] + (this.ctr[1] - z[1]) * s], nu);
    this.recentre(); this.moved();
  };
  Pane.prototype.boxZoom = function (a, b) {
    const c = this.toPlane((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
    this.pushZoom('box');
    this.setView(c, this.upp * Math.max(Math.abs(b[0] - a[0]) / this.W, Math.abs(b[1] - a[1]) / this.H));
    this.recentre(); this.moved();
  };
  Pane.prototype.bind = function () {
    const el = this.ov, self = this;
    let drag = null;
    const off = e => { const r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    el.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const p = off(e); try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      const meta = !!(e.metaKey || e.ctrlKey);
      drag = { start: p, last: p, moved: false, id: e.pointerId, mode: e.shiftKey ? 'box' : 'pan', meta };
    });
    el.addEventListener('pointermove', e => {
      const p = off(e); st.hoverPane = self; self.cursor = p; hover(self, p);
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.abs(p[0] - drag.start[0]) + Math.abs(p[1] - drag.start[1]) > 4) drag.moved = true;
      if (!drag.moved) return;
      if (drag.mode === 'pan') {
        self.setView([self.ctr[0] - (p[0] - drag.last[0]) * self.upp, self.ctr[1] + (p[1] - drag.last[1]) * self.upp], self.upp);
        drag.last = p; self.moved(150);
      } else { self.box = [drag.start, p]; self.drawOverlay(); }
    });
    const end = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      try { el.releasePointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      if (e.type !== 'pointerup') { if (self.box) { self.box = null; self.drawOverlay(); } return; }
      const p = off(e);
      if (d.mode === 'box') {
        self.box = null;
        if (Math.abs(p[0] - d.start[0]) > 8 && Math.abs(p[1] - d.start[1]) > 8) self.boxZoom(d.start, p);
        else if (d.meta) self.zoomBy(d.start, 0.5, 'unzoom');
        else self.drawOverlay();
        return;
      }
      if (d.moved) { self.recentre(); self.moved(0); return; }
      if (d.meta) { self.undoZoom(); return; }
      if (self.mode === 'param') paramClick(d.start); else dynClick(d.start);
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
    el.addEventListener('pointerleave', () => { if (st.hoverPane === self) { st.hoverPane = null; st.hoverTxt = ''; status(); } });
    el.addEventListener('contextmenu', e => { if (e.ctrlKey || e.metaKey) e.preventDefault(); });
    el.addEventListener('wheel', e => {
      e.preventDefault();
      const p = off(e), dY = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1);
      self.zoomBy(p, Math.exp(-WHEEL_K * dY), 'wheel');
    }, { passive: false });
  };

  const left = new Pane('p', 'param'), right = new Pane('d', 'dyn');

  /* ---------------- parameter selection, cards, status ---------------- */
  function nearestPuncture(u) {
    let best = null;
    for (const P of listed()) { const d = M.tdist(u, P.u); if (!best || d < best.d) best = { n: P.n, d }; }
    return best;
  }
  function selectU(u, card) {
    st.sel = M.reduce01(u);
    const r = F.paramAtU(st.sel, st.K, st.delta, st.tolP);
    st.selR = r.x ? { x: r.x, y: r.y, X: r.X, Y: r.Y, f: r.f, code: r.code, K: st.K } : null;
    st.dynS = st.selR ? F.dynSetup(r.x, r.y, st.Kd, st.delta, st.tolP) : null;
    st.zClick = null;
    if (st.selR) fitDyn();
    left.drawOverlay(); right.drawOverlay(); right.request();
    if (card !== false) showParamCard(u, r);
  }
  function fitDyn() {
    if (!st.selR) return;
    const pts = st.dynS.MM.marked.map(CC.affine).filter(z => z && Math.hypot(z[0], z[1]) < CC.FIT.maxAbs).concat([[0, 0]]);
    const xs = pts.map(z => z[0]), ys = pts.map(z => z[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const span = Math.max(x1 - x0, y1 - y0, CC.FIT.minSpan) * CC.FIT.factor;
    right.hist = [];
    right.setView([(x0 + x1) / 2, (y0 + y1) / 2], span / Math.max(1, Math.min(right.W, right.H)));
    right.imgView = null; right.snap = null;
  }
  function showParamCard(u, r) {
    const ab = M.coords(M.reduce01(u)), np = nearestPuncture(u), f = r.f;
    const rows = [
      ['u', cfmt(u, 12)], ['lattice coordinates', '(' + fmt(ab[0], 8) + ', ' + fmt(ab[1], 8) + ') in [0, 1)²'],
      ['X = ℘(u)', cfmt(r.X, 12)], ['Y = ℘′(u)', cfmt(r.Y, 12)], ['A on X(2,2)', cfmt(r.A, 12)], ['c on X(2,2)', cfmt(r.c, 12)], ['x = v2', cfmt(r.x, 12)], ['y = v3', cfmt(r.y, 12)],
      ['|F(x, y)| / Σ|terms|', r.x ? CORE.Frel(r.x, r.y).toExponential(2) : '–'],
      ['fate', esc(CORE.fateText(f))], ['fate code', r.code + ' (iterates ' + st.K + ', δ ' + st.delta.toExponential(1) + ', period test ' + st.tolP.toExponential(0) + ')'],
      ['nearest puncture', pname(np.n) + ', distance ' + np.d.toExponential(3) + ' on the torus']
    ];
    card('<b>Parameter</b><table>' + rows.map(q => '<tr><td>' + q[0] + '</td><td class="mono">' + q[1] + '</td></tr>').join('') +
         '</table><div class="note">The right pane shows the dynamical plane of this map. Double precision; not a theorem.</div>');
  }
  const placeList = kind => kind === 'critical' ? D.critpts : D.punctures;
  const placeName = (kind, n) => (kind === 'critical' ? (D.critpts[n - 1].label || 'critical point in the marked cycle') + ' ' + n : pname(n));
  const markedPt = n => D.critpts[n - 1] && D.critpts[n - 1].label === 'w is a marked point';
  function showPlaceCard(kind, n) {
    const P = placeList(kind)[n - 1];
    card('<b>' + placeName(kind, n) + '</b><table><tr><td>u</td><td class="mono">' + cfmt(P.u, 12) + '</td></tr><tr><td>place</td><td>' + esc(P.desc) +
         '</td></tr></table><div class="note">' + (kind === 'critical'
           ? (markedPt(n) ? 'A point of the curve where the free critical point w equals the marked point v3, which is strictly preperiodic (T2, two routes). It is not a puncture: the map is defined there.'
                          : 'A point of the curve where the free critical point w is on the marked cycle (T2, two routes). It is not a puncture: the map is defined there.')
           : kindNote(n, 'T2') || 'A place of the parameter curve where marked points collide or w meets a marked critical point, so that the marked map degenerates (T2).') +
         '</div>');
  }
  // card: – minimises it to its title (+ expands it again), × closes it (Amendment 21; the pattern of site/x31/)
  function setMinBtn(m) { const b = $('card-m'); b.textContent = m ? '+' : '–'; b.title = m ? 'expand this card' : 'minimise this card'; b.setAttribute('aria-label', b.title); }
  function card(html) { $('card-body').innerHTML = html; $('card').classList.remove('min'); setMinBtn(false); $('card').hidden = false; }
  $('card-x').onclick = () => { $('card').hidden = true; };
  $('card-m').onclick = () => { const c = $('card'); c.classList.toggle('min'); setMinBtn(c.classList.contains('min')); };
  function paramClick(p) {
    let hit = null, hd = 9;
    for (const m of left.markers) { const d = Math.hypot(m.px[0] - p[0], m.px[1] - p[1]); if (d < hd) { hd = d; hit = m; } }
    if (hit) { goPlace(hit.kind, hit.n); return; }
    selectU(left.toPlane(p[0], p[1]));
  }
  function dynClick(p) {
    if (!st.selR) return;
    const z = right.toPlane(p[0], p[1]), f = F.dynAt(st.dynS, z);
    st.zClick = z; right.drawOverlay();
    st.msg = 'z = ' + cfmt(z, 8) + ': ' + CORE.fateText(f); status();
  }
  function goPlace(kind, n) {
    const P = placeList(kind)[n - 1]; if (!P) return false;
    left.setView(P.u, left.upp); left.recentre(); left.moved(0); showPlaceCard(kind, n); return true;
  }
  let hoverReq = null;
  function hover(pane, p) {
    if (hoverReq) return;
    hoverReq = requestAnimationFrame(() => {
      hoverReq = null;
      const z = pane.toPlane(p[0], p[1]);
      if (pane.mode === 'param') {
        const ab = M.coords(M.reduce01(z)), r = F.paramAtU(z, st.K, st.delta, st.tolP);
        st.hoverTxt = 'u = ' + cfmt(z, 7) + ' (a, b) = (' + ab[0].toFixed(5) + ', ' + ab[1].toFixed(5) + '): ' + CORE.fateText(r.f);
      } else if (st.selR) st.hoverTxt = 'z = ' + cfmt(z, 7) + ': ' + CORE.fateText(F.dynAt(st.dynS, z));
      status();
    });
  }
  function paneStatus(name, P) {
    if (P.mode === 'dyn' && !st.selR) return name + ': no map selected';
    return name + ': ' + (P.running ? 'pass ' + (P.passDone + 2) + '/' + PASSES.length : 'done in ' + (P.ms / 1000).toFixed(1) + ' s');
  }
  function status() {
    const s = [paneStatus('torus', left), paneStatus('dynamical', right), 'CPU float64, ' + NW + ' workers'];
    $('status').textContent = (st.hoverTxt || st.msg || 'iterates ' + st.K + ' (torus), ' + st.Kd + ' (dynamical)') + '  |  ' + s.join('  |  ');
  }

  /* ---------------- panel, controls, keys ---------------- */
  /* the -/+ boxes (Amendment 20.2, as site/x04): folded shows only the header line with "+" */
  function setFold(box, btn, f) {
    $(box).classList.toggle('folded', f); $(btn).innerHTML = f ? '+' : '&ndash;';
    $(btn).title = f ? 'show this panel' : 'hide this panel'; $(btn).setAttribute('aria-expanded', String(!f));
  }
  const setPanel = f => setFold('panel', 'p-fold', f), setDPanel = f => setFold('d-panel', 'd-fold', f);
  $('p-fold').addEventListener('click', () => setPanel(!$('panel').classList.contains('folded')));
  $('d-fold').addEventListener('click', () => setDPanel(!$('d-panel').classList.contains('folded')));
  function redrawBoth() { left.request(); right.request(); left.drawOverlay(); right.drawOverlay(); }
  function syncControls() {
    $('p-iter').value = st.K; $('p-iter-v').textContent = st.K; $('d-iter').value = st.Kd; $('d-iter-v').textContent = st.Kd;
    $('delta').value = Math.log10(st.delta); $('delta-v').textContent = st.delta.toExponential(2);
    $('t-punct').checked = st.show.punct; if ($('t-good')) $('t-good').checked = st.show.good; $('t-edges').checked = st.show.edges; $('t-orbit').checked = st.show.orbit;
    $('t-bands').checked = st.show.bands; $('t-percol').checked = st.show.perCol;
  }
  $('p-iter').oninput = () => { st.K = +$('p-iter').value; syncControls(); clearTimeout(left.timer); left.timer = setTimeout(() => left.request(), 250); };
  $('d-iter').oninput = () => { st.Kd = +$('d-iter').value; syncControls(); if (st.selR) st.dynS = F.dynSetup(st.selR.x, st.selR.y, st.Kd, st.delta, st.tolP);
    clearTimeout(right.timer); right.timer = setTimeout(() => right.request(), 250); };
  $('delta').oninput = () => { st.delta = Math.pow(10, +$('delta').value); syncControls(); if (st.selR) st.dynS = F.dynSetup(st.selR.x, st.selR.y, st.Kd, st.delta, st.tolP);
    clearTimeout(left.timer); left.timer = setTimeout(redrawBoth, 250); };
  const toggle = (k, which) => { st.show[k] = !st.show[k]; syncControls(); if (which === 'ov') { left.drawOverlay(); right.drawOverlay(); } else redrawBoth(); };
  $('t-punct').onchange = () => toggle('punct', 'ov'); $('t-edges').onchange = () => toggle('edges', 'ov'); $('t-orbit').onchange = () => toggle('orbit', 'ov');
  $('t-bands').onchange = () => toggle('bands'); $('t-percol').onchange = () => toggle('perCol');
  function resetView() { left.hist = []; left.setView(initCtr(), initUpp()); left.imgView = null; left.snap = null; left.moved(0); }
  function initCtr() { return [(M.W1[0] + M.W2[0]) / 2, M.W2[1] / 2]; }
  function initUpp() { return Math.max(1.12 * (M.W1[0] + M.W2[0]) / Math.max(1, left.W), 1.12 * 2 * M.W2[1] / Math.max(1, left.H)); }
  $('reset').onclick = resetView;
  $('fit').onclick = () => { fitDyn(); right.moved(0); };
  function parseGoto(s) {
    let m = s.match(/^\s*(?:puncture\s*)?(\d+)\s*$/i);
    if (m) return { kind: 'puncture', n: +m[1] };
    m = s.match(/^\s*crit(?:ical)?(?:\s*point)?\s*(\d+)\s*$/i);
    if (m) return { kind: 'critical', n: +m[1] };
    m = s.replace(/^\s*u\s*=\s*/i, '').replace(/\s+/g, '').match(/^([+-]?[\d.]+(?:e[+-]?\d+)?)?(?:([+-])([\d.]*(?:e[+-]?\d+)?)\*?i)?$/i);
    if (m && (m[1] !== undefined || m[2] !== undefined)) {
      const re = m[1] !== undefined ? parseFloat(m[1]) : 0, im = m[2] !== undefined ? (m[2] === '-' ? -1 : 1) * (m[3] === '' ? 1 : parseFloat(m[3])) : 0;
      if (isFinite(re) && isFinite(im)) return { u: [re, im] };
    }
    return null;
  }
  function doGoto() {
    const g = parseGoto($('goto').value);
    if (!g) { $('goto-msg').textContent = 'Not understood: type "puncture 3", "critical 2" or "u = 0.3 + 0.2i".'; return; }
    if (g.kind) { $('goto-msg').textContent = goPlace(g.kind, g.n) ? '' : 'The puncture numbers run from 1 to ' + D.punctures.length + ', the critical points 1 to ' + D.critpts.length + '.'; return; }
    $('goto-msg').textContent = ''; left.setView(g.u, left.upp); left.recentre(); left.moved(0); selectU(g.u);
  }
  $('goto-b').onclick = doGoto; $('goto').addEventListener('keydown', e => { if (e.key === 'Enter') doGoto(); });
  const pcountText = () => (D.punctures.length - nGood) + ' punctures; ' + nGood + ' points of potential good reduction ' + (st.show.good ? 'also listed.' : 'not shown (switch above).') + ' The numbers are those of the full list.';
  function renderList() {
    const q = $('pfilter').value.trim().toLowerCase();
    if ($('pcount')) $('pcount').textContent = pcountText();
    const rows = listed().map(P => ['puncture', P]).concat(D.critpts.map(P => ['critical', P]));
    $('plist').innerHTML = rows.filter(([k, P]) => !q || (placeName(k, P.n) + ' ' + P.desc).toLowerCase().includes(q))
      .map(([k, P]) => '<li data-k="' + k + '" data-n="' + P.n + '"' + (k === 'critical' ? ' class="crit"' : '') + '><b>' + placeName(k, P.n) + '</b>: ' + esc(P.desc) + '</li>').join('');
  }
  $('pfilter').oninput = renderList;
  $('plist').addEventListener('click', e => { const li = e.target.closest('li'); if (li) goPlace(li.dataset.k, +li.dataset.n); });
  const KEYS = [
    ['k', 'punctures and critical points on / off', () => toggle('punct', 'ov')], ...(nGood ? [['g', 'points of potential good reduction on / off', toggleGood]] : []), ['d', 'tile edges on / off', () => toggle('edges', 'ov')],
    ['o', 'critical orbit on / off', () => toggle('orbit', 'ov')], ['w', 'escape-time bands on / off', () => toggle('bands')],
    ['p', 'other attracting cycles colored by period', () => toggle('perCol')],
    ['z', 'zoom in ×1.6 at the cursor', () => { const P = st.hoverPane; if (P && P.cursor) P.zoomBy(P.cursor, ZKEY, 'key'); }],
    ['x', 'zoom out ×1.6 at the cursor', () => { const P = st.hoverPane; if (P && P.cursor) P.zoomBy(P.cursor, 1 / ZKEY, 'key'); }],
    ['r', 'reset the torus view', resetView], ['f', 'fit the dynamical plane', () => { fitDyn(); right.moved(0); }],
    ['m', 'fold or unfold the parameter panel (–/+)', () => setPanel(!$('panel').classList.contains('folded'))]
  ];
  const MOUSE = [['drag', 'pan (the torus view stays in one fundamental domain)'], ['wheel', 'zoom about the cursor'], ['Shift + drag', 'zoom to the rectangle'],
    ['⌘/Ctrl + click', 'undo the last zoom'], ['⌘/Ctrl + Shift + click', 'zoom out ×2'], ['click, torus', 'choose u and open its card (a dot: its card)'],
    ['click, dynamical plane', 'fate of z on the status line']];
  $('keys').innerHTML = '<b>Keys and mouse</b>' + KEYS.map(k => '<div><kbd>' + k[0] + '</kbd> ' + k[1] + '</div>').join('') +
    MOUSE.map(k => '<div><kbd>' + k[0] + '</kbd> ' + k[1] + '</div>').join('');
  document.addEventListener('keydown', e => {
    const tg = e.target && e.target.tagName;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if ((tg === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'range') || tg === 'SELECT' || tg === 'TEXTAREA') return;
    const k = KEYS.find(q => q[0] === e.key); if (!k) return;
    k[2](); e.preventDefault();
  });
  (function legend() {
    const sw = c => '<span class="sw" style="background:rgb(' + c.map(Math.round).join(',') + ')"></span>';
    $('legend').innerHTML = '<b>Colors</b>' +
      '<div>' + CC.PALETTE.map(sw).join('') + ' captured by a marked attracting cycle, by phase (shaded by capture time)</div>' +
      '<div>' + sw([CC.GREY_FIXED, CC.GREY_FIXED, CC.GREY_FIXED]) + ' another attracting fixed point</div>' +
      '<div>' + sw([CC.GREY_OTHER, CC.GREY_OTHER, CC.GREY_OTHER]) + ' another attracting cycle (period ≤ 24; colored by period with <kbd>p</kbd>)</div>' +
      '<div>' + sw(CC.UNDECIDED) + ' undecided (no capture, no period found)</div>' +
      '<div>' + sw(CC.DEGENERATE) + ' degenerate map</div>' +
      '<div><span class="sw" style="background:#ff3030;border-radius:50%"></span> puncture (list above)</div>' +
      (nGood ? '<div><span class="sw" style="background:transparent;border:2px dashed #9fe0ff;border-radius:50%;box-sizing:border-box"></span> point of potential good reduction: not a puncture of this map (switch, off by default)</div>' : '') +
      '<div><span class="sw" style="background:#ffffff;border-radius:50%"></span> free critical point w on the marked cycle {v0, v2, v4} (9 points), or w is a marked point, w = v3 (3 points); not a puncture; list above</div>' +
      '<div class="note">Dynamical plane: white dots are the marked points on marked attracting cycles, grey dots the other marked points, yellow dots the critical orbit.</div>';
  })();
  window.addEventListener('error', e => { st.msg = 'error: ' + e.message; status(); });

  /* ---------------- start ---------------- */
  setPanel(left.wrap.clientWidth < 560); setDPanel(right.wrap.clientWidth < 420);
  kindControls(); syncControls(); renderList();
  left.setView(initCtr(), initUpp());
  left.onResize = () => { if (!left.inited && left.W > 0) { left.inited = true; left.setView(initCtr(), initUpp()); } };
  left.onResize();
  right.onResize = () => { if (st.selR && !right.fitted && right.W > 0) { right.fitted = true; fitDyn(); } };
  selectU(M.fromCoords(0.3, 0.5), false);       // a map captured by the marked cycle, 0.23 from the nearest marker
  right.onResize();
  left.drawOverlay(); left.request(); status();

  /* ---------------- test hooks ---------------- */
  window.__g1 = {
    D, NW, PASSES,
    fateAtU(u, o) { o = o || {}; const r = F.paramAtU(u, o.K === undefined ? CC.CPU.K : o.K, o.delta === undefined ? CC.CPU.delta : o.delta, o.tolP === undefined ? CC.CPU.tolP : o.tolP);
      return { code: r.code, kind: r.f.kind, period: r.f.period, entry: r.f.entry, x: r.x, y: r.y, A: r.A, c: r.c, X: r.X, Y: r.Y }; },
    workerFates(us, o) { o = o || {}; return new Promise(res => submit({ mode: 'list', us, K: o.K === undefined ? CC.CPU.K : o.K, delta: o.delta === undefined ? CC.CPU.delta : o.delta,
      tolP: o.tolP === undefined ? CC.CPU.tolP : o.tolP }, d => res(d.codes), 'hook')); },
    uAtPx(px) { return left.toPlane(px[0], px[1]); },
    pxAtU(u) { return left.toScreen(u); },
    fateAtPx(px, o) { return this.fateAtU(left.toPlane(px[0], px[1]), o); },
    markerPx() { return left.markers.map(m => ({ kind: m.kind, n: m.n, u: m.u.slice(), px: m.px.slice() })); },
    view() { return { p: { ctr: left.ctr.slice(), upp: left.upp, W: left.W, H: left.H, dpr: left.dpr }, d: { ctr: right.ctr.slice(), upp: right.upp, W: right.W, H: right.H } }; },
    setView(ctr, upp) { left.setView(ctr, upp); left.moved(0); },
    renderState() { const f = P => ({ gen: P.gen, passDone: P.passDone, running: P.running, ms: P.ms }); return { p: f(left), d: f(right), queue: queue.length }; },
    panel() { const pr = $('panel').getBoundingClientRect(), dr = $('d-panel').getBoundingClientRect(), wr = left.wrap.getBoundingClientRect();
      return { min: $('panel').classList.contains('folded'), panelWidth: pr.width, panelHeight: pr.height, dmin: $('d-panel').classList.contains('folded'),
               dpanelWidth: dr.width, dpanelHeight: dr.height, paneWidth: wr.width, pBtn: $('p-fold').textContent, dBtn: $('d-fold').textContent }; },
    selectU(u) { selectU(u); }, settings() { return JSON.parse(JSON.stringify({ K: st.K, Kd: st.Kd, delta: st.delta, tolP: st.tolP, show: st.show, sel: st.sel })); },
    tdist: M.tdist
  };
})();
