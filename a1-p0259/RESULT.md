# A1-p0259: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0259 of A1-p0259, stratum A1, tau [1, 3, 4, 4, 5, 6, 5]. x: position of vertex 3 (P-frame of A1-p0259: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 6 (same frame).

Command: `python3 builder/build.py specs/A1-p0259.json --h 0.06`; builder commit 099775093; spec sha256 5faf85fb7d70c716. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 150440, E 451368, F 300912, chi -16, bad edges 0, components 1, links ok True; final mesh: V 217775, E 653373, F 435582, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 129 of 129 candidates equal | yes |
| M4 | equal where given | computed {'drop': 32, 'collision': 23, 'w_meets': 57, 'total': 112}; spec {'drop': 32, 'collision': 23, 'w_meets': 57, 'total': 112} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 1.44e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.71e-13; area 100.530964914873 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.13e-35; 35 vertex cycles, error 2.55e-33 | yes |
| U4 | < 1e-8; 0; -16 | area difference -1.76e-12; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.7847 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7673, median 3.6e-06, max 4.4e-05, over 1e-3: 0; x: n 7673, median 3.7e-06, max 7.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 557718, median 3.6e-06, max 9.2e-05; x: n 557718, median 3.8e-06, max 1.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 4.6e-05; max x 1.4e-05, 2.5e-05, 8.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8979; holes 0; 366 charts | yes |
| P1 | < 1e-30 | closing errors 1.51e-78, 1.45e-75, 3.86e-75, 2.69e-78, 3.51e-76; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1799 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4788599 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1996 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1998 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1997 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1997; G1s: 2 of 1997; left out: 1; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1998; G1s: 0 of 1998; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 52615 | 7.5e-06 | 9.2e-01 | 1.0e+00 | 1993 |
| 0.02 to 0.05 | 33006 | 7.2e-06 | 9.2e-01 | 1.0e+00 | 1747 |
| 0.05 to 0.1 | 45171 | 5.7e-06 | 9.0e-01 | 1.0e+00 | 978 |
| 0.1 to 0.3 | 180462 | 6.4e-06 | 1.5e-04 | 1.0e+00 | 589 |
| 0.3 to 99 | 246074 | 5.6e-06 | 1.0e-04 | 1.0e+00 | 1294 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-09, 9.0e-01, 9.9e-01; after the root step 1.9e-17, 9.0e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 77634 chart 111 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 106889 chart 71 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 101621 chart 188 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 8. Punctures: drop 32, collision 23, w_meets 57, total 112. 0/0 places: 38. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1, 1, 1]; y = -0.467951+0i: [2, 1, 1, 1, 1, 1, 1]; y = 0.372978+0i: [2, 1, 1, 1, 1, 1, 1]; y = 0.376726+0i: [2, 1, 1, 1, 1, 1, 1]; y = 0.437497+0i: [2, 1, 1, 1, 1, 1, 1]; y = 1.59859+0i: [2, 1, 1, 1, 1, 1, 1]; y = -1.03749+0.0147252i: [2, 1, 1, 1, 1, 1, 1]; y = -1.03749-0.0147252i: [2, 1, 1, 1, 1, 1, 1]; y = 1.98004+0.1483i: [2, 1, 1, 1, 1, 1, 1]; y = 1.98004-0.1483i: [2, 1, 1, 1, 1, 1, 1]; y = 1.73052+0.190313i: [2, 1, 1, 1, 1, 1, 1]; y = 1.73052-0.190313i: [2, 1, 1, 1, 1, 1, 1]; y = 0.744968+0.196415i: [2, 1, 1, 1, 1, 1, 1]; y = 0.744968-0.196415i: [2, 1, 1, 1, 1, 1, 1]; y = 1.79484+0.265206i: [2, 1, 1, 1, 1, 1, 1]; y = 1.79484-0.265206i: [2, 1, 1, 1, 1, 1, 1]; y = 0.431281+0.322326i: [2, 1, 1, 1, 1, 1, 1]; y = 0.431281-0.322326i: [2, 1, 1, 1, 1, 1, 1]; y = 0.779138+0.61041i: [2, 1, 1, 1, 1, 1, 1]; y = 0.779138-0.61041i: [2, 1, 1, 1, 1, 1, 1]; y = -0.277478+0.892312i: [2, 1, 1, 1, 1, 1, 1]; y = -0.277478-0.892312i: [2, 1, 1, 1, 1, 1, 1]; y = -0.237863+0.964349i: [2, 1, 1, 1, 1, 1, 1]; y = -0.237863-0.964349i: [2, 1, 1, 1, 1, 1, 1]; y = -0.603226+0.977635i: [2, 1, 1, 1, 1, 1, 1]; y = -0.603226-0.977635i: [2, 1, 1, 1, 1, 1, 1]; y = 0.895641+6.96214i: [2, 1, 1, 1, 1, 1, 1]; y = 0.895641-6.96214i: [2, 1, 1, 1, 1, 1, 1]; y = 2+0i: [2, 1, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.78108, 4.00914, 4.11541, 4.61832, 4.69709, 4.71862, 4.96224, 5.03369, 5.15822, 5.47965, 5.48640, 5.49970, 5.60745, 5.61558, 5.64555, 5.71371, 5.71964, 5.72649, 5.75899, 5.76889.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4497408 | 767e29fb50d76c0d |
| data/chart_map.png | 46648 | abcfd6c4d5afd04c |
| data/chart_meta.json | 140369 | ded52daf4ee206b2 |
| data/conformal_data.js | 92036 | ca5c168e979055c8 |
| data/curve_data.js | 182568 | 6c37817d46344c33 |

Total 5.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 210, mono 64, metric 432, group 542, charts 132, page 1, browser 1726, gate 218, gate31 219, gate35 217, gate41 231, gate42 247, gate43 216, gate-dyn 71. Peak memory of one process 4.6 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 767e29fb50d76c0d, data/chart_map.png abcfd6c4d5afd04c, data/chart_meta.json ded52daf4ee206b2, data/conformal_data.js ca5c168e979055c8, data/curve_data.js 6c37817d46344c33. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
