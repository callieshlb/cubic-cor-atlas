# A1-m0098: page for the genus 5 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0098 of A1-m0098, stratum A1, tau [6, 0, 2, 0, 1, 2]. x: position of vertex 1 (frame of A1-m0098: vertices 4, 5, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0098.json --h 0.06`; builder commit ; spec sha256 eac0fe2b5f027427. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 14908, E 44748, F 29832, chi -8, bad edges 0, components 1, links ok True; final mesh: V 53302, E 159930, F 106620, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 2, 'w_meets': 4, 'total': 16}; spec {'drop': 10, 'collision': 2, 'w_meets': 4, 'total': 16} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 1.64e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.56e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.28e-36; 18 vertex cycles, error 1.62e-33 | yes |
| U4 | < 1e-8; 0; -8 | area difference 1.08e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8461 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8425, median 3.9e-06, max 3.8e-05, over 1e-3: 0; x: n 8425, median 3.8e-06, max 5.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 151125, median 3.9e-06, max 4.4e-05; x: n 151125, median 3.9e-06, max 6.6e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.0e-05, 1.3e-05; max x 1.1e-05, 1.6e-05, 3.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8545; holes 0; 97 charts | yes |
| P1 | < 1e-30 | closing errors 2.8e-79, 9.99e-80, 7.03e-80, 1.65e-77, 8.46e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1791 of 1791 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1790 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1294212 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 2 of 1988 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 1 of 1987 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1975 settled points differ (in double: 1); conditioned (G1) points left out: 8; G1 on this seed: 2 of 1983 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1976; G1s: 1 of 1976; left out: 7; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1985; G1s: 1 of 1985; left out: 5; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1971; G1s: 2 of 1971; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3381 | 4.6e-06 | 8.9e-01 | 8.9e-01 | 75 |
| 0.02 to 0.05 | 6201 | 4.5e-06 | 8.9e-01 | 1.0e+00 | 375 |
| 0.05 to 0.1 | 5805 | 4.5e-06 | 4.4e-02 | 2.6e-01 | 107 |
| 0.1 to 0.3 | 21634 | 5.1e-06 | 5.1e-05 | 4.2e-04 | 0 |
| 0.3 to 99 | 114041 | 6.7e-06 | 4.0e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.3e-07, 8.0e-01, 9.2e-01; after the root step 1.8e-17, 8.0e-01, 9.2e-01.

G1, conditioned points that differ (all seeds): vertex 13207 chart 39 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 13260 chart 39 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 13214 chart 39 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 13257 chart 39 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 13157 chart 39 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 13311 chart 39 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 10521 chart 49 settled 1 fails () exact 3 GPU 9 CPU 3 time 600 smallest gap nan; vertex 19480 chart 68 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 13243 chart 39 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 10, collision 2, w_meets 4, total 16. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 1.89196+0i: [2, 1, 1]; y = 2.09419+0i: [2, 1, 1]; y = 0.805163+0.093936i: [2, 1, 1]; y = 0.805163-0.093936i: [2, 1, 1]; y = 1.08877+0.858551i: [2, 1, 1]; y = 1.08877-0.858551i: [2, 1, 1]; y = 1.613+4.65533i: [2, 1, 1]; y = 1.613-4.65533i: [2, 1, 1]; y = 2+0i: [2, 1, 1]; y = 1.5+0i: [4]; y = 1+0i: [2, 1, 1]; y = inf: [2, 2].

Shortest distinct translation lengths: 3.65275, 3.98091, 4.14061, 4.14763, 4.20995, 4.22847, 4.25197, 4.31338, 4.45890, 4.51795, 4.80689, 4.84200, 4.87422, 4.95518, 5.20367, 5.21943, 5.24458, 5.25025, 5.28584, 5.47525.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1191936 | 13ccc76abf5692b7 |
| data/chart_map.png | 27662 | 726d299a72a8eeee |
| data/chart_meta.json | 40568 | 6e0b362bc4f36da7 |
| data/conformal_data.js | 29145 | 435dc1a33080a200 |
| data/curve_data.js | 18218 | af501049fcd51eca |

Total 1.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 10, mono 1, metric 19, group 453, charts 13, page 1, browser 651, gate 119, gate31 105, gate35 106, gate41 104, gate42 107, gate43 103, gate-dyn 83. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.302184, -0.523398 of the disc, score 0.0000, 1 visible regions; 78 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 13ccc76abf5692b7, data/chart_map.png 726d299a72a8eeee, data/chart_meta.json 6e0b362bc4f36da7, data/conformal_data.js 435dc1a33080a200, data/curve_data.js af501049fcd51eca. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 498 | {"map size": 1024, "last line": "A1-m0098 rc 0 wall 498 s {'spec': 1, 'cover': 10, 'mono': 1, 'metric': 19, 'group': 453, 'charts': 13, 'page': 1} peak GB 4.2", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 1 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 18 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 91 | {"result": "A1-m0098 close-up places 16 largest 4.9e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 3 | {"step limit of the page": "1e-8", "vertices": 53302, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.2e-04', '6.5e-05', '9.1e-05', '1.2e-04', '0.0e+00', '1.6e-16', '0.0e+00', '1.1e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.34891541298852446, "nearest": "D1 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 1.2220158272317036e-07, "marked": []}]} |
| v2 | 652 | {"V2": [1, 0.9994456762749445, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.26663254152367e-16, "V4 largest": 8.049116928532385e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 1.2220158272317036e-07, "marked": []}], "attracting cycles, second view": [{"period": 2, "multiplier": 0.00938333318493374, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 726 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 1", "G1 seed 31": "1 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0", "G1 seed 35": "2 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 0", "G1t seed 41": "1 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 2 of 1988", "G1t seed 42": "1 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 1 of 1987", "G1t seed 43": "2 of 1975 settled points differ (in double: 1); conditioned (G1) points left out: 8; G1 o |
| points | 75 | {"points that differ": 9, "wrong": 8, "by kind": {"right": 0, "wrong": 8, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 13207, "chart": 39, "seeds": [32], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [], "fixed": ["0.998294611", "1.00170852", "423.390564", "424.883701"], "cause": null}, {"vertex": 13260, "chart": 39, "seeds": [31], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.999353799], "fixed": ["0.999353799", "1.00064843", "593.490271", "595.242335"], "cause": null}, {"vertex": 13214, "chart": 39, "seeds": [35], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [], "fixed": ["0.999100062", "1.00090515", "426.752317", "427.150676"], "cause": null}, {"vertex": 13257, "chart": 39, "seeds": [35], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.998373073], "fixed": ["0.998373073", "1.00162693", "595.671914", "595.70 |
| display | 1144 | {"start": [0.30218388855858186, -0.5233978482121951], "score": 0, "kinds": "10 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [1, 0.9994456762749445, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 465 | {"1280": {"seconds": 148.352, "ready": 116.05, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 316.317, "ready": 283.909, "still": true, "errors": [], "failed": [], "over": false}} |
