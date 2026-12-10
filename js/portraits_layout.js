/* Pure layout of a reduced portrait (or of the full portrait at given lengths). No DOM.
 * Browser: window.PortraitLayout. Node: module.exports.
 *
 * layout(shape, lengths, opts) -> {vertices, curves, bbox}
 *   lengths: array of arrow lengths, or null for the reduced drawing (all arrows drawn as one step).
 *   vertices: [{v, x, y, rad, kind: "crit2"|"crit3"|"join"|"plain", label, arrow}]
 *   curves:   [{arrow, from, to, pts: [[x,y],...] (from source to target), label: [x,y],
 *               heads: [{x, y, angle}] (arrowhead tips, angle in radians)}]
 *   bbox:     {x0, y0, x1, y1}
 * Each connected piece has one cycle: cycle vertices sit on a circle (a 1-cycle is a vertex on its
 * own loop), the arrows of the cycle are arcs of that circle, and the trees feeding a cycle vertex
 * grow radially outward from it, level by level, with siblings in disjoint lateral bands.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PortraitLayout = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var S0 = 40;                // base step (opts.step overrides it)
  var RAD = { crit2: 6, crit3: 6, join: 5.5, plain: 2.6 };
  var OUTER = { crit2: 6, crit3: 9.5, join: 5.5, plain: 2.6 };   // outer radius (ring for degree 3)

  function nCrit(weights) { var m = 0; while (m < weights.length && weights[m] >= 2) m++; return m; }

  function polyLength(pts) {
    var L = [0];
    for (var i = 1; i < pts.length; i++) {
      L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    return L;
  }

  /* point and tangent angle at arc length s along a polyline */
  function pointAt(pts, cum, s) {
    var total = cum[cum.length - 1];
    if (s <= 0) s = 0;
    if (s >= total) s = total;
    var i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    var seg = cum[i] - cum[i - 1] || 1e-9, t = (s - cum[i - 1]) / seg;
    var x = pts[i - 1][0] + t * (pts[i][0] - pts[i - 1][0]);
    var y = pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1]);
    return { x: x, y: y, angle: Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) };
  }

  function quad(p0, c, p1, n) {
    var pts = [];
    for (var k = 0; k <= n; k++) {
      var t = k / n, u = 1 - t;
      pts.push([u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0], u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]]);
    }
    return pts;
  }

  function layout(shape, lengths, opts) {
    opts = opts || {};
    var S = opts.step || S0;    // base step
    var LAT = 1.15 * S;         // lateral band per leaf
    var treeLen = function (a) { return S * (1.6 + 0.75 * (a - 1)); };
    var cycArcLen = function (a) { return S * (2.2 + 0.8 * (a - 1)); };
    var w = shape.weights, nx = shape.next, r = w.length, m = nCrit(w);
    var full = !!lengths;
    var len = lengths ? lengths.slice() : w.map(function () { return 1; });
    var kind = function (v) { return v < m ? (w[v] >= 3 ? "crit3" : "crit2") : "join"; };
    var label = function (v) { return v < m ? "c" + (v + 1) : "j" + (v - m + 1); };

    // components (weakly connected) via union-find
    var par = []; for (var i = 0; i < r; i++) par.push(i);
    var find = function (x) { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    for (i = 0; i < r; i++) par[find(i)] = find(nx[i]);
    var compOf = {}, comps = [];
    for (i = 0; i < r; i++) {
      var f = find(i);
      if (compOf[f] === undefined) { compOf[f] = comps.length; comps.push([]); }
      comps[compOf[f]].push(i);
    }

    var allVerts = [], allCurves = [];
    var offsetX = 0;

    comps.forEach(function (comp) {
      var pos = {}, verts = [], curves = [];
      // cycle of this component
      var x = comp[0], seen = {};
      while (!seen[x]) { seen[x] = true; x = nx[x]; }
      var cyc = [x], y = nx[x];
      while (y !== x) { cyc.push(y); y = nx[y]; }
      var onCyc = {}; cyc.forEach(function (v) { onCyc[v] = true; });
      var L = cyc.length;

      var C, R;
      var center = [0, 0], theta = {};
      if (L === 1) {
        var a1 = len[cyc[0]];
        R = full ? S * (0.42 + 0.16 * (a1 - 1)) : S * 0.42;
        theta[cyc[0]] = Math.PI / 2;  // vertex at bottom of its loop
      } else {
        var arcs = cyc.map(function (v) { return cycArcLen(len[v]); });
        C = arcs.reduce(function (s, t) { return s + t; }, 0);
        R = Math.max(C / (2 * Math.PI), S * 0.6);
        var th = Math.PI;
        for (var k = 0; k < L; k++) { theta[cyc[k]] = th; th += 2 * Math.PI * arcs[k] / C; }
      }
      cyc.forEach(function (v) { pos[v] = [center[0] + R * Math.cos(theta[v]), center[1] + R * Math.sin(theta[v])]; });

      // trees
      var children = {};
      comp.forEach(function (v) { if (!onCyc[v]) (children[nx[v]] = children[nx[v]] || []).push(v); });
      var width = {}, local = {};
      var wid = function (v) {
        if (width[v] !== undefined) return width[v];
        var ch = children[v] || [], s = 0;
        ch.forEach(function (c) { s += wid(c); });
        return (width[v] = Math.max(1, s));
      };
      var placeChildren = function (v, d, p, depth, latCenter, base) {
        var ch = children[v] || [];
        if (!ch.length) return;
        var tot = 0; ch.forEach(function (c) { tot += wid(c); });
        var start = latCenter - tot * LAT / 2;
        ch.forEach(function (c) {
          var lc = start + wid(c) * LAT / 2;
          start += wid(c) * LAT;
          var dep = depth + treeLen(len[c]);
          pos[c] = [base[0] + d[0] * dep + p[0] * lc, base[1] + d[1] * dep + p[1] * lc];
          local[c] = { lat: lc, dep: dep, d: d, p: p, base: base };
          placeChildren(c, d, p, dep, lc, base);
        });
      };
      cyc.forEach(function (v) {
        var d = [Math.cos(theta[v]), Math.sin(theta[v])], p = [-d[1], d[0]];
        local[v] = { lat: 0, dep: 0, d: d, p: p, base: pos[v] };
        // keep children of a cycle vertex off the cycle: single-child trees stay radial
        placeChildren(v, d, p, 0, 0, pos[v]);
      });

      // curves
      comp.forEach(function (v) {
        var t = nx[v], pts, lab, labSide;
        if (onCyc[v]) {
          var t0 = theta[v], t1 = L === 1 ? t0 + 2 * Math.PI : theta[t];
          if (t1 <= t0) t1 += 2 * Math.PI;
          var cx = center[0], cy = center[1];
          if (L === 1) { cx = pos[v][0] - R * Math.cos(t0); cy = pos[v][1] - R * Math.sin(t0); }
          var n = Math.max(24, Math.ceil(R * (t1 - t0) / 3));
          pts = [];
          for (var k = 0; k <= n; k++) {
            var tt = t0 + (t1 - t0) * k / n;
            pts.push([cx + R * Math.cos(tt), cy + R * Math.sin(tt)]);
          }
          var tm = (t0 + t1) / 2;
          lab = [cx + (R + 11) * Math.cos(tm), cy + (R + 11) * Math.sin(tm)];
        } else {
          // tree arrow: leave the child along the depth axis inside its own lateral band, then
          // turn into the parent (C1-smooth: straight piece + quadratic piece).
          var lcv = local[v], lp = local[t], fr = lcv;
          var toXY = function (lat, dep) {
            return [fr.base[0] + fr.d[0] * dep + fr.p[0] * lat, fr.base[1] + fr.d[1] * dep + fr.p[1] * lat];
          };
          var h = Math.min(lcv.dep - lp.dep, treeLen(1)) * 0.9;
          pts = [];
          var straightTo = lp.dep + h, nS = 12;
          for (var k2 = 0; k2 <= nS; k2++) {
            var dd = lcv.dep + (straightTo - lcv.dep) * k2 / nS;
            pts.push(toXY(lcv.lat, dd));
          }
          var q = quad(toXY(lcv.lat, straightTo), toXY(lcv.lat, lp.dep + 0.2 * h), toXY(lp.lat, lp.dep), 24);
          pts = pts.concat(q.slice(1));
          var cumL = polyLength(pts), midP = pointAt(pts, cumL, cumL[cumL.length - 1] / 2);
          var side = lcv.lat > lp.lat + 1e-6 ? 1 : (lcv.lat < lp.lat - 1e-6 ? -1 : 1);
          var nrm = [-Math.sin(midP.angle), Math.cos(midP.angle)];
          if (nrm[0] * fr.p[0] * side + nrm[1] * fr.p[1] * side < 0) nrm = [-nrm[0], -nrm[1]];
          lab = [midP.x + nrm[0] * 11, midP.y + nrm[1] * 11];
        }
        curves.push({ arrow: v, from: v, to: t, pts: pts, label: lab });
      });

      comp.forEach(function (v) {
        verts.push({ v: v, x: pos[v][0], y: pos[v][1], rad: RAD[kind(v)], outer: OUTER[kind(v)],
                     kind: kind(v), label: label(v), arrow: null });
      });

      // plain points and arrowheads
      var plainBase = r;
      curves.forEach(function (cv) {
        var a = full ? len[cv.arrow] : 1;
        var cum = polyLength(cv.pts), tot = cum[cum.length - 1];
        cv.heads = [];
        for (var s = 1; s <= a; s++) {
          var endOuter = s === a ? OUTER[kind(cv.to)] : OUTER.plain;
          var hp = pointAt(cv.pts, cum, tot * s / a - endOuter - 1.2);
          cv.heads.push({ x: hp.x, y: hp.y, angle: hp.angle });
          if (s < a) {
            var dp = pointAt(cv.pts, cum, tot * s / a);
            verts.push({ v: null, x: dp.x, y: dp.y, rad: RAD.plain, outer: OUTER.plain, kind: "plain",
                         label: "", arrow: cv.arrow, step: s });
          }
        }
      });
      void plainBase;

      // bounding box of the piece
      var bb = bboxOf(verts, curves);
      var dxShift = offsetX - bb.x0, dyShift = -(bb.y0 + bb.y1) / 2;
      verts.forEach(function (q) { q.x += dxShift; q.y += dyShift; });
      curves.forEach(function (cv) {
        cv.pts = cv.pts.map(function (q) { return [q[0] + dxShift, q[1] + dyShift]; });
        cv.label = [cv.label[0] + dxShift, cv.label[1] + dyShift];
        cv.heads.forEach(function (h) { h.x += dxShift; h.y += dyShift; });
      });
      offsetX += (bb.x1 - bb.x0) + S * 0.9;
      allVerts = allVerts.concat(verts);
      allCurves = allCurves.concat(curves);
    });

    // plain vertices get ids after the essential ones, in arrow order
    var nextId = r;
    allCurves.slice().sort(function (p, q) { return p.arrow - q.arrow; }).forEach(function (cv) {
      allVerts.forEach(function (q) { if (q.kind === "plain" && q.arrow === cv.arrow) q.v = nextId++; });
    });
    allVerts.sort(function (p, q) { return p.v - q.v; });
    return { vertices: allVerts, curves: allCurves, bbox: bboxOf(allVerts, allCurves), step: S };
  }

  function bboxOf(verts, curves) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    var add = function (x, y, pad) {
      if (x - pad < x0) x0 = x - pad; if (x + pad > x1) x1 = x + pad;
      if (y - pad < y0) y0 = y - pad; if (y + pad > y1) y1 = y + pad;
    };
    verts.forEach(function (q) { add(q.x, q.y, q.outer + 10); });
    curves.forEach(function (cv) {
      cv.pts.forEach(function (q) { add(q[0], q[1], 3); });
      add(cv.label[0], cv.label[1], 9);
    });
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }

  /* Position for the text label of vertex q: of 8 directions, the one farthest from arrows,
   * arrow letters and other vertices. */
  function vertexLabelPos(lay, q) {
    var best = null, bestD = -Infinity, dist = q.outer + 9;
    for (var k = 0; k < 8; k++) {
      var ang = -Math.PI / 4 + k * Math.PI / 4;
      var x = q.x + dist * Math.cos(ang), y = q.y + dist * Math.sin(ang), dm = Infinity;
      lay.curves.forEach(function (cv) {
        for (var i = 0; i < cv.pts.length; i += 2) dm = Math.min(dm, Math.hypot(cv.pts[i][0] - x, cv.pts[i][1] - y));
        dm = Math.min(dm, Math.hypot(cv.label[0] - x, cv.label[1] - y) - 4);
      });
      lay.vertices.forEach(function (o) { if (o !== q) dm = Math.min(dm, Math.hypot(o.x - x, o.y - y) - o.outer); });
      if (dm > bestD + 0.5) { bestD = dm; best = [x, y]; }
    }
    return best;
  }

  /* ---------- labels ----------
   * Boxes are {cx, cy, w, h} (centre and size). Text sizes are estimates from per-character widths
   * (a browser's font can differ by a few per cent; the boxes carry 1 px of slack on each side). */
  var CHARW = { "(": 0.34, ")": 0.34, ",": 0.3, "*": 0.5, " ": 0.3, "1": 0.56, "2": 0.56, "3": 0.56,
                "4": 0.56, "5": 0.56, "6": 0.56, "7": 0.56, "8": 0.56, "9": 0.56, "0": 0.56 };
  function textBox(text, size) {
    var w = 0;
    for (var i = 0; i < text.length; i++) w += (CHARW[text.charAt(i)] || 0.62) * size;
    return { w: w + 2, h: size * 1.15 + 2 };
  }
  /* signed distances: negative = overlap (depth) */
  function rectPointDist(b, x, y) {
    var dx = Math.abs(x - b.cx) - b.w / 2, dy = Math.abs(y - b.cy) - b.h / 2;
    if (dx <= 0 && dy <= 0) return Math.max(dx, dy);
    return Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  }
  function rectRectDist(a, b) {
    var dx = Math.abs(a.cx - b.cx) - (a.w + b.w) / 2, dy = Math.abs(a.cy - b.cy) - (a.h + b.h) / 2;
    if (dx <= 0 && dy <= 0) return Math.max(dx, dy);
    return Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  }
  function segPointDist(x0, y0, x1, y1, px, py) {
    var vx = x1 - x0, vy = y1 - y0, L2 = vx * vx + vy * vy;
    var t = L2 > 0 ? ((px - x0) * vx + (py - y0) * vy) / L2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(x0 + t * vx - px, y0 + t * vy - py);
  }
  /* distance from a box to a segment; -1 when they meet */
  function rectSegDist(b, x0, y0, x1, y1) {
    var xl = b.cx - b.w / 2, xr = b.cx + b.w / 2, yt = b.cy - b.h / 2, yb = b.cy + b.h / 2;
    // Liang-Barsky clip: does the segment enter the box?
    var t0 = 0, t1 = 1, dx = x1 - x0, dy = y1 - y0, p = [-dx, dx, -dy, dy], q = [x0 - xl, xr - x0, y0 - yt, yb - y0], hit = true;
    for (var k = 0; k < 4 && hit; k++) {
      if (p[k] === 0) { if (q[k] < 0) hit = false; }
      else {
        var r = q[k] / p[k];
        if (p[k] < 0) { if (r > t1) hit = false; else if (r > t0) t0 = r; }
        else { if (r < t0) hit = false; else if (r < t1) t1 = r; }
      }
    }
    if (hit) return -1;
    var d = Math.min(rectPointDist(b, x0, y0), rectPointDist(b, x1, y1));
    [[xl, yt], [xr, yt], [xl, yb], [xr, yb]].forEach(function (c) { d = Math.min(d, segPointDist(x0, y0, x1, y1, c[0], c[1])); });
    return d;
  }

  /* Places the text labels of a drawing so that no label covers a vertex or another label, and,
   * where possible, no arrow. Greedy, in this order: arrow letters, vertex names, local degrees on
   * the steps of the arrows, fibres.
   *   opts.letters       true: letter a, b, ... on every arrow
   *   opts.vertexLabels  true: names c1, j1 of the essential points
   *   opts.degrees       "all": on every step the local degree of the map at the step's source
   *                      (the source is a marked critical point (2 or 3) or a point of degree 1);
   *                      "crit": only the 2's and 3's; otherwise none
   *   opts.fibres        {vertex id: text} (vertex ids as in layout: essential 0..r-1, then the plain
   *                      points in arrow order, the numbering of PortraitCore.expand)
   * Returns {labels: [{kind: "letter"|"vertex"|"degree"|"fibre", text, x, y, size, box, arrow, v,
   *          deg}], bbox, overlaps (labels that could only be placed on a vertex or a label)}. */
  var FONT = { letter: 13, vertex: 12, degree: 10, fibre: 9 };
  var PAD = 1.5;
  function annotate(lay, shape, lengths, opts) {
    opts = opts || {};
    var w = shape.weights, labels = [], overlaps = 0;
    var segs = [];
    lay.curves.forEach(function (cv) {
      for (var i = 1; i < cv.pts.length; i++) segs.push([cv.pts[i - 1][0], cv.pts[i - 1][1], cv.pts[i][0], cv.pts[i][1]]);
    });
    var heads = [];
    lay.curves.forEach(function (cv) {
      cv.heads.forEach(function (h) { heads.push([h.x - 3.5 * Math.cos(h.angle), h.y - 3.5 * Math.sin(h.angle)]); });
    });
    function clearance(b) {
      var hard = Infinity, soft = Infinity;
      lay.vertices.forEach(function (q) { hard = Math.min(hard, rectPointDist(b, q.x, q.y) - q.outer); });
      labels.forEach(function (l) { hard = Math.min(hard, rectRectDist(b, l.box)); });
      var reach = b.w + b.h + 10;
      segs.forEach(function (sg) {
        if (Math.min(sg[0], sg[2]) > b.cx + reach || Math.max(sg[0], sg[2]) < b.cx - reach ||
            Math.min(sg[1], sg[3]) > b.cy + reach || Math.max(sg[1], sg[3]) < b.cy - reach) return;
        soft = Math.min(soft, rectSegDist(b, sg[0], sg[1], sg[2], sg[3]) - 0.8);
      });
      heads.forEach(function (h) { soft = Math.min(soft, rectPointDist(b, h[0], h[1]) - 4); });
      return { hard: hard, soft: soft };
    }
    /* cands: preferred positions; more(): further positions, tried only when no preferred one is
     * clear of vertices and labels */
    function place(item, cands, more) {
      var tb = item.tb || textBox(item.text, item.size);
      var first = null, good = null, goodS = -Infinity, fb = null, fbS = -Infinity;
      for (var k = 0; k < cands.length; k++) {
        if (k === cands.length - 1 && more && !good) { cands = cands.concat(more()); more = null; }
        var b = { cx: cands[k][0], cy: cands[k][1], w: tb.w, h: tb.h };
        var c = clearance(b);
        if (c.hard >= PAD && c.soft >= PAD) { first = b; break; }
        var sc = Math.min(c.hard, c.soft);
        if (c.hard >= PAD && sc > goodS) { goodS = sc; good = b; }
        if (c.hard > fbS) { fbS = c.hard; fb = b; }
      }
      var box = first || good || fb;
      if (!first && !good) overlaps++;
      delete item.tb;
      item.box = box;
      item.x = box.cx; item.y = box.cy - (item.dy || 0);
      labels.push(item);
    }
    // candidates at the side of a polyline, at arc-length fractions fr of the stretch [s0, s1]
    function alongCands(cv, s0, s1, fr, gaps, tb) {
      var cum = polyLength(cv.pts), out = [];
      fr.forEach(function (f) {
        var pt = pointAt(cv.pts, cum, s0 + (s1 - s0) * f), nx = -Math.sin(pt.angle), ny = Math.cos(pt.angle);
        gaps.forEach(function (g) {
          [1, -1].forEach(function (sd) {
            var off = g + Math.abs(nx) * tb.w / 2 + Math.abs(ny) * tb.h / 2;
            out.push([pt.x + sd * nx * off, pt.y + sd * ny * off]);
          });
        });
      });
      return out;
    }
    // candidates around a point of radius R: 16 directions, rings at the given gaps
    function aroundCands(x, y, R, gaps, tb) {
      var out = [];
      gaps.forEach(function (g) {
        for (var k = 0; k < 16; k++) {
          var a = -Math.PI / 2 + k * Math.PI / 8, dx = Math.cos(a), dy = Math.sin(a);
          var off = R + g + Math.abs(dx) * tb.w / 2 + Math.abs(dy) * tb.h / 2;
          out.push([x + dx * off, y + dy * off]);
        }
      });
      return out;
    }
    var full = !!lengths;
    var byArrow = {};
    lay.curves.forEach(function (cv) { byArrow[cv.arrow] = cv; });
    if (opts.letters) {
      lay.curves.slice().sort(function (p, q) { return p.arrow - q.arrow; }).forEach(function (cv) {
        var item = { kind: "letter", text: String.fromCharCode(97 + cv.arrow), size: FONT.letter, arrow: cv.arrow };
        var tb = textBox(item.text, item.size), tot = polyLength(cv.pts);
        tot = tot[tot.length - 1];
        place(item, [cv.label].concat(alongCands(cv, 0, tot, [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8], [4, 9, 15], tb)),
          function () { return alongCands(cv, 0, tot, [0.45, 0.55, 0.35, 0.65, 0.25, 0.75, 0.15, 0.85, 0.1, 0.9], [2, 6, 12, 20, 28], tb); });
      });
    }
    if (opts.vertexLabels) {
      lay.vertices.forEach(function (q) {
        if (q.kind === "plain") return;
        // "c1": letter at 12 px, digit at 9 px lowered by 3 px
        // box centre 1.5 px below the text anchor (item.dy)
        var tb = { w: 0.55 * 12 + 0.56 * 9 + 2, h: 12 * 1.15 + 5 };
        var item = { kind: "vertex", text: q.label, size: FONT.vertex, v: q.v, dy: 1.5, tb: tb };
        place(item, aroundCands(q.x, q.y, q.outer, [3, 7, 12, 18], tb),
          function () { return aroundCands(q.x, q.y, q.outer, [25, 33, 42], tb); });
      });
    }
    if (opts.degrees === "all" || opts.degrees === "crit") {
      lay.curves.slice().sort(function (p, q) { return p.arrow - q.arrow; }).forEach(function (cv) {
        var a = full ? lengths[cv.arrow] : 1, cum = polyLength(cv.pts), tot = cum[cum.length - 1];
        for (var st = 1; st <= a; st++) {
          var deg = st === 1 ? w[cv.arrow] : 1;
          if (opts.degrees === "crit" && deg < 2) continue;
          var item = { kind: "degree", text: String(deg), size: FONT.degree, arrow: cv.arrow, step: st, deg: deg };
          var tb = textBox(item.text, item.size);
          var s0 = tot * (st - 1) / a, s1 = tot * st / a;
          place(item, alongCands(cv, s0, s1, [0.5, 0.38, 0.62, 0.27, 0.73, 0.18, 0.82], [2.5, 6, 10], tb),
            (function (cv, s0, s1, tb) {
              return function () { return alongCands(cv, s0, s1, [0.44, 0.56, 0.33, 0.67, 0.22, 0.78, 0.12, 0.88], [1.5, 4, 8, 14, 20], tb); };
            })(cv, s0, s1, tb));
        }
      });
    }
    if (opts.fibres) {
      lay.vertices.forEach(function (q) {
        var t = opts.fibres[q.v];
        if (!t) return;
        var item = { kind: "fibre", text: t, size: FONT.fibre, v: q.v };
        var tb = textBox(t, FONT.fibre);
        place(item, aroundCands(q.x, q.y, q.outer, [2, 5, 9, 14, 20], tb),
          function () { return aroundCands(q.x, q.y, q.outer, [1, 3.5, 7, 11.5, 17, 24, 31, 39], tb).map(function (c, i) {
            // rotate the extra ring by half a step so that it adds new directions
            var a = Math.atan2(c[1] - q.y, c[0] - q.x) + Math.PI / 16, d = Math.hypot(c[0] - q.x, c[1] - q.y);
            return [q.x + d * Math.cos(a), q.y + d * Math.sin(a)];
          }); });
      });
    }
    var bb = { x0: lay.bbox.x0, y0: lay.bbox.y0, x1: lay.bbox.x1, y1: lay.bbox.y1 };
    labels.forEach(function (l) {
      var b = l.box;
      bb.x0 = Math.min(bb.x0, b.cx - b.w / 2 - 2); bb.x1 = Math.max(bb.x1, b.cx + b.w / 2 + 2);
      bb.y0 = Math.min(bb.y0, b.cy - b.h / 2 - 2); bb.y1 = Math.max(bb.y1, b.cy + b.h / 2 + 2);
    });
    return { labels: labels, bbox: bb, overlaps: overlaps };
  }

  return { layout: layout, vertexLabelPos: vertexLabelPos, annotate: annotate, textBox: textBox,
           rectPointDist: rectPointDist, rectRectDist: rectRectDist, rectSegDist: rectSegDist, S: S0 };
});
