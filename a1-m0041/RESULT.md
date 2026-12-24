# A1-m0041: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0041 of A1-m0041, stratum A1, tau [1, 5, 0, 5, 2]. x: position of vertex 2 (frame of A1-m0041: vertices 1, 5, 4 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0041.json --h 0.06`; builder commit 175f4a48f; spec sha256 77b752fac60cd08c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 8632, E 25902, F 17268, chi -2, bad edges 0, components 1, links ok True; final mesh: V 22714, E 68148, F 45432, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 21 of 21 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 1, 'w_meets': 3, 'total': 18}; spec {'drop': 14, 'collision': 1, 'w_meets': 3, 'total': 18} | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 2.89e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.13e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.37e-37; 6 vertex cycles, error 1.39e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -1.99e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1458 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8436, median 4.0e-06, max 7.6e-05, over 1e-3: 0; x: n 8436, median 3.9e-06, max 9.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 64038, median 4.0e-06, max 8.6e-05; x: n 64038, median 3.9e-06, max 1.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.7e-05, 2.5e-05; max x 9.8e-06, 1.8e-05, 3.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8673; holes 0; 78 charts | yes |
| P1 | < 1e-30 | closing errors 2.5e-80, 9.01e-80, 4.88e-80, 2.88e-80, 2.35e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1756 of 1756 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1756 of 1757 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1025875 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1952 conditioned points differ, 48 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 49; G1 on this seed: 1 of 1961 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1911 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 1 of 1955 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1941 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 2 of 1966 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1918; G1s: 1 of 1918; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1930; G1s: 2 of 1930; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1908; G1s: 1 of 1908; left out: 45; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5927 | 8.5e-06 | 6.6e-05 | 9.4e-05 | 0 |
| 0.02 to 0.05 | 4971 | 7.7e-06 | 6.2e-05 | 9.7e-05 | 0 |
| 0.05 to 0.1 | 7044 | 5.4e-06 | 6.1e-05 | 1.6e-04 | 0 |
| 0.1 to 0.3 | 23426 | 6.5e-06 | 1.2e-04 | 3.6e-04 | 0 |
| 0.3 to 99 | 22602 | 7.9e-06 | 8.4e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.2e-07, 2.4e-05, 1.5e-03; after the root step 2.1e-17, 9.2e-17, 1.2e-16.

G1, conditioned points that differ (all seeds): vertex 12132 chart 16 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 9732 chart 29 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 10770 chart 22 settled 0 fails (iii) exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 5547 chart 21 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 9732 chart 29 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 10787 chart 65 settled 0 fails (iii) exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 4946 chart 22 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 4946 chart 22 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 9732 chart 29 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan.

## Places

Sheets 2. Punctures: drop 14, collision 1, w_meets 3, total 18. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.987735+0.240509i: [2]; y = 0.987735-0.240509i: [2]; y = -0.223387+0.810202i: [2]; y = -0.223387-0.810202i: [2]; y = -0.764348+2.21257i: [2]; y = -0.764348-2.21257i: [2].

Shortest distinct translation lengths: 2.19841, 2.42750, 3.07716, 3.28987, 3.39496, 3.54370, 3.81912, 4.01499, 4.12945, 4.39681, 4.65343, 4.76999, 4.85501, 4.98464, 5.21418, 5.23495, 5.48516, 5.52209, 5.63010, 5.63504.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 958464 | e46de2c7e47239c6 |
| data/chart_map.png | 21814 | 1cc3896d9659c056 |
| data/chart_meta.json | 28299 | 5464f1b25896363e |
| data/conformal_data.js | 15477 | 9aca94ea16be2a50 |
| data/curve_data.js | 1821 | e5cc7a6a938d000c |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 12, group 11, charts 4, page 0, browser 735, gate 95, gate31 99, gate35 92, gate41 92, gate42 99, gate43 110, gate-dyn 68. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.336376 of the disc, score 0.0000, 1 visible regions; 70 of 97 candidates admissible.

Puncture kinds: 13 honest, 1 with good reduction (D6).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e46de2c7e47239c6, data/chart_map.png 1cc3896d9659c056, data/chart_meta.json 5464f1b25896363e, data/conformal_data.js 9aca94ea16be2a50, data/curve_data.js e5cc7a6a938d000c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 33 | {"map size": 1024, "last line": "A1-m0041 rc 0 wall 33 s {'spec': 0, 'cover': 4, 'mono': 1, 'metric': 12, 'group': 11, 'charts': 4, 'page': 0} peak GB 0.3", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 91 | {"result": "A1-m0041 close-up places 18 largest 1.1e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 5 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 22714, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['3.6e-04', '0.0e+00', '1.1e-04', '8.5e-05', '0.0e+00', '1.6e-16', '1.8e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.19199335685882454, "nearest": "D12 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.001341715331933916, "marked": []}]} |
| v2 | 736 | {"V2": [1, 0.9994456762749445, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.2952622924672783e-16, "V4 largest": 7.216449660063518e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.001341715331933916, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.7112874833416281, "marked": []}]} |
| build | 656 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1952 conditioned points differ, 48 unconditioned; page data read in double: 1", "G1 seed 31": "3 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 3", "G1 seed 35": "1 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 49; G1 on this seed: 1 of 1961", "G1t seed 42": "0 of 1911 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 1 of 1955", "G1t seed 43": "1 of 1941 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 2 of 1966", "GD" |
| points | 58 | {"points that differ": 6, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 6, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 1438 | {"start": [2.059706168414689e-17, 0.3363755443363322], "score": 0, "kinds": "13 honest, 1 with good reduction (D6)", "V1_errors": 0, "V2_new": [1, 0.9994456762749445, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 528 | {"1280": {"seconds": 166.603, "ready": 134.331, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 361.261, "ready": 328.862, "still": true, "errors": [], "failed": [], "over": false}} |
