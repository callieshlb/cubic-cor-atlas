# A1-m0029: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0029 of A1-m0029, stratum A1, tau [0, 0, 1, 5, 2]. x: position of vertex 2 (frame of A1-m0029: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0029.json --h 0.06`; builder commit ; spec sha256 f68c7f2121608eaa. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 14718, E 44166, F 29444, chi -4, bad edges 0, components 1, links ok True; final mesh: V 38018, E 114066, F 76044, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 24 of 24 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20}; spec {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 3.20e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.74e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.69e-37; 8 vertex cycles, error 2.34e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 6.42e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0585 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7922, median 4.1e-06, max 9.4e-05, over 1e-3: 0; x: n 7922, median 4.2e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 99878, median 4.1e-06, max 1.1e-04; x: n 99878, median 4.3e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.8e-05, 9.4e-05; max x 3.1e-05, 4.6e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8292; holes 0; 86 charts | yes |
| P1 | < 1e-30 | closing errors 7.31e-81, 7.28e-80, 6.18e-80, 1.21e-79, 6.18e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9767, disc off centre 0.9889, dynamical plane start 1.0000, off centre 0.9891 | yes |
| V2s start view | raw, no level | 1681 of 1686 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1736 of 1738 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1136711 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1930 conditioned points differ, 70 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1919 conditioned points differ, 81 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1932 conditioned points differ, 68 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1877 settled points differ (in double: 1); conditioned (G1) points left out: 50; G1 on this seed: 6 of 1927 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1883 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 4 of 1927 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1874 settled points differ (in double: 1); conditioned (G1) points left out: 52; G1 on this seed: 6 of 1926 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1885; G1s: 2 of 1885; left out: 45; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1859; G1s: 0 of 1860; left out: 60; conditioned points where a change of 1e-14 changes the reference: 24 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1888; G1s: 1 of 1888; left out: 44; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2020, 0 of 2025, 0 of 2025; conditioned 0 of 2021, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7912 | 8.5e-06 | 2.9e-04 | 6.5e-04 | 0 |
| 0.02 to 0.05 | 5899 | 7.3e-06 | 9.6e-05 | 2.1e-04 | 0 |
| 0.05 to 0.1 | 7410 | 7.1e-06 | 1.2e-04 | 4.9e-04 | 0 |
| 0.1 to 0.3 | 30198 | 7.0e-06 | 2.2e-04 | 6.6e-04 | 0 |
| 0.3 to 99 | 48384 | 6.9e-06 | 5.5e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.8e-07, 3.3e-05, 2.4e-04; after the root step 2.3e-17, 9.1e-17, 1.8e-16.

G1, conditioned points that differ (all seeds): vertex 33325 chart 28 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 23071 chart 49 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 2633 chart 13 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 240 smallest gap 1.0e+00; vertex 10075 chart 33 settled 1 fails () exact 32 GPU 0 CPU 0 time 106 smallest gap 1.0e+00; vertex 35345 chart 68 settled 0 fails (iii) exact 32 GPU 14 CPU 14 time 109 smallest gap 1.0e+00; vertex 14442 chart 83 settled 1 fails () exact 5 GPU 13 CPU 5 time 600 smallest gap 1.0e+00; vertex 18060 chart 12 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 66 smallest gap 1.0e+00; vertex 24025 chart 7 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 232 smallest gap 1.0e+00; vertex 33833 chart 24 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 23455 chart 62 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 16023 chart 49 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 191 smallest gap 1.0e+00; vertex 14457 chart 83 settled 1 fails () exact 5 GPU 9 CPU 5 time 600 smallest gap 1.0e+00; vertex 374 chart 51 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 18176 chart 23 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 31500 chart 62 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 105 smallest gap 1.0e+00; vertex 22659 chart 62 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 22604 chart 24 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 49 smallest gap 1.0e+00; vertex 33100 chart 31 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 4598 chart 51 settled 0 fails (iii) exact 32 GPU 20 CPU 20 time 355 smallest gap 1.0e+00; vertex 35447 chart 36 settled 0 fails (iii) exact 32 GPU 17 CPU 17 time 90 smallest gap 1.0e+00; vertex 32109 chart 49 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 16023 chart 49 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 191 smallest gap 1.0e+00; vertex 31122 chart 13 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 265 smallest gap 1.0e+00; vertex 33100 chart 31 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 1519 chart 51 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 12132 chart 62 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 230 smallest gap 1.0e+00; vertex 35345 chart 68 settled 0 fails (iii) exact 32 GPU 14 CPU 14 time 109 smallest gap 1.0e+00; vertex 2633 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 240 smallest gap 1.0e+00; vertex 36748 chart 24 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 12, collision 0, w_meets 8, total 20. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -19.1178+0i: [2, 1]; y = -0.322933+0i: [2, 1]; y = 0.412467+0i: [2, 1]; y = 0.816298+0.218572i: [2, 1]; y = 0.816298-0.218572i: [2, 1]; y = -0.130133+0.24115i: [2, 1]; y = -0.130133-0.24115i: [2, 1]; y = 0.827971+1.07021i: [2, 1]; y = 0.827971-1.07021i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.86364, 3.34871, 3.45844, 3.55228, 3.55402, 3.57650, 3.80268, 3.98904, 4.06386, 4.22985, 4.47446, 4.64924, 4.66022, 4.70892, 4.73972, 4.84251, 4.84919, 4.87682, 5.45058, 5.59708.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1056768 | 864b2550d7e26223 |
| data/chart_map.png | 24279 | 5f9a460b419e10c1 |
| data/chart_meta.json | 33143 | ef5ac350d724975a |
| data/conformal_data.js | 21010 | c3e3685a1c367b56 |
| data/curve_data.js | 1511 | debb23902e5e107a |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 9, mono 1, metric 11, group 49, charts 8, page 1, browser 428, gate 98, gate31 98, gate35 111, gate41 99, gate42 96, gate43 100, gate-dyn 63. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.602423, -0.598098 of the disc, score 0.2269, 8 visible regions; 5 of 97 candidates admissible.

