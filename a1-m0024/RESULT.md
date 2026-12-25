# A1-m0024: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0024 of A1-m0024, stratum A1, tau [1, 2, 0, 4]. x: position of vertex 0 (frame of A1-m0024: vertices 1, 4, 2 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0024.json --h 0.06`; builder commit db1596233; spec sha256 a4a1ff52635d8f5a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 14283, E 42867, F 28578, chi -6, bad edges 0, components 1, links ok True; final mesh: V 46742, E 140244, F 93496, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18}; spec {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18} | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 2.05e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.64e-36; 13 vertex cycles, error 1.61e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.42e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2846 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8397, median 3.9e-06, max 9.0e-05, over 1e-3: 0; x: n 8397, median 4.5e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 130115, median 3.9e-06, max 9.0e-05; x: n 130115, median 4.5e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 1.8e-05, 4.2e-05; max x 2.5e-05, 4.7e-05, 7.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8497; holes 0; 71 charts | yes |
| P1 | < 1e-30 | closing errors 3.44e-79, 4.02e-81, 6.88e-78, 6.55e-80, 3.39e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9728, disc off centre 0.9773, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1654 of 1655 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1700 of 1700 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.1e-03, over 1e-4: 0.11 %, over 1e-3: 0.06 %; cycle used for captures: max 3.1e-03, over 1e-4: 0.11 %, over 1e-3: 0.06 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 954112 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1865 conditioned points differ, 135 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1857 conditioned points differ, 143 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1845 conditioned points differ, 155 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1833 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1841 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1862 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1868 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1846 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 1 of 1853 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1858; G1s: 0 of 1858; left out: 7; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1850; G1s: 0 of 1850; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1838; G1s: 0 of 1838; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2018, 0 of 1975, 0 of 2014; conditioned 0 of 2022, 0 of 1977, 0 of 2014 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5223 | 3.7e-06 | 8.9e-01 | 9.8e-01 | 195 |
| 0.02 to 0.05 | 6503 | 4.1e-06 | 1.7e-05 | 4.7e-05 | 0 |
| 0.05 to 0.1 | 6307 | 4.3e-06 | 2.3e-05 | 7.2e-05 | 0 |
| 0.1 to 0.3 | 25572 | 5.1e-06 | 7.2e-05 | 2.8e-04 | 0 |
| 0.3 to 99 | 86429 | 5.9e-06 | 4.0e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 9.5e-01, 1.0e+00; after the root step 2.6e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 31961 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 39 smallest gap 3.7e-01; vertex 23440 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 6.3e-01; vertex 29063 chart 23 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 50 smallest gap 6.3e-01; vertex 36223 chart 59 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 60 smallest gap 2.2e-01; vertex 36223 chart 59 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 60 smallest gap 2.2e-01; vertex 29063 chart 23 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 50 smallest gap 6.3e-01.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 5, total 18. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = -1.17458+0i: [2, 1]; y = -0.0541055+0i: [2, 1]; y = 0.834754+0.269901i: [2, 1]; y = 0.834754-0.269901i: [2, 1]; y = 0.427489+0.446151i: [2, 1]; y = 0.427489-0.446151i: [2, 1]; y = 1.33569+0.514505i: [2, 1]; y = 1.33569-0.514505i: [2, 1]; y = 0.893389+0.807247i: [2, 1]; y = 0.893389-0.807247i: [2, 1]; y = -1.37698+1.61582i: [2, 1]; y = -1.37698-1.61582i: [2, 1].

Shortest distinct translation lengths: 3.07386, 3.27133, 3.32744, 3.55187, 3.81839, 4.08208, 4.34781, 4.39821, 4.47468, 4.58683, 4.61777, 4.65001, 4.89815, 4.93415, 5.26896, 5.27081, 5.31946, 5.37153, 5.38558, 5.40971.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 884736 | 7566b1f985d0b83a |
| data/chart_map.png | 24280 | 200815c646970c12 |
| data/chart_meta.json | 30185 | 53a4e63bbc9d1234 |
| data/conformal_data.js | 24529 | 3748b5ddb9014d13 |
| data/curve_data.js | 14395 | 03577d69d17f79dc |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 7, mono 1, metric 38, group 130, charts 7, page 0, browser 300, gate 102, gate31 92, gate35 96, gate41 87, gate42 89, gate43 85, gate-dyn 57. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.124634, -0.465141 of the disc, score 0.5203, 10 visible regions; 51 of 97 candidates admissible.

Puncture kinds: match not unique for infinity: 3 marks for 1 places; marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9728, disc off centre 0.9773, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9728, disc off centre 0.9773, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 7566b1f985d0b83a, data/chart_map.png 200815c646970c12, data/chart_meta.json 53a4e63bbc9d1234, data/conformal_data.js 3748b5ddb9014d13, data/curve_data.js 03577d69d17f79dc. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 184 | {"map size": 1024, "last line": "A1-m0024 rc 0 wall 184 s {'spec': 0, 'cover': 7, 'mono': 1, 'metric': 38, 'group': 130, 'charts': 7, 'page': 0} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 11 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2, "1": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 1 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 64 | {"result": "A1-m0024 close-up places 18 largest 9.6e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 46742, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.8e-04', '0.0e+00', '0.0e+00', '8.0e-05', '1.6e-16', '1.7e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.33093081775486677, "nearest": "D6 drop", "level": 0.15, "fits": true, "cycles": [{"period": 3, "multiplier": 2.1648443113695405e-179, "marked": [0, 1, 2]}]} |
| v2 | 58 | {"V2": [0.9728381374722838, 0.9772727272727273, 0.9995659722222222, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.1019489265771758e-16, "V4 largest": 7.355227538141662e-16, "attracting cycles, start view": [{"period": 3, "multiplier": 2.1648443113695405e-179, "marked": [0, 1, 2]}], "attracting cycles, second view": [{"period": 3, "multiplier": 6.3739782705351e-180, "marked": [0, 1, 2]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 1.1e-03, over 1e-4: 0.11 %, over 1e-3: 0.06 %; cycle used for captures: max 3.1e-03, over 1e-4: 0.11 %, over 1e-3: 0.06 %", "G1": "2 of 1865 conditioned points differ, 135 unconditioned; page data read in double: 2", "G1 seed 31": "1 of 1857 conditioned points differ, 143 unconditioned; page data read in double: 1", "G1 seed 35": "2 of 1845 conditioned points differ, 155 unconditioned; page data read in double: 2", "G1t seed 41": "0 of 1833 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1841", "G1t seed 42": "0 of 1862 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1868", "G1t seed 43": "0 of 1846 settled points differ (in double: 0); conditioned (G1) points left out: |
| points | 66 | {"points that differ": 4, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 4, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 562 | {"start": [-0.12463425898196152, -0.46514138688437834], "score": 0.5202777777777778, "kinds": "match not unique for infinity: 3 marks for 1 places; marks left undecided", "V1_errors": 0, "V2_new": [0.9728381374722838, 0.9772727272727273, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 263 | {"1280": {"seconds": 107.973, "ready": 75.635, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 154.754, "ready": 122.26, "still": true, "errors": [], "failed": [], "over": false}} |
