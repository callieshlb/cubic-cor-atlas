/* Family record t6 of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE, RAW_CONFIRMED } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  /* ---------- T6 ---------- */
  const AI = mul([0, 1], sub([1, 0], w3));
  FAM.t6 = { id: 't6', name: 'T6', param: 'k', deg: 6, paramMap: 'f', escape: false, window: [0, 0, 0.6], dwindow: [0, 0, 4], invh: 0.6, k0: [0, -0.145], testMaps: [[0.2, 0.1], [0.05, 0.02], [-0.3, 0.35]],
    build(k) {
      if (G.abs(k) < 1e-300) return null;
      const beta = { N: [[0, 1], mul([0, 1], k)], D: [[1, 0], [-k[0], -k[1]]] }, r = rat([0, [-3 * w3[0], -3 * w3[1]], 0, 1], [1]), A = rat([w3, 0, 1], [0, 1]),
        X = rat([1, 0, 0, 0, 0, 0, 1], [0, 0, 0, 1]), mu = mobius(0, -1, 1, 0), B = compose(beta, r); if (!B) return null;
      const b2 = [mul([0, 1], add([1, 0], [2 * k[0], 2 * k[1]])), sub([1, 0], [2 * k[0], 2 * k[1]])], m = mul([0, -12], k);       // beta(2) as a homogeneous pair
      return { maps: { f: compose(A, B), g: compose(beta, X), U: compose(A, compose(mu, B)) }, start: [add(sq(b2[0]), mul(w3, sq(b2[1]))), mul(b2[0], b2[1])],
        forced: [{ name: 'A(i)', map: 'f', at: [AI, [1, 0]], mult: m, captures: true }, { name: 'i', map: 'g', at: [[0, 1], [1, 0]], mult: m, captures: true }, { name: 'A(i)', map: 'U', at: [AI, [1, 0]], mult: null, captures: false }] };
    },
    punctures: [{ n: 1, at: [0, 0], kind: 'h', h: 0.05, text: 'k = 0: fixed point multipliers grow without bound (measured).' },
      { n: 2, at: 'inf', kind: 'h', text: 'k = ∞: a different puncture; the multiplier −12ik tends to ∞. Two fixed points merge with multipliers m tending to −1; they attract on the side Im k > 0 and repel on the side Im k < 0 ((m + 1)k tends to about 1.0556 i, measured by the verifier).' }],
    maps: [['f', 'f = A∘B'], ['g', 'partner g = B∘A'], ['U', 'U = A∘μ∘B, commutes with f']],
    title: 'T6: a degree 6 curve from the factorisation 6 = 2 ∘ 3', forcedLegend: 'the forced fixed point A(i) (formula |12k| < 1)',
    raw: RAW_CONFIRMED + '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; 1846 points are undecided here and in the exact test alike; ' +
      '2 further points are undecided here where the exact test reports a fixed point, doubtfully (the derivative there has modulus 6.6). Near k = 0, 25 points: 0 differ. Near k = ∞, 25 points: 12 are coloured period 2 here while the exact orbit, ' +
      'still approaching a cycle of period 2 with multiplier modulus about 0.9997, has not converged; 0 differ otherwise. Right pane, 600 points at three maps: wrong period 0, 2 undecided where the exact test reports a cycle doubtfully.</p>' + RAW_RULE,
    text: '<p><b>The family.</b> Put ω = e<sup>2πi/3</sup>, A(z) = z + ω/z, β<sub>k</sub>(X) = i(1 + kX)/(1 − kX) and B(y) = β<sub>k</sub>(y³ − 3ωy). The maps are ' +
      '<span class="m">f = A∘B&nbsp;&nbsp; and its partner&nbsp;&nbsp; g = B∘A : z ↦ β<sub>k</sub>(z³ + 1/z³),</span>both of degree 6. The parameter pane is drawn for f.</p>' +
      '<p><b>Critical orbits of g.</b> Critical values β<sub>k</sub>(∞) = −i, β<sub>k</sub>(2) and β<sub>k</sub>(−2). The first is preperiodic: −i ↦ i ↦ i, and the fixed point i has multiplier −12ik. The other two are tied by the relation. (f has 9 critical points, 10 with multiplicity.)</p>' +
      '<p><b>The relation.</b> With μ(z) = −1/z the map <span class="m">U = A∘μ∘B</span> has degree 6, commutes with f, is different from f, and U∘U = f∘f. It exchanges the two free critical orbits, one step later. By arguments of one verifier, not yet read by a second party: f has no symmetry for any k, the maps at different k are not conjugate, and no relation f<sup>m</sup>(c) = f<sup>n</sup>(c′) between the two free critical values holds on the family.</p>' +
      '<p><b>What to look at.</b> Inside |k| = 1/12 the forced fixed point attracts. The punctures k = 0 and k = ∞ are different; use “switch to 1/k” for the second.</p>' +
      '<p class="small">Sources: arXiv:1607.04471 for curves coming from a factorisation. The identities, the invariant conic x² − xy + y² = 3ω for the pair of orbits, the multiplier −12ik and the two different punctures: confirmed by one independent verifier. ' +
      'The commuting form with U: this session only, checked at 200 random points per identity in double precision. Not checked by anyone: that the curve contains infinitely many postcritically finite maps.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
