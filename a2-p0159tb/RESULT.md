# A2-p0159Tb: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0159 of A2-p0159, stratum A2, tau [2, 3, 4, 5, 5, 6, 5]. x: s2 = position of vertex 2 (frame of A2-p0159: vertex 0 at infinity, vertex 1 at 0, free critical point at 1). y: T = s4/s3: parameter of the conic 2 s3^2 + 2 s3 s4 + 2 s4^2 - 3 s3 - 3 s4 = 0 (the image of the curve in (s3, s4)) through (0, 0); s3 = 3(1 + T)/(2(1 + T + T^2)), s4 = T s3 (same frame).

Command: `python3 builder/build.py specs/A2-p0159Tb.json --h 0.06`; builder commit 005e6dfc0; spec sha256 b22f23bb8439192f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 70612, E 211872, F 141248, chi -12, bad edges 0, components 1, links ok True; final mesh: V 126747, E 380277, F 253518, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 33, 'collision': 22, 'w_meets': 25, 'total': 80}; spec gives none | yes |
| U1 | < 1e-9 | 5.05e-13 (double), 3.31e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.14e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.79e-34; 24 vertex cycles, error 7.15e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -5.12e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.3101 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7916, median 3.8e-06, max 4.6e-05, over 1e-3: 0; x: n 7916, median 4.0e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 333770, median 3.8e-06, max 5.9e-05; x: n 333770, median 4.0e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.9e-05, 3.5e-05; max x 3.1e-05, 8.3e-05, 1.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8882; holes 0; 308 charts | yes |
| P1 | < 1e-30 | closing errors 4.48e-80, 7.43e-79, 5.83e-78, 2.79e-81, 2.48e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4015866 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 4 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 3 of 1993 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1992 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1987 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 2 of 1989 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1990; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1992; G1s: 3 of 1992; left out: 2; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 31681 | 5.7e-06 | 8.3e-01 | 1.0e+00 | 786 |
| 0.02 to 0.05 | 16985 | 6.1e-06 | 6.7e-01 | 1.0e+00 | 1470 |
| 0.05 to 0.1 | 19371 | 6.5e-06 | 9.3e-02 | 3.6e-01 | 1922 |
| 0.1 to 0.3 | 99808 | 6.2e-06 | 1.7e-04 | 1.5e-01 | 877 |
| 0.3 to 99 | 165680 | 6.8e-06 | 4.1e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.7e-07, 9.1e-01, 9.9e-01; after the root step 2.6e-17, 9.1e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 69564 chart 273 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 69567 chart 273 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 51425 chart 108 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 69029 chart 299 settled 0 fails (iv) exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 69562 chart 273 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 69488 chart 273 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 49345 chart 166 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 50986 chart 109 settled 1 fails () exact 0 GPU 13 CPU 0 time 600 smallest gap nan; vertex 68960 chart 299 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 7. Punctures: drop 33, collision 22, w_meets 25, total 80. 0/0 places: 30. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 1, 1]; y = -3.19939+0i: [2, 1, 1, 1, 1, 1]; y = -0.50298+0i: [2, 1, 1, 1, 1, 1]; y = 0.0933543+0i: [2, 1, 1, 1, 1, 1]; y = 0.773401+0.089034i: [2, 1, 1, 1, 1, 1]; y = 0.773401-0.089034i: [2, 1, 1, 1, 1, 1]; y = 1.31639+0.185319i: [2, 1, 1, 1, 1, 1]; y = 1.31639-0.185319i: [2, 1, 1, 1, 1, 1]; y = -1.26328+0.24368i: [2, 1, 1, 1, 1, 1]; y = -1.26328-0.24368i: [2, 1, 1, 1, 1, 1]; y = -1.08671+0.244342i: [2, 1, 1, 1, 1, 1]; y = -1.08671-0.244342i: [2, 1, 1, 1, 1, 1]; y = 0.401787+2.13508i: [2, 1, 1, 1, 1, 1]; y = 0.401787-2.13508i: [2, 1, 1, 1, 1, 1]; y = -3.83708+4.07234i: [2, 1, 1, 1, 1, 1]; y = -3.83708-4.07234i: [2, 1, 1, 1, 1, 1]; y = -0.5+0i: [2, 2, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1, 1]; y = inf: [2, 2, 2, 1].

Shortest distinct translation lengths: 4.04400, 4.27599, 4.38363, 4.46978, 4.57580, 4.62503, 4.67095, 4.78508, 4.90333, 4.95582, 4.99288, 5.01206, 5.16894, 5.25292, 5.28011, 5.37924, 5.53540, 5.55418, 5.57208, 5.59992.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3784704 | 77313072872880e2 |
| data/chart_map.png | 44734 | 1f7cfea94537734d |
| data/chart_meta.json | 115203 | 987c65a370fb332e |
| data/conformal_data.js | 66683 | 754e757fffc297b2 |
| data/curve_data.js | 34076 | 337839937138a11b |

Total 4.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 42, mono 4, metric 144, group 332, charts 35, page 1, browser 1458, gate 244, gate31 242, gate35 214, gate41 222, gate42 214, gate43 230, gate-dyn 81. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-spec-readiness/fill/scripts/spec_a2.py. Coordinates: s3 = (3*y/2 + 3/2)/(y**2 + y + 1), s4 = y*(3*y/2 + 3/2)/(y**2 + y + 1), s5 = (-1024*x**10*y**12 - 6144*x**10*y**11 - 21504*x**10*y**10 - 51200*x**10*y**9 - 92160*x**10*y**8 - 129024*x**10*y**7 - 144384*x**10*y**6 - 129024*x**10*y**5 - 92160*x**10*y**4 - 51200*x**10*y**3 - 2150, s6 = -128*x**7*y**13/6561 - 832*x**7*y**12/6561 - 1024*x**7*y**11/2187 - 7744*x**7*y**10/6561 - 14720*x**7*y**9/6561 - 2432*x**7*y**8/729 - 8704*x**7*y**7/2187 - 8384*x**7*y**6/2187 - 2176*x**7*y**5/729 - , lam = (3 - 3*y**2)/(4*x**4*y**2 + 4*x**4*y + 4*x**4 - 12*x**3*y**2 - 12*x**3*y - 6*x**3 + 9*x**2*y**2 + 9*x**2*y) No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Conic-T model (orchestrator 2026-12-24 01:26Z, item 2): s3 and s4 in the map and the points are the exact conic values above (spec_a2.py with CONIC); the input equations vanish mod F with them. Same maps as A2-p0159.json: fill/logs/same_maps_A2-p0159T.txt (200 + 200 points). v5, v6: shorter formulas, equal on F = 0 (points_v5v6.py, mesh-3): v6 = -v3 v4/(v3 + v4), v5 = (N0 + p N3)/(D0 + p D3), p = v3 v4 v6. F, map and the other points unchanged.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.044837, 0.167332 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 77313072872880e2, data/chart_map.png 1f7cfea94537734d, data/chart_meta.json 987c65a370fb332e, data/conformal_data.js 754e757fffc297b2, data/curve_data.js 337839937138a11b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
