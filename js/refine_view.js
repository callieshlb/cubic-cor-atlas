/* Refinement in double precision for both pictures of curve.html (runs/2026-12-21-genus0-new, round2/refine). The graphics card draws at once; when a view has been still for a moment, Web Workers compute it again
 * with the rule of js/precise_core.js (double precision, confirmed captures, strict cycle rule) and lay the result over the picture row by row, from the middle outwards, first the pixels the card has coloured (both pictures), then the ones it left undecided, which take longest; only rows inside the browser window are computed, the others when they are scrolled into it. Any change of the view stops them and uncovers the card's picture.
 * The way of working (delay, strips, cover canvas, cancelling by a generation number, label, off switch) is taken from js/refine_double.js of the merge pages (atlas-merge-pages, runs/2026-12-22-merge-pages/refine); the loop and the workers are not:
 * the worker is js/precise_worker.js. Off: window.REFINE_VIEW_OFF = true before the page loads. Without workers the card's picture stays. */
(function () {
  "use strict";
  var DELAY = 300, NW = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1)), pool = null, failed = window.REFINE_VIEW_OFF ? "switched off" : null, panes = [], base = (document.currentScript && document.currentScript.src || "js/refine_view.js").replace(/[^\/]*$/, "");
  function fail(why) { failed = why; (pool || []).forEach(function (o) { try { o.w.terminate(); } catch (e) { /* gone */ } }); pool = null; panes.forEach(function (p) { stop(p); }); }
  function start() {
    if (pool || failed) return;
    pool = [];
    try { for (var i = 0; i < NW; i++) add(); } catch (e) { fail("no workers: " + e.message); }
    function add() { var o = { w: new Worker(base + "precise_worker.js"), id: null, p: null }; o.w.onmessage = function (e) { var p = o.p; o.p = null; if (p) got(p, e.data); pump(); }; o.w.onerror = function (e) { if (e && e.preventDefault) e.preventDefault(); fail("worker"); }; pool.push(o); }
  }
  function pump() {
    (pool || []).forEach(function (o) {
      if (o.p) return;
      var p = null, i = -1; for (var s = 0; s < 2 && i < 0; s++) for (var n = 0; n < panes.length && i < 0; n++) { p = panes[n]; i = seen(p, s); }   // coloured pixels before undecided ones, the parameter picture first
      if (i < 0) return;
      var t = p.todo.splice(i, 1)[0], r = t.r, nx = p.job.job.nx; o.p = p; p.out++; if (p.phase === "done") { p.phase = "running"; p.t0 = performance.now(); }
      if (o.id !== p.job.id) { o.w.postMessage({ fam: p.job.fam, id: p.job.id }); o.id = p.job.id; }
      o.w.postMessage({ id: p.job.id, gen: p.gen, stage: t.s, job: p.job.job, row0: r, row1: r + 1, pick: p.pick ? p.pick.slice(r * nx, (r + 1) * nx).map(function (v) { return v === t.s ? 1 : 0; }) : null });
    });
  }
  /* index in p.todo of the next part (of pass s, if given) inside the browser window, -1: none */
  function seen(p, s) {
    if ((p.phase !== "running" && p.phase !== "done") || !p.todo.length) return -1;
    var b = p.cv.getBoundingClientRect(), h = b.height / p.job.job.ny; if (!h) return -1;
    for (var i = 0; i < p.todo.length; i++) if ((s === undefined || p.todo[i].s === s) && b.top + (p.todo[i].r + 1) * h > 0 && b.top + p.todo[i].r * h < window.innerHeight) return i;
    return -1;
  }
  function progress(p) {
    if (!p.out && seen(p) < 0) { p.phase = "done"; p.ms = performance.now() - p.t0; say(p, "double precision (processor)"); return; }
    var v = p.todo.filter(function (r) { return p.first.indexOf(r) >= 0; }).length; say(p, "refining in double precision … " + (p.first.length ? 5 * Math.floor(20 * (1 - v / p.first.length)) : 0) + " %");
  }
  function say(p, s) { if (s !== p.label) { p.label = s; if (p.onLabel) p.onLabel(); } }
  function of(pane) {
    var p = pane.refine; if (p) return p;
    p = pane.refine = { gen: 0, phase: "off", key: null, todo: [], out: 0, label: null, cv: document.createElement("canvas"), timer: null, ms: null, code: null };
    p.cv.className = "gl refine"; p.cv.id = pane.key + "-rf"; p.cv.style.pointerEvents = "none"; p.cv.style.display = "none"; pane.over.parentNode.insertBefore(p.cv, pane.over);
    if (pane.mode === "param") panes.unshift(p); else panes.push(p);
    return p;
  }
  function stop(p) { p.gen++; p.key = null; p.todo = []; p.phase = "off"; if (p.timer) { clearTimeout(p.timer); p.timer = null; } p.cv.style.display = "none"; say(p, null); }
  function got(p, m) {
    if (m.gen !== p.gen || p.phase !== "running") return;
    p.out--; p.left[m.row0]--;
    var j = p.job.job, o = m.row0 * j.nx, a = new Uint32Array(m.rgba.buffer), i;
    for (i = 0; i < j.nx; i++) if (!p.pick || p.pick[o + i] === m.stage) { p.all[o + i] = a[i]; p.code[o + i] = m.code[i]; }
    p.ctx.putImageData(new ImageData(new Uint8ClampedArray(p.all.buffer, 4 * o, 4 * j.nx), j.nx, 1), 0, m.row0);
    progress(p);
  }
  /* one byte per pixel: 1 where the card's picture is undecided (or not drawn), else 0; null if it cannot be read. The drawing buffer is not kept, so the picture is drawn again and read in the same step. */
  function look(p, j) {
    try {
      var g = p.gen, c = document.createElement("canvas"), x, d, u = window.CubicCore.UNDECIDED, q = new Uint8Array(j.nx * j.ny), i;
      p.pane.render(); if (g !== p.gen || p.pane.canvas.width !== j.nx || p.pane.canvas.height !== j.ny) return null;
      c.width = j.nx; c.height = j.ny; x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(p.pane.canvas, 0, 0); d = x.getImageData(0, 0, j.nx, j.ny).data;
      for (i = 0; i < q.length; i++) q[i] = !d[4 * i + 3] || (d[4 * i] === u[0] && d[4 * i + 1] === u[1] && d[4 * i + 2] === u[2]) ? 1 : 0;
      return q;
    } catch (e) { return null; }
  }
  function run(p) {
    var j = p.job.job, y, s, g = p.gen; p.timer = null; start(); if (failed) return;
    p.pick = look(p, j); if (g !== p.gen) return;
    p.cv.width = j.nx; p.cv.height = j.ny; p.cv.style.width = p.job.w + "px"; p.cv.style.height = p.job.h + "px"; p.cv.style.display = ""; p.ctx = p.cv.getContext("2d"); p.code = new Uint8Array(j.nx * j.ny); p.all = new Uint32Array(j.nx * j.ny); p.left = new Uint8Array(j.ny); p.out = 0;
    p.todo = []; for (y = 0; y < j.ny; y++) for (s = 0; s < 2; s++) if (p.pick ? p.pick.subarray(y * j.nx, (y + 1) * j.nx).indexOf(s) >= 0 : !s) { p.todo.push({ r: y, s: s }); p.left[y]++; }
    p.todo.sort(function (a, b) { return a.s - b.s || Math.abs(a.r - j.ny / 2) - Math.abs(b.r - j.ny / 2); }); p.phase = "running"; p.ms = null; p.t0 = performance.now();
    var b = p.cv.getBoundingClientRect(), h = b.height / j.ny; p.first = p.todo.filter(function (t) { return b.top + (t.r + 1) * h > 0 && b.top + t.r * h < window.innerHeight; }); progress(p); pump();
  }
  /* job = {fam, id, w, h (CSS size), job (precise_core.js rows)}; null: no refinement now */
  function update(pane, job, onLabel) {
    var p = of(pane); p.pane = pane; p.onLabel = onLabel;
    if (!job || failed || document.hidden) { p.wait = !!job && document.hidden ? pane : null; if (p.key) stop(p); return; }
    var k = JSON.stringify([job.id, job.w, job.h, job.job]); if (k === p.key) return;
    stop(p); p.key = k; p.job = job; p.phase = "waiting"; p.timer = setTimeout(function () { run(p); }, DELAY);
  }
  ['scroll', 'resize'].forEach(function (e) { window.addEventListener(e, pump, { passive: true }); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) panes.forEach(function (p) { if (p.wait) { var w = p.wait; p.wait = null; w.request(); } }); });
  function info(pane, codes) { var p = pane.refine; return p ? { phase: p.phase, ms: p.ms, label: p.label, workers: pool ? pool.length : 0, failed: failed, job: p.job && p.job.job, code: codes && p.phase === "done" ? Array.from(p.code) : null, rows: codes && p.phase === "done" ? Array.from(p.left, function (n) { return n ? 0 : 1; }) : null, passes: !!p.pick } : { phase: "off", failed: failed }; }
  window.RefineView = { update: update, info: info, label: function (pane) { return pane.refine ? pane.refine.label : null; }, failed: function () { return failed; } };
})();
