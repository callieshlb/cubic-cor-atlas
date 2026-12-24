/* Family record c4 of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE, RAW_CONFIRMED } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  /* ---------- C4 ---------- */
  const fb0 = [-(1 + s3) / 2, -(1 + s3) / 2], fb1 = [(s3 - 1) / 2, (s3 - 1) / 2], a0 = [0, 2 * s3], a1 = [0, -2 * s3];
  FAM.c4 = { id: 'c4', name: 'C4', param: 'k', deg: 4, paramMap: 'f', escape: false, window: [0, 0, 6.5], dwindow: [0, 0, 4], invh: 1.6, k0: [0.3, 0.2], testMaps: [[0.3, 0.2], [2.0, 1.0], [-3.0, 4.9]],
    build(k) {
      if (G.abs(k) < 1e-300) return null;
      const beta = { N: [sub(mul(mul(fb1, k), a0), mul(fb0, a1)), sub(fb0, mul(fb1, k))], D: [sub(mul(k, a0), a1), sub([1, 0], k)] };
      const r = rat([1, 0, 1], [0, 1]), A = rat([0, 0, 1], [1]), X = rat([1, 0, 0, 0, 1], [0, 0, 1]), mu = mobius(-1, [0, 1], 1, [0, 1]), B = compose(beta, r);
      if (!B) return null;
      const m0 = mul([2 * s3 - 2, 0], k), m1 = div([-(2 + 2 * s3), 0], k), w0 = [sub(fb0, mul(fb1, k)), sub([1, 0], k)];
      return { maps: { f: compose(A, B), g: compose(beta, X), U: compose(A, compose(mu, B)) }, start: [sq(w0[0]), sq(w0[1])],
        forced: [{ name: 'a²', map: 'f', at: [sq(fb0), [1, 0]], mult: m0, captures: true }, { name: 'b²', map: 'f', at: [sq(fb1), [1, 0]], mult: m1, captures: true },
          { name: 'a', map: 'g', at: [fb0, [1, 0]], mult: m0, captures: true }, { name: 'b', map: 'g', at: [fb1, [1, 0]], mult: m1, captures: true },
          { name: 'a²', map: 'U', at: [sq(fb0), [1, 0]], mult: null, captures: false }, { name: 'b²', map: 'U', at: [sq(fb1), [1, 0]], mult: null, captures: false }] };
    },
    punctures: [{ n: 1, at: [0, 0], kind: 'h', h: 0.2, text: 'k = 0: the multiplier −(2 + 2√3)/k of the fixed point b² tends to ∞.' },
      { n: 1, at: 'inf', kind: 'h', text: 'k = ∞: the same puncture seen again (the maps at k and at −(2 + √3)/k are conjugate); the multiplier (2√3 − 2)k of a² tends to ∞.' }],
    maps: [['f', 'f = A∘B'], ['g', 'partner g = B∘A'], ['U', 'U = A∘μ∘B, commutes with f']],
    title: 'C4: a degree 4 curve where three critical orbits are tied by a map of order 3', forcedLegend: 'a forced fixed point a² or b² (formula)',
    raw: RAW_CONFIRMED + '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although the exact test finds a cycle 3 ' +
      '(twice period 6 with multiplier modulus 0.986; once a doubtful exact result of period 109). Near the puncture, 25 points on each side: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>' + RAW_RULE,
    text: '<p><b>The family.</b> Put a = −(1 + i)(1 + √3)/2 and b = (1 + i)(√3 − 1)/2. For a parameter k let β<sub>k</sub> be the Möbius map with ' +
      '<span class="m">(β<sub>k</sub>(X) − a) / (β<sub>k</sub>(X) − b) = k (X − 2i√3) / (X + 2i√3).</span>' +
      'With A(z) = z² and B(w) = β<sub>k</sub>(w + 1/w) the maps are <span class="m">f = A∘B : w ↦ β<sub>k</sub>(w + 1/w)²&nbsp;&nbsp; and its partner&nbsp;&nbsp; g = B∘A : z ↦ β<sub>k</sub>(z² + 1/z²),</span>' +
      'both of degree 4. The parameter pane is drawn for f.</p>' +
      '<p><b>Critical orbits.</b> The critical values of g are β<sub>k</sub>(∞), β<sub>k</sub>(2) and β<sub>k</sub>(−2). ' +
      'The points a and b are fixed points of g with multipliers (2√3 − 2)k and −(2 + 2√3)/k (product −8). For f the same holds at a² and b².</p>' +
      '<p><b>The relation.</b> With μ(z) = (i − z)/(i + z), a rotation of order 3, the map <span class="m">U = A∘μ∘B</span> has degree 4, commutes with f, is different from f, and U∘U∘U = f∘f∘f. ' +
      'It permutes the three critical orbits cyclically, one step later each time. So one orbit is free and the other two follow it, although f has no symmetry for generic k ' +
      '(at the two parameters k² = −(2 + √3) it commutes with x ↦ −1/x). No relation f<sup>m</sup>(c) = f<sup>n</sup>(c′) between two of the three critical values holds on the family: an argument by one verifier, not yet read by a second party.</p>' +
      '<p><b>What to look at.</b> Inside |k| = 1/(2√3 − 2) ≈ 0.683 the fixed point a² attracts; outside |k| = 2 + 2√3 ≈ 5.464 the fixed point b² attracts; the two regions are exchanged by k ↦ −(2 + √3)/k, ' +
      'which conjugates the maps, so the curve has one puncture and the whole picture is seen twice.</p>' +
      '<p class="small">Sources: arXiv:1607.04471 for curves coming from a factorisation f = A∘B, g = B∘A. The identities, the invariant curve (x−1)²(y−1)² + 4x(y+1)² = 0 for the pairs of orbits, the multipliers and the identification of k with −(2 + √3)/k: confirmed by one independent verifier. ' +
      'The commuting form with U: this session only, checked at 200 random points per identity in double precision. Not checked by anyone: that the curve contains infinitely many postcritically finite maps.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
