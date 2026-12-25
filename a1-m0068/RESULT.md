# A1-m0068: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0068 of A1-m0068, stratum A1, tau [1, 2, 0, 5, 2]. x: position of vertex 2 (frame of A1-m0068: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0068.json --h 0.06`; builder commit db1596233; spec sha256 6d155b02a01b35cf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 15802, E 47424, F 31616, chi -6, bad edges 0, components 1, links ok True; final mesh: V 44317, E 132969, F 88646, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18}; spec {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.57e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.84e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.99e-37; 14 vertex cycles, error 9.49e-37 | yes |
| U4 | < 1e-8; 0; -6 | area difference -9.95e-14; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.0969 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8061, median 4.1e-06, max 5.8e-05, over 1e-3: 0; x: n 8061, median 4.3e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 119829, median 4.0e-06, max 8.8e-05; x: n 119829, median 4.2e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.4e-05, 6.5e-05, 8.8e-05; max x 8.9e-05, 1.7e-04, 1.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8408; holes 0; 67 charts | yes |
| P1 | < 1e-30 | closing errors 5.14e-81, 6.46e-81, 3.52e-80, 2.0e-80, 2.37e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9185, disc off centre 0.9501, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1543 of 1547 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1631 of 1633 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.7e+01, over 1e-4: 7.59 %, over 1e-3: 3.66 %; cycle used for captures: max 2.7e+01, over 1e-4: 7.93 %, over 1e-3: 3.66 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 900773 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1736 conditioned points differ, 264 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1744 conditioned points differ, 256 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1757 conditioned points differ, 243 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1712 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 6 of 1725 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1728 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 5 of 1756 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1738 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 3 of 1758 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1709; G1s: 1 of 1712; left out: 27; conditioned points where a change of 1e-14 changes the reference: 12 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1729; G1s: 0 of 1729; left out: 15; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1732; G1s: 0 of 1735; left out: 25; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2022, 0 of 2003, 0 of 370; conditioned 0 of 2023, 0 of 2005, 0 of 376 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 9300 | 4.1e-05 | 9.0e-03 | 1.2e-01 | 87 |
| 0.02 to 0.05 | 6716 | 1.3e-05 | 1.4e-03 | 4.0e-02 | 44 |
| 0.05 to 0.1 | 4914 | 1.2e-05 | 8.2e-04 | 1.7e-03 | 0 |
| 0.1 to 0.3 | 17000 | 1.2e-05 | 2.5e-04 | 1.0e-03 | 0 |
| 0.3 to 99 | 81815 | 6.9e-06 | 4.7e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.1e-07, 8.6e-01, 1.0e+00; after the root step 2.8e-17, 8.3e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 35713 chart 11 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 34 smallest gap 5.5e-01; vertex 35049 chart 11 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 110 smallest gap 5.1e-01; vertex 38578 chart 44 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 76 smallest gap 7.3e-01; vertex 32371 chart 64 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 6.2e-01; vertex 36535 chart 17 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 66 smallest gap 1.7e-01; vertex 16999 chart 22 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.7e-01; vertex 25005 chart 27 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 200 smallest gap 5.5e-01; vertex 17438 chart 22 settled 0 fails (iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.7e-01; vertex 36217 chart 23 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 74 smallest gap 4.9e-01; vertex 31238 chart 55 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 7.8e-01; vertex 36535 chart 17 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 66 smallest gap 1.7e-01; vertex 9255 chart 25 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.4e-01; vertex 27554 chart 44 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 61 smallest gap 7.9e-01; vertex 35874 chart 39 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 88 smallest gap 3.1e-01; vertex 34950 chart 27 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.8e-01; vertex 19011 chart 21 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.9e-01; vertex 29349 chart 59 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.8e-01; vertex 18789 chart 25 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 3.4e-01; vertex 25356 chart 65 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.4e-01; vertex 18872 chart 42 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 2.4e-01; vertex 9255 chart 25 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.4e-01; vertex 17513 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.8e-02; vertex 23329 chart 27 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 7.2e-01; vertex 4381 chart 54 settled 1 fails () exact 33 GPU 34 CPU 33 time 20 smallest gap 4.5e-01.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 5, total 18. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = -1.97527+0i: [2, 1]; y = -1.19158+0i: [2, 1]; y = 0.0725764+0i: [2, 1]; y = 0.875947+0i: [2, 1]; y = 2.23278+0i: [2, 1]; y = 1.47625+0.511625i: [2, 1]; y = 1.47625-0.511625i: [2, 1]; y = 0.308192+0.59987i: [2, 1]; y = 0.308192-0.59987i: [2, 1]; y = -0.791671+1.43845i: [2, 1]; y = -0.791671-1.43845i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.42307, 3.86221, 3.89065, 3.95672, 4.00149, 4.02236, 4.02260, 4.05155, 4.08797, 4.29094, 4.54424, 4.77855, 4.84613, 4.97914, 5.12596, 5.12616, 5.13595, 5.25174, 5.27867, 5.33556.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 823296 | d8c945b5eb10198b |
| data/chart_map.png | 23536 | 934ac646442c4a54 |
| data/chart_meta.json | 28082 | f8a6fec1f0c7e95e |
| data/conformal_data.js | 24707 | 8b31c07f353d60d3 |
| data/curve_data.js | 4185 | a7e8468ec5191282 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 7, mono 1, metric 11, group 121, charts 6, page 0, browser 428, gate 92, gate31 95, gate35 94, gate41 93, gate42 96, gate43 94, gate-dyn 80. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.754557, -0.165186 of the disc, score 0.4431, 5 visible regions; 14 of 97 candidates admissible.

Puncture kinds: 10 honest, 2 with good reduction (D12, D3).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9185, disc off centre 0.9501, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9185, disc off centre 0.9501, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d8c945b5eb10198b, data/chart_map.png 934ac646442c4a54, data/chart_meta.json f8a6fec1f0c7e95e, data/conformal_data.js 8b31c07f353d60d3, data/curve_data.js a7e8468ec5191282. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 148 | {"map size": 1024, "last line": "A1-m0068 rc 0 wall 148 s {'spec': 0, 'cover': 7, 'mono': 1, 'metric': 11, 'group': 121, 'charts': 6, 'page': 0} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 8 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 78 | {"result": "A1-m0068 close-up places 18 largest 8.9e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 44317, "in no chart": 0, "over 1e-3": 55, "no value": 0, "tool says": "FAILED", "largest, coefficients and marked points": "['7.7e-04', '0.0e+00', '1.9e-04', '7.5e-05', '1.6e-16', '0.0e+00', '1.7e-03']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.3422261999511682, "nearest": "D11 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.052375635779146265, "marked": []}, {"period": 3, "multiplier": 2.676334662003007e-82, "marked": [0, 1, 2]}]} |
| v2 | 429 | {"V2": [0.9185144124168514, 0.950110864745011, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.0890319823073031e-16, "V4 largest": 7.771561172376096e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.052375635779146265, "marked": []}, {"period": 3, "multiplier": 2.676334662003007e-82, "marked": [0, 1, 2]}], "attracting cycles, second view": [{"period": 3, "multiplier": 6.919050655769489e-93, "marked": [0, 1, 2]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 645 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 2.7e+01, over 1e-4: 7.59 %, over 1e-3: 3.66 %; cycle used for captures: max 2.7e+01, over 1e-4: 7.93 %, over 1e-3: 3.66 %", "G1": "4 of 1736 conditioned points differ, 264 unconditioned; page data read in double: 7", "G1 seed 31": "4 of 1744 conditioned points differ, 256 unconditioned; page data read in double: 2", "G1 seed 35": "2 of 1757 conditioned points differ, 243 unconditioned; page data read in double: 5", "G1t seed 41": "0 of 1712 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 6 of 1725", "G1t seed 42": "0 of 1728 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 5 of 1756", "G1t seed 43": "1 of 1738 settled points differ (in double: 0); conditioned (G1) p |
| points | 182 | {"points that differ": 22, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 22, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "points gate": "passed"} |
| display | 933 | {"start": [-0.7545570644782514, -0.16518597839890795], "score": 0.44305555555555565, "kinds": "10 honest, 2 with good reduction (D12, D3)", "V1_errors": 0, "V2_new": [0.9185144124168514, 0.950110864745011, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 361 | {"1280": {"seconds": 134.123, "ready": 101.808, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 225.866, "ready": 193.413, "still": true, "errors": [], "failed": [], "over": false}} |
