/* Merge portraits on the "Draw a portrait" page (2026-12-28). Pure logic, no DOM.
 * Browser: window.DrawMerge (needs DrawCore, PortraitLayout). Node: module.exports.
 *
 * A merge portrait has no free critical point: two or more critical points lie on one orbit that never ends, and every
 * other critical point has a finite orbit. In a drawing this is one point without an arrow (the end) which two or more
 * critical points reach by following the arrows. Points drawn after the first common point of these orbits carry no
 * condition; they are left out, so that the last point (the root) is a critical point or a point where two arrows arrive.
 * Definitions of the census of merge curves (runs/2026-12-22-merge-census-a/REGISTRATION.md, section 1): |P| = N = the
 * number of points with an arrow in; the census holds every merge portrait with |P| <= 5. The rules are those of the
 * ordinary portraits: critical points of local degrees (2,2,2,2), (3,2,2) or (3,3), every other point on the orbit of a
 * critical point, local degrees over any point adding to at most 3.
 * Two portraits are the same when a bijection keeps arrows, local degrees and root: compared by a certificate (cert).
 * Data: data/merge_draw_data.js (window.MERGE_DRAW), written by site_tools/merge_draw_data.js. */
(function (root, factory) {
  var isNode = typeof module === "object" && module.exports;
  var api = isNode ? factory(require("./draw_core.js"), require("./portraits_layout.js")) : factory(root.DrawCore, root.PortraitLayout);
  if (isNode) module.exports = api;
  else root.DrawMerge = api;
})(typeof self !== "undefined" ? self : this, function (DC, Lay) {
  "use strict";
  var CENSUS_P = 5;
  var FAMILY = { "2,2,2,2": "A1", "3,2,2": "A2", "3,3": "B2" };

  /* certificate of a map tau on points with weights w; tau = -1 at the root (exactly one). Trees are written with their
   * branches in sorted order, a cycle from its smallest rotation, pieces in sorted order */
  function cert(w, tau) {
    var n = w.length, kids = [], onCycle = new Array(n).fill(false), i, root = tau.indexOf(-1);
    for (i = 0; i < n; i++) kids.push([]);
    for (i = 0; i < n; i++) if (tau[i] >= 0) kids[tau[i]].push(i);
    for (i = 0; i < n; i++) {
      var x = i, s = 0;
      do { x = tau[x]; s++; } while (x >= 0 && x !== i && s <= n);
      if (x === i) onCycle[i] = true;
    }
    function tree(v) {
      return "(" + w[v] + kids[v].filter(function (k) { return !onCycle[k]; }).map(tree).sort().join("") + ")";
    }
    var out = [], seen = {};
    for (i = 0; i < n; i++) {
      if (!onCycle[i] || seen[i]) continue;
      var c = [], y = i, best = null;
      do { seen[y] = true; c.push(tree(y)); y = tau[y]; } while (y !== i);
      for (var r = 0; r < c.length; r++) {
        var t = c.slice(r).concat(c.slice(0, r)).join(">");
        if (best === null || t < best) best = t;
      }
      out.push("[" + best + "]");
    }
    return (root >= 0 ? tree(root) : "") + out.sort().join("");
  }

  function context(MD) {
    var ctx = { meta: MD.meta, rows: MD.rows, byCert: {}, byId: {}, byShape: {}, clashes: 0 };
    MD.rows.forEach(function (r) {
      var c = cert(r.w, r.t);
      if (ctx.byCert[c]) ctx.clashes++;
      ctx.byCert[c] = r; ctx.byId[r.id] = r;
      (r.also || []).forEach(function (a) { ctx.byId[a] = r; });
      (ctx.byShape[r.s] = ctx.byShape[r.s] || []).push(r);
    });
    return ctx;
  }

  /* the reduced portrait: essential points = critical points, points where two arrows arrive, the root; ordered by
   * local degree. -> {ess: old indices, weights, next (-1 at the root), lengths (1 at the root), rho} */
  function reduce(w, tau) {
    var n = w.length, pre = new Array(n).fill(0), ess = [], pos = {}, i;
    for (i = 0; i < n; i++) if (tau[i] >= 0) pre[tau[i]]++;
    for (i = 0; i < n; i++) if (w[i] >= 2 || pre[i] >= 2 || tau[i] < 0) ess.push(i);
    ess.sort(function (a, b) { return w[b] - w[a] || a - b; });
    ess.forEach(function (e, k) { pos[e] = k; });
    var next = [], len = [], on = {}, rho = -1;
    ess.forEach(function (e, k) {
      if (tau[e] < 0) { next.push(-1); len.push(1); rho = k; return; }
      var x = tau[e], L = 1;
      while (pos[x] === undefined) { on[x] = { arrow: k, step: L }; x = tau[x]; L++; }
      next.push(pos[x]); len.push(L);
    });
    return { ess: ess, pos: pos, on: on, weights: ess.map(function (e) { return w[e]; }), next: next, lengths: len, rho: rho };
  }

  /* read(m, R, ctx): m the drawing, R = DrawCore.read(m, ...). null when no point without an arrow is reached by two
   * critical points: the drawing is then not on its way to a merge portrait. Else
   * {ok, bad: {id: true}, checks: [{key, ok, text}], end: id of the point without an arrow, and when ok: row (or null),
   *  larger, P, M, family, red, times, finite, trimmed} */
  function read(m, R, ctx) {
    var indeg = DC.indegrees(m), pending = {}, nPending = 0;
    m.pts.forEach(function (p) { if (p.d >= 2 && p.to === null && indeg[p.id] === 0) { pending[p.id] = true; nPending++; } });
    var mm = { pts: m.pts.filter(function (p) { return !pending[p.id]; }), nextId: m.nextId };
    var X = DC.expandDrawing(mm), n = X.n, v, c;
    var crit = [], reach = {}, ends = [];
    for (v = 0; v < n; v++) { if (X.weights[v] >= 2) crit.push(v); if (X.tau[v] < 0) { ends.push(v); reach[v] = []; } }
    crit.forEach(function (c0) {
      var x = c0, s = 0;
      while (X.tau[x] >= 0 && s <= X.M) { x = X.tau[x]; s++; }
      if (X.tau[x] < 0) reach[x].push(c0);
    });
    var meets = ends.filter(function (e) { return reach[e].length >= 2; });
    if (!meets.length) return null;
    var id = function (i) { return mm.pts[i].id; };
    var out = { ok: false, bad: {}, checks: [], end: id(meets[0]), ends: meets.map(id), row: null };
    var add = function (key, ok, text, bad) { out.checks.push({ key: key, ok: ok, text: text }); (bad || []).forEach(function (b) { out.bad[b] = true; }); };

    // 1. all four critical points are used
    var W = R.checks.family.all, degs = "(" + W.join(",") + ")";
    if (R.checks.family.total !== 4) {
      add("family", false, "The critical points of this drawing have local degrees " + degs + ". A cubic map has four critical points counted with multiplicity.");
    } else if (nPending) {
      add("family", false, "Critical orbits meet at a point without an arrow. If that orbit is to go on without end, this is a merge portrait, and then " +
        "no critical point stays free: draw the orbit of " + (nPending === 1 ? "the critical point that has" : "each of the " + nPending + " critical points that have") +
        " no arrow yet. If you want a portrait with a free critical point instead, draw the arrow of the point where the orbits meet.");
    } else {
      add("family", true, "All critical points are in use, local degrees " + degs + ". No critical point is free: this is a merge portrait.");
    }
    // 2. exactly one orbit without end
    var other = ends.filter(function (e) { return e !== meets[0]; });
    if (!other.length) add("arrows", true, "One orbit has no end: " + reach[meets[0]].length + " critical points run into it. Every other point has an arrow.");
    else if (meets.length > 1) {
      add("arrows", false, "Two orbits have no end. A curve has only one: draw the arrow of one of the highlighted points.", meets.map(id));
    } else {
      add("arrows", false, (other.length === 1 ? "One more point has" : other.length + " more points have") + " no arrow yet (highlighted). In a merge portrait only the orbit " +
        "on which the critical points meet goes on without end.", other.map(id));
    }
    // 3. and 4. as for the ordinary portraits; the words are those of DrawCore.explain
    DC.explain(R).forEach(function (e) {
      if (e.key === "orbit" || e.key === "weight") add(e.key, e.ok, e.text.replace(/a marked critical point/g, "a critical point").replace(/no marked critical/g, "no critical"), R.checks[e.key].bad);
    });
    out.ok = out.checks.every(function (k) { return k.ok; });
    if (!out.ok) return out;

    // the root: the first common point of the orbits that run into the end
    var pre = [], w = X.weights, tau = X.tau.slice(), drop = {}, e = meets[0];
    for (v = 0; v < X.M; v++) pre.push([]);
    for (v = 0; v < X.M; v++) if (tau[v] >= 0) pre[tau[v]].push(v);
    out.trimmed = 0;
    while (w[e] === 1 && pre[e].length === 1) { drop[e] = true; e = pre[e][0]; out.trimmed++; }
    var keep = [], ix = {};
    for (v = 0; v < X.M; v++) if (!drop[v]) { ix[v] = keep.length; keep.push(v); }
    var w2 = keep.map(function (k) { return w[k]; });
    var t2 = keep.map(function (k) { return k === e ? -1 : ix[tau[k]]; });
    describe(out, w2, t2, ctx);
    out.place = mm.pts.map(function (p, i) { return drop[i] ? { after: 0, idx: i } : { v: ix[i] }; });
    var k = 0, y = e;
    while (X.tau[y] >= 0) { y = X.tau[y]; k++; if (y < n) out.place[y].after = k; }
    out.drawnIds = mm.pts.map(function (p) { return p.id; });
    return out;
  }

  /* fills out with what the portrait (w, tau) is: census row, reduced portrait, times, finite critical orbits */
  function describe(out, w, tau, ctx) {
    var n = w.length, i, inn = new Array(n).fill(0), red = reduce(w, tau);
    for (i = 0; i < n; i++) if (tau[i] >= 0) inn[tau[i]] = 1;
    out.w = w; out.tau = tau; out.red = red; out.M = n;
    out.P = inn.reduce(function (a, b) { return a + b; }, 0);
    out.family = FAMILY[w.filter(function (x) { return x >= 2; }).sort(function (a, b) { return b - a; }).join(",")] || null;
    out.row = ctx.byCert[cert(w, tau)] || null;
    out.larger = out.P > CENSUS_P;
    out.times = []; out.finite = [];
    red.ess.forEach(function (e, k) {
      if (w[e] < 2) return;
      var seen = {}, x = e, s = 0;
      while (tau[x] >= 0 && seen[x] === undefined) { seen[x] = s++; x = tau[x]; }
      if (tau[x] < 0) out.times.push({ c: k, d: w[e], steps: s });
      else out.finite.push({ c: k, d: w[e], pre: seen[x], per: s - seen[x] });
    });
    out.inconsistent = !out.larger && !out.row ? "inside the range of the census but not in its list" :
      out.larger && out.row ? "outside the range of the census but in its list" :
      out.row && out.row.N !== out.P ? "|P|" : null;
    return out;
  }

  /* layout of the reduced portrait: the root gets one more point t (the next point of the endless orbit) as in
   * js/merge_curve_portrait.js. -> {ess: position of essential point k, on: position on arrow k, dir: unit vector rho -> t} */
  function place(red) {
    var r = red.next.length, next = red.next.slice(), L = red.lengths.slice(), P = [], on = {};
    next[red.rho] = r; next.push(r); L.push(1);
    var lay = Lay.layout({ weights: red.weights.concat([1]), next: next, r: r + 1 }, L, { step: DC.STEP });
    lay.vertices.forEach(function (q) { if (q.kind === "plain" && q.step) on[q.arrow + "/" + q.step] = q; else P[q.v] = q; });
    var a = P[red.rho], t = P[r], dx = t.x - a.x, dy = t.y - a.y, h = Math.hypot(dx, dy) || 1;
    return { ess: P, on: on, dir: [dx / h, dy / h] };
  }
  function tidy(m, out) {
    var pl = place(out.red), res = [], rho = pl.ess[out.red.rho];
    for (var i = 0; i < out.place.length; i++) {
      var q = out.place[i], x, y;
      if (q.v === undefined) { x = rho.x + q.after * DC.STEP * pl.dir[0]; y = rho.y + q.after * DC.STEP * pl.dir[1]; }
      else {
        var k = out.red.pos[q.v], o = out.red.on[q.v], g = k !== undefined ? pl.ess[k] : o ? pl.on[o.arrow + "/" + o.step] : null;
        if (!g) return null;
        x = g.x; y = g.y;
      }
      res.push({ id: out.drawnIds[i], x: Math.round(x), y: Math.round(y) });
    }
    return res.length === m.pts.length ? res : null;
  }
  /* a row of the census as a drawing: essential points only, lengths as numbers on the arrows */
  function fromRow(row) {
    var red = reduce(row.w, row.t), pl = place(red), m = DC.emptyModel();
    red.weights.forEach(function (d, i) {
      m.pts.push({ id: i + 1, x: Math.round(pl.ess[i].x), y: Math.round(pl.ess[i].y), d: d,
                   to: red.next[i] < 0 ? null : red.next[i] + 1, len: red.lengths[i] });
    });
    m.nextId = m.pts.length + 1;
    return m;
  }
  function parseAddress(hash, ctx) {
    var h = String(hash || "").replace(/^#/, "");
    try { h = decodeURIComponent(h); } catch (e) { /* keep as it is */ }
    var k = /^(?:merge\/)?([AB][12]-m\d{4})$/.exec(h);
    return k ? ctx.byId[k[1]] || null : null;
  }
  return { CENSUS_P: CENSUS_P, cert: cert, context: context, reduce: reduce, read: read, describe: describe, tidy: tidy, fromRow: fromRow, parseAddress: parseAddress };
});
