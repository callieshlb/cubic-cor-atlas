# A1-m0034: page for the genus 7 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0034 of A1-m0034, stratum A1, tau [0, 5, 5, 1, 2]. x: position of vertex 2 (frame of A1-m0034: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0034.json --h 0.06`; builder commit db1596233; spec sha256 0ad9eda287cade7f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 46990, E 141006, F 94004, chi -12, bad edges 0, components 1, links ok True; final mesh: V 90634, E 271938, F 181292, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 56 of 56 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 0, 'w_meets': 14, 'total': 40}; spec {'drop': 26, 'collision': 0, 'w_meets': 14, 'total': 40} | yes |
| U1 | < 1e-9 | 2.30e-13 (double), 3.89e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.84e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.26e-37; 25 vertex cycles, error 8.66e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference 1.53e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.3542 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8012, median 3.9e-06, max 4.5e-05, over 1e-3: 0; x: n 8012, median 4.0e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 241664, median 3.9e-06, max 4.9e-05; x: n 241664, median 4.0e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.3e-05, 2.3e-05; max x 3.3e-05, 6.8e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8493; holes 0; 129 charts | yes |
| P1 | < 1e-30 | closing errors 1.93e-81, 6.03e-81, 2.99e-81, 2.45e-81, 6.26e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 0.9945, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1779 of 1780 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1776 of 1777 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1722367 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1957 conditioned points differ, 43 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1945 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 2 of 1964 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1943 settled points differ (in double: 1); conditioned (G1) points left out: 22; G1 on this seed: 3 of 1965 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1943 settled points differ (in double: 2); conditioned (G1) points left out: 22; G1 on this seed: 2 of 1965 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1934; G1s: 0 of 1934; left out: 21; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1954; G1s: 2 of 1954; left out: 14; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1944; G1s: 0 of 1944; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2003, 0 of 2018, 0 of 2025; conditioned 0 of 2004, 0 of 2020, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17908 | 7.0e-06 | 4.2e-05 | 1.1e-04 | 0 |
| 0.02 to 0.05 | 13436 | 6.7e-06 | 5.0e-05 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 10562 | 8.0e-06 | 1.4e-04 | 5.0e-04 | 0 |
| 0.1 to 0.3 | 45693 | 8.1e-06 | 1.4e-04 | 6.2e-04 | 0 |
| 0.3 to 99 | 153877 | 6.2e-06 | 4.2e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.0e-07, 1.9e-05, 2.8e-03; after the root step 1.5e-17, 9.0e-17, 1.7e-16.

G1, conditioned points that differ (all seeds): vertex 27971 chart 4 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 112 smallest gap 1.0e+00; vertex 62083 chart 49 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 54297 chart 12 settled 1 fails () exact 32 GPU 0 CPU 32 time 69 smallest gap 1.0e+00; vertex 1128 chart 68 settled 1 fails () exact 32 GPU 0 CPU 0 time 97 smallest gap 1.0e+00; vertex 65936 chart 15 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 62083 chart 49 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 65816 chart 15 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 151 smallest gap 1.0e+00; vertex 72516 chart 17 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 70 smallest gap 1.0e+00; vertex 64880 chart 15 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 304 smallest gap 1.0e+00; vertex 65935 chart 15 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 56400 chart 64 settled 1 fails () exact 32 GPU 0 CPU 0 time 53 smallest gap 1.0e+00.

## Places

