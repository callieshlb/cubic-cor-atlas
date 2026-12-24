# A1-m0055: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0055 of A1-m0055, stratum A1, tau [1, 5, 2, 0, 2]. x: position of vertex 2 (frame of A1-m0055: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0055.json --h 0.06`; builder commit ; spec sha256 e91abba66caab3b4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 14502, E 43524, F 29016, chi -6, bad edges 0, components 1, links ok True; final mesh: V 42866, E 128616, F 85744, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18}; spec {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.21e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.49e-37; 15 vertex cycles, error 7.84e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.71e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4520 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8419, median 4.1e-06, max 6.6e-05, over 1e-3: 0; x: n 8419, median 4.0e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 119985, median 4.1e-06, max 8.0e-05; x: n 119985, median 4.1e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.3e-05, 5.0e-05; max x 2.3e-05, 4.8e-05, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8373; holes 0; 70 charts | yes |
| P1 | < 1e-30 | closing errors 2.57e-81, 1.27e-80, 5.25e-81, 1.33e-81, 2.62e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1772 of 1772 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1761 of 1761 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.3e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 939893 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1972 conditioned points differ, 28 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1942 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 0 of 1964 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1929 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 0 of 1957 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1944 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1969 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1951; G1s: 0 of 1951; left out: 26; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1934; G1s: 0 of 1934; left out: 28; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1942; G1s: 0 of 1942; left out: 30; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4428 | 9.1e-06 | 5.7e-05 | 1.0e-04 | 0 |
| 0.02 to 0.05 | 7389 | 4.4e-06 | 4.2e-05 | 8.6e-05 | 0 |
| 0.05 to 0.1 | 6408 | 4.3e-06 | 4.4e-05 | 1.5e-04 | 0 |
| 0.1 to 0.3 | 18032 | 6.2e-06 | 8.8e-05 | 2.0e-04 | 0 |
| 0.3 to 99 | 83658 | 6.4e-06 | 3.8e-05 | 9.2e-05 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.4e-07, 2.9e-02, 1.0e+00; after the root step 1.6e-17, 9.9e-17, 3.7e-12.

G1, conditioned points that differ (all seeds): vertex 39648 chart 30 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 30399 chart 34 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 18737 chart 15 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 12, collision 1, w_meets 5, total 18. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0.666667+0i: [2, 1, 1]; y = -0.0433928+0i: [2, 1, 1]; y = 0.0555497+0i: [2, 1, 1]; y = 0.570558+0.039522i: [2, 1, 1]; y = 0.570558-0.039522i: [2, 1, 1]; y = 0.569627+0.105754i: [2, 1, 1]; y = 0.569627-0.105754i: [2, 1, 1]; y = 0.885881+0.187638i: [2, 1, 1]; y = 0.885881-0.187638i: [2, 1, 1]; y = 1+0i: [2, 2]; y = inf: [4].

Shortest distinct translation lengths: 2.42316, 3.86230, 3.89071, 3.95636, 4.00149, 4.02251, 4.05193, 4.08797, 4.29065, 4.54417, 4.77878, 4.97929, 5.12589, 5.13589, 5.25181, 5.33539, 5.34841, 5.41183, 5.43926, 5.51087.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 860160 | 454200ce7ad6c34c |
| data/chart_map.png | 24832 | 12bdd97a5ec7c2b8 |
| data/chart_meta.json | 29072 | 1010c89ef5618984 |
| data/conformal_data.js | 24671 | 28e62aea8e94883f |
| data/curve_data.js | 1158 | 0d163f02dcf83a4e |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 8, mono 1, metric 39, group 217, charts 8, page 1, browser 790, gate 121, gate31 127, gate35 114, gate41 116, gate42 119, gate43 124, gate-dyn 76. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.124634, 0.465141 of the disc, score 0.0000, 1 visible regions; 79 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 454200ce7ad6c34c, data/chart_map.png 12bdd97a5ec7c2b8, data/chart_meta.json 1010c89ef5618984, data/conformal_data.js 28e62aea8e94883f, data/curve_data.js 0d163f02dcf83a4e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 274 | {"map size": 1024, "last line": "A1-m0055 rc 0 wall 274 s {'spec': 1, 'cover': 8, 'mono': 1, 'metric': 39, 'group': 217, 'charts': 8, 'page': 1} peak GB 2.0", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 99 | {"result": "A1-m0055 close-up places 18 largest 9.0e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 10 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 42866, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.1e-04', '0.0e+00', '2.0e-04', '6.6e-05', '1.6e-16', '0.0e+00', '1.4e-04']"} |
| opening | 3 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.30860815343883774, "nearest": "D12 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 2.728897954783607e-06, "marked": []}]} |
| v2 | 791 | {"V2": [1, 0.9994456762749445, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.2180404223761534e-16, "V4 largest": 1.27675647831893e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 2.728897954783607e-06, "marked": []}], "attracting cycles, second view": [{"period": 6, "multiplier": 0.015527947949180665, "marked": []}]} |
| build | 797 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1', 'G1 seed 31']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 1", "G1 seed 31": "1 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 1", "G1 seed 35": "0 of 1972 conditioned points differ, 28 unconditioned; page data read in double: 0", "G1t seed 41": "0 of 1942 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 0 of 1964", "G1t seed 42": "0 of 1929 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 0 of 1957", "G1t seed 43": "1 of 1944 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1969", "GD": "dynamical p |
| points | 63 | {"points that differ": 3, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 3, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 1306 | {"start": [0.12463425898196157, 0.46514138688437834], "score": 0, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [1, 0.9994456762749445, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 434 | {"1280": {"seconds": 142.364, "ready": 110.035, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 290.917, "ready": 258.517, "still": true, "errors": [], "failed": [], "over": false}} |