Puncture kinds: 11 honest, 1 with good reduction (D12).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9767, disc off centre 0.9889, dynamical plane start 1.0000, off centre 0.9891; before: agreement: disc start 0.9767, disc off centre 0.9889, dynamical plane start 1.0000, off centre 0.9891.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 864b2550d7e26223, data/chart_map.png 5f9a460b419e10c1, data/chart_meta.json ef5ac350d724975a, data/conformal_data.js c3e3685a1c367b56, data/curve_data.js debb23902e5e107a. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 80 | {"map size": 1024, "last line": "A1-m0029 rc 0 wall 80 s {'spec': 0, 'cover': 9, 'mono': 1, 'metric': 11, 'group': 49, 'charts': 8, 'page': 1} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 74 | {"result": "A1-m0029 close-up places 20 largest 9.9e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 20, with a result 20, no point kept 0"} |
| whole | 9 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 38018, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['6.6e-04', '0.0e+00', '1.7e-04', '1.1e-04', '0.0e+00', '1.6e-16', '6.3e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.3499081389207731, "nearest": "D12 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 429 | {"V2": [0.9767184035476718, 0.9889135254988913, 1, 0.9891493055555556], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.2072786737145566e-16, "V4 largest": 8.81239525796218e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 4, "multiplier": 0.40994994460788126, "marked": []}]} |
| build | 664 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "6 of 1930 conditioned points differ, 70 unconditioned; page data read in double: 4", "G1 seed 31": "4 of 1919 conditioned points differ, 81 unconditioned; page data read in double: 8", "G1 seed 35": "3 of 1932 conditioned points differ, 68 unconditioned; page data read in double: 5", "G1t seed 41": "0 of 1877 settled points differ (in double: 1); conditioned (G1) points left out: 50; G1 on this seed: 6 of 1927", "G1t seed 42": "0 of 1883 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 4 of 1927", "G1t seed 43": "0 of 1874 settled points differ (in double: 1); conditioned (G1) points left out:  |
| points | 253 | {"points that differ": 25, "wrong": 10, "by kind": {"right": 5, "wrong": 10, "mixed": 8, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [{"vertex": 2633, "chart": 13, "seeds": [32, 43], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 14442, "chart": 83, "seeds": [32], "shown": 13, "exact": 5, "how": "cycle", "multipliers": [0.201895726, 0.201895726], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 18060, "chart": 12, "seeds": [31], "shown": 0, "exact": 32, "how": "late", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 24025, "chart": 7, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["roots: ZeroDivisionError"], "cause": null}, {"vertex": 16023, "chart": 49, "seeds": [35, 42], "shown": 0, "exact": 32, "ho |
| display | 1181 | {"start": [0.6024232613852732, -0.5980984481176036], "score": 0.22694444444444445, "kinds": "11 honest, 1 with good reduction (D12)", "V1_errors": 0, "V2_new": [0.9767184035476718, 0.9889135254988913, 1, 0.9891493055555556], "pixels that differ from the page before": [0, 0]} |
| pictures | 347 | {"1280": {"seconds": 134.393, "ready": 101.964, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 211.549, "ready": 178.948, "still": true, "errors": [], "failed": [], "over": false}} |
