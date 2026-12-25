/* Family records t10a, t10b of the "Degree 4 and up" viewers: the two degree 10 families built like T6 (10 = 2 ∘ 5), j = 1 and j = 2.
   Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special/ADDENDUM.md (b). */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE } = root.DGE4_TXT, { rat, mobius, compose, mul, sub, add } = G, sq = z => mul(z, z);
  const TESTS = { 1: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; 1628 points are undecided here and in the exact test alike. All 176 points coloured by the formula are confirmed. Near k = ∞, 25 points: 9 are coloured period 2 where the exact orbit has not converged (by the atlas’s counting rule these 9 count as wrong, a colour without support), wrong period 1, 5 undecided on both sides. Near k = 0, 25 points: all inside the disc of the formula. Right pane, 600 points at three maps: wrong period 0, 2 undecided although a cycle attracts (period 3, multiplier modulus 0.896; 600 steps). The cycle test was repaired on 2026-12-24 after a fault found on these two pages (an orbit that comes close to ∞ rests near the repelling forced fixed point for up to about 100 steps and was reported as period 1 at 3 of 2000 points of T10b); those points are now undecided, and the pages T10a and T10b give the same answer at all 2000 points.</p>', 2: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; 1628 points are undecided here and in the exact test alike. All 176 points coloured by the formula are confirmed. Near k = ∞, 25 points: 14 are coloured period 2 where the exact orbit has not converged (by the atlas’s counting rule these 14 count as wrong, a colour without support), wrong period 1. Near k = 0, 25 points: all inside the disc of the formula. Right pane, 600 points at three maps: wrong period 0, 1 undecided although a cycle attracts. The cycle test was repaired on 2026-12-24 after a fault found on these two pages (an orbit that comes close to ∞ rests near the repelling forced fixed point for up to about 100 steps and was reported as period 1 at 3 of 2000 points of T10b); those points are now undecided, and the pages T10a and T10b give the same answer at all 2000 points.</p>' };
  function make(j, id, name) {
    const a = [Math.cos(2 * Math.PI * j / 5), Math.sin(2 * Math.PI * j / 5)], a2 = sq(a), AI = mul([0, 1], sub([1, 0], a));   // A(i) = i + a/i = i(1 - a)
    const other = j === 1 ? ['t10b', 'T10b'] : ['t10a', 'T10a'], wj = j === 1 ? 'ω' : 'ω²';
    FAM[id] = { id, name, param: 'k', deg: 10, paramMap: 'f', escape: false, window: [0, 0, 0.15], dwindow: [0, 0, 4], invh: 8, k0: [-0.0025, 0.0825], testMaps: [[-0.0025, 0.0825], [0.0375, -0.0925], [-0.0625, 0.0025]],
      build(k) {
        if (G.abs(k) < 1e-300) return null;
        const beta = { N: [[0, 1], mul([0, 1], k)], D: [[1, 0], [-k[0], -k[1]]] }, r = rat([0, [5 * a2[0], 5 * a2[1]], 0, [-5 * a[0], -5 * a[1]], 0, 1], [1]), A = rat([a, 0, 1], [0, 1]),
          X = rat([1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1], [0, 0, 0, 0, 0, 1]), mu = mobius(0, -1, 1, 0), B = compose(beta, r); if (!B) return null;
        const b2 = [mul([0, 1], add([1, 0], [2 * k[0], 2 * k[1]])), sub([1, 0], [2 * k[0], 2 * k[1]])], m = mul([0, 20], k);
        return { maps: { f: compose(A, B), g: compose(beta, X), U: compose(A, compose(mu, B)) }, start: [add(sq(b2[0]), mul(a, sq(b2[1]))), mul(b2[0], b2[1])],
          forced: [{ name: 'A(i)', map: 'f', at: [AI, [1, 0]], mult: m, captures: true }, { name: 'i', map: 'g', at: [[0, 1], [1, 0]], mult: m, captures: true }, { name: 'A(i)', map: 'U', at: [AI, [1, 0]], mult: null, captures: false }] };
      },
      punctures: [{ n: 1, at: [0, 0], kind: 'u', h: 0.03, text: 'k = 0. Kind not decided.' }, { n: 2, at: 'inf', kind: 'h', text: 'k = ∞: the multiplier 20ik tends to ∞.' }],
      maps: [['f', 'f = A∘B'], ['g', 'partner g = B∘A'], ['U', 'U = A∘μ∘B, commutes with f']],
      title: name + ': a degree 10 curve from the factorisation 10 = 2 ∘ 5', forcedLegend: 'the forced fixed point A(i) (formula |20k| < 1)',
      raw: '<p><b>RAW: one session.</b> The construction and its identities were checked exactly over a finite field in this session only (200 random points per identity, three seeds). One independent verifier confirmed that degree 10 carries two such families of f over one family of g, not conjugate to each other (2026-12-24). The multiplier 20ik: by hand, one session. Pictures: numerical illustrations, not theorems.</p>' + TESTS[j] + RAW_RULE,
      text: '<p class="small">The two families of degree 10: <a href="../t10a/index.html">T10a</a> (A = z + ω/z) · <a href="../t10b/index.html">T10b</a> (A = z + ω²/z). The degree 6 analogue: <a href="../t6/index.html">T6</a>.</p>' +
        '<p><b>The family.</b> Put ω = e<sup>2πi/5</sup>, A(z) = z + ' + wj + '/z, β<sub>k</sub>(X) = i(1 + kX)/(1 − kX) and B(y) = β<sub>k</sub>(y⁵ − 5' + wj + 'y³ + 5' + (j === 1 ? 'ω²' : 'ω⁴') + 'y). The maps are ' +
        '<span class="m">f = A∘B&nbsp;&nbsp; and its partner&nbsp;&nbsp; g = B∘A : z ↦ β<sub>k</sub>(z⁵ + 1/z⁵),</span>both of degree 10. The parameter pane is drawn for f. ' +
        'The partner g is the same map on the pages T10a and T10b; the two maps f are different.</p>' +
        '<p><b>Critical orbits of g.</b> Critical values β<sub>k</sub>(∞) = −i, β<sub>k</sub>(2) and β<sub>k</sub>(−2). The first is preperiodic: −i ↦ i ↦ i, and the fixed point i has multiplier 20ik. The other two are tied by the relation.</p>' +
        '<p><b>The relation.</b> With μ(z) = −1/z the map <span class="m">U = A∘μ∘B</span> has degree 10, commutes with f, is different from f, and U∘U = f∘f. It exchanges the two free critical orbits, one step later.</p>' +
        '<p><b>What to look at.</b> Inside |k| = 1/20 the forced fixed point attracts. The pages T10a and T10b give the same answer at all 2000 points of the first window.</p>' };
  }
  make(1, 't10a', 'T10a'); make(2, 't10b', 'T10b');
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
