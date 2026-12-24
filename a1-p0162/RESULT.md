# A1-p0162: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V4, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0162 of A1-p0162, stratum A1, tau [0, 3, 4, 4, 5, 2]. x: position of vertex 3 (frame of A1-p0162: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0162.json --h 0.06`; builder commit 005e6dfc0; spec sha256 96052d2fada14112. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 119172, E 357564, F 238376, chi -16, bad edges 0, components 1, links ok True; final mesh: V 181868, E 545652, F 363768, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 108 of 108 candidates equal | yes |
| M4 | equal where given | computed {'drop': 32, 'collision': 8, 'w_meets': 56, 'total': 96}; spec {'drop': 32, 'collision': 8, 'w_meets': 56, 'total': 96} | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 4.83e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.71e-13; area 100.530964914874 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.18e-33; 34 vertex cycles, error 2.08e-31 | yes |
| U4 | < 1e-8; 0; -16 | area difference 3.41e-12; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.8183 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8058, median 3.8e-06, max 5.5e-05, over 1e-3: 0; x: n 8058, median 4.1e-06, max 1.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 487390, median 3.8e-06, max 8.7e-05; x: n 487390, median 4.1e-06, max 2.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 3.5e-05, 5.0e-05; max x 7.5e-05, 1.5e-04, 2.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8854; holes 0; 205 charts | yes |
| P1 | < 1e-30 | closing errors 5.22e-81, 4.47e-79, 1.85e-81, 3.42e-79, 8.04e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9978, disc off centre 0.9856, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1775 of 1775 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1746 of 1749 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.7e-02, over 1e-4: 0.50 %, over 1e-3: 0.11 %; cycle used for captures: max 2.7e-02, over 1e-4: 0.55 %, over 1e-3: 0.06 % | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 199 of 200 | **NO** |
| D1 | <= 10e6 | 2728330 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1869 conditioned points differ, 131 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1841 conditioned points differ, 159 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1853 conditioned points differ, 147 unconditioned; page data read in double: 11 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1822 settled points differ (in double: 0); conditioned (G1) points left out: 42; G1 on this seed: 7 of 1864 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1811 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 3 of 1851 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1823 settled points differ (in double: 1); conditioned (G1) points left out: 42; G1 on this seed: 1 of 1865 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1834; G1s: 1 of 1834; left out: 35; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1801; G1s: 1 of 1802; left out: 40; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1809; G1s: 2 of 1809; left out: 44; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 1847; conditioned 0 of 2025, 0 of 2025, 5 of 1894 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 40231 | 1.1e-05 | 7.2e-01 | 1.0e+00 | 1157 |
| 0.02 to 0.05 | 22760 | 1.1e-05 | 8.9e-01 | 1.0e+00 | 1429 |
| 0.05 to 0.1 | 24248 | 9.1e-06 | 2.2e-01 | 9.8e-01 | 955 |
| 0.1 to 0.3 | 119814 | 8.1e-06 | 2.3e-04 | 9.9e-01 | 542 |
| 0.3 to 99 | 280011 | 5.7e-06 | 3.9e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.4e-08, 8.8e-01, 9.9e-01; after the root step 1.7e-17, 8.8e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 136752 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 45 smallest gap 4.6e-01; vertex 10744 chart 99 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 63 smallest gap 2.0e-01; vertex 160136 chart 194 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 32 smallest gap 4.5e-01; vertex 159306 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 2.1e-01; vertex 33172 chart 20 settled 1 fails () exact 32 GPU 33 CPU 32 time 19 smallest gap 6.8e-02; vertex 34703 chart 50 settled 1 fails () exact 32 GPU 33 CPU 32 time 28 smallest gap 4.9e-01; vertex 169958 chart 102 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 33 smallest gap 4.2e-01; vertex 19849 chart 207 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.4e-01; vertex 107253 chart 99 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 52 smallest gap 3.0e-01; vertex 123564 chart 18 settled 0 fails (iii, iv) exact 32 GPU 35 CPU 32 time 196 smallest gap 5.1e-01; vertex 33172 chart 20 settled 1 fails () exact 32 GPU 33 CPU 32 time 19 smallest gap 6.8e-02; vertex 2777 chart 152 settled 1 fails () exact 32 GPU 35 CPU 32 time 21 smallest gap 5.4e-01; vertex 175532 chart 1 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 132 smallest gap 3.7e-01; vertex 10744 chart 99 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 63 smallest gap 2.0e-01; vertex 2305 chart 193 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 31 smallest gap 5.4e-01; vertex 74252 chart 191 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 25 smallest gap 3.9e-01; vertex 75532 chart 45 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 52 smallest gap 5.2e-01; vertex 26693 chart 183 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 27 smallest gap 5.0e-01; vertex 180099 chart 46 settled 0 fails (iii) exact 34 GPU 35 CPU 35 time 56 smallest gap 6.7e-02; vertex 34338 chart 161 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 29 smallest gap 2.8e-01; vertex 144821 chart 119 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 55 smallest gap 1.8e-01; vertex 2777 chart 152 settled 1 fails () exact 32 GPU 35 CPU 32 time 21 smallest gap 5.4e-01; vertex 159306 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 2.1e-01.

