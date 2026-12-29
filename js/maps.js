/* maps.js (RAW): table of dimension 0 maps from data/maps_data.js. 2026-12-29: special curves through each map
   (found, kind (i)/(ii); by cutting), rows grouped by number of points, #D0-xxxx shows one row. */
(function () {
  "use strict";
  var D = window.DIM0_MAPS, VIEW = "";
  var $ = function (id) { return document.getElementById(id); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  /* small drawing of the portrait: cycles on circles, tails stacked outward; local degree > 1 filled */
  function draw(dr) {
    var img = dr[0], wt = dr[1], n = img.length, oncyc = [], pos = [], i, W = 120, H;
    for (i = 0; i < n; i++) { var seen = [], x = i; while (seen.indexOf(x) < 0) { seen.push(x); x = img[x]; } if (seen.slice(seen.indexOf(x)).indexOf(i) >= 0) oncyc[i] = true; }
    var maxd = 0;
    for (i = 0; i < n; i++) { var dd = 0, u = i; while (!oncyc[u]) { u = img[u]; dd++; } maxd = Math.max(maxd, dd); }
    H = 44 + 16 * maxd;   /* tails stack upward, 16 px per step */
    var cycles = [], done = [];
    for (i = 0; i < n; i++) if (oncyc[i] && !done[i]) { var c = [i], y = img[i]; done[i] = true; while (y !== i) { c.push(y); done[y] = true; y = img[y]; } cycles.push(c); }
    var cx0 = W / (cycles.length + 1);
    cycles.forEach(function (c, k) {
      var cx = cx0 * (k + 1), cy = H - 22, r = c.length > 1 ? 10 : 0;
      c.forEach(function (v, j) { var a = 2 * Math.PI * j / c.length; pos[v] = [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    });
    var depth = function (v) { var d = 0; while (!oncyc[v]) { v = img[v]; d++; } return d; };
    for (var d2 = 1; d2 <= n; d2++) {
      var byImg = {};
      for (i = 0; i < n; i++) if (!oncyc[i] && depth(i) === d2) (byImg[img[i]] = byImg[img[i]] || []).push(i);
      Object.keys(byImg).forEach(function (t) {
        var p = pos[+t], L = byImg[t];
        L.forEach(function (v, j) { pos[v] = [p[0] + (j - (L.length - 1) / 2) * 14, p[1] - 16]; });
      });
    }
    var s = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="portrait">';
    for (i = 0; i < n; i++) {
      var a = pos[i], b = pos[img[i]];
      if (img[i] === i) s += '<circle cx="' + a[0] + '" cy="' + (a[1] + 7) + '" r="6" fill="none" stroke="#666"/>';
      else s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#666"/>';
    }
    for (i = 0; i < n; i++) s += '<circle cx="' + pos[i][0] + '" cy="' + pos[i][1] + '" r="' + (wt[i] > 2 ? 5 : 4) + '" fill="' + (wt[i] > 1 ? "#222" : "#fff") + '" stroke="#222"/>';
    return s + "</svg>";
  }
  var kinds = ["all", "periodic (k = 0 on some curve)", "preperiodic only"], f = { kind: 0, deg: 0, rat: false, hyp: 0, pts: 0, nm: "" };
  function curvesHTML(r) {
    var sc = r.sc || { f: [], c: [] }, h = [];
    sc.f.forEach(function (x) {
      var t = x[2] ? "<a href='" + VIEW + esc(x[2]) + "'>" + esc(x[0]) + "</a>" : esc(x[0]);
      h.push(t + (x[1] === "ii" ? " <span class='mk' title='vertices of the curve’s portrait coincide at this map'>&#8225;</span>" : ""));
    });
    var out = "<b>found</b><br>" + (h.length ? h.join("<br>") : "–");
    if (sc.c.length) out += "<br><b>by cutting</b><br>" + sc.c.map(function (c) {
      return "(" + c.k + "," + c.n + "): " + c.to.map(function (x) { return x[1] ? "<a href='" + VIEW + esc(x[1]) + "'>" + esc(x[0]) + "</a>" : esc(x[0]); }).join(", ");
    }).join("<br>");
    if (sc.note) out += "<br><span class='small'>" + esc(sc.note) + "</span>";
    return out;
  }
  function pass(r) {
    var per = r.kn.some(function (x) { return x[2] === 0; });
    if (f.kind === 1 && !per) return false; if (f.kind === 2 && per) return false;
    if (f.deg && r.deg > f.deg) return false; if (f.rat && (r.deg !== 1 || r.qnote)) return false;
    if (f.hyp === 1 && !r.hyp) return false; if (f.hyp === 2 && r.hyp) return false;
    if (f.pts && r.V !== f.pts) return false; if (f.nm && r.nm !== f.nm && (r.alias || []).indexOf(f.nm) < 0) return false;
    return true;
  }
  function render() {
    var rows = D.rows.filter(pass), shown = rows.slice(0, 400), h = [], lastV = null, perV = {};
    rows.forEach(function (r) { perV[r.V] = (perV[r.V] || 0) + r.deg; });
    shown.forEach(function (r) {
      if (r.V !== lastV) { lastV = r.V; h.push("<tr class='grp'><th colspan='8'>" + r.V + " critical and postcritical points: " + perV[r.V] + (perV[r.V] === 1 ? " map" : " maps") + "</th></tr>"); }
      h.push("<tr id='" + esc(r.nm) + "'><td>" + draw(r.dr) + "</td><td>" + esc(r.nm) + (r.alias ? "<br><span class='small'>joined with " + esc(r.alias.join(", ")) + "</span>" : "") + "<br><span class='small'>" + (r.hyp ? "hyperbolic" : "not hyperbolic") + "</span>" + (r.qnote ? "<br><span class='small'>" + esc(r.qnote) + "</span>" : "") + "</td><td>" +
        (r.kn.length ? r.kn.map(function (x) { return esc(x[0] + "/" + x[1]) + ": (" + x[2] + "," + x[3] + "), degree " + x[4] + (x[5] > 1 ? ", mult. " + x[5] : ""); }).join("<br>") :
          "only at places of curves: " + (r.where || []).slice(0, 6).map(function (w) { return esc(w[0]) + " at " + esc(w[1]); }).join("; ") + ((r.where || []).length > 6 ? "; and " + (r.where.length - 6) + " more" : "")) +
        "</td><td>" + r.deg + "</td><td class='poly'>" + esc(r.poly) + "</td><td class='poly'>" + esc(r.field) + "<br><span class='small'>" + esc(r.fnote) + "</span></td><td>" +
        curvesHTML(r) + "</td><td class='lk'>" + r.links.map(function (l) {
          return (l.u ? "<a href='" + VIEW + esc(l.u) + "'>open</a> " : "") + esc(l.p); }).join("<br>") + (r.more ? "<br>and " + r.more + " more maps" : "") +
          (r.links.length ? "" : "<span class='small'>no viewer link: " + (r.kn.length ? "the conjugate piece has no viewer" : "the curves' viewers do not show this place") + "</span>") + "</td></tr>");
    });
    $("tab").tBodies[0].innerHTML = h.join("");
    $("summary").textContent = rows.length + " of " + D.rows.length + " rows (" + (function (n) { return n + (n === 1 ? " map)" : " maps)"); })(rows.reduce(function (s, r) { return s + r.deg; }, 0)) +
      (rows.length > shown.length ? "; the first " + shown.length + " are shown, narrow the filters for more." : ".") +
      (f.nm ? " Showing " + f.nm + " only (from the address); clear the address to see all." : "");
  }
  function sel(id, label, opts, key) {
    var s = "<label>" + label + " <select id='" + id + "'>" + opts.map(function (o, i) { return "<option value='" + i + "'>" + esc(o) + "</option>"; }).join("") + "</select></label>";
    return s;
  }
  $("filters").innerHTML = sel("fk", "Type", kinds) + sel("fh", "Grade", ["all", "hyperbolic", "not hyperbolic"]) +
    "<label>Degree at most <input id='fd' type='number' min='0' value='0' style='width:60px'> (0: any)</label>" +
    "<label><input id='fr' type='checkbox'> rational only</label>" +
    sel("fp", "Points", ["all"].concat(Object.keys(D.rows.reduce(function (o, r) { o[r.V] = 1; return o; }, {})).sort(function (a, b) { return a - b; })));
  $("fk").onchange = function () { f.kind = +this.value; render(); };
  $("fh").onchange = function () { f.hyp = +this.value; render(); };
  $("fd").oninput = function () { f.deg = +this.value || 0; render(); };
  $("fr").onchange = function () { f.rat = this.checked; render(); };
  $("fp").onchange = function () { f.pts = +this.options[this.selectedIndex].text || 0; render(); };
  D.rows.sort(function (a, b) { return a.V - b.V; });     /* stable: within a size the order of the data */
  function fromHash() { var m = /^#(D0-\d{4})$/.exec(location.hash || ""); f.nm = m ? m[1] : ""; }
  window.addEventListener("hashchange", function () { fromHash(); render(); });
  fromHash();
  $("counts").textContent = "RAW, data of " + D.meta.date + ": " + D.meta.curves + " curves, " +
    D.meta.maps + " maps up to conjugacy, " + D.meta.rows + " rows (Galois orbits over the field of each curve, joined where they share a map" +
    (D.meta.orbits_q ? "; " + D.meta.orbits_q + " over Q" : "") + "), " + D.meta.rational + " maps over Q.";
  render();
})();
