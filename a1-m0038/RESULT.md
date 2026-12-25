# A1-m0038: page for the genus 7 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0038 of A1-m0038, stratum A1, tau [5, 0, 0, 1, 2]. x: position of vertex 2 (frame of A1-m0038: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0038.json --h 0.06`; builder commit db1596233; spec sha256 849ca570a2d760b8. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 47400, E 142236, F 94824, chi -12, bad edges 0, components 1, links ok True; final mesh: V 90792, E 272412, F 181608, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 56 of 56 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 0, 'w_meets': 14, 'total': 40}; spec {'drop': 26, 'collision': 0, 'w_meets': 14, 'total': 40} | yes |
| U1 | < 1e-9 | 1.36e-12 (double), 4.22e-38 (160 bits) | yes |
| U2 | < 1e-8 | 8.53e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.70e-37; 25 vertex cycles, error 7.53e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.84e-14; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1485 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8017, median 3.8e-06, max 9.2e-05, over 1e-3: 0; x: n 8017, median 4.0e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 242167, median 3.8e-06, max 1.3e-04; x: n 242167, median 4.0e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.9e-05, 5.4e-05; max x 1.7e-05, 5.6e-05, 1.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8646; holes 0; 155 charts | yes |
| P1 | < 1e-30 | closing errors 4.61e-80, 6.07e-80, 1.1e-80, 3.99e-80, 4.18e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1770 of 1771 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1757 of 1759 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2056870 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1948 conditioned points differ, 52 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1916 settled points differ (in double: 1); conditioned (G1) points left out: 44; G1 on this seed: 3 of 1960 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1905 settled points differ (in double: 3); conditioned (G1) points left out: 39; G1 on this seed: 2 of 1944 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1896 settled points differ (in double: 0); conditioned (G1) points left out: 51; G1 on this seed: 2 of 1947 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1901; G1s: 1 of 1901; left out: 47; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1911; G1s: 1 of 1911; left out: 42; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1917; G1s: 0 of 1917; left out: 39; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 0, 0 of 2025, 0 of 2025; conditioned 6 of 7, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18257 | 6.5e-06 | 4.1e-05 | 6.5e-05 | 0 |
| 0.02 to 0.05 | 13647 | 7.0e-06 | 4.5e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 11203 | 8.6e-06 | 8.3e-05 | 3.0e-04 | 0 |
| 0.1 to 0.3 | 46416 | 8.3e-06 | 1.8e-04 | 4.3e-04 | 0 |
| 0.3 to 99 | 152454 | 6.3e-06 | 5.1e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.0e-07, 9.2e-06, 8.0e-03; after the root step 1.4e-17, 7.7e-17, 1.2e-16.

G1, conditioned points that differ (all seeds): vertex 73532 chart 63 settled 0 fails (iii) exact 0 GPU 21 CPU 0 time 600 smallest gap nan; vertex 6599 chart 68 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 79719 chart 2 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 38071 chart 27 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 58795 chart 110 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 62153 chart 39 settled 1 fails () exact 0 GPU 20 CPU 0 time 600 smallest gap nan; vertex 78410 chart 70 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 55192 chart 28 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 55774 chart 43 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 77768 chart 140 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 87074 chart 111 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan.

## Places

Sheets 5. Punctures: drop 26, collision 0, w_meets 14, total 40. 0/0 places: 20. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = 0.835923+0i: [2, 1, 1, 1]; y = 1.37899+0i: [2, 1, 1, 1]; y = -0.872135+0.0585962i: [2, 1, 1, 1]; y = -0.872135-0.0585962i: [2, 1, 1, 1]; y = 0.531091+0.0809072i: [2, 1, 1, 1]; y = 0.531091-0.0809072i: [2, 1, 1, 1]; y = 0.378403+0.378094i: [2, 1, 1, 1]; y = 0.378403-0.378094i: [2, 1, 1, 1]; y = 1.28668+0.429488i: [2, 1, 1, 1]; y = 1.28668-0.429488i: [2, 1, 1, 1]; y = 0.645957+0.477942i: [2, 1, 1, 1]; y = 0.645957-0.477942i: [2, 1, 1, 1]; y = 0.765024+0.509791i: [2, 1, 1, 1]; y = 0.765024-0.509791i: [2, 1, 1, 1]; y = 1.50436+0.568922i: [2, 1, 1, 1]; y = 1.50436-0.568922i: [2, 1, 1, 1]; y = 1.33368+0.572076i: [2, 1, 1, 1]; y = 1.33368-0.572076i: [2, 1, 1, 1]; y = -1.18052+1.36122i: [2, 1, 1, 1]; y = -1.18052-1.36122i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1].

