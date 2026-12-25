# A1-m0097: page for the genus 5 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0097 of A1-m0097, stratum A1, tau [1, 2, 0, 6, 0, 1]. x: position of vertex 2 (frame of A1-m0097: vertices 5, 4, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0097.json --h 0.06`; builder commit ; spec sha256 4d733ffcf6a25aa5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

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
| C1 | none; none; medians < 1e-4 | y: n 7964, median 3.8e-06, max 3.8e-05, over 1e-3: 0; x: n 7964, median 3.9e-06, max 5.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 141793, median 3.8e-06, max 5.1e-05; x: n 141793, median 3.9e-06, max 5.5e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 8.8e-06, 1.1e-05, 1.1e-05; max x 1.4e-05, 1.5e-05, 3.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8765; holes 0; 95 charts | yes |
| P1 | < 1e-30 | closing errors 1.85e-77, 1.95e-77, 1.87e-77, 4.56e-76, 2.61e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1787 of 1787 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1271010 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1988 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1967 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1978 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1974 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 0 of 1990 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1972; G1s: 1 of 1973; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1980; G1s: 2 of 1980; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1971; G1s: 1 of 1972; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 1698, 0 of 2025; conditioned 0 of 2025, 6 of 1715, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3222 | 7.8e-06 | 1.0e+00 | 1.0e+00 | 393 |
| 0.02 to 0.05 | 6293 | 7.7e-06 | 1.0e+00 | 1.0e+00 | 1223 |
| 0.05 to 0.1 | 5756 | 5.7e-06 | 1.0e+00 | 1.0e+00 | 495 |
| 0.1 to 0.3 | 19828 | 5.6e-06 | 1.0e+00 | 1.0e+00 | 605 |
| 0.3 to 99 | 106633 | 6.9e-06 | 5.8e-05 | 9.2e-03 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.0e-07, 9.5e-01, 9.9e-01; after the root step 2.3e-17, 9.5e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 10005 chart 90 settled 1 fails () exact 0 GPU 17 CPU 0 time 600 smallest gap nan; vertex 10023 chart 90 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 10031 chart 90 settled 1 fails () exact 5 GPU 3 CPU 0 time 600 smallest gap nan; vertex 26187 chart 86 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 10, collision 2, w_meets 4, total 16. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 1.89196+0i: [2, 1, 1]; y = 2.09419+0i: [2, 1, 1]; y = 0.805163+0.093936i: [2, 1, 1]; y = 0.805163-0.093936i: [2, 1, 1]; y = 1.08877+0.858551i: [2, 1, 1]; y = 1.08877-0.858551i: [2, 1, 1]; y = 1.613+4.65533i: [2, 1, 1]; y = 1.613-4.65533i: [2, 1, 1]; y = 2+0i: [2, 1, 1]; y = 1.5+0i: [4]; y = 1+0i: [2, 1, 1]; y = inf: [2, 2].

Shortest distinct translation lengths: 3.65275, 3.98091, 4.14061, 4.14763, 4.20995, 4.22847, 4.25197, 4.31338, 4.45890, 4.51795, 4.80689, 4.84200, 4.87422, 4.95518, 5.20367, 5.21943, 5.24458, 5.25025, 5.28584, 5.47525.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1167360 | daf543743169a6fd |
| data/chart_map.png | 27404 | 6c69d7cd11240177 |
| data/chart_meta.json | 39616 | 81d7badf07e3d7ea |
| data/conformal_data.js | 29197 | 1a5f36ec7cde9446 |
| data/curve_data.js | 37053 | 2fc62bed78620066 |

Total 1.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 22, group 421, charts 15, page 1, browser 1038, gate 146, gate31 151, gate35 169, gate41 153, gate42 142, gate43 149, gate-dyn 95. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.302184, -0.523398 of the disc, score 0.0000, 1 visible regions; 72 of 97 candidates admissible.

Puncture kinds: 8 honest, 2 with good reduction (D5, D1).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin daf543743169a6fd, data/chart_map.png 6c69d7cd11240177, data/chart_meta.json 81d7badf07e3d7ea, data/conformal_data.js 1a5f36ec7cde9446, data/curve_data.js 2fc62bed78620066. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 468 | {"map size": 1024, "last line": "A1-m0097 rc 0 wall 468 s {'spec': 1, 'cover': 7, 'mono': 1, 'metric': 22, 'group': 421, 'charts': 15, 'page': 1} peak GB 4.2", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 24 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 130 | {"result": "A1-m0097 close-up places 16 largest 8.3e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 53302, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.1e-04', '1.3e-04', '5.6e-05', '1.3e-04', '1.6e-16', '0.0e+00', '0.0e+00', '1.1e-04']"} |
| opening | 3 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.34891541298852446, "nearest": "D1 drop", "level": 0.15, "fits": true, "cycles": [{"period": 3, "multiplier": 0.012443112748522224, "marked": []}]} |
| v2 | 1039 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.137251054524292e-16, "V4 largest": 9.43689570931383e-16, "attracting cycles, start view": [{"period": 3, "multiplier": 0.012443112748522224, "marked": []}], "attracting cycles, second view": [{"period": 3, "multiplier": 0.2256112058515625, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 1004 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0", "G1 seed 31": "2 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 1", "G1 seed 35": "1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0", "G1t seed 41": "0 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1988", "G1t seed 42": "0 of 1967 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1978", "G1t seed 43": "0 of 1974 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 0 of 1990", "GD": "dynamical  |
| points | 127 | {"points that differ": 4, "wrong": 1, "by kind": {"right": 0, "wrong": 1, "mixed": 1, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [{"vertex": 10031, "chart": 90, "seeds": [31], "shown": 3, "exact": 5, "how": "cycle", "multipliers": [1.50673765, 0.24651432], "fixed": ["1.29778708", "1.75176839", "1.75795695", "518289.37"], "cause": null}], "wrong points without a known cause": [10031], "compared": 11910, "wrong, drawn points": 1, "wrong per 1000": 0.08396305625524769} |
| display | 1758 | {"start": [0.30218388855858186, -0.5233978482121951], "score": 0, "kinds": "8 honest, 2 with good reduction (D5, D1)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 546 | {"1280": {"seconds": 167.926, "ready": 135.609, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 377.832, "ready": 345.398, "still": true, "errors": [], "failed": [], "over": false}} |
