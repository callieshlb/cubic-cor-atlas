# B1-t018: page for the genus 4 curve (RAW)

**Correction, 2026-12-24 (RAW): 215 of 4676 test points are wrong by the final rule (46.0 per 1000). The older "0 of 4418" in this file and the "33 of 4418" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 1021 | 4979 | 6000 |
| counted | 173 | 4503 | 4676 |
| wrong | 167 | 48 | 215 |
| - page undecided, a cycle attracts | 111 | 0 | 111 |
| - page shows another period | 32 | 0 | 32 |
| - page shows a marked cycle, another cycle attracts | 0 | 14 | 14 |
| - marked cycle right, point of the cycle wrong | 4 | 6 | 10 |
| - colour without support of the exact map | 20 | 28 | 48 |
| not clear-cut, not counted | 798 | 476 | 1274 |
| no exact answer, not counted | 50 | 0 | 50 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 203 of 4454 (45.6 per 1000). Of the 215 wrong points 183 had been left out of the older count as not settled, 32 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0044 of B1-p0034, B1-p0044, B1-p0047, stratum B1, tau [2, 3, 1, 4, 1]. x: T2 = position of vertex 3 (frame of B1-p0034: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T1 = parameter of the pair {2, 4}: x_2 = 3*(1+T1)/(2*Q), x_4 = 3*T1*(1+T1)/(2*Q), Q = 1+T1+T1^2 (same frame).

Command: `python3 builder/build.py specs/B1-t018.json --h 0.06`; builder commit f27b909a; spec sha256 0349fb2e2e1286fc. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 17942, E 53844, F 35896, chi -6, bad edges 0, components 1, links ok True; final mesh: V 51402, E 154224, F 102816, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 29 of 29 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 4, 'w_meets': 7, 'total': 33}; spec {'drop': 22, 'collision': 4, 'w_meets': 7, 'total': 33} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 2.17e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.71e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.79e-37; 13 vertex cycles, error 3.13e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -3.41e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.6479 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8129, median 4.0e-06, max 1.0e-04, over 1e-3: 0; x: n 8129, median 4.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 138776, median 4.0e-06, max 1.0e-04; x: n 138776, median 4.9e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.2e-05, 1.7e-05; max x 3.0e-05, 3.6e-05, 5.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8582; holes 0; 64 charts | yes |
| P1 | < 1e-30 | closing errors 3.81e-81, 1.35e-80, 1.74e-78, 6.29e-81, 2.19e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8864, disc off centre 0.8764, dynamical plane start 0.8611, off centre 0.9991 | **NO** |
| V2s start view | raw, no level | 1425 of 1428 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1377 of 1379 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.2e-01, over 1e-4: 0.72 %, over 1e-3: 0.17 %; cycle used for captures: max 2.2e-01, over 1e-4: 0.67 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 870484 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1507 conditioned points differ, 493 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 6 of 1512 conditioned points differ, 488 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1524 conditioned points differ, 476 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1471 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 5 of 1510 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1464 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 7 of 1512 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1483 settled points differ (in double: 0); conditioned (G1) points left out: 37; G1 on this seed: 2 of 1520 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1474; G1s: 0 of 1492; left out: 33; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1475; G1s: 0 of 1492; left out: 37; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1487; G1s: 0 of 1502; left out: 37; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 90, 0 of 472, 0 of 34; conditioned 0 of 94, 0 of 473, 2 of 1942 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7988 | 5.0e-06 | 3.4e-05 | 6.7e-05 | 0 |
| 0.02 to 0.05 | 6765 | 4.4e-06 | 3.9e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 7386 | 5.9e-06 | 4.6e-05 | 1.1e-04 | 0 |
| 0.1 to 0.3 | 41042 | 8.3e-06 | 9.3e-05 | 6.7e-04 | 0 |
| 0.3 to 99 | 75485 | 8.9e-06 | 6.3e-05 | 3.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.0e-06, 3.6e-05, 6.2e-04; after the root step 1.8e-17, 9.5e-17, 6.0e-15.

