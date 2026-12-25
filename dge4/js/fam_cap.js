/* Family records cap2, cap4 of the "Degree 4 and up" viewers: 1 + c/z^d. Record format: dge4_core.js (setup). */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE } = root.DGE4_TXT, { rat } = G;
  const TESTS = { 2: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; undecided although a cycle attracts 14 (7.0 per 1000; 2 of them with period above 60); ' +
      'colour without support 2 (period 49 shown; the exact orbit is within 10<sup>−11</sup> of such a cycle but the exact rule does not accept it). Near c = 0 and c = ∞, 50 points: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>',
    4: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; <b>undecided although a cycle attracts 50</b> (56 before the exact classifier was repaired on 2026-12-24; 25 per 1000; 36 of them have period above 60, the limit of this page); ' +
      '<b>colour without support 6</b> (3.0 per 1000: period 9 four times, slowly converging in the exact test; period 56 twice, where the exact orbit does not converge). Near c = 0 and c = ∞, 50 points: 0 differ. ' +
      'Right pane, 600 points at three maps: wrong period 0; 22 undecided although a cycle attracts (one map with a cycle of period 30).</p>' };
  function make(d, win, k0, tm) {
    const zd = []; for (let i = 0; i < d; i++) zd.push(0); zd.push(1);
    FAM['cap' + d] = { id: 'cap' + d, name: 'cap' + d, param: 'c', deg: d, paramMap: 'f', escape: false, window: win, dwindow: [0, 0, 2.5], invh: 1, k0, testMaps: tm,
      build(c0) { if (G.abs(c0) < 1e-300) return null; const N = zd.slice(); N[0] = c0; return { maps: { f: rat(N, zd) }, start: [[1, 0], [1, 0]], forced: [] }; },
      punctures: [{ n: 1, at: [0, 0], kind: 'h', h: win[2] / 6, text: 'c = 0: the map tends to the constant 1; fixed point multipliers grow without bound (measured).' },
        { n: 2, at: 'inf', kind: 'g', text: 'c = ∞: in the coordinate w = z/c^(1/' + (d + 1) + ') the map is w ↦ c^(−1/' + (d + 1) + ') + 1/w^' + d + ', which tends to the map 1/w^' + d + ' of the same degree. So the curve has a limit in moduli space here.' }],
      maps: [['f', 'f']],
      title: 'One critical point falls on the other: 1 + c/z' + (d === 2 ? '²' : '⁴'), forcedLegend: '',
      raw: '<p><b>RAW: one session.</b> The formulas on this page are identities that can be checked by hand. Pictures: numerical illustrations, not theorems.</p>' + TESTS[d] + RAW_RULE,
      text: '<p><b>The family.</b> <span class="m">f<sub>c</sub>(z) = 1 + c/z<sup>' + d + '</sup>.</span>The only critical points are 0 and ∞, each of local degree ' + d + ', and 0 is sent to ∞. ' +
        'So there is one free critical orbit: 0 ↦ ∞ ↦ 1 ↦ 1 + c ↦ … (the point 1 is marked “start”). Along it the local degrees multiply to ' + d * d + '. ' +
        'The degree 3 member is the merge curve B2-m0001 of the atlas.</p>' +
        '<p><b>What to look at.</b> The colour is the period of the cycle that attracts the orbit of 1. Compare the shapes of the small copies with those on the pages of the other degrees.</p>' };
  }
  make(2, [-0.5, 0, 2.5], [-1.2, 0.4], [[-1.2, 0.4], [0.2, 0.3], [-2.0, 1.0]]);
  make(4, [-0.3, 0, 1.6], [-0.6, 0.3], [[-0.6, 0.3], [0.1, 0.2], [-1.0, 0.8]]);
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
