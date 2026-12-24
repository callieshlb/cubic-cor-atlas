/* Family records d4, d5 of the "Degree 4 and up" viewers: the dihedral family z (z^m + t)/(t z^m + 1) for m = 4, 5 (degree 5, 6).
   Record format: dge4_core.js (setup). The degree 4 member (m = 3) is fam_d3.js. */
(function (root) {
  'use strict';
  const G = root.DGE4 || require('./dge4_core.js'); if (!root.DGE4_FAM) require('./dge4_fam_base.js');
  const FAM = root.DGE4_FAM, { RAW_RULE } = root.DGE4_TXT, { rat, mul, div, sub, add } = G, sq = z => mul(z, z);
  const SUP = { 4: '⁴', 5: '⁵' }, WORD = { 4: 'eight', 5: 'ten' }, FRAC = { 4: '5/3', 5: '3/2' };
  const GREY = { 4: 'at 29 sampled points the mean of log|f′| along 20000 steps is between 0.14 and 0.79, median 0.61; double precision', 5: 'at 27 sampled points the mean of log|f′| along 20000 steps is above 0.05 at 25 of them, median 0.58; double precision' };
  const TESTS = { 4: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 2 (period 2, multiplier modulus 0.9912). All 184 points coloured by a formula are confirmed. Near t = ∞, 25 points: a cycle of period 2 whose multiplier tends to 1 attracts very slowly there; 4 points are coloured period 2 where the exact orbit has not converged in 3000 steps (return distance about 10<sup>−6.5</sup>, still falling), 3 are undecided although the exact test finds the cycle. By the atlas’s counting rule these 4 of 25 count as wrong (a colour without support). Near t = 1 and t = −1, 50 points: all coloured by a formula with multiplier modulus up to 0.999998; the exact test confirms 8 and has not converged at the others. Right pane, 600 points at three maps: 0 differ.</p>',
    5: '<p><b>Tests of this page</b> (2026-12-24; against exact orbits with 2000 digits, 3000 steps). First window, 2000 points: wrong period 0; colour without support 0; undecided although a cycle attracts 8 (six of period 2 with multiplier modulus 0.991 to 0.993; two of period 66, above the limit of 60). All 132 points coloured by a formula are confirmed. Near t = ∞, 25 points: a cycle of period 2 whose multiplier tends to 1 attracts very slowly there; 9 points are coloured period 2 where the exact orbit has not converged in 3000 steps (return distance about 10<sup>−6.5</sup>, still falling), 2 are undecided although the exact test finds the cycle. By the atlas’s counting rule these 9 of 25 count as wrong (a colour without support). Near t = 1 and t = −1, 50 points: all coloured by a formula with multiplier modulus up to 0.999998; the exact test confirms 9 and has not converged at the others. Right pane, 600 points at three maps: 0 differ.</p>' };
  function make(m) {
    const d = m + 1, zm = []; for (let i = 0; i < m; i++) zm.push(0);
    const sp = (m + 1) / (m - 1), mf = '(' + (m + 1) + ' − ' + (m - 1) + 't)/(t + 1)';
    const rootsOf1 = []; for (let j = 0; j < m; j++) rootsOf1.push([Math.cos(2 * Math.PI * j / m), Math.sin(2 * Math.PI * j / m)]);
    FAM['d' + m] = { id: 'd' + m, name: 'D' + m, param: 't', deg: d, paramMap: 'f', escape: false, window: [0, 0, 4.2], dwindow: [0, 0, 2.5], invh: 1, k0: [-0.3, 1.9], testMaps: [[-0.3, 1.9], [2.6, 0.8], [0.5, 0.3]],
      build(t) {
        const b = sub([m + 1, 0], mul([m - 1, 0], sq(t))), disc = G.csqrt(sub(sq(b), mul([4, 0], sq(t)))), d1 = add(b, disc), d2 = sub(b, disc), den = G.abs(d1) >= G.abs(d2) ? d1 : d2;
        if (G.abs(den) < 1e-300) return null;
        const u = div(mul([-2, 0], t), den), c = G.cpow(u, 1 / m), mm = div(sub([m + 1, 0], mul([m - 1, 0], t)), add(t, [1, 0]));
        const f = rat([[0, 0], t].concat(zm.slice(1), [[1, 0]]), [[1, 0]].concat(zm.slice(1), [t])), F = [];
        F.push({ name: '0', map: 'f', at: [[0, 0], [1, 0]], mult: t, captures: true }, { name: '∞', map: 'f', at: [[1, 0], [0, 0]], mult: t, captures: true });
        for (const z of rootsOf1) F.push({ name: 'root of 1', map: 'f', at: [z, [1, 0]], mult: mm, captures: true });
        return { maps: { f }, start: [mul(c, add(u, t)), add(mul(t, u), [1, 0])], forced: F };
      },
      punctures: [{ n: 1, at: [1, 0], kind: 'u', h: 0.4, text: 't = 1: numerator and denominator get a common factor and the map tends to the identity; all fixed point multipliers tend to 1. Whether the curve has a limit in moduli space here was not decided.' },
        { n: 2, at: [-1, 0], kind: 'h', h: 0.4, text: 't = −1: the multiplier ' + mf + ' tends to ∞.' }, { n: 3, at: 'inf', kind: 'h', text: 't = ∞: the multiplier t tends to ∞.' }],
      special: [{ at: [0, 0], text: 't = 0: the map z' + SUP[d] || '' }, { at: [sp, 0], text: 't = ' + FRAC[m] + ': ' + m + ' critical points of local degree 3' }, { at: [-sp, 0], text: 't = −' + FRAC[m] + ': ' + m + ' critical points of local degree 3' }],
      maps: [['f', 'f']],
      title: 'D' + m + ': degree ' + d + ' maps with a dihedral group of ' + WORD[m] + ' symmetries', forcedLegend: 'a forced fixed point (formula)',
      raw: '<p><b>RAW: one session.</b> The symmetries and the equation of the critical points: confirmed by one independent verifier (2026-12-24) for this degree. The two multiplier formulas and the special values of t: one session, by hand and checked numerically. Pictures: numerical illustrations, not theorems.</p>' + TESTS[m] + RAW_RULE,
      text: '<p><b>The family.</b> <span class="m">f<sub>t</sub>(z) = z (z' + SUP[m] + ' + t) / (t z' + SUP[m] + ' + 1).</span>It commutes with z ↦ ζz (ζ' + SUP[m] + ' = 1) and with z ↦ 1/z, a group of ' + WORD[m] + ' symmetries. ' +
        'The ' + 2 * m + ' critical points are the ' + m + 'th roots of the two roots u of t u² + (' + (m + 1) + ' − ' + (m - 1) + 't²) u + t = 0; for generic t the symmetries permute them transitively, so there is one free critical orbit up to symmetry (marked “start”). ' +
        'At t = ' + FRAC[m] + ' and t = −' + FRAC[m] + ' there are ' + m + ' critical points of local degree 3 instead. The members of the same series in degree 3 and 4 are the atlas curve V1 and the page D3.</p>' +
        '<p><b>Forced fixed points.</b> 0 and ∞ with multiplier t; the ' + m + ' roots of 1 of order ' + m + ' with multiplier ' + mf + '. The unit disc and the disc |' + (m + 1) + ' − ' + (m - 1) + 't| < |t + 1| are therefore coloured by formula.</p>' +
        '<p><b>What to look at.</b> Compare with the page D3: the same three punctures t = 1, t = −1, t = ∞; the second disc shrinks as the degree grows. ' +
        'In most of the grey region outside the two discs the orbit shows no cycle and looks chaotic (' + GREY[m] + ').</p>' };
  }
  make(4); make(5);
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
