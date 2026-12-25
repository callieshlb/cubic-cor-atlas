# A1-m0075: page for the genus 10 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0075 of A1-m0075, stratum A1, tau [6, 6, 2, 0, 1, 2]. x: position of vertex 1 (frame of A1-m0075: vertices 4, 5, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/A1-m0075.json --h 0.06`; builder commit 5e07e42c4; spec sha256 5f1163b5d9fe23ce. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -18 | cover: V 61084, E 183306, F 122204, chi -18, bad edges 0, components 1, links ok True; final mesh: V 128241, E 384777, F 256518, chi -18, bad edges 0, components 1, links ok True | yes |
| M2 | = 10; true; true | genus by Riemann-Hurwitz 10.0 (builder), 10.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 57 of 57 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 0, 'w_meets': 14, 'total': 38}; spec {'drop': 24, 'collision': 0, 'w_meets': 14, 'total': 38} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 2.64e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.70e-13; area 113.097335529232 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.81e-36; 37 vertex cycles, error 6.59e-34 | yes |
| U4 | < 1e-8; 0; -18 | area difference -3.42e-12; 114 faces, 0 without partner; V - E + F = -18; circumradius 5.0946 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7922, median 3.8e-06, max 3.5e-05, over 1e-3: 0; x: n 7922, median 3.9e-06, max 5.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 338896, median 3.8e-06, max 5.1e-05; x: n 338896, median 3.9e-06, max 9.0e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.7e-06, 1.2e-05, 2.3e-05; max x 2.0e-05, 2.8e-05, 4.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8811; holes 0; 231 charts | yes |
| P1 | < 1e-30 | closing errors 2.0e-79, 4.1e-78, 5.93e-77, 5.69e-79, 7.31e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1786 of 1786 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1787 of 1787 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.6e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3052929 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1980 conditioned points differ, 20 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1973 conditioned points differ, 27 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1987 conditioned points differ, 13 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1981 settled points differ (in double: 1); conditioned (G1) points left out: 6; G1 on this seed: 2 of 1987 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1969 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1979 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1968 settled points differ (in double: 3); conditioned (G1) points left out: 13; G1 on this seed: 3 of 1981 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1969; G1s: 1 of 1969; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1961; G1s: 1 of 1961; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1969; G1s: 0 of 1969; left out: 18; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2024; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19650 | 1.2e-05 | 9.2e-03 | 3.2e-01 | 191 |
| 0.02 to 0.05 | 15330 | 7.9e-06 | 1.5e-04 | 3.8e-04 | 0 |
| 0.05 to 0.1 | 12697 | 7.8e-06 | 2.5e-04 | 4.9e-04 | 0 |
| 0.1 to 0.3 | 48437 | 8.8e-06 | 1.5e-04 | 6.0e-04 | 0 |
| 0.3 to 99 | 242598 | 5.6e-06 | 4.1e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-07, 2.6e-01, 1.0e+00; after the root step 1.7e-17, 2.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 51266 chart 112 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 93008 chart 22 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 80209 chart 47 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 51398 chart 112 settled 0 fails (iv) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 116875 chart 145 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 51431 chart 112 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 51280 chart 112 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 51277 chart 112 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 48196 chart 204 settled 1 fails () exact 2 GPU 3 CPU 3 time 600 smallest gap nan; vertex 50508 chart 183 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 48197 chart 204 settled 1 fails () exact 2 GPU 3 CPU 3 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 24, collision 0, w_meets 14, total 38. 0/0 places: 21. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1, 1]; y = -2.84973+0i: [2, 1, 1, 1, 1]; y = 0.182165+0i: [2, 1, 1, 1, 1]; y = 0.295253+0i: [2, 1, 1, 1, 1]; y = 0.839055+0i: [2, 1, 1, 1, 1]; y = 0.888649+0i: [2, 1, 1, 1, 1]; y = 1.75269+0i: [2, 1, 1, 1, 1]; y = 0.235641+0.150179i: [2, 1, 1, 1, 1]; y = 0.235641-0.150179i: [2, 1, 1, 1, 1]; y = -1.03736+0.218779i: [2, 1, 1, 1, 1]; y = -1.03736-0.218779i: [2, 1, 1, 1, 1]; y = -1.04423+0.235811i: [2, 1, 1, 1, 1]; y = -1.04423-0.235811i: [2, 1, 1, 1, 1]; y = 1.79722+0.355069i: [2, 1, 1, 1, 1]; y = 1.79722-0.355069i: [2, 1, 1, 1, 1]; y = -1.10146+0.516195i: [2, 1, 1, 1, 1]; y = -1.10146-0.516195i: [2, 1, 1, 1, 1]; y = 0.384982+0.558286i: [2, 1, 1, 1, 1]; y = 0.384982-0.558286i: [2, 1, 1, 1, 1]; y = 1.25744+0.567163i: [2, 1, 1, 1, 1]; y = 1.25744-0.567163i: [2, 1, 1, 1, 1]; y = 0.757522+0.599808i: [2, 1, 1, 1, 1]; y = 0.757522-0.599808i: [2, 1, 1, 1, 1]; y = 1.81327+0.925372i: [2, 1, 1, 1, 1]; y = 1.81327-0.925372i: [2, 1, 1, 1, 1]; y = 0.632935+1.25201i: [2, 1, 1, 1, 1]; y = 0.632935-1.25201i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1, 1]; y = inf: [2, 1, 1, 1, 1].

