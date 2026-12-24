/* Family record t4 of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE, RAW_PENDING } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  const RAW_HEAD_T4 = '<p><b>RAW: one session.</b> Formulas of this family: confirmed by one independent verifier. Pictures: numerical illustrations, not theorems.</p>' +
    '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 2 (period 10, multiplier modulus 0.9645). ' +
    'Near the puncture k = 0, 25 points: 9 differ, all on one cycle of period 2 whose multiplier modulus is between 0.992 and 0.9997 there (4 undecided here; 5 coloured here while the exact test saw no convergence yet). ' +
    'Near k = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>';
  /* ---------- T4 ---------- */
  const s2 = Math.SQRT2, p4 = -1 + s2, q4 = -1 - s2;
  FAM.t4 = { id: 't4', name: 'T4', param: 'k', deg: 4, paramMap: 'f', escape: false, window: [0, 0, 2.2], dwindow: [0, 0, 4],
    build(k) {
      if (G.abs(k) < 1e-300) return null;
      const beta = { N: [[-6 * p4 - 2 * q4 * k[0], -2 * q4 * k[1]], [p4 - q4 * k[0], -q4 * k[1]]], D: [[-6 - 2 * k[0], -2 * k[1]], [1 - k[0], -k[1]]] };
      const r = rat([1, 0, 1], [0, 1]), A = rat([0, 0, 1], [1]), X = rat([1, 0, 0, 0, 1], [0, 0, 1]), mu = mobius(-1, 1, 1, 1), B = compose(beta, r);
      if (!B) return null;
      const w0 = [[p4 - q4 * k[0], -q4 * k[1]], [1 - k[0], -k[1]]], lam = div([4 * p4, 0], k);
      return { maps: { f: compose(A, B), g: compose(beta, X), U: compose(A, compose(mu, B)) }, start: [sq(w0[0]), sq(w0[1])],
        forced: [{ name: 'q²', map: 'f', at: [[q4 * q4, 0], [1, 0]], mult: lam, captures: true }, { name: 'q', map: 'g', at: [[q4, 0], [1, 0]], mult: lam, captures: true },
          { name: 'q²', map: 'U', at: [[q4 * q4, 0], [1, 0]], mult: null, captures: false }] };
    },
    punctures: [{ n: 1, at: [0, 0], kind: 'h', text: 'k = 0: the map tends to the constant p² away from two points; the multiplier 4p/k of the fixed point q² tends to ∞.' },
      { n: 2, at: 'inf', kind: 'h', text: 'k = ∞: the map tends to the constant q² away from two points; the multiplier 4p/k of the fixed point q² tends to 0.' }],
    special: [{ at: [p4, 0], text: 'k = p: postcritically finite' }, { at: [-p4, 0], text: 'k = −p: postcritically finite' }, { at: [0, p4], text: 'k = ip: postcritically finite' }, { at: [0, -p4], text: 'k = −ip: postcritically finite' }],
    maps: [['f', 'f = A∘B'], ['g', 'partner g = B∘A'], ['U', 'U = A∘μ∘B, commutes with f']],
    title: 'T4: a degree 4 curve with a hidden second map', forcedLegend: 'the forced fixed point q² (formula |4p/k| < 1)', invh: 1, k0: [-1.05, 0.12], testMaps: [[-1.05, 0.12], [1.05, 0.1], [0.3, 0.9]],
    raw: RAW_HEAD_T4 + RAW_RULE,
    text: '<p><b>The family.</b> Put p = −1 + √2 and q = −1 − √2. For a parameter k let β<sub>k</sub> be the Möbius map with ' +
      '<span class="m">(β<sub>k</sub>(X) − p) / (β<sub>k</sub>(X) − q) = k (X + 2) / (X − 6).</span>' +
      'With A(z) = z² and B(w) = β<sub>k</sub>(w + 1/w) the maps are <span class="m">f = A∘B : w ↦ β<sub>k</sub>(w + 1/w)²&nbsp;&nbsp; and its partner&nbsp;&nbsp; g = B∘A : z ↦ β<sub>k</sub>(z² + 1/z²),</span>' +
      'both of degree 4, with B∘f = g∘B. The parameter pane is drawn for f.</p>' +
      '<p><b>Critical orbits of f.</b> Six critical points, four critical values: p², 0, ∞ and β<sub>k</sub>(2)². The value p² lands on the fixed point q², whose multiplier is 4p/k. ' +
      'The values 0 and ∞ have the same image β<sub>k</sub>(∞)². So two critical orbits remain, those of x = β<sub>k</sub>(2)² and y = β<sub>k</sub>(∞)² (marked “start”), on a curve with one parameter: they are tied by a relation.</p>' +
      '<p><b>The relation.</b> With μ(z) = (1 − z)/(1 + z) the map <span class="m">U = A∘μ∘B</span> also has degree 4, commutes with f, is different from f, and U∘U = f∘f. ' +
      'It carries each of the two orbits to the other, one step later: U(x) = f(y) and U(y) = f(x). The relation is not a merger of the two orbits ' +
      'and no symmetry of f exchanges them (argument confirmed by the verifier, read by one reader); the tie is a second map commuting with f. Choose U in the menu of the right pane: since U∘U = f∘f it has the same Julia set as f, while the periods, and so the colours, may differ.</p>' +
      '<p><b>What to look at.</b> Outside the circle |k| = 4p ≈ 1.657 the fixed point q² attracts and takes both free orbits (plain blue, by the formula). Inside, the small copies belong to other cycles. ' +
      'At k = ±p and k = ±ip the map is postcritically finite. The two punctures k = 0 and k = ∞ are honest: fixed point multipliers grow without bound there ' +
      '(at k = 0 like 1/k; at k = ∞ like √k, measured). Use “switch to 1/k” to see the puncture at ∞.</p>' +
      '<p class="small">Sources: the factorisation f = A∘B, g = B∘A as a source of such curves is in arXiv:1607.04471 (Conjecture 4.8 there describes relations given by a commuting map). ' +
      'Family, formulas and the statement that the relation is neither a critical orbit merger nor a symmetry: confirmed by one independent verifier of this project. ' +
      'The commuting form with U: this session only, checked at 200 random points per identity in double precision.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
