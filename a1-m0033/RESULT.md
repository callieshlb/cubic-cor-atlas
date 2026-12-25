# A1-m0033: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0033 of A1-m0033, stratum A1, tau [0, 5, 1, 5, 2]. x: position of vertex 2 (frame of A1-m0033: vertices 1, 5, 4 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0033.json --h 0.06`; builder commit ; spec sha256 c3d909a0a051b648. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 15778, E 47352, F 31568, chi -6, bad edges 0, components 1, links ok True; final mesh: V 44527, E 133599, F 89066, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18}; spec {'drop': 14, 'collision': 0, 'w_meets': 4, 'total': 18} | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 2.82e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.35e-37; 14 vertex cycles, error 4.44e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 6.04e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.1302 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8318, median 4.1e-06, max 8.2e-05, over 1e-3: 0; x: n 8318, median 4.2e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 123892, median 4.1e-06, max 8.2e-05; x: n 123892, median 4.2e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.6e-05, 6.5e-05, 7.1e-05; max x 7.4e-05, 1.8e-04, 2.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8503; holes 0; 69 charts | yes |
| P1 | < 1e-30 | closing errors 7.49e-82, 1.04e-81, 1.29e-79, 7.98e-80, 5.7e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9922, disc off centre 0.9850, dynamical plane start 1.0000, off centre 0.9983 | yes |
| V2s start view | raw, no level | 1757 of 1762 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1735 of 1741 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 926126 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1938 settled points differ (in double: 2); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1963 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1950 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1960 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1953 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 1 of 1965 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1932; G1s: 1 of 1933; left out: 23; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1931; G1s: 0 of 1932; left out: 28; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1944; G1s: 0 of 1944; left out: 19; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2015, 0 of 2025; conditioned 0 of 2025, 0 of 2018, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7539 | 2.4e-05 | 4.1e-04 | 8.0e-04 | 0 |
| 0.02 to 0.05 | 6499 | 1.3e-05 | 9.5e-04 | 1.7e-03 | 0 |
| 0.05 to 0.1 | 5066 | 1.2e-05 | 6.5e-04 | 1.9e-03 | 0 |
| 0.1 to 0.3 | 19235 | 1.2e-05 | 2.1e-04 | 1.2e-03 | 0 |
| 0.3 to 99 | 85474 | 5.9e-06 | 5.0e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.1e-07, 2.2e-04, 1.0e+00; after the root step 2.8e-17, 1.0e-16, 1.4e-14.

G1, conditioned points that differ (all seeds): vertex 10479 chart 61 settled 1 fails () exact 32 GPU 0 CPU 32 time 175 smallest gap 1.0e+00; vertex 36381 chart 21 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 31 smallest gap 1.0e+00; vertex 29201 chart 21 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 276 smallest gap 1.0e+00; vertex 20472 chart 39 settled 1 fails () exact 32 GPU 0 CPU 32 time 58 smallest gap 1.0e+00; vertex 29014 chart 21 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 111 smallest gap 1.0e+00; vertex 4177 chart 32 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 343 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 14, collision 0, w_meets 4, total 18. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = -1.97527+0i: [2, 1]; y = -1.19158+0i: [2, 1]; y = 0.0725764+0i: [2, 1]; y = 0.875947+0i: [2, 1]; y = 2.23278+0i: [2, 1]; y = 1.47625+0.511625i: [2, 1]; y = 1.47625-0.511625i: [2, 1]; y = 0.308192+0.59987i: [2, 1]; y = 0.308192-0.59987i: [2, 1]; y = -0.791671+1.43845i: [2, 1]; y = -0.791671-1.43845i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.42311, 3.86221, 3.89068, 3.95674, 4.00151, 4.02232, 4.02263, 4.05154, 4.08794, 4.29091, 4.54427, 4.77853, 4.84621, 4.97912, 5.12599, 5.13593, 5.25176, 5.27868, 5.33555, 5.34832.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 847872 | 9db490ecfe82defa |
| data/chart_map.png | 24683 | 7b8c7e49617758ab |
| data/chart_meta.json | 27352 | b4cede245dceaa3f |
| data/conformal_data.js | 24903 | cc4d5f5773c2c6b4 |
| data/curve_data.js | 1316 | a5aba76b97a123f3 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 9, mono 1, metric 65, group 200, charts 7, page 1, browser 488, gate 105, gate31 120, gate35 133, gate41 122, gate42 118, gate43 114, gate-dyn 97. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.340507, 0.340507 of the disc, score 0.2756, 3 visible regions; 5 of 97 candidates admissible.

