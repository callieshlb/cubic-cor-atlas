# A1-p0192: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0192 of A1-p0192, stratum A1, tau [1, 3, 4, 5, 0, 4]. x: position of vertex 3 (frame of A1-p0192: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0192.json --h 0.06`; builder commit 009b74d74; repaired copy (REGISTRATION.md, Addendum 19), its stages run again on 24 and 25 December 2026; spec sha256 795b2e5fa74037a3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 73325, E 220005, F 146670, chi -10, bad edges 0, components 1, links ok True; final mesh: V 103612, E 310866, F 207244, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 92 of 92 candidates equal | yes |
| M4 | equal where given | computed {'drop': 27, 'collision': 10, 'w_meets': 47, 'total': 84}; spec {'drop': 27, 'collision': 10, 'w_meets': 47, 'total': 84} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 3.54e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.85e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.76e-35; 20 vertex cycles, error 2.56e-33 | yes |
| U4 | < 1e-8; 0; -10 | area difference 1.79e-10; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.3642 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8052, median 4.0e-06, max 7.4e-05, over 1e-3: 0; x: n 8052, median 4.1e-06, max 3.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 275394, median 4.0e-06, max 8.7e-05; x: n 275394, median 4.1e-06, max 3.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.8e-05, 4.2e-05; max x 7.6e-05, 1.4e-04, 3.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8854; holes 0; 148 charts | yes |
| P1 | < 1e-30 | closing errors 6.5e-81, 1.48e-79, 4.51e-80, 1.48e-81, 5.07e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7544, disc off centre 0.8304, dynamical plane start 0.9996, off centre 0.8390 | **NO** |
| V2s start view | raw, no level | 986 of 986 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1250 of 1251 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.1e+01, over 1e-4: 5.27 %, over 1e-3: 2.33 %; cycle used for captures: max 2.1e+01, over 1e-4: 5.54 %, over 1e-3: 2.33 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2022195 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1276 conditioned points differ, 724 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1246 conditioned points differ, 754 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1262 conditioned points differ, 738 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1273 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 3 of 1302 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1233 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 4 of 1253 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1246 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1264 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1253; G1s: 2 of 1254; left out: 23; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1226; G1s: 2 of 1227; left out: 20; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1244; G1s: 0 of 1244; left out: 18; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 7, 0 of 336, 0 of 1180; conditioned 10 of 36, 0 of 344, 0 of 1204 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 37119 | 8.8e-06 | 2.0e-04 | 1.6e-01 | 140 |
| 0.02 to 0.05 | 20758 | 9.0e-06 | 2.1e-04 | 4.4e-03 | 0 |
| 0.05 to 0.1 | 19223 | 9.8e-06 | 2.6e-04 | 4.2e-03 | 0 |
| 0.1 to 0.3 | 73427 | 9.3e-06 | 2.0e-04 | 1.2e-03 | 0 |
| 0.3 to 99 | 124596 | 6.4e-06 | 3.8e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 7.7e-01, 9.9e-01; after the root step 2.6e-17, 7.6e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 20522 chart 28 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap 9.3e-03; vertex 36706 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 34 time 600 smallest gap 7.5e-07; vertex 36943 chart 9 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 7 smallest gap 1.3e-10; vertex 73053 chart 111 settled 0 fails (v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.1e-01; vertex 36867 chart 9 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.5e-09; vertex 50829 chart 123 settled 0 fails (v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.4e-06; vertex 37049 chart 9 settled 1 fails () exact 13 GPU 0 CPU 0 time 600 smallest gap 9.1e-13; vertex 79347 chart 63 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 35 smallest gap 1.0e-01; vertex 74536 chart 127 settled 0 fails (iii) exact 36 GPU 33 CPU 32 time 142 smallest gap 2.3e-02; vertex 36810 chart 9 settled 0 fails (iii, iv) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.8e-08; vertex 36852 chart 9 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.3e-09; vertex 59323 chart 71 settled 0 fails (iii) exact 36 GPU 32 CPU 36 time 27 smallest gap 3.7e-01; vertex 36697 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.4e-07; vertex 82414 chart 91 settled 0 fails (iii) exact 35 GPU 32 CPU 33 time 48 smallest gap 9.0e-02; vertex 95728 chart 55 settled 0 fails (iii) exact 35 GPU 32 CPU 32 time 48 smallest gap 1.3e-01; vertex 9791 chart 123 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.6e-03; vertex 36117 chart 24 settled 0 fails (iii) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.8e-05; vertex 50838 chart 123 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 2.4e-06; vertex 73207 chart 70 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 35 time 600 smallest gap 3.1e-01; vertex 89100 chart 114 settled 0 fails (iii) exact 36 GPU 35 CPU 32 time 41 smallest gap 3.9e-01; vertex 98279 chart 117 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 36 time 144 smallest gap 4.6e-02.

## Places

Sheets 5. Punctures: drop 27, collision 10, w_meets 47, total 84. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1]; y = -3.83217+0i: [2, 1, 1, 1]; y = -1.65417+0i: [2, 1, 1, 1]; y = -0.902355+0i: [2, 1, 1, 1]; y = -0.242501+0i: [2, 1, 1, 1]; y = 0.601342+0i: [2, 1, 1, 1]; y = 1.0745+0i: [2, 1, 1, 1]; y = 1.11055+0i: [2, 1, 1, 1]; y = 2.65936+0i: [2, 1, 1, 1]; y = -0.0295388+0.235513i: [2, 1, 1, 1]; y = -0.0295388-0.235513i: [2, 1, 1, 1]; y = -0.0261523+0.277628i: [2, 1, 1, 1]; y = -0.0261523-0.277628i: [2, 1, 1, 1]; y = 1.48682+0.579302i: [2, 1, 1, 1]; y = 1.48682-0.579302i: [2, 1, 1, 1]; y = 0.786499+0.884253i: [2, 1, 1, 1]; y = 0.786499-0.884253i: [2, 1, 1, 1]; y = -1.85217+0.982971i: [2, 1, 1, 1]; y = -1.85217-0.982971i: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.39841, 3.53902, 3.65249, 3.77462, 3.90731, 3.97225, 3.99805, 4.02221, 4.24303, 4.44797, 4.47927, 4.66507, 4.71748, 4.76331, 4.88483, 5.00869, 5.33845, 5.45966, 5.50074, 5.59543.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1818624 | a9d545e9abfbf7b2 |
| data/chart_map.png | 76146 | 82c185e7cb6bf5cd |
| data/chart_meta.json | 61465 | d0afa73c898ecf20 |
| data/conformal_data.js | 63539 | 473bc29dfb6f72b9 |
| data/curve_data.js | 14970 | ca7b4a03001f3092 |
| data/display.js | 1359 | 489abee7c9b55a89 |

Total 2.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 73, mono 18, metric 169, group 492, charts 47, page 1, browser 625, gate 227, gate31 247, gate35 230, gate41 209, gate42 196, gate43 203, gate-dyn 155. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 27 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7544, disc off centre 0.8304, dynamical plane start 0.9996, off centre 0.8390; before: agreement: disc start 0.7544, disc off centre 0.8304, dynamical plane start 0.9996, off centre 0.8390.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin a9d545e9abfbf7b2, data/chart_map.png 82c185e7cb6bf5cd, data/chart_meta.json d0afa73c898ecf20, data/conformal_data.js 473bc29dfb6f72b9, data/curve_data.js ca7b4a03001f3092. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