Shortest distinct translation lengths: 4.05778, 4.05812, 4.39277, 4.39307, 4.41919, 4.46000, 4.46046, 4.76257, 5.20524, 5.40393, 5.54485, 5.54527, 5.74610, 5.74659, 5.80357, 5.80384, 5.88938, 5.89847, 5.93527, 5.93565.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2838528 | 1aab022bdeadb4e8 |
| data/chart_map.png | 38791 | 5ae2469684b84cb4 |
| data/chart_meta.json | 97966 | dbe626f54d0e6d5b |
| data/conformal_data.js | 63197 | 89133bb32b8000d7 |
| data/curve_data.js | 103261 | 35ef7ae438d98b2d |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 59, mono 3, metric 244, group 434, charts 49, page 1, browser 898, gate 140, gate31 138, gate35 132, gate41 131, gate42 134, gate43 134, gate-dyn 94. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x2 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.812462, 0.217699 of the disc, score 0.0000, 1 visible regions; 75 of 97 candidates admissible.

Puncture kinds: 24 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1aab022bdeadb4e8, data/chart_map.png 5ae2469684b84cb4, data/chart_meta.json dbe626f54d0e6d5b, data/conformal_data.js 89133bb32b8000d7, data/curve_data.js 35ef7ae438d98b2d. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 484 | {"map size": 1024, "last line": "A1-m0075 rc 0 wall 484 s {'spec': 1, 'cover': 59, 'mono': 3, 'metric': 244, 'group': 434, 'charts': 49, 'page': 1} peak GB 4.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 61 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 126 | {"result": "A1-m0075 close-up places 48 largest 2.0e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 48, with a result 48, no point kept 0"} |
| whole | 6 | {"step limit of the page": "1e-8", "vertices": 128241, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['6.0e-04', '9.3e-05', '4.5e-05', '1.8e-04', '0.0e+00', '1.6e-16', '0.0e+00', '4.9e-04']"} |
| opening | 18 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.6589516921923407, "nearest": "D23 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.375328317828796, "marked": []}]} |
| v2 | 899 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 8.590639313483348e-17, "V4 largest": 8.326672684688674e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.375328317828796, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.847673854264287, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 904 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1980 conditioned points differ, 20 unconditioned; page data read in double: 0", "G1 seed 31": "1 of 1973 conditioned points differ, 27 unconditioned; page data read in double: 1", "G1 seed 35": "2 of 1987 conditioned points differ, 13 unconditioned; page data read in double: 3", "G1t seed 41": "1 of 1981 settled points differ (in double: 1); conditioned (G1) points left out: 6; G1 on this seed: 2 of 1987", "G1t seed 42": "2 of 1969 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1979", "G1t seed 43": "3 of 1968 settled points differ (in double: 3); conditioned (G1) points left out: 13; G1 o |
| points | 99 | {"points that differ": 11, "wrong": 7, "by kind": {"right": 1, "wrong": 7, "mixed": 2, "noanswer_colour": 1, "noanswer_none": 0}, "wrong points": [{"vertex": 51266, "chart": 112, "seeds": [32], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [], "fixed": ["0.9971416", "1.00286295", "520.224101", "521.455244"], "cause": null}, {"vertex": 51398, "chart": 112, "seeds": [35], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [0.999988188], "fixed": ["0.999988188", "1.00001195", "1784.79813", "1785.62267"], "cause": "slow cycle, /m/ 0.999988188"}, {"vertex": 51431, "chart": 112, "seeds": [41], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [0.999853263], "fixed": ["0.999853263", "1.0001468", "2432.03057", "2433.30861"], "cause": "slow cycle, /m/ 0.999853263"}, {"vertex": 51280, "chart": 112, "seeds": [42], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [], "fixed": |
| display | 1674 | {"start": [0.81246233376959, 0.2176986262142669], "score": 0, "kinds": "24 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 632 | {"1280": {"seconds": 196.607, "ready": 164.319, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 434.75, "ready": 402.343, "still": true, "errors": [], "failed": [], "over": false}} |
