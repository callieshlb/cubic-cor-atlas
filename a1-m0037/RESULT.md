# A1-m0037: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0037 of A1-m0037, stratum A1, tau [1, 5, 0, 0, 2]. x: position of vertex 2 (frame of A1-m0037: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0037.json --h 0.06`; builder commit 175f4a48f; spec sha256 a9f3f38a931c34d4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9884, E 29658, F 19772, chi -2, bad edges 0, components 1, links ok True; final mesh: V 23559, E 70683, F 47122, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 3, 'w_meets': 3, 'total': 18}; spec {'drop': 12, 'collision': 3, 'w_meets': 3, 'total': 18} | yes |
| U1 | < 1e-9 | 9.85e-13 (double), 3.97e-38 (160 bits) | yes |
| U2 | < 1e-8 | 2.49e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.73e-37; 7 vertex cycles, error 1.48e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1542 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8760, median 4.2e-06, max 7.4e-05, over 1e-3: 0; x: n 8760, median 4.1e-06, max 1.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 68756, median 4.2e-06, max 1.1e-04; x: n 68756, median 4.2e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 3.9e-05, 8.8e-05; max x 4.6e-05, 1.0e-04, 1.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8521; holes 0; 72 charts | yes |
| P1 | < 1e-30 | closing errors 2.59e-81, 4.46e-82, 6.44e-82, 9.5e-82, 1.3e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1736 of 1736 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1760 of 1761 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.5e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 947200 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1901 settled points differ (in double: 1); conditioned (G1) points left out: 46; G1 on this seed: 3 of 1947 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1903 settled points differ (in double: 1); conditioned (G1) points left out: 43; G1 on this seed: 4 of 1946 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1885 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 1 of 1933 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1916; G1s: 2 of 1916; left out: 35; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1911; G1s: 0 of 1911; left out: 40; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1906; G1s: 1 of 1906; left out: 40; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7607 | 5.5e-06 | 3.0e-05 | 5.8e-05 | 0 |
| 0.02 to 0.05 | 5941 | 4.6e-06 | 7.2e-05 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 7827 | 4.5e-06 | 1.1e-04 | 2.2e-04 | 0 |
| 0.1 to 0.3 | 23795 | 5.9e-06 | 6.6e-05 | 2.0e-04 | 0 |
| 0.3 to 99 | 23518 | 8.2e-06 | 5.1e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.3e-07, 4.1e-05, 2.9e-03; after the root step 1.4e-17, 9.1e-17, 1.5e-16.

G1, conditioned points that differ (all seeds): vertex 2569 chart 9 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 22617 chart 8 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 10306 chart 21 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 18463 chart 69 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 2569 chart 9 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 10306 chart 21 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 13863 chart 15 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 2569 chart 9 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 267 chart 22 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 13863 chart 15 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 2569 chart 9 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 19034 chart 42 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 8860 chart 61 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 267 chart 22 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 12, collision 3, w_meets 3, total 18. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 1.5+0i: [2, 1]; y = 1+0i: [2, 1]; y = 29.2916+0i: [2, 1]; y = 1.75956+0.0611226i: [2, 1]; y = 1.75956-0.0611226i: [2, 1]; y = 1.59465+0.365186i: [2, 1]; y = 1.59465-0.365186i: [2, 1].

Shortest distinct translation lengths: 2.19868, 2.42746, 3.07714, 3.28950, 3.39536, 3.54367, 3.81921, 4.01493, 4.12949, 4.39737, 4.65325, 4.76984, 4.85492, 4.98492, 5.21363, 5.23539, 5.48473, 5.52222, 5.63008, 5.63503.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 884736 | 81299a2f248eb029 |
| data/chart_map.png | 20667 | 2ba8b82d30910ab1 |
| data/chart_meta.json | 25396 | 7b8e14f0a22b77fd |
| data/conformal_data.js | 15166 | 2f1b77cef9b5c0b1 |
| data/curve_data.js | 1235 | b347f77abb286db3 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 4, mono 1, metric 5, group 11, charts 4, page 0, browser 748, gate 104, gate31 103, gate35 105, gate41 105, gate42 96, gate43 100, gate-dyn 71. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.604368, 0.000000 of the disc, score 0.0000, 1 visible regions; 71 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 81299a2f248eb029, data/chart_map.png 2ba8b82d30910ab1, data/chart_meta.json 7b8e14f0a22b77fd, data/conformal_data.js 2f1b77cef9b5c0b1, data/curve_data.js b347f77abb286db3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 26 | {"map size": 1024, "last line": "A1-m0037 rc 0 wall 26 s {'spec': 1, 'cover': 4, 'mono': 1, 'metric': 5, 'group': 11, 'charts': 4, 'page': 0} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 103 | {"result": "A1-m0037 close-up places 18 largest 1.3e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 5 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 23559, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.2e-04', '0.0e+00', '1.9e-04', '7.7e-05', '0.0e+00', '1.6e-16', '1.6e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.2186024445302253, "nearest": "D10 drop", "level": 0.15, "fits": true, "cycles": [{"period": 3, "multiplier": 0.000909551638717684, "marked": []}]} |
| v2 | 749 | {"V2": [0.9994456762749445, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 8.505018313007302e-17, "V4 largest": 9.992007221626409e-16, "attracting cycles, start view": [{"period": 3, "multiplier": 0.000909551638717684, "marked": []}], "attracting cycles, second view": [{"period": 2, "multiplier": 3.257725026836866e-05, "marked": []}]} |
| build | 684 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "4 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 4", "G1 seed 31": "1 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 1", "G1 seed 35": "1 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 1", "G1t seed 41": "1 of 1901 settled points differ (in double: 1); conditioned (G1) points left out: 46; G1 on this seed: 3 of 1947", "G1t seed 42": "1 of 1903 settled points differ (in double: 1); conditioned (G1) points left out: 43; G1 on this seed: 4 of 1946", "G1t seed 43": "0 of 1885 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 1 |
| points | 73 | {"points that differ": 8, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 8, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 1443 | {"start": [-0.6043677771171636, 7.401370637543354e-17], "score": 0, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 563 | {"1280": {"seconds": 177.909, "ready": 145.609, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 384.441, "ready": 352, "still": true, "errors": [], "failed": [], "over": false}} |
