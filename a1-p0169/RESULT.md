# A1-p0169: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0169 of A1-p0169, stratum A1, tau [1, 2, 3, 4, 5, 2]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0169: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0169.json --h 0.06`; builder commit 005e6dfc0; spec sha256 f38d433bbd84479c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 60456, E 181416, F 120944, chi -16, bad edges 0, components 1, links ok True; final mesh: V 133228, E 399732, F 266488, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 87 of 87 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 6, 'w_meets': 44, 'total': 72}; spec {'drop': 22, 'collision': 6, 'w_meets': 44, 'total': 72} | yes |
| U1 | < 1e-9 | 2.50e-13 (double), 2.50e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.84e-14; area 100.530964914873 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.79e-34; 33 vertex cycles, error 2.02e-30 | yes |
| U4 | < 1e-8; 0; -16 | area difference -1.42e-12; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.4459 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8171, median 3.6e-06, max 3.0e-05, over 1e-3: 0; x: n 8171, median 3.9e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 362037, median 3.6e-06, max 3.8e-05; x: n 362037, median 3.8e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.1e-05, 2.5e-05; max x 3.6e-05, 6.2e-05, 1.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8877; holes 0; 274 charts | yes |
| P1 | < 1e-30 | closing errors 8.56e-80, 2.02e-77, 1.3e-77, 8.24e-79, 1.51e-77; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7273, disc off centre 0.6879, dynamical plane start 0.6962, off centre 0.5621 | **NO** |
| V2s start view | raw, no level | 861 of 862 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 883 of 886 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.2e-02, over 1e-4: 1.33 %, over 1e-3: 0.39 %; cycle used for captures: max 2.5e-02, over 1e-4: 1.44 %, over 1e-3: 0.39 % | repair list |
| V3 | < 1e-12 | largest relative F 9.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3591510 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1151 conditioned points differ, 849 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1168 conditioned points differ, 832 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1134 conditioned points differ, 866 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1152 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1168 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1152 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 4 of 1177 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1107 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 6 of 1132 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1117; G1s: 0 of 1118; left out: 34; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1143; G1s: 0 of 1146; left out: 25; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1107; G1s: 0 of 1108; left out: 27; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1995, 0 of 1793, 29 of 77; conditioned 0 of 1997, 0 of 1811, 29 of 77 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 30236 | 7.6e-06 | 4.9e-01 | 1.0e+00 | 595 |
| 0.02 to 0.05 | 20281 | 8.0e-06 | 1.4e-03 | 1.0e+00 | 135 |
| 0.05 to 0.1 | 22668 | 5.2e-06 | 1.4e-03 | 7.1e-01 | 34 |
| 0.1 to 0.3 | 87360 | 5.6e-06 | 1.1e-04 | 9.5e-04 | 0 |
| 0.3 to 99 | 201237 | 6.1e-06 | 4.0e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.3e-08, 7.9e-01, 1.0e+00; after the root step 1.8e-17, 7.9e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 115472 chart 205 settled 0 fails (iii) exact 34 GPU 33 CPU 35 time 50 smallest gap 2.2e-01; vertex 107111 chart 154 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 72 smallest gap 4.2e-01; vertex 61065 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.5e-04; vertex 72682 chart 214 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 58 smallest gap 5.2e-01; vertex 92336 chart 245 settled 0 fails (iii) exact 0 GPU 35 CPU 0 time 600 smallest gap 3.8e-03; vertex 63358 chart 165 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 3.5e-02; vertex 4202 chart 160 settled 0 fails (iii) exact 35 GPU 34 CPU 34 time 60 smallest gap 1.5e-01; vertex 115362 chart 219 settled 0 fails (iii, iv) exact 0 GPU 35 CPU 35 time 600 smallest gap 1.9e-02; vertex 67325 chart 192 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 1.3e-01; vertex 42002 chart 109 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 98 smallest gap 3.6e-01; vertex 42752 chart 256 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.2e-03; vertex 61065 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.5e-04; vertex 5785 chart 230 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 186 smallest gap 6.6e-02; vertex 112913 chart 130 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 70 smallest gap 4.7e-01; vertex 10236 chart 241 settled 0 fails (iii) exact 35 GPU 34 CPU 33 time 45 smallest gap 1.1e-01; vertex 72682 chart 214 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 58 smallest gap 5.2e-01; vertex 1555 chart 256 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.4e-03; vertex 19739 chart 251 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.0e-01; vertex 12603 chart 138 settled 0 fails (iii, iv) exact 34 GPU 35 CPU 32 time 222 smallest gap 2.7e-02; vertex 109314 chart 76 settled 0 fails (iii) exact 34 GPU 35 CPU 33 time 58 smallest gap 2.5e-01; vertex 51045 chart 17 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 44 smallest gap 3.2e-01; vertex 50095 chart 157 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.4e-02; vertex 104460 chart 248 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 2.7e-02; vertex 74531 chart 14 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 35 time 80 smallest gap 5.0e-02; vertex 108549 chart 46 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 242 smallest gap 5.0e-01.

