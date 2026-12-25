# A1-m0092: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0092 of A1-m0092, stratum A1, tau [6, 1, 2, 0, 1, 2]. x: position of vertex 1 (frame of A1-m0092: vertices 5, 4, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0092.json --h 0.06`; builder commit ; spec sha256 574a2a36f509f08d. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 12626, E 37896, F 25264, chi -6, bad edges 0, components 1, links ok True; final mesh: V 41603, E 124827, F 83218, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 1, 'w_meets': 3, 'total': 14}; spec {'drop': 10, 'collision': 1, 'w_meets': 3, 'total': 14} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.78e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.14e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.44e-36; 13 vertex cycles, error 4.05e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference 3.79e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.1399 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7952, median 4.0e-06, max 3.2e-05, over 1e-3: 0; x: n 7952, median 4.1e-06, max 3.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 110411, median 4.1e-06, max 4.6e-05; x: n 110411, median 4.1e-06, max 4.7e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.5e-06, 1.4e-05, 2.2e-05; max x 9.4e-06, 1.8e-05, 2.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8457; holes 0; 63 charts | yes |
| P1 | < 1e-30 | closing errors 2.05e-79, 6.65e-80, 2.76e-80, 5.68e-78, 3.5e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 852038 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1990 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1985 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1991 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1978 settled points differ (in double: 1); conditioned (G1) points left out: 9; G1 on this seed: 1 of 1987 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1982; G1s: 0 of 1982; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1982; G1s: 1 of 1982; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1989; left out: 6; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2058 | 5.9e-06 | 8.9e-01 | 1.0e+00 | 107 |
| 0.02 to 0.05 | 5138 | 4.3e-06 | 9.0e-01 | 1.0e+00 | 547 |
| 0.05 to 0.1 | 4862 | 4.2e-06 | 2.1e-02 | 7.1e-02 | 91 |
| 0.1 to 0.3 | 12680 | 6.1e-06 | 4.3e-05 | 1.2e-04 | 0 |
| 0.3 to 99 | 85624 | 6.9e-06 | 4.5e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.4e-07, 7.2e-01, 1.0e+00; after the root step 1.8e-17, 6.5e-01, 9.2e-01.

G1, conditioned points that differ (all seeds): vertex 15653 chart 20 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 15653 chart 20 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 10, collision 1, w_meets 3, total 14. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = 0+0i: [4]; y = 1.98202+0.277779i: [2, 1, 1]; y = 1.98202-0.277779i: [2, 1, 1]; y = 1.76798+3.58497i: [2, 1, 1]; y = 1.76798-3.58497i: [2, 1, 1]; y = 1.5+0i: [4]; y = 2+0i: [2, 2]; y = inf: [2, 2].

Shortest distinct translation lengths: 3.68210, 3.99479, 4.13300, 4.13322, 4.35751, 4.59838, 4.64458, 4.90959, 4.92406, 5.21772, 5.40346, 5.57823, 5.58485, 5.93071, 5.93365, 5.94727.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 774144 | bbd858c475132960 |
| data/chart_map.png | 24083 | 4704ac9da39d3068 |
| data/chart_meta.json | 25974 | f9d2d49e18c7c229 |
| data/conformal_data.js | 23726 | 50dde0ff5b474098 |
| data/curve_data.js | 9380 | c91b6d6e93875618 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 9, group 119, charts 7, page 0, browser 607, gate 88, gate31 87, gate35 88, gate41 89, gate42 90, gate43 97, gate-dyn 72. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.302184, -0.523398 of the disc, score 0.0000, 1 visible regions; 80 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin bbd858c475132960, data/chart_map.png 4704ac9da39d3068, data/chart_meta.json f9d2d49e18c7c229, data/conformal_data.js 50dde0ff5b474098, data/curve_data.js c91b6d6e93875618. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 141 | {"map size": 1024, "last line": "A1-m0092 rc 0 wall 141 s {'spec': 0, 'cover': 4, 'mono': 1, 'metric': 9, 'group': 119, 'charts': 7, 'page': 0} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 9 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 81 | {"result": "A1-m0092 close-up places 14 largest 6.9e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 14, with a result 14, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 41603, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.4e-04', '4.7e-05', '4.6e-05', '1.3e-04', '1.6e-16', '0.0e+00', '0.0e+00', '1.2e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.33238171053599846, "nearest": "D4 drop", "level": 0.15, "fits": true, "cycles": []} |
| v2 | 608 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 8.822622530489294e-17, "V4 largest": 8.881784197001252e-16, "attracting cycles, start view": [], "attracting cycles, second view": [{"period": 1, "multiplier": 0.7130361827433108, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 612 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1 seed 31']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "0 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0", "G1 seed 31": "1 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 1", "G1 seed 35": "0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0", "G1t seed 41": "0 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1990", "G1t seed 42": "0 of 1985 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1991", "G1t seed 43": "1 of 1978 settled points differ (in double: 1); conditioned (G1) points left out: 9; G1 on this seed: 1 of 1987", "GD": "dynamical pane agains |
| points | 44 | {"points that differ": 1, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "compared": 11944, "wrong, drawn points": 0, "wrong per 1000": 0.0} |
| display | 1132 | {"start": [0.30218388855858186, -0.5233978482121951], "score": 0, "kinds": "10 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0], "V2 display gate": "passed"} |
| pictures | 447 | {"1280": {"seconds": 137.428, "ready": 105.152, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 309.022, "ready": 276.587, "still": true, "errors": [], "failed": [], "over": false}} |
