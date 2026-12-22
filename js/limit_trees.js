/* Limit trees at the punctures (RAW, not yet independently verified). Data: data/limit_trees_data.js
 * (window.LIMIT_TREES, built by runs/2026-12-14-dkk-cards/build_site_data.py from that run's curve_*.json).
 *
 * Through the overlay hook of js/cubic_view.js (CubicView.addOverlay); cubic_view.js and cards_release.js are not
 * edited. A click on a puncture of a member that has limit-tree data opens one card: the released puncture card
 * (unchanged, from window.CardsRelease.cardHTML) when the class has one, and below it the limit tree at the puncture.
 * Members without released cards (class c46) get a card that holds the limit tree only, and their punctures are drawn
 * here as dots. Where a released card dot exists, this overlay only adds a thin ring around it.
 * Points are homogeneous: [[re, im], [re, im]] = [t1 : t2], t = t1 / t2; [[1, 0], [0, 0]] is t = infinity. */
(function () {
  "use strict";
  var LT = window.LIMIT_TREES;
  if (!LT || !LT.classes || !window.CubicView || !window.CubicView.addOverlay) return;
  var STY = { r: 5, fill: "#e8173a", stroke: "#141414", lw: 1.2, ring: "#1f5fbf" };
  var SPECIAL = "#e8173a", FINAL = "#1f8a4c", ARROW = "#7a5bd6";
  var pop = null, showMap = false, lastIt = null;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function memberData(api) {
    if (!api || !api.cls || !api.mem) return null;
    var c = LT.classes[api.cls.id];
    return c && c.members ? c.members[String(api.mem.n)] || null : null;
  }
  function hasCards(api) {
    if (window.CardsAll && api && api.cls) return !!window.CardsAll.dataById(api.cls.id);   // cards-all: release + CARDS_ALL
    return !!(window.CARDS_RELEASE && window.CARDS_RELEASE.classes && api && api.cls && window.CARDS_RELEASE.classes[api.cls.id]);
  }
  function items(api) {
    var d = memberData(api), out = [];
    if (!d) return out;
    var PK = window.PunctureKinds;   // points of good reduction are left out (js/puncture_kinds.js)
    d.places.forEach(function (pl, i) { if (!(PK && PK.hides(api.cls.id, api.mem.n, pl.tH))) out.push({ kind: "limit tree", tH: pl.tH, place: pl, idx: i, api: api }); });
    return out;
  }
  function near(a, b) {   // homogeneous points equal up to 1e-6 (chordal)
    var ax = [a[0][0], a[0][1], a[1][0], a[1][1]], bx = [b[0][0], b[0][1], b[1][0], b[1][1]];
    var cr = ax[0] * bx[2] - ax[1] * bx[3] - (ax[2] * bx[0] - ax[3] * bx[1]);
    var ci = ax[0] * bx[3] + ax[1] * bx[2] - (ax[2] * bx[1] + ax[3] * bx[0]);
    var na = Math.sqrt(ax[0] * ax[0] + ax[1] * ax[1] + ax[2] * ax[2] + ax[3] * ax[3]);
    var nb = Math.sqrt(bx[0] * bx[0] + bx[1] * bx[1] + bx[2] * bx[2] + bx[3] * bx[3]);
    return Math.sqrt(cr * cr + ci * ci) / (na * nb) < 1e-6;
  }
  function releaseItem(api, tH) {
    if (!hasCards(api) || !(window.CardsAll || window.CardsRelease)) return null;
    var its = window.CardsAll ? window.CardsAll.items(window.CardsAll.dataById(api.cls.id))    // cards-all
      : window.CardsRelease.items(window.CARDS_RELEASE.classes[api.cls.id]);
    for (var i = 0; i < its.length; i++) if (near(its[i].tH, tH)) return its[i];
    return null;
  }

  /* ---------- the parameter pane ---------- */
  var shown = [];   // CSS-pixel positions (relative to the parameter canvas) of the dots drawn last; for tests
  function draw(ctx, api) {
    var cards = hasCards(api);
    shown = [];
    items(api).forEach(function (it) {
      var p = api.toPix(it.tH);
      if (!p || p[0] < -10 || p[1] < -10 || p[0] > api.width + 10 || p[1] > api.height + 10) return;
      shown.push({ x: p[0], y: p[1], canvas: ctx.canvas, where: it.place.where });
      var rel = cards && releaseItem(api, it.tH);
      ctx.beginPath();
      if (rel) {
        ctx.arc(p[0], p[1], STY.r + 3, 0, 2 * Math.PI);
        ctx.lineWidth = 1.5; ctx.strokeStyle = STY.ring; ctx.stroke();
      } else {
        ctx.arc(p[0], p[1], STY.r, 0, 2 * Math.PI);
        ctx.fillStyle = STY.fill; ctx.fill(); ctx.lineWidth = STY.lw; ctx.strokeStyle = STY.stroke; ctx.stroke();
        ctx.beginPath(); ctx.arc(p[0], p[1], STY.r + 3, 0, 2 * Math.PI);
        ctx.lineWidth = 1.5; ctx.strokeStyle = STY.ring; ctx.stroke();
      }
    });
  }

  /* ---------- the tree picture ---------- */
  function frac(s) { var p = String(s).split("/"); return p.length === 2 ? Number(p[0]) / Number(p[1]) : Number(p[0]); }
  function leafText(l) {
    if (/^w\d+$/.test(l)) return l.slice(1);          // omega_n labelled n
    return l;
  }
  function typeLine(cl) {
    if (!cl || !cl.type) return "type not determined";
    var t = cl.type;
    if (t === "P") return "type P (parabolic), q = " + esc(cl.q) + ", μ_C = " + esc(cl.mu_C);
    if (t === "A") return "type A (attracting), multiplier " + esc(cl.multiplier_ident || cl.multiplier) +
      (cl.multiplier_ident ? " (identified from " + esc(cl.multiplier) + ")" : "") + ", μ_C = " + esc(cl.mu_C);
    if (t === "S") return "type S (superattracting), return degree " + esc(cl.return_degree) + ", μ_C = " + esc(cl.mu_C);
    if (t === "C") return "type C (collapsing), l = " + esc(cl.l) + ", μ_C = " + esc(cl.mu_C);
    return esc(t);
  }
  function treeSVG(pl) {
    var tr = pl.tree, V = {}, kids = {}, root = null, X = {}, Y = {}, nx = 0;
    tr.vertices.forEach(function (v) { V[v.name] = v; kids[v.name] = []; });
    tr.edges.forEach(function (e) { kids[e.parent].push(e); });
    tr.vertices.forEach(function (v) { if (!tr.edges.some(function (e) { return e.child === v.name; })) root = v.name; });
    var leaves = {};
    tr.leaves.forEach(function (l) { (leaves[l.vertex] = leaves[l.vertex] || []).push(l.label); });
    var v0 = frac(V[root].v), maxd = 0;
    (function place(v) {
      Y[v] = frac(V[v].v) - v0; if (Y[v] > maxd) maxd = Y[v];
      if (!kids[v].length) { X[v] = nx++; return; }
      kids[v].forEach(function (e) { place(e.child); });
      X[v] = kids[v].reduce(function (s, e) { return s + X[e.child]; }, 0) / kids[v].length;
    })(root);
    var special = {}, J = {};
    var cyc = pl.classification && pl.classification.special_cycle;
    if (cyc) { cyc.edges.forEach(function (e) { special[e] = true; }); (cyc.J || []).forEach(function (e) { J[e] = true; }); }
    (pl.classification && pl.classification.C_chain || []).forEach(function (e) { special[e.edge] = true; });
    var fin = {};
    (tr.R_check_final_sccs || []).forEach(function (c) { c.forEach(function (e) { fin[e] = true; }); });
    var unit = maxd ? Math.max(40, Math.min(48, 220 / maxd)) : 48, step = 130;
    var Wd = Math.max(2, nx) * step + 160, Ht = maxd * unit + 92;
    var px = function (v) { return 100 + X[v] * step; }, py = function (v) { return 40 + Y[v] * unit; };
    var s = '<svg class="lt-tree" width="' + Wd + '" height="' + Ht + '" viewBox="0 0 ' + Wd + " " + Ht +
      '" role="img" aria-label="limit tree at the puncture" style="display:block;margin:4px 0;background:#fff;border:1px solid #e3e3e3;border-radius:4px;max-width:none">';
    s += '<defs><marker id="lt-ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="' + ARROW + '"/></marker></defs>';
    // the leg to infinity
    s += '<line x1="' + px(root) + '" y1="' + py(root) + '" x2="' + px(root) + '" y2="10" stroke="#999" stroke-width="1.2" stroke-dasharray="3 3"/>';
    s += '<text x="' + (px(root) + 5) + '" y="16" font-size="10" fill="#555">∞-end</text>';
    var mid = {};
    tr.edges.forEach(function (e) {
      var a = e.parent, b = e.child, sp = special[e.edge];
      mid[e.edge] = [(px(a) + px(b)) / 2, (py(a) + py(b)) / 2];
      if (showMap && fin[e.edge]) s += '<line x1="' + px(a) + '" y1="' + py(a) + '" x2="' + px(b) + '" y2="' + py(b) + '" stroke="' + FINAL + '" stroke-width="7" stroke-opacity="0.35"/>';
      s += '<line x1="' + px(a) + '" y1="' + py(a) + '" x2="' + px(b) + '" y2="' + py(b) + '" stroke="' + (sp ? SPECIAL : "#444") + '" stroke-width="' + (sp ? 3 : 1.5) + '"/>';
      var lab = "W " + (e.W == null ? "?" : e.W) + " · d " + (e.local_degree == null ? "?" : e.local_degree) + (J[e.edge] ? " · J" : "");
      s += '<text x="' + (mid[e.edge][0] + 6) + '" y="' + (mid[e.edge][1] + 4) + '" font-size="10" fill="' + (sp ? SPECIAL : "#8a1020") + '">' + esc(lab) + "</text>";
    });
    if (showMap) {
      tr.edges.forEach(function (e) {
        (e.image_path || []).forEach(function (q) {
          if (!mid[q]) return;
          var a = mid[e.edge], b = mid[q];
          if (q === e.edge) {
            s += '<path d="M' + a[0] + "," + a[1] + " c -16,-12 -16,12 -2,3" + '" fill="none" stroke="' + ARROW + '" stroke-width="1.2" marker-end="url(#lt-ah)"/>';
            return;
          }
          var mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * 0.25, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * 0.25;
          s += '<path d="M' + a[0] + "," + a[1] + " Q" + mx + "," + my + " " + b[0] + "," + b[1] + '" fill="none" stroke="' + ARROW +
            '" stroke-width="1.2" marker-end="url(#lt-ah)"/>';
        });
      });
    }
    tr.vertices.forEach(function (v) {
      var x = px(v.name), y = py(v.name);
      s += '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + (v.period ? "#141414" : "#fff") + '" stroke="#141414" stroke-width="1.2"/>';
      s += '<text x="' + (x - 20) + '" y="' + (y + 4) + '" font-size="10" text-anchor="end" fill="#141414">' + esc(v.name) + " (" + esc(v.a) + ", " + esc(v.v) + ")</text>";
      var L = leaves[v.name] || [];
      if (L.length) {
        var marks = L.filter(function (l) { return !/^w\d+$/.test(l); }), om = L.filter(function (l) { return /^w\d+$/.test(l); });
        s += '<line x1="' + x + '" y1="' + y + '" x2="' + (x + 16) + '" y2="' + y + '" stroke="#999" stroke-width="1"/>';
        var txt = '<tspan fill="#141414">' + esc(marks.join(" ")) + "</tspan>" +
          (om.length ? '<tspan fill="#1f5fbf"> ω: ' + esc(om.map(leafText).join(" ")) + "</tspan>" : "");
        s += '<text x="' + (x + 19) + '" y="' + (y + 4) + '" font-size="10">' + txt + "</text>";
      }
    });
    return s + "</svg>";
  }
  function treeHTML(pl, d) {
    var cl = pl.classification || {}, tr = pl.tree, h = '<div class="lt-card" style="margin-top:8px;padding-top:6px;border-top:1px solid #d9d9d9">';
    h += "<b>Limit tree at the puncture</b> " + esc(pl.where) + "<br>";
    h += '<span class="lt-status" style="color:#8a1020"><b>' + esc(pl.status) + "</b></span><br>";
    h += "<b>Type:</b> " + typeLine(cl) + "<br>";
    if (cl.special_cycle) {
      var sc = cl.special_cycle;
      h += "<b>Special cycle</b> (red): " + sc.edges.map(function (e, i) { return esc(e) + " (W " + esc(sc.W[i]) + ", d " + esc(sc.degrees[i]) + ")"; }).join(" → ") +
        "; J = {" + esc((sc.J || []).join(", ")) + "}, W on J: " + esc((sc.W_J || []).join(", ")) + "; μ_C = " + esc(sc.mu_C) + ".<br>";
    }
    if (cl.C_chain) {
      h += "<b>Collapsing chain</b> (red), l = " + esc(cl.l) + ": " + cl.C_chain.map(function (e) { return esc(e.edge) + " (W " + esc(e.W) + ")"; }).join(", ") +
        "; μ_C = " + esc(cl.mu_C) + ". The tree gains one vertex per step; drawn at the largest N the numerics resolve.<br>";
    }
    h += '<label style="display:inline-block;margin:2px 0;cursor:pointer"><input type="checkbox" id="lt-map"' + (showMap ? " checked" : "") +
      "> image-path map (arrows e → f(e)) and the final class (R) (green)</label>";
    h += '<div style="overflow-x:auto;max-width:100%">' + treeSVG(pl) + "</div>";
    h += '<span style="color:#555">Dots: vertices D(a, v), chart z = a + s<sup>v</sup>x (s the local parameter; black = periodic). Edges: W (the weight, = length) and d (local degree). Leaves: marked points and ω<sub>n</sub> labelled n.</span><br>';
    var pv = tr.vertices.filter(function (v) { return v.period && v.reduction; });
    if (pv.length) {
      h += "<b>Reductions at the periodic vertices</b> (x in the chart of the vertex, y in the chart of its image):<ul style=\"margin:2px 0 2px 18px;padding:0\">";
      pv.forEach(function (v) {
        h += "<li>" + esc(v.name) + " → " + esc(v.image) + " (period " + esc(v.period) + "): y = " + esc(v.reduction.R) + " (degree " + esc(v.reduction.degree_count) + ")</li>";
      });
      h += "</ul>";
    }
    if (showMap) {
      h += "<b>Image paths</b>: " + tr.edges.map(function (e) { return esc(e.edge) + " → " + (e.image_path ? esc(e.image_path.join(" + ")) : "outside the drawn tree"); }).join("; ") + ".<br>";
      h += "<b>(R)</b> final strongly connected class(es): " + (tr.R_check_final_sccs || []).map(function (c) { return "{" + esc(c.join(", ")) + "}"; }).join(" ") + ".<br>";
    }
    var pr = pl.provenance || {};
    h += '<p style="margin:6px 0 0;color:#555">Provenance: ' + esc(d.script) + "; seeds " + esc((pr.seeds || []).join(", ")) + "; dps " + esc((pr.dps || []).join(" and ")) +
      "; r = " + esc((pr.r || []).join(", ")) + "; N = " + esc(pr.N) + " (" + esc(pr.why) + "). Coordinate: " + esc(d.coordinate_note) + "</p>";
    return h + "</div>";
  }

  function render(keep) {
    var one = !!(window.CardsAll && window.CardsAll.openHTML);   // cards-all: one card, the puncture card inside the parameter pane
    if ((!pop && !one) || !lastIt) return;
    var it = lastIt, d = memberData(it.api), rel = releaseItem(it.api, it.tH), h = "";
    if (rel && (window.CardsAll || window.CardsRelease)) h += (window.CardsAll || window.CardsRelease).cardHTML(rel);
    else h += "<b>Puncture</b> " + esc(it.place.where) + "<br><span style=\"color:#555\">No released puncture card for this class: this card holds the limit tree only.</span>";
    h += treeHTML(it.place, d);
    if (one) {
      if (!window.CardsAll.openHTML(h, keep)) return;
      var cb1 = document.getElementById("lt-map");
      if (cb1) cb1.onchange = function () { showMap = cb1.checked; render(true); };
      return;
    }
    pop.innerHTML = '<button type="button" id="lt-pop-x" style="float:right" aria-label="close">×</button><div id="lt-pop-body">' + h + "</div>";
    var x = document.getElementById("lt-pop-x");
    if (x) x.onclick = function () { pop.style.display = "none"; };
    var cb = document.getElementById("lt-map");
    if (cb) cb.onchange = function () { showMap = cb.checked; render(); };
  }
  function openCard(it, api) {
    if (!document.body) return;
    var other = document.getElementById("cards-pop");
    if (other && !(window.CardsAll && window.CardsAll.openHTML)) other.style.display = "none";
    if (!pop && !(window.CardsAll && window.CardsAll.openHTML)) {
      pop = document.createElement("div"); pop.id = "lt-pop";
      pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "puncture card with limit tree");
      pop.setAttribute("style", "position:fixed;right:12px;bottom:12px;max-width:min(640px,calc(100vw - 24px));max-height:70vh;overflow:auto;z-index:51;" +
        "background:rgba(250,250,248,.98);border:1px solid #d9d9d9;border-radius:6px;padding:10px 12px;font:13px/1.45 system-ui;color:#141414;" +
        "box-shadow:0 2px 10px rgba(0,0,0,.25);box-sizing:border-box");
      document.body.appendChild(pop);
    }
    it.api = api || it.api;
    lastIt = it;
    if (pop) pop.style.display = "block";
    render();
  }
  var lastKey = null;
  function noteMember(ctx, api) {
    var key = api && api.cls && api.mem ? api.cls.id + "/" + api.mem.n : null;
    if (key === lastKey) return;
    lastKey = key;
    if (pop) pop.style.display = "none";
  }

  window.CubicView.addOverlay(noteMember, { key: null });
  window.CubicView.addOverlay(draw, {
    key: "markers",
    points: function (api) { return items(api); },
    onClick: function (it, api) { openCard(it, api); }
  });
  window.LimitTrees = { items: items, treeSVG: treeSVG, treeHTML: treeHTML, openCard: openCard,
    shown: function () { return shown.map(function (q) { var r = q.canvas.getBoundingClientRect(); return { x: r.left + q.x, y: r.top + q.y, where: q.where }; }); } };
})();
