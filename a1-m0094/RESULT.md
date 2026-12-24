# A1-m0094: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0094 of A1-m0094, stratum A1, tau [0, 2, 1, 6, 0, 1]. x: position of vertex 1 (frame of A1-m0094: vertices 5, 4, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0094.json --h 0.06`; builder commit db1596233; spec sha256 a8bd7187f79d0264. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 12564, E 37704, F 25136, chi -4, bad edges 0, components 1, links ok True; final mesh: V 31497, E 94503, F 63002, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 20 of 20 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 5, 'w_meets': 3, 'total': 16}; spec {'drop': 8, 'collision': 5, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.57e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.97e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.77e-37; 9 vertex cycles, error 2.07e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 6.35e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.1432 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8647, median 4.4e-06, max 8.9e-05, over 1e-3: 0; x: n 8647, median 4.4e-06, max 9.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 90838, median 4.4e-06, max 1.4e-04; x: n 90838, median 4.4e-06, max 1.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.7e-05, 4.1e-05, 6.9e-05; max x 2.1e-05, 4.4e-05, 6.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8315; holes 0; 49 charts | yes |
| P1 | < 1e-30 | closing errors 4.69e-80, 6.93e-81, 4.1e-80, 1.43e-80, 7.11e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1793 of 1793 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1791 of 1791 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 666150 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1988 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1983 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1968 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 0 of 1982 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1972; G1s: 2 of 1973; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1970; G1s: 0 of 1970; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1980; G1s: 1 of 1980; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5883 | 9.5e-06 | 1.7e-04 | 2.3e-04 | 0 |
| 0.02 to 0.05 | 5623 | 1.1e-05 | 1.7e-04 | 5.5e-04 | 0 |
| 0.05 to 0.1 | 5327 | 1.1e-05 | 5.0e-04 | 8.6e-04 | 0 |
| 0.1 to 0.3 | 21803 | 8.3e-06 | 3.5e-04 | 1.3e-03 | 0 |
| 0.3 to 99 | 52136 | 9.0e-06 | 7.8e-05 | 2.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-06, 2.3e-04, 1.4e-01; after the root step 3.3e-17, 1.1e-16, 1.5e-16.

G1, conditioned points that differ (all seeds): vertex 10567 chart 18 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 10550 chart 18 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 13557 chart 6 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 8, collision 5, w_meets 3, total 16. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = -4.70541+0i: [2, 1]; y = -0.534533+0i: [2, 1]; y = 1.13794+0i: [2, 1]; y = 4.22076+0i: [2, 1]; y = 1.04222+0.199341i: [2, 1]; y = 1.04222-0.199341i: [2, 1]; y = 0.509859+0.404676i: [2, 1]; y = 0.509859-0.404676i: [2, 1]; y = -1.61146+2.91678i: [2, 1]; y = -1.61146-2.91678i: [2, 1].

Shortest distinct translation lengths: 2.90904, 2.92209, 3.17900, 3.37898, 3.54975, 3.64505, 3.67404, 3.78405, 4.25025, 4.59628, 4.61684, 4.69914, 4.70444, 4.79070, 4.81327, 4.84706, 5.05745, 5.29915, 5.35800, 5.53410.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 602112 | 59700cbfaa226184 |
| data/chart_map.png | 21488 | 356b8f74280fb23e |
| data/chart_meta.json | 21570 | a09311c827db9cee |
| data/conformal_data.js | 19301 | 08d42a1184f4cc6c |
| data/curve_data.js | 1679 | 976c89b6e7122ddf |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 12, group 36, charts 5, page 0, browser 619, gate 98, gate31 100, gate35 97, gate41 100, gate42 99, gate43 99, gate-dyn 61. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.679921, -0.182184 of the disc, score 0.0000, 1 visible regions; 80 of 97 candidates admissible.

Puncture kinds: 7 honest, 1 with good reduction (D3).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 59700cbfaa226184, data/chart_map.png 356b8f74280fb23e, data/chart_meta.json a09311c827db9cee, data/conformal_data.js 08d42a1184f4cc6c, data/curve_data.js 976c89b6e7122ddf. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 59 | {"map size": 1024, "last line": "A1-m0094 rc 0 wall 59 s {'spec': 0, 'cover': 5, 'mono': 1, 'metric': 12, 'group': 36, 'charts': 5, 'page': 0} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 81 | {"result": "A1-m0094 close-up places 16 largest 1.5e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 6 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 31497, "in no chart": 0, "over 1e-3": 2, "no value": 0, "tool says": "FAILED", "largest, coefficients and marked points": "['1.3e-03', '1.2e-04', '1.3e-04', '8.1e-04', '1.6e-16', '0.0e+00', '0.0e+00', '6.2e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.6650057049648811, "nearest": "D6 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.035316080482079626, "marked": []}]} |
| v2 | 619 | {"V2": [1, 0.9994456762749445, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.3556341749908177e-16, "V4 largest": 9.43689570931383e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.035316080482079626, "marked": []}], "attracting cycles, second view": [{"period": 2, "multiplier": 0.7685004683239927, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 652 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "2 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0", "G1 seed 31": "0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0", "G1 seed 35": "1 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1988", "G1t seed 42": "0 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1983", "G1t seed 43": "0 of 1968 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 0 of 1982", "GD": "dynamical pane against the |
| points | 53 | {"points that differ": 3, "wrong": 2, "by kind": {"right": 0, "wrong": 2, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 10567, "chart": 18, "seeds": [32], "shown": 0, "exact": 3, "how": "cycle", "multipliers": [0.99984713], "fixed": ["1.00003822", "2.82838498", "2.82838811", "418393.58"], "cause": "slow cycle, /m/ 0.99984713"}, {"vertex": 10550, "chart": 18, "seeds": [32], "shown": 0, "exact": 3, "how": "cycle", "multipliers": [0.99976245], "fixed": ["1.0000594", "2.82828729", "2.82844087", "182756.23"], "cause": "slow cycle, /m/ 0.99976245"}]} |
| display | 1107 | {"start": [0.6799206021119865, -0.18218417625318942], "score": 0, "kinds": "7 honest, 1 with good reduction (D3)", "V1_errors": 0, "V2_new": [1, 0.9994456762749445, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 433 | {"1280": {"seconds": 137.814, "ready": 105.507, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 294.4, "ready": 261.973, "still": true, "errors": [], "failed": [], "over": false}} |
