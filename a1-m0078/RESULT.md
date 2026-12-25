# A1-m0078: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0078 of A1-m0078, stratum A1, tau [6, 0, 1, 6, 0, 2]. x: position of vertex 2 (frame of A1-m0078: vertices 4, 6, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0078.json --h 0.06`; builder commit db1596233; spec sha256 cdcb9b37d95ba037. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 12450, E 37362, F 24908, chi -4, bad edges 0, components 1, links ok True; final mesh: V 31385, E 94167, F 62778, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 20 of 20 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16}; spec {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.21e-40 (160 bits) | yes |
| U2 | < 1e-8 | 9.59e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.88e-37; 9 vertex cycles, error 3.32e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference -7.11e-15; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9098 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7613, median 4.3e-06, max 7.8e-05, over 1e-3: 0; x: n 7613, median 4.1e-06, max 4.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 79377, median 4.3e-06, max 1.1e-04; x: n 79377, median 4.1e-06, max 6.9e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.8e-06, 1.7e-05, 8.1e-05; max x 1.0e-05, 1.8e-05, 5.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8584; holes 0; 82 charts | yes |
| P1 | < 1e-30 | closing errors 3.92e-80, 1.09e-78, 2.67e-78, 7.38e-79, 6.03e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1791 of 1791 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1777 of 1777 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1083579 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1951 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1969 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1966 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1979 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1964 settled points differ (in double: 1); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1976 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1963; G1s: 1 of 1963; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1973; G1s: 1 of 1973; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1960; G1s: 0 of 1960; left out: 17; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5369 | 1.2e-05 | 8.1e-05 | 1.4e-04 | 0 |
| 0.02 to 0.05 | 5185 | 1.2e-05 | 8.6e-05 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 4205 | 1.1e-05 | 2.0e-04 | 6.2e-04 | 0 |
| 0.1 to 0.3 | 19812 | 7.0e-06 | 1.6e-04 | 5.3e-04 | 0 |
| 0.3 to 99 | 44736 | 7.3e-06 | 6.8e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-06, 2.3e-04, 1.3e-01; after the root step 3.0e-17, 9.7e-17, 2.1e-16.

G1, conditioned points that differ (all seeds): vertex 11993 chart 21 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 10439 chart 23 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 22718 chart 31 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 3, total 16. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -1.87079+0i: [2, 1]; y = -0.212522+0i: [2, 1]; y = 0.236924+0i: [2, 1]; y = 0.878784+0i: [2, 1]; y = 0.925626+0.17704i: [2, 1]; y = 0.925626-0.17704i: [2, 1]; y = -0.145119+0.262668i: [2, 1]; y = -0.145119-0.262668i: [2, 1]; y = 1.2033+0.955057i: [2, 1]; y = 1.2033-0.955057i: [2, 1].

Shortest distinct translation lengths: 2.90932, 2.92209, 3.17896, 3.37901, 3.54986, 3.64500, 3.67397, 3.78408, 4.25012, 4.59612, 4.61690, 4.69902, 4.70456, 4.79073, 4.81316, 4.84690, 5.05740, 5.29925, 5.35800, 5.53394.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1007616 | e3e5c9ba433afdf7 |
| data/chart_map.png | 22487 | 13c66857e64919b1 |
| data/chart_meta.json | 31335 | 2f4824d7dda504bb |
| data/conformal_data.js | 19733 | 69a58dae448c9c5b |
| data/curve_data.js | 2408 | 223c70737e7ca1ba |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 13, group 38, charts 6, page 1, browser 851, gate 123, gate31 115, gate35 117, gate41 115, gate42 115, gate43 115, gate-dyn 77. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.044837, 0.167332 of the disc, score 0.0000, 1 visible regions; 69 of 97 candidates admissible.

Puncture kinds: 11 honest, 1 with good reduction (D12).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e3e5c9ba433afdf7, data/chart_map.png 13c66857e64919b1, data/chart_meta.json 2f4824d7dda504bb, data/conformal_data.js 69a58dae448c9c5b, data/curve_data.js 223c70737e7ca1ba. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 65 | {"map size": 1024, "last line": "A1-m0078 rc 0 wall 65 s {'spec': 0, 'cover': 6, 'mono': 1, 'metric': 13, 'group': 38, 'charts': 6, 'page': 1} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 116 | {"result": "A1-m0078 close-up places 16 largest 1.6e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 31385, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['5.2e-04', '6.2e-04', '7.3e-05', '9.1e-05', '0.0e+00', '0.0e+00', '1.6e-16', '4.5e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.5655755785933783, "nearest": "D8 drop", "level": 0.15, "fits": true, "cycles": [{"period": 3, "multiplier": 0.9248905568035429, "marked": []}]} |
| v2 | 1 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.316378755593385e-16, "V4 largest": 8.326672684688674e-16, "attracting cycles, start view": [{"period": 3, "multiplier": 0.9248905568035429, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.8667295873063627, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 1", "G1 seed 31": "1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0", "G1 seed 35": "1 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1951 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1969", "G1t seed 42": "0 of 1966 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1979", "G1t seed 43": "0 of 1964 settled points differ (in double: 1); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1976", "GD": "dynamical  |
| points | 74 | {"points that differ": 3, "wrong": 1, "by kind": {"right": 0, "wrong": 1, "mixed": 2, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 10439, "chart": 23, "seeds": [31], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.996845092], "fixed": ["0.996845092", "1.00320699", "32.5536669", "34.5440345"], "cause": null}], "wrong points without a known cause": [10439], "points gate": "stated, not stopping (the owner, 2026-12-24 22:05Z)"} |
| display | 1378 | {"start": [0.044836558128951196, 0.16733231297376125], "score": 0, "kinds": "11 honest, 1 with good reduction (D12)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 582 | {"1280": {"seconds": 185.228, "ready": 152.889, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 396.098, "ready": 363.699, "still": true, "errors": [], "failed": [], "over": false}} |
