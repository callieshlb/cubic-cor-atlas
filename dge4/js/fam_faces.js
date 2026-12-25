/* Family record faces of the "Degree 4 and up" viewers. Record format: dge4_core.js (setup). Formulas: runs/2026-12-24-dge4-special. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE } = root.DGE4_TXT, { rat, mobius, compose, mul, div, sub, add } = G, sq = z => mul(z, z), s3 = Math.sqrt(3), w3 = [-0.5, s3 / 2];
  /* ---------- partners among polynomials: z^n + c written as a composition in every way ---------- */
  const zpc = (n, c0) => { const a = [c0]; for (let i = 1; i < n; i++) a.push(0); a.push(1); return rat(a, [1]); }, zp = n => zpc(n, [0, 0]);
  const INFP = (m) => ({ name: '∞', map: m, at: [[1, 0], [0, 0]], mult: [0, 0], captures: false });
  FAM.faces4 = { id: 'faces4', name: 'faces4', param: 'c', deg: 4, paramMap: 'f', escape: true, window: [0, 0, 1.5], dwindow: [0, 0, 1.8], invh: 1, k0: [0.35, 0.45], testMaps: [[0.35, 0.45], [-0.9, 0.1], [0.1, 0.2]],
    build(c0) { return { maps: { f: zpc(4, c0), g: compose(zp(2), zpc(2, c0)) }, start: [c0, [1, 0]], forced: [INFP('f'), INFP('g')] }; },
    punctures: [{ n: 1, at: 'inf', kind: 'h', text: 'c = ∞ (the only puncture).' }], special: [{ at: [0, 0], text: 'c = 0: z⁴' }],
    maps: [['f', 'z⁴ + c'], ['g', '(z² + c)²']],
    title: 'Two faces of one curve: z⁴ + c and (z² + c)²', forcedLegend: '',
    raw: '<p><b>RAW: one session.</b> The formulas on this page are identities that can be checked by hand. Pictures: numerical illustrations, not theorems.</p>' +
      '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps, for z⁴ + c). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 6 ' +
      '(3.0 per 1000; multiplier modulus 0.9915 to 0.9981). Near c = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>' + RAW_RULE,
    text: '<p><b>The family.</b> With A(z) = z² and B(z) = z² + c: <span class="m">g = B∘A = z⁴ + c&nbsp;&nbsp; and&nbsp;&nbsp; f = A∘B = (z² + c)².</span>' +
      'B sends orbits of z⁴ + c to orbits of (z² + c)² and A sends them back, so the two maps have the same parameter picture: the degree 4 analogue of the Mandelbrot set. ' +
      'They are different points of the moduli space of degree 4 polynomials: z⁴ + c has one critical point of multiplicity 3; (z² + c)² has the critical points 0 and ±√(−c), and both ±√(−c) are sent to 0. ' +
      'The parameter pane follows the critical point 0 of z⁴ + c. Choose the map in the menu of the right pane.</p>' +
      '<p><b>Why it is here.</b> It is the simplest example of the mechanism behind the pages T4, C4 and T6: a curve of maps A∘B and its partner curve B∘A. For (z² + c)² the relation “two critical points have the same image, which is a critical point” is visible; for partners in general it is not.</p>' };
  FAM.faces6 = { id: 'faces6', name: 'faces6', param: 'c', deg: 6, paramMap: 'f', escape: true, window: [0, 0, 1.4], dwindow: [0, 0, 1.6], invh: 1, k0: [0.3, 0.5], testMaps: [[0.3, 0.5], [-0.8, 0.1], [0.1, 0.2]],
    build(c0) { return { maps: { f: zpc(6, c0), g: compose(zp(2), zpc(3, c0)), h: compose(zp(3), zpc(2, c0)) }, start: [c0, [1, 0]], forced: [INFP('f'), INFP('g'), INFP('h')] }; },
    punctures: [{ n: 1, at: 'inf', kind: 'h', text: 'c = ∞ (the only puncture).' }], special: [{ at: [0, 0], text: 'c = 0: z⁶' }],
    maps: [['f', 'z⁶ + c'], ['g', '(z³ + c)²'], ['h', '(z² + c)³']],
    title: 'Three faces of one curve: z⁶ + c, (z³ + c)² and (z² + c)³', forcedLegend: '',
    raw: '<p><b>RAW: one session.</b> The formulas on this page are identities that can be checked by hand. Pictures: numerical illustrations, not theorems.</p>' +
      '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps, for z⁶ + c). First window, 2000 points: wrong period 0; colour without support 0 (before the repair of the cycle test on 2026-12-24 two points showed period 16 without support; they are now undecided); ' +
      'undecided although a cycle attracts 4 (twice period 64, above the limit of 60; twice multiplier modulus 0.9974). Near c = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: wrong period 0; 44 undecided although a cycle attracts, all at the map c = −0.8 + 0.1i whose fixed point has multiplier modulus 0.9911 (600 steps are too few).</p>' + RAW_RULE,
    text: '<p><b>The family.</b> z⁶ + c is B∘A for A = z², B = z³ + c and also for A = z³, B = z² + c. The partners A∘B are <span class="m">(z³ + c)²&nbsp;&nbsp; and&nbsp;&nbsp; (z² + c)³.</span>' +
      'All three have the same parameter picture, the degree 6 analogue of the Mandelbrot set, and are three different curves in the moduli space of degree 6 polynomials. Choose the map in the menu of the right pane.</p>' };
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
