/* Shared part of the family records of the "Degree 4 and up" viewers. Each family is in its own file fam_<id>.js. */
(function (root) {
  'use strict';
  const FAM = root.DGE4_FAM = root.DGE4_FAM || {};
  const RAW_RULE = '<p><b>How the colours are found.</b> If the closed formula says that the forced fixed point attracts, the point gets its colour at once. Otherwise the free critical orbit is followed for up to 2040 steps ' +
    'in blocks of 120 (right pane: 600 steps); the period is the smallest p ≤ 60 for which the orbit returns twice in a row within 10<sup>−6</sup> in the chordal distance (10<sup>−10</sup> before the last block) at the start of a block and is still returning at its end. ' +
    'Double precision. <b>Limit:</b> a cycle of period p whose multiplier has modulus above about 0.993<sup>p</sup> is not found in 2040 steps and shows as “undecided” (right pane, 600 steps: above about 0.977<sup>p</sup>); grey therefore means “no cycle found”, not “no cycle”.</p>';
  const RAW_PENDING = '<p><b>RAW: one session; formulas checked by one independent verifier: pending.</b> Pictures: numerical illustrations, not theorems.</p>';
  const RAW_CONFIRMED = '<p><b>RAW: one session.</b> Formulas of this family: confirmed by one independent verifier (2026-12-24). Pictures: numerical illustrations, not theorems.</p>';
  root.DGE4_TXT = { RAW_RULE, RAW_PENDING, RAW_CONFIRMED };
  if (typeof module === 'object' && module.exports) module.exports = FAM;
})(typeof self !== 'undefined' ? self : (typeof global !== 'undefined' ? global : this));
