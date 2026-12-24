/* Family record p4c of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE, RAW_CONFIRMED } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  /* ---------- P4c: quartic polynomials, one critical point is sent to the other ---------- */
  const c3 = Math.cbrt(3);
  FAM.p4c = { id: 'p4c', name: 'P4c', param: 'a', deg: 4, paramMap: 'f', escape: true, window: [0, 0, 1.7], dwindow: [0, 0, 2.2], invh: 1, k0: [1.2, 0.35], testMaps: [[1.2, 0.35], [c3, 0], [0.4, 0.9]],
    build(a) { const a2 = sq(a), a4 = sq(a2);
      return { maps: { f: rat([[a4[0] / 3, a4[1] / 3], 0, 0, [-4 * a[0] / 3, -4 * a[1] / 3], 1], [1]) }, start: [[a4[0] / 3, a4[1] / 3], [1, 0]],
        forced: [{ name: '∞', map: 'f', at: [[1, 0], [0, 0]], mult: [0, 0], captures: false }] }; },
    punctures: [{ n: 1, at: 'inf', kind: 'h', text: 'a = ∞ (the only puncture).' }],
    special: [{ at: [c3, 0], text: 'a = ∛3: the cycle a ↦ 0 ↦ a of period 2 contains both critical points' }, { at: [-c3 / 2, c3 * s3 / 2], text: 'a = ω∛3: the same map' }, { at: [-c3 / 2, -c3 * s3 / 2], text: 'a = ω²∛3: the same map' }],
    maps: [['f', 'f']],
    title: 'P4c: quartic polynomials whose simple critical point falls on the double one', forcedLegend: '',
    raw: RAW_CONFIRMED + '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 6 ' +
      '(3.0 per 1000; multiplier modulus 0.9969 and 0.9982, and two points where the exact orbit lands on a fixed point). Near a = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>' + RAW_RULE,
    text: '<p><b>The family.</b> <span class="m">f<sub>a</sub>(z) = z⁴ − (4a/3) z³ + a⁴/3,&nbsp;&nbsp; f′(z) = 4z²(z − a),&nbsp;&nbsp; f(a) = 0.</span>' +
      'The critical points are 0 (double) and a (simple), and a is sent to 0. One critical orbit remains free: 0 ↦ a⁴/3 ↦ … (marked “start”). The maps at a, ωa and ω²a are conjugate (ω a cube root of 1), so the picture has a symmetry of order 3 and the true parameter is a³.</p>' +
      '<p><b>Why it is here.</b> A point whose orbit passes through a and then through 0 is a critical point of local degree 2 · 3 = 6 of the iterate; a point whose orbit passes through 0 only, of local degree 3. ' +
      'So one free critical orbit carries two different local degrees. At a³ = 3 the two critical points lie on one cycle a ↦ 0 ↦ a, and the return map has local degree 6 at both of its points.</p>' +
      '<p class="small">The formulas on this page (critical points, f(a) = 0, the symmetry of order 3, the local degrees) are confirmed by one independent verifier by exact computation. Which small copies of Mandelbrot-like sets occur in the picture is not stated here.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