G1, conditioned points that differ (all seeds): vertex 49819 chart 27 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.6e-01; vertex 19589 chart 17 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 287 smallest gap 2.1e-01; vertex 29693 chart 43 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 59 smallest gap 2.7e-01; vertex 46950 chart 13 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 34 time 202 smallest gap 4.5e-01; vertex 43558 chart 49 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 3.8e-01; vertex 19816 chart 2 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.4e-01; vertex 10033 chart 22 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 360 smallest gap 3.0e-01; vertex 11154 chart 53 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 162 smallest gap 5.7e-01; vertex 156 chart 29 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.3e-02; vertex 45615 chart 14 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.2e-02; vertex 49819 chart 27 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.6e-01; vertex 49819 chart 27 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.6e-01; vertex 45165 chart 33 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 82 smallest gap 1.1e-01; vertex 30451 chart 31 settled 0 fails (iii, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 2.0e-01; vertex 20562 chart 15 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 33 time 338 smallest gap 7.5e-01; vertex 42520 chart 22 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 113 smallest gap 2.1e-01; vertex 40070 chart 14 settled 0 fails (iii, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 1.3e-01; vertex 21776 chart 63 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.4e-01; vertex 44205 chart 41 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 218 smallest gap 4.1e-01; vertex 16476 chart 41 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 34 smallest gap 2.6e-01; vertex 18846 chart 39 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.1e-01; vertex 327 chart 61 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 1334 chart 48 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 115 smallest gap 4.7e-01; vertex 11154 chart 53 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 162 smallest gap 5.7e-01; vertex 44337 chart 29 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.9e-03.

## Places

Sheets 3. Punctures: drop 22, collision 4, w_meets 7, total 33. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -0.5+0.866025i: [2, 1]; y = -0.5-0.866025i: [2, 1]; y = 0.357977+0i: [2, 1]; y = 0.495839+0i: [2, 1]; y = -0.465801+0.131798i: [2, 1]; y = -0.465801-0.131798i: [2, 1]; y = -1.3694+0.623364i: [2, 1]; y = -1.3694-0.623364i: [2, 1]; y = 1.03873+2.11227i: [2, 1]; y = 1.03873-2.11227i: [2, 1]; y = -0.5+0i: [3].

Shortest distinct translation lengths: 2.75706, 3.04028, 3.61258, 3.95932, 4.14095, 4.27245, 4.71408, 4.83187, 5.03455, 5.06074, 5.08625, 5.12517, 5.13151, 5.14198, 5.20897, 5.28475, 5.41705, 5.49033, 5.49968, 5.51412.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 786432 | cedbdb1d887dc719 |
| data/chart_map.png | 22987 | 9ec135a6bdce2e06 |
| data/chart_meta.json | 27506 | 1e00177e6ebb3933 |
| data/conformal_data.js | 30847 | 9c4ad69968922965 |
| data/curve_data.js | 2712 | 039c7142341bcf9c |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 10, mono 1, metric 54, group 162, charts 10, page 1, browser 230, gate 92, gate31 100, gate35 103, gate41 102, gate42 97, gate43 106, gate-dyn 62. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T2, y = T1 of the source record. Map = s o f, f the map of the representative B1-p0034, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['9*y**3 + 18*y**2 + 9*y', '-9*x*y**3 - 18*x*y**2 - 9*x*y', '-4*x*y**4 - 8*x*y**3 - 12*x*y**2 - 8*x*y - 4*x + 6*y**4 + 18*y**3 + 24*y**2 + 18*y + 6', '-9*y**3 - 18*y**2 - 9*y']; labels representative -> member: {"0": 1, "1": 0, "2": 4, "3": 3, "4": 2}.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.679921, 0.182184 of the disc, score 0.5111, 9 visible regions; 21 of 97 candidates admissible.

Puncture kinds: 22 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8864, disc off centre 0.8764, dynamical plane start 0.9996, off centre 0.9991; before: agreement: disc start 0.8864, disc off centre 0.8764, dynamical plane start 0.8611, off centre 0.9991.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin cedbdb1d887dc719, data/chart_map.png 9ec135a6bdce2e06, data/chart_meta.json 1e00177e6ebb3933, data/conformal_data.js 9c4ad69968922965, data/curve_data.js 039c7142341bcf9c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
