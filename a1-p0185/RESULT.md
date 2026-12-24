# A1-p0185: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 42; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0185 of A1-p0185, stratum A1, tau [1, 3, 4, 3, 5, 0]. x: x = x4 = position of vertex 4 (frame of A1-p0185: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0185.json --h 0.06`; builder commit 005e6dfc0; spec sha256 4ae883296c595ac0. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 84586, E 253794, F 169196, chi -12, bad edges 0, components 1, links ok True; final mesh: V 122535, E 367641, F 245094, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 108 of 108 candidates equal | yes |
| M4 | equal where given | computed {'drop': 33, 'collision': 0, 'w_meets': 45, 'total': 78}; spec {'drop': 33, 'collision': 0, 'w_meets': 45, 'total': 78} | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 4.55e-40 (160 bits) | yes |
| U2 | < 1e-8 | -5.68e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.50e-34; 25 vertex cycles, error 6.91e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.06e-11; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.2553 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8127, median 3.7e-06, max 5.9e-05, over 1e-3: 0; x: n 8127, median 4.0e-06, max 2.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 331189, median 3.7e-06, max 6.1e-05; x: n 331189, median 4.1e-06, max 3.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.8e-05, 2.7e-05; max x 1.2e-04, 2.3e-04, 3.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8845; holes 0; 213 charts | yes |
| P1 | < 1e-30 | closing errors 7.71e-79, 1.83e-79, 1.01e-79, 3.16e-78, 1.28e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2825300 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1997 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1994 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 2000 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 2000 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1998; G1s: 1 of 1998; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1996; G1s: 0 of 1996; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 44186 | 7.3e-06 | 5.9e-04 | 1.0e+00 | 193 |
| 0.02 to 0.05 | 21468 | 6.8e-06 | 7.3e-04 | 1.0e+00 | 189 |
| 0.05 to 0.1 | 24367 | 6.8e-06 | 2.3e-04 | 1.1e-03 | 0 |
| 0.1 to 0.3 | 86711 | 7.3e-06 | 1.9e-04 | 7.9e-04 | 0 |
| 0.3 to 99 | 154125 | 6.3e-06 | 5.6e-05 | 3.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.2e-07, 6.6e-01, 9.7e-01; after the root step 2.0e-17, 6.6e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 57550 chart 160 settled 1 fails () exact 0 GPU 3 CPU 5 time 600 smallest gap nan; vertex 75459 chart 75 settled 1 fails () exact 0 GPU 22 CPU 0 time 600 smallest gap nan.

## Places

Sheets 5. Punctures: drop 33, collision 0, w_meets 45, total 78. 0/0 places: 41. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1]; y = 0.333333+0i: [2, 1, 1, 1]; y = 0.333383+0i: [2, 1, 1, 1]; y = 0.41453+0i: [2, 1, 1, 1]; y = 0.784994+0i: [2, 1, 1, 1]; y = 1.23815+0i: [2, 1, 1, 1]; y = 1.24136+0i: [2, 1, 1, 1]; y = -1.03818+0.0989853i: [2, 1, 1, 1]; y = -1.03818-0.0989853i: [2, 1, 1, 1]; y = 0.897196+0.199031i: [2, 1, 1, 1]; y = 0.897196-0.199031i: [2, 1, 1, 1]; y = 4.69392+0.252665i: [2, 1, 1, 1]; y = 4.69392-0.252665i: [2, 1, 1, 1]; y = 0.0206695+0.599737i: [2, 1, 1, 1]; y = 0.0206695-0.599737i: [2, 1, 1, 1]; y = 0.188161+0.802261i: [2, 1, 1, 1]; y = 0.188161-0.802261i: [2, 1, 1, 1]; y = 2.52369+2.5535i: [2, 1, 1, 1]; y = 2.52369-2.5535i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1]; y = inf: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.78567, 3.87507, 4.20458, 4.23112, 4.34920, 4.38435, 4.43172, 4.49401, 4.54905, 4.64166, 4.75163, 4.84393, 4.98477, 5.14243, 5.15315, 5.16020, 5.29162, 5.32457, 5.36164, 5.41251.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2617344 | d0d1b32a5c49fe82 |
| data/chart_map.png | 37493 | 24564794dd28979d |
| data/chart_meta.json | 84772 | 2bb2e263b3481219 |
| data/conformal_data.js | 64835 | c000cd387ac92969 |
| data/curve_data.js | 136790 | ce69cbe427be1c7c |

Total 2.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 71, mono 7, metric 60, group 441, charts 63, page 1, browser 1320, gate 204, gate31 200, gate35 221, gate41 200, gate42 200, gate43 228, gate-dyn 78. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0185/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x5) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0185/). The other variables on the model: t = (-3*x**3*y**2 + 6*x**3*y - 2*x**3 + 6*x**2*y**3 - 9*x**2*y**2 - x**2*y + x**2 + 3*x*y**4 - 9*x*y**3 + 9*x*y**2 - 2*x*y + x + y**4 - 3*y**3 + 3*y**2 - y)/(x**3*y**2 - 3*x**3*y + x**3 - 2*x**2*y**3 + 4*x**2*y**2 + 2*x**2*y - x**2 - 2*x*y**4 + 6*x*y**3 - 7*x*y**2 + x*y); x3 = (-9*x**5*y**2 + x**5 + 27*x**4*y**3 + 9*x**4*y**2 - 6*x**4*y + x**4 - 9*x**3*y**5 + 6*x**3*y**4 - 60*x**3*y**3 + 45*x**3*y**2 - 29*x**3*y + 8*x**3 + 18*x**2*y**6 - 72*x**2*y**5 + 145*x**2*y**4 - 146*x**2*y**3 + 98*x**2*y**2 - 23*x**2*y - 3*x**2 - 9*x*y**7 + 45*x*y**6 - 110*x*y**5 + 134*x*y**4 - 71*x*y**3 + 11*x*y**2 + 3*x*y + 3*y**7 - 17*y**6 + 34*y**5 - 28*y**4 + 2*y**3 + 4*y**2)/(x**4 - 6*x**3*y + 3*x**3 + 10*x**2*y**2 - 5*x**2*y - 4*x**2 + 4*x*y**3 - 17*x*y**2 + 17*x*y - 7*x + 3*y**5 - 13*y**4 + 26*y**3 - 25*y**2 + 11*y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from 2a44eeec:runs/2026-12-09-cubic-cor-atlas/site/data/census.json; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d0d1b32a5c49fe82, data/chart_map.png 24564794dd28979d, data/chart_meta.json 2bb2e263b3481219, data/conformal_data.js c000cd387ac92969, data/curve_data.js ce69cbe427be1c7c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
