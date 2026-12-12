/* X31 (copy of surface_x04/x04_core.js; marking map [1, 2, 3, 3, 4]: +1 -> g(1) -> g^2(1) -> g^3(1) fixed (not critical: not a marked
 * cycle); inf fixed (critical): the only marked cycle, entry 0). X04 docstring: the cubic colouring rule (Amendment 2, site/js/cubic_core.js, used unchanged via require/window.CubicCore) applied to
 * g(w) = A (w^3 - 3w) + B: free critical point -1; marked points (decision D3, RESULT.md) in the order
 *   0: +1 (critical), 1: g(1) = c, 2: g^2(1), 3: g^3(1), 4: infinity (critical, fixed);
 * map [1, 2, 3, 3, 4]: +1 -> g(1) -> g^2(1) -> g^3(1) fixed (not critical, so not a marked cycle); the only marked cycle is (infinity) [cycle 0, entry 0].
 * coefficients (z1 : z2) -> (B z2^3 - 3A z1 z2^2 + A z1^3 : z2^3): a = [B, -3A, 0, A], b = [1, 0, 0, 0].
 * Browser: window.X31Core. Node: module.exports. Complex numbers [re, im]. */
(function (root, factory) {
  var api = factory(typeof module === "object" && module.exports ? require("../site/js/cubic_core.js") : root.CubicCore);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.X31Core = api;
})(typeof self !== "undefined" ? self : this, function (CC) {
  "use strict";
  var MEMBER = { map: [1, 2, 3, 3, 4] };
  var CLS = { marked: [{ name: "+1", critical: true }, { name: "g(1)", critical: false }, { name: "g^2(1)", critical: false },
                       { name: "g^3(1)", critical: false }, { name: "inf", critical: true }] };
  var STRUCT = CC.cycleStructure(MEMBER, CLS);
  function gmap(A, B, w) {   // A (w^3 - 3w) + B
    var w2 = CC.cmul(w, w), w3 = CC.cmul(w2, w);
    return CC.cadd(CC.cmul(A, CC.csub(w3, CC.cscale(w, 3))), B);
  }
  function hom(w) { return CC.normalize([w, [1, 0]]); }
  function coefsOf(A, B) {
    return CC.normalizeCoefs([B, CC.cscale(A, -3), [0, 0], A, [1, 0], [0, 0], [0, 0], [0, 0]]);
  }
  function cyclePtsOf(A, B) {
    var c1 = gmap(A, B, [1, 0]), c2 = gmap(A, B, c1), c3 = gmap(A, B, c2);
    var pts = [hom([1, 0]), hom(c1), hom(c2), hom(c3), [[1, 0], [0, 0]]];
    return STRUCT.map(function (s) {
      return { pt: pts[s.i], cyc: s.cyc, i: s.i, pos: s.pos, n: s.n, base: s.base, g: s.g, entry: s.entry };
    });
  }
  /* fate of the free critical point -1 at (A, B) (double precision; opts as CubicCore.fate: K, delta, tolP) */
  function paramFate(A, B, opts) {
    opts = opts || {};
    var o = { K: opts.K, delta: opts.delta, tolP: opts.tolP, coefs: coefsOf(A, B), cyclePts: cyclePtsOf(A, B) };
    if (o.K === undefined) delete o.K;
    if (o.delta === undefined) delete o.delta;
    if (o.tolP === undefined) delete o.tolP;
    return CC.fate(MEMBER, CLS, [0, 0], hom([-1, 0]), o);
  }
  return { CC: CC, MEMBER: MEMBER, CLS: CLS, STRUCT: STRUCT, gmap: gmap, coefsOf: coefsOf, cyclePtsOf: cyclePtsOf,
           paramFate: paramFate, fateCode: CC.fateCode, colourOf: CC.colourOf };
});
