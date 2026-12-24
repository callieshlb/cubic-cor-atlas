# A1-m0065: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0065 of A1-m0065, stratum A1, tau [1, 5, 1, 0, 2]. x: position of vertex 2 (frame of A1-m0065: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0065.json --h 0.06`; builder commit ; spec sha256 9f37227fbeb69500. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 13148, E 39456, F 26304, chi -4, bad edges 0, components 1, links ok True; final mesh: V 36233, E 108711, F 72474, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20}; spec {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.12e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.21e-37; 9 vertex cycles, error 1.59e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference -2.27e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0203 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7400, median 4.3e-06, max 8.2e-05, over 1e-3: 0; x: n 7400, median 4.3e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 89519, median 4.2e-06, max 8.2e-05; x: n 89519, median 4.3e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 1.3e-05; max x 1.7e-05, 2.9e-05, 6.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8453; holes 0; 76 charts | yes |
| P1 | < 1e-30 | closing errors 6.54e-81, 4.74e-81, 7.94e-82, 1.3e-81, 1.02e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1744 of 1744 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1761 of 1762 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1010516 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1916 settled points differ (in double: 1); conditioned (G1) points left out: 38; G1 on this seed: 1 of 1954 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1921 settled points differ (in double: 2); conditioned (G1) points left out: 28; G1 on this seed: 2 of 1949 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1924 settled points differ (in double: 0); conditioned (G1) points left out: 31; G1 on this seed: 1 of 1955 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1914; G1s: 0 of 1914; left out: 37; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1929; G1s: 2 of 1929; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1923; G1s: 2 of 1923; left out: 37; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5190 | 6.0e-06 | 4.0e-05 | 1.0e-04 | 0 |
| 0.02 to 0.05 | 6420 | 5.3e-06 | 3.3e-05 | 1.6e-04 | 0 |
| 0.05 to 0.1 | 6380 | 5.4e-06 | 5.0e-05 | 8.4e-05 | 0 |
| 0.1 to 0.3 | 27081 | 5.7e-06 | 8.5e-05 | 1.9e-04 | 0 |
| 0.3 to 99 | 44381 | 7.6e-06 | 5.5e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.7e-07, 2.7e-05, 1.1e-03; after the root step 1.9e-17, 8.9e-17, 6.9e-08.

G1, conditioned points that differ (all seeds): vertex 34453 chart 38 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 2485 chart 51 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 1418 chart 8 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 30836 chart 26 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 14161 chart 18 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 4567 chart 73 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 31542 chart 11 settled 0 fails (iii) exact 0 GPU 25 CPU 0 time 600 smallest gap nan; vertex 28528 chart 68 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 1418 chart 8 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 34453 chart 38 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 19806 chart 11 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 12, collision 0, w_meets 8, total 20. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2]; y = 0.490489+0i: [2, 1, 1]; y = 0.51868+0i: [2, 1, 1]; y = 0.973989+0.18911i: [2, 1, 1]; y = 0.973989-0.18911i: [2, 1, 1]; y = 0.0441048+0.18954i: [2, 1, 1]; y = 0.0441048-0.18954i: [2, 1, 1]; y = 0.477321+0.397302i: [2, 1, 1]; y = 0.477321-0.397302i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = 0.5+0i: [2, 1, 1].

Shortest distinct translation lengths: 2.86350, 3.34874, 3.45797, 3.55285, 3.55407, 3.57699, 3.80285, 3.98911, 4.06344, 4.22940, 4.47458, 4.64931, 4.66033, 4.70859, 4.74016, 4.84285, 4.84893, 4.87710, 5.45086, 5.59710.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 933888 | 5b7ff49544ac0b86 |
| data/chart_map.png | 23576 | 3c19b6d2c1e5d558 |
| data/chart_meta.json | 30710 | 29aa5eaae7faa0fd |
| data/conformal_data.js | 20963 | 9f1642c1653621ab |
| data/curve_data.js | 1379 | d3497021585db99b |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 27, group 38, charts 6, page 0, browser 827, gate 120, gate31 131, gate35 119, gate41 117, gate42 117, gate43 104, gate-dyn 61. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.182184, 0.679921 of the disc, score 0.0000, 1 visible regions; 68 of 97 candidates admissible.

Puncture kinds: 9 honest, 3 with good reduction (D9, D10, D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 5b7ff49544ac0b86, data/chart_map.png 3c19b6d2c1e5d558, data/chart_meta.json 29aa5eaae7faa0fd, data/conformal_data.js 9f1642c1653621ab, data/curve_data.js d3497021585db99b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 78 | {"map size": 1024, "last line": "A1-m0065 rc 0 wall 78 s {'spec': 0, 'cover': 5, 'mono': 1, 'metric': 27, 'group': 38, 'charts': 6, 'page': 0} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 97 | {"result": "A1-m0065 close-up places 20 largest 1.4e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 20, with a result 20, no point kept 0"} |
| whole | 7 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 36233, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.8e-04', '0.0e+00', '1.6e-04', '7.8e-05', '0.0e+00', '1.6e-16', '1.9e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.46479389047161174, "nearest": "D7 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.3835397735241413, "marked": []}]} |
| v2 | 828 | {"V2": [1, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 8.4309759216491e-17, "V4 largest": 8.604228440844963e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.3835397735241413, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.029280162508478987, "marked": []}]} |
| build | 769 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42'], failed and shown ['G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "0 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 0", "G1 seed 31": "3 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 3", "G1 seed 35": "4 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 3", "G1t seed 41": "1 of 1916 settled points differ (in double: 1); conditioned (G1) points left out: 38; G1 on this seed: 1 of 1954", "G1t seed 42": "2 of 1921 settled points differ (in double: 2); conditioned (G1) points left out: 28; G1 on this seed: 2 of 1949", "G1t seed 43": "0 of 1924 settled points differ (in double: 0); conditioned (G1) points left out: 31; G1 on this seed: 1 of 19 |
| points | 82 | {"points that differ": 9, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 7, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": []} |
| display | 1426 | {"start": [-0.18218417625318953, 0.6799206021119865], "score": 0, "kinds": "9 honest, 3 with good reduction (D9, D10, D11)", "V1_errors": 0, "V2_new": [1, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 575 | {"1280": {"seconds": 180.889, "ready": 148.56, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 393.328, "ready": 360.893, "still": true, "errors": [], "failed": [], "over": false}} |
