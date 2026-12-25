# A1-m0020: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0020 of A1-m0020, stratum A1, tau [0, 2, 4, 1]. x: position of vertex 0 (frame of A1-m0020: vertices 2, 4, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0020.json --h 0.06`; builder commit db1596233; spec sha256 8423fbcb88957759. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 14283, E 42867, F 28578, chi -6, bad edges 0, components 1, links ok True; final mesh: V 46742, E 140244, F 93496, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18}; spec {'drop': 12, 'collision': 1, 'w_meets': 5, 'total': 18} | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 2.05e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.64e-36; 13 vertex cycles, error 1.61e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.42e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2846 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8397, median 3.9e-06, max 9.0e-05, over 1e-3: 0; x: n 8397, median 4.5e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 130115, median 3.9e-06, max 9.0e-05; x: n 130115, median 4.5e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 1.8e-05, 4.2e-05; max x 2.5e-05, 4.7e-05, 7.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8497; holes 0; 71 charts | yes |
| P1 | < 1e-30 | closing errors 6.48e-80, 5.89e-81, 6.76e-78, 2.05e-80, 2.59e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9861, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1714 of 1716 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1768 of 1769 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 953693 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1935 conditioned points differ, 65 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1933 conditioned points differ, 67 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1911 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 5 of 1944 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1886 settled points differ (in double: 2); conditioned (G1) points left out: 44; G1 on this seed: 6 of 1930 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1896 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 5 of 1929 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1900; G1s: 0 of 1900; left out: 35; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1898; G1s: 0 of 1898; left out: 35; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1918; G1s: 0 of 1919; left out: 28; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2022, 0 of 2025, 0 of 2025; conditioned 0 of 2023, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5223 | 3.8e-06 | 5.5e-01 | 9.7e-01 | 145 |
| 0.02 to 0.05 | 6503 | 3.6e-06 | 2.0e-05 | 5.0e-05 | 0 |
| 0.05 to 0.1 | 6307 | 3.8e-06 | 3.6e-05 | 1.1e-04 | 0 |
| 0.1 to 0.3 | 25572 | 4.6e-06 | 8.7e-05 | 2.7e-04 | 0 |
| 0.3 to 99 | 86429 | 5.1e-06 | 3.1e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 9.5e-01, 1.0e+00; after the root step 2.6e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 15896 chart 7 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 164 smallest gap 1.0e+00; vertex 2177 chart 61 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 314 smallest gap 1.0e+00; vertex 22513 chart 11 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 202 smallest gap 1.0e+00; vertex 39600 chart 45 settled 0 fails (iii) exact 32 GPU 20 CPU 20 time 121 smallest gap 1.0e+00; vertex 15896 chart 7 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 164 smallest gap 1.0e+00; vertex 25559 chart 27 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 25559 chart 27 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15896 chart 7 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 164 smallest gap 1.0e+00; vertex 46103 chart 45 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 93 smallest gap 1.0e+00; vertex 25905 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 33234 chart 47 settled 0 fails (iv) exact 32 GPU 0 CPU 0 time 200 smallest gap 1.0e+00; vertex 44134 chart 10 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15374 chart 14 settled 1 fails () exact 32 GPU 0 CPU 0 time 44 smallest gap 1.0e+00; vertex 15485 chart 0 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 35659 chart 7 settled 1 fails () exact 32 GPU 0 CPU 0 time 28 smallest gap 1.0e+00; vertex 46103 chart 45 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 93 smallest gap 1.0e+00; vertex 28716 chart 0 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 6986 chart 53 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 5975 chart 47 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 199 smallest gap 1.0e+00; vertex 33086 chart 0 settled 0 fails (iii) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 15896 chart 7 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 164 smallest gap 1.0e+00; vertex 33453 chart 45 settled 1 fails () exact 32 GPU 0 CPU 32 time 127 smallest gap 1.0e+00; vertex 12046 chart 0 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 5, total 18. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = -1.17458+0i: [2, 1]; y = -0.0541055+0i: [2, 1]; y = 0.834754+0.269901i: [2, 1]; y = 0.834754-0.269901i: [2, 1]; y = 0.427489+0.446151i: [2, 1]; y = 0.427489-0.446151i: [2, 1]; y = 1.33569+0.514505i: [2, 1]; y = 1.33569-0.514505i: [2, 1]; y = 0.893389+0.807247i: [2, 1]; y = 0.893389-0.807247i: [2, 1]; y = -1.37698+1.61582i: [2, 1]; y = -1.37698-1.61582i: [2, 1].

