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

  return {
    nCritical: nCritical, expand: expand, inWeights: inWeights, isAllowed: isAllowed,
    symmetries: symmetries, weightPreservingPerms: weightPreservingPerms,
    canonicalLengths: canonicalLengths, transportLengths: transportLengths,
    orbitData: orbitData, orbitOf: orbitOf, enumerate: enumerate, minimalForbidden: minimalForbidden,
    vertexLabel: vertexLabel, arrowLetter: arrowLetter, lexLess: lexLess, sum: sum
  };
});
