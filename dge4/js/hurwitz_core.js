/* Logic of dge4/hurwitz.html: a drawing -> its branch data (passport) and marking, and the catalogue lookup.
 * No DOM here; the same file runs under node for the tests.
 *
 * Model: { d, pts: [ { id, w, x, y, to } ] }.  w = local degree (>= 2: a critical point), to = id of the
 * image point or null (a free point).  The critical points always satisfy sum (w - 1) = 2d - 2.
 *
 * Reading (definitions on the page, "How the drawing is read"):
 *   targets  = the points with an arrow into them, and one unnamed value for every free critical point;
 *   fibre    = local degrees of the drawn preimages, completed by 1's to d;
 *   passport = the fibres that are not (1,...,1);
 *   marking  = for every target and every length e, how many drawn preimages have local degree e, against
 *              how many parts of the fibre have that length.
 */
(function (root) {
  "use strict";

  function cmpPart(a, b) {            // as Python tuple comparison
    for (var i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a[i] - b[i];
    return a.length - b.length;
  }
  function sortDesc(ps) { return ps.slice().sort(function (a, b) { return cmpPart(b, a); }); }
  function partStr(p) { return "(" + p.join(",") + ")"; }
  function label(ps) {                // (4)(2,1,1)^3, largest first; the key of the catalogue
    var s = sortDesc(ps), out = "", i = 0;
    while (i < s.length) {
      var j = i; while (j < s.length && cmpPart(s[j], s[i]) === 0) j++;
      out += partStr(s[i]) + (j - i > 1 ? "^" + (j - i) : ""); i = j;
    }
    return out;
  }

  function start(d) {
    var pts = [], n = 2 * d - 2, i;
    for (i = 0; i < n; i++) pts.push({ id: i + 1, w: 2, x: 110, y: 44 + i * (n > 8 ? 34 : 44), to: null });
    return { d: d, pts: pts, next: n + 1 };
  }
  function byId(m, id) { for (var i = 0; i < m.pts.length; i++) if (m.pts[i].id === id) return m.pts[i]; return null; }
  function clone(m) { return JSON.parse(JSON.stringify(m)); }

  /* names: critical points c1, c2, ... and other points p1, p2, ... in the order of their ids */
  function names(m) {
    var nm = {}, c = 0, p = 0;
    m.pts.slice().sort(function (a, b) { return a.id - b.id; }).forEach(function (q) {
      nm[q.id] = q.w >= 2 ? "c" + (++c) : "p" + (++p);
    });
    return nm;
  }

  function merge(m, idA, idB) {       // A dropped on B: one critical point of local degree wA + wB - 1
    var a = byId(m, idA), b = byId(m, idB);
    if (!a || !b || a === b || a.w < 2 || b.w < 2) return "Only two critical points can be merged.";
    if (a.w + b.w - 1 > m.d) return "A critical point of a map of degree " + m.d + " has local degree at most " + m.d + ".";
    b.w = a.w + b.w - 1;
    m.pts.forEach(function (q) { if (q.to === a.id) q.to = b.id; });
    if (b.to === null && a.to !== null && a.to !== a.id) b.to = a.to;
    if (b.to === a.id) b.to = b.id;
    m.pts = m.pts.filter(function (q) { return q !== a; });
    return null;
  }
  function split(m, id) {             // one simple critical point leaves a critical point of local degree >= 3
    var a = byId(m, id);
    if (!a || a.w < 3) return "Only a critical point of local degree 3 or more can be split.";
    a.w -= 1;
    m.pts.push({ id: m.next++, w: 2, x: a.x + 46, y: a.y + 30, to: null });
    return null;
  }
  function addPoint(m, x, y) { var q = { id: m.next++, w: 1, x: x, y: y, to: null }; m.pts.push(q); return q; }
  function removePoint(m, id) {       // only points of local degree 1
    var a = byId(m, id);
    if (!a) return null;
    if (a.w >= 2) return "A critical point cannot be removed: a map of degree " + m.d + " has " + (2 * m.d - 2) + " of them. Remove its arrow instead.";
    m.pts = m.pts.filter(function (q) { return q !== a; });
    m.pts.forEach(function (q) { if (q.to === id) q.to = null; });
    return null;
  }

  function read(m) {
    var d = m.d, nm = names(m), R = { d: d, errors: [], notes: [], targets: [], names: nm };
    var crit = m.pts.filter(function (q) { return q.w >= 2; });
    var rh = crit.reduce(function (s, q) { return s + q.w - 1; }, 0);
    R.rh = rh;
    if (rh !== 2 * d - 2) R.errors.push("The critical points count " + rh + " with multiplicity; a map of degree " + d + " has " + (2 * d - 2) + ".");
    var pre = {};
    m.pts.forEach(function (q) { if (q.to !== null) (pre[q.to] = pre[q.to] || []).push(q); });
    var order = m.pts.slice().sort(function (a, b) { return a.id - b.id; });
    order.forEach(function (y) {
      if (!pre[y.id]) return;
      var ps = pre[y.id].slice().sort(function (a, b) { return b.w - a.w || a.id - b.id; });
      var sum = ps.reduce(function (s, q) { return s + q.w; }, 0);
      var t = { kind: "point", id: y.id, name: nm[y.id], drawn: ps.map(function (q) { return { id: q.id, name: nm[q.id], e: q.w }; }), sum: sum };
      if (sum > d) {
        R.errors.push("The points drawn over " + nm[y.id] + " have local degrees " + ps.map(function (q) { return q.w; }).join(" + ") +
          " = " + sum + ", more than the degree " + d + ".");
        t.parts = null;
      } else {
        t.parts = ps.map(function (q) { return q.w; });
        for (var i = sum; i < d; i++) t.parts.push(1);
        t.parts.sort(function (a, b) { return b - a; });
      }
      R.targets.push(t);
    });
    order.forEach(function (c) {
      if (c.w < 2 || c.to !== null) return;
      var parts = [c.w]; for (var i = c.w; i < d; i++) parts.push(1);
      R.targets.push({ kind: "free", id: c.id, name: "f(" + nm[c.id] + ")", drawn: [{ id: c.id, name: nm[c.id], e: c.w }], sum: c.w, parts: parts });
    });
    R.free = crit.filter(function (c) { return c.to === null; }).map(function (c) { return nm[c.id]; });
    R.loose = m.pts.filter(function (q) { return q.w === 1 && q.to === null && !pre[q.id]; }).map(function (q) { return nm[q.id]; });
    if (R.errors.length) { R.ok = false; return R; }
    R.ok = true;
    /* marking: per target and length e, k = drawn points of that local degree, mult = parts of that length */
    var anyChoice = false, toolkit = true, sub = true, why = [];
    R.targets.forEach(function (t) {
      var mult = {}, k = {};
      t.parts.forEach(function (e) { mult[e] = (mult[e] || 0) + 1; });
      t.drawn.forEach(function (q) { k[q.e] = (k[q.e] || 0) + 1; });
      t.regular = t.parts[0] === 1;
      t.marks = [];
      Object.keys(mult).map(Number).sort(function (a, b) { return b - a; }).forEach(function (e) {
        var kk = t.kind === "free" && e === 1 ? 0 : (k[e] || 0), mm = mult[e], pos = 1, i;
        for (i = 0; i < kk; i++) pos *= (mm - i);
        t.marks.push({ e: e, k: kk, mult: mm, positions: pos });
        if (pos > 1) anyChoice = true;
        if (e >= 2 && mm >= 2 && kk >= 1) { toolkit = false; sub = false; why.push(kk + " marked point" + (kk > 1 ? "s" : "") + " of local degree " + e + " over " + t.name + ", where the fibre has " + mm + " such points"); }
        if (e === 1 && mm >= 2) {
          if (t.regular && kk >= 1) { toolkit = false; sub = false; why.push(kk + " marked point" + (kk > 1 ? "s" : "") + " over the regular point " + t.name); }
          else if (kk >= 2) { toolkit = false; sub = false; why.push(kk + " marked simple points over " + t.name); }
          else if (kk === 0) toolkit = false;
        }
      });
      t.positions = t.marks.reduce(function (s, x) { return s * x.positions; }, 1);
      t.fibreStr = "(" + t.parts.map(function (e, i) {
        /* stars: the first k parts of each length are the drawn ones */
        var before = 0; for (var j = 0; j < i; j++) if (t.parts[j] === e) before++;
        var kk = (t.kind === "free" && e === 1) ? 0 : (k[e] || 0);
        return e + (before < kk ? "*" : "");
      }).join(",") + ")";
    });
    R.passport = sortDesc(R.targets.filter(function (t) { return !t.regular; }).map(function (t) { return t.parts; }));
    R.label = R.passport.length ? label(R.passport) : "";
    R.regularTargets = R.targets.filter(function (t) { return t.regular; }).length;
    R.positions = R.targets.reduce(function (s, t) { return s * t.positions; }, 1);
    /* key of the orbit-count table (marks on simple points and on regular fibres only) */
    var kb = [], kr = [], cyc = false;
    R.targets.forEach(function (t) {
      t.marks.forEach(function (x) { if (x.e >= 2 && x.mult >= 2 && x.k >= 1) cyc = true; });
      var one = t.marks.filter(function (x) { return x.e === 1; })[0];
      if (t.regular) { if (one && one.k >= 1) kr.push(one.k); }
      else if (one && one.mult >= 2) kb.push(partStr(t.parts) + ":" + one.k);
    });
    kb.sort(); kr.sort(function (x, y) { return y - x; });
    R.r2 = { cycles: cyc, r: kr.length, key: kb.join(",") + "|" + kr.join(",") };
    R.marking = !anyChoice ? "none" : toolkit ? "toolkit" : sub ? "sub" : "other";
    R.markingWhy = why;
    return R;
  }

  /* what the catalogue row says about the marked components H of this drawing */
  function verdict(R, row, tab) {
    if (!row || !row.orbits || !row.orbits.length) return { kind: "nc", text: "not computed" };
    var orbs = row.orbits, n = orbs.length;
    var complete = row.classes && orbs.every(function (o) { return o.walk === "complete"; });
    if (!complete) return { kind: "nc", text: "not computed (the catalogue row is not a complete walk of every braid orbit)" };
    if (R.marking === "none")
      return { kind: "eq", H: n, text: "H = " + n, why: "No marked point of this drawing has a choice of position, so the marked components are the Hurwitz components." };
    var allK = orbs.every(function (o) { return typeof o.k1 === "number" && o.Jb === "exact"; });
    if (!allK) return { kind: "nc", text: "not computed" };
    var sum = orbs.reduce(function (s, o) { return s + o.k1; }, 0);
    if (R.marking === "toolkit")
      return { kind: "eq", H: sum, text: "H = " + sum, why: "The marking of this drawing is the marking of the catalogue: one marked simple point over every critical value whose fibre has two or more simple points." };
    var T = tab && tab.rows[R.d + ":" + R.label], byR = T && !R.r2.cycles ? T[String(R.r2.r)] : null;
    if (byR && typeof byR[R.r2.key] === "number")
      return { kind: "eq", H: byR[R.r2.key], r2: true, text: "H = " + byR[R.r2.key],
               why: "Computed by orbit count, method of the degree 3 run: the group J of the catalogue's walk, with the " +
                    (R.r2.r ? R.r2.r + " regular marked point" + (R.r2.r > 1 ? "s" : "") + " of the drawing added to the walk, " : "") +
                    "acts on the positions of the marked points of this drawing, and H is the number of its orbits, summed over the Hurwitz components." };
    var whyNot = R.r2.cycles ? "The drawing marks a point of local degree 2 or more where the fibre has several such points; no method for this is registered yet."
      : !T ? "The orbit count for markings other than the catalogue's has no table for these branch data. It covers degrees 2 to 5, where every walk is complete and the count was finished."
      : !byR ? "The orbit count is done for at most " + (Object.keys(T).length - 1) + " regular marked point" + (Object.keys(T).length - 1 === 1 ? "" : "s") + " with these branch data; the drawing has " + R.r2.r + "."
      : "This marking has too many positions for the orbit count that was run.";
    if (R.marking === "sub") {
      if (sum === n) return { kind: "eq", H: n, text: "H = " + n, why: "The drawing marks fewer points than the catalogue does. With the catalogue's marking every Hurwitz component stays in one piece, so it does with fewer marks." };
      return { kind: "range", lo: n, hi: sum, text: n + " \u2264 H \u2264 " + sum, why: "The drawing marks fewer points than the catalogue does: at least one marked component over every Hurwitz component, at most the catalogue's count. The exact number is not computed. " + whyNot };
    }
    return { kind: "nc", text: "not computed", why: "This marking is not in the catalogue: " + R.markingWhy.join("; ") + ". " + whyNot };
  }

  function encode(m) {
    return m.d + ";" + m.pts.map(function (q) { return [q.id, q.w, Math.round(q.x), Math.round(q.y), q.to === null ? 0 : q.to].join(","); }).join(";");
  }
  function decode(s) {
    try {
      var a = s.split(";"), d = parseInt(a[0], 10), pts = [], mx = 0;
      if (!(d >= 2 && d <= 8)) return null;
      for (var i = 1; i < a.length; i++) {
        var b = a[i].split(",").map(Number);
        if (b.length !== 5 || b.some(isNaN) || b[1] < 1 || b[1] > d) return null;
        pts.push({ id: b[0], w: b[1], x: b[2], y: b[3], to: b[4] === 0 ? null : b[4] }); mx = Math.max(mx, b[0]);
      }
      var ids = {}; pts.forEach(function (q) { ids[q.id] = 1; });
      if (pts.some(function (q) { return q.to !== null && !ids[q.to]; })) return null;
      if (pts.reduce(function (s, q) { return s + (q.w >= 2 ? q.w - 1 : 0); }, 0) !== 2 * d - 2) return null;
      return { d: d, pts: pts, next: mx + 1 };
    } catch (e) { return null; }
  }

  var api = { start: start, byId: byId, clone: clone, names: names, merge: merge, split: split, addPoint: addPoint,
              removePoint: removePoint, read: read, verdict: verdict, label: label, partStr: partStr, sortDesc: sortDesc,
              encode: encode, decode: decode };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.HurwitzCore = api;
})(typeof window !== "undefined" ? window : this);
