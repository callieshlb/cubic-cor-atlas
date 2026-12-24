# A1-p0253: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0253 of A1-p0253, stratum A1, tau [1, 3, 4, 3, 5, 6, 1]. x: position of vertex 3 (frame of A1-p0253: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0253.json --h 0.06`; builder commit 099775093; spec sha256 d22f965862e10639. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 104292, E 312924, F 208616, chi -16, bad edges 0, components 1, links ok True; final mesh: V 151385, E 454203, F 302802, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 82 of 82 candidates equal | yes |
| M4 | equal where given | computed {'drop': 29, 'collision': 9, 'w_meets': 36, 'total': 74}; spec {'drop': 29, 'collision': 9, 'w_meets': 36, 'total': 74} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 4.51e-40 (160 bits) | yes |
| U2 | < 1e-8 | 7.11e-14; area 100.530964914873 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.33e-35; 32 vertex cycles, error 3.77e-33 | yes |
| U4 | < 1e-8; 0; -16 | area difference -3.77e-11; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.4082 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7713, median 4.0e-06, max 5.0e-05, over 1e-3: 0; x: n 7713, median 4.0e-06, max 9.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 389669, median 4.0e-06, max 8.4e-05; x: n 389669, median 4.0e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 3.6e-05; max x 1.5e-05, 2.7e-05, 9.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8851; holes 0; 231 charts | yes |
| P1 | < 1e-30 | closing errors 5.05e-80, 7.42e-80, 1.66e-79, 1.15e-81, 2.33e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3052290 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1998 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1998 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1999 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1999 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1997; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1992; G1s: 1 of 1992; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25575 | 6.0e-06 | 5.4e-01 | 1.0e+00 | 934 |
| 0.02 to 0.05 | 18368 | 6.6e-06 | 1.0e+00 | 1.0e+00 | 1470 |
| 0.05 to 0.1 | 17861 | 6.4e-06 | 1.0e+00 | 1.0e+00 | 1603 |
| 0.1 to 0.3 | 97128 | 6.1e-06 | 6.4e-01 | 9.9e-01 | 1869 |
| 0.3 to 99 | 230473 | 5.8e-06 | 4.3e-05 | 6.5e-01 | 25 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.8e-07, 9.2e-01, 1.0e+00; after the root step 2.7e-17, 9.2e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 104223 chart 87 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan.

## Places

Sheets 9. Punctures: drop 29, collision 9, w_meets 36, total 74. 0/0 places: 16. Cycle types over the branch candidates that are not trivial: y = 0+0i: [4, 1, 1, 1, 1, 1]; y = -0.181322+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.318838+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.373496+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 4.23099+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.957792+0.17942i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.957792-0.17942i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.505909+0.209989i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.505909-0.209989i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.340728+0.225501i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.340728-0.225501i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.19053+0.374513i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.19053-0.374513i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.491899+0.414935i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.491899-0.414935i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.495793+0.477767i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.495793-0.477767i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.647384+0.479415i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.647384-0.479415i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.782849+0.549115i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.782849-0.549115i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.611789+0.742823i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.611789-0.742823i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.0720095+0.896312i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.0720095-0.896312i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 5.57308+1.1205i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 5.57308-1.1205i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 2.34273+5.21845i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 2.34273-5.21845i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.333333+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = inf: [3, 1, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.90317, 4.03931, 4.07721, 4.28879, 4.49509, 4.79579, 4.89629, 4.99585, 5.01415, 5.28101, 5.28218, 5.30838, 5.40178, 5.40960, 5.43326, 5.45592, 5.56676, 5.59183, 5.69519, 5.69953.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2850816 | d7074380d9b4f724 |
| data/chart_map.png | 40620 | f592f58376e27a3f |
| data/chart_meta.json | 92668 | c5c3e518ca88bf0e |
| data/conformal_data.js | 75837 | 87cd4ca715840259 |
| data/curve_data.js | 67122 | f4bf34918555fc7c |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 99, mono 9, metric 287, group 500, charts 61, page 1, browser 1488, gate 232, gate31 219, gate35 223, gate41 218, gate42 218, gate43 207, gate-dyn 79. Peak memory of one process 4.6 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d7074380d9b4f724, data/chart_map.png f592f58376e27a3f, data/chart_meta.json c5c3e518ca88bf0e, data/conformal_data.js 87cd4ca715840259, data/curve_data.js f4bf34918555fc7c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
