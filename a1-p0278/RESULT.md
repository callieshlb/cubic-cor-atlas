# A1-p0278: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0278 of A1-p0278, stratum A1, tau [1, 3, 4, 5, 6, 1, 3]. x: position of vertex 5 (P-frame of A1-p0278: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0278.json --h 0.06`; builder commit 009b74d74; spec sha256 0164ae84383e3ec3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 68565, E 205725, F 137150, chi -10, bad edges 0, components 1, links ok True; final mesh: V 117587, E 352791, F 235194, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 82 of 82 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 14, 'w_meets': 34, 'total': 76}; spec {'drop': 28, 'collision': 14, 'w_meets': 34, 'total': 76} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 4.33e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.26e-14; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.08e-35; 21 vertex cycles, error 3.46e-34 | yes |
| U4 | < 1e-8; 0; -10 | area difference 4.69e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.1437 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7806, median 3.7e-06, max 5.4e-05, over 1e-3: 0; x: n 7806, median 3.9e-06, max 6.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 308127, median 3.7e-06, max 7.5e-05; x: n 308127, median 3.9e-06, max 1.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.2e-05, 3.5e-05; max x 2.1e-05, 2.8e-05, 3.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8991; holes 0; 206 charts | yes |
| P1 | < 1e-30 | closing errors 1.22e-80, 2.52e-81, 2.87e-80, 6.23e-81, 3.01e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7899, disc off centre 0.8941, dynamical plane start 0.9996, off centre 0.9262 | **NO** |
| V2s start view | raw, no level | 1095 of 1097 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1377 of 1382 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 9.4e+04, over 1e-4: 1.94 %, over 1e-3: 0.89 %; cycle used for captures: max 9.4e+04, over 1e-4: 1.94 %, over 1e-3: 0.89 % | repair list |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2764248 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1443 conditioned points differ, 557 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1440 conditioned points differ, 560 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1384 conditioned points differ, 616 unconditioned; page data read in double: 10 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1416 settled points differ (in double: 1); conditioned (G1) points left out: 41; G1 on this seed: 4 of 1457 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1462 settled points differ (in double: 0); conditioned (G1) points left out: 42; G1 on this seed: 8 of 1504 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1405 settled points differ (in double: 1); conditioned (G1) points left out: 54; G1 on this seed: 6 of 1459 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1409; G1s: 0 of 1414; left out: 34; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1389; G1s: 0 of 1391; left out: 51; conditioned points where a change of 1e-14 changes the reference: 21 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1336; G1s: 0 of 1340; left out: 48; conditioned points where a change of 1e-14 changes the reference: 23 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 758, 0 of 55, 0 of 2001; conditioned 0 of 780, 6 of 66, 0 of 2003 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 31352 | 1.3e-05 | 7.0e-01 | 1.0e+00 | 363 |
| 0.02 to 0.05 | 16372 | 1.3e-05 | 7.2e-01 | 1.0e+00 | 634 |
| 0.05 to 0.1 | 21943 | 6.6e-06 | 7.0e-01 | 8.9e-01 | 382 |
| 0.1 to 0.3 | 96336 | 5.6e-06 | 2.3e-01 | 1.0e+00 | 1158 |
| 0.3 to 99 | 141895 | 6.8e-06 | 1.2e-04 | 9.5e-01 | 398 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.7e-08, 9.3e-01, 1.0e+00; after the root step 1.7e-17, 9.3e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 7929 chart 122 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.8e-02; vertex 106244 chart 31 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.9e-01; vertex 38600 chart 50 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.4e-01; vertex 37075 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 3.0e-01; vertex 37228 chart 8 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 71 smallest gap 3.0e-01; vertex 39375 chart 56 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 78 smallest gap 8.2e-02; vertex 77167 chart 204 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.6e-01; vertex 27313 chart 127 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.5e-01; vertex 8581 chart 53 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 40 smallest gap 2.0e-01; vertex 79119 chart 190 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 95 smallest gap 3.7e-01; vertex 105832 chart 63 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 3.7e-01; vertex 107777 chart 195 settled 0 fails (iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.6e-02; vertex 93071 chart 166 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 202 smallest gap 4.2e-01; vertex 73681 chart 88 settled 0 fails (iii, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 5.3e-01; vertex 37228 chart 8 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 71 smallest gap 3.0e-01; vertex 67060 chart 98 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 1.6e-01; vertex 40622 chart 126 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 8.5e-02; vertex 73808 chart 25 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.3e-01; vertex 69073 chart 168 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 7.0e-01; vertex 77751 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 99 smallest gap 3.2e-01; vertex 79871 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 252 smallest gap 2.5e-01; vertex 76037 chart 85 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.8e-01; vertex 81425 chart 57 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 248 smallest gap 1.9e-01; vertex 3668 chart 4 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 227 smallest gap 2.0e-01; vertex 39238 chart 50 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.3e-01; vertex 100662 chart 95 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 51 smallest gap 3.3e-01; vertex 32101 chart 14 settled 1 fails () exact 34 GPU 32 CPU 33 time 19 smallest gap 1.4e-01; vertex 97794 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 2.7e-01; vertex 8909 chart 62 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.2e-01; vertex 25575 chart 93 settled 0 fails (iii, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 8.0e-02; vertex 21199 chart 122 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 9.1e-02; vertex 8882 chart 123 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 62 smallest gap 3.7e-01; vertex 77167 chart 204 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.6e-01; vertex 93071 chart 166 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 202 smallest gap 4.2e-01; vertex 16164 chart 151 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 100 smallest gap 2.2e-01; vertex 79871 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 252 smallest gap 2.5e-01; vertex 59627 chart 107 settled 0 fails (v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.8e-02; vertex 775 chart 126 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 7.7e-02; vertex 109379 chart 25 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.2e-01; vertex 73681 chart 88 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 5.3e-01; vertex 50821 chart 40 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 53 smallest gap 3.7e-01; vertex 3668 chart 4 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 227 smallest gap 2.0e-01; vertex 102625 chart 110 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.5e-01.

## Places

Sheets 5. Punctures: drop 28, collision 14, w_meets 34, total 76. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -8.75162+0i: [2, 1, 1, 1]; y = -4.73155+0i: [2, 1, 1, 1]; y = 0.190977+0i: [2, 1, 1, 1]; y = 7.8239+0i: [2, 1, 1, 1]; y = 0.0938956+0.0590127i: [2, 1, 1, 1]; y = 0.0938956-0.0590127i: [2, 1, 1, 1]; y = 0.976708+0.25132i: [2, 1, 1, 1]; y = 0.976708-0.25132i: [2, 1, 1, 1]; y = -0.0703902+0.25391i: [2, 1, 1, 1]; y = -0.0703902-0.25391i: [2, 1, 1, 1]; y = 1.7228+0.267312i: [2, 1, 1, 1]; y = 1.7228-0.267312i: [2, 1, 1, 1]; y = 1.42096+0.406487i: [2, 1, 1, 1]; y = 1.42096-0.406487i: [2, 1, 1, 1]; y = 1.94018+0.848835i: [2, 1, 1, 1]; y = 1.94018-0.848835i: [2, 1, 1, 1]; y = 1+0i: [2, 2, 1]; y = inf: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.13551, 3.31500, 3.48305, 3.85730, 4.10992, 4.22656, 4.39388, 4.57303, 4.62401, 4.63116, 4.69735, 4.90841, 4.97817, 5.06621, 5.24658, 5.40039, 5.50363, 5.66613, 5.74567, 5.77998.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2531328 | 6bb7706e7a74c077 |
| data/chart_map.png | 89399 | cee2e7f57d2fa10b |
| data/chart_meta.json | 78480 | 875ebf647fec06f4 |
| data/conformal_data.js | 61663 | e44ea7b7751f8f0a |
| data/curve_data.js | 23832 | aaa63c16549ba552 |

Total 2.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 61, mono 7, metric 229, group 499, charts 83, page 1, browser 590, gate 155, gate31 142, gate35 145, gate41 126, gate42 128, gate43 134, gate-dyn 67. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 28 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7899, disc off centre 0.8941, dynamical plane start 0.9996, off centre 0.9262; before: agreement: disc start 0.7899, disc off centre 0.8941, dynamical plane start 0.9996, off centre 0.9262.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 6bb7706e7a74c077, data/chart_map.png cee2e7f57d2fa10b, data/chart_meta.json 875ebf647fec06f4, data/conformal_data.js e44ea7b7751f8f0a, data/curve_data.js aaa63c16549ba552. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
