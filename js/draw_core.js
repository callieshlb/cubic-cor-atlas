/* Pure logic of the "Draw a portrait" page (draw.html, js/draw.js). No DOM.
 * Browser: window.DrawCore (needs PortraitCore, PortraitLayout, KnMenu). Node: module.exports.
 *
 * A drawing is {pts: [{id, x, y, d, to, len}], nextId}: points with integer positions, a local degree
 * d in {1, 2, 3}, at most one arrow out (to = id of the target, or null) and a length len >= 1 on that
 * arrow. An arrow of length L stands for L steps through L - 1 further points of local degree 1.
 * The critical points (d = 2 or 3) of a drawing count four with multiplicity (the sum of d - 1 is 4):
 * a drawing starts as four critical points of local degree 2 (startModel); two of them can be merged
 * into one of local degree 3 (mergePoints) and split again (splitPoint). The critical point left
 * without an arrow in or out is the free critical point; it is not a point of the portrait.
 *
 * read(drawing, context) checks the drawing against the definition of the census
 * (enum/REGISTRATION.md, section 1: "A cubic rational map has four critical points counted with
 * multiplicity. One critical point is free and is NOT a vertex. The others are marked.") and, when it
 * is a portrait, finds its reduced portrait and its length vector with the census's convention:
 *   - a portrait is a map tau on the marked points, weights = local degrees, such that every point of
 *     local degree 1 lies on the forward orbit of a marked critical point (local degree 2 or 3), the
 *     marked local degrees are (2,2,2), (3,2), (2,2) or (3) (then the free critical point has local
 *     degree 2, 2, 3, 3), and rule (W) holds: the local degrees of the points mapping to any point
 *     add up to at most 3;
 *   - a point is essential if it is a marked critical point or has at least two preimages; the reduced
 *     portrait is the map "next essential point" on the essential points, with the number of steps as
 *     length; essential points are ordered by local degree (3, 2, then 1) and the labelling is the one
 *     in which (weights, next) is an entry of the list of reduced portraits (the lexicographically
 *     least "next" over weight-preserving relabellings); the length vector is the lexicographically
 *     least one over the symmetries of the reduced portrait (PortraitCore.canonicalLengths).
 * Nothing here decides whether a cubic map realises a portrait. */
