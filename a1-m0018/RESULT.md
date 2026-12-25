# A1-m0018: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0018 of A1-m0018, stratum A1, tau [0, 1, 4, 2]. x: position of vertex 0 (frame of A1-m0018: vertices 1, 4, 2 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0018.json --h 0.06`; builder commit ; spec sha256 251dd0446410df88. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 13109, E 39339, F 26226, chi -4, bad edges 0, components 1, links ok True; final mesh: V 41395, E 124197, F 82798, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 18 of 18 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16}; spec {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.62e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.55e-15; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.28e-37; 9 vertex cycles, error 1.35e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference -1.35e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7508 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7580, median 4.2e-06, max 4.3e-05, over 1e-3: 0; x: n 7580, median 5.3e-06, max 2.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 104525, median 4.2e-06, max 5.7e-05; x: n 104525, median 5.4e-06, max 3.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 8.9e-06, 1.0e-05, 1.8e-05; max x 2.3e-05, 9.8e-05, 3.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8604; holes 0; 62 charts | yes |
| P1 | < 1e-30 | closing errors 6.27e-82, 2.59e-81, 7.72e-79, 6.71e-81, 1.52e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9978, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1785 of 1785 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1783 of 1783 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 830626 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1970 conditioned points differ, 30 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1970 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1979 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1971 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1977 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1979 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1972; G1s: 0 of 1972; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1972; G1s: 0 of 1972; left out: 9; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1966; G1s: 0 of 1966; left out: 4; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2024, 0 of 2022; conditioned 0 of 2025, 0 of 2024, 0 of 2022 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6905 | 4.3e-06 | 1.4e-05 | 3.5e-05 | 0 |
| 0.02 to 0.05 | 4748 | 4.6e-06 | 6.2e-05 | 1.3e-04 | 0 |
| 0.05 to 0.1 | 6271 | 5.8e-06 | 2.1e-04 | 3.7e-04 | 0 |
| 0.1 to 0.3 | 24416 | 6.6e-06 | 1.9e-04 | 4.2e-04 | 0 |
| 0.3 to 99 | 62124 | 6.1e-06 | 5.9e-05 | 3.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.4e-06, 2.2e-03, 1.0e+00; after the root step 2.5e-17, 1.2e-16, 2.1e-16.

G1, conditioned points that differ (all seeds): vertex 38937 chart 54 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 262 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 3, total 16. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0.526981+0i: [2, 1]; y = 1.8976+0i: [2, 1]; y = 0.378341+0.235229i: [2, 1]; y = 0.378341-0.235229i: [2, 1]; y = -0.496878+0.86782i: [2, 1]; y = -0.496878-0.86782i: [2, 1]; y = 1.90624+1.18518i: [2, 1]; y = 1.90624-1.18518i: [2, 1]; y = -0.5+0.866025i: [2, 1]; y = -0.5-0.866025i: [2, 1].

Shortest distinct translation lengths: 3.07720, 3.55757, 3.57371, 3.70260, 3.86278, 4.30885, 4.37621, 4.40690, 4.61657, 4.62825, 4.74411, 4.91141, 5.56996, 5.69572.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 761856 | 0ce0e56d28d83351 |
| data/chart_map.png | 23041 | b1e3d13a9f41e1cf |
| data/chart_meta.json | 24750 | aa5a4d95140734ae |
| data/conformal_data.js | 19091 | 73e6cc23285792c7 |
| data/curve_data.js | 1888 | e973aec4d1e158c2 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 12, group 37, charts 5, page 0, browser 227, gate 80, gate31 80, gate35 82, gate41 77, gate42 77, gate43 78, gate-dyn 57. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.336376, 0.000000 of the disc, score 0.5517, 6 visible regions; 18 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9978, dynamical plane start 0.9991, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9978, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0ce0e56d28d83351, data/chart_map.png b1e3d13a9f41e1cf, data/chart_meta.json aa5a4d95140734ae, data/conformal_data.js 73e6cc23285792c7, data/curve_data.js e973aec4d1e158c2. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 61 | {"map size": 1024, "last line": "A1-m0018 rc 0 wall 61 s {'spec': 0, 'cover': 6, 'mono': 1, 'metric': 12, 'group': 37, 'charts': 5, 'page': 0} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2, "1": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 56 | {"result": "A1-m0018 close-up places 16 largest 3.8e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 7 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 41395, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['4.2e-04', '0.0e+00', '0.0e+00', '5.8e-05', '1.6e-16', '3.2e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.3480701303542583, "nearest": "D9 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [1]}, {"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 227 | {"V2": [0.9994456762749445, 0.9977827050997783, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.7467282705682218e-16, "V4 largest": 1.1102230246251565e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [1]}, {"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.0, "marked": [1]}, {"period": 1, "multiplier": 0.8984489504666038, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 531 | {"checks": "31, failed [], failed and shown ['G1 seed 31']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "0 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 0", "G1 seed 31": "1 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 1", "G1 seed 35": "0 of 1970 conditioned points differ, 30 unconditioned; page data read in double: 0", "G1t seed 41": "0 of 1970 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1979", "G1t seed 42": "0 of 1971 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1977", "G1t seed 43": "0 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0  |
| points | 52 | {"points that differ": 1, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "compared": 11861, "wrong, drawn points": 0, "wrong per 1000": 0.0} |
| display | 495 | {"start": [-0.3363755443363322, 4.119412336829378e-17], "score": 0.5516666666666666, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9977827050997783, 0.9991319444444444, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 251 | {"1280": {"seconds": 101.638, "ready": 69.303, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 149.306, "ready": 116.766, "still": true, "errors": [], "failed": [], "over": false}} |
