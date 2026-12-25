# A1-m0021: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 42; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0021 of A1-m0021, stratum A1, tau [4, 1, 0, 2]. x: position of vertex 0 (frame of A1-m0021: vertices 2, 4, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0021.json --h 0.06`; builder commit 036240aa3; spec sha256 814ff31f1a81ded1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 14283, E 42867, F 28578, chi -6, bad edges 0, components 1, links ok True; final mesh: V 46742, E 140244, F 93496, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18}; spec {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18} | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 2.05e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.64e-36; 13 vertex cycles, error 1.61e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.42e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2846 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8597, median 3.8e-06, max 7.4e-05, over 1e-3: 0; x: n 8597, median 4.4e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 133846, median 3.8e-06, max 8.0e-05; x: n 133846, median 4.4e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.6e-05, 4.4e-05; max x 1.4e-05, 2.7e-05, 8.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8317; holes 0; 81 charts | yes |
| P1 | < 1e-30 | closing errors 3.46e-79, 6.98e-82, 2.07e-77, 2.29e-80, 1.7e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9972, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1768 of 1769 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1776 of 1776 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1081098 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1945 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 2 of 1970 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1933 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 1 of 1957 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1937 settled points differ (in double: 1); conditioned (G1) points left out: 23; G1 on this seed: 1 of 1960 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1941; G1s: 0 of 1942; left out: 19; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1936; G1s: 0 of 1936; left out: 20; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1929; G1s: 0 of 1929; left out: 24; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2016, 0 of 2025, 0 of 2025; conditioned 0 of 2016, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5048 | 5.0e-06 | 6.5e-02 | 9.9e-01 | 66 |
| 0.02 to 0.05 | 6573 | 5.4e-06 | 4.5e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 6448 | 5.6e-06 | 3.9e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 25639 | 5.5e-06 | 1.1e-04 | 2.3e-04 | 0 |
| 0.3 to 99 | 90061 | 5.4e-06 | 3.4e-05 | 1.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-06, 9.5e-01, 1.0e+00; after the root step 2.7e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 20723 chart 50 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 106 smallest gap 1.0e+00; vertex 21192 chart 37 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 150 smallest gap 1.0e+00; vertex 20291 chart 66 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 216 smallest gap 1.0e+00; vertex 20291 chart 66 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 216 smallest gap 1.0e+00; vertex 30826 chart 37 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 137 smallest gap 1.0e+00; vertex 12573 chart 63 settled 1 fails () exact 32 GPU 25 CPU 25 time 56 smallest gap 1.0e+00; vertex 12724 chart 73 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 233 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 14, collision 0, w_meets 4, total 18. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = -1.17458+0i: [2, 1]; y = -0.0541055+0i: [2, 1]; y = 0.834754+0.269901i: [2, 1]; y = 0.834754-0.269901i: [2, 1]; y = 0.427489+0.446151i: [2, 1]; y = 0.427489-0.446151i: [2, 1]; y = 1.33569+0.514505i: [2, 1]; y = 1.33569-0.514505i: [2, 1]; y = 0.893389+0.807247i: [2, 1]; y = 0.893389-0.807247i: [2, 1]; y = -1.37698+1.61582i: [2, 1]; y = -1.37698-1.61582i: [2, 1].

Shortest distinct translation lengths: 3.07386, 3.27133, 3.32744, 3.55187, 3.81839, 4.08208, 4.34781, 4.39821, 4.47468, 4.58683, 4.61777, 4.65001, 4.89815, 4.93415, 5.26896, 5.27081, 5.31946, 5.37153, 5.38558, 5.40971.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 995328 | 67be6b5f9743ad55 |
| data/chart_map.png | 25283 | b6c86428377e83dd |
| data/chart_meta.json | 33043 | 2fc6de92556194a0 |
| data/conformal_data.js | 24691 | 6ce53b8c3bbd268a |
| data/curve_data.js | 21235 | 275b61be3f89e2af |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 9, mono 1, metric 46, group 191, charts 10, page 1, browser 387, gate 109, gate31 240, gate35 250, gate41 238, gate42 222, gate43 220, gate-dyn 164. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.124634, 0.465141 of the disc, score 0.3506, 3 visible regions; 8 of 97 candidates admissible.

Puncture kinds: match not unique for y: 3 marks for 1 places; marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9972, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9972, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 67be6b5f9743ad55, data/chart_map.png b6c86428377e83dd, data/chart_meta.json 2fc6de92556194a0, data/conformal_data.js 6ce53b8c3bbd268a, data/curve_data.js 275b61be3f89e2af. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 258 | {"map size": 1024, "last line": "A1-m0021 rc 0 wall 258 s {'spec': 1, 'cover': 9, 'mono': 1, 'metric': 46, 'group': 191, 'charts': 10, 'page': 1} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 15 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"1": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 133 | {"result": "A1-m0021 close-up places 18 largest 5.0e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 46742, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.3e-04', '0.0e+00', '0.0e+00', '7.1e-05', '1.6e-16', '1.7e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.33093081775486677, "nearest": "D7 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 528 | {"V2": [0.9972283813747228, 0.9972283813747228, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.3272381702394773e-16, "V4 largest": 8.881784197001252e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 8.851143663751355e-07, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 1443 | {"checks": "31, failed ['G1t seed 42'], failed and shown ['G1', 'G1 seed 31']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "2 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 1", "G1 seed 31": "1 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 2", "G1 seed 35": "0 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1945 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 2 of 1970", "G1t seed 42": "1 of 1933 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 1 of 1957", "G1t seed 43": "0 of 1937 settled points differ (in double: 1); conditioned (G1) points left out: 2 |
| points | 144 | {"points that differ": 6, "wrong": 1, "by kind": {"right": 0, "wrong": 1, "mixed": 5, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 30826, "chart": 37, "seeds": [41], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.08908255", "2.05824454", "6.45551192"], "cause": null}], "wrong points without a known cause": [30826], "points gate": "stated, not stopping (orchestrator 2026-12-25 02:10Z, REGISTRATION Addendum 1)"} |
| display | 2285 | {"start": [0.12463425898196157, 0.46514138688437834], "score": 0.35055555555555556, "kinds": "match not unique for y: 3 marks for 1 places; marks left undecided", "V1_errors": 0, "V2_new": [0.9972283813747228, 0.9972283813747228, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 331 | {"1280": {"seconds": 135.373, "ready": 103.037, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 194.973, "ready": 162.458, "still": true, "errors": [], "failed": [], "over": false}} |
