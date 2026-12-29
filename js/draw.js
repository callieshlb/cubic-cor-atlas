/* The "Draw a portrait" page (draw.html). Needs window.CUBIC_DATA, PortraitCore, PortraitLayout,
 * KnMenu, PortraitSVG and DrawCore (js/draw_core.js, where all the logic is); window.CUBIC_CURVES for
 * the viewer links.
 *
 * The drawing starts as the four critical points of a cubic map in a column on the left. A drag of a
 * point moves it; a critical point of local degree 2 dropped on another one merges the two into one
 * of local degree 3 (the Split button undoes it). Every point without an arrow, and the selected
 * point, shows a "+" handle: a drag of the handle draws the arrow of its point (to the point it ends
 * on, to its own point for a fixed point, to a new point when it ends in empty space); a tap on the
 * handle adds a new point next to it. A tap on a point or an arrow selects it. The critical point
 * left without an arrow is the free critical point. What lies under the pointer is found from the
 * positions (DrawCore.hitTest), not from the DOM. The drawing is kept in the page address
 * (DrawCore.encode); #<reduced id>/<lengths> loads a census portrait.
 *
 * The curve viewer of the drawn portrait opens inside this page, under the drawing: curve.html in a
 * frame, in its embedded mode (js/embed.js). It is opened by the button in the reading panel, then
 * follows the drawing until it is closed; the frame has its own address, so the address of this page
 * keeps holding the drawing. */
