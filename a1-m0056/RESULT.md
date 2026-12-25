# A1-m0056: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 42, G1t seed 43; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0056 of A1-m0056, stratum A1, tau [5, 0, 2, 1, 2]. x: position of vertex 2 (frame of A1-m0056: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0056.json --h 0.06`; builder commit ; spec sha256 78d0fa0ccf9e60e1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 12044, E 36144, F 24096, chi -4, bad edges 0, components 1, links ok True; final mesh: V 34144, E 102444, F 68296, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18}; spec {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.78e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.10e-36; 9 vertex cycles, error 9.05e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -8.88e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8445 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8287, median 4.4e-06, max 9.8e-05, over 1e-3: 0; x: n 8287, median 4.0e-06, max 5.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 94962, median 4.4e-06, max 1.1e-04; x: n 94962, median 4.0e-06, max 8.4e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 2.9e-05; max x 1.0e-05, 1.7e-05, 3.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8385; holes 0; 61 charts | yes |
| P1 | < 1e-30 | closing errors 3.29e-81, 1.58e-80, 1.07e-80, 4.57e-79, 2.53e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1782 of 1782 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1771 of 1772 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.0e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 819529 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1976 conditioned points differ, 24 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1958 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 0 of 1977 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1956 settled points differ (in double: 1); conditioned (G1) points left out: 13; G1 on this seed: 2 of 1969 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1964 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1975 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1970; G1s: 0 of 1970; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1948; G1s: 2 of 1948; left out: 29; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1966; G1s: 1 of 1966; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3683 | 7.7e-06 | 1.1e-04 | 2.3e-02 | 30 |
| 0.02 to 0.05 | 6022 | 5.4e-06 | 5.6e-05 | 2.3e-02 | 9 |
| 0.05 to 0.1 | 5593 | 5.1e-06 | 5.2e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 22115 | 6.6e-06 | 6.9e-05 | 1.8e-04 | 0 |
| 0.3 to 99 | 57483 | 7.8e-06 | 5.6e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.6e-07, 5.5e-01, 9.6e-01; after the root step 1.7e-17, 5.5e-01, 9.6e-01.

G1, conditioned points that differ (all seeds): vertex 20890 chart 12 settled 0 fails (iii) exact 0 GPU 15 CPU 15 time 600 smallest gap nan; vertex 15831 chart 31 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 1296 chart 31 settled 1 fails () exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 1296 chart 31 settled 1 fails () exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 998 chart 11 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 15831 chart 31 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 4033 chart 10 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 14, collision 0, w_meets 4, total 18. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.980663+0.213553i: [2, 1, 1]; y = 0.980663-0.213553i: [2, 1, 1]; y = -0.0335202+0.297979i: [2, 1, 1]; y = -0.0335202-0.297979i: [2, 1, 1]; y = 0.372302+0.474215i: [2, 1, 1]; y = 0.372302-0.474215i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = 0.666667+0i: [4]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.27896, 3.31985, 3.38752, 3.71131, 3.93653, 3.93678, 3.95728, 4.04532, 4.24769, 4.28774, 4.39361, 4.50086, 4.58075, 4.72635, 4.77838, 4.80833, 4.85762, 4.99409, 5.00956, 5.49615.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 749568 | 2533986c23893d52 |
| data/chart_map.png | 22812 | 0e4802d00c465c1c |
| data/chart_meta.json | 25001 | 2f757dad56ad9d43 |
| data/conformal_data.js | 20246 | d7d43ca0cd85ca03 |
| data/curve_data.js | 3570 | 9975dbd381aec435 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 28, group 41, charts 6, page 0, browser 684, gate 109, gate31 103, gate35 110, gate41 106, gate42 110, gate43 122, gate-dyn 80. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.523398, -0.302184 of the disc, score 0.0000, 1 visible regions; 82 of 97 candidates admissible.

Puncture kinds: 13 honest, 1 with good reduction (D14).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 2533986c23893d52, data/chart_map.png 0e4802d00c465c1c, data/chart_meta.json 2f757dad56ad9d43, data/conformal_data.js d7d43ca0cd85ca03, data/curve_data.js 9975dbd381aec435. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 81 | {"map size": 1024, "last line": "A1-m0056 rc 0 wall 81 s {'spec': 0, 'cover': 4, 'mono': 1, 'metric': 28, 'group': 41, 'charts': 6, 'page': 0} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 1 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 8 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 86 | {"result": "A1-m0056 close-up places 18 largest 1.7e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 34144, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.1e-04', '0.0e+00', '9.1e-05', '1.0e-04', '1.6e-16', '0.0e+00', '1.7e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.308570155199049, "nearest": "D11 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 1.1204130705027045e-10, "marked": []}]} |
| v2 | 685 | {"V2": [1, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 8.983826764373663e-17, "V4 largest": 8.326672684688674e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 1.1204130705027045e-10, "marked": []}], "attracting cycles, second view": [{"period": 2, "multiplier": 0.00031213005336107525, "marked": []}]} |
| build | 741 | {"checks": "31, failed ['G1t seed 42', 'G1t seed 43'], failed and shown ['G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "0 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0", "G1 seed 31": "3 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 3", "G1 seed 35": "1 of 1976 conditioned points differ, 24 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1958 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 0 of 1977", "G1t seed 42": "1 of 1956 settled points differ (in double: 1); conditioned (G1) points left out: 13; G1 on this seed: 2 of 1969", "G1t seed 43": "1 of 1964 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 1 of 19 |
| points | 79 | {"points that differ": 5, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 5, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "compared": 11857, "wrong, drawn points": 0, "wrong per 1000": 0.0} |
| display | 1334 | {"start": [-0.5233978482121951, -0.30218388855858186], "score": 0, "kinds": "13 honest, 1 with good reduction (D14)", "V1_errors": 0, "V2_new": [1, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 533 | {"1280": {"seconds": 177.115, "ready": 144.824, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 355.071, "ready": 322.668, "still": true, "errors": [], "failed": [], "over": false}} |
