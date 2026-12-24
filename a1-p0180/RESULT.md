# A1-p0180: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0180 of A1-p0180, stratum A1, tau [1, 3, 4, 2, 5, 1]. x: position of vertex 4 (frame of A1-p0180: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0180.json --h 0.06`; builder commit b18097e98; spec sha256 815ee1bc10e1d461. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 59242, E 177756, F 118504, chi -10, bad edges 0, components 1, links ok True; final mesh: V 95260, E 285810, F 190540, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 86 of 86 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 10, 'w_meets': 44, 'total': 78}; spec {'drop': 24, 'collision': 10, 'w_meets': 44, 'total': 78} | yes |
| U1 | < 1e-9 | 1.33e-14 (double), 2.81e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.98e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.33e-35; 23 vertex cycles, error 1.96e-33 | yes |
| U4 | < 1e-8; 0; -10 | area difference -1.18e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.9267 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8117, median 3.7e-06, max 4.4e-05, over 1e-3: 0; x: n 8117, median 4.2e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 257100, median 3.8e-06, max 8.9e-05; x: n 257100, median 4.1e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 5.2e-05, 5.7e-05; max x 3.6e-05, 1.1e-04, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8936; holes 0; 175 charts | yes |
| P1 | < 1e-30 | closing errors 9.74e-81, 2.82e-80, 1.05e-80, 2.49e-80, 5.38e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8476, disc off centre 0.7705, dynamical plane start 1.0000, off centre 0.8915 | **NO** |
| V2s start view | raw, no level | 1247 of 1252 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1038 of 1040 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.3e+00, over 1e-4: 4.55 %, over 1e-3: 1.88 %; cycle used for captures: max 8.5e+00, over 1e-4: 4.49 %, over 1e-3: 2.05 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2364502 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1311 conditioned points differ, 689 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1361 conditioned points differ, 639 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1345 conditioned points differ, 655 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1328 settled points differ (in double: 3); conditioned (G1) points left out: 20; G1 on this seed: 5 of 1348 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 7 of 1370 settled points differ (in double: 7); conditioned (G1) points left out: 8; G1 on this seed: 7 of 1378 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 4 of 1318 settled points differ (in double: 4); conditioned (G1) points left out: 11; G1 on this seed: 5 of 1329 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1296; G1s: 3 of 1297; left out: 15; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1345; G1s: 4 of 1347; left out: 16; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1322; G1s: 3 of 1322; left out: 23; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1667, 0 of 1569, 0 of 737; conditioned 0 of 1684, 0 of 1578, 0 of 741 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 33493 | 6.8e-06 | 3.4e-04 | 3.3e-03 | 0 |
| 0.02 to 0.05 | 17408 | 6.8e-06 | 2.0e-04 | 5.8e-04 | 0 |
| 0.05 to 0.1 | 18952 | 7.6e-06 | 1.7e-04 | 4.9e-04 | 0 |
| 0.1 to 0.3 | 66057 | 8.2e-06 | 1.3e-04 | 6.6e-04 | 0 |
| 0.3 to 99 | 120934 | 6.2e-06 | 3.9e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 9.6e-01, 1.0e+00; after the root step 2.0e-17, 9.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 43387 chart 133 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 3.9e-03; vertex 58999 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 1.7e-07; vertex 58957 chart 44 settled 1 fails () exact 2 GPU 36 CPU 36 time 600 smallest gap 4.8e-07; vertex 59137 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.8e-09; vertex 77168 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 1.7e-03; vertex 58837 chart 44 settled 1 fails () exact 0 GPU 14 CPU 14 time 600 smallest gap 2.9e-05; vertex 59152 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 9.8e-10; vertex 59019 chart 10 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 6.1e-08; vertex 59087 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 7.7e-09; vertex 70060 chart 55 settled 0 fails (iii, v) exact 0 GPU 34 CPU 36 time 600 smallest gap 2.0e-01; vertex 58918 chart 10 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 3.7e-06; vertex 88975 chart 57 settled 1 fails () exact 36 GPU 33 CPU 36 time 23 smallest gap 7.6e-03; vertex 59114 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.8e-09; vertex 77168 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 1.7e-03; vertex 38549 chart 7 settled 0 fails (iii, iv) exact 36 GPU 35 CPU 34 time 118 smallest gap 1.8e-01; vertex 59031 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 6.1e-08; vertex 59003 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 1.7e-07; vertex 59148 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 9.8e-10; vertex 59016 chart 10 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 1.7e-07; vertex 58918 chart 10 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 3.7e-06; vertex 59141 chart 10 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.8e-09; vertex 59118 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.8e-09; vertex 59058 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.2e-08; vertex 59161 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 9.8e-10; vertex 59196 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 3.5e-10; vertex 58999 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 1.7e-07; vertex 24667 chart 154 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 54 smallest gap 1.8e-01; vertex 59224 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 1.2e-10; vertex 58998 chart 44 settled 1 fails () exact 0 GPU 32 CPU 32 time 600 smallest gap 1.7e-07; vertex 59056 chart 44 settled 1 fails () exact 2 GPU 32 CPU 32 time 600 smallest gap 2.2e-08.

## Places

Sheets 4. Punctures: drop 24, collision 10, w_meets 44, total 78. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = -7.15602+0i: [2, 1, 1]; y = -0.669298+0i: [2, 1, 1]; y = 0.0558558+0i: [2, 1, 1]; y = 0.858771+0i: [2, 1, 1]; y = 1.65406+0i: [2, 1, 1]; y = -0.942708+0.170556i: [2, 1, 1]; y = -0.942708-0.170556i: [2, 1, 1]; y = 0.549848+0.281833i: [2, 1, 1]; y = 0.549848-0.281833i: [2, 1, 1]; y = 1.35497+0.331971i: [2, 1, 1]; y = 1.35497-0.331971i: [2, 1, 1]; y = 1.52651+0.865301i: [2, 1, 1]; y = 1.52651-0.865301i: [2, 1, 1]; y = 1.73058+1.94557i: [2, 1, 1]; y = 1.73058-1.94557i: [2, 1, 1]; y = 0.909118+2.73723i: [2, 1, 1]; y = 0.909118-2.73723i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 2.98534, 3.45539, 4.16054, 4.31559, 4.37214, 4.43984, 4.53346, 4.66950, 4.71936, 4.97472, 4.98995, 5.04651, 5.08806, 5.13588, 5.21536, 5.23790, 5.25363, 5.52696, 5.54806, 5.58912.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2150400 | 5f9cdf6d54cd916a |
| data/chart_map.png | 81828 | d0c373d77d6ef1fa |
| data/chart_meta.json | 68513 | e37baa7d2cc556d5 |
| data/conformal_data.js | 61098 | 4f57729ba425f0ab |
| data/curve_data.js | 5692 | 9bf9b08d994466be |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 48, mono 5, metric 37, group 414, charts 33, page 1, browser 442, gate 121, gate31 126, gate35 263, gate41 159, gate42 122, gate43 120, gate-dyn 742. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8476, disc off centre 0.7705, dynamical plane start 1.0000, off centre 0.8915; before: agreement: disc start 0.8476, disc off centre 0.7705, dynamical plane start 1.0000, off centre 0.8915.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 5f9cdf6d54cd916a, data/chart_map.png d0c373d77d6ef1fa, data/chart_meta.json e37baa7d2cc556d5, data/conformal_data.js 4f57729ba425f0ab, data/curve_data.js 9bf9b08d994466be. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
