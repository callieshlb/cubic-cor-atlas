# A1-m0026: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0026 of A1-m0026, stratum A1, tau [4, 2, 0, 1]. x: position of vertex 0 (frame of A1-m0026: vertices 1, 4, 2 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0026.json --h 0.06`; builder commit ; spec sha256 904d339257fc2692. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 13109, E 39339, F 26226, chi -4, bad edges 0, components 1, links ok True; final mesh: V 41395, E 124197, F 82798, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 18 of 18 candidates equal | yes |
| M4 | equal where given | computed {'drop': 13, 'collision': 0, 'w_meets': 3, 'total': 16}; spec {'drop': 13, 'collision': 0, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.62e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.55e-15; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.28e-37; 9 vertex cycles, error 1.35e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference -1.35e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7508 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8599, median 4.3e-06, max 4.1e-05, over 1e-3: 0; x: n 8599, median 5.7e-06, max 3.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 118594, median 4.2e-06, max 5.6e-05; x: n 118594, median 5.6e-06, max 3.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.1e-05, 1.7e-05; max x 4.5e-05, 1.2e-04, 3.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8346; holes 0; 67 charts | yes |
| P1 | < 1e-30 | closing errors 1.98e-81, 1.49e-80, 1.42e-78, 3.69e-80, 3.02e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1750 of 1750 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1753 of 1753 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 896208 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1935 conditioned points differ, 65 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1926 conditioned points differ, 74 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1932 conditioned points differ, 68 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1876 settled points differ (in double: 1); conditioned (G1) points left out: 40; G1 on this seed: 3 of 1916 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1880 settled points differ (in double: 1); conditioned (G1) points left out: 43; G1 on this seed: 6 of 1923 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1904 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 0 of 1936 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1896; G1s: 0 of 1896; left out: 39; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1887; G1s: 1 of 1887; left out: 39; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1895; G1s: 1 of 1895; left out: 37; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 8629 | 4.1e-06 | 1.8e-05 | 4.5e-05 | 0 |
| 0.02 to 0.05 | 5593 | 5.3e-06 | 6.7e-05 | 1.2e-04 | 0 |
| 0.05 to 0.1 | 7523 | 6.6e-06 | 2.1e-04 | 3.6e-04 | 0 |
| 0.1 to 0.3 | 27746 | 7.0e-06 | 1.9e-04 | 4.6e-04 | 0 |
| 0.3 to 99 | 69033 | 6.7e-06 | 7.3e-05 | 2.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.3e-06, 2.0e-03, 1.0e+00; after the root step 2.5e-17, 1.2e-16, 2.1e-16.

G1, conditioned points that differ (all seeds): vertex 1707 chart 65 settled 0 fails (iii) exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 21375 chart 20 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 244 chart 65 settled 0 fails (iii) exact 0 GPU 13 CPU 13 time 600 smallest gap nan; vertex 943 chart 43 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 35178 chart 52 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 244 chart 65 settled 0 fails (iii) exact 0 GPU 13 CPU 13 time 600 smallest gap nan; vertex 2292 chart 65 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 40991 chart 22 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 22458 chart 37 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 4140 chart 65 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 23796 chart 51 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 3965 chart 52 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 19631 chart 21 settled 0 fails (iii) exact 0 GPU 25 CPU 0 time 600 smallest gap nan; vertex 40991 chart 22 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 4471 chart 13 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 19631 chart 21 settled 0 fails (iii) exact 0 GPU 25 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 13, collision 0, w_meets 3, total 16. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0.526981+0i: [2, 1]; y = 1.8976+0i: [2, 1]; y = 0.378341+0.235229i: [2, 1]; y = 0.378341-0.235229i: [2, 1]; y = -0.496878+0.86782i: [2, 1]; y = -0.496878-0.86782i: [2, 1]; y = 1.90624+1.18518i: [2, 1]; y = 1.90624-1.18518i: [2, 1]; y = -0.5+0.866025i: [2, 1]; y = -0.5-0.866025i: [2, 1].

Shortest distinct translation lengths: 3.07720, 3.55757, 3.57371, 3.70260, 3.86278, 4.30885, 4.37621, 4.40690, 4.61657, 4.62825, 4.74411, 4.91141, 5.56996, 5.69572.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 823296 | 951f66aa47b6b329 |
| data/chart_map.png | 23849 | b5aa3d8c899f10f2 |
| data/chart_meta.json | 26899 | 47568c6ca5678f6c |
| data/conformal_data.js | 19193 | c5422b42a117b9d3 |
| data/curve_data.js | 2971 | 48a4f73f06132e3e |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 8, mono 1, metric 16, group 40, charts 8, page 1, browser 768, gate 125, gate31 108, gate35 115, gate41 101, gate42 102, gate43 102, gate-dyn 65. Peak memory of one process 1.9 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.340507, 0.340507 of the disc, score 0.0000, 1 visible regions; 78 of 97 candidates admissible.

Puncture kinds: match not unique for infinity: 3 marks for 1 places; marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 951f66aa47b6b329, data/chart_map.png b5aa3d8c899f10f2, data/chart_meta.json 47568c6ca5678f6c, data/conformal_data.js c5422b42a117b9d3, data/curve_data.js 48a4f73f06132e3e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 74 | {"map size": 1024, "last line": "A1-m0026 rc 0 wall 74 s {'spec': 1, 'cover': 8, 'mono': 1, 'metric': 16, 'group': 40, 'charts': 8, 'page': 1} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 97 | {"result": "A1-m0026 close-up places 16 largest 4.5e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 10 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 41395, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['4.6e-04', '0.0e+00', '0.0e+00', '5.8e-05', '1.6e-16', '3.9e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.3480701303542583, "nearest": "D10 drop", "level": 0.15, "fits": true, "cycles": [{"period": 6, "multiplier": 0.8629553588434185, "marked": []}]} |
| v2 | 769 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.2798996199790102e-16, "V4 largest": 1.0824674490095276e-15, "attracting cycles, start view": [{"period": 6, "multiplier": 0.8629553588434185, "marked": []}], "attracting cycles, second view": [{"period": 4, "multiplier": 0.31681840721260435, "marked": []}]} |
| build | 718 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1935 conditioned points differ, 65 unconditioned; page data read in double: 0", "G1 seed 31": "2 of 1926 conditioned points differ, 74 unconditioned; page data read in double: 2", "G1 seed 35": "4 of 1932 conditioned points differ, 68 unconditioned; page data read in double: 4", "G1t seed 41": "1 of 1876 settled points differ (in double: 1); conditioned (G1) points left out: 40; G1 on this seed: 3 of 1916", "G1t seed 42": "1 of 1880 settled points differ (in double: 1); conditioned (G1) points left out: 43; G1 on this seed: 6 of 1923", "G1t seed 43": "0 of 1904 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 0 |
| points | 102 | {"points that differ": 13, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 12, "noanswer_colour": 1, "noanswer_none": 0}, "wrong points": []} |
| display | 1480 | {"start": [0.3405071279024168, 0.3405071279024167], "score": 0, "kinds": "match not unique for infinity: 3 marks for 1 places; marks left undecided", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 455 | {"1280": {"seconds": 148.753, "ready": 116.408, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 306.016, "ready": 273.526, "still": true, "errors": [], "failed": [], "over": false}} |
