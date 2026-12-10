/* Pure portrait logic (no DOM). Browser: window.PortraitCore. Node: module.exports.
 *
 * A reduced portrait ("shape") is {weights, next}: r essential vertices, vertex i has one
 * arrow, to next[i]. Lengths a_i >= 1 expand arrow i into a path of a_i steps through
 * a_i - 1 new plain vertices (weight 1). Rule (W): the weights of the preimages of any
 * vertex add up to at most 3.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PortraitCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  function nCritical(shape) {
    var m = 0;
    while (m < shape.weights.length && shape.weights[m] >= 2) m++;
    return m;
  }

  /* Expand (shape, lengths) into a portrait {types, weights, tau, M, essentialIndex, paths}.
   * Essential vertices keep indices 0..r-1; plain vertices are appended in arrow order.
   * paths[i] = list of vertices along arrow i, from i to next[i] (length a_i + 1). */
  function expand(shape, lengths) {
    var r = shape.weights.length, m = nCritical(shape);
    var weights = shape.weights.slice();
    var tau = new Array(r);
    var paths = [];
    var nv = r;
    for (var i = 0; i < r; i++) {
      var a = lengths[i];
      if (!(a >= 1) || Math.floor(a) !== a) throw new Error("bad length " + a + " at arrow " + i);
      var path = [i], prev = i;
      for (var s = 1; s < a; s++) {
        var v = nv++;
        weights.push(1);
        tau[prev] = v;
        path.push(v);
        prev = v;
      }
      tau[prev] = shape.next[i];
      path.push(shape.next[i]);
      paths.push(path);
    }
    var essentialIndex = [];
    for (var e = 0; e < r; e++) essentialIndex.push(e);
    return { types: shape.weights.slice(0, m), weights: weights, tau: tau, M: nv,
             m: m, r: r, essentialIndex: essentialIndex, paths: paths };
  }

  /* Incoming weight of every vertex: sum of weights of u with tau(u) = v. */
  function inWeights(portrait) {
    var w = new Array(portrait.tau.length).fill(0);
    for (var u = 0; u < portrait.tau.length; u++) w[portrait.tau[u]] += portrait.weights[u];
    return w;
  }

  /* Rule (W) on the expanded portrait. Returns {ok, vertex, weight} (vertex = first offender). */
  function isAllowed(shape, lengths) {
    var p = expand(shape, lengths);
    var w = inWeights(p);
    for (var v = 0; v < w.length; v++) {
      if (w[v] > 3) return { ok: false, vertex: v, weight: w[v], portrait: p };
    }
    return { ok: true, vertex: null, weight: null, portrait: p };
  }

  function permutations(arr) {
    if (arr.length <= 1) return [arr.slice()];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var rest = arr.slice(0, i).concat(arr.slice(i + 1));
      var sub = permutations(rest);
      for (var j = 0; j < sub.length; j++) out.push([arr[i]].concat(sub[j]));
    }
    return out;
  }

  /* All weight-preserving permutations sigma (as arrays: sigma[i]) of a vertex set. */
  function weightPreservingPerms(weights) {
    var groups = {};
    weights.forEach(function (w, i) { (groups[w] = groups[w] || []).push(i); });
    var keys = Object.keys(groups);
    var result = [new Array(weights.length)];
    keys.forEach(function (k) {
      var idx = groups[k], perms = permutations(idx), next = [];
      result.forEach(function (partial) {
        perms.forEach(function (pm) {
          var s = partial.slice();
          for (var t = 0; t < idx.length; t++) s[idx[t]] = pm[t];
          next.push(s);
        });
      });
      result = next;
    });
    return result;
  }

  /* Symmetries of a shape: weight-preserving sigma with sigma(next(i)) = next(sigma(i)). Brute force. */
  function symmetries(shape) {
    var all = weightPreservingPerms(shape.weights), out = [];
    for (var k = 0; k < all.length; k++) {
      var s = all[k], ok = true;
      for (var i = 0; i < s.length && ok; i++) if (s[shape.next[i]] !== shape.next[s[i]]) ok = false;
      if (ok) out.push(s);
    }
    return out;
  }

  function lexLess(a, b) {
    for (var i = 0; i < a.length; i++) { if (a[i] !== b[i]) return a[i] < b[i]; }
    return false;
  }

  /* Image of a length vector under a symmetry: arrow i goes to arrow sigma(i). */
  function transportLengths(sigma, lengths) {
    var out = new Array(lengths.length);
    for (var i = 0; i < lengths.length; i++) out[sigma[i]] = lengths[i];
    return out;
  }

  var symCache = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function symsCached(shape) {
    if (!symCache) return symmetries(shape);
    var s = symCache.get(shape);
    if (!s) { s = symmetries(shape); symCache.set(shape, s); }
    return s;
  }

  /* Lexicographically least length vector in the orbit under the symmetries. */
  function canonicalLengths(shape, lengths) {
    var syms = symsCached(shape), best = lengths.slice();
    for (var k = 0; k < syms.length; k++) {
      var c = transportLengths(syms[k], lengths);
      if (lexLess(c, best)) best = c;
    }
    return best;
  }

  /* Per vertex [preperiod, period]; for critical vertices only in .crit; |P| in .P. */
  function orbitOf(tau, v) {
    var seen = {}, seq = [], x = v;
    while (seen[x] === undefined) { seen[x] = seq.length; seq.push(x); x = tau[x]; }
    return { preperiod: seen[x], period: seq.length - seen[x] };
  }

  function orbitData(portrait) {
    var tau = portrait.tau, m = portrait.types.length;
    var crit = [], P = {};
    for (var c = 0; c < m; c++) {
      var o = orbitOf(tau, c);
      crit.push([o.preperiod, o.period]);
      var x = tau[c];
      for (var s = 0; s < o.preperiod + o.period; s++) { P[x] = true; x = tau[x]; }
    }
    var Plist = Object.keys(P).map(Number).sort(function (a, b) { return a - b; });
    return { crit: crit, P: Plist.length, Pset: Plist, M: tau.length };
  }

  /* All compositions (a_i >= 1) with sum <= Mmax, allowed and canonical, sorted by M then lex. */
  function enumerate(shape, Mmax) {
    var r = shape.weights.length, out = [], cur = new Array(r);
    function rec(i, sum) {
      if (i === r) {
        var L = cur.slice();
        if (!isAllowed(shape, L).ok) return;
        var c = canonicalLengths(shape, L);
        if (lexLess(c, L)) return;
        out.push(L);
        return;
      }
      var rest = r - i - 1;
      for (var a = 1; sum + a + rest <= Mmax; a++) { cur[i] = a; rec(i + 1, sum + a); }
    }
    if (Mmax >= r) rec(0, 0);
    out.sort(function (x, y) {
      var sx = sum(x), sy = sum(y);
      if (sx !== sy) return sx - sy;
      return lexLess(x, y) ? -1 : (lexLess(y, x) ? 1 : 0);
    });
    return out;
  }

  function sum(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s; }

  /* Minimal sets S of arrows such that "every arrow in S has length 1" (the others length 2)
   * is not allowed. Sorted by size then lex. */
  function minimalForbidden(shape) {
    var r = shape.weights.length, forb = [];
    for (var mask = 0; mask < (1 << r); mask++) {
      var L = [];
      for (var i = 0; i < r; i++) L.push((mask >> i) & 1 ? 1 : 2);
      if (!isAllowed(shape, L).ok) forb.push(mask);
    }
    var minimal = forb.filter(function (m) {
      return !forb.some(function (m2) { return m2 !== m && (m2 & m) === m2; });
    });
    var sets = minimal.map(function (m) {
      var s = [];
      for (var i = 0; i < r; i++) if ((m >> i) & 1) s.push(i);
      return s;
    });
    sets.sort(function (a, b) { return a.length - b.length || (lexLess(a, b) ? -1 : 1); });
    return sets;
  }

  function vertexLabel(shape, v) {
    var m = nCritical(shape), r = shape.weights.length;
    if (v < m) return "c" + (v + 1);
    if (v < r) return "j" + (v - m + 1);
    return "plain point";
  }

  function arrowLetter(i) { return String.fromCharCode(97 + i); }

  /* ---------- local degree data (fibres) ----------
   * A cubic map has 4 = sum (e - 1) over its critical points. The marked critical points have local
   * degrees `types`; the free critical point has local degree e with e - 1 = 4 - sum (t - 1). */
  function freeDegree(types) {
    var s = 0;
    for (var i = 0; i < types.length; i++) s += types[i] - 1;
    return 5 - s;
  }

  /* Fibre of every vertex v of an expanded portrait that has an arrow into it: the local degrees of
   * the marked points mapping to v, each starred, largest first, then unstarred 1's up to total 3.
   * byVertex[v] = {text, total, over (total > 3)} or null when nothing maps to v. */
  function fibres(portrait) {
    var n = portrait.tau.length, pre = [];
    for (var v = 0; v < n; v++) pre.push([]);
    for (var u = 0; u < n; u++) pre[portrait.tau[u]].push(portrait.weights[u]);
    return pre.map(function (ds) {
      if (!ds.length) return null;
      ds.sort(function (a, b) { return b - a; });
      var tot = 0, tok = ds.map(function (d) { tot += d; return d + "*"; });
      for (var k = tot; k < 3; k++) tok.push("1");
      return { text: "(" + tok.join(",") + ")", total: tot, over: tot > 3 };
    });
  }

  var FIBRE_ORDER = ["(3*)", "(3)", "(2,1)", "(2*,1*)", "(2*,1)", "(1*,1*,1*)", "(1*,1*,1)", "(1*,1,1)"];
  var CLASS_OF = { "(2*,1*)": "(2,1)", "(2*,1)": "(2,1)", "(3*)": "(3)", "(1*,1*,1*)": "(1*,1*,1)" };

  /* A multiset of fibre strings written with exponents in a fixed order, e.g. "(2,1)^4 (1*,1*,1)^2". */
  function formatFibres(list) {
    var count = {};
    list.forEach(function (t) { count[t] = (count[t] || 0) + 1; });
    var keys = Object.keys(count).sort(function (a, b) {
      var ia = FIBRE_ORDER.indexOf(a), ib = FIBRE_ORDER.indexOf(b);
      if (ia < 0) ia = 99; if (ib < 0) ib = 99;
      return ia - ib || (a < b ? -1 : a > b ? 1 : 0);
    });
    return keys.map(function (k) { return k + (count[k] > 1 ? "^" + count[k] : ""); }).join(" ");
  }

  /* Local degree data of the portrait (shape, lengths):
   *   byVertex  fibre per vertex of expand(shape, lengths) (see fibres)
   *   free      fibre of the free critical value: "(2,1)" or "(3)"
   *   fibres    all fibres of points with an arrow into them, plus the free one ("fibres:" line)
   *   formal    the same without the (1*,1,1) fibres
   *   cls       the "class:" line: drop (1*,1,1); (2*,1*), (2*,1) -> (2,1); (3*) -> (3);
   *             (1*,1*,1*) -> (1*,1*,1)
   *   ok        false when some point gets local degrees adding to more than 3 (not a portrait) */
  function fibreProfile(shape, lengths) {
    var p = expand(shape, lengths), f = fibres(p), list = [], ok = true;
    f.forEach(function (x) { if (x) { list.push(x.text); if (x.over) ok = false; } });
    var free = freeDegree(p.types) === 3 ? "(3)" : "(2,1)";
    var all = list.concat([free]);
    var formal = all.filter(function (t) { return t !== "(1*,1,1)"; });
    var cls = formal.map(function (t) { return CLASS_OF[t] || t; });
    return { byVertex: f, free: free, ok: ok, fibres: formatFibres(all), formal: formatFibres(formal),
             cls: formatFibres(cls), M: p.M };
  }

  /* ---------- names shown to the reader ----------
   * Internal ids (A1-s12 etc.) stay in the data and in URL hashes. A family is named by local degrees,
   * a reduced portrait by its number in the family list (the digits of its id), a portrait by that
   * number and its lengths. */
  function shapeTypes(shape) { return shape.weights.slice(0, nCritical(shape)); }
  function familyName(types) { return "marked " + types.join(",") + " · free " + freeDegree(types); }
  function familyHandle(types) { return types.join(",") + " | " + freeDegree(types); }
  function shapeNumber(shape) {
    var m = /(\d+)$/.exec(shape.id);
    return m ? parseInt(m[1], 10) : null;
  }
  function shapeName(shape) { return "no. " + shapeNumber(shape); }
  function shapeHandle(shape) { return familyHandle(shapeTypes(shape)) + " · " + shapeName(shape); }
  function portraitName(shape, lengths, withHandle) {
    return (withHandle ? shapeHandle(shape) : shapeName(shape)) + ", lengths (" + lengths.join(",") + ")";
  }

  return {
    nCritical: nCritical, expand: expand, inWeights: inWeights, isAllowed: isAllowed,
    symmetries: symmetries, weightPreservingPerms: weightPreservingPerms,
    canonicalLengths: canonicalLengths, transportLengths: transportLengths,
    orbitData: orbitData, orbitOf: orbitOf, enumerate: enumerate, minimalForbidden: minimalForbidden,
    vertexLabel: vertexLabel, arrowLetter: arrowLetter, lexLess: lexLess, sum: sum,
    freeDegree: freeDegree, fibres: fibres, fibreProfile: fibreProfile, formatFibres: formatFibres,
    shapeTypes: shapeTypes, familyName: familyName, familyHandle: familyHandle, shapeNumber: shapeNumber,
    shapeName: shapeName, shapeHandle: shapeHandle, portraitName: portraitName
  };
});
