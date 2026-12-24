# A1-p0195: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0195 of A1-p0195, stratum A1, tau [1, 3, 4, 5, 1, 2]. x: position of vertex 4 (frame of A1-p0195: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0195.json --h 0.06`; builder commit b18097e98; spec sha256 80ac24db19f4b7c6. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 44400, E 133218, F 88812, chi -6, bad edges 0, components 1, links ok True; final mesh: V 83653, E 250977, F 167318, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 89 of 89 candidates equal | yes |
| M4 | equal where given | computed {'drop': 29, 'collision': 10, 'w_meets': 45, 'total': 84}; spec {'drop': 29, 'collision': 10, 'w_meets': 45, 'total': 84} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 5.41e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.27e-36; 13 vertex cycles, error 1.60e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference -9.95e-14; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2825 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7890, median 3.6e-06, max 4.6e-05, over 1e-3: 0; x: n 7890, median 3.8e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 220295, median 3.6e-06, max 6.4e-05; x: n 220295, median 3.9e-06, max 1.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.4e-05, 3.0e-05; max x 1.1e-05, 2.0e-05, 6.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8970; holes 0; 231 charts | yes |
| P1 | < 1e-30 | closing errors 6.41e-80, 3.01e-81, 3.69e-81, 6.53e-81, 5.14e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7866, disc off centre 0.8071, dynamical plane start 0.5469, off centre 0.9935 | **NO** |
| V2s start view | raw, no level | 1058 of 1059 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1189 of 1190 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.9e+00, over 1e-4: 3.49 %, over 1e-3: 1.27 %; cycle used for captures: max 7.9e+00, over 1e-4: 3.60 %, over 1e-3: 1.33 % | repair list |
| V3 | < 1e-12 | largest relative F 8.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3072073 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1347 conditioned points differ, 653 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1324 conditioned points differ, 676 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1340 conditioned points differ, 660 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1302 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 3 of 1325 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1346 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 1 of 1363 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1339 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 3 of 1349 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1331; G1s: 0 of 1332; left out: 16; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1304; G1s: 0 of 1304; left out: 20; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1309; G1s: 0 of 1310; left out: 31; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 113, 0 of 1554, 0 of 684; conditioned 0 of 116, 0 of 1558, 0 of 699 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 32663 | 8.7e-06 | 5.1e-03 | 1.0e+00 | 285 |
| 0.02 to 0.05 | 17368 | 8.3e-06 | 1.4e-04 | 3.4e-03 | 0 |
| 0.05 to 0.1 | 27325 | 5.1e-06 | 1.0e-04 | 6.1e-04 | 0 |
| 0.1 to 0.3 | 97578 | 5.7e-06 | 1.1e-04 | 3.5e-04 | 0 |
| 0.3 to 99 | 45102 | 7.5e-06 | 6.0e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.5e-08, 8.6e-01, 1.0e+00; after the root step 1.5e-17, 8.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 3831 chart 133 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.9e-02; vertex 28092 chart 96 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.1e-02; vertex 72740 chart 95 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.1e-02; vertex 76287 chart 197 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 2.4e-02; vertex 25871 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 1.6e-01; vertex 49944 chart 60 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.7e-02; vertex 41776 chart 26 settled 0 fails (v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.9e-02; vertex 27169 chart 78 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 3.2e-06; vertex 4262 chart 57 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 5.7e-04; vertex 14726 chart 83 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.9e-02; vertex 43740 chart 180 settled 0 fails (iii) exact 34 GPU 35 CPU 36 time 33 smallest gap 1.4e-01; vertex 49923 chart 60 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 36 time 600 smallest gap 1.8e-02; vertex 66908 chart 197 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 35 time 600 smallest gap 2.2e-02.

## Places

Sheets 3. Punctures: drop 29, collision 10, w_meets 45, total 84. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = -7.97437+0i: [2, 1]; y = 0.767686+0i: [2, 1]; y = 0.856546+0.111801i: [2, 1]; y = 0.856546-0.111801i: [2, 1]; y = -0.0249863+0.316702i: [2, 1]; y = -0.0249863-0.316702i: [2, 1]; y = 0.56367+0.414119i: [2, 1]; y = 0.56367-0.414119i: [2, 1]; y = 0.384137+0.783885i: [2, 1]; y = 0.384137-0.783885i: [2, 1]; y = -0.676026+2.04884i: [2, 1]; y = -0.676026-2.04884i: [2, 1].

Shortest distinct translation lengths: 2.95280, 3.63872, 3.73935, 3.81648, 4.01983, 4.16983, 4.40149, 4.54468, 4.79482, 4.80650, 4.86425, 4.94081, 5.03546, 5.06676, 5.17637, 5.18246, 5.43467, 5.57061, 5.62572, 5.65599.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2838528 | a9f4592b1fb68ea3 |
| data/chart_map.png | 95758 | 86ae51067c866ff9 |
| data/chart_meta.json | 80920 | 034a640d31ece4dd |
| data/conformal_data.js | 54495 | 0e9100fb43916e4f |
| data/curve_data.js | 9594 | 5b3d1e74978a14fd |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 45, mono 5, metric 22, group 172, charts 33, page 1, browser 431, gate 125, gate31 309, gate35 121, gate41 119, gate42 121, gate43 121, gate-dyn 89. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 29 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7866, disc off centre 0.8071, dynamical plane start 0.5469, off centre 0.9935; before: agreement: disc start 0.7866, disc off centre 0.8071, dynamical plane start 0.5469, off centre 0.9935.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin a9f4592b1fb68ea3, data/chart_map.png 86ae51067c866ff9, data/chart_meta.json 034a640d31ece4dd, data/conformal_data.js 0e9100fb43916e4f, data/curve_data.js 5b3d1e74978a14fd. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
