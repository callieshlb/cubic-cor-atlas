/* Family record d3 of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE, RAW_CONFIRMED } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  /* ---------- D3: dihedral symmetry in degree 4 ---------- */
  FAM.d3 = { id: 'd3', name: 'D3', param: 't', deg: 4, paramMap: 'f', escape: false, window: [0, 0, 4.2], dwindow: [0, 0, 2.5], invh: 1, k0: [-0.3, 1.9], testMaps: [[-0.3, 1.9], [2.6, 0.8], [0.5, 0.3]],
    build(t) {
      const b = sub([4, 0], mul([2, 0], sq(t))), disc = G.csqrt(sub(sq(b), mul([4, 0], sq(t)))), d1 = add(b, disc), d2 = sub(b, disc), den = G.abs(d1) >= G.abs(d2) ? d1 : d2;
      if (G.abs(den) < 1e-300) return null;
      const u = div(mul([-2, 0], t), den), c = G.cpow(u, 1 / 3), cc = mul(c, sq(c)), m3 = div(sub([4, 0], mul([2, 0], t)), add(t, [1, 0]));
      const f = rat([0, t, 0, 0, 1], [1, 0, 0, t]), F = [];
      F.push({ name: '0', map: 'f', at: [[0, 0], [1, 0]], mult: t, captures: true }, { name: '∞', map: 'f', at: [[1, 0], [0, 0]], mult: t, captures: true });
      for (const z of [[1, 0], w3, [w3[0], -w3[1]]]) F.push({ name: 'root of 1', map: 'f', at: [z, [1, 0]], mult: m3, captures: true });
      return { maps: { f }, start: [mul(c, add(cc, t)), add(mul(t, cc), [1, 0])], forced: F };
    },
    punctures: [{ n: 1, at: [1, 0], kind: 'u', h: 0.4, text: 't = 1: numerator and denominator get a common factor and the map tends to the identity; all five fixed point multipliers tend to 1. Whether the curve has a limit in moduli space here was not decided.' },
      { n: 2, at: [-1, 0], kind: 'h', h: 0.4, text: 't = −1: the multiplier (4 − 2t)/(t + 1) tends to ∞.' }, { n: 3, at: 'inf', kind: 'h', text: 't = ∞: the multiplier t tends to ∞.' }],
    special: [{ at: [0, 0], text: 't = 0: the map z⁴' }, { at: [2, 0], text: 't = 2: three critical points of local degree 3' }, { at: [-2, 0], text: 't = −2: three critical points of local degree 3' }],
    maps: [['f', 'f']],
    title: 'D3: degree 4 maps with a dihedral group of six symmetries', forcedLegend: 'a forced fixed point (formula)',
    raw: RAW_CONFIRMED + '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 0. ' +
      '1406 of the 2000 points are undecided here and the exact test finds no cycle there either. 6 points are coloured by a formula with multiplier modulus above 0.9987, where the exact orbit has not converged in 3000 steps. ' +
      'Near t = ∞, 25 points: 0 differ. Near t = 1 and t = −1, 50 points: all are coloured by a formula with multiplier modulus between 0.9986 and 0.999998; the exact test confirms 7 of them and has not converged at the other 43. Right pane, 600 points at three maps: 0 differ.</p>' + RAW_RULE,
    text: '<p><b>The family.</b> <span class="m">f<sub>t</sub>(z) = z (z³ + t) / (t z³ + 1).</span>It commutes with z ↦ ωz (ω a cube root of 1) and with z ↦ 1/z, a group of six symmetries. ' +
      'The six critical points are the cube roots of the two roots u of t u² + (4 − 2t²) u + t = 0; for generic t the symmetries permute them transitively, so there is one free critical orbit up to symmetry (marked “start”). At t = 2 and t = −2 there are three critical points of local degree 3 instead. ' +
      'The degree 3 member of the same series, z(z² + t)/(t z² + 1), is the atlas curve V1.</p>' +
      '<p><b>Forced fixed points.</b> 0 and ∞ with multiplier t; the three cube roots of 1 with multiplier (4 − 2t)/(t + 1). The unit disc and the disc |4 − 2t| < |t + 1| are therefore coloured by formula.</p>' +
      '<p><b>What to look at.</b> The punctures t = 1, t = −1 and t = ∞. At t = 1 the colours of the two discs meet.</p>' +
      '<p class="small">The symmetries, the critical points, the two multiplier formulas and the degree of the map (4 exactly for t outside 1, −1, ∞) are confirmed by one independent verifier by exact computation. Not checked by anyone: that the three ends are punctures of the curve in moduli space in the strict sense.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