Shortest distinct translation lengths: 4.19870, 4.61956, 4.71979, 4.72001, 4.78365, 4.87864, 4.96679, 5.02040, 5.04599, 5.09359, 5.43668, 5.66284, 5.83571, 5.86939, 5.90754, 5.94720.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1904640 | 74e25c32e9b54dbe |
| data/chart_map.png | 33230 | 025426e14932505c |
| data/chart_meta.json | 62834 | acdb67941f275204 |
| data/conformal_data.js | 49099 | d8f5ce5a9989f89a |
| data/curve_data.js | 7067 | 7389f305026f6578 |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 24, mono 2, metric 34, group 317, charts 19, page 1, browser 811, gate 126, gate31 122, gate35 114, gate41 113, gate42 110, gate43 111, gate-dyn 93. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.000000, -0.781806 of the disc, score 0.0000, 1 visible regions; 79 of 97 candidates admissible.

Puncture kinds: match not unique for y - 1: 2 marks for 1 places; marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 74e25c32e9b54dbe, data/chart_map.png 025426e14932505c, data/chart_meta.json acdb67941f275204, data/conformal_data.js d8f5ce5a9989f89a, data/curve_data.js 7389f305026f6578. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 398 | {"map size": 1024, "last line": "A1-m0038 rc 0 wall 398 s {'spec': 1, 'cover': 24, 'mono': 2, 'metric': 34, 'group': 317, 'charts': 19, 'page': 1} peak GB 4.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 107 | {"result": "A1-m0038 close-up places 52 largest 8.4e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 52, with a result 52, no point kept 0"} |
| whole | 22 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 90792, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['4.3e-04', '0.0e+00', '1.7e-04', '1.1e-04', '0.0e+00', '1.6e-16', '4.0e-04']"} |
| opening | 7 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.9311070200972639, "nearest": "D16 drop", "level": 0.15, "fits": true, "cycles": [{"period": 2, "multiplier": 0.06075842129205705, "marked": []}]} |
| v2 | 812 | {"V2": [0.9994456762749445, 0.9972283813747228, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.3487700383114591e-16, "V4 largest": 8.604228440844963e-16, "attracting cycles, start view": [{"period": 2, "multiplier": 0.06075842129205705, "marked": []}], "attracting cycles, second view": [{"period": 3, "multiplier": 0.447235474009619, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 790 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "2 of 1948 conditioned points differ, 52 unconditioned; page data read in double: 2", "G1 seed 31": "1 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1", "G1 seed 35": "1 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 1", "G1t seed 41": "2 of 1916 settled points differ (in double: 1); conditioned (G1) points left out: 44; G1 on this seed: 3 of 1960", "G1t seed 42": "1 of 1905 settled points differ (in double: 3); conditioned (G1) points left out: 39; G1 on this seed: 2 of 1944", "G1t seed 43": "0 of 1896 settled points differ (in double: 0); conditioned (G1) points left out: 51; G1 on this seed: 2 |
| points | 87 | {"points that differ": 11, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 9, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "points gate": "passed"} |
| display | 1381 | {"start": [-1.436154980097954e-16, -0.781806357608774], "score": 0, "kinds": "match not unique for y - 1: 2 marks for 1 places; marks left undecided", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9972283813747228, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 485 | {"1280": {"seconds": 156.122, "ready": 123.794, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 328.001, "ready": 295.595, "still": true, "errors": [], "failed": [], "over": false}} |