(function () {
  "use strict";
  var D = window.CUBIC_DATA, Core = window.PortraitCore, SVG = window.PortraitSVG, DC = window.DrawCore;
  /* merge portraits (2026-12-28): js/draw_merge.js, data/merge_draw_data.js; without them the page reads ordinary portraits only */
  var DM = window.MERGE_DRAW && window.DrawMerge ? window.DrawMerge : null, mctx = DM ? DM.context(window.MERGE_DRAW) : null;
  var DZ = window.DrawDim0 || null;   /* dimension 0 reading (2026-12-29): js/draw_dim0.js; the list is loaded only when needed */
  var $ = function (id) { return document.getElementById(id); };
  if (!D || !Core || !SVG || !DC) {
    var eb = $("errbox");
    if (eb) { eb.hidden = false; eb.textContent = "The page could not start: a data or script file did not load."; }
    return;
  }
  var esc = SVG.esc;
  var subs = function (s) { return esc(s).replace(/(rat|poly|BiCrit|Per)(\d)/g, "$1<sub>$2</sub>"); };
  var vec = function (L) { return "(" + L.join(",") + ")"; };
  var ctx = DC.context(D, window.CUBIC_CURVES);
  var pad = $("pad");

  var INK = "#2b2b2b", ACCENT = "#1f4fa3", BAD = "#b03a2e";   // as js/portrait_svg.js
  var HIT_PT = 16, HIT_AR = 9;   // reach of a point and of an arrow, in screen pixels
  var HIT_ST = 13;               // reach of the knob of a handle
  var TAP = 8;                   // a press that moves less than this is a tap
  var MERGE = 20;                // a critical point dropped this close to another one merges with it
  var MIN_SEP = 30;              // a new point is made only this far from the others
  var EDGE = 14;                 // points stay this far inside the drawing area

  var S = { model: DC.startModel(0), sel: null, target: null, undo: [], redo: [], drag: null,
            view: { x0: 0, y0: 0, w: 600, h: 420 }, G: null, R: null, M: null, lastHash: null, note: "",
            viewer: { open: false, key: null, timer: null } };

  /* ---------- view: one unit is one pixel unless the drawing does not fit ---------- */
  function padSize() {
    var r = pad.getBoundingClientRect();
    return { w: r.width > 10 ? r.width : 600, h: r.height > 10 ? r.height : 420, left: r.left, top: r.top };
  }
  function unitsPerPx() { return S.view.w / padSize().w; }
  function toModel(ev) {
    var r = padSize();
    return { x: S.view.x0 + (ev.clientX - r.left) * S.view.w / r.w, y: S.view.y0 + (ev.clientY - r.top) * S.view.h / r.h };
  }
  function contentBox() {
    var G = DC.geometry(S.model), b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    var add = function (x, y, m) {
      b.x0 = Math.min(b.x0, x - m); b.x1 = Math.max(b.x1, x + m); b.y0 = Math.min(b.y0, y - m); b.y1 = Math.max(b.y1, y + m);
    };
    S.model.pts.forEach(function (p) {
      add(p.x, p.y, 30);
      var a = G.arrows[p.id];
      if (a && a.loop) a.pts.forEach(function (q) { add(q[0], q[1], 16); });
    });
    return b;
  }
  function fitView() {
    var sz = padSize();
    if (!S.model.pts.length) { S.view = { x0: 0, y0: 0, w: sz.w, h: sz.h }; return; }
    var b = contentBox(), s = Math.min(1, sz.w / (b.x1 - b.x0), sz.h / (b.y1 - b.y0));
    // a drawing that fits where it is stays where it is (the critical points start on the left)
    if (b.x0 >= 0 && b.y0 >= 0 && b.x1 <= sz.w && b.y1 <= sz.h) { S.view = { x0: 0, y0: 0, w: sz.w, h: sz.h }; return; }
    var w = sz.w / s, h = sz.h / s;
    S.view = { x0: Math.round((b.x0 + b.x1) / 2 - w / 2), y0: Math.round((b.y0 + b.y1) / 2 - h / 2), w: w, h: h };
  }
  function viewFits() {
    var sz = padSize(), v = S.view;
    if (Math.abs(v.w / v.h - sz.w / sz.h) > 0.01) return false;
    return S.model.pts.every(function (p) {
      return p.x >= v.x0 + 4 && p.x <= v.x0 + v.w - 4 && p.y >= v.y0 + 4 && p.y <= v.y0 + v.h - 4;
    });
  }
  function clampToView(x, y) {
    var v = S.view, e = EDGE * unitsPerPx();
    return { x: Math.max(v.x0 + e, Math.min(v.x0 + v.w - e, x)), y: Math.max(v.y0 + e, Math.min(v.y0 + v.h - e, y)) };
  }
  function viewBox() {
    var v = S.view, e = EDGE * unitsPerPx();
    return { x0: v.x0 + e, y0: v.y0 + e, x1: v.x0 + v.w - e, y1: v.y0 + v.h - e };
  }
  function startModel() { return DC.startModel(padSize().h); }

  /* ---------- the drawing area ---------- */
  function num(x) { return (Math.round(x * 10) / 10).toString(); }
  function pointNo(id) {
    for (var i = 0; i < S.model.pts.length; i++) if (S.model.pts[i].id === id) return i + 1;
    return 0;
  }
  function pointLabel(p) {
    var free = S.R && S.R.free === p.id;
    return "point " + pointNo(p.id) + ", " + (p.d >= 2 ? "critical point of local degree " + p.d : "local degree 1") + ", " +
      (free ? "free" : p.to === null ? "no arrow" : p.to === p.id ? "arrow to itself" : "arrow to point " + pointNo(p.to)) +
      (S.R && S.R.bad[p.id] ? ", a check fails here" : "");
  }
  function arrowLabel(p) {
    return "arrow from point " + pointNo(p.id) + (p.to === p.id ? " to itself" : " to point " + pointNo(p.to)) + ", length " + p.len;
  }
  /* the points that show a handle: those without an arrow, and the selected point */
  function stubShown() {
    var o = {};
    S.model.pts.forEach(function (p) { if (p.to === null) o[p.id] = true; });
    if (S.sel && S.sel.kind === "point") o[S.sel.id] = true;
    return o;
  }
  function renderPad() {
    var m = S.model, G = S.G, v = S.view, k = unitsPerPx(), parts = [], dg = S.drag;
    pad.setAttribute("viewBox", num(v.x0) + " " + num(v.y0) + " " + num(v.w) + " " + num(v.h));
    if (S.R && S.R.start && !dg) {
      var hx = -Infinity, hy = 0;
      m.pts.forEach(function (p) { hx = Math.max(hx, p.x); hy += p.y / m.pts.length; });
      ["drag a + handle to draw an orbit", "drag a critical point onto another", "to merge them"].forEach(function (line, i) {
        parts.push('<text class="hint" x="' + num(hx + 54) + '" y="' + num(hy - 18 + 18 * i) + '" font-size="' + num(12.5 * k) +
          '" fill="#9a9a9a">' + line + "</text>");
      });
    }
    m.pts.forEach(function (p) {
      var a = G.arrows[p.id];
      if (!a) return;
      var sel = S.sel && S.sel.kind === "arrow" && S.sel.id === p.id, col = sel ? ACCENT : INK;
      var d = "M" + a.pts.map(function (q) { return num(q[0]) + " " + num(q[1]); }).join(" L");
      parts.push('<g class="ar' + (sel ? " sel" : "") + '" data-ar="' + p.id + '" tabindex="0" role="button" aria-label="' +
        esc(arrowLabel(p)) + '">');
      parts.push('<path d="' + d + '" fill="none" stroke="#fff" stroke-opacity="0" stroke-width="' + num(2 * HIT_AR * k) + '"/>');
      parts.push('<path class="arr" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + (sel ? 2.4 : 1.6) +
        '" stroke-linejoin="round" stroke-linecap="round"/>');
      var h = a.head, c = Math.cos(h.angle), sn = Math.sin(h.angle), HL = 7 * DC.K, HW = 3.4 * DC.K;
      var bx = h.x - HL * c, by = h.y - HL * sn;
      parts.push('<polygon class="arh" points="' + num(h.x) + "," + num(h.y) + " " + num(bx - HW * sn) + "," + num(by + HW * c) + " " +
        num(bx + HW * sn) + "," + num(by - HW * c) + '" fill="' + col + '"/>');
      if (p.len !== 1) {
        var txt = p.len + " steps", w = 6.1 * txt.length + 10;
        parts.push('<rect class="pill" x="' + num(a.mid.x - w / 2) + '" y="' + num(a.mid.y - 8.5) + '" width="' + num(w) +
          '" height="17" rx="8.5" fill="#fff" stroke="' + col + '" stroke-width="1"/>');
        parts.push('<text class="len" x="' + num(a.mid.x) + '" y="' + num(a.mid.y) + '" font-size="11" font-weight="600" text-anchor="middle" ' +
          'dominant-baseline="central" fill="' + col + '">' + esc(txt) + "</text>");
      }
      parts.push("</g>");
    });
    var stubs = stubShown();
    m.pts.forEach(function (p) {
      var kind = G.kind[p.id], sym = DC.SYM[kind], bad = !!(S.R && S.R.bad[p.id]);
      var sel = S.sel && S.sel.kind === "point" && S.sel.id === p.id;
      var target = dg && ((dg.mode === "stub" && dg.moved && dg.over && dg.over.id === p.id) || (dg.mode === "point" && dg.merge === p.id));
      var from = S.target === p.id;
      var col = bad ? BAD : INK, x = num(p.x), y = num(p.y);
      parts.push('<g class="pt' + (sel ? " sel" : "") + (bad ? " bad" : "") + '" data-pt="' + p.id + '" data-kind="' + kind +
        '" tabindex="0" role="button" aria-label="' + esc(pointLabel(p)) + '">');
      parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + num(HIT_PT * k) + '" fill="#fff" fill-opacity="0"/>');
      if (kind === "join") {
        parts.push('<circle class="sym" cx="' + x + '" cy="' + y + '" r="' + num(sym.r) + '" fill="#fff" stroke="' + col + '" stroke-width="1.8"/>');
      } else {
        parts.push('<circle class="sym" cx="' + x + '" cy="' + y + '" r="' + num(sym.r) + '" fill="' + col + '"/>');
        if (kind === "crit3") parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + num(sym.ring) + '" fill="none" stroke="' + col + '" stroke-width="1.6"/>');
      }
      if (p.d >= 2) {
        var lb = G.label[p.id], anchor = lb.ux > 0.3 ? "start" : lb.ux < -0.3 ? "end" : "middle";
        var free = S.R && S.R.free === p.id;
        parts.push('<text class="dg" x="' + num(lb.x - (anchor === "middle" ? 0 : 4 * lb.ux)) + '" y="' + num(lb.y) +
          '" font-size="12" font-weight="700" text-anchor="' + anchor + '" dominant-baseline="central" fill="' + (bad ? BAD : ACCENT) + '">' +
          p.d + (free ? " free" : "") + "</text>");
      }
      if (bad) parts.push('<circle class="badring" cx="' + x + '" cy="' + y + '" r="' + num(sym.outer + 4.5) + '" fill="none" stroke="' + BAD +
        '" stroke-width="1.6" stroke-dasharray="3 2"/>');
      if (sel || target || from) parts.push('<circle class="selring" cx="' + x + '" cy="' + y + '" r="' + num(sym.outer + 8) + '" fill="none" stroke="' + ACCENT +
        '" stroke-width="2"' + ((target || from) && !sel ? ' stroke-dasharray="4 3"' : "") + "/>");
      parts.push("</g>");
    });
    // the handles
    m.pts.forEach(function (p) {
      if (!stubs[p.id] || (dg && dg.mode === "stub" && dg.moved && dg.hit.id === p.id)) return;
      var st = G.stub[p.id], r0 = G.outer[p.id] + 3, R = 7;
      parts.push('<g class="stub" data-stub="' + p.id + '"><line x1="' + num(p.x + r0 * st.ux) + '" y1="' + num(p.y + r0 * st.uy) + '" x2="' +
        num(st.x - R * st.ux) + '" y2="' + num(st.y - R * st.uy) + '" stroke="' + ACCENT + '" stroke-width="1.6"/>' +
        '<circle cx="' + num(st.x) + '" cy="' + num(st.y) + '" r="' + R + '" fill="#fff" stroke="' + ACCENT + '" stroke-width="1.6"/>' +
        '<path d="M' + num(st.x - 3.6) + " " + num(st.y) + "H" + num(st.x + 3.6) + "M" + num(st.x) + " " + num(st.y - 3.6) + "V" + num(st.y + 3.6) +
        '" stroke="' + ACCENT + '" stroke-width="1.6" fill="none"/></g>');
      /* the orbit that goes on without end in a merge portrait */
      if (S.M && S.M.ends.indexOf(p.id) >= 0 && S.M.ends.length === 1) parts.push('<path class="tail" d="M' + num(st.x + 13 * st.ux) + " " + num(st.y + 13 * st.uy) + " L" +
        num(st.x + 37 * st.ux) + " " + num(st.y + 37 * st.uy) + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-dasharray="0.1 7" stroke-linecap="round"/>');
    });
    if (dg && dg.mode === "stub" && dg.moved && G.P[dg.hit.id]) {
      var src = G.P[dg.hit.id];
      parts.push('<line class="rubber" x1="' + num(src.x) + '" y1="' + num(src.y) + '" x2="' + num(dg.x) + '" y2="' + num(dg.y) +
        '" stroke="' + ACCENT + '" stroke-width="1.6" stroke-dasharray="5 4"/>');
    }
    pad.innerHTML = parts.join("");
  }

  /* ---------- the reading panel ---------- */
  /* a drawing in which critical orbits meet at a point without an arrow */
  function mergePanelHTML() {
    var M = S.M, h = "<h2>Reading of the drawing</h2>", nbad = M.checks.filter(function (e) { return !e.ok; }).length;
    var range = "The merge census is " + esc(mctx.meta.scope) + " (|P| counts the points with an arrow in, up to the point where the orbits meet).";
    h += '<p class="sum" id="summary">' + (M.ok ? "This drawing is a merge portrait." :
      "Not a merge portrait yet: " + nbad + " of the 4 checks " + (nbad === 1 ? "fails" : "fail") + ".") + "</p>";
    h += checksHTML(M.checks);
    if (!M.ok) return h + '<p class="small" id="range">' + range + "</p>";
    var row = M.row, red = M.red, i, nc = 0, nj = 0;
    var nm = red.weights.map(function (w) { return w > 1 ? "c" + (++nc) : "j" + (++nj); });
    if (M.inconsistent) h += '<div class="warn"><b>Self-check failed</b> (' + esc(M.inconsistent) + "). What follows may be wrong. The address of this page " +
      "holds the drawing: please report it.</div>";
    h += '<div class="fhead"><span class="id" id="pname">' + esc(row ? row.n || row.id : "merge portrait") + '</span><span class="small" id="phandle">' +
      (row ? "catalog number " + esc(row.id) + (row.also ? " = " + esc(row.also.join(" = ")) : "") : "") + "</span></div>";
    if (row) h += '<p id="where">This portrait is in the census of merge curves.</p>';
    else if (M.larger) h += '<p id="where">This merge portrait is larger than the census: it has |P| = ' + M.P + ", and the census is " + esc(mctx.meta.scope) + ".</p>";
    var MP = window.MergeCurvePortrait;
    if (MP) h += '<div class="box pic" id="gpic">' + MP.svgOf({ name: row ? row.id : "drawn", family: M.family, weights: red.weights, next: red.next, rho: red.rho },
      "merge portrait " + (row ? row.id : ""), red.lengths) + '</div><p class="small">The atlas’s drawing of this portrait; the dots stand for the orbit that goes on without end.</p>';
    h += '<ul class="facts"><li>|P| = ' + M.P + "; marked points, the critical points included: M = " + M.M + "</li>";
    if (M.trimmed) h += "<li>" + (M.trimmed === 1 ? "The last point drawn comes" : "The last " + M.trimmed + " points drawn come") +
      " after the point where the orbits meet. This adds no condition, so the portrait ends at the meeting point.</li>";
    h += '<li id="kn">the critical points meet: ' + M.times.map(function (t) {
      return (t.steps === 0 ? "" : t.steps === 1 ? "f(" : "f<sup>" + t.steps + "</sup>(") + nm[t.c] + (t.steps ? ")" : ""); }).join(" = ") + "</li>";
    M.finite.forEach(function (c) { h += "<li>" + nm[c.c] + ": preperiod " + c.pre + ", period " + c.per + "</li>"; });
    if (row && row.g !== undefined) {
      var gt = function (a) { return a.join(" and "); }, g = row.g && gt(row.g), gl = row.gl && gt(row.gl);
      h += '<li id="genus">' + (row.c ? row.c + " curves" : "one curve") + ", genus " + (g && gl && g !== gl ? g + " (" + gl + " when the critical points are told apart)" :
        g || (gl + " when the critical points are told apart; not computed otherwise")) + "</li>";
    } else if (row) h += '<li id="genus">curve and genus not computed yet</li>';
    h += "</ul>";
    var vs = drawnViewers();
    h += '<div class="actions">';
    vs.forEach(function (v, k) {
      var many = vs.length > 1 ? " of curve " + (k + 1) : "";
      if (v.frame && k === 0) h += '<button type="button" class="btn" id="open-viewer" aria-controls="viewer" aria-expanded="' + (S.viewer.open ? "true" : "false") + '">' +
        (S.viewer.open ? "go to the viewer" : "open the viewer") + many + "</button>";
      else h += '<a class="btn' + (k ? " second" : "") + '" ' + (k ? "" : 'id="open-page" ') + 'href="' + esc(v.href) + '">open the viewer' + many + "</a>";
    });
    if (!vs.length) h += '<span class="noview" id="noviewer">no viewer for this portrait yet</span>';
    h += "</div>";
    if (vs.length && vs[0].frame) h += '<p class="small" id="viewer-hint">' + (S.viewer.open ? "The viewer is open under the drawing and follows it." :
      "The viewer opens in this page, under the drawing.") + "</p>";
    if (row && !vs.length) {
      var o = (mctx.byShape[row.s] || []).filter(function (r) { return r !== row && r.v; });
      if (o.length) h += '<p class="others" id="others">Viewers of the same reduced portrait with other lengths: ' + o.map(function (r) {
        return '<a href="' + esc(r.v[0][1]) + '">' + esc(r.id) + "</a>"; }).join(" ") + "</p>";
    }
    h += '<p class="small">Curve and genus come from the ' + esc(mctx.meta.source.replace(/ \(.*$/, "")) + ". RAW: computed, not everywhere checked by a second session.</p>";
    return h + (row ? '<p class="srcids">source ids: census ' + esc(row.id) + " · reduced merge portrait " + esc(row.s) + "</p>" : "");
  }
  function checksHTML(list) {
    return '<ul class="checks">' + list.map(function (e) {
      return '<li class="' + (e.ok ? "ok" : "bad") + '" data-check="' + e.key + '"><span class="mark" aria-hidden="true">' + (e.ok ? "✓" : "✗") +
        '</span><span class="vh">' + (e.ok ? "ok: " : "fails: ") + "</span>" + esc(e.text) + "</li>";
    }).join("") + "</ul>";
  }
  function panelHTML() {
    if (S.Z) return DZ.panelHTML(S.Z, checksHTML);
    if (S.M) return mergePanelHTML();
    var R = S.R, h = "<h2>Reading of the drawing</h2>";
    var ex = DC.explain(R, ctx), nbad = ex.filter(function (e) { return !e.ok; }).length;
    var range = "The census is " + esc(D.meta.scope) + ". The marked critical points count as marked points; the free critical point does not.";
    if (R.start) {
      return h + '<p class="sum" id="summary">Nothing is drawn yet.</p>' +
        '<p id="startnote">' + esc(ex[0].text) + "</p>" +
        '<p class="small">If the map has a critical point of local degree 3, first drag two critical points together. ' +
        "Or pick a reduced portrait under “start from”.</p>" + '<p class="small" id="range">' + range + "</p>";
    }
    h += '<p class="sum" id="summary">' + (R.ok ? "This drawing is a portrait." :
      "Not a portrait yet: " + nbad + " of the 4 checks " + (nbad === 1 ? "fails" : "fail") + ".") + "</p>";
    h += checksHTML(ex);
    if (!R.ok) return h + '<p class="small" id="range">Marked points drawn so far: ' + R.drawn + ". " + range + "</p>";

    var p = R.portrait;
    if (!p.found) {
      return h + '<div class="warn">The drawing passes the four checks, but its reduced portrait was not found in the gallery’s list of ' +
        D.shapes.length + " reduced portraits. This is not expected. The address of this page holds the drawing: please report it.</div>";
    }
    var s = p.shape, L = p.lengths;
    if (p.inconsistent) {
      h += '<div class="warn"><b>Self-check failed</b> (' + esc(p.inconsistent) + "). What follows may be wrong. The address of this page " +
        "holds the drawing: please report it.</div>";
    }
    h += '<div class="fhead"><span class="id" id="pname">' + esc(p.title) + '</span><span class="small" id="phandle">' + esc(p.handle) + " · " +
      subs(p.familyName) + (p.poly3 ? " · poly<sub>3</sub>" : "") + (p.bicrit3 ? " · BiCrit<sub>3</sub>" : "") + "</span></div>";
    if (p.census) {
      h += '<p id="where">This portrait is in the census.</p>';
    } else if (!p.larger) {
      h += '<p id="where">This portrait is inside the range of the census but was not found in its list.</p>';
    } else {
      h += '<p id="where">This portrait is larger than the census: it has ' + R.M + " marked points and |P| = " + R.P + ", and the census is " +
        esc(D.meta.scope) + ". It passes the same four checks. Its reduced portrait is " + esc(Core.shapeName(s)) + " of the family " +
        subs(p.familyName) + ".</p>";
    }
    h += '<div class="box pic" id="gpic">' + SVG.svgOf(s, L, { arrowLabels: true, vertexLabels: true, degrees: "all", fibres: true,
      aria: "portrait " + p.name }) + "</div>";
    h += '<p class="small">The gallery’s drawing of this portrait. Numbers on the arrows: the local degree of the map at the point each step ' +
      "starts from (2 or 3 at a marked critical point, 1 elsewhere). Labels such as (2*,1) at a point: its fibre.</p>";
    h += '<ul class="facts"><li>marked points M = ' + R.M + "; postcritical set |P| = " + R.P + "</li>" +
      "<li>free critical point: local degree " + R.checks.family.freeDegree + " (not a marked point; the gallery does not draw it)</li>";
    p.crit.forEach(function (kn, c) { h += "<li>c" + (c + 1) + ": preperiod " + kn[0] + ", period " + kn[1] + "</li>"; });
    if (p.poly3) h += '<li id="kn">cubic polynomial (poly<sub>3</sub>): (k, n) = (' + p.poly3.k + ", " + p.poly3.n + "), the preperiod and period of " +
      esc(p.poly3.who) + "</li>";
    if (p.bicrit3) h += '<li id="kn">BiCrit<sub>3</sub>: (k, n) = (' + p.bicrit3.k + ", " + p.bicrit3.n + "), the preperiod and period of " +
      esc(p.bicrit3.who) + "</li>";
    h += "</ul>";
    h += '<div class="fib"><div><b>fibres:</b> ' + esc(p.prof.fibres) + "</div><div><b>class:</b> " + esc(p.prof.cls) + "</div></div>" +
      '<p class="small">A fibre lists the local degrees of the marked points mapping to a point, each starred, then ' +
      "unstarred 1's up to 3; the free critical value has fibre " + esc(p.prof.free) + ". The class drops every (1*,1,1) " +
      "and writes (2*,1*), (2*,1) as (2,1), (3*) as (3), (1*,1*,1*) as (1*,1*,1).<br>Computed in this page from the " +
      "portrait; the grouping into classes has not been independently checked.</p>";

    h += '<div class="actions"><a class="btn" id="open-gallery" href="' + esc(p.galleryHref) + '">open in the gallery</a>';
    if (p.viewers.length) {
      h += '<button type="button" class="btn" id="open-viewer" aria-controls="viewer" aria-expanded="' + (S.viewer.open ? "true" : "false") +
        '">' + (S.viewer.open ? "go to the viewer" : "open the viewer") + "</button>";
    } else if (p.page) h += '<a class="btn" id="open-page" href="' + esc(p.page.href) + '">open the ' + esc(p.page.button || p.page.note) + "</a>";   /* a page of its own */
    else h += '<span class="noview" id="noviewer">no viewer for this portrait yet</span>';
    h += "</div>";
    if (p.viewers.length) {
      h += '<p class="small" id="viewer-hint">' + (S.viewer.open ? "The viewer is open under the drawing and follows it." :
        "The viewer opens in this page, under the drawing: the parameter plane of the portrait’s curve and the dynamical plane of the map at the chosen parameter.") + "</p>";
    }
    if (!p.galleryExact) h += '<p class="small">The gallery offers lengths up to ' + DC.GALLERY_MAXLEN + ": the link opens the card of the reduced portrait.</p>";
    if (!p.viewers.length && p.otherViewers.length) {
      var others = p.otherViewers.slice().sort(function (a, b) {
        return Core.sum(a.lengths) - Core.sum(b.lengths) || (Core.lexLess(a.lengths, b.lengths) ? -1 : 1);
      });
      h += '<p class="others" id="others">Viewers of the same reduced portrait with other lengths: ' + others.map(function (v) {
        return '<a href="' + esc(v.href) + '">lengths ' + vec(v.lengths) + "</a>";
      }).join(" ") + "</p>";
    }
    var src = ["reduced portrait " + s.id];
    if (p.census) src.push("census " + p.census);
    p.viewers.forEach(function (v) { src.push("curve " + v.cls + ", map " + v.n); });
    h += '<p class="srcids">source ids: ' + esc(src.join(" · ")) + "</p>";
    return h;
  }
  function renderPanel() { $("reading").innerHTML = panelHTML(); }

  /* ---------- the curve viewer inside this page ---------- */
  function drawnViewers() {
    if (S.M) return S.M.ok && S.M.row && S.M.row.v ? S.M.row.v.map(function (v) {
      return { cls: v[0], n: 1, href: v[1], frame: v[1].indexOf("merge_curve.html#") === 0 };   /* the other merge curves have a page of their own */
    }) : [];
    return S.R && S.R.ok && S.R.portrait && S.R.portrait.found ? S.R.portrait.viewers : [];
  }
  function framedViewers() { var vs = drawnViewers(); return S.M && vs.length && !vs[0].frame ? [] : vs; }
  /* the frame; a one-file build of this page may give its own through window.DRAW_VIEWER_FRAME */
  function frameHTML(v, title) {
    return '<iframe id="viewer-iframe" title="' + esc(title) + '" src="' + esc(v.href.replace("#", "?embed=1#")) + '"></iframe>';
  }
  var makeFrame = typeof window.DRAW_VIEWER_FRAME === "function" ? window.DRAW_VIEWER_FRAME : frameHTML;
  function frameEl() { var box = $("viewer-frame"); return box.querySelector ? box.querySelector("iframe") : null; }
  function setText(id, t) { var el = $(id); if (el.textContent !== t) el.textContent = t; }   // unchanged text is not announced again
  function setFrame(key, html) {
    var V = S.viewer;
    if (V.timer !== null) { clearTimeout(V.timer); V.timer = null; }
    if (V.key === key) return;
    V.key = key;
    $("viewer-frame").innerHTML = html || "";
  }
  /* now = true: put the frame in at once (the reader asked for it); otherwise a quarter of a second after the
     last change, so that a run of quick changes of the drawing loads one frame, not one per step */
  function syncViewer(now) {
    var V = S.viewer, sec = $("viewer");
    sec.hidden = !V.open;
    if (!V.open) { setFrame(null); return; }
    var vs = framedViewers(), v = vs[0] || null, link = $("viewer-page");
    link.hidden = !v;
    if (!v) {
      setText("viewer-name", "");
      setText("viewer-note", S.M && S.M.ok && drawnViewers().length ? "The viewer of this merge curve is a page of its own: use the button beside the drawing." :
        !S.R.ok && !(S.M && S.M.ok) ? "The drawing is not a portrait at the moment. The viewer comes back when the drawing is a portrait that has one." :
        "There is no viewer for the drawn portrait yet. The viewer comes back when the drawing is a portrait that has one.");
      setFrame(null);
      return;
    }
    var p = S.M ? { title: S.M.row.n || S.M.row.id, name: S.M.row.id } : S.R.portrait, key = v.cls + "/" + v.n;
    link.setAttribute("href", v.href);
    setText("viewer-name", p.title);
    setText("viewer-note", "Left: the parameter plane (t) of this portrait’s curve. Right: the dynamical plane of the map at the chosen t. " +
      "Click in the left picture to choose t." +
      (vs.length > 1 ? " This portrait has " + vs.length + (S.M ? " curves" : " maps") + " with a viewer; this is the first." : ""));
    if (V.key === key) return;
    var html = makeFrame(v, "curve viewer of the portrait " + p.name);
    if (now) { setFrame(key, html); return; }
    setFrame(null);
    V.timer = setTimeout(function () { V.timer = null; setFrame(key, html); }, 250);
  }
  function openViewer() {
    if (!framedViewers().length) return;
    S.viewer.open = true;
    syncViewer(true);
    renderPanel();
    var sec = $("viewer"), head = $("viewer-title"), calm = false;
    try { calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { calm = true; }
    if (head.focus) head.focus({ preventScroll: true });
    if (sec.scrollIntoView) sec.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }
  function closeViewer() {
    S.viewer.open = false;
    syncViewer(true);
    renderPanel();
    var b = document.getElementById("open-viewer") || pad;   // the button is part of the panel, drawn anew above
    if (b.focus) b.focus();
  }

  /* ---------- toolbar ---------- */
  function selectedArrow() {
    if (!S.sel || S.sel.kind !== "arrow") return null;
    var p = DC.byId(S.model)[S.sel.id];
    return p && p.to !== null ? p : null;
  }
  function renderTools() {
    var a = selectedArrow();
    var sp = S.sel && S.sel.kind === "point" ? DC.byId(S.model)[S.sel.id] : null;
    $("undo").disabled = !S.undo.length;
    $("redo").disabled = !S.redo.length;
    $("remove").disabled = !S.sel;
    $("split").disabled = !(sp && sp.d === 3);
    $("clear").disabled = S.model.pts.length === 4 && DC.noArrows(S.model);
    $("len-minus").disabled = !a || a.len <= 1;
    $("len-plus").disabled = !a || a.len >= DC.MAXLEN;
    $("len-val").textContent = a ? String(a.len) : "–";
    $("showall").checked = DC.allLengthsOne(S.model);
    $("tidy").disabled = !(S.M && S.M.ok) && !(S.R && S.R.ok && S.R.portrait && S.R.portrait.found);
    $("len-lab").textContent = a ? "length of the selected arrow" : "length (select an arrow)";
    $("padnote").textContent = S.note;
  }

  /* ---------- state changes ---------- */
  function snapshot() { return JSON.stringify(S.model); }
  function writeHash() {
    var h = "#" + DC.encode(S.model);
    S.lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { try { location.hash = h; } catch (e2) { /* a page without an address of its own */ } }
  }
  function padHasFocus() {
    var a = document.activeElement;
    return !!a && (a === pad || (pad.contains && pad.contains(a)));
  }
  function focusSelection() {
    var node = null;
    if (S.sel && pad.querySelector) node = pad.querySelector(S.sel.kind === "point" ? '[data-pt="' + S.sel.id + '"]' : '[data-ar="' + S.sel.id + '"]');
    node = node || pad;
    S.refocus = true;
    try { node.focus({ preventScroll: true }); } catch (e) { /* no focus in this environment */ }
    S.refocus = false;
  }
  /* recompute and redraw everything; write = also store the drawing in the address */
  function refresh(write) {
    var P = DC.byId(S.model);
    if (S.sel && (!P[S.sel.id] || (S.sel.kind === "arrow" && P[S.sel.id].to === null))) S.sel = null;
    if (S.target !== null && (!P[S.target] || P[S.target].to !== null)) S.target = null;
    S.G = DC.geometry(S.model);
    S.R = DC.read(S.model, ctx);
    S.M = DM && !S.R.ok ? DM.read(S.model, S.R, mctx) : null;
    /* dimension 0 (2026-12-29, js/draw_dim0.js): only when every point has an arrow; census and merge readings untouched */
    S.Z = DZ && !S.R.ok && !(S.M && S.M.ok) ? DZ.read(S.model) : null;
    if (S.Z) { S.M = null; if (S.Z.ok) S.R.bad = {}; }
    if (S.M) S.R.bad = S.M.bad;
    if (!viewFits()) fitView();
    var had = padHasFocus();
    if (DZ) DZ.state.onload = function () { if (S.Z) renderPanel(); };
    renderPad(); renderPanel(); renderTools(); syncViewer(false);
    if (had) focusSelection();
    if (write) writeHash();
  }
  /* after a change of the drawing: before = snapshot taken before it */
  function commit(before, note) {
    if (before !== snapshot()) {
      S.undo.push(before);
      if (S.undo.length > 300) S.undo.shift();
      S.redo = [];
    }
    S.note = note || "";
    refresh(true);
  }
  function undo() {
    if (!S.undo.length) return;
    S.redo.push(snapshot());
    S.model = JSON.parse(S.undo.pop());
    S.note = "";
    refresh(true);
  }
  function redo() {
    if (!S.redo.length) return;
    S.undo.push(snapshot());
    S.model = JSON.parse(S.redo.pop());
    S.note = "";
    refresh(true);
  }
  function removeSelected() {
    if (!S.sel) return;
    var before = snapshot();
    if (S.sel.kind === "point") {
      if (DC.byId(S.model)[S.sel.id].d >= 2) {     // the four critical points stay
        S.note = "A critical point stays in the drawing. Select one of its arrows to remove the arrow; Split turns a point of local degree 3 back into two.";
        refresh(false);
        return;
      }
      DC.removePoint(S.model, S.sel.id);
    } else DC.removeArrow(S.model, S.sel.id);
    S.sel = null;
    commit(before);
  }
  function splitSelected() {
    var p = S.sel && S.sel.kind === "point" ? DC.byId(S.model)[S.sel.id] : null;
    if (!p || p.d !== 3) return;
    var before = snapshot(), sp = DC.spotNear(S.model, p.id, viewBox(), MIN_SEP * unitsPerPx(), DC.BESIDE) ||
      DC.spotNear(S.model, p.id, null, MIN_SEP * unitsPerPx(), DC.BESIDE);
    if (!sp || DC.splitPoint(S.model, p.id, sp.x, sp.y) === null) return;
    commit(before, "Split into two critical points of local degree 2. The arrows stay with the first.");
  }
  /* a new point next to point id, with the arrow of point id to it */
  function extendForward(id, before) {
    var p = DC.byId(S.model)[id];
    if (!p) return;
    if (p.to !== null) {
      S.note = "This point already has an arrow. Drag its + handle to draw another one in its place, or select the arrow and remove it.";
      refresh(false);
      return;
    }
    var sp = DC.spotNear(S.model, id, viewBox(), MIN_SEP * unitsPerPx(), DC.FORWARD), nid = sp ? DC.addPoint(S.model, sp.x, sp.y) : null;
    if (nid === null) {
      S.note = sp ? "A drawing holds at most " + DC.MAXPTS + " points." : "No room next to this point: drag the + handle to where the new point should be.";
      refresh(false);
      return;
    }
    DC.setArrow(S.model, id, nid);
    S.sel = { kind: "point", id: nid };
    commit(before);
  }
  function changeLength(d) {
    var a = selectedArrow();
    if (!a) return;
    var before = snapshot();
    DC.setLength(S.model, a.id, a.len + d);
    commit(before);
  }
  function toggleShowAll() {
    var before = snapshot(), note = "", k;
    if (DC.allLengthsOne(S.model)) {
      k = DC.foldAll(S.model);
      note = k ? k + (k === 1 ? " point" : " points") + " folded into arrow lengths." :
        "Nothing to fold: every point is a marked critical point, a point where two arrows arrive, or a point without an arrow in or out.";
    } else {
      k = DC.expandAll(S.model);
      note = k < 0 ? "Too many points to show: a drawing holds at most " + DC.MAXPTS + " points." :
        k + (k === 1 ? " point" : " points") + " added along the arrows.";
    }
    commit(before, note);
  }
  function tidyLayout() {
    var pos = S.M && S.M.ok ? DM.tidy(S.model, S.M) : S.R && S.R.ok ? DC.tidy(S.model, S.R) : null;
    if (!pos) return;
    var before = snapshot();
    pos.forEach(function (q) { DC.movePoint(S.model, q.id, q.x, q.y); });
    fitView();
    commit(before);
  }
  /* replace the drawing (start-from menu, address); undoable when asked */
  function setModel(model, note, keepUndo) {
    var before = snapshot();
    S.model = model; S.sel = null; S.drag = null;
    fitView();
    if (keepUndo) {
      if (before !== snapshot()) { S.undo.push(before); S.redo = []; }
    } else { S.undo = []; S.redo = []; }
    S.note = note || "";
    refresh(false);
  }
  function loadAddress(initial) {
    var pa = DC.parseAddress(location.hash, ctx), mr = DM ? DM.parseAddress(location.hash, mctx) : null;
    S.lastHash = location.hash;
    if (mr) { setModel(DM.fromRow(mr), "", !initial); return; }
    if (pa.kind === "empty") { setModel(startModel(), "", !initial); return; }
    if (pa.kind === "drawing") { setModel(pa.model, "", !initial); return; }
    if (pa.kind === "census") {
      setModel(DC.fromShape(pa.shape, pa.lengths), pa.given ? "" :
        "Loaded " + Core.shapeHandle(pa.shape) + " with its smallest lengths " + vec(pa.lengths) + ".", !initial);
      return;
    }
    setModel(startModel(), "The address does not hold a drawing this page can read. Starting from the four critical points.", !initial);
  }

  /* ---------- pointer ---------- */
  function capture(ev, on) {
    try { if (on) pad.setPointerCapture(ev.pointerId); else pad.releasePointerCapture(ev.pointerId); } catch (e) { /* not captured */ }
  }
  /* the critical point of local degree 2 that point id (also one) lies on, or null */
  function mergeTarget(id) {
    var P = DC.byId(S.model), p = P[id], best = null, bd = MERGE * unitsPerPx();
    if (!p || p.d !== 2) return null;
    S.model.pts.forEach(function (q) {
      var d = Math.hypot(q.x - p.x, q.y - p.y);
      if (q.id !== id && q.d === 2 && d <= bd) { bd = d; best = q.id; }
    });
    return best;
  }
  function onDown(ev) {
    if (ev.button !== undefined && ev.button !== 0) return;
    if (S.drag) return;
    var q = toModel(ev), k = unitsPerPx();
    var hit = DC.hitTest(S.model, S.G, q.x, q.y, HIT_PT * k, HIT_AR * k, HIT_ST * k, stubShown());
    var dg = { pid: ev.pointerId, cx: ev.clientX, cy: ev.clientY, hit: hit, mode: hit ? hit.kind : "none",
               moved: false, changed: false, over: null, merge: null, x: q.x, y: q.y, before: snapshot(), off: null, orig: null };
    if (dg.mode === "point") { var p = S.G.P[hit.id]; dg.off = { dx: p.x - q.x, dy: p.y - q.y }; dg.orig = { x: p.x, y: p.y }; }
    S.drag = dg;
    S.target = null;
    capture(ev, true);
    if (ev.preventDefault) ev.preventDefault();
    if (!padHasFocus()) { try { pad.focus({ preventScroll: true }); } catch (e) { /* no focus here */ } }
  }
  function onMove(ev) {
    var dg = S.drag;
    if (!dg || ev.pointerId !== dg.pid) return;
    var q = toModel(ev), k = unitsPerPx();
    if (Math.hypot(ev.clientX - dg.cx, ev.clientY - dg.cy) > TAP) dg.moved = true;
    dg.x = q.x; dg.y = q.y;
    if (!dg.moved) return;
    if (dg.mode === "point") {
      var c = clampToView(q.x + dg.off.dx, q.y + dg.off.dy);
      DC.movePoint(S.model, dg.hit.id, c.x, c.y);
      dg.changed = true;
      dg.merge = mergeTarget(dg.hit.id);
      S.G = DC.geometry(S.model);
      renderPad();
      $("padnote").textContent = dg.merge !== null ? "Release to merge the two critical points into one of local degree 3." : "";
    } else if (dg.mode === "stub") {
      dg.over = DC.hitTest(S.model, S.G, q.x, q.y, HIT_PT * k, 0);
      renderPad();
    }
  }
  function onUp(ev) {
    var dg = S.drag;
    if (!dg || ev.pointerId !== dg.pid) return;
    S.drag = null;
    capture(ev, false);
    var q = toModel(ev), k = unitsPerPx(), m = S.model, id;
    if (dg.mode === "point") {
      id = dg.hit.id;
      if (!dg.changed) { S.sel = dg.hit; S.note = ""; refresh(false); return; }   // a tap on a point: select it
      var tgt = mergeTarget(id);
      if (tgt !== null) {                   // a critical point dropped on another one: merge
        DC.mergePoints(m, id, tgt);
        S.sel = { kind: "point", id: tgt };
        commit(dg.before, "Merged into one critical point of local degree 3. Split turns it back into two.");
        return;
      }
      var P = DC.byId(m), p = P[id];
      var onTop = m.pts.some(function (o) { return o.id !== id && Math.hypot(o.x - p.x, o.y - p.y) < MERGE * k; });
      S.sel = dg.hit;
      if (onTop) {                          // nothing else merges: back to where it was
        DC.movePoint(m, id, dg.orig.x, dg.orig.y);
        S.note = "Only two critical points of local degree 2 merge. To draw an arrow to a point, drag the + handle onto it.";
        refresh(false);
        return;
      }
      commit(dg.before);
      return;
    }
    if (dg.mode === "stub") {
      var src = dg.hit.id;
      if (!dg.moved) { extendForward0(src, dg.before); return; }   // a tap on a handle: a new point next to it
      var over = DC.hitTest(m, S.G, q.x, q.y, HIT_PT * k, 0);
      if (over) {                           // onto a point (also its own): the arrow
        DC.setArrow(m, src, over.id);
        S.sel = { kind: "arrow", id: src };
        commit(dg.before);
        return;
      }
      var far = m.pts.every(function (o) { return Math.hypot(o.x - q.x, o.y - q.y) >= MIN_SEP * k; });
      if (far) {                            // into empty space: a new point and the arrow to it
        var c = clampToView(q.x, q.y);
        id = DC.addPoint(m, c.x, c.y);
        if (id === null) { S.note = "A drawing holds at most " + DC.MAXPTS + " points."; refresh(false); return; }
        DC.setArrow(m, src, id);
        S.sel = { kind: "arrow", id: src };
        commit(dg.before);
        return;
      }
      S.note = "Too close to a point for a new one: drop the handle on the point itself, or further away.";
      refresh(false);
      return;
    }
    if (dg.mode === "arrow") {
      if (!dg.moved) { S.sel = dg.hit; S.note = ""; }
      refresh(false);
      return;
    }
    if (!dg.moved) { S.sel = null; S.note = ""; }   // a tap on empty space: nothing selected
    refresh(false);
  }
  /* a tap on the handle of a point that has an arrow (it is selected) replaces nothing: the handle must be dragged */
  function extendForward0(id, before) {
    S.sel = { kind: "point", id: id };
    extendForward(id, before);
  }
  function onCancel(ev) {
    var dg = S.drag;
    if (!dg || (ev && ev.pointerId !== undefined && ev.pointerId !== dg.pid)) return;
    S.drag = null;
    if (dg.changed) S.model = JSON.parse(dg.before);
    refresh(false);
  }

  /* ---------- keyboard ---------- */
  function onKey(ev) {
    var t = ev.target || {}, tag = String(t.tagName || "").toUpperCase();
    var mod = ev.ctrlKey || ev.metaKey, key = ev.key;
    if (mod && !ev.altKey && (key === "z" || key === "Z")) { ev.preventDefault(); if (ev.shiftKey) redo(); else undo(); return; }
    if (mod && !ev.altKey && (key === "y" || key === "Y")) { ev.preventDefault(); redo(); return; }
    if (mod || ev.altKey) return;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
    if (key === "Escape") {
      if (S.drag) onCancel(null);
      else if (S.target !== null) { S.target = null; S.note = ""; refresh(false); }
      else if (S.sel) { S.sel = null; refresh(false); }
      return;
    }
    if (key === "Delete" || key === "Backspace") { if (S.sel) { ev.preventDefault(); removeSelected(); } return; }
    if ((key === "+" || key === "=") && selectedArrow()) { ev.preventDefault(); changeLength(1); return; }
    if ((key === "-" || key === "−" || key === "_") && selectedArrow()) { ev.preventDefault(); changeLength(-1); return; }
    var inPad = t === pad || (pad.contains && t.nodeType === 1 && pad.contains(t));
    if (!inPad || !S.sel || S.sel.kind !== "point") return;
    var before = snapshot(), cur = DC.byId(S.model)[S.sel.id];
    if (key === "Enter" || key === " ") {
      ev.preventDefault();
      if (S.target !== null) {              // the arrow from the point chosen with T to this one
        var from = S.target;
        S.target = null;
        DC.setArrow(S.model, from, cur.id);
        S.sel = { kind: "arrow", id: from };
        commit(before);
      } else extendForward(cur.id, before);
      return;
    }
    if (key === "l" || key === "L" || key === "t" || key === "T") {
      ev.preventDefault();
      if (cur.to !== null) {
        S.note = "This point already has an arrow. Select the arrow and remove it to draw another one.";
        refresh(false);
      } else if (key === "l" || key === "L") {
        DC.setArrow(S.model, cur.id, cur.id);
        S.sel = { kind: "arrow", id: cur.id };
        commit(before);
      } else {
        S.target = cur.id;
        S.note = "Arrow from point " + pointNo(cur.id) + ": move to the point it maps to with Tab, then press Enter. Escape cancels.";
        refresh(false);
      }
      return;
    }
    var step = (ev.shiftKey ? 1 : 8) * unitsPerPx();
    var d = key === "ArrowLeft" ? [-1, 0] : key === "ArrowRight" ? [1, 0] : key === "ArrowUp" ? [0, -1] : key === "ArrowDown" ? [0, 1] : null;
    if (!d) return;
    ev.preventDefault();
    var c = clampToView(cur.x + d[0] * step, cur.y + d[1] * step);
    DC.movePoint(S.model, cur.id, c.x, c.y);
    commit(before);
  }
  /* Tab onto a point or an arrow selects it */
  function onFocusIn(ev) {
    if (S.refocus) return;
    var t = ev.target;
    if (!t || !t.getAttribute || t === pad) return;
    var pt = t.getAttribute("data-pt"), ar = t.getAttribute("data-ar");
    var sel = pt ? { kind: "point", id: +pt } : ar ? { kind: "arrow", id: +ar } : null;
    if (!sel || S.drag) return;
    if (S.sel && S.sel.kind === sel.kind && S.sel.id === sel.id) return;
    S.sel = sel;
    refresh(false);
  }

  /* ---------- fixed parts of the page ---------- */
  function renderStatic() {
    var m = D.meta, scope = m.scope.charAt(0).toUpperCase() + m.scope.slice(1);
    $("match-text").textContent = "The page checks the drawing against the rules of the combinatorial census and looks it up there. " +
      "A match says that the drawing is that entry of the census, or, beyond the range of the census, that it passes the same rules. " +
      "Combinatorial census of " + m.date + ": " + m.status + ". " + scope +
      ". These are abstract portraits: whether a cubic map realises a given portrait, and what its curve looks like, is not decided here. " +
      "A viewer exists only for the curves posted so far. " +
      "The fibres and class shown with a match are computed in this page and have not been independently checked.";
    var sym = function (inner) { return '<svg viewBox="-13 -13 26 26" aria-hidden="true">' + inner + "</svg>"; };
    var Y = DC.SYM;
    $("legend").innerHTML =
      "<span>" + sym('<circle r="' + Y.crit2.r + '" fill="' + INK + '"/>') + "filled: critical point (its local degree, 2 or 3, is written beside it)</span>" +
      "<span>" + sym('<circle r="' + Y.crit3.r + '" fill="' + INK + '"/><circle r="' + num(Y.crit3.ring) + '" fill="none" stroke="' + INK + '" stroke-width="1.6"/>') +
      "ring: local degree 3</span>" +
      "<span>" + sym('<line x1="-11" y1="0" x2="-3" y2="0" stroke="' + ACCENT + '" stroke-width="1.6"/><circle cx="4" r="7" fill="#fff" stroke="' + ACCENT +
      '" stroke-width="1.6"/><path d="M0.4 0H7.6M4 -3.6V3.6" stroke="' + ACCENT + '" stroke-width="1.6" fill="none"/>') +
      "+ handle: drag it to draw the arrow of its point</span>" +
      "<span>“free”: the critical point left without an arrow, the free critical point (not a marked point; the gallery does not draw it)</span>" +
      "<span>" + sym('<circle r="' + num(Y.join.r) + '" fill="#fff" stroke="' + INK + '" stroke-width="1.8"/>') + "open: point where orbits join</span>" +
      "<span>" + sym('<circle r="' + num(Y.plain.r) + '" fill="' + INK + '"/>') + "small dot: other marked point</span>" +
      "<span>" + sym('<circle r="' + num(Y.plain.r) + '" fill="' + BAD + '"/><circle r="' + num(Y.plain.r + 4.5) + '" fill="none" stroke="' + BAD +
      '" stroke-width="1.6" stroke-dasharray="3 2"/>') + "red, dashed ring: a check fails at this point</span>" +
      "<span>“3 steps” on an arrow: its length, when it is not 1</span>";
    $("range-text").textContent = "Draw up to " + DC.CENSUS_M + " marked points, the marked critical points included: the census is " + m.scope +
      ". A larger portrait is still read and named by its reduced portrait.";
    // start-from menu: the reduced portraits by their gallery names
    var opts = '<option value="">a reduced portrait…</option>';
    D.families.forEach(function (f) {
      opts += '<optgroup label="' + esc(Core.familyName(f.types)) + '">';
      D.shapes.forEach(function (s) {
        if (s.stratum !== f.id) return;
        opts += '<option value="' + esc(s.id) + '">' + esc(Core.shapeName(s)) + " (" + s.r + (s.r === 1 ? " arrow" : " arrows") + ")</option>";
      });
      opts += "</optgroup>";
    });
    /* the reduced merge portraits, each at its smallest entry of the census */
    if (DM) [["A1", "(2,2,2,2)"], ["A2", "(3,2,2)"], ["B2", "(3,3)"]].forEach(function (f) {
      opts += '<optgroup label="merge, critical points ' + f[1] + '">';
      Object.keys(mctx.byShape).sort().forEach(function (k) {
        if (k.indexOf(f[0] + "-") !== 0) return;
        var r = mctx.byShape[k].slice().sort(function (a, b) { return a.N - b.N || (a.id < b.id ? -1 : 1); })[0];
        opts += '<option value="' + esc(r.id) + '">' + esc((r.n || r.id).replace(/ · g.*$/, "")) + "</option>";
      });
      opts += "</optgroup>";
    });
    $("startfrom").innerHTML = opts;
    // self-check: every reduced portrait, loaded into the editor at its smallest lengths, is read back as itself
    var mism = 0;
    D.shapes.forEach(function (s) {
      var L = DC.defaultLengths(s), R = DC.read(DC.fromShape(s, L), ctx), p = R.portrait;
      if (!R.ok || !p || !p.found || p.shape !== s || p.inconsistent || p.lengths.join(",") !== Core.canonicalLengths(s, L).join(",")) mism++;
    });
    var mbad = 0;
    if (DM) mctx.rows.forEach(function (r) {
      var mo = DM.fromRow(r), q = DM.read(mo, DC.read(mo, ctx), mctx);
      if (!q || !q.ok || q.row !== r || q.inconsistent) mbad++;
    });
    mism += mbad;
    $("footer").innerHTML = "Source: enumeration of " + esc(m.date) + ". Self-check on load: " + D.shapes.length +
      " reduced portraits" + (DM ? " and " + mctx.rows.length + " merge portraits" : "") + " loaded into the editor and read back: " + mism + " mismatches." +
      (mism ? ' <b style="color:#9b2c1f">Mismatch: this page does not read the gallery’s own portraits correctly.</b>' : "") +
      ' Home: <a href="index.html">Cubic PCF COR atlas</a>.';
  }

  /* ---------- wiring ---------- */
  $("undo").onclick = undo;
  $("redo").onclick = redo;
  $("remove").onclick = removeSelected;
  $("split").onclick = splitSelected;
  $("clear").onclick = function () { var before = snapshot(); S.model = startModel(); S.sel = null; fitView(); commit(before); };
  $("len-minus").onclick = function () { changeLength(-1); };
  $("len-plus").onclick = function () { changeLength(1); };
  $("showall").onchange = toggleShowAll;
  $("tidy").onclick = tidyLayout;
  $("startfrom").onchange = function () {
    var s = ctx.shapeById[this.value], mr = mctx && mctx.byId[this.value];
    this.value = "";
    if (mr) { setModel(DM.fromRow(mr), "Loaded the merge portrait " + mr.id + ".", true); writeHash(); return; }
    if (!s) return;
    var L = DC.defaultLengths(s);
    setModel(DC.fromShape(s, L), "Loaded " + Core.shapeHandle(s) + " with its smallest lengths " + vec(L) + ".", true);
    writeHash();
  };
  pad.addEventListener("pointerdown", onDown);
  pad.addEventListener("pointermove", onMove);
  pad.addEventListener("pointerup", onUp);
  pad.addEventListener("pointercancel", onCancel);
  pad.addEventListener("focusin", onFocusIn);
  document.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", function () {
    if (location.hash === S.lastHash) return;
    loadAddress(false);
  });
  window.addEventListener("resize", function () { if (!S.drag) { fitView(); refresh(false); } });
  /* the button "open the viewer" is redrawn with the panel: the click is caught on the panel */
  var panelEl = $("reading");
  panelEl.addEventListener("click", function (e) {
    for (var t = e.target; t && t !== panelEl; t = t.parentNode) {
      if (t.id === "open-viewer") { e.preventDefault(); openViewer(); return; }
    }
  });
  $("viewer-close").onclick = closeViewer;
  /* the framed viewer says how tall it is (js/embed.js); the frame is made that tall */
  window.addEventListener("message", function (e) {
    var f = frameEl(), h = e.data ? +e.data.atlasEmbedHeight : NaN;
    if (!f || e.source !== f.contentWindow || !(h >= 100 && h <= 20000)) return;
    f.style.height = Math.ceil(h) + "px";
  });

  renderStatic();
  loadAddress(true);
  window.DrawPage = { state: S, refresh: refresh, undo: undo, redo: redo, fitView: fitView, openViewer: openViewer, closeViewer: closeViewer };
})();
