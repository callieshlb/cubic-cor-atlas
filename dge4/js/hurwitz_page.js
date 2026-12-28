/* dge4/hurwitz.html: the drawing pad and the reading panel.  Needs window.HurwitzCore and window.HURWITZ_CATALOG. */
(function () {
  "use strict";
  var C = window.HurwitzCore, CAT = window.HURWITZ_CATALOG;
  var $ = function (id) { return document.getElementById(id); };
  if (!C || !CAT) {
    var eb = $("errbox");
    if (eb) { eb.hidden = false; eb.textContent = "The page could not start: a data or script file did not load."; }
    return;
  }
  var pad = $("pad"), NS = "http://www.w3.org/2000/svg";
  var INK = "#2b2b2b", ACC = "#1f4fa3", R = 13, HR = 7, HIT = 17, HITA = 8, TAP = 6, MERGE = 22, MINSEP = 34, EDGE = 18;
  var S = { m: C.start(4), sel: null, undo: [], redo: [], drag: null, note: "" };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function size() { var r = pad.getBoundingClientRect(); return { w: r.width || 600, h: r.height || 520, left: r.left, top: r.top }; }
  function pos(ev) { var r = size(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; }
  function clampPt(q) { var s = size(); q.x = Math.max(EDGE, Math.min(s.w - EDGE, q.x)); q.y = Math.max(EDGE, Math.min(s.h - EDGE, q.y)); }
  function handle(q) { return { x: q.x + R + 6, y: q.y - R - 2 }; }

  function push() { S.undo.push(JSON.stringify(S.m)); if (S.undo.length > 200) S.undo.shift(); S.redo = []; }
  function commit() { S.m.pts.forEach(clampPt); location.replace("#" + C.encode(S.m)); draw(); read(); }

  /* ---------- geometry of an arrow ---------- */
  function arrowPath(a, b, bend) {
    if (a === b) {
      var x = a.x, y = a.y;
      return { d: "M" + (x + R - 1) + " " + (y + 5) + " C " + (x + 58) + " " + (y + 10) + ", " + (x + 30) + " " + (y + 54) + ", " + (x + 6) + " " + (y + R + 1),
               mid: { x: x + 34, y: y + 30 }, pts: [[x + 30, y + 10], [x + 38, y + 22], [x + 34, y + 32], [x + 22, y + 34], [x + 12, y + 26]] };
    }
    var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / L, uy = dy / L;
    var k = bend ? 18 : 0, mx = (a.x + b.x) / 2 - uy * k, my = (a.y + b.y) / 2 + ux * k;
    var sx = a.x + ux * (R + 1), sy = a.y + uy * (R + 1), ex = b.x - ux * (R + 4), ey = b.y - uy * (R + 4);
    var pts = [], i;
    for (i = 1; i < 8; i++) { var t = i / 8, u = 1 - t; pts.push([u * u * sx + 2 * u * t * mx + t * t * ex, u * u * sy + 2 * u * t * my + t * t * ey]); }
    return { d: "M" + sx + " " + sy + " Q " + mx + " " + my + " " + ex + " " + ey, mid: { x: mx, y: my }, pts: pts };
  }
  function arrows() {
    var out = [];
    S.m.pts.forEach(function (q) {
      if (q.to === null) return;
      var b = C.byId(S.m, q.to); if (!b) return;
      var back = b !== q && b.to === q.id;
      out.push({ from: q, to: b, g: arrowPath(q, b, back) });
    });
    return out;
  }
  function hit(p) {
    var i, q, best = null, bd = 1e9, d;
    for (i = 0; i < S.m.pts.length; i++) {
      q = S.m.pts[i]; var h = handle(q);
      d = Math.hypot(p.x - h.x, p.y - h.y);
      if (d < HR + 5 && d < bd) { bd = d; best = { kind: "handle", id: q.id }; }
    }
    if (best) return best;
    for (i = 0; i < S.m.pts.length; i++) {
      q = S.m.pts[i]; d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < HIT && d < bd) { bd = d; best = { kind: "pt", id: q.id }; }
    }
    if (best) return best;
    arrows().forEach(function (a) {
      a.g.pts.forEach(function (c) { d = Math.hypot(p.x - c[0], p.y - c[1]); if (d < HITA && d < bd) { bd = d; best = { kind: "ar", id: a.from.id }; } });
    });
    return best;
  }
  function ptAt(p, except) {
    var best = null, bd = 1e9;
    S.m.pts.forEach(function (q) { if (q.id === except) return; var d = Math.hypot(p.x - q.x, p.y - q.y); if (d < MERGE && d < bd) { bd = d; best = q; } });
    return best;
  }

  /* ---------- drawing ---------- */
  function el(name, attrs, text) {
    var e = document.createElementNS(NS, name), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function draw() {
    while (pad.firstChild) pad.removeChild(pad.firstChild);
    var defs = el("defs", {});
    ["a", "b"].forEach(function (n, i) {
      var mk = el("marker", { id: "ah" + n, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse" });
      mk.appendChild(el("path", { d: "M0 0 L10 5 L0 10 z", fill: i ? ACC : INK })); defs.appendChild(mk);
    });
    pad.appendChild(defs);
    var nm = C.names(S.m);
    arrows().forEach(function (a) {
      var on = S.sel && S.sel.kind === "ar" && S.sel.id === a.from.id;
      pad.appendChild(el("path", { d: a.g.d, fill: "none", stroke: on ? ACC : INK, "stroke-width": on ? 2.6 : 1.5, "marker-end": "url(#ah" + (on ? "b" : "a") + ")" }));
    });
    if (S.drag && S.drag.kind === "handle" && S.drag.moved) {
      var q0 = C.byId(S.m, S.drag.id);
      pad.appendChild(el("line", { x1: q0.x, y1: q0.y, x2: S.drag.x, y2: S.drag.y, stroke: ACC, "stroke-width": 1.5, "stroke-dasharray": "5 4" }));
    }
    S.m.pts.forEach(function (q) {
      var on = S.sel && S.sel.kind === "pt" && S.sel.id === q.id, crit = q.w >= 2;
      var tgt = S.drag && S.drag.target === q.id;
      pad.appendChild(el("circle", { cx: q.x, cy: q.y, r: crit ? R : 7, fill: crit ? (q.to === null ? "#fff" : "#e8eefb") : (on ? ACC : INK),
        stroke: on || tgt ? ACC : INK, "stroke-width": on || tgt ? 3 : 1.5 }));
      if (crit) pad.appendChild(el("text", { x: q.x, y: q.y + 4, "text-anchor": "middle", "font-weight": "600" }, String(q.w)));
      var lab = nm[q.id] + (crit && q.to === null ? " (free)" : ""), off = crit ? R + 4 : 11;
      if (q.x - off - 7 * lab.length < 2)   /* no room on the left: the label goes below the point, starting at its left edge */
        pad.appendChild(el("text", { x: Math.max(2, q.x - (crit ? R : 7)), y: q.y + (crit ? R + 13 : 18), "text-anchor": "start", fill: "#555" }, lab));
      else pad.appendChild(el("text", { x: q.x - off, y: q.y - (crit ? R - 2 : 8), "text-anchor": "end", fill: "#555" }, lab));
      var h = handle(q);
      pad.appendChild(el("circle", { cx: h.x, cy: h.y, r: HR, fill: "#fff", stroke: "#888", "stroke-width": 1 }));
      pad.appendChild(el("path", { d: "M" + (h.x - 3.5) + " " + h.y + " H" + (h.x + 3.5) + " M" + h.x + " " + (h.y - 3.5) + " V" + (h.y + 3.5), stroke: "#555", "stroke-width": 1.4 }));
    });
    $("padnote").textContent = S.note;
    $("undo").disabled = !S.undo.length; $("redo").disabled = !S.redo.length;
    var sp = S.sel && S.sel.kind === "pt" ? C.byId(S.m, S.sel.id) : null;
    $("split").disabled = !(sp && sp.w >= 3);
    $("remove").disabled = !(S.sel && (S.sel.kind === "ar" || (sp && sp.w === 1)));
  }

  /* ---------- pointer ---------- */
  pad.addEventListener("pointerdown", function (ev) {
    if (ev.button) return;
    var p = pos(ev), h = hit(p);
    S.note = "";
    pad.setPointerCapture(ev.pointerId);
    if (!h) { S.sel = null; S.drag = null; draw(); return; }
    S.drag = { kind: h.kind, id: h.id, x0: p.x, y0: p.y, x: p.x, y: p.y, moved: false, target: null, before: JSON.stringify(S.m) };
    if (h.kind === "pt") { var q = C.byId(S.m, h.id); S.drag.ox = q.x - p.x; S.drag.oy = q.y - p.y; }
    draw();
  });
  pad.addEventListener("pointermove", function (ev) {
    var g = S.drag; if (!g) return;
    var p = pos(ev); g.x = p.x; g.y = p.y;
    if (!g.moved && Math.hypot(p.x - g.x0, p.y - g.y0) > TAP) g.moved = true;
    if (!g.moved) return;
    if (g.kind === "pt") {
      var q = C.byId(S.m, g.id); q.x = p.x + g.ox; q.y = p.y + g.oy; clampPt(q);
      var t = q.w >= 2 ? ptAt(q, q.id) : null;
      g.target = t && t.w >= 2 ? t.id : null;
    } else if (g.kind === "handle") {
      var t2 = ptAt(p, null); g.target = t2 ? t2.id : null;
    }
    draw();
  });
  pad.addEventListener("pointerup", function (ev) {
    var g = S.drag; S.drag = null; if (!g) return;
    var p = pos(ev), q = C.byId(S.m, g.id), err = null;
    if (g.kind === "ar") { S.sel = { kind: "ar", id: g.id }; draw(); return; }
    if (g.kind === "pt") {
      if (!g.moved) { S.sel = { kind: "pt", id: g.id }; draw(); return; }
      S.undo.push(g.before); S.redo = [];
      if (g.target) {
        err = C.merge(S.m, g.id, g.target);
        if (err) { S.m = JSON.parse(g.before); S.undo.pop(); S.note = err; }
        else S.sel = { kind: "pt", id: g.target };
      }
      commit(); return;
    }
    /* handle */
    S.undo.push(g.before); S.redo = [];
    if (!g.moved) {
      var n = C.addPoint(S.m, q.x + 70, q.y + (q.y > size().h - 80 ? -30 : 0)); freeSpot(n); q.to = n.id; S.sel = { kind: "pt", id: n.id };
    } else {
      var t = ptAt(p, null);
      if (t) q.to = t.id;
      else if (Math.hypot(p.x - q.x, p.y - q.y) < MINSEP) q.to = q.id;
      else { var n2 = C.addPoint(S.m, p.x, p.y); clampPt(n2); q.to = n2.id; S.sel = { kind: "pt", id: n2.id }; }
    }
    commit();
  });
  function freeSpot(n) {
    var tries = 0, s = size();
    while (tries++ < 40 && S.m.pts.some(function (q) { return q !== n && Math.hypot(q.x - n.x, q.y - n.y) < MINSEP; })) {
      n.y += 38; if (n.y > s.h - EDGE) { n.y = 40; n.x += 46; }
    }
    clampPt(n);
  }

  /* ---------- buttons ---------- */
  function removeSel() {
    if (!S.sel) return;
    push();
    if (S.sel.kind === "ar") { var q = C.byId(S.m, S.sel.id); if (q) q.to = null; }
    else { var err = C.removePoint(S.m, S.sel.id); if (err) { S.undo.pop(); S.note = err; draw(); return; } }
    S.sel = null; commit();
  }
  $("remove").onclick = removeSel;
  $("split").onclick = function () {
    if (!S.sel || S.sel.kind !== "pt") return;
    push(); var err = C.split(S.m, S.sel.id); if (err) { S.undo.pop(); S.note = err; draw(); return; }
    commit();
  };
  $("clear").onclick = function () { push(); S.m = C.start(S.m.d); S.sel = null; S.note = ""; commit(); };
  $("undo").onclick = function () { if (!S.undo.length) return; S.redo.push(JSON.stringify(S.m)); S.m = JSON.parse(S.undo.pop()); S.sel = null; syncDeg(); commit(); };
  $("redo").onclick = function () { if (!S.redo.length) return; S.undo.push(JSON.stringify(S.m)); S.m = JSON.parse(S.redo.pop()); S.sel = null; syncDeg(); commit(); };
  pad.addEventListener("keydown", function (ev) {
    if (ev.key === "Delete" || ev.key === "Backspace") { ev.preventDefault(); removeSel(); }
    else if ((ev.ctrlKey || ev.metaKey) && (ev.key === "z" || ev.key === "Z")) { ev.preventDefault(); (ev.shiftKey ? $("redo") : $("undo")).click(); }
  });
  var deg = $("deg"), dd;
  for (dd = 2; dd <= 8; dd++) { var o = document.createElement("option"); o.value = dd; o.textContent = dd; deg.appendChild(o); }
  function syncDeg() { deg.value = S.m.d; }
  deg.onchange = function () { push(); S.m = C.start(parseInt(deg.value, 10)); S.sel = null; S.note = ""; commit(); };

  /* examples: [name, degree, critical local degrees, arrows as index -> index (0-based over crit then extra points), extra points] */
  var EX = [
    ["degree 4: one fixed critical point of local degree 4, three free (polynomials)", 4, [4, 2, 2, 2], { 0: 0 }, 0],
    ["degree 4: six simple critical points, each with a marked image", 4, [2, 2, 2, 2, 2, 2], { 0: 6, 1: 7, 2: 8, 3: 9, 4: 10, 5: 11 }, 6],
    ["degree 4: three pairs of simple critical points, each pair with one image", 4, [2, 2, 2, 2, 2, 2], { 0: 6, 1: 6, 2: 7, 3: 7, 4: 8, 5: 8 }, 3],
    ["degree 4: local degrees 4, 3, 2 with fixed images of the first two", 4, [4, 3, 2], { 0: 0, 1: 1 }, 0],
    ["degree 5: four critical points of local degree 3, all free", 5, [3, 3, 3, 3], {}, 0],
    ["degree 6: two of local degree 5 and two simple ones with one image", 6, [5, 5, 2, 2], { 2: 4, 3: 4 }, 1],
    ["degree 7: local degree 7 fixed; 4 and 2 with one image; two simple with one image", 7, [7, 4, 2, 2, 2], { 0: 0, 1: 5, 2: 5, 3: 6, 4: 6 }, 2],
    ["degree 3: critical point of local degree 3 on a 2-cycle", 3, [3, 2, 2], { 0: 3, 3: 0 }, 1]
  ];
  var exSel = $("example");
  EX.forEach(function (e, i) { var o = document.createElement("option"); o.value = i; o.textContent = e[0]; exSel.appendChild(o); });
  exSel.onchange = function () {
    if (exSel.value === "") return;
    var e = EX[parseInt(exSel.value, 10)], m = { d: e[1], pts: [], next: 1 }, i;
    for (i = 0; i < e[2].length; i++) m.pts.push({ id: m.next++, w: e[2][i], x: 70, y: 50 + i * 56, to: null });
    for (i = 0; i < e[4]; i++) m.pts.push({ id: m.next++, w: 1, x: 250, y: 60 + i * 56, to: null });
    Object.keys(e[3]).forEach(function (k) { m.pts[+k].to = m.pts[e[3][k]].id; });
    push(); S.m = m; S.sel = null; S.note = ""; syncDeg(); commit(); exSel.value = "";
  };

  /* ---------- reading panel ---------- */
  function tag(t, s) {
    if (!t) return "";
    return ' <span class="tag t' + t + '" title="' + esc(CAT.sources[s] || "") + '">' + esc(CAT.tags[t]) + "</span>";
  }
  function num(n) { return n === null || n === undefined ? '<span class="nc">not computed</span>' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  function gname(g) { return g.name ? esc(g.name) : "order " + g.o; }
  function read() {
    var Rd = C.read(S.m), h = [], d = S.m.d;
    h.push('<div class="box"><h2 style="margin-top:0">Reading of the drawing</h2>');
    h.push("<p>Degree " + d + ". Critical points: " + S.m.pts.filter(function (q) { return q.w >= 2; }).length + ", counting " + Rd.rh +
      " = 2d \u2212 2 with multiplicity. Free critical points: " + (Rd.free.length ? Rd.free.join(", ") : "none") + ".</p>");
    if (!Rd.ok) {
      h.push('<p class="bad"><b>This drawing is not possible.</b></p><ul>' + Rd.errors.map(function (e) { return '<li class="bad">' + esc(e) + "</li>"; }).join("") + "</ul></div>");
      $("reading").innerHTML = h.join(""); return;
    }
    h.push('<div class="tablewrap"><table><thead><tr><th>over</th><th>fibre (* = drawn)</th><th>drawn points there</th><th>positions</th></tr></thead><tbody>');
    Rd.targets.forEach(function (t) {
      h.push("<tr><td>" + esc(t.name) + (t.kind === "free" ? ' <span class="muted">(not a drawn point)</span>' : "") + '</td><td class="mono">' + t.fibreStr +
        (t.regular ? ' <span class="muted">regular</span>' : "") + "</td><td>" + t.drawn.map(function (q) { return esc(q.name); }).join(", ") + "</td><td>" + t.positions + "</td></tr>");
    });
    h.push("</tbody></table></div>");
    if (Rd.loose.length) h.push('<p class="muted">Not used: ' + Rd.loose.join(", ") + " (no arrow in or out).</p>");
    h.push('<p>Branch data (passport): <span class="big mono">' + (Rd.label || "none") + "</span>" +
      (Rd.regularTargets ? " &nbsp;with " + Rd.regularTargets + " regular marked point" + (Rd.regularTargets > 1 ? "s" : "") : "") + ".</p>");
    h.push("<p>Positions of the marked points over one cover: " + num(Rd.positions) + ". " +
      (Rd.marking === "none" ? "No marked point has a choice." :
       Rd.marking === "toolkit" ? "This is the marking of the catalogue." :
       Rd.marking === "sub" ? "The drawing marks fewer points than the catalogue's marking." :
       "The marking is not the catalogue's: " + esc(Rd.markingWhy.join("; ")) + ".") + "</p></div>");

    var key = d + ":" + Rd.label, row = CAT.rows[key], cnt = CAT.counts[String(d)];
    h.push('<div class="box"><h2 style="margin-top:0">From the catalogue</h2>');
    if (!Rd.label) h.push("<p>The drawing has no branch value yet.</p>");
    else if (!row) h.push('<p><span class="nc">Not computed.</span> The catalogue has no entry for ' + esc(Rd.label) + " in degree " + d + ". It has an entry for " + cnt.rows + " of the " + cnt.passports +
      " passports of this degree, and marked components for " + cnt.J + ".</p>");
    else if (row.empty) h.push('<p class="bad"><b>No cover has these branch data</b> (complete enumeration).' + tag(row.empty[0], row.empty[1]) +
      "</p><p>So no rational map has this drawing as its portrait.</p>");
    else {
      h.push("<p>Number of permutation tuples: " + (row.census ? num(row.census[0]) + tag(row.census[1], row.census[2]) : num(null)) +
        ". Up to renumbering the sheets: " + (row.classes ? num(row.classes[0]) + tag(row.classes[1], row.classes[2]) : num(null)) + ".</p>");
      h.push("<h3>Admissible monodromy groups</h3>");
      if (!row.groups.length) h.push('<p class="nc">not computed</p>');
      else {
        h.push('<div class="tablewrap"><table><thead><tr><th>group</th><th>order</th><th>GAP id</th><th>transitive<br>group</th><th>primitive</th><th>tuples</th><th></th></tr></thead><tbody>');
        row.groups.forEach(function (g) {
          h.push("<tr><td>" + gname(g) + "</td><td>" + num(g.o) + "</td><td>" + (g.id ? "[" + g.id.join(", ") + "]" : '<span class="muted">\u2013</span>') + "</td><td>" +
            (g.T ? d + "T" + g.T : '<span class="muted">\u2013</span>') + "</td><td>" + (g.prim === true ? "yes" : g.prim === false ? "no" : '<span class="muted">\u2013</span>') +
            "</td><td>" + (g.tuples === null || g.tuples === undefined ? '<span class="muted">\u2013</span>' : num(g.tuples)) + "</td><td class=\"w\">" + tag(g.t, g.s) + "</td></tr>");
        });
        h.push("</tbody></table></div>");
      }
      h.push("<h3>Hurwitz components, |J| and marked components</h3>");
      if (row.orbits.length) {
        h.push('<div class="tablewrap"><table><thead><tr><th>#</th><th>group</th><th>classes</th><th>|J|</th><th>choices<br>per fibre</th><th>marked<br>components</th><th></th></tr></thead><tbody>');
        row.orbits.forEach(function (o, i) {
          var gg = row.groups.filter(function (g) { return g.o === o.g; })[0];
          h.push("<tr><td>" + (i + 1) + "</td><td>" + (o.g ? (gg ? gname(gg) : "order " + o.g) : '<span class="nc">not recorded</span>') + "</td><td>" +
            (o.clb ? "\u2265 " : "") + num(o.c) + (o.cnote ? ' <span class="muted">*</span>' : "") + (o.gt ? ' <span class="muted" title="' + esc(CAT.tags[o.gt]) + '">\u2020</span>' : "") + "</td><td>" +
            (o.J === null || o.J === undefined ? num(null) : (o.Jb === "lower" ? "\u2265 " : "") + num(o.J)) +
            (o.walk !== "complete" ? ' <span class="muted">(partial walk' + (o.Jb === "lower" ? ": lower bound only" : "") + ")</span>" : "") + "</td><td>" +
            (o.ss && o.ss.length ? o.ss.join(" \u00b7 ") : '<span class="muted">none</span>') + "</td><td>" +
            (o.k1 === null || o.k1 === undefined ? num(null) : (o.k1note ? "\u2264 " : "") + o.k1) + "</td><td>" + tag(o.t, o.s) + "</td></tr>");
          if (o.note) h.push('<tr><td></td><td colspan="6" class="muted">' + esc(o.note) + "</td></tr>");
        });
        h.push("</tbody></table></div>");
        h.push('<p class="muted">One line for each Hurwitz component' + (row.all ? "" : " that is on record (the list may be incomplete)") +
          ". |J| and the marked components are for the catalogue's marking: one marked simple point over every critical value whose fibre has a simple point. " +
          "&ldquo;Choices per fibre&rdquo; lists the number of simple points in each such fibre." +
          (row.orbits.some(function (o) { return o.cnote; }) ? " * counted with one branch value held fixed." : "") +
          (row.orbits.some(function (o) { return o.gt; }) ? " \u2020 group and classes of this line: " + esc(CAT.tags[row.orbits.filter(function (o) { return o.gt; })[0].gt]) + "." : "") + "</p>");
      } else if (row.old) {
        h.push("<p>" + row.old.n + " component" + (row.old.n > 1 ? "s" : "") + ": " + row.old.o.map(function (a) { return esc(a[1]) + " (" + a[0] + " class" + (a[0] > 1 ? "es" : "") + ")"; }).join(", ") +
          "." + tag(3, row.old.s) + '</p><p>|J| and marked components: <span class="nc">not computed</span>.</p>');
      } else h.push('<p class="nc">not computed</p>');
      if (row.orbits.length && row.old && row.old.n !== row.orbits.length) h.push('<p class="muted">An old catalogue lists ' + row.old.n + " components here." + tag(3, row.old.s) + "</p>");
      if (row.conflict) h.push('<p class="bad">Two sources disagree on this row; see the run folder.</p>');
      h.push("<h3>For this drawing</h3>");
      var v = row.all ? C.verdict(Rd, row, window.HURWITZ_R2) : { kind: "nc", text: "not computed" };
      h.push('<p>Marked components of the drawing: <span class="big">' + (v.kind === "nc" ? '<span class="nc">' + esc(v.text) + "</span>" : esc(v.text)) + "</span>" +
        (v.r2 ? ' <span class="tag t' + window.HURWITZ_R2.tagIndex + '" title="' + esc(window.HURWITZ_R2.src) + '">' + esc(window.HURWITZ_R2.tag) + "</span>" : "") + "</p>" +
        (v.why ? '<p class="muted">' + esc(v.why) + "</p>" : "") +
        '<p class="muted">Components of the set of maps (K): not in this catalogue. K is at least the number of marked components that contain a map.</p>');
    }
    h.push("</div>");
    $("reading").innerHTML = h.join("");
  }

  $("legend").innerHTML = "Labels: " + CAT.tags.slice(1).map(function (t, i) { return '<span class="tag t' + (i + 1) + '">' + esc(t) + "</span>"; }).join(" ") +
    " Hover over a label for the file it comes from. Catalogue built " + esc(CAT.built) + ": " +
    Object.keys(CAT.counts).map(function (k) { var c = CAT.counts[k]; return "degree " + k + ": " + c.rows + " of " + c.passports + " passports (" + c.J + " with |J|)"; }).join("; ") + ".";

  var m0 = location.hash.length > 1 ? C.decode(decodeURIComponent(location.hash.slice(1))) : null;
  if (m0) S.m = m0;
  syncDeg(); draw(); read();
  window.addEventListener("resize", function () { S.m.pts.forEach(clampPt); draw(); });
  window.HurwitzPage = { state: S, redraw: function () { draw(); read(); } };
})();
