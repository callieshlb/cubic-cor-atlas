/* draw_dim0.js (RAW, 2026-12-29): the Draw page's reading of a drawing in which every point has an arrow, i.e. no
 * critical point is free and none is left open: a portrait of dimension 0 (a single map up to conjugacy, or none).
 * The drawing is read as a functional graph: an arrow of length L stands for L steps through L - 1 points of local
 * degree 1. Its vertices are the critical points and their forward orbits. The canonical code is the one of the Maps
 * page (in-trees coded bottom up with their local degrees, the least rotation on each cycle, cycles sorted by length and
 * code), so it is looked up in data/dim0_index.js, which this file loads only when such a drawing first appears; the rows
 * of a portrait come from one small file data/dim0/r_XX.js, loaded on demand too. Nothing is loaded at the start. */
(function () {
  "use strict";
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var state = { index: "none", chunks: {}, onload: null };
  function load(src, done) {
    var s = document.createElement("script"); s.src = src; s.async = true;
    s.onload = function () { done(true); }; s.onerror = function () { done(false); };
    document.head.appendChild(s);
  }
  function needIndex() {
    if (state.index !== "none") return;
    state.index = "loading";
    load("data/dim0_index.js", function (ok) { state.index = ok && window.DIM0_INDEX ? "ready" : "failed"; if (state.onload) state.onload(); });
  }
  function needChunk(k) {
    if (state.chunks[k]) return;
    state.chunks[k] = "loading";
    load("data/dim0/r_" + (k < 10 ? "0" : "") + k + ".js", function (ok) {
      state.chunks[k] = ok && window.DIM0_CHUNK && window.DIM0_CHUNK[k] ? "ready" : "failed"; if (state.onload) state.onload();
    });
  }
  /* canonical code of a functional graph (img, wt) */
  function code(img, wt) {
    var n = img.length, oncyc = [], pre = [], memo = [], i;
    for (i = 0; i < n; i++) { pre[i] = []; var seen = [], x = i; while (seen.indexOf(x) < 0) { seen.push(x); x = img[x]; } if (seen.slice(seen.indexOf(x)).indexOf(i) >= 0) oncyc[i] = true; }
    for (i = 0; i < n; i++) if (!oncyc[i]) pre[img[i]].push(i);
    function tree(v) {
      if (memo[v] === undefined) memo[v] = "(" + wt[v] + pre[v].map(tree).sort(cmp).join("") + ")";
      return memo[v];
    }
    function cmp(a, b) { return a < b ? -1 : a > b ? 1 : 0; }
    var cyc = [], done = [];
    for (i = 0; i < n; i++) {
      if (!oncyc[i] || done[i]) continue;
      var c = [i], y = img[i]; done[i] = true;
      while (y !== i) { c.push(y); done[y] = true; y = img[y]; }
      var codes = c.map(tree), best = null;
      for (var r = 0; r < codes.length; r++) { var s = codes.slice(r).concat(codes.slice(0, r)).join(""); if (best === null || s < best) best = s; }
      cyc.push([c.length, best]);
    }
    cyc.sort(function (a, b) { return a[0] - b[0] || cmp(a[1], b[1]); });
    return cyc.map(function (q) { return "C" + q[0] + ":" + q[1]; }).join("|");
  }
  /* the drawing as a dimension 0 portrait, or null when some point has no arrow (then the census and merge readings apply) */
  function read(model) {
    var pts = model.pts;
    if (!pts.length || pts.some(function (p) { return p.to === null; })) return null;
    var ix = {}, img = [], wt = [], i;
    pts.forEach(function (p, k) { ix[p.id] = k; wt.push(p.d); });
    var nd = pts.length;
    pts.forEach(function (p, k) {                        /* expand lengths: L - 1 points of local degree 1 */
      var from = k;
      for (var j = 1; j < (p.len || 1); j++) { var v = wt.length; wt.push(1); img[from] = v; from = v; }
      img[from] = ix[p.to];
    });
    var n = wt.length, crit = [], inV = [];
    for (i = 0; i < n; i++) if (wt[i] > 1) crit.push(i);
    crit.forEach(function (c) { inV[c] = true; });
    crit.forEach(function (c) { var x = img[c], s = 0; while (s++ <= n) { inV[x] = true; x = img[x]; } });
    var V = [], vix = {};
    for (i = 0; i < n; i++) if (inV[i]) { vix[i] = V.length; V.push(i); }
    var stray = 0; for (i = 0; i < nd; i++) if (!inV[i]) stray++;
    var img2 = V.map(function (v) { return vix[img[v]]; }), wt2 = V.map(function (v) { return wt[v]; });
    var over = [], fib = {};
    V.forEach(function (v, k) { fib[img2[k]] = (fib[img2[k]] || 0) + wt2[k]; });
    Object.keys(fib).forEach(function (t) { if (fib[t] > 3) over.push(+t); });
    var total = 0; wt2.forEach(function (w) { total += w - 1; });
    var post = {}; V.forEach(function (v, k) { if (wt2[k] > 1) { var x = img2[k], s = 0; while (!post[x] && s++ < V.length) { post[x] = true; x = img2[x]; } } });
    var N = Object.keys(post).length;
    var checks = [
      { key: "crit", ok: total === 4, text: total === 4 ? "four critical points, counted with multiplicity (a cubic map)" : "critical points counted with multiplicity: " + total + ", not 4" },
      { key: "orbit", ok: stray === 0, text: stray === 0 ? "every drawn point lies on the orbit of a critical point" : stray + " drawn point(s) lie on no critical orbit" },
      { key: "fibre", ok: over.length === 0, text: over.length === 0 ? "no point has preimages of total local degree above 3" : over.length + " point(s) have preimages of total local degree above 3" }
    ];
    return { img: img2, wt: wt2, V: V.length, N: N, ok: checks.every(function (c) { return c.ok; }), checks: checks, code: checks.every(function (c) { return c.ok; }) ? code(img2, wt2) : null };
  }
  function curvesHTML(sc) {
    var h = sc.f.map(function (x) {
      return (x[2] ? "<a href='" + esc(x[2]) + "'>" + esc(x[0]) + "</a>" : esc(x[0])) + (x[1] === "ii" ? " &#8225;" : "");
    }).join(", ");
    var c = sc.c.map(function (q) {
      return "(" + q.k + "," + q.n + ") " + q.to.map(function (x) { return x[1] ? "<a href='" + esc(x[1]) + "'>" + esc(x[0]) + "</a>" : esc(x[0]); }).join(", ");
    }).join("; ");
    return "<li>special curves through it, found: " + (h || "–") + "</li><li>predicted by cutting one arrow: " + (c || "–") + "</li>" +
      (sc.note ? "<li class='small'>" + esc(sc.note) + "</li>" : "");
  }
  function panelHTML(Z, checksHTML) {
    var h = "<h2>Reading of the drawing</h2>";
    h += '<p class="sum" id="summary">' + (Z.ok ? "Every point has an arrow: this drawing is a portrait of dimension 0." :
      "Every point has an arrow, but this is not a portrait of a cubic map yet: " + Z.checks.filter(function (c) { return !c.ok; }).length + " of 3 checks fail.") + "</p>";
    h += checksHTML(Z.checks);
    if (!Z.ok) return h;
    h += '<p id="dim0size">' + Z.V + " critical and postcritical points; " + Z.N + " postcritical points.</p>";
    needIndex();
    if (state.index === "loading" || state.index === "none") return h + "<p class='small' id='dim0load'>Looking the portrait up in the list of maps…</p>";
    if (state.index === "failed") return h + "<p class='small' id='dim0load'>The list of maps did not load.</p>";
    var I = window.DIM0_INDEX, e = I.p[Z.code];
    if (!e) {
      if (I.none[Z.code]) return h + '<p id="dim0where">No cubic map has this portrait (' + esc(I.none[Z.code]) + ").</p>";
      if (Z.V <= 4) return h + '<p id="dim0where">Not in the list. The list is complete for ' + esc(I.meta.complete) + ", so this should not happen: please report the drawing.</p>";
      return h + '<p id="dim0where">Not in the list: not searched. The list is complete for ' + esc(I.meta.complete) + "; beyond that it holds only the maps found on the used curves.</p>";
    }
    h += '<p id="dim0where">In the list: ' + e[2] + (e[2] === 1 ? " map" : " maps") + " with this portrait, in " + e[1].length + (e[1].length === 1 ? " row" : " rows") + " of the <a href='maps.html'>Maps</a> page.</p>";
    needChunk(e[0]);
    if (state.chunks[e[0]] !== "ready") return h + "<p class='small' id='dim0load'>" + (state.chunks[e[0]] === "failed" ? "The rows did not load." : "Loading the rows…") + "</p>";
    window.DIM0_CHUNK[e[0]][Z.code].forEach(function (r) {
      h += '<div class="fhead"><span class="id"><a href="maps.html#' + esc(r.nm) + '">' + esc(r.nm) + "</a></span><span class='small'>" + r.deg + (r.deg === 1 ? " map" : " maps") +
        (r.field ? ", field " + esc(r.field) : "") + "</span></div><ul class='checks'>";
      r.kn.slice(0, 8).forEach(function (x) { h += "<li>" + esc(x[0] + "/" + x[1]) + ": (" + x[2] + "," + x[3] + "), factor degree " + x[4] + "</li>"; });
      if (r.poly) h += "<li class='small'>polynomial over Q: " + esc(r.poly.length > 160 ? r.poly.slice(0, 160) + " …" : r.poly) + "</li>";
      h += curvesHTML(r.sc);
      h += "<li class='small'>special hypersurfaces and surfaces through it: not listed yet</li>";
      h += "</ul>";
      r.links.slice(0, 4).forEach(function (l) { if (l.u) h += "<p class='others'><a href='" + esc(l.u) + "'>open in the curve viewer</a> " + esc(l.p) + "</p>"; });
    });
    return h + "<p class='small'>&#8225;: the map lies on that curve only at a point where some vertices of the curve's portrait coincide. RAW.</p>";
  }
  window.DrawDim0 = { read: read, panelHTML: panelHTML, code: code, state: state };
})();