Sheets 5. Punctures: drop 26, collision 0, w_meets 14, total 40. 0/0 places: 20. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -0.378995+0i: [2, 1, 1, 1]; y = 0.164077+0i: [2, 1, 1, 1]; y = 1.87213+0.0585962i: [2, 1, 1, 1]; y = 1.87213-0.0585962i: [2, 1, 1, 1]; y = 0.468909+0.0809072i: [2, 1, 1, 1]; y = 0.468909-0.0809072i: [2, 1, 1, 1]; y = 0.621597+0.378094i: [2, 1, 1, 1]; y = 0.621597-0.378094i: [2, 1, 1, 1]; y = -0.28668+0.429488i: [2, 1, 1, 1]; y = -0.28668-0.429488i: [2, 1, 1, 1]; y = 0.354043+0.477942i: [2, 1, 1, 1]; y = 0.354043-0.477942i: [2, 1, 1, 1]; y = 0.234976+0.509791i: [2, 1, 1, 1]; y = 0.234976-0.509791i: [2, 1, 1, 1]; y = -0.504363+0.568922i: [2, 1, 1, 1]; y = -0.504363-0.568922i: [2, 1, 1, 1]; y = -0.33368+0.572076i: [2, 1, 1, 1]; y = -0.33368-0.572076i: [2, 1, 1, 1]; y = 2.18052+1.36122i: [2, 1, 1, 1]; y = 2.18052-1.36122i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1].

Shortest distinct translation lengths: 4.19873, 4.61955, 4.71987, 4.78360, 4.87869, 4.96680, 5.02042, 5.04597, 5.09358, 5.43669, 5.66285, 5.83575, 5.86932, 5.90761, 5.94721.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1585152 | 2ccfc5825d1cfabc |
| data/chart_map.png | 30104 | 12268f5489aed76d |
| data/chart_meta.json | 54826 | 22b9d54530471be8 |
| data/conformal_data.js | 49132 | 0669e43e637fafc6 |
| data/curve_data.js | 3153 | 5c777aeb7ac9f001 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 25, mono 2, metric 104, group 330, charts 15, page 0, browser 256, gate 79, gate31 81, gate35 84, gate41 85, gate42 85, gate43 83, gate-dyn 60. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.336376, 0.000000 of the disc, score 0.1794, 3 visible regions; 4 of 97 candidates admissible.

Puncture kinds: 26 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 0.9945, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 0.9945, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 2ccfc5825d1cfabc, data/chart_map.png 12268f5489aed76d, data/chart_meta.json 22b9d54530471be8, data/conformal_data.js 0669e43e637fafc6, data/curve_data.js 5c777aeb7ac9f001. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 477 | {"map size": 1024, "last line": "A1-m0034 rc 0 wall 477 s {'spec': 0, 'cover': 25, 'mono': 2, 'metric': 104, 'group': 330, 'charts': 15, 'page': 0} peak GB 4.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 60 | {"result": "A1-m0034 close-up places 52 largest 1.2e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 52, with a result 52, no point kept 0"} |
| whole | 16 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 90634, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['3.0e-04', '0.0e+00', '2.1e-04', '4.3e-05', '0.0e+00', '1.6e-16', '6.2e-04']"} |
| opening | 7 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 1.3639834962373496, "nearest": "D21 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 257 | {"V2": [0.9988913525498891, 0.9944567627494457, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.0648873548413138e-16, "V4 largest": 1.096345236817342e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.7196936941593078, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 557 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1', 'G1 seed 31']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "1 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 1", "G1 seed 31": "3 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 1", "G1 seed 35": "0 of 1957 conditioned points differ, 43 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1945 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 2 of 1964", "G1t seed 42": "0 of 1943 settled points differ (in double: 1); conditioned (G1) points left out: 22; G1 on this seed: 3 of 1965", "G1t seed 43": "1 of 1943 settled points differ (in double: 2); conditioned (G1) points left out: 2 |
| points | 67 | {"points that differ": 10, "wrong": 4, "by kind": {"right": 2, "wrong": 4, "mixed": 3, "noanswer_colour": 1, "noanswer_none": 0}, "wrong points": [{"vertex": 54297, "chart": 12, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 65816, "chart": 15, "seeds": [42], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 72516, "chart": 17, "seeds": [42], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 64880, "chart": 15, "seeds": [42], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}], "wrong points without a known cause": [54297, 65816, 72516, 64880], "points gate": "stated, not stop |
| display | 493 | {"start": [0.3363755443363322, 0], "score": 0.1794444444444445, "kinds": "26 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9988913525498891, 0.9944567627494457, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 238 | {"1280": {"seconds": 97.817, "ready": 65.474, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 139.288, "ready": 106.767, "still": true, "errors": [], "failed": [], "over": false}} |