## Places

Sheets 4. Punctures: drop 22, collision 6, w_meets 44, total 72. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = -1.15128+0i: [2, 1, 1]; y = -0.612422+0i: [2, 1, 1]; y = -0.364753+0i: [2, 1, 1]; y = 0.400765+0i: [2, 1, 1]; y = 0.901499+0i: [2, 1, 1]; y = 1.77143+0i: [2, 1, 1]; y = 2.61241+0i: [2, 1, 1]; y = 0.382663+0.122247i: [2, 1, 1]; y = 0.382663-0.122247i: [2, 1, 1]; y = -0.426997+0.154192i: [2, 1, 1]; y = -0.426997-0.154192i: [2, 1, 1]; y = 0.390593+0.284003i: [2, 1, 1]; y = 0.390593-0.284003i: [2, 1, 1]; y = 0.391864+0.294303i: [2, 1, 1]; y = 0.391864-0.294303i: [2, 1, 1]; y = 0.505007+0.342936i: [2, 1, 1]; y = 0.505007-0.342936i: [2, 1, 1]; y = -0.706164+0.347169i: [2, 1, 1]; y = -0.706164-0.347169i: [2, 1, 1]; y = 0.260616+1.16607i: [2, 1, 1]; y = 0.260616-1.16607i: [2, 1, 1]; y = 1.26735+1.44733i: [2, 1, 1]; y = 1.26735-1.44733i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 2.72917, 3.38098, 3.70129, 3.83755, 4.19325, 4.26442, 4.27017, 4.27111, 4.42044, 4.68876, 4.74752, 4.78174, 4.80152, 4.87345, 5.03884, 5.11255, 5.21050, 5.35301, 5.45835, 5.55033.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3366912 | 156295fcd75581d1 |
| data/chart_map.png | 42400 | 816c2b81c34abf0f |
| data/chart_meta.json | 105131 | b7c033c1091bc1ec |
| data/conformal_data.js | 72968 | cbca3e468c44e023 |
| data/curve_data.js | 31912 | 6b37d531a5c1a010 |

Total 3.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 43, mono 6, metric 163, group 402, charts 39, page 1, browser 519, gate 127, gate31 118, gate35 120, gate41 120, gate42 134, gate43 143, gate-dyn 93. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Genus RAW: census row of the site: tier raw, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7273, disc off centre 0.6879, dynamical plane start 0.6962, off centre 0.5621; before: agreement: disc start 0.7273, disc off centre 0.6879, dynamical plane start 0.6962, off centre 0.5621.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 156295fcd75581d1, data/chart_map.png 816c2b81c34abf0f, data/chart_meta.json b7c033c1091bc1ec, data/conformal_data.js cbca3e468c44e023, data/curve_data.js 6b37d531a5c1a010. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
