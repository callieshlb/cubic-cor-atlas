/* Family records p4a, p4b, p4d of the "Degree 4 and up" viewers: quartic polynomials z^4 - (4b/3) z^3 + c with a double critical point 0
   and a simple one b, one condition each. Record format: dge4_core.js (setup). The fourth member P4c is fam_p4c.js. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE } = root.DGE4_TXT, { rat, mul, add } = G, sq = z => mul(z, z), third = z => [z[0] / 3, z[1] / 3];
  const RAW0 = '<p><b>RAW: one session, not checked by anyone.</b> The formulas on this page were found by hand in one session. Pictures: numerical illustrations, not theorems.</p>';
  const SYM = ' The maps at b, ωb and ω²b are conjugate (ω a cube root of 1), so the picture has a symmetry of order 3 and the true parameter is b³.</p>';
  const INF = { name: '∞', map: 'f', at: [[1, 0], [0, 0]], mult: [0, 0], captures: false };
  const poly = (b, c) => rat([c, 0, 0, [-4 * b[0] / 3, -4 * b[1] / 3], 1], [1]);
  function make(id, name, W, k0, tm, cOf, startOf, title, text, tests) {
    FAM[id] = { id, name, param: 'b', deg: 4, paramMap: 'f', escape: true, window: W, dwindow: [0, 0, 2.2], invh: 1, k0, testMaps: tm,
      build(b) { const c = cOf(b); return { maps: { f: poly(b, c) }, start: [startOf(b, c), [1, 0]], forced: [INF] }; },
      punctures: [{ n: 1, at: 'inf', kind: 'h', text: 'b = ∞ (the only puncture).' }],
      maps: [['f', 'f']], title, forcedLegend: '', raw: RAW0 + tests + RAW_RULE, text };
  }
  const b4 = b => sq(sq(b));
  make('p4a', 'P4a', [0, 0, 1.7], [0.5, 0.5], [[0.5, 0.5], [-1.35, 0.05], [0.3, -1.2]], b => [0, 0], (b, c) => { const q = third(b4(b)); return [-q[0], -q[1]]; },
    'P4a: quartic polynomials whose double critical point is fixed',
    '<p><b>The family.</b> <span class="m">f<sub>b</sub>(z) = z⁴ − (4b/3) z³,&nbsp;&nbsp; f′(z) = 4z²(z − b),&nbsp;&nbsp; f(0) = 0.</span>' +
    'The critical points are 0 (double, fixed) and b (simple). The free critical orbit is that of b: b ↦ −b⁴/3 ↦ … (marked “start”).' + SYM +
    '<p><b>Why it is here.</b> A baseline for the page P4c: here the free critical point is simple, and the double one does nothing. Light blue: the orbit of b falls into the basin of the fixed point 0.</p>', '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: 0 differ. Near b = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: 0 differ.</p>');
  make('p4b', 'P4b', [0, 0, 1.7], [-0.85, 0.75], [[-0.85, 0.75], [0.5, 0.5], [-1.15, 0.15]], b => add(b, third(b4(b))), (b, c) => c,
    'P4b: quartic polynomials whose simple critical point is fixed',
    '<p><b>The family.</b> <span class="m">f<sub>b</sub>(z) = z⁴ − (4b/3) z³ + b + b⁴/3,&nbsp;&nbsp; f′(z) = 4z²(z − b),&nbsp;&nbsp; f(b) = b.</span>' +
    'The critical points are 0 (double) and b (simple, fixed). The free critical orbit is that of 0: 0 ↦ b + b⁴/3 ↦ … (marked “start”).' + SYM +
    '<p><b>Why it is here.</b> A baseline for the page P4c: here the free critical point is the double one, and the simple one does nothing. Light blue: the orbit of 0 falls into the basin of the fixed point b.</p>', '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: 0 differ. Near b = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: wrong period 0; 4 undecided although a cycle attracts (period 2, multiplier modulus 0.9675; 600 steps).</p>');
  make('p4d', 'P4d', [0, 0, 1.7], [1.05, 0.45], [[1.05, 0.45], [1.25, 0.05], [-0.95, 0.05]], b => b, (b, c) => { const q = third(b4(b)); return [b[0] - q[0], b[1] - q[1]]; },
    'P4d: quartic polynomials whose double critical point falls on the simple one',
    '<p><b>The family.</b> <span class="m">f<sub>b</sub>(z) = z⁴ − (4b/3) z³ + b,&nbsp;&nbsp; f′(z) = 4z²(z − b),&nbsp;&nbsp; f(0) = b.</span>' +
    'The critical points are 0 (double) and b (simple), and 0 is sent to b. One critical orbit remains free: 0 ↦ b ↦ b − b⁴/3 ↦ … (marked “start”).' + SYM +
    '<p><b>Why it is here.</b> The mirror of the page P4c: there the simple critical point falls on the double one, here the double one falls on the simple one. ' +
    'Along the free orbit the local degrees are 3 and then 2.</p>', '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 8 (4.0 per 1000; six of period 2 with multiplier modulus 0.994 to 0.997, two of period 175, above the limit of 60). Near b = ∞, 25 points: 0 differ. Right pane, 600 points at three maps: wrong period 0; 18 undecided although a cycle attracts (one map, fixed point with multiplier modulus 0.9924; 600 steps).</p>');
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
