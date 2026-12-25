# A1-m0019: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0019 of A1-m0019, stratum A1, tau [0, 2, 1, 4]. x: position of vertex 0 (frame of A1-m0019: vertices 1, 4, 2 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0019.json --h 0.06`; builder commit db1596233; spec sha256 de3f5fdc4a728ef3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 13377, E 40143, F 26762, chi -4, bad edges 0, components 1, links ok True; final mesh: V 37739, E 113229, F 75486, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 20 of 20 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 4, 'total': 16}; spec {'drop': 11, 'collision': 1, 'w_meets': 4, 'total': 16} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.56e-40 (160 bits) | yes |
| U2 | < 1e-8 | 0.00e+00; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.50e-37; 10 vertex cycles, error 3.08e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 8.03e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0787 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8362, median 4.1e-06, max 6.5e-05, over 1e-3: 0; x: n 8362, median 5.0e-06, max 2.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 105117, median 4.2e-06, max 9.1e-05; x: n 105117, median 5.1e-06, max 3.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.6e-05, 6.2e-05; max x 1.0e-04, 2.5e-04, 3.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8394; holes 0; 60 charts | yes |
| P1 | < 1e-30 | closing errors 9.97e-80, 2.6e-79, 2.63e-81, 3.11e-81, 1.25e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9878, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1729 of 1729 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1734 of 1735 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.1e-04, over 1e-4: 0.22 %, over 1e-3: 0.00 %; cycle used for captures: max 5.1e-04, over 1e-4: 0.11 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 805624 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1945 conditioned points differ, 55 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1942 conditioned points differ, 58 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1938 conditioned points differ, 62 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1930 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1948 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1939 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 1 of 1946 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1952 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1936; G1s: 1 of 1936; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1932; G1s: 0 of 1932; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1930; G1s: 1 of 1930; left out: 8; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2019, 0 of 1934, 0 of 2016; conditioned 0 of 2019, 1 of 1946, 0 of 2017 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6969 | 5.7e-06 | 1.6e-02 | 9.9e-01 | 76 |
| 0.02 to 0.05 | 5109 | 5.6e-06 | 1.1e-04 | 2.5e-04 | 0 |
| 0.05 to 0.1 | 5200 | 6.4e-06 | 2.4e-04 | 3.5e-04 | 0 |
| 0.1 to 0.3 | 25281 | 6.2e-06 | 1.0e-04 | 2.4e-04 | 0 |
| 0.3 to 99 | 62493 | 6.7e-06 | 5.2e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-06, 9.2e-01, 1.0e+00; after the root step 2.3e-17, 9.2e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 21316 chart 23 settled 1 fails () exact 32 GPU 33 CPU 33 time 34 smallest gap 4.7e-01; vertex 21657 chart 38 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 77 smallest gap 6.1e-01; vertex 16838 chart 4 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.6e-01; vertex 35959 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 58 smallest gap 4.2e-01; vertex 21316 chart 23 settled 1 fails () exact 32 GPU 33 CPU 33 time 34 smallest gap 4.7e-01; vertex 22222 chart 23 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 25 smallest gap 5.3e-01.

## Places

Sheets 3. Punctures: drop 11, collision 1, w_meets 4, total 16. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0.0483259+0i: [2, 1]; y = 0.665382+0i: [2, 1]; y = 1.24883+0i: [2, 1]; y = 5.12799+0i: [2, 1]; y = 0.623778+0.0434606i: [2, 1]; y = 0.623778-0.0434606i: [2, 1]; y = 0.0913691+0.774215i: [2, 1]; y = 0.0913691-0.774215i: [2, 1]; y = 3.23959+3.15302i: [2, 1]; y = 3.23959-3.15302i: [2, 1].

Shortest distinct translation lengths: 2.62583, 2.77138, 2.78809, 3.41584, 3.51608, 3.85467, 3.93865, 4.28172, 4.34485, 4.42240, 4.49152, 4.49239, 4.70071, 4.99660, 5.00288, 5.24121, 5.30860, 5.37120, 5.40100, 5.40317.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 749568 | e11ae9709ede12e1 |
| data/chart_map.png | 22417 | 4286604bf5e3001f |
| data/chart_meta.json | 24045 | 1a99846fd2889f88 |
| data/conformal_data.js | 19109 | 0818a56021b67b60 |
| data/curve_data.js | 13814 | 7269155ea5160c92 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 26, group 43, charts 6, page 1, browser 278, gate 96, gate31 105, gate35 95, gate41 98, gate42 96, gate43 98, gate-dyn 84. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.033809, -0.780784 of the disc, score 0.5747, 7 visible regions; 36 of 97 candidates admissible.

Puncture kinds: match not unique for y: 3 marks for 1 places; marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9878, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9878, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e11ae9709ede12e1, data/chart_map.png 4286604bf5e3001f, data/chart_meta.json 1a99846fd2889f88, data/conformal_data.js 0818a56021b67b60, data/curve_data.js 7269155ea5160c92. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 83 | {"map size": 1024, "last line": "A1-m0019 rc 0 wall 83 s {'spec': 0, 'cover': 6, 'mono': 1, 'metric': 26, 'group': 43, 'charts': 6, 'page': 1} peak GB 0.6", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 9 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2, "1": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 72 | {"result": "A1-m0019 close-up places 16 largest 6.3e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 37739, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.9e-04', '0.0e+00', '0.0e+00', '9.1e-05', '1.6e-16', '3.5e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.3063281057061785, "nearest": "D9 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 2.6331859157171733e-90, "marked": [1, 2]}]} |
| v2 | 279 | {"V2": [0.9878048780487805, 0.9900221729490022, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.1278809307326083e-16, "V4 largest": 8.187894806610529e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 2.6331859157171733e-90, "marked": [1, 2]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 7.10135043553045e-91, "marked": [1, 2]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 673 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 7.1e-04, over 1e-4: 0.22 %, over 1e-3: 0.00 %; cycle used for captures: max 5.1e-04, over 1e-4: 0.11 %, over 1e-3: 0.00 %", "G1": "3 of 1945 conditioned points differ, 55 unconditioned; page data read in double: 1", "G1 seed 31": "1 of 1942 conditioned points differ, 58 unconditioned; page data read in double: 1", "G1 seed 35": "1 of 1938 conditioned points differ, 62 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1930 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1948", "G1t seed 42": "0 of 1939 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 1 of 1946", "G1t seed 43": "0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 1 |
| points | 89 | {"points that differ": 5, "wrong": 1, "by kind": {"right": 0, "wrong": 1, "mixed": 4, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 21657, "chart": 38, "seeds": [32], "shown": 33, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.38682883", "2.43979073", "5.71750102"], "cause": null}], "wrong points without a known cause": [21657], "points gate": "stated, not stopping (the owner, 2026-12-24 22:05Z)"} |
| display | 697 | {"start": [0.03380855884375837, -0.7807839108665765], "score": 0.5747222222222224, "kinds": "match not unique for y: 3 marks for 1 places; marks left undecided", "V1_errors": 0, "V2_new": [0.9878048780487805, 0.9900221729490022, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 309 | {"1280": {"seconds": 127.776, "ready": 95.408, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 180.142, "ready": 147.641, "still": true, "errors": [], "failed": [], "over": false}} |
