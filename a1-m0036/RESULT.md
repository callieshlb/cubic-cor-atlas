# A1-m0036: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; FAILED and shown: G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0036 of A1-m0036, stratum A1, tau [5, 0, 1, 0, 2]. x: position of vertex 2 (frame of A1-m0036: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0036.json --h 0.06`; builder commit 175f4a48f; spec sha256 e97625b66ff91493. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 11570, E 34716, F 23144, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26716, E 80154, F 53436, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 18 of 18 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16}; spec {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 4.71e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.97e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.90e-36; 5 vertex cycles, error 3.48e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -4.33e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2049 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8077, median 4.6e-06, max 1.1e-04, over 1e-3: 0; x: n 8077, median 4.7e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 72051, median 4.5e-06, max 1.2e-04; x: n 72051, median 4.6e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 3.6e-05, 1.1e-04; max x 1.2e-04, 1.5e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8494; holes 0; 57 charts | yes |
| P1 | < 1e-30 | closing errors 6.14e-81, 6.47e-81, 7.32e-80, 4.1e-80, 2.32e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1762 of 1763 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1763 of 1763 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 758099 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1916 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 0 of 1954 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1932 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 0 of 1962 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1932 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 0 of 1959 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1933; G1s: 0 of 1933; left out: 31; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1929; G1s: 0 of 1929; left out: 33; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1926; G1s: 0 of 1926; left out: 36; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 8375 | 2.1e-05 | 2.0e-04 | 2.5e-04 | 0 |
| 0.02 to 0.05 | 5170 | 7.4e-06 | 1.9e-04 | 2.9e-04 | 0 |
| 0.05 to 0.1 | 7502 | 5.9e-06 | 2.0e-04 | 5.1e-04 | 0 |
| 0.1 to 0.3 | 28754 | 6.6e-06 | 1.3e-04 | 4.6e-04 | 0 |
| 0.3 to 99 | 22195 | 1.0e-05 | 8.1e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.0e-07, 6.6e-05, 1.9e-03; after the root step 2.4e-17, 8.7e-17, 1.8e-16.

G1, conditioned points that differ (all seeds): vertex 15313 chart 48 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 3, total 16. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = -8.76463+0i: [2, 1]; y = -2.41581+0i: [2, 1]; y = 11.2415+0i: [2, 1]; y = 1.08582+0.16261i: [2, 1]; y = 1.08582-0.16261i: [2, 1]; y = 0.38365+0.559344i: [2, 1]; y = 0.38365-0.559344i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 1.90230, 2.51367, 2.64158, 2.96221, 3.54678, 3.61921, 3.69250, 3.80460, 4.04044, 4.56789, 4.77631, 4.79315, 4.95056, 4.95077, 5.02734, 5.13437, 5.25873, 5.40515, 5.44905, 5.50407.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 700416 | 75eaa2dd8203010b |
| data/chart_map.png | 19352 | 50c5d11efd184f47 |
| data/chart_meta.json | 22281 | 133f24264b089a55 |
| data/conformal_data.js | 14566 | d2e9c2a505fd277f |
| data/curve_data.js | 1484 | b0f6335ba0c3f244 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 14, group 10, charts 4, page 0, browser 610, gate 84, gate31 82, gate35 86, gate41 83, gate42 81, gate43 83, gate-dyn 57. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.167332, 0.044837 of the disc, score 0.0000, 1 visible regions; 74 of 97 candidates admissible.

Puncture kinds: 11 honest, 1 with good reduction (D1).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 75eaa2dd8203010b, data/chart_map.png 50c5d11efd184f47, data/chart_meta.json 133f24264b089a55, data/conformal_data.js d2e9c2a505fd277f, data/curve_data.js b0f6335ba0c3f244. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 36 | {"map size": 1024, "last line": "A1-m0036 rc 0 wall 36 s {'spec': 1, 'cover': 6, 'mono': 1, 'metric': 14, 'group': 10, 'charts': 4, 'page': 0} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 83 | {"result": "A1-m0036 close-up places 16 largest 9.6e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 5 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 26716, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['5.1e-04', '0.0e+00', '2.4e-04', '8.6e-05', '0.0e+00', '1.6e-16', '4.6e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [[1, [{"period": 1, "multiplier": 0.9945616258054555, "marked": []}]]], "point": [0.12249575484481004, 0.12249575484481003], "candidate": 2, "distance": 0.3492737252016269, "nearest": "D2 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.01040520312370028, "marked": []}]} |
| v2 | 611 | {"V2": [0.9994456762749445, 0.9994456762749445, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.12249575484481004, 0.12249575484481003], "V3 largest": 1.1587058106597067e-16, "V4 largest": 8.326672684688674e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.01040520312370028, "marked": []}], "attracting cycles, second view": []} |
| build | 557 | {"checks": "31, failed [], failed and shown ['G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "0 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 0", "G1 seed 31": "0 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 0", "G1 seed 35": "1 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1916 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 0 of 1954", "G1t seed 42": "0 of 1932 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 0 of 1962", "G1t seed 43": "0 of 1932 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 0 of 1959", "GD": "dynamical pane against the exa |
| points | 44 | {"points that differ": 1, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 1204 | {"start": [-0.16733231297376122, 0.044836558128951244], "score": 0, "kinds": "11 honest, 1 with good reduction (D1)", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9994456762749445, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 437 | {"1280": {"seconds": 140.524, "ready": 108.223, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 296.233, "ready": 263.808, "still": true, "errors": [], "failed": [], "over": false}} |
