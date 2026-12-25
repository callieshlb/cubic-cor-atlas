# A1-m0074: page for the genus 5 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0074 of A1-m0074, stratum A1, tau [6, 0, 2, 6, 1, 2]. x: position of vertex 1 (frame of A1-m0074: vertices 4, 5, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0074.json --h 0.06`; builder commit db1596233; spec sha256 4b0d518ba97fa069. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 18884, E 56676, F 37784, chi -8, bad edges 0, components 1, links ok True; final mesh: V 54638, E 163938, F 109292, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 23 of 23 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 4, 'total': 16}; spec {'drop': 12, 'collision': 0, 'w_meets': 4, 'total': 16} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.31e-40 (160 bits) | yes |
| U2 | < 1e-8 | -5.68e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.94e-36; 17 vertex cycles, error 4.69e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference 3.69e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.6110 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8865, median 4.0e-06, max 7.4e-05, over 1e-3: 0; x: n 8865, median 3.9e-06, max 8.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 161960, median 4.0e-06, max 7.4e-05; x: n 161960, median 3.9e-06, max 9.2e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 3.5e-05; max x 1.3e-05, 2.3e-05, 4.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8502; holes 0; 97 charts | yes |
| P1 | < 1e-30 | closing errors 4.03e-80, 1.4e-77, 6.12e-79, 1.51e-80, 4.97e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1792 of 1792 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1292165 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1974 conditioned points differ, 26 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1988 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1963 settled points differ (in double: 1); conditioned (G1) points left out: 9; G1 on this seed: 1 of 1972 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1988 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1977; G1s: 1 of 1977; left out: 6; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1976; G1s: 1 of 1976; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1963; G1s: 2 of 1963; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 0; conditioned 0 of 2025, 0 of 2025, 290 of 1630 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6461 | 7.8e-06 | 8.8e-05 | 1.6e-02 | 19 |
| 0.02 to 0.05 | 7638 | 7.8e-06 | 1.1e-04 | 2.9e-02 | 36 |
| 0.05 to 0.1 | 6690 | 8.3e-06 | 9.5e-05 | 1.6e-04 | 0 |
| 0.1 to 0.3 | 22247 | 8.5e-06 | 1.1e-04 | 2.3e-04 | 0 |
| 0.3 to 99 | 118837 | 6.5e-06 | 4.7e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.0e-07, 7.3e-01, 1.0e+00; after the root step 2.5e-17, 7.2e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 36717 chart 95 settled 1 fails () exact 0 GPU 23 CPU 0 time 600 smallest gap nan; vertex 26794 chart 6 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 18479 chart 82 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 18482 chart 82 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 41334 chart 62 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 36717 chart 95 settled 1 fails () exact 0 GPU 23 CPU 0 time 600 smallest gap nan; vertex 20619 chart 61 settled 1 fails () exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 40493 chart 24 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 12, collision 0, w_meets 4, total 16. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.336438+0i: [2, 1, 1]; y = 0.739637+0i: [2, 1, 1]; y = 1.171+0i: [2, 1, 1]; y = 1.78897+0i: [2, 1, 1]; y = 9.03494+0i: [2, 1, 1]; y = 1.09564+0.146162i: [2, 1, 1]; y = 1.09564-0.146162i: [2, 1, 1]; y = 0.143858+0.202237i: [2, 1, 1]; y = 0.143858-0.202237i: [2, 1, 1]; y = 0.104808+0.685959i: [2, 1, 1]; y = 0.104808-0.685959i: [2, 1, 1]; y = 0.234683+1.15698i: [2, 1, 1]; y = 0.234683-1.15698i: [2, 1, 1]; y = -0.614485+1.31317i: [2, 1, 1]; y = -0.614485-1.31317i: [2, 1, 1].

Shortest distinct translation lengths: 3.65264, 3.98088, 4.14043, 4.14825, 4.20970, 4.22847, 4.25133, 4.31363, 4.45902, 4.51803, 4.53156, 4.80699, 4.84199, 4.87449, 4.95530, 5.20357, 5.21932, 5.24417, 5.25003, 5.28565.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1191936 | 2f242bc8213ba3d6 |
| data/chart_map.png | 28925 | 170b0342a44f23ab |
| data/chart_meta.json | 39487 | fcfa70e18daf4466 |
| data/conformal_data.js | 29380 | 5d334065969d3b41 |
| data/curve_data.js | 8968 | a59e0914bb65a877 |

Total 1.3 MB (limit 10 MB). Seconds per stage: spec 0, cover 13, mono 1, metric 51, group 345, charts 10, page 1, browser 624, gate 106, gate31 108, gate35 110, gate41 107, gate42 104, gate43 112, gate-dyn 63. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.390903, 0.677064 of the disc, score 0.0000, 1 visible regions; 85 of 97 candidates admissible.

Puncture kinds: 11 honest, 1 with good reduction (D10).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 2f242bc8213ba3d6, data/chart_map.png 170b0342a44f23ab, data/chart_meta.json fcfa70e18daf4466, data/conformal_data.js 5d334065969d3b41, data/curve_data.js a59e0914bb65a877. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 421 | {"map size": 1024, "last line": "A1-m0074 rc 0 wall 420 s {'spec': 0, 'cover': 13, 'mono': 1, 'metric': 51, 'group': 345, 'charts': 10, 'page': 1} peak GB 4.2", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 14 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 86 | {"result": "A1-m0074 close-up places 16 largest 4.3e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 54638, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.7e-04', '9.3e-05', '7.3e-05', '1.3e-04', '0.0e+00', '1.6e-16', '0.0e+00', '2.3e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.6204410792050231, "nearest": "D7 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.14024563881282506, "marked": []}]} |
| v2 | 1 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.4796261201047383e-16, "V4 largest": 7.91033905045424e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.14024563881282506, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.7912159315247466, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 710 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0", "G1 seed 31": "2 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 2", "G1 seed 35": "2 of 1974 conditioned points differ, 26 unconditioned; page data read in double: 1", "G1t seed 41": "2 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1988", "G1t seed 42": "1 of 1963 settled points differ (in double: 1); conditioned (G1) points left out: 9; G1 on this seed: 1 of 1972", "G1t seed 43": "0 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0  |
| points | 63 | {"points that differ": 7, "wrong": 2, "by kind": {"right": 0, "wrong": 2, "mixed": 3, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [{"vertex": 18479, "chart": 82, "seeds": [31], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [0.995943702], "fixed": ["0.995943702", "1.00407105", "163973.181", "2623567.88"], "cause": null}, {"vertex": 18482, "chart": 82, "seeds": [35], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [0.998713047], "fixed": ["0.998713047", "1.00129719", "374041.253", "5984693.22"], "cause": null}], "wrong points without a known cause": [18479, 18482], "points gate": "stated, not stopping (the owner, 2026-12-24 22:05Z)"} |
| display | 1081 | {"start": [-0.39090317880438685, 0.6770641665293798], "score": 0, "kinds": "11 honest, 1 with good reduction (D10)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 433 | {"1280": {"seconds": 145.689, "ready": 113.403, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 286.461, "ready": 254.055, "still": true, "errors": [], "failed": [], "over": false}} |
