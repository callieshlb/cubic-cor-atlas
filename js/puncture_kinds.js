/* Honest punctures and points of good reduction on the curve viewers (data: data/puncture_kinds_data.js, RAW; built by
 * runs/2026-12-21-puncture-kinds). An honest puncture: no coordinates give a limit of degree 3. A point of good
 * reduction: some coordinates do, so the map does not degenerate there. Only honest punctures are drawn and counted by
 * default; the switch "also show points of potential good reduction" (id t-good, off; the choice is kept in local storage)
 * draws the others as hollow marks with their own card. A point that is not decided is always drawn, marked "undecided".
 *
 * Load it before cubic_view.js, which asks it for the rings (honest) and calls attach(CubicView) once. The overlays of
 * cards_release.js and limit_trees.js leave out the points for which hides() is true. Capture and series code never read this.
 * The kind belongs to a map of a curve, not to the curve: every call takes the class id and the map number. */
(function (root) {
  "use strict";
  var D = root.PUNCTURE_KINDS || { curves: {} }, doc = root.document;
  var STY = { r: 6, stroke: "#9fe0ff", under: "rgba(0,0,0,.85)", lw: 2.2 };
  var KEY = "atlas-show-good-reduction", showGood = false, hook = null, pop = null, last = null, api0 = null;

  try { showGood = root.localStorage.getItem(KEY) === "1"; } catch (e) { /* no storage: off */ }

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function mapOf(id, n) { var c = D.curves[id]; return c && c.maps[String(n)] || null; }
  function points(id, n) { var m = mapOf(id, n); return m ? m.points : null; }
  function same(a, b) {      // homogeneous points equal up to 1e-6 (chordal)
    var x = a[0], y = a[1], u = b[0], v = b[1];
    var re = x[0] * v[0] - x[1] * v[1] - (y[0] * u[0] - y[1] * u[1]), im = x[0] * v[1] + x[1] * v[0] - (y[0] * u[1] + y[1] * u[0]);
    return Math.hypot(re, im) / (Math.hypot(x[0], x[1], y[0], y[1]) * Math.hypot(u[0], u[1], v[0], v[1])) < 1e-6;
  }
  function find(id, n, tH) { var P = points(id, n); if (P) for (var i = 0; i < P.length; i++) if (same(P[i].tH, tH)) return P[i]; return null; }
  function kindOf(id, n, tH) { var p = find(id, n, tH); return p ? p.kind : null; }
  function hides(id, n, tH) { return kindOf(id, n, tH) === "good"; }      // drawn by this file (hollow), or not at all
  function honest(id, n) {   // the rings of the viewer; null if there is no data for this map
    var P = points(id, n);
    return P && P.filter(function (p) { return p.kind !== "good"; }).map(function (p) { return { kind: "honest puncture", tH: p.tH, name: p.name, undecided: p.kind === "undecided" }; });
  }
  function good(id, n) { return (points(id, n) || []).filter(function (p) { return p.kind === "good"; }); }
  function show(s) { return String(s).replace(/\bw3\b/g, "ω").replace(/\bI\b/g, "i").replace(/\*\*/g, "^").replace(/\*/g, ""); }
  function num(x) { return x.toPrecision(6).replace(/\.?0+$/, "").replace(/^-/, "−"); }
  function where(p) {
    if (p.tH[1][0] === 0 && p.tH[1][1] === 0) return "t = ∞";
    var z = p.tH[0];
    return "t ≈ " + num(z[0]) + (Math.abs(z[1]) < 1e-12 ? "" : (z[1] < 0 ? " − " : " + ") + num(Math.abs(z[1])) + "i") + " (" + show(p.name) + " = 0)";
  }
  function meetText(p) {
    var m = p.meet.filter(function (s) { return s.indexOf("w = ") !== 0; }), w = p.meet.filter(function (s) { return s.indexOf("w = ") === 0; }), L = [];
    if (m.length) L.push((m.length === 1 ? "two marked points meet (" : "marked points meet (") + m.join(", ") + ")");
    if (w.length) L.push("the free critical point meets a marked point (" + w.join(", ") + ")");
    return L.length ? L.join("; ") : "no marked points meet in this page's coordinates";
  }
  function factLines(id, n) {
    var m = mapOf(id, n);
    if (!m) return "";
    var h = honest(id, n), g = good(id, n);
    return "<li>honest punctures (the map degenerates in every choice of coordinates): " + h.length + (h.length ? ", at " + h.map(function (p) { return esc(where(p)) + (p.undecided ? " (undecided)" : ""); }).join("; ") + " (white rings)" : "") +
      " (RAW)</li><li>points of good reduction (some coordinates give a limit of degree 3): " + g.length + " on file; hollow marks, off by default (switch “also show points of potential good reduction” in the panel of the left picture) (RAW)</li>";
  }
  function tag(id, n, tH) { var k = kindOf(id, n, tH); return k === "good" ? " [good reduction: not a puncture of this map]" : k === "honest" ? " [honest puncture]" : k === "undecided" ? " [not decided]" : ""; }

  /* ---------- the switch and the hollow marks ---------- */
  function setGood(v) {
    showGood = !!v;
    try { root.localStorage.setItem(KEY, showGood ? "1" : "0"); } catch (e) { /* no storage */ }
    var b = doc.getElementById("t-good"); if (b) b.checked = showGood;
    if (!showGood && pop) pop.style.display = "none";
    if (hook) hook.redraw();
  }
  function draw(ctx, api) {
    var key = api.cls ? api.cls.id + "|" + (api.mem && api.mem.n) : null;
    if (key !== last) { last = key; if (pop) pop.style.display = "none"; }
    api0 = api;
    if (!api.cls || !api.mem) return;
    honest(api.cls.id, api.mem.n) && honest(api.cls.id, api.mem.n).forEach(function (p) {
      var q = p.undecided && api.toPix(p.tH); if (!q) return;
      ctx.font = "bold 13px system-ui"; ctx.lineWidth = 3; ctx.strokeStyle = "#000"; ctx.strokeText("undecided", q[0] + 7, q[1] - 5); ctx.fillStyle = "#fff"; ctx.fillText("undecided", q[0] + 7, q[1] - 5);
    });
    if (!showGood) return;
    good(api.cls.id, api.mem.n).forEach(function (p) {
      var q = api.toPix(p.tH);
      if (!q || q[0] < -10 || q[1] < -10 || q[0] > api.width + 10 || q[1] > api.height + 10) return;
      ctx.setLineDash([4, 2.3]);
      [[STY.under, STY.lw + 1.8], [STY.stroke, STY.lw]].forEach(function (s) { ctx.beginPath(); ctx.arc(q[0], q[1], STY.r, 0, 2 * Math.PI); ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.stroke(); });
      ctx.setLineDash([]);
    });
  }
  function cardHTML(p) {
    return "<b>Point of good reduction</b> " + esc(where(p)) + "<br>" + esc(meetText(p)) + "; the map keeps degree 3." +
      (p.drops ? "<br>In this page’s coordinates the degree drops, but in other coordinates the maps converge to a map of degree 3, so nothing degenerates here." : "") +
      '<p style="margin:6px 0 0;color:#555">Not a puncture of this map. Another map of the same curve can degenerate here. Tier: RAW, not yet independently verified.</p>';
  }
  function open(p) {
    if (!pop) {
      pop = doc.createElement("div"); pop.id = "good-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "point of good reduction");
      pop.setAttribute("style", "position:fixed;right:12px;bottom:12px;max-width:min(460px,92vw);max-height:60vh;overflow:auto;z-index:51;background:rgba(250,250,248,.97);border:1px solid #d9d9d9;" +
        "border-radius:6px;padding:10px 12px;font:13px/1.45 system-ui;color:#141414;box-shadow:0 2px 10px rgba(0,0,0,.25)");
      doc.body.appendChild(pop);
    }
    pop.innerHTML = '<button type="button" id="good-pop-x" style="float:right" aria-label="close">×</button><div id="good-pop-body">' + cardHTML(p) + "</div>";
    pop.style.display = "block"; doc.getElementById("good-pop-x").onclick = function () { pop.style.display = "none"; };
  }
  function attach(CV) {
    if (hook || !CV || !CV.addOverlay) return;
    hook = CV.addOverlay(draw, { key: "markers",
      points: function (api) { return showGood && api.cls && api.mem ? good(api.cls.id, api.mem.n).map(function (p) { return { kind: "good reduction", tH: p.tH, p: p }; }) : []; },
      onClick: function (it) { open(it.p); } });
    var b = doc && doc.getElementById("t-good");
    if (b) { b.checked = showGood; b.onchange = function () { setGood(b.checked); }; }
  }
  root.PunctureKinds = { points: points, kindOf: kindOf, hides: hides, honest: honest, good: good, factLines: factLines, tag: tag, attach: attach, setGood: setGood,
                         cardHTML: cardHTML, STY: STY, get showGood() { return showGood; } };
})(typeof self !== "undefined" ? self : this);