(function (root, factory) {
  var isNode = typeof module === "object" && module.exports;
  var api = isNode
    ? factory(require("./portraits_core.js"), require("./portraits_layout.js"), require("./kn_menu.js"))
    : factory(root.PortraitCore, root.PortraitLayout, root.KnMenu);
  if (isNode) module.exports = api;
  else root.DrawCore = api;
})(typeof self !== "undefined" ? self : this, function (Core, Lay, KM) {
  "use strict";

  var MAXPTS = 200;        // most points in a drawing
  var MAXLEN = 99;         // longest arrow
  var COORD = 99999;       // positions are integers in [-COORD, COORD]
  var CENSUS_M = 6;        // the census holds every portrait with at most 6 marked points ...
  var CENSUS_P = 5;        // ... or with |P| at most 5 (enum/REGISTRATION.md, Amendment 1, item 3)
  var GALLERY_MAXLEN = 12; // longest length the gallery reads from an address (MAXLEN in js/portraits.js)
  var STEP = 62;           // base step of the automatic layout (PortraitLayout uses 40 in the gallery)

  /* symbols: the gallery's (js/portraits_layout.js RAD, OUTER), 1.3 times larger */
  var K = 1.3;
  var SYM = {
    crit2: { r: 6 * K, outer: 6 * K },
    crit3: { r: 6 * K, outer: 9.5 * K, ring: 8.9 * K },
    join: { r: 5.5 * K, outer: 5.5 * K },
    plain: { r: 2.6 * K, outer: 2.6 * K }
  };

  /* ---------- the drawing ---------- */
  function emptyModel() { return { pts: [], nextId: 1 }; }
  /* where every drawing starts: the four critical points of a cubic map, each of local degree 2, in a
   * column on the left of a drawing area of height h */
  var START_X = 70;
  function startModel(h) {
    h = h > 0 ? h : 460;
    var dy = Math.max(60, Math.min(100, (h - 90) / 3)), y0 = Math.max(40, (h - 3 * dy) / 2), m = emptyModel();
    for (var i = 0; i < 4; i++) m.pts.push({ id: m.nextId++, x: START_X, y: coord(y0 + i * dy), d: 2, to: null, len: 1 });
    return m;
  }
  /* critical points counted with multiplicity: the sum of d - 1 (4 for a cubic map) */
  function critTotal(m) { var t = 0; m.pts.forEach(function (p) { t += p.d - 1; }); return t; }
  function noArrows(m) { return m.pts.every(function (p) { return p.to === null; }); }
  function clone(m) {
    return { pts: m.pts.map(function (p) { return { id: p.id, x: p.x, y: p.y, d: p.d, to: p.to, len: p.len }; }),
             nextId: m.nextId };
  }
  function byId(m) { var o = {}; m.pts.forEach(function (p) { o[p.id] = p; }); return o; }
  function coord(v) { v = Math.round(v) || 0; return v > COORD ? COORD : v < -COORD ? -COORD : v; }   // "|| 0": no NaN, no -0
  /* the same drawing with ids 1..n in the order of the points */
  function normalise(m) {
    var ix = {};
    m.pts.forEach(function (p, i) { ix[p.id] = i + 1; });
    return { pts: m.pts.map(function (p) {
      return { id: ix[p.id], x: p.x, y: p.y, d: p.d, to: p.to === null ? null : ix[p.to], len: p.len };
    }), nextId: m.pts.length + 1 };
  }
  function addPoint(m, x, y) {
    if (m.pts.length >= MAXPTS) return null;
    var p = { id: m.nextId++, x: coord(x), y: coord(y), d: 1, to: null, len: 1 };
    m.pts.push(p);
    return p.id;
  }
  /* one arrow out per point: a new arrow replaces the old one (length 1); the same arrow again changes nothing */
  function setArrow(m, from, to) {
    var P = byId(m), p = P[from];
    if (!p || !P[to]) return false;
    if (p.to !== to) { p.to = to; p.len = 1; }
    return true;
  }
  function removeArrow(m, from) {
    var p = byId(m)[from];
    if (!p || p.to === null) return false;
    p.to = null; p.len = 1;
    return true;
  }
  /* removes the point and every arrow into or out of it */
  function removePoint(m, id) {
    var k = -1;
    m.pts.forEach(function (p, i) { if (p.id === id) k = i; });
    if (k < 0) return false;
    m.pts.splice(k, 1);
    m.pts.forEach(function (p) { if (p.to === id) { p.to = null; p.len = 1; } });
    return true;
  }
  /* Two critical points of local degree 2 become one of local degree 3: point a goes into point b.
   * The arrows into a now arrive at b. b keeps its own arrow out; when it has none it takes a's. */
  function mergePoints(m, a, b) {
    var P = byId(m), pa = P[a], pb = P[b];
    if (!pa || !pb || a === b || pa.d !== 2 || pb.d !== 2) return false;
    if (pb.to === null && pa.to !== null) { pb.to = pa.to; pb.len = pa.len; }
    pb.d = 3;
    m.pts.splice(m.pts.indexOf(pa), 1);
    m.pts.forEach(function (p) { if (p.to === a) p.to = b; });
    return true;
  }
  /* The way back: a critical point of local degree 3 becomes one of local degree 2, which keeps the
   * arrows, and a new critical point of local degree 2 at (x, y) without arrows. Returns its id. */
  function splitPoint(m, id, x, y) {
    var p = byId(m)[id];
    if (!p || p.d !== 3 || m.pts.length >= MAXPTS) return null;
    p.d = 2;
    var q = { id: m.nextId++, x: coord(x), y: coord(y), d: 2, to: null, len: 1 };
    m.pts.push(q);
    return q.id;
  }
  /* a free place for a new point next to point id: the first of the directions `angles` (degrees,
   * 0 = to the right, 90 = down) and distances that lies inside box {x0, y0, x1, y1} and at least
   * sep from every point; null when there is none */
  var FORWARD = [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180];
  var BESIDE = [90, -90, 180, 135, -135, 45, -45, 0];
  function spotNear(m, id, box, sep, angles) {
    var p = byId(m)[id];
    if (!p) return null;
    angles = angles || FORWARD;
    var dists = [STEP, 1.5 * STEP, 0.75 * STEP, 2 * STEP, 2.5 * STEP];
    for (var i = 0; i < dists.length; i++) {
      for (var j = 0; j < angles.length; j++) {
        var a = angles[j] * Math.PI / 180, x = coord(p.x + dists[i] * Math.cos(a)), y = coord(p.y + dists[i] * Math.sin(a));
        if (box && (x < box.x0 || x > box.x1 || y < box.y0 || y > box.y1)) continue;
        if (m.pts.every(function (q) { return Math.hypot(q.x - x, q.y - y) >= sep; })) return { x: x, y: y };
      }
    }
    return null;
  }
  function setLength(m, id, len) {
    var p = byId(m)[id];
    if (!p || p.to === null) return false;
    len = Math.max(1, Math.min(MAXLEN, Math.round(len)));
    if (p.len === len) return false;
    p.len = len;
    return true;
  }
  function movePoint(m, id, x, y) {
    var p = byId(m)[id];
    if (!p) return false;
    p.x = coord(x); p.y = coord(y);
    return true;
  }
  function allLengthsOne(m) { return m.pts.every(function (p) { return p.len === 1; }); }

  /* ---------- geometry of the editor's picture ---------- */
  function indegrees(m) {
    var c = {};
    m.pts.forEach(function (p) { c[p.id] = 0; });
    m.pts.forEach(function (p) { if (p.to !== null) c[p.to]++; });
    return c;
  }
  /* the gallery's symbols: filled = marked critical point, ring = local degree 3, open = two or more
   * arrows arrive, small dot = any other point */
  function kindOf(p, indeg) { return p.d >= 3 ? "crit3" : p.d === 2 ? "crit2" : indeg >= 2 ? "join" : "plain"; }

  function cumLen(pts) {
    var L = [0];
    for (var i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return L;
  }
  function along(pts, cum, s) {
    var total = cum[cum.length - 1];
    s = Math.max(0, Math.min(total, s));
    var i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    var seg = cum[i] - cum[i - 1] || 1e-9, t = (s - cum[i - 1]) / seg;
    return { x: pts[i - 1][0] + t * (pts[i][0] - pts[i - 1][0]), y: pts[i - 1][1] + t * (pts[i][1] - pts[i - 1][1]),
             angle: Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) };
  }
  function bezier(p, c, q, n) {
    var out = [];
    for (var k = 0; k <= n; k++) {
      var t = k / n, u = 1 - t;
      out.push([u * u * p[0] + 2 * u * t * c[0] + t * t * q[0], u * u * p[1] + 2 * u * t * c[1] + t * t * q[1]]);
    }
    return out;
  }
  /* direction in which the loop at p is drawn: away from the points joined to p by an arrow; up by default */
  function loopDir(m, P, p) {
    var sx = 0, sy = 0;
    m.pts.forEach(function (q) {
      var other = null;
      if (q.id !== p.id && q.to === p.id) other = q;
      else if (q.id === p.id && p.to !== null && p.to !== p.id) other = P[p.to];
      if (!other) return;
      var dx = other.x - p.x, dy = other.y - p.y, d = Math.hypot(dx, dy);
      if (d > 1e-6) { sx += dx / d; sy += dy / d; }
    });
    var n = Math.hypot(sx, sy);
    return n > 0.2 ? [-sx / n, -sy / n] : [0, -1];
  }
  var LOOP_R = 14, CLEAR = 7;
  var STUB = 21, STUB_CLEAR = 13;   // the handle of a point: its knob is STUB beyond the rim of the symbol
  var STUB_DIRS = [0, 45, -45, 90, -90, 135, -135, 180];   // tried in this order: to the right first
  function loopPoints(p, u, R, n) {
    var cx = p.x + R * u[0], cy = p.y + R * u[1], a0 = Math.atan2(-u[1], -u[0]), pts = [];
    for (var k = 0; k <= n; k++) {
      var a = a0 + 2 * Math.PI * k / n;
      pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
    }
    return pts;
  }
  /* geometry(m) -> {P, indeg, kind, outer, arrows, stub, label};
   * stub[id] = {x, y, ux, uy}: the knob of the handle from which the arrow of point id is drawn (the
   * first of 8 directions, the right one first, that is clear of arrows and points);
   * label[id] = {x, y, ux, uy}: where the local degree of a critical point is written (of 8 places
   * around it, the one farthest from arrows, points and its handle);
   * arrows[id of the source] = {from, to, loop, pts
   * (polyline from the centre of the source to the centre of the target), cum, total, head {x, y,
   * angle} (tip of the arrowhead), mid {x, y} (where the length is written)}.
   * An arrow is a straight line unless the opposite arrow is also drawn or a third point lies on the
   * way; then it bends (quadratic curve) just enough to pass clear. A point's arrow to itself is a
   * loop on the side away from its neighbours. */
  function geometry(m) {
    var P = byId(m), indeg = indegrees(m), kind = {}, outer = {}, arrows = {};
    m.pts.forEach(function (p) { kind[p.id] = kindOf(p, indeg[p.id]); outer[p.id] = SYM[kind[p.id]].outer; });
    m.pts.forEach(function (p) {
      if (p.to === null) return;
      var q = P[p.to], pts, loop = p.to === p.id, u = null, R = null;
      if (loop) {
        u = loopDir(m, P, p);
        R = LOOP_R + 0.6 * outer[p.id] + 2.5 * Math.min(p.len - 1, 6);
        pts = loopPoints(p, u, R, 40);
      } else {
        var dx = q.x - p.x, dy = q.y - p.y, dist = Math.hypot(dx, dy) || 1e-6;
        var nx = -dy / dist, ny = dx / dist, mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
        var base = Math.max(14, 0.17 * dist), cands;
        if (q.to === p.id) cands = [base, 1.7 * base, 2.5 * base];
        else cands = [0, base, -base, 1.8 * base, -1.8 * base, 2.8 * base, -2.8 * base];
        var best = null, bestC = -Infinity;
        for (var c = 0; c < cands.length; c++) {
          var b = cands[c];
          var cand = b === 0 ? [[p.x, p.y], [mx, my], [q.x, q.y]]
                             : bezier([p.x, p.y], [mx + 2 * b * nx, my + 2 * b * ny], [q.x, q.y], 24);
          var clr = Infinity;
          for (var j = 0; j < m.pts.length; j++) {
            var o = m.pts[j];
            if (o.id === p.id || o.id === q.id) continue;
            if (b === 0) {
              var t = ((o.x - p.x) * dx + (o.y - p.y) * dy) / (dist * dist);
              t = Math.max(0, Math.min(1, t));
              clr = Math.min(clr, Math.hypot(p.x + t * dx - o.x, p.y + t * dy - o.y) - outer[o.id]);
            } else {
              for (var s = 1; s < cand.length - 1; s++) clr = Math.min(clr, Math.hypot(cand[s][0] - o.x, cand[s][1] - o.y) - outer[o.id]);
            }
          }
          if (clr >= CLEAR) { best = cand; break; }
          if (clr > bestC) { bestC = clr; best = cand; }
        }
        pts = best;
      }
      var cum = cumLen(pts), total = cum[cum.length - 1];
      var head = along(pts, cum, total - outer[q.id] - 1.5), mid = along(pts, cum, total / 2);
      arrows[p.id] = { from: p.id, to: q.id, loop: loop, pts: pts, cum: cum, total: total, head: head,
                       mid: { x: mid.x, y: mid.y }, u: u, R: R };
    });
    /* distance from (x, y) to the nearest arrow or other point than p */
    var clearance = function (p, x, y) {
      var dm = Infinity;
      for (var id in arrows) {
        var ap = arrows[id].pts;
        for (var i = 1; i < ap.length; i++) dm = Math.min(dm, segDist(ap[i - 1][0], ap[i - 1][1], ap[i][0], ap[i][1], x, y));
      }
      for (var j = 0; j < m.pts.length; j++) {
        var o = m.pts[j];
        if (o.id !== p.id) dm = Math.min(dm, Math.hypot(o.x - x, o.y - y) - outer[o.id]);
      }
      return dm;
    };
    var stub = {}, label = {};
    m.pts.forEach(function (p) {
      var dist = outer[p.id] + STUB, best = null, bestD = -Infinity, k, ang, ux, uy, dm;
      for (k = 0; k < STUB_DIRS.length; k++) {
        ang = STUB_DIRS[k] * Math.PI / 180; ux = Math.cos(ang); uy = Math.sin(ang);
        dm = clearance(p, p.x + dist * ux, p.y + dist * uy);
        if (dm > bestD) { bestD = dm; best = { x: p.x + dist * ux, y: p.y + dist * uy, ux: ux, uy: uy }; }
        if (dm >= STUB_CLEAR) break;
      }
      stub[p.id] = best;
      if (p.d < 2) return;
      dist = outer[p.id] + 8; best = null; bestD = -Infinity;
      for (k = 0; k < 8; k++) {
        ang = -Math.PI / 4 + k * Math.PI / 4; ux = Math.cos(ang); uy = Math.sin(ang);
        var x = p.x + dist * ux, y = p.y + dist * uy;
        dm = Math.min(clearance(p, x, y), segDist(p.x, p.y, stub[p.id].x, stub[p.id].y, x, y) - 8);
        if (dm > bestD + 0.5) { bestD = dm; best = { x: x, y: y, ux: ux, uy: uy }; }
      }
      label[p.id] = best;
    });
    return { P: P, indeg: indeg, kind: kind, outer: outer, arrows: arrows, stub: stub, label: label };
  }

  function segDist(x0, y0, x1, y1, px, py) {
    var vx = x1 - x0, vy = y1 - y0, L2 = vx * vx + vy * vy;
    var t = L2 > 0 ? ((px - x0) * vx + (py - y0) * vy) / L2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(x0 + t * vx - px, y0 + t * vy - py);
  }
  /* what lies under (x, y): the nearest of the points within rPoint of their centre and of the
   * handles (of the points listed in stubIds) within rStub of their knob; else the nearest arrow
   * within rArrow; {kind: "point" | "stub" | "arrow", id} (a handle and an arrow are named by their
   * source) or null */
  function hitTest(m, G, x, y, rPoint, rArrow, rStub, stubIds) {
    var best = null, bd = Infinity;
    m.pts.forEach(function (p) {
      var d = Math.hypot(p.x - x, p.y - y);
      if (d <= Math.max(rPoint, G.outer[p.id] + 2) && d < bd) { bd = d; best = { kind: "point", id: p.id }; }
      if (rStub > 0 && stubIds && stubIds[p.id]) {
        d = Math.hypot(G.stub[p.id].x - x, G.stub[p.id].y - y);
        if (d <= rStub && d < bd) { bd = d; best = { kind: "stub", id: p.id }; }
      }
    });
    if (best || !(rArrow > 0)) return best;
    bd = Infinity;
    m.pts.forEach(function (p) {
      var a = G.arrows[p.id];
      if (!a) return;
      for (var i = 1; i < a.pts.length; i++) {
        var d = segDist(a.pts[i - 1][0], a.pts[i - 1][1], a.pts[i][0], a.pts[i][1], x, y);
        if (d <= rArrow && d < bd) { bd = d; best = { kind: "arrow", id: p.id }; }
      }
    });
    return best;
  }

  /* ---------- lengths <-> points ---------- */
  /* "show every point": every arrow of length L > 1 becomes L arrows of length 1 through L - 1 new
   * points of local degree 1 placed along the drawn arrow. Returns the number of points added, or -1
   * (nothing changed) when the drawing would have more than MAXPTS points. */
  function expandAll(m) {
    var extra = 0;
    m.pts.forEach(function (p) { if (p.to !== null) extra += p.len - 1; });
    if (!extra) return 0;
    if (m.pts.length + extra > MAXPTS) return -1;
    var G = geometry(m);
    m.pts.slice().forEach(function (p) {
      if (p.to === null || p.len === 1) return;
      var a = G.arrows[p.id], L = p.len, pos = [], s;
      if (a.loop) {
        var R = Math.max(a.R, 15 / Math.sin(Math.PI / L)), ring = loopPoints(p, a.u, R, L);
        for (s = 1; s < L; s++) pos.push(ring[s]);
      } else {
        for (s = 1; s < L; s++) { var q = along(a.pts, a.cum, a.total * s / L); pos.push([q.x, q.y]); }
      }
      var target = p.to, prev = p;
      for (s = 0; s < pos.length; s++) {
        var np = { id: m.nextId++, x: coord(pos[s][0]), y: coord(pos[s][1]), d: 1, to: null, len: 1 };
        m.pts.push(np);
        prev.to = np.id; prev.len = 1;
        prev = np;
      }
      prev.to = target; prev.len = 1;
    });
    return extra;
  }
  /* The way back: a point of local degree 1 with exactly one arrow in (from another point) and an
   * arrow out is folded into the arrow through it, whose length grows by the length of the arrow out.
   * Marked critical points, points where two arrows arrive, points without an arrow in or out stay.
   * Returns the number of points folded. */
  function foldAll(m) {
    var folded = 0, again = true;
    while (again) {
      again = false;
      var indeg = indegrees(m);
      for (var i = 0; i < m.pts.length; i++) {
        var p = m.pts[i];
        if (p.d !== 1 || p.to === null || indeg[p.id] !== 1 || p.to === p.id) continue;
        var src = null;
        for (var j = 0; j < m.pts.length; j++) if (m.pts[j].to === p.id) src = m.pts[j];
        if (!src || src.id === p.id || src.len + p.len > MAXLEN) continue;
        src.len += p.len; src.to = p.to;
        m.pts.splice(i, 1);
        folded++; again = true;
        break;
      }
    }
    return folded;
  }
  function foldable(m) { return foldAll(clone(m)) > 0; }

  /* ---------- the address ---------- */
  /* "d1" then, per point, ";x,y,d" or ";x,y,d,t" or ";x,y,d,t,l": position, local degree, the index
   * (from 0) of the point its arrow goes to, the length when it is not 1. decode() reads only
   * drawings whose critical points count four with multiplicity. */
  function encode(m) {
    var ix = {};
    m.pts.forEach(function (p, i) { ix[p.id] = i; });
    return "d1" + m.pts.map(function (p) {
      var f = [p.x, p.y, p.d];
      if (p.to !== null) { f.push(ix[p.to]); if (p.len !== 1) f.push(p.len); }
      return ";" + f.join(",");
    }).join("");
  }
  function decode(str) {
    var parts = String(str).split(";");
    if (parts[0] !== "d1") return null;
    parts.shift();
    if (parts.length > MAXPTS) return null;
    var n = parts.length, pts = [];
    for (var i = 0; i < n; i++) {
      var f = parts[i].split(",");
      if (f.length < 3 || f.length > 5) return null;
      for (var j = 0; j < f.length; j++) { if (!/^-?\d{1,6}$/.test(f[j])) return null; f[j] = parseInt(f[j], 10); }
      if (Math.abs(f[0]) > COORD || Math.abs(f[1]) > COORD) return null;
      if (f[2] < 1 || f[2] > 3) return null;
      var to = null, len = 1;
      if (f.length >= 4) { if (f[3] < 0 || f[3] >= n) return null; to = f[3] + 1; }
      if (f.length === 5) { if (f[4] < 1 || f[4] > MAXLEN) return null; len = f[4]; }
      pts.push({ id: i + 1, x: f[0], y: f[1], d: f[2], to: to, len: len });
    }
    var m = { pts: pts, nextId: n + 1 };
    return critTotal(m) === 4 ? m : null;
  }

  /* ---------- the census data, indexed ---------- */
  function context(D, CURVES) {
    var ctx = { D: D, shapeById: {}, shapeByKey: {}, censusByKey: {}, familyByTypes: {}, families: D.families,
                viewersByKey: {}, viewersByShape: {}, pageByKey: {} };
    D.shapes.forEach(function (s) {
      ctx.shapeById[s.id] = s;
      ctx.shapeByKey[s.weights.join(",") + "|" + s.next.join(",")] = s;
    });
    D.census.forEach(function (c) { ctx.censusByKey[c[0] + "|" + c[1].join(",")] = c[2]; });
    D.families.forEach(function (f) { ctx.familyByTypes[f.types.join(",")] = f; });
    /* every map of a curve with a viewer, by its portrait (as KnMenu.viewerIndex, but keeping all of them) */
    if (CURVES && CURVES.classes) CURVES.classes.forEach(function (c) {
      (c.members || []).forEach(function (mb) {
        if (mb.held) return;   /* held maps (p5 fix phase): no viewer */
        var s = ctx.shapeById[mb.shape];
        if (!s || !mb.lengths || mb.lengths.length !== s.weights.length) return;
        var L = Core.canonicalLengths(s, mb.lengths), k = s.id + "|" + L.join(",");
        var v = { cls: c.id, n: mb.n, genus: c.genus, shape: s.id, lengths: L, key: k,
                  href: "curve.html#" + encodeURIComponent(c.id) + "/" + mb.n };
        (ctx.viewersByKey[k] = ctx.viewersByKey[k] || []).push(v);
        (ctx.viewersByShape[s.id] = ctx.viewersByShape[s.id] || []).push(v);
      });
    });
    /* a pending curve with a page of its own (p.viewer; B2-p0007 genus 1, 2026-12-12); not an in-page viewer */
    if (CURVES && CURVES.pending) CURVES.pending.forEach(function (p) {
      var s = ctx.shapeById[p.shape];
      if (!p.viewer || !s || !p.lengths || p.lengths.length !== s.weights.length) return;
      ctx.pageByKey[s.id + "|" + Core.canonicalLengths(s, p.lengths).join(",")] = { href: p.viewer, note: p.note, button: p.button || null, genus: p.genus };   /* button: optional shorter label (2026-12-12) */
    });
    return ctx;
  }

  /* the smallest allowed lengths of a reduced portrait (as defaultLengths in js/portraits.js) */
  function defaultLengths(s) {
    for (var M = s.weights.length; M <= 36; M++) {
      var list = Core.enumerate(s, M);
      if (list.length) return list[0];
    }
    return s.weights.map(function () { return 2; });
  }

  /* what the part of the address after # holds:
   *   {kind: "empty"} | {kind: "drawing", model} | {kind: "census", shape, lengths, given} | {kind: "bad"}
   * "census" is the gallery's scheme <reduced id>/<lengths> (also poly3/<reduced id>/<lengths>, where
   * the loop at the fixed point of local degree 3 has length 1, as in the gallery); without usable
   * lengths (given = false) the smallest allowed ones. */
  function parseAddress(hash, ctx) {
    var h = String(hash || "").replace(/^#/, "");
    try { h = decodeURIComponent(h); } catch (e) { /* keep as it is */ }
    if (!h) return { kind: "empty" };
    if (/^d1(;|$)/.test(h)) {
      var m = decode(h);
      return m ? { kind: "drawing", model: m } : { kind: "bad" };
    }
    var parts = h.split("/"), poly = false;
    if (parts[0] === "poly3") { poly = true; parts.shift(); }
    var s = ctx.shapeById[parts[0]];
    if (!s) return { kind: "bad" };
    var L = null;
    if (parts[1] && /^\d+(,\d+)*$/.test(parts[1])) {
      L = parts[1].split(",").map(function (x) { return parseInt(x, 10); });
      if (L.length !== s.weights.length || !L.every(function (a) { return a >= 1 && a <= MAXLEN; })) L = null;
    }
    var given = !!L;
    if (!L) L = defaultLengths(s);
    if (poly && KM && KM.CONFIG.poly3.shapes.indexOf(s.id) >= 0) {
      var pin = KM.CONFIG.poly3.pin(s);
      if (pin !== null) L[pin] = 1;
    }
    return { kind: "census", shape: s, lengths: L, given: given };
  }

  /* local degree of the free critical point when the marked points have these local degrees: what is
   * left of four critical points counted with multiplicity (2, 2, 3, 3 for the four families) */
  function freeDegree(weights) {
    var t = 0;
    weights.forEach(function (w) { t += w - 1; });
    return 5 - t;
  }
  var FREE_GAP = 1.3 * STEP;   // the free critical point is put this far left of the gallery's layout
  function freePlace(lay) {
    var x0 = Infinity, y0 = Infinity, y1 = -Infinity;
    lay.vertices.forEach(function (q) { x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); });
    return { x: coord(x0 - FREE_GAP), y: coord((y0 + y1) / 2) };
  }
  /* a reduced portrait with lengths as a drawing, laid out by the gallery's layout (essential points
   * only; the lengths stay numbers on the arrows), with the free critical point to its left */
  function fromShape(shape, lengths) {
    var lay = Lay.layout(shape, lengths, { step: STEP }), r = shape.weights.length, pos = {};
    lay.vertices.forEach(function (q) { if (q.v !== null && q.v < r) pos[q.v] = q; });
    var m = emptyModel();
    for (var i = 0; i < r; i++) {
      m.pts.push({ id: i + 1, x: coord(pos[i].x), y: coord(pos[i].y), d: shape.weights[i], to: shape.next[i] + 1, len: lengths[i] });
    }
    var f = freePlace(lay);
    m.pts.push({ id: r + 1, x: f.x, y: f.y, d: freeDegree(shape.weights), to: null, len: 1 });
    m.nextId = r + 2;
    return m;
  }

  /* ---------- reading a drawing ---------- */
  /* The full portrait a drawing stands for. Vertices 0..n-1 are the drawn points in order; the points
   * strung along the arrows follow. tau[v] = -1 where a drawn point has no arrow. */
  function expandDrawing(m) {
    var n = m.pts.length, ix = {}, w = [], tau = [];
    m.pts.forEach(function (p, i) { ix[p.id] = i; w.push(p.d); tau.push(-1); });
    var nv = n;
    m.pts.forEach(function (p, i) {
      if (p.to === null) return;
      var prev = i;
      for (var s = 1; s < p.len; s++) { w.push(1); tau.push(-1); tau[prev] = nv; prev = nv; nv++; }
      tau[prev] = ix[p.to];
    });
    return { n: n, M: nv, weights: w, tau: tau };
  }

  function tuple(a) { return "(" + a.join(",") + ")"; }
  var WORDS = ["no", "one", "two", "three", "four", "five", "six"];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function count(n, one, many) { return (n < WORDS.length ? WORDS[n] : String(n)) + " " + (n === 1 ? one : many); }
  var desc = function (a, b) { return b - a; };

  /* read(m, ctx) -> {
   *   n, start (nothing drawn yet: no arrow at all),
   *   free: id of the free critical point (the only critical point without an arrow in or out), or null,
   *   markedIds: ids of the marked points (all points but the critical points without an arrow in or
   *              out), in the order of the drawing; drawn: how many marked points these stand for,
   *   checks: {family: {ok, bad, all, total, pending, marked, family, freeDegree, options},
   *            arrows: {ok, bad}, orbit: {ok, bad}, weight: {ok, bad, sums}}   (bad: ids of offending points)
   *   bad: {id: true} all offending points,
   *   ok: the drawing is a portrait,
   *   M, P: marked points and postcritical points of the full portrait (when every marked point has an arrow),
   *   portrait: when ok, see recognise() } */
  function read(m, ctx) {
    var n = m.pts.length, indeg = indegrees(m), v;
    var out = { n: n, start: noArrows(m), checks: {}, bad: {}, ok: false, portrait: null, free: null };

    // 1. the critical points: four with multiplicity; exactly one is free (no arrow in or out), and
    //    the local degrees of the others are those of one of the four families
    var all = [], allIds = [], pending = [], isPending = {};
    m.pts.forEach(function (p) {
      if (p.d < 2) return;
      all.push(p.d); allIds.push(p.id);
      if (p.to === null && indeg[p.id] === 0) { pending.push(p.id); isPending[p.id] = true; }
    });
    all.sort(desc);
    var total = critTotal(m), P0 = byId(m);
    var mm = { pts: m.pts.filter(function (p) { return !isPending[p.id]; }), nextId: m.nextId };
    var marked = mm.pts.filter(function (p) { return p.d >= 2; }).map(function (p) { return p.d; }).sort(desc);
    var fam = { ok: false, bad: [], all: all, total: total, pending: pending, marked: marked, family: null, freeDegree: null, options: [] };
    if (total !== 4) fam.bad = allIds;
    else if (pending.length === 1) {
      out.free = pending[0];
      fam.freeDegree = P0[pending[0]].d;
      fam.family = ctx.familyByTypes[marked.join(",")] || null;
      fam.ok = !!fam.family && freeDegree(marked) === fam.freeDegree;
    } else if (pending.length > 1) {
      // the families this can still become: one of the critical points without an arrow stays free
      var seenDeg = {};
      pending.forEach(function (id) {
        var d = P0[id].d;
        if (seenDeg[d]) return;
        seenDeg[d] = true;
        var rest = all.slice();
        rest.splice(rest.indexOf(d), 1);
        var f = ctx.familyByTypes[rest.join(",")];
        if (f) fam.options.push({ free: d, family: f });
      });
    }
    out.checks.family = fam;
    out.markedIds = mm.pts.map(function (p) { return p.id; });

    var X = expandDrawing(mm), nm = X.n;
    var idOf = function (i) { return mm.pts[i].id; };
    out.drawn = X.M;

    // 2. every marked point has an arrow
    var noArrow = [];
    for (v = 0; v < nm; v++) if (X.tau[v] < 0) noArrow.push(idOf(v));
    out.checks.arrows = { ok: noArrow.length === 0, bad: noArrow };

    // 3. every point of local degree 1 is in P, the union of the forward orbits tau(c), tau^2(c), ...
    //    of the marked critical points c
    var crit = [];
    for (v = 0; v < nm; v++) if (X.weights[v] >= 2) crit.push(v);
    var inP = new Array(X.M).fill(false);
    crit.forEach(function (c) {
      var x = X.tau[c];
      while (x >= 0 && !inP[x]) { inP[x] = true; x = X.tau[x]; }
    });
    var off = [];
    for (v = 0; v < nm; v++) if (X.weights[v] < 2 && !inP[v]) off.push(idOf(v));
    out.checks.orbit = { ok: off.length === 0, bad: off };

    // 4. rule (W): for every point, the local degrees of the points mapping to it add up to at most 3
    var inW = new Array(X.M).fill(0);
    for (v = 0; v < X.M; v++) if (X.tau[v] >= 0) inW[X.tau[v]] += X.weights[v];
    var heavy = [], sums = {};
    for (v = 0; v < X.M; v++) if (inW[v] > 3) {
      if (v < nm) { heavy.push(idOf(v)); sums[idOf(v)] = inW[v]; }
      else out.internal = "a point on an arrow receives more than 3";   // cannot happen: it receives one arrow
    }
    out.checks.weight = { ok: heavy.length === 0, bad: heavy, sums: sums };

    ["family", "arrows", "orbit", "weight"].forEach(function (k) {
      out.checks[k].bad.forEach(function (id) { out.bad[id] = true; });
    });
    out.ok = nm > 0 && fam.ok && out.checks.arrows.ok && out.checks.orbit.ok && out.checks.weight.ok;
    if (out.checks.arrows.ok && nm > 0) {
      out.M = X.M;
      out.P = 0;
      for (v = 0; v < X.M; v++) if (inP[v]) out.P++;
    }
    if (out.ok) out.portrait = recognise(mm, X, fam.family, out.M, out.P, ctx);
    return out;
  }

  /* The reduced portrait and the length vector of a portrait X (expandDrawing of the marked points m
   * of a drawing that passed the four checks), by the census's convention, and its entry in the
   * census data. `place` lists the marked points in the order of read().markedIds.
   * -> {found, weights, next (found = false: the reduced portrait as computed), shape, lengths
   *     (canonical), lengthsRaw (in the labelling `place`), place (per drawn point: {v} essential
   *     vertex of the reduced portrait, or {arrow, step} a point on an arrow), M, P, crit, census,
   *     inScope, larger, name, title, handle, family, prof, poly3, bicrit3, viewers, otherViewers,
   *     galleryHref, galleryExact, inconsistent} */
  function recognise(m, X, family, M, P, ctx) {
    var n = X.n, v, pre = new Array(M).fill(0);
    for (v = 0; v < M; v++) pre[X.tau[v]]++;
    var E = [];
    for (v = 0; v < M; v++) if (X.weights[v] >= 2 || pre[v] >= 2) E.push(v);
    E.sort(function (a, b) { return X.weights[b] - X.weights[a] || a - b; });
    var r = E.length, posE = {};
    E.forEach(function (e, i) { posE[e] = i; });
    var W = E.map(function (e) { return X.weights[e]; }), N = [], L = [], onArrow = {};
    var res = { found: false, weights: W, next: null, M: M, P: P, family: family };
    for (var i = 0; i < r; i++) {
      var x = X.tau[E[i]], len = 1;
      while (posE[x] === undefined) {
        onArrow[x] = { e: i, step: len };
        x = X.tau[x]; len++;
        if (len > M) { res.internal = "a cycle without an essential point"; return res; }
      }
      N.push(posE[x]); L.push(len);
    }
    res.next = N;
    if (r > 8) return res;   // every reduced portrait of the census has at most 6 points
    var perms = Core.weightPreservingPerms(W), shape = null, pi = null, least = null;
    for (var k = 0; k < perms.length; k++) {
      var s = perms[k], c = new Array(r);
      for (i = 0; i < r; i++) c[s[i]] = s[N[i]];
      if (!least || Core.lexLess(c, least)) least = c;
      if (!shape) {
        var hit = ctx.shapeByKey[W.join(",") + "|" + c.join(",")];
        if (hit) { shape = hit; pi = s; }
      }
    }
    res.next = least;   // the census's canonical form of the reduced portrait
    if (!shape) return res;
    var Lraw = Core.transportLengths(pi, L), canon = Core.canonicalLengths(shape, Lraw);
    var key = shape.id + "|" + canon.join(",");
    var allowed = Core.isAllowed(shape, canon), od = Core.orbitData(allowed.portrait);
    res.found = true;
    res.shape = shape; res.lengths = canon; res.lengthsRaw = Lraw;
    res.place = [];
    for (v = 0; v < n; v++) {
      if (posE[v] !== undefined) res.place.push({ v: pi[posE[v]] });
      else if (onArrow[v]) res.place.push({ arrow: pi[onArrow[v].e], step: onArrow[v].step });
      else { res.found = false; res.internal = "a point on no arrow of the reduced portrait"; return res; }
    }
    res.crit = od.crit;
    res.census = ctx.censusByKey[key] || null;
    res.inScope = P <= CENSUS_P || M <= CENSUS_M;
    res.larger = !res.inScope;
    res.name = Core.portraitName(shape, canon, true);
    res.title = Core.portraitName(shape, canon, false);
    res.handle = Core.shapeHandle(shape);
    res.familyName = Core.familyName(Core.shapeTypes(shape));
    res.prof = Core.fibreProfile(shape, canon);
    // cross-checks against PortraitCore and the data; any failure is shown on the page
    var why = [];
    if (least.join(",") !== shape.next.join(",")) why.push("canonical form");
    if (!allowed.ok || !res.prof.ok) why.push("rule (W)");
    if (Core.sum(canon) !== M) why.push("M");
    if (od.P !== P) why.push("|P|");
    if (!family || shape.stratum !== family.id) why.push("family");
    if (res.inScope && !res.census) why.push("inside the census range but not in the census list");
    if (!res.inScope && res.census) why.push("outside the census range but in the census list");
    res.inconsistent = why.length ? why.join("; ") : null;
    // k/n as the top-strip menus define them (js/kn_menu.js)
    res.poly3 = null; res.bicrit3 = null;
    if (KM) {
      var cp = KM.CONFIG.poly3, cb = KM.CONFIG.B2;
      if (cp.shapes.indexOf(shape.id) >= 0) {
        var pin = cp.pin(shape);
        if (pin !== null && canon[pin] === 1) { var kn = od.crit[cp.target(shape)]; res.poly3 = { k: kn[0], n: kn[1], who: cp.who }; }
      }
      if (cb.shapes.indexOf(shape.id) >= 0) { var kb = od.crit[cb.target(shape)]; res.bicrit3 = { k: kb[0], n: kb[1], who: cb.who }; }
    }
    res.viewers = (ctx.viewersByKey[key] || []).slice();
    res.page = ctx.pageByKey[key] || null;
    res.otherViewers = (ctx.viewersByShape[shape.id] || []).filter(function (w) { return w.key !== key; });
    res.galleryExact = canon.every(function (a) { return a <= GALLERY_MAXLEN; });
    res.galleryHref = "portraits.html#" + shape.id + (res.galleryExact ? "/" + canon.join(",") : "");
    return res;
  }

  /* positions of the gallery's layout for a drawing that is a portrait (R = read(m, ctx)), the free
   * critical point to its left: [{id, x, y}] */
  function tidy(m, R) {
    var portrait = R && R.portrait;
    if (!portrait || !portrait.found) return null;
    var lay = Lay.layout(portrait.shape, portrait.lengthsRaw, { step: STEP });
    var ess = {}, plain = {};
    lay.vertices.forEach(function (q) {
      if (q.kind === "plain") plain[q.arrow + "/" + q.step] = q;
      else ess[q.v] = q;
    });
    var out = [];
    for (var i = 0; i < R.markedIds.length; i++) {
      var pl = portrait.place[i], q = pl.v !== undefined ? ess[pl.v] : plain[pl.arrow + "/" + pl.step];
      if (!q) return null;
      out.push({ id: R.markedIds[i], x: coord(q.x), y: coord(q.y) });
    }
    if (R.free !== null) { var f = freePlace(lay); out.push({ id: R.free, x: f.x, y: f.y }); }
    return out.length === m.pts.length ? out : null;
  }

  /* ---------- the checks in words ---------- */
  /* -> [{key, ok, text}] in the order of the checks */
  function explain(R, ctx) {
    var c = R.checks, out = [], k, f = c.family, text;
    var famName = function (fm) { return Core.familyName(fm.types); };
    if (f.ok) {
      text = "One critical point is left free (local degree " + f.freeDegree + "); the marked critical points have local degrees " +
        tuple(f.marked) + ": family " + famName(f.family) + ".";
    } else if (f.total !== 4) {
      text = "The critical points of this drawing have local degrees " + tuple(f.all) + ": " + f.total +
        " counted with multiplicity. A cubic map has four. Clear starts again from four critical points.";
    } else if (!f.pending.length) {
      text = "Every critical point has an arrow in or out, so none is free. A portrait leaves exactly one critical point free, " +
        "without an arrow in or out: remove the arrows at one critical point.";
    } else if (f.pending.length === 1) {
      text = "The local degrees " + tuple(f.marked) + " of the marked critical points are not those of one of the four families.";
    } else {
      text = cap(count(f.pending.length, "critical point", "critical points")) + " have no arrow yet. Exactly one stays free: draw the orbit of " +
        (f.pending.length === 2 ? "one of them" : "each of the others") + " from its + handle. ";
      if (f.options.length === 1) text += "The family is then " + famName(f.options[0].family) + ".";
      else text += f.options.map(function (o) {
        return "Leaving a critical point of local degree " + o.free + " free gives the family " + famName(o.family) + ".";
      }).join(" ");
    }
    out.push({ key: "family", ok: f.ok, text: text });

    k = c.arrows.bad.length;
    out.push({ key: "arrows", ok: c.arrows.ok, text: c.arrows.ok ? "Every marked point has an arrow." :
      (k === 1 ? "One marked point has no arrow yet (highlighted): drag its + handle to the point it maps to, or back onto the point itself if it is fixed."
               : cap(count(k, "marked point", "marked points")) +
                 " have no arrow yet (highlighted): drag the + handle of each to the point it maps to, or back onto the point itself if it is fixed.") });

    k = c.orbit.bad.length;
    out.push({ key: "orbit", ok: c.orbit.ok, text: c.orbit.ok ? "Every point is on the orbit of a marked critical point." :
      (k === 1 ? "One point (highlighted) is" : cap(count(k, "point", "points")) + " (highlighted) are") +
      " not on the orbit of a marked critical point: no marked critical point reaches " + (k === 1 ? "it" : "them") + " by following the arrows." });

    k = c.weight.bad.length;
    var sums = c.weight.bad.map(function (id) { return c.weight.sums[id]; });
    out.push({ key: "weight", ok: c.weight.ok, text: c.weight.ok ?
      "At every point, the local degrees of the points mapping to it add up to at most 3." :
      (k === 1 ? "At one point (highlighted) the points mapping to it have local degrees adding to " + sums[0]
               : "At " + count(k, "point", "points") + " (highlighted) the points mapping to it have local degrees adding to " + sums.join(", ")) +
      " (at most 3 allowed). An arrow of length 1 arrives with the local degree of the point it starts from; a longer arrow arrives with local degree 1." });
    return out;
  }

  return {
    MAXPTS: MAXPTS, MAXLEN: MAXLEN, COORD: COORD, CENSUS_M: CENSUS_M, CENSUS_P: CENSUS_P, GALLERY_MAXLEN: GALLERY_MAXLEN,
    STEP: STEP, SYM: SYM, K: K, FORWARD: FORWARD, BESIDE: BESIDE,
    emptyModel: emptyModel, startModel: startModel, critTotal: critTotal, noArrows: noArrows,
    clone: clone, normalise: normalise, byId: byId,
    addPoint: addPoint, setArrow: setArrow, removeArrow: removeArrow, removePoint: removePoint,
    mergePoints: mergePoints, splitPoint: splitPoint, spotNear: spotNear,
    setLength: setLength, movePoint: movePoint, allLengthsOne: allLengthsOne,
    indegrees: indegrees, kindOf: kindOf, geometry: geometry, hitTest: hitTest, along: along,
    expandAll: expandAll, foldAll: foldAll, foldable: foldable,
    encode: encode, decode: decode, parseAddress: parseAddress,
    context: context, defaultLengths: defaultLengths, freeDegree: freeDegree, fromShape: fromShape,
    expandDrawing: expandDrawing, read: read, tidy: tidy, explain: explain
  };
});