Puncture kinds: 13 honest, 1 with good reduction (D3).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9922, disc off centre 0.9850, dynamical plane start 1.0000, off centre 0.9983; before: agreement: disc start 0.9922, disc off centre 0.9850, dynamical plane start 1.0000, off centre 0.9983.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 9db490ecfe82defa, data/chart_map.png 7b8c7e49617758ab, data/chart_meta.json b4cede245dceaa3f, data/conformal_data.js cc4d5f5773c2c6b4, data/curve_data.js a5aba76b97a123f3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 284 | {"map size": 1024, "last line": "A1-m0033 rc 0 wall 284 s {'spec': 1, 'cover': 9, 'mono': 1, 'metric': 65, 'group': 200, 'charts': 7, 'page': 1} peak GB 2.0", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 82 | {"result": "A1-m0033 close-up places 18 largest 3.3e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 8 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 44527, "in no chart": 0, "over 1e-3": 63, "no value": 0, "tool says": "FAILED", "largest, coefficients and marked points": "['9.9e-04', '0.0e+00', '2.1e-04', '7.1e-05', '0.0e+00', '1.6e-16', '1.9e-03']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.32766349533646566, "nearest": "D11 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.007441325800985838, "marked": []}]} |
| v2 | 489 | {"V2": [0.9922394678492239, 0.9850332594235033, 1, 0.9982638888888888], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.2086779117913237e-16, "V4 largest": 8.118505867571457e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.007441325800985838, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 4, "multiplier": 0.6409352102687583, "marked": []}]} |
| build | 809 | {"checks": "31, failed ['G1t seed 41'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "1 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 0", "G1 seed 31": "1 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 0", "G1 seed 35": "1 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 2", "G1t seed 41": "1 of 1938 settled points differ (in double: 2); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1963", "G1t seed 42": "0 of 1950 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1960", "G1t seed 43": "0 of 1953 settled points differ (in double: 0); conditioned (G1) poin |
| points | 65 | {"points that differ": 6, "wrong": 6, "by kind": {"right": 0, "wrong": 6, "mixed": 0, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 10479, "chart": 61, "seeds": [32], "shown": 0, "exact": 32, "how": "late", "multipliers": [], "fixed": ["0", "1.09060882", "2.49408115", "4.53814839"], "cause": null}, {"vertex": 36381, "chart": 21, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.557263", "1.62731529", "2.44357864"], "cause": null}, {"vertex": 29201, "chart": 21, "seeds": [35], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.29138083", "2.58721008", "4.43508476"], "cause": null}, {"vertex": 20472, "chart": 39, "seeds": [41], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.45648576", "2.63741171", "4.2533953"], "cause": null}, {"vertex": 29014, "chart": 21, " |
| display | 826 | {"start": [-0.3405071279024167, 0.3405071279024168], "score": 0.27555555555555555, "kinds": "13 honest, 1 with good reduction (D3)", "V1_errors": 0, "V2_new": [0.9922394678492239, 0.9850332594235033, 1, 0.9982638888888888], "pixels that differ from the page before": [0, 0]} |
| pictures | 297 | {"1280": {"seconds": 113.28, "ready": 80.88, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 183.536, "ready": 150.951, "still": true, "errors": [], "failed": [], "over": false}} |