Shortest distinct translation lengths: 3.07386, 3.27133, 3.32744, 3.55187, 3.81839, 4.08208, 4.34781, 4.39821, 4.47468, 4.58683, 4.61777, 4.65001, 4.89815, 4.93415, 5.26896, 5.27081, 5.31946, 5.37153, 5.38558, 5.40971.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 872448 | 69c7665b141709c0 |
| data/chart_map.png | 24280 | 200815c646970c12 |
| data/chart_meta.json | 30048 | 9324c62038a0a805 |
| data/conformal_data.js | 24529 | acbe96c7e03e165b |
| data/curve_data.js | 12286 | bb454d09676c09c3 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 37, group 127, charts 8, page 1, browser 445, gate 98, gate31 106, gate35 107, gate41 106, gate42 106, gate43 110, gate-dyn 90. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 4 = the root. w_meets = the root meets a vertex. x = x0, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.182184, 0.679921 of the disc, score 0.4014, 3 visible regions; 11 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9861, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9861, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 69c7665b141709c0, data/chart_map.png 200815c646970c12, data/chart_meta.json 9324c62038a0a805, data/conformal_data.js acbe96c7e03e165b, data/curve_data.js bb454d09676c09c3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 180 | {"map size": 1024, "last line": "A1-m0020 rc 0 wall 180 s {'spec': 0, 'cover': 6, 'mono': 1, 'metric': 37, 'group': 127, 'charts': 8, 'page': 1} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 11 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 94 | {"result": "A1-m0020 close-up places 18 largest 6.6e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 46742, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.3e-04', '0.0e+00', '0.0e+00', '8.0e-05', '1.6e-16', '1.7e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.33093081775486677, "nearest": "D6 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 0.42349703644045295, "marked": []}]} |
| v2 | 1 | {"V2": [0.9861419068736141, 0.9939024390243902, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.1019489265771758e-16, "V4 largest": 7.355227538141662e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 0.42349703644045295, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 723 | {"checks": "31, failed ['G1t seed 42', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "1 of 1935 conditioned points differ, 65 unconditioned; page data read in double: 5", "G1 seed 31": "5 of 1933 conditioned points differ, 67 unconditioned; page data read in double: 4", "G1 seed 35": "1 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 4", "G1t seed 41": "0 of 1911 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 5 of 1944", "G1t seed 42": "2 of 1886 settled points differ (in double: 2); conditioned (G1) points left out: 44; G1 on this seed: 6 of 1930", "G1t seed 43": "1 of 1896 settled points differ (in double: 0); condit |
| points | 123 | {"points that differ": 18, "wrong": 6, "by kind": {"right": 1, "wrong": 6, "mixed": 11, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 15896, "chart": 7, "seeds": [32, 31, 41, 43], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 2177, "chart": 61, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 22513, "chart": 11, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 46103, "chart": 45, "seeds": [41, 42], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 5975, "chart": 47, "seeds": [43], "shown": 0, "exact": 32, "how": "capture" |
| display | 894 | {"start": [0.18218417625318944, 0.6799206021119865], "score": 0.4013888888888889, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9861419068736141, 0.9939024390243902, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 341 | {"1280": {"seconds": 124.784, "ready": 92.482, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 215.584, "ready": 183.128, "still": true, "errors": [], "failed": [], "over": false}} |
