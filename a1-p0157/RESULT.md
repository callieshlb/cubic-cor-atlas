# A1-p0157: page for the genus 3 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0157 of A1-p0157, stratum A1, tau [0, 3, 4, 2, 5, 4]. x: position of vertex 3 (frame of A1-p0157: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0157.json --h 0.06`; builder commit a4e792b16; spec sha256 5f7ed1fa62bc694a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 39699, E 119109, F 79406, chi -4, bad edges 0, components 1, links ok True; final mesh: V 51446, E 154350, F 102900, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 81 of 81 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 15, 'w_meets': 41, 'total': 78}; spec {'drop': 22, 'collision': 15, 'w_meets': 41, 'total': 78} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 4.31e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.49e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.13e-37; 10 vertex cycles, error 3.78e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 2.84e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.6448 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7652, median 4.0e-06, max 5.5e-05, over 1e-3: 0; x: n 7652, median 4.1e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 131765, median 4.0e-06, max 7.6e-05; x: n 131765, median 4.1e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.8e-05, 2.4e-05, 5.5e-05; max x 6.9e-05, 1.3e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8558; holes 0; 80 charts | yes |
| P1 | < 1e-30 | closing errors 5.03e-81, 1.66e-80, 1.64e-80, 1.45e-80, 1.92e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9839, disc off centre 0.9978, dynamical plane start 0.9983, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1747 of 1750 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1783 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.8e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1086267 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1938 conditioned points differ, 62 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 3 of 1940 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1917 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 5 of 1942 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1916 settled points differ (in double: 0); conditioned (G1) points left out: 36; G1 on this seed: 5 of 1952 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1932; G1s: 0 of 1932; left out: 19; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1923; G1s: 0 of 1923; left out: 33; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1915; G1s: 0 of 1916; left out: 23; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 10, 16 of 1562, 0 of 1900; conditioned 39 of 183, 18 of 1904, 0 of 1916 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 27033 | 7.6e-06 | 3.9e-05 | 9.4e-05 | 0 |
| 0.02 to 0.05 | 14283 | 7.9e-06 | 7.4e-05 | 1.5e-04 | 0 |
| 0.05 to 0.1 | 16114 | 9.8e-06 | 1.0e-04 | 2.9e-04 | 0 |
| 0.1 to 0.3 | 47853 | 9.1e-06 | 1.4e-04 | 4.8e-04 | 0 |
| 0.3 to 99 | 26262 | 7.6e-06 | 5.1e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.6e-06, 1.7e-04, 4.0e-02; after the root step 2.5e-17, 9.8e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 25340 chart 35 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 41473 chart 55 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 97 smallest gap 1.0e+00; vertex 8610 chart 42 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 331 smallest gap 1.0e+00; vertex 41127 chart 63 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 289 smallest gap 1.0e+00; vertex 8519 chart 76 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 228 smallest gap 1.0e+00; vertex 25251 chart 15 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 41474 chart 55 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 159 smallest gap 1.0e+00; vertex 40017 chart 15 settled 1 fails () exact 32 GPU 0 CPU 32 time 82 smallest gap 1.0e+00; vertex 41232 chart 29 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 220 smallest gap 1.0e+00; vertex 42935 chart 65 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 111 smallest gap 1.0e+00; vertex 3233 chart 15 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 204 smallest gap 1.0e+00; vertex 22964 chart 42 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 25372 chart 35 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 48529 chart 29 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 128 smallest gap 1.0e+00; vertex 4356 chart 1 settled 1 fails () exact 32 GPU 0 CPU 32 time 141 smallest gap 1.0e+00; vertex 51015 chart 63 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 130 smallest gap 1.0e+00; vertex 45526 chart 14 settled 0 fails (iv) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 25340 chart 35 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 10640 chart 15 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 393 smallest gap 1.0e+00; vertex 43223 chart 55 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 143 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 22, collision 15, w_meets 41, total 78. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -0.913759+0i: [2, 1]; y = 0.181897+0i: [2, 1]; y = 1.3975+0.186696i: [2, 1]; y = 1.3975-0.186696i: [2, 1]; y = -0.318719+0.609472i: [2, 1]; y = -0.318719-0.609472i: [2, 1]; y = 0.115279+0.886845i: [2, 1]; y = 0.115279-0.886845i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 3.35891, 3.57929, 3.69086, 3.73799, 3.81294, 3.81536, 3.82305, 4.01206, 4.07977, 4.26543, 4.49510, 4.56130, 4.68808, 4.69793, 4.72265, 4.78530, 4.90410, 4.93585, 5.16382, 5.45067.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 983040 | 76e51d73d63a505d |
| data/chart_map.png | 24538 | 24b69abb735e1d9f |
| data/chart_meta.json | 30228 | 532bd2ed7fdf851b |
| data/conformal_data.js | 46127 | 1b6ed61e4731ea8c |
| data/curve_data.js | 2334 | 8c0eea9c1569511a |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 25, mono 3, metric 15, group 47, charts 8, page 1, browser 223, gate 142, gate31 101, gate35 108, gate41 104, gate42 96, gate43 97, gate-dyn 65. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus: record 2d131385 (F:A=3, F:B=3, G:A=3, G:B=3 (G = F)); one session, not checked independently. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.
