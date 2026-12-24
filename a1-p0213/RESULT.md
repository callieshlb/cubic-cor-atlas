# A1-p0213: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0213 of A1-p0213, stratum A1, tau [3, 4, 5, 0, 2, 5]. x: position of vertex 5 (P-frame of A1-p0213: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0213.json --h 0.06`; builder commit d9cbff3e5; spec sha256 c93fc28a9c1a3364. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 50900, E 152730, F 101820, chi -10, bad edges 0, components 1, links ok True; final mesh: V 93664, E 281022, F 187348, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 64 of 64 candidates equal | yes |
| M4 | equal where given | computed {'drop': 25, 'collision': 0, 'w_meets': 35, 'total': 60}; spec {'drop': 25, 'collision': 0, 'w_meets': 35, 'total': 60} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 4.01e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.05e-13; area 62.831853071795 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.55e-37; 20 vertex cycles, error 3.52e-36 | yes |
| U4 | < 1e-8; 0; -10 | area difference -7.25e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.9969 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8387, median 3.9e-06, max 6.1e-05, over 1e-3: 0; x: n 8387, median 4.2e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 262255, median 3.8e-06, max 6.8e-05; x: n 262255, median 4.1e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 1.9e-05, 5.4e-05; max x 4.6e-05, 6.1e-05, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8829; holes 0; 138 charts | yes |
| P1 | < 1e-30 | closing errors 3.69e-80, 1.36e-78, 2.47e-79, 2.15e-81, 2.24e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9246, disc off centre 0.9085, dynamical plane start 1.0000, off centre 0.9041 | yes |
| V2s start view | raw, no level | 1466 of 1475 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1314 of 1320 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.7e-04, over 1e-4: 0.11 %, over 1e-3: 0.00 %; cycle used for captures: max 3.1e-04, over 1e-4: 0.11 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1886711 bytes | yes |
| G1 | 0 (seed 32) | 22 of 1541 conditioned points differ, 459 unconditioned; page data read in double: 15 | **NO** |
| G1 seed 31 | 0 (seed 31) | 12 of 1541 conditioned points differ, 459 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 35 | 0 (seed 35) | 17 of 1530 conditioned points differ, 470 unconditioned; page data read in double: 20 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1509 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 8 of 1548 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1494 settled points differ (in double: 1); conditioned (G1) points left out: 54; G1 on this seed: 12 of 1548 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1513 settled points differ (in double: 0); conditioned (G1) points left out: 58; G1 on this seed: 12 of 1571 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1472; G1s: 0 of 1473; left out: 69; conditioned points where a change of 1e-14 changes the reference: 18 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1500; G1s: 0 of 1504; left out: 41; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1470; G1s: 0 of 1473; left out: 60; conditioned points where a change of 1e-14 changes the reference: 25 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 1 of 10, 0 of 2023, 0 of 233; conditioned 72 of 568, 0 of 2024, 5 of 243 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 21781 | 8.3e-06 | 8.0e-01 | 1.0e+00 | 576 |
| 0.02 to 0.05 | 14751 | 7.9e-06 | 7.8e-01 | 1.0e+00 | 268 |
| 0.05 to 0.1 | 13800 | 8.4e-06 | 2.2e-04 | 8.9e-01 | 78 |
| 0.1 to 0.3 | 65210 | 7.9e-06 | 1.6e-04 | 8.1e-01 | 2 |
| 0.3 to 99 | 146492 | 6.3e-06 | 4.1e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-07, 7.6e-01, 1.0e+00; after the root step 2.2e-17, 7.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 5336 chart 113 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 9.3e-01; vertex 89087 chart 129 settled 0 fails (iii) exact 32 GPU 0 CPU 33 time 54 smallest gap 9.8e-01; vertex 63729 chart 60 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 69 smallest gap 8.6e-01; vertex 13518 chart 66 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.2e-01; vertex 57523 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 67 smallest gap 4.5e-01; vertex 85179 chart 81 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 7.0e-01; vertex 58225 chart 88 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 70 smallest gap 1.0e+00; vertex 59569 chart 60 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 244 smallest gap 7.3e-01; vertex 7687 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 8.6e-01; vertex 6440 chart 11 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 129 smallest gap 8.3e-01; vertex 56288 chart 121 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.4e-01; vertex 14177 chart 100 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 89 smallest gap 7.1e-01; vertex 38911 chart 88 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 60 smallest gap 1.0e+00; vertex 89002 chart 137 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.8e-01; vertex 66908 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 43 smallest gap 7.7e-01; vertex 63729 chart 60 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 69 smallest gap 8.6e-01; vertex 7597 chart 33 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 200 smallest gap 6.7e-01; vertex 61065 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 71 smallest gap 8.6e-01; vertex 980 chart 63 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 8.1e-01; vertex 7111 chart 37 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 156 smallest gap 8.4e-01; vertex 37569 chart 72 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 5.1e-01; vertex 68710 chart 42 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 372 smallest gap 9.3e-01; vertex 54802 chart 64 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 9.0e-01; vertex 61860 chart 130 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 86 smallest gap 6.6e-01; vertex 68249 chart 15 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 158 smallest gap 6.0e-01; vertex 63383 chart 80 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.0e-01; vertex 54323 chart 116 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 6.7e-01; vertex 12552 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 7.9e-01; vertex 53343 chart 70 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 108 smallest gap 9.0e-01; vertex 4835 chart 22 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 8.1e-01; vertex 42840 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 48 smallest gap 7.4e-01; vertex 5275 chart 75 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.9e-01; vertex 30901 chart 47 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 89 smallest gap 8.7e-01; vertex 70891 chart 133 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 50 smallest gap 6.3e-01; vertex 11267 chart 82 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 9.3e-01; vertex 54956 chart 93 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 100 smallest gap 9.9e-01; vertex 12227 chart 70 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 209 smallest gap 9.1e-01; vertex 54802 chart 64 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 9.0e-01; vertex 980 chart 63 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 8.1e-01; vertex 9187 chart 19 settled 0 fails (iii) exact 0 GPU 32 CPU 32 time 600 smallest gap 8.5e-01; vertex 89406 chart 35 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.0e+00; vertex 7387 chart 133 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 84 smallest gap 5.7e-01; vertex 68733 chart 115 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.2e-01; vertex 7597 chart 33 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 200 smallest gap 6.7e-01; vertex 88554 chart 108 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.2e-01; vertex 4951 chart 64 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 8.6e-01; vertex 1031 chart 126 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 8.5e-01; vertex 88263 chart 80 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 225 smallest gap 3.5e-01; vertex 34370 chart 16 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 81 smallest gap 6.0e-01; vertex 41651 chart 112 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 27 smallest gap 9.0e-01; vertex 2226 chart 47 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 7.5e-01; vertex 80891 chart 34 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 85 smallest gap 7.7e-01; vertex 73568 chart 29 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.1e-01; vertex 14361 chart 60 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 139 smallest gap 8.5e-01; vertex 28301 chart 121 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.4e-01; vertex 17261 chart 135 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 8.0e-01; vertex 73172 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 31 smallest gap 9.1e-01; vertex 91028 chart 33 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 6.9e-01; vertex 70891 chart 133 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 50 smallest gap 6.3e-01; vertex 8247 chart 82 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 101 smallest gap 8.5e-01; vertex 7823 chart 5 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 5.7e-01; vertex 62282 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 37 smallest gap 8.1e-01; vertex 56345 chart 136 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 6.3e-01; vertex 51405 chart 53 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 8.4e-01; vertex 49737 chart 64 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 31 smallest gap 8.6e-01; vertex 25243 chart 30 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 93 smallest gap 9.7e-01; vertex 31200 chart 47 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 8.7e-01; vertex 11917 chart 42 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 9.9e-01; vertex 61065 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 71 smallest gap 8.6e-01; vertex 77595 chart 47 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 109 smallest gap 9.0e-01; vertex 25124 chart 30 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 168 smallest gap 9.7e-01; vertex 44983 chart 51 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 87 smallest gap 8.8e-01; vertex 55489 chart 81 settled 0 fails (iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.0e-01; vertex 49172 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 68 smallest gap 6.0e-01; vertex 68221 chart 99 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 2.4e-01; vertex 59548 chart 115 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 86 smallest gap 8.7e-01; vertex 1565 chart 72 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 127 smallest gap 6.7e-01; vertex 53482 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 9.9e-01; vertex 80199 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 7.0e-01; vertex 55369 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 8.1e-01; vertex 84778 chart 94 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 59 smallest gap 9.9e-01; vertex 20353 chart 34 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 344 smallest gap 8.0e-01; vertex 58225 chart 88 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 70 smallest gap 1.0e+00.

## Places

Sheets 5. Punctures: drop 25, collision 0, w_meets 35, total 60. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = -0.903669+0i: [2, 1, 1, 1]; y = -0.790009+0i: [2, 1, 1, 1]; y = 1.88278+0i: [2, 1, 1, 1]; y = 0.119641+0.175071i: [2, 1, 1, 1]; y = 0.119641-0.175071i: [2, 1, 1, 1]; y = 1.40057+0.248386i: [2, 1, 1, 1]; y = 1.40057-0.248386i: [2, 1, 1, 1]; y = 0.914358+0.284174i: [2, 1, 1, 1]; y = 0.914358-0.284174i: [2, 1, 1, 1]; y = 1.33826+0.355993i: [2, 1, 1, 1]; y = 1.33826-0.355993i: [2, 1, 1, 1]; y = 0.0909231+0.494973i: [2, 1, 1, 1]; y = 0.0909231-0.494973i: [2, 1, 1, 1]; y = 1.91401+0.537028i: [2, 1, 1, 1]; y = 1.91401-0.537028i: [2, 1, 1, 1]; y = 0.238994+0.555318i: [2, 1, 1, 1]; y = 0.238994-0.555318i: [2, 1, 1, 1]; y = 0.472025+0.855181i: [2, 1, 1, 1]; y = 0.472025-0.855181i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.51606, 4.02861, 4.19810, 4.39837, 4.46840, 4.51669, 4.52584, 4.53770, 4.60059, 4.62413, 4.66014, 4.77503, 4.98833, 5.02293, 5.20203, 5.21429, 5.32035, 5.43879, 5.53685, 5.55718.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1695744 | b7a38c318f4045fc |
| data/chart_map.png | 80533 | 294202131feaff63 |
| data/chart_meta.json | 54295 | 9a1f78d7e5ac0aba |
| data/conformal_data.js | 53687 | 41b88f4b7e395dc6 |
| data/curve_data.js | 42482 | 4842b7f54747b661 |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 33, mono 3, metric 56, group 386, charts 29, page 1, browser 577, gate 159, gate31 142, gate35 217, gate41 170, gate42 145, gate43 159, gate-dyn 98. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 25 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9246, disc off centre 0.9085, dynamical plane start 1.0000, off centre 0.9041; before: agreement: disc start 0.9246, disc off centre 0.9085, dynamical plane start 1.0000, off centre 0.9041.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b7a38c318f4045fc, data/chart_map.png 294202131feaff63, data/chart_meta.json 9a1f78d7e5ac0aba, data/conformal_data.js 41b88f4b7e395dc6, data/curve_data.js 4842b7f54747b661. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
