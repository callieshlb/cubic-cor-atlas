# A2-p0123: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0123 of A2-p0123, stratum A2, tau [2, 3, 4, 3, 5, 1]. x: u5 = position of vertex 5 (P-frame of A2-p0123: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0123.json --h 0.06`; builder commit f2bde3df5; spec sha256 b1277865fc2eee7b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 67072, E 201252, F 134168, chi -12, bad edges 0, components 1, links ok True; final mesh: V 115909, E 347763, F 231842, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 69 of 69 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 0, 'w_meets': 34, 'total': 56}; spec gives none | yes |
| U1 | < 1e-9 | 4.91e-13 (double), 1.96e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.56e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.13e-35; 25 vertex cycles, error 1.39e-32 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.68e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.4640 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7501, median 3.6e-06, max 2.6e-05, over 1e-3: 0; x: n 7501, median 3.7e-06, max 5.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 291391, median 3.6e-06, max 4.2e-05; x: n 291391, median 3.7e-06, max 1.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.1e-05, 1.9e-05; max x 1.6e-05, 3.2e-05, 5.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8935; holes 0; 345 charts | yes |
| P1 | < 1e-30 | closing errors 2.15e-81, 2.98e-80, 1.79e-81, 7.23e-80, 1.09e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1799 of 1799 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4536298 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1999 conditioned points differ, 1 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1999 conditioned points differ, 1 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1997 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1998 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1998 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1998 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1998 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1994; G1s: 0 of 1994; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1999; G1s: 0 of 1999; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1999; G1s: 0 of 1999; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25219 | 4.8e-06 | 4.8e-03 | 4.3e-02 | 168 |
| 0.02 to 0.05 | 14672 | 4.4e-06 | 3.3e-04 | 6.4e-02 | 4 |
| 0.05 to 0.1 | 15428 | 4.8e-06 | 3.8e-04 | 9.3e-04 | 0 |
| 0.1 to 0.3 | 71239 | 5.2e-06 | 1.5e-04 | 1.0e-03 | 0 |
| 0.3 to 99 | 164630 | 5.0e-06 | 3.3e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.1e-08, 7.5e-01, 1.0e+00; after the root step 1.6e-17, 7.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 6. Punctures: drop 22, collision 0, w_meets 34, total 56. 0/0 places: 18. Cycle types over the branch candidates that are not trivial: y = 0.4462+0i: [2, 1, 1, 1, 1]; y = 0.526633+0i: [2, 1, 1, 1, 1]; y = 2.43238+0i: [2, 1, 1, 1, 1]; y = 3.81+0i: [2, 1, 1, 1, 1]; y = 0.714912+0.128654i: [2, 1, 1, 1, 1]; y = 0.714912-0.128654i: [2, 1, 1, 1, 1]; y = 0.547758+0.18711i: [2, 1, 1, 1, 1]; y = 0.547758-0.18711i: [2, 1, 1, 1, 1]; y = 0.552545+0.297345i: [2, 1, 1, 1, 1]; y = 0.552545-0.297345i: [2, 1, 1, 1, 1]; y = 0.459584+0.645889i: [2, 1, 1, 1, 1]; y = 0.459584-0.645889i: [2, 1, 1, 1, 1]; y = 1.09877+0.904255i: [2, 1, 1, 1, 1]; y = 1.09877-0.904255i: [2, 1, 1, 1, 1]; y = 1.26018+0.952278i: [2, 1, 1, 1, 1]; y = 1.26018-0.952278i: [2, 1, 1, 1, 1]; y = 1.75069+0.966916i: [2, 1, 1, 1, 1]; y = 1.75069-0.966916i: [2, 1, 1, 1, 1]; y = 5.88296+2.6108i: [2, 1, 1, 1, 1]; y = 5.88296-2.6108i: [2, 1, 1, 1, 1]; y = 1+0i: [3, 1, 1, 1]; y = inf: [2, 2, 1, 1].

Shortest distinct translation lengths: 3.68320, 3.90039, 4.08966, 4.49347, 4.51774, 4.68151, 4.77601, 4.83381, 4.85064, 4.93891, 5.14351, 5.17081, 5.20750, 5.32775, 5.42298, 5.44494, 5.45270, 5.51397, 5.60602, 5.68690.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4239360 | e9605fe4809a5d30 |
| data/chart_map.png | 109187 | 8b2b3b860ded5fbb |
| data/chart_meta.json | 128019 | 596b211d785a1e52 |
| data/conformal_data.js | 57108 | 57078a66c2f27b12 |
| data/curve_data.js | 15077 | ef1613c9480b13e4 |

Total 4.5 MB (limit 10 MB). Seconds per stage: spec 0, cover 44, mono 4, metric 174, group 349, charts 42, page 1, browser 1491, gate 164, gate31 175, gate35 161, gate41 162, gate42 174, gate43 180, gate-dyn 86. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u5, y = u4 of the source record. Genus RAW, one route on file: ['census']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.336376, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 22 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e9605fe4809a5d30, data/chart_map.png 8b2b3b860ded5fbb, data/chart_meta.json 596b211d785a1e52, data/conformal_data.js 57078a66c2f27b12, data/curve_data.js ef1613c9480b13e4. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
