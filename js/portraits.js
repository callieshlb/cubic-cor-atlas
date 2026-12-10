/* Portraits page of the cubic COR atlas. Needs window.CUBIC_DATA, PortraitCore, PortraitLayout. */
(function () {
  "use strict";
  var D = window.CUBIC_DATA, Core = window.PortraitCore, Lay = window.PortraitLayout;
  if (!D || !Core || !Lay) return;

  var MAXLEN = 12, TABLE_N = 8;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var subs = function (s) { return esc(s).replace(/(rat|poly|BiCrit|Per)(\d)/g, "$1<sub>$2</sub>"); };
  var letter = Core.arrowLetter;
  var vec = function (L) { return "(" + L.join(",") + ")"; };

  /* ---------- indexes ---------- */
  var shapeById = {};
  D.shapes.forEach(function (s) { shapeById[s.id] = s; });
  var censusByKey = {};
  D.census.forEach(function (c) { censusByKey[c[0] + "|" + c[1].join(",")] = c[2]; });
  var e83ByKey = {};
  D.e83.forEach(function (e) {
    var k = e.shape + "|" + e.lengths.join(",");
    (e83ByKey[k] = e83ByKey[k] || []).push(e);
  });
  var keyOf = function (s, L) { return s.id + "|" + L.join(","); };
  /* curve viewer index (data/curves_data.js may be absent): E83 number -> class id */
  var curveOfE83 = {};
  if (window.CUBIC_CURVES && window.CUBIC_CURVES.classes) {
    window.CUBIC_CURVES.classes.forEach(function (c) {
      (c.members || []).forEach(function (m) { curveOfE83[m.n] = c.id; });
    });
  }
  var famById = {};
  D.families.forEach(function (f) { famById[f.id] = f; });

  /* views: the four families plus poly3 (a view of A2) */
  var POLY3_SHAPES = ["A2-s02", "A2-s05"];
  var VIEWS = [
    { key: "A1", stratum: "A1" },
    { key: "A2", stratum: "A2" },
    { key: "poly3", stratum: "A2", shapes: POLY3_SHAPES, title: "poly3",
      desc: "Cubic polynomials; the critical point of local degree 3 is fixed." },
    { key: "B1", stratum: "B1" },
    { key: "B2", stratum: "B2" }
  ];
  VIEWS.forEach(function (v) {
    var f = famById[v.stratum];
    if (!v.title) { v.title = f.title; v.desc = f.desc; }
    v.shapeList = v.shapes ? v.shapes.map(function (id) { return shapeById[id]; })
                           : D.shapes.filter(function (s) { return s.stratum === v.stratum; });
  });
  var viewByKey = {};
  VIEWS.forEach(function (v) { viewByKey[v.key] = v; });

  /* the arrow pinned to length 1 in the poly3 view: the loop at the vertex of weight 3 */
  function poly3Pin(s) {
    for (var i = 0; i < s.weights.length; i++) if (s.weights[i] === 3 && s.next[i] === i) return i;
    return null;
  }

  function evalVec(s, L) {
    var a = Core.isAllowed(s, L);
    var canon = Core.canonicalLengths(s, L);
    var out = { allowed: a.ok, canon: canon, isCanon: canon.join(",") === L.join(","), M: Core.sum(L) };
    if (!a.ok) {
      out.badVertex = a.vertex; out.badWeight = a.weight;
      out.badLabel = Core.vertexLabel(s, a.vertex);
    }
    var od = Core.orbitData(a.portrait);
    out.P = od.P; out.crit = od.crit;
    var k = keyOf(s, canon);
    out.census = a.ok ? censusByKey[k] || null : null;
    out.e83 = a.ok ? e83ByKey[k] || [] : [];
    return out;
  }
  function e83Short(list) {
    if (!list || !list.length) return "";
    return list.map(function (e) { return "E83 #" + e.n + (e.genus === null ? ", g ?" : ", g" + e.genus); }).join("; ");
  }
  function e83Long(e) {
    return "E83 #" + e.n + ", class " + e.cls + ", " +
      (e.genus === null ? "genus not computed" : "genus " + e.genus + " (RAW)");
  }

  /* ---------- SVG drawing ---------- */
  function svgOf(s, lengths, o) {
    o = o || {};
    var lay = Lay.layout(s, lengths || null);
    var bb = { x0: lay.bbox.x0, y0: lay.bbox.y0, x1: lay.bbox.x1, y1: lay.bbox.y1 };
    var parts = [];
    var ink = o.grey ? "#9a9a9a" : "#2b2b2b";
    var accent = "#1f4fa3";
    lay.curves.forEach(function (cv) {
      var d = "M" + cv.pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
      var hl = o.highlightArrow === cv.arrow;
      parts.push('<path d="' + d + '" fill="none" stroke="' + (hl ? accent : ink) + '" stroke-width="' +
                 (hl ? 2.2 : 1.4) + '" stroke-linejoin="round" stroke-linecap="round"/>');
      cv.heads.forEach(function (h) {
        var c = Math.cos(h.angle), sn = Math.sin(h.angle), L = 7, W = 3.4;
        var bx = h.x - L * c, by = h.y - L * sn;
        parts.push('<polygon points="' + h.x.toFixed(1) + "," + h.y.toFixed(1) + " " +
          (bx - W * sn).toFixed(1) + "," + (by + W * c).toFixed(1) + " " +
          (bx + W * sn).toFixed(1) + "," + (by - W * c).toFixed(1) + '" fill="' + (hl ? accent : ink) + '"/>');
      });
      if (o.arrowLabels) {
        parts.push('<text x="' + cv.label[0].toFixed(1) + '" y="' + cv.label[1].toFixed(1) +
          '" font-size="13" font-style="italic" text-anchor="middle" dominant-baseline="central" fill="' +
          (o.grey ? "#9a9a9a" : "#6b6b6b") + '">' + letter(cv.arrow) + "</text>");
      }
    });
    lay.vertices.forEach(function (q) {
      var x = q.x.toFixed(1), y = q.y.toFixed(1);
      var bad = o.badVertex === q.v;
      var col = bad ? "#b03a2e" : ink;
      if (q.kind === "plain") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + col + '"/>');
      } else if (q.kind === "join") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="#fff" stroke="' + col + '" stroke-width="1.5"/>');
      } else {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + col + '"/>');
        if (q.kind === "crit3") parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + (q.outer - 0.6) +
          '" fill="none" stroke="' + col + '" stroke-width="1.3"/>');
      }
      if (bad) parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + (q.outer + 4) +
        '" fill="none" stroke="#b03a2e" stroke-width="1.5" stroke-dasharray="3 2"/>');
      if (o.vertexLabels && q.kind !== "plain") {
        var lp = Lay.vertexLabelPos(lay, q);
        bb.x0 = Math.min(bb.x0, lp[0] - 10); bb.x1 = Math.max(bb.x1, lp[0] + 10);
        bb.y0 = Math.min(bb.y0, lp[1] - 9); bb.y1 = Math.max(bb.y1, lp[1] + 9);
        parts.push('<text x="' + lp[0].toFixed(1) + '" y="' + lp[1].toFixed(1) +
          '" font-size="12" text-anchor="middle" dominant-baseline="central" fill="' + (bad ? "#b03a2e" : ink) + '">' +
          q.label[0] + "<tspan font-size=\"9\" dy=\"3\">" + q.label.slice(1) + "</tspan></text>");
      }
    });
    var pad = 4, w = bb.x1 - bb.x0 + 2 * pad, h = bb.y1 - bb.y0 + 2 * pad;
    var scale = o.scale || 1;
    var size = o.fixedSize ? "" : ' width="' + (w * scale).toFixed(0) + '" height="' + (h * scale).toFixed(0) + '"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (bb.x0 - pad).toFixed(1) + " " + (bb.y0 - pad).toFixed(1) +
      " " + w.toFixed(1) + " " + h.toFixed(1) + '"' + size + ' role="img" aria-label="' + esc(o.aria || "portrait drawing") +
      '"' + (o.grey ? ' opacity="0.75"' : "") + ">" + parts.join("") + "</svg>";
  }

  /* ---------- constraints in words ---------- */
  function constraintsText(s) {
    var mf = Core.minimalForbidden(s);
    if (!mf.length) return "any lengths";
    return mf.map(function (S) {
      var ls = S.map(letter);
      if (S.length === 1) return ls[0] + " ≥ 2";
      if (S.length === 2) return ls.join(", ") + " not both 1";
      return ls.join(", ") + " not all 1";
    }).join("; ");
  }

  /* ---------- state ---------- */
  var state = { view: "A1", shape: null, lengths: null, listM: 6 };

  function pinOf() {
    if (state.view !== "poly3" || !state.shape) return null;
    return poly3Pin(shapeById[state.shape]);
  }

  function defaultLengths(s, pin) {
    for (var M = s.weights.length; M <= 3 * MAXLEN; M++) {
      var list = Core.enumerate(s, M).filter(function (L) { return pin === null || L[pin] === 1; });
      if (list.length) return list[0];
    }
    return s.weights.map(function () { return 2; });
  }

  function writeHash() {
    var h = "#" + (state.view === "poly3" && state.shape ? "poly3/" : "");
    if (state.shape) h += state.shape + "/" + state.lengths.join(",");
    else h += state.view;
    lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { location.hash = h; }
  }
  var lastHash = null;

  function readHash() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    if (!h) return false;
    var parts = h.split("/"), view = null;
    if (parts[0] === "poly3") { view = "poly3"; parts.shift(); }
    else if (viewByKey[parts[0]]) { state.view = parts[0]; state.shape = null; return true; }
    if (!parts.length || !parts[0]) { if (view) { state.view = view; state.shape = null; return true; } return false; }
    var s = shapeById[parts[0]];
    if (!s) return false;
    if (view === "poly3" && POLY3_SHAPES.indexOf(s.id) < 0) view = null;
    state.view = view || s.stratum;
    state.shape = s.id;
    var L = null;
    if (parts[1]) {
      L = parts[1].split(",").map(function (x) { return parseInt(x, 10); });
      var ok = L.length === s.weights.length && L.every(function (a) { return a >= 1 && a <= MAXLEN; });
      if (!ok) L = null;
    }
    var pin = view === "poly3" ? poly3Pin(s) : null;
    if (L && pin !== null) L[pin] = 1;
    state.lengths = L || defaultLengths(s, pin);
    return true;
  }

  /* ---------- family selector and summary ---------- */
  function renderSelector() {
    $("famsel").innerHTML = VIEWS.map(function (v) {
      return '<button type="button" role="tab" data-view="' + v.key + '" class="' + (v.key === state.view ? "on" : "") +
        '" aria-selected="' + (v.key === state.view) + '">' + subs(v.title) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("famsel").querySelectorAll("button"), function (b) {
      b.onclick = function () { selectView(b.getAttribute("data-view")); };
    });
  }

  function renderSummary() {
    var v = viewByKey[state.view], counts = [], note = "";
    for (var M = 1; M <= 10; M++) counts.push(0);
    if (v.key === "poly3") {
      v.shapeList.forEach(function (s) {
        var pin = poly3Pin(s);
        Core.enumerate(s, 10).forEach(function (L) { if (L[pin] === 1) counts[Core.sum(L) - 1]++; });
      });
      note = '<p class="small">Counted in this page from the shapes ' + POLY3_SHAPES.join(" and ") +
        " with the loop at c1 of length 1.</p>";
    } else {
      v.shapeList.forEach(function (s) { for (var M = 1; M <= 10; M++) counts[M - 1] += s.byM[String(M)]; });
    }
    var html = '<p class="famdesc"><b>' + subs(v.title) + ".</b> " + esc(v.desc) + "</p>";
    html += '<div class="scroll"><table class="counts"><caption class="small" style="caption-side:top;text-align:left">' +
      "portraits by number of marked points M</caption><tr><th>M</th>";
    for (M = 1; M <= 10; M++) html += "<th>" + M + "</th>";
    html += "</tr><tr><th>portraits</th>";
    counts.forEach(function (c) { html += "<td>" + c + "</td>"; });
    html += "</tr></table></div>";
    html += '<p class="small">' + v.shapeList.length + " shape" + (v.shapeList.length === 1 ? "" : "s") + ".</p>" + note;
    $("famsummary").innerHTML = html;
  }

  /* ---------- k/n tables (poly3, BiCrit3) ---------- */
  var KN = {
    poly3: { shapes: POLY3_SHAPES, kmax: 6, nmax: 7,
             target: function (s) { return s.weights.indexOf(2); }, pin: poly3Pin,
             who: "the simple marked critical point c2",
             expectEmpty: function () { return false; } },
    B2: { shapes: ["B2-s01", "B2-s02"], kmax: 6, nmax: 7,
          target: function () { return 0; }, pin: function () { return null; },
          who: "the marked critical point c1",
          expectEmpty: function (k) { return k === 1; } }
  };

  function knCells(cfg) {
    var cells = {};
    cfg.shapes.forEach(function (id) {
      var s = shapeById[id], r = s.weights.length, pin = cfg.pin(s), t = cfg.target(s), cur = [];
      (function rec(i) {
        if (i === r) {
          var L = cur.slice();
          if (!Core.isAllowed(s, L).ok) return;
          if (Core.canonicalLengths(s, L).join(",") !== L.join(",")) return;
          var od = Core.orbitData(Core.expand(s, L)), kn = od.crit[t];
          if (kn[0] > cfg.kmax || kn[1] > cfg.nmax) return;
          var key = kn[0] + "," + kn[1];
          (cells[key] = cells[key] || []).push({ shape: id, lengths: L, M: Core.sum(L), P: od.P });
          return;
        }
        var hi = i === pin ? 1 : TABLE_N;
        for (var a = 1; a <= hi; a++) { cur[i] = a; rec(i + 1); }
      })(0);
    });
    Object.keys(cells).forEach(function (k) { cells[k].sort(function (x, y) { return x.M - y.M; }); });
    return cells;
  }

  var knCache = {};
  function renderKN() {
    var cfg = KN[state.view];
    if (!cfg) { $("kn").innerHTML = ""; return; }
    var cells = knCache[state.view] || (knCache[state.view] = knCells(cfg));
    var unexpected = [];
    var html = '<h3>Preperiod k and period n of ' + esc(cfg.who) + "</h3>";
    html += '<div class="scroll"><table class="grid"><tr><th>k \\ n</th>';
    for (var n = 1; n <= cfg.nmax; n++) html += "<th>" + n + "</th>";
    html += "</tr>";
    for (var k = 0; k <= cfg.kmax; k++) {
      html += "<tr><th>" + k + "</th>";
      for (n = 1; n <= cfg.nmax; n++) {
        var list = cells[k + "," + n];
        var expectEmpty = cfg.expectEmpty(k, n);
        if ((!list) !== expectEmpty) unexpected.push("k=" + k + ", n=" + n + (list ? " has a portrait" : " has none"));
        if (!list) { html += '<td class="none">none</td>'; continue; }
        var c = list[0];
        var sel = state.shape === c.shape && state.lengths && state.lengths.join(",") === c.lengths.join(",");
        var tag = e83Short(e83ByKey[c.shape + "|" + c.lengths.join(",")]);
        html += '<td class="ok' + (sel ? " sel" : "") + '"><button type="button" data-shape="' + c.shape + '" data-len="' +
          c.lengths.join(",") + '" title="' + esc(c.shape + " " + vec(c.lengths) + ", M = " + c.M + ", |P| = " + c.P +
          (tag ? "; " + tag : "")) + '">' + esc(c.shape.slice(3)) + "<br>" + vec(c.lengths) +
          (list.length > 1 ? " +" + (list.length - 1) : "") + (tag ? '<span class="tag">' + esc(tag.replace("E83 ", "")) + "</span>" : "") +
          "</button></td>";
      }
      html += "</tr>";
    }
    html += "</table></div>";
    html += '<p class="small">Each filled cell opens the portrait with the smallest M (lengths searched up to ' + TABLE_N +
      " per arrow" + (state.view === "poly3" ? ", loop at c1 of length 1" : "") + ").</p>";
    if (unexpected.length) {
      html = '<div class="warn"><b>Self-check failed.</b> The table differs from the expected pattern at: ' +
        esc(unexpected.join("; ")) + ".</div>" + html;
    }
    $("kn").innerHTML = html;
    Array.prototype.forEach.call($("kn").querySelectorAll("button[data-shape]"), function (b) {
      b.onclick = function () {
        selectShape(b.getAttribute("data-shape"), b.getAttribute("data-len").split(",").map(Number), true);
      };
    });
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    var v = viewByKey[state.view];
    var byR = {};
    v.shapeList.forEach(function (s) { (byR[s.r] = byR[s.r] || []).push(s); });
    var html = "<h2>Shapes</h2>";
    if (v.key === "poly3") html += '<p class="small">The loop at c1 (the critical point of local degree 3) has length 1 in this view.</p>';
    Object.keys(byR).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
      html += '<div class="rgroup"><h3>' + r + " arrow" + (r === 1 ? "" : "s") + '</h3><div class="cards">';
      byR[r].forEach(function (s) {
        html += '<button type="button" class="card' + (state.shape === s.id ? " sel" : "") + '" data-shape="' + s.id + '">' +
          svgOf(s, null, { fixedSize: true, arrowLabels: true, aria: "reduced portrait " + s.id }) +
          '<div class="id">' + s.id + "</div>" +
          '<div class="line">' + esc(constraintsText(s)) + "</div>" +
          '<div class="line">smallest: M = ' + s.leastM + ", |P| = " + s.leastP + "</div>" +
          (s.aut > 1 ? '<div class="line">symmetries: ' + s.aut + "</div>" : "") + "</button>";
      });
      html += "</div></div>";
    });
    $("gallery").innerHTML = html;
    Array.prototype.forEach.call($("gallery").querySelectorAll(".card"), function (b) {
      b.onclick = function () { selectShape(b.getAttribute("data-shape"), null, true); };
    });
  }

  /* ---------- detail ---------- */
  function renderDetail() {
    var el = $("detail");
    if (!state.shape) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    var s = shapeById[state.shape], L = state.lengths, r = s.weights.length, pin = pinOf();
    var ev = evalVec(s, L);
    var html = "<h2>" + s.id + ' <span class="small">' + subs(viewByKey[state.view].title) + "</span></h2>";
    html += '<div class="dgrid"><div class="box"><div class="small">Reduced portrait</div>' +
      svgOf(s, null, { arrowLabels: true, vertexLabels: true, scale: 1.25, aria: "reduced portrait " + s.id }) +
      '<div class="small">' + esc(constraintsText(s)) + (s.aut > 1 ? "; symmetries: " + s.aut : "") + "</div></div>";

    html += '<div class="box"><div class="small">Lengths</div><div class="steppers">';
    for (var i = 0; i < r; i++) {
      var pinned = i === pin;
      html += '<span class="stepper' + (pinned ? " pinned" : "") + '"><b>' + letter(i) + "</b>" +
        '<button type="button" data-i="' + i + '" data-d="-1" aria-label="decrease ' + letter(i) + '"' +
        (pinned || L[i] <= 1 ? " disabled" : "") + ">−</button>" +
        '<span class="val">' + L[i] + "</span>" +
        '<button type="button" data-i="' + i + '" data-d="1" aria-label="increase ' + letter(i) + '"' +
        (pinned || L[i] >= MAXLEN ? " disabled" : "") + ">+</button>" +
        (pinned ? '<span class="small">pinned</span>' : "") + "</span>";
    }
    html += "</div>";
    html += '<div class="readout">M = ' + ev.M + ", |P| = " + (ev.allowed ? ev.P : "–") + "</div>";
    if (!ev.allowed) {
      html += '<div class="msg bad">not a portrait: the point ' + esc(ev.badLabel) + " would have incoming weight " +
        ev.badWeight + " &gt; 3</div>";
    } else if (!ev.isCanon) {
      html += '<div class="msg">same portrait as lengths <button type="button" class="linkbtn" id="tocanon">' +
        vec(ev.canon) + "</button></div>";
    }
    html += svgOf(s, L, { arrowLabels: true, vertexLabels: true, grey: !ev.allowed,
      badVertex: ev.allowed ? null : ev.badVertex, aria: "portrait " + s.id + " at lengths " + vec(L) });
    if (ev.allowed) {
      html += '<ul class="facts">';
      ev.crit.forEach(function (kn, c) {
        html += "<li>c" + (c + 1) + ": preperiod " + kn[0] + ", period " + kn[1] + "</li>";
      });
      html += "<li>M = " + ev.M + "; |P| = " + ev.P + "</li>";
      if (ev.census) html += "<li>census id " + esc(ev.census) + "</li>";
      if (ev.e83.length) ev.e83.forEach(function (e) {
        var cv = Object.prototype.hasOwnProperty.call(curveOfE83, e.n) ? curveOfE83[e.n] : null;
        html += "<li>" + esc(e83Long(e)) + (cv ? ' · <a href="curve.html#' + encodeURIComponent(cv) + "/" + e.n +
          '">open the curve viewer</a>' : "") + "</li>";
      });
      else html += "<li>no curve on file</li>";
      html += "</ul>";
    }
    html += "</div></div>";

    // list of all portraits of the shape
    html += '<h3>All portraits of this shape with M ≤ ';
    [6, 7, 8, 9].forEach(function (M) {
      html += '<button type="button" class="mbtn' + (state.listM === M ? " on" : "") + '" data-m="' + M + '">' + M + "</button> ";
    });
    html += "</h3>";
    var list = Core.enumerate(s, state.listM).filter(function (V) { return pin === null || V[pin] === 1; });
    var canonNow = ev.allowed ? ev.canon.join(",") : null;
    if (pin !== null) html += '<p class="small">Only lengths with ' + letter(pin) + " = 1 (this view).</p>";
    html += '<div class="chips">';
    if (!list.length) html += '<span class="small">none</span>';
    list.forEach(function (V) {
      var od = Core.orbitData(Core.expand(s, V)), tag = e83Short(e83ByKey[keyOf(s, V)]);
      html += '<button type="button" class="chip' + (V.join(",") === canonNow ? " sel" : "") + '" data-len="' + V.join(",") +
        '">' + vec(V) + " <span class=\"small\">M " + Core.sum(V) + ", |P| " + od.P + "</span>" +
        (tag ? ' <span class="tg">' + esc(tag) + "</span>" : "") + "</button>";
    });
    html += "</div>";

    if (r <= 2) html += lengthTable(s, pin, ev);
    el.innerHTML = html;

    Array.prototype.forEach.call(el.querySelectorAll(".stepper button"), function (b) {
      b.onclick = function () {
        var i = +b.getAttribute("data-i"), d = +b.getAttribute("data-d");
        var NL = state.lengths.slice();
        NL[i] = Math.max(1, Math.min(MAXLEN, NL[i] + d));
        state.lengths = NL;
        update(false);
      };
    });
    var tc = $("tocanon");
    if (tc) tc.onclick = function () { state.lengths = ev.canon.slice(); update(false); };
    Array.prototype.forEach.call(el.querySelectorAll(".mbtn"), function (b) {
      b.onclick = function () { state.listM = +b.getAttribute("data-m"); renderDetail(); };
    });
    Array.prototype.forEach.call(el.querySelectorAll(".chips .chip, table.grid button[data-len]"), function (b) {
      b.onclick = function () { state.lengths = b.getAttribute("data-len").split(",").map(Number); update(false); };
    });
  }

  function lengthTable(s, pin, ev) {
    var r = s.weights.length;
    var cur = state.lengths.join(",");
    var cell = function (V) {
      var off = pin !== null && V[pin] !== 1;
      var a = Core.isAllowed(s, V).ok, c = Core.canonicalLengths(s, V);
      var isC = c.join(",") === V.join(",");
      var sel = V.join(",") === cur ? " sel" : "";
      if (off) return '<td class="off' + sel + '" title="outside this view">·</td>';
      if (!a) return '<td class="na' + sel + '" title="' + vec(V) + ': not a portrait"><button type="button" data-len="' +
        V.join(",") + '">×</button></td>';
      var tag = e83Short(e83ByKey[keyOf(s, c)]);
      var M = Core.sum(V);
      if (!isC) return '<td class="dup' + sel + '" title="' + vec(V) + ": same portrait as " + vec(c) + '"><button type="button" data-len="' +
        V.join(",") + '">=' + vec(c) + "</button></td>";
      return '<td class="ok' + sel + '" title="' + esc(vec(V) + ", M = " + M + (tag ? "; " + tag : "")) +
        '"><button type="button" data-len="' + V.join(",") + '">M ' + M +
        (tag ? '<span class="tag">' + esc(tag.replace("E83 ", "")) + "</span>" : "") + "</button></td>";
    };
    var html = "<h3>Lengths table</h3>";
    var legend = '<p class="small">Hatched ×: not a portrait. Grey “=”: same portrait as another cell by a symmetry. ' +
      "Tags: E83 number and genus on file (g ? = not computed).</p>";
    if (r === 1) {
      html += '<div class="scroll"><table class="grid"><tr><th>' + letter(0) + "</th>";
      for (var a = 1; a <= TABLE_N; a++) html += "<th>" + a + "</th>";
      html += "</tr><tr><th></th>";
      for (a = 1; a <= TABLE_N; a++) html += cell([a]);
      html += "</tr></table></div>";
      return html + legend;
    }
    html += '<div class="scroll"><table class="grid"><tr><th>' + letter(0) + " \\ " + letter(1) + "</th>";
    for (var b = 1; b <= TABLE_N; b++) html += "<th>" + b + "</th>";
    html += "</tr>";
    for (a = 1; a <= TABLE_N; a++) {
      html += "<tr><th>" + a + "</th>";
      for (b = 1; b <= TABLE_N; b++) html += cell([a, b]);
      html += "</tr>";
    }
    html += "</table></div>";
    return html + legend;
  }

  /* ---------- legend, status, footer ---------- */
  function renderStatic() {
    var m = D.meta, scope = m.scope.charAt(0).toUpperCase() + m.scope.slice(1);
    $("status-text").textContent = "Combinatorial census of " + m.date + ": " + m.status + ". " + scope +
      ". These are abstract portraits: whether a cubic map realises a given portrait, and what its curve looks like, " +
      "is not decided here. Genus values are taken from earlier computations and are marked RAW (not independently checked).";
    var sym = function (inner) { return '<svg viewBox="-11 -11 22 22">' + inner + "</svg>"; };
    $("legend").innerHTML =
      "<span>" + sym('<circle r="6" fill="#2b2b2b"/>') + "filled: marked critical point</span>" +
      "<span>" + sym('<circle r="6" fill="#2b2b2b"/><circle r="8.9" fill="none" stroke="#2b2b2b" stroke-width="1.3"/>') +
      "ring: local degree 3</span>" +
      "<span>" + sym('<circle r="5.5" fill="#fff" stroke="#2b2b2b" stroke-width="1.5"/>') + "open: point where orbits join</span>" +
      "<span>" + sym('<circle r="2.6" fill="#2b2b2b"/>') + "small dot: other marked point</span>" +
      "<span>the free critical point is not drawn</span>";
    // self-check: enumerate counts against byM, M <= 9
    var mism = 0;
    D.shapes.forEach(function (s) {
      var list = Core.enumerate(s, 9), c = {};
      list.forEach(function (L) { var M = Core.sum(L); c[M] = (c[M] || 0) + 1; });
      for (var M = 1; M <= 9; M++) if ((c[M] || 0) !== s.byM[String(M)]) mism++;
    });
    $("footer").innerHTML = "Source: enumeration of " + esc(m.date) + ". Self-check on load: " + D.shapes.length +
      " shapes; counts for M ≤ 9 recomputed in the browser: " + mism + " mismatches." +
      (mism ? ' <b style="color:#9b2c1f">Mismatch: the drawings and lists on this page do not agree with the data file.</b>' : "") +
      ' Home: <a href="index.html">Cubic PCF COR atlas</a>.';
  }

  /* ---------- actions ---------- */
  function selectView(key) {
    state.view = key;
    if (state.shape) {
      var s = shapeById[state.shape];
      var keep = viewByKey[key].shapeList.indexOf(s) >= 0;
      if (!keep) { state.shape = null; state.lengths = null; }
      else if (key === "poly3") { var p = poly3Pin(s); if (state.lengths[p] !== 1) state.lengths = defaultLengths(s, p); }
    }
    update(true);
  }
  function selectShape(id, lengths, scroll) {
    var s = shapeById[id];
    if (viewByKey[state.view].shapeList.indexOf(s) < 0) state.view = s.stratum;
    state.shape = id;
    state.lengths = lengths || defaultLengths(s, pinOf());
    update(true);
    if (scroll) {
      var d = $("detail");
      if (d && d.scrollIntoView) d.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
  function update(all) {
    writeHash();
    if (all) { renderSelector(); renderSummary(); renderGallery(); }
    else {
      Array.prototype.forEach.call(document.querySelectorAll(".card"), function (c) {
        c.classList.toggle("sel", c.getAttribute("data-shape") === state.shape);
      });
    }
    renderKN();
    renderDetail();
  }

  window.addEventListener("hashchange", function () {
    if (location.hash === lastHash) return;
    if (readHash()) update(true);
  });

  renderStatic();
  readHash();
  update(true);
})();
