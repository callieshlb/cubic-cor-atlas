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

  var S = 40;                 // base step
  var LAT = 1.15 * S;         // lateral band per leaf
  var RAD = { crit2: 6, crit3: 6, join: 5.5, plain: 2.6 };
  var OUTER = { crit2: 6, crit3: 9.5, join: 5.5, plain: 2.6 };   // outer radius (ring for degree 3)

  function treeLen(a) { return S * (1.6 + 0.75 * (a - 1)); }
  function cycArcLen(a) { return S * (2.2 + 0.8 * (a - 1)); }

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
    return { vertices: allVerts, curves: allCurves, bbox: bboxOf(allVerts, allCurves) };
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

  return { layout: layout, vertexLabelPos: vertexLabelPos, S: S };
});
