# A1-m0062: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0062 of A1-m0062, stratum A1, tau [1, 1, 0, 5, 2]. x: position of vertex 2 (frame of A1-m0062: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0062.json --h 0.06`; builder commit db1596233; spec sha256 9c822518b61acb47. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 14889, E 44679, F 29786, chi -4, bad edges 0, components 1, links ok True; final mesh: V 38008, E 114036, F 76024, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20}; spec {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.71e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.88e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.43e-37; 7 vertex cycles, error 2.40e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.20e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0778 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8416, median 4.0e-06, max 9.1e-05, over 1e-3: 0; x: n 8416, median 4.3e-06, max 7.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 106311, median 4.1e-06, max 9.7e-05; x: n 106311, median 4.4e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 3.3e-05, 6.7e-05; max x 2.2e-05, 3.4e-05, 8.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8444; holes 0; 81 charts | yes |
| P1 | < 1e-30 | closing errors 2.0e-79, 9.29e-79, 1.12e-79, 6.21e-80, 2.55e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1785 of 1785 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1787 of 1788 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1075249 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 2 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1966 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1979 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1961 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 1 of 1976 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 2 of 1970 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1953; G1s: 1 of 1953; left out: 15; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1949; G1s: 0 of 1949; left out: 20; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1956; G1s: 2 of 1956; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 8313 | 6.5e-06 | 4.8e-05 | 3.2e-02 | 19 |
| 0.02 to 0.05 | 7012 | 7.5e-06 | 5.3e-05 | 2.1e-02 | 10 |
| 0.05 to 0.1 | 8457 | 7.6e-06 | 5.5e-05 | 1.7e-04 | 0 |
| 0.1 to 0.3 | 30928 | 9.0e-06 | 1.1e-04 | 2.8e-04 | 0 |
| 0.3 to 99 | 51519 | 8.2e-06 | 5.1e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.5e-07, 3.2e-01, 9.9e-01; after the root step 2.1e-17, 3.2e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 14601 chart 61 settled 1 fails () exact 0 GPU 8 CPU 5 time 600 smallest gap nan; vertex 14622 chart 61 settled 1 fails () exact 5 GPU 0 CPU 0 time 600 smallest gap nan; vertex 14878 chart 2 settled 1 fails () exact 0 GPU 11 CPU 0 time 600 smallest gap nan; vertex 14592 chart 61 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 14580 chart 61 settled 1 fails () exact 0 GPU 9 CPU 0 time 600 smallest gap nan; vertex 14852 chart 2 settled 1 fails () exact 0 GPU 16 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 12, collision 0, w_meets 8, total 20. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 0.587533+0i: [2, 1]; y = 1.32293+0i: [2, 1]; y = 20.1178+0i: [2, 1]; y = 0.183702+0.218572i: [2, 1]; y = 0.183702-0.218572i: [2, 1]; y = 1.13013+0.24115i: [2, 1]; y = 1.13013-0.24115i: [2, 1]; y = 0.172029+1.07021i: [2, 1]; y = 0.172029-1.07021i: [2, 1].

Shortest distinct translation lengths: 2.86350, 3.34874, 3.45831, 3.55238, 3.55403, 3.57648, 3.80273, 3.98897, 4.06384, 4.22980, 4.47452, 4.64941, 4.66024, 4.70883, 4.73982, 4.84257, 4.84915, 4.87691, 5.45063, 5.59704.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 995328 | bd611e92f80e7206 |
| data/chart_map.png | 25334 | 252da7b015b63338 |
| data/chart_meta.json | 31631 | 0b5af78540e9eb64 |
| data/conformal_data.js | 21028 | 9958f27b67be0a1c |
| data/curve_data.js | 4390 | bee76b6753453169 |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 9, mono 1, metric 12, group 28, charts 6, page 0, browser 1037, gate 191, gate31 155, gate35 143, gate41 143, gate42 145, gate43 147, gate-dyn 66. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.336376, 0.000000 of the disc, score 0.0000, 1 visible regions; 59 of 97 candidates admissible.

Puncture kinds: 11 honest, 1 with good reduction (D12).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin bd611e92f80e7206, data/chart_map.png 252da7b015b63338, data/chart_meta.json 0b5af78540e9eb64, data/conformal_data.js 9958f27b67be0a1c, data/curve_data.js bee76b6753453169. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 56 | {"map size": 1024, "last line": "A1-m0062 rc 0 wall 56 s {'spec': 0, 'cover': 9, 'mono': 1, 'metric': 12, 'group': 28, 'charts': 6, 'page': 0} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 9 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 146 | {"result": "A1-m0062 close-up places 20 largest 6.6e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 20, with a result 20, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 38008, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.2e-04', '0.0e+00', '1.3e-04', '9.6e-05', '0.0e+00', '1.6e-16', '2.8e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.34855192890770964, "nearest": "D8 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.2530826923732013, "marked": []}]} |
| v2 | 1 | {"V2": [1, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 9.435532760150267e-17, "V4 largest": 1.0104764247564901e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 0.2530826923732013, "marked": []}], "attracting cycles, second view": [], "V2 missed views": [], "V2 gate": "passed"} |
| build | 798 | {"checks": "31, failed ['G1t seed 42', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "1 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 2", "G1 seed 31": "0 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 0", "G1 seed 35": "2 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 2", "G1t seed 41": "0 of 1966 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1979", "G1t seed 42": "1 of 1961 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 1 of 1976", "G1t seed 43": "2 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 2 of 1970", "GD |
| points | 185 | {"points that differ": 6, "wrong": 2, "by kind": {"right": 0, "wrong": 2, "mixed": 0, "noanswer_colour": 4, "noanswer_none": 0}, "wrong points": [{"vertex": 14622, "chart": 61, "seeds": [35], "shown": 0, "exact": 5, "how": "cycle", "multipliers": [0.0131524932], "fixed": ["1.31186691", "1.31204062", "4.64790201", "3690047.2"], "cause": null}, {"vertex": 14592, "chart": 61, "seeds": [42], "shown": 0, "exact": 5, "how": "cycle", "multipliers": [0.44534226], "fixed": ["1.31095026", "1.31331135", "4.646655", "706298.437"], "cause": null}], "wrong points without a known cause": [14622, 14592], "points gate": "stated, not stopping (the owner, 2026-12-24 22:05Z)"} |
| display | 1655 | {"start": [-0.3363755443363322, 4.119412336829378e-17], "score": 0, "kinds": "11 honest, 1 with good reduction (D12)", "V1_errors": 0, "V2_new": [1, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 693 | {"1280": {"seconds": 212.583, "ready": 180.241, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 480.132, "ready": 447.723, "still": true, "errors": [], "failed": [], "over": false}} |
