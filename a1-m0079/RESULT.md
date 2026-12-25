# A1-m0079: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0079 of A1-m0079, stratum A1, tau [6, 0, 1, 6, 1, 2]. x: position of vertex 1 (frame of A1-m0079: vertices 4, 6, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0079.json --h 0.06`; builder commit 036240aa3; spec sha256 b522b4c75f19c9de. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 15194, E 45600, F 30400, chi -6, bad edges 0, components 1, links ok True; final mesh: V 44029, E 132105, F 88070, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 16 of 16 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 3, 'total': 14}; spec {'drop': 11, 'collision': 0, 'w_meets': 3, 'total': 14} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.74e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.32e-37; 15 vertex cycles, error 1.33e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference -3.27e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.1698 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8425, median 4.3e-06, max 4.4e-05, over 1e-3: 0; x: n 8425, median 4.1e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 123924, median 4.3e-06, max 4.4e-05; x: n 123924, median 4.1e-06, max 1.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.5e-05, 2.5e-05; max x 1.9e-05, 4.0e-05, 7.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8512; holes 0; 72 charts | yes |
| P1 | < 1e-30 | closing errors 9.68e-79, 3.3e-77, 2.78e-79, 4.48e-76, 1.76e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1785 of 1785 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1791 of 1791 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 966061 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1985 conditioned points differ, 15 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1971 settled points differ (in double: 1); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1981 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1972 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1984 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1965 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1980 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1960; G1s: 1 of 1960; left out: 15; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1966; G1s: 0 of 1966; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1972; G1s: 0 of 1972; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5561 | 1.2e-05 | 1.0e+00 | 1.0e+00 | 515 |
| 0.02 to 0.05 | 7084 | 9.2e-06 | 8.9e-01 | 9.9e-01 | 528 |
| 0.05 to 0.1 | 5429 | 9.7e-06 | 6.7e-01 | 9.9e-01 | 223 |
| 0.1 to 0.3 | 18651 | 7.3e-06 | 4.5e-01 | 1.0e+00 | 437 |
| 0.3 to 99 | 87130 | 7.0e-06 | 5.4e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 8.8e-01, 1.0e+00; after the root step 3.8e-17, 7.9e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 31450 chart 35 settled 0 fails (iii) exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 20516 chart 40 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 20516 chart 40 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 0, w_meets 3, total 14. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.181199+0i: [2, 1, 1]; y = 5.51878+0i: [2, 1, 1]; y = 0.322307+0.22804i: [2, 1, 1]; y = 0.322307-0.22804i: [2, 1, 1]; y = -0.950722+0.310046i: [2, 1, 1]; y = -0.950722-0.310046i: [2, 1, 1]; y = 0.710817+0.703377i: [2, 1, 1]; y = 0.710817-0.703377i: [2, 1, 1]; y = 2.06761+1.46288i: [2, 1, 1]; y = 2.06761-1.46288i: [2, 1, 1]; y = -1+0i: [3, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.68201, 3.68229, 3.99473, 3.99532, 4.13348, 4.35724, 4.59857, 4.64425, 4.90983, 4.91003, 4.92343, 4.92364, 4.92393, 5.21894, 5.40350, 5.57715, 5.58489, 5.58509, 5.93020, 5.93095.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 884736 | fa341b3e1c1323f4 |
| data/chart_map.png | 24957 | 9307508244e2ef79 |
| data/chart_meta.json | 28539 | 48478d45c4aec0ec |
| data/conformal_data.js | 23910 | 4890718649d61c43 |
| data/curve_data.js | 29571 | d2e5e4fd130d7095 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 57, group 222, charts 13, page 1, browser 985, gate 531, gate31 250, gate35 248, gate41 245, gate42 226, gate43 219, gate-dyn 179. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.677064, -0.390903 of the disc, score 0.0000, 1 visible regions; 69 of 97 candidates admissible.

Puncture kinds: 9 honest, 2 with good reduction (D9, D8).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin fa341b3e1c1323f4, data/chart_map.png 9307508244e2ef79, data/chart_meta.json 48478d45c4aec0ec, data/conformal_data.js 4890718649d61c43, data/curve_data.js d2e5e4fd130d7095. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 305 | {"map size": 1024, "last line": "A1-m0079 rc 0 wall 305 s {'spec': 1, 'cover': 11, 'mono': 1, 'metric': 57, 'group': 222, 'charts': 13, 'page': 1} peak GB 2.0", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 20 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 1125 | {"result": "A1-m0079 close-up places 14 largest 8.0e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 14, with a result 14, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 44029, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.8e-04', '1.3e-04', '4.1e-05', '1.6e-04', '0.0e+00', '0.0e+00', '1.6e-16', '3.2e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.6686910609841913, "nearest": "W1 w_meets", "level": 0.15, "fits": true, "cycles": [{"period": 5, "multiplier": 0.4423951422622488, "marked": []}]} |
| v2 | 1060 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.149066764399523e-16, "V4 largest": 1.2212453270876722e-15, "attracting cycles, start view": [{"period": 5, "multiplier": 0.4423951422622488, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 3.463466221381562e-21, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 1900 | {"checks": "31, failed ['G1t seed 41'], failed and shown ['G1']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "2 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 2", "G1 seed 31": "0 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0", "G1 seed 35": "0 of 1985 conditioned points differ, 15 unconditioned; page data read in double: 0", "G1t seed 41": "1 of 1971 settled points differ (in double: 1); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1981", "G1t seed 42": "0 of 1972 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1984", "G1t seed 43": "0 of 1965 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1980", "GD": "dynamical pane against th |
| points | 145 | {"points that differ": 2, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 2, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 1522 | {"start": [-0.6770641665293797, -0.39090317880438713], "score": 0, "kinds": "9 honest, 2 with good reduction (D9, D8)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 1017 | {"1280": {"seconds": 200.23, "ready": 167.955, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 466.376, "ready": 433.967, "still": true, "errors": [], "failed": [], "over": false}} |