## Places

Sheets 7. Punctures: drop 32, collision 8, w_meets 56, total 96. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 2, 2]; y = -0.937698+0i: [2, 1, 1, 1, 1, 1]; y = -0.426887+0i: [2, 1, 1, 1, 1, 1]; y = -0.0234371+0i: [2, 1, 1, 1, 1, 1]; y = 0.493358+0i: [2, 1, 1, 1, 1, 1]; y = 0.730283+0i: [2, 1, 1, 1, 1, 1]; y = 1.45727+0i: [2, 1, 1, 1, 1, 1]; y = 1.7566+0i: [2, 1, 1, 1, 1, 1]; y = 6.08745+0i: [2, 1, 1, 1, 1, 1]; y = 0.425532+0.177059i: [2, 1, 1, 1, 1, 1]; y = 0.425532-0.177059i: [2, 1, 1, 1, 1, 1]; y = 0.712867+0.20117i: [2, 1, 1, 1, 1, 1]; y = 0.712867-0.20117i: [2, 1, 1, 1, 1, 1]; y = 1.23014+0.36463i: [2, 1, 1, 1, 1, 1]; y = 1.23014-0.36463i: [2, 1, 1, 1, 1, 1]; y = 0.474537+0.380054i: [2, 1, 1, 1, 1, 1]; y = 0.474537-0.380054i: [2, 1, 1, 1, 1, 1]; y = 1.26984+0.385668i: [2, 1, 1, 1, 1, 1]; y = 1.26984-0.385668i: [2, 1, 1, 1, 1, 1]; y = 0.866303+0.455791i: [2, 1, 1, 1, 1, 1]; y = 0.866303-0.455791i: [2, 1, 1, 1, 1, 1]; y = 0.601111+0.541201i: [2, 1, 1, 1, 1, 1]; y = 0.601111-0.541201i: [2, 1, 1, 1, 1, 1]; y = -0.547529+0.860508i: [2, 1, 1, 1, 1, 1]; y = -0.547529-0.860508i: [2, 1, 1, 1, 1, 1]; y = 4.10217+11.1531i: [2, 1, 1, 1, 1, 1]; y = 4.10217-11.1531i: [2, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 2.95240, 3.21072, 4.31744, 4.33575, 4.51282, 4.51409, 5.22903, 5.23594, 5.24129, 5.35720, 5.38403, 5.42041, 5.63148, 5.67438, 5.73472, 5.73930, 5.83948, 5.85388, 5.89064, 5.90479.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2555904 | 27e08062c41e289c |
| data/chart_map.png | 35311 | 35a820a578668504 |
| data/chart_meta.json | 88087 | a3cd853e3c3fea67 |
| data/conformal_data.js | 83599 | bf0c11cbdab99827 |
| data/curve_data.js | 71059 | 5fc6394f99be0c35 |

Total 2.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 122, mono 10, metric 294, group 406, charts 45, page 1, browser 350, gate 124, gate31 116, gate35 117, gate41 136, gate42 132, gate43 137, gate-dyn 76. Peak memory of one process 4.6 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9978, disc off centre 0.9856, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9978, disc off centre 0.9856, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 27e08062c41e289c, data/chart_map.png 35a820a578668504, data/chart_meta.json a3cd853e3c3fea67, data/conformal_data.js bf0c11cbdab99827, data/curve_data.js 5fc6394f99be0c35. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
