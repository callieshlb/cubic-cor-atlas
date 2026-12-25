# A1-m0049: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0049 of A1-m0049, stratum A1, tau [0, 2, 1, 5, 1]. x: position of vertex 2 (frame of A1-m0049: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0049.json --h 0.06`; builder commit ; spec sha256 f8d1e9a6810ad34e. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9776, E 29334, F 19556, chi -2, bad edges 0, components 1, links ok True; final mesh: V 23366, E 70104, F 46736, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 5, 'w_meets': 3, 'total': 18}; spec {'drop': 10, 'collision': 5, 'w_meets': 3, 'total': 18} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 3.28e-40 (160 bits) | yes |
| U2 | < 1e-8 | 6.57e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.43e-37; 7 vertex cycles, error 1.28e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1548 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8010, median 4.3e-06, max 7.6e-05, over 1e-3: 0; x: n 8010, median 4.3e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 62674, median 4.2e-06, max 1.0e-04; x: n 62674, median 4.2e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 3.9e-05, 8.1e-05; max x 3.1e-05, 9.0e-05, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8557; holes 0; 71 charts | yes |
| P1 | < 1e-30 | closing errors 3.58e-81, 2.18e-81, 2.92e-81, 1.41e-81, 1.84e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9928, disc off centre 0.9945, dynamical plane start 1.0000, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1770 of 1772 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1767 of 1767 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.1e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 936416 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1972 conditioned points differ, 28 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1957 conditioned points differ, 43 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1958 conditioned points differ, 42 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1928 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 2 of 1960 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1944 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 2 of 1963 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1946 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 2 of 1966 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1952; G1s: 0 of 1952; left out: 20; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1946; G1s: 1 of 1946; left out: 11; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1937; G1s: 0 of 1937; left out: 21; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 1723, 0 of 2022; conditioned 0 of 2025, 9 of 1854, 0 of 2022 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6580 | 8.3e-06 | 5.5e-05 | 2.4e-04 | 0 |
| 0.02 to 0.05 | 5334 | 6.0e-06 | 1.6e-04 | 8.0e-04 | 0 |
| 0.05 to 0.1 | 6625 | 5.1e-06 | 3.3e-04 | 8.7e-04 | 0 |
| 0.1 to 0.3 | 20836 | 6.6e-06 | 9.1e-05 | 6.2e-04 | 0 |
| 0.3 to 99 | 23238 | 9.8e-06 | 7.2e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.4e-07, 5.5e-05, 4.0e-03; after the root step 1.4e-17, 8.4e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 10414 chart 15 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 18432 chart 68 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 18006 chart 36 settled 1 fails () exact 32 GPU 0 CPU 32 time 84 smallest gap 1.0e+00; vertex 22816 chart 30 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 239 smallest gap 1.0e+00; vertex 1622 chart 50 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 102 smallest gap 1.0e+00; vertex 18432 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 20683 chart 50 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 117 smallest gap 1.0e+00; vertex 1622 chart 50 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 102 smallest gap 1.0e+00; vertex 19755 chart 15 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 307 smallest gap 1.0e+00; vertex 18432 chart 68 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 20683 chart 50 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 117 smallest gap 1.0e+00; vertex 20904 chart 0 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 10, collision 5, w_meets 3, total 18. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1]; y = 0.666667+0i: [2, 1]; y = 0.0341395+0i: [2, 1]; y = 0.567639+0.0197183i: [2, 1]; y = 0.567639-0.0197183i: [2, 1]; y = 0.595847+0.136453i: [2, 1]; y = 0.595847-0.136453i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 2.19863, 2.42751, 3.07713, 3.28960, 3.39523, 3.54366, 3.81918, 4.01492, 4.12945, 4.39727, 4.65332, 4.76988, 4.85501, 4.98486, 5.21380, 5.23528, 5.48484, 5.52223, 5.63012, 5.63505.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 872448 | fc7ef5690ae6b9c7 |
| data/chart_map.png | 19964 | b705db8eb9354c25 |
| data/chart_meta.json | 27528 | 7668dd005210ddd0 |
| data/conformal_data.js | 15115 | 8ff7eec5dc507310 |
| data/curve_data.js | 1361 | 255df43c7a76ce71 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 5, mono 1, metric 10, group 14, charts 5, page 1, browser 405, gate 104, gate31 108, gate35 107, gate41 107, gate42 100, gate43 101, gate-dyn 97. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.524139, -0.460483 of the disc, score 0.3900, 4 visible regions; 10 of 97 candidates admissible.

Puncture kinds: 9 honest, 1 with good reduction (D3).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9928, disc off centre 0.9945, dynamical plane start 0.9987, off centre 0.9996; before: agreement: disc start 0.9928, disc off centre 0.9945, dynamical plane start 1.0000, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin fc7ef5690ae6b9c7, data/chart_map.png b705db8eb9354c25, data/chart_meta.json 7668dd005210ddd0, data/conformal_data.js 8ff7eec5dc507310, data/curve_data.js 255df43c7a76ce71. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 37 | {"map size": 1024, "last line": "A1-m0049 rc 0 wall 37 s {'spec': 1, 'cover': 5, 'mono': 1, 'metric': 10, 'group': 14, 'charts': 5, 'page': 1} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 89 | {"result": "A1-m0049 close-up places 18 largest 1.5e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 6 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 23366, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['8.7e-04', '0.0e+00', '1.6e-04', '8.9e-05', '1.6e-16', '0.0e+00', '1.7e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.32887710778946094, "nearest": "D2 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.6927007814565173, "marked": []}]} |
| v2 | 406 | {"V2": [0.9927937915742794, 0.9944567627494457, 1, 0.9995659722222222], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 8.142522737134769e-17, "V4 largest": 1.0547118733938987e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.6927007814565173, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 2, "multiplier": 0.9048860503906144, "marked": []}]} |
| build | 97 | {"checks": "31, failed ['G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "1 of 1972 conditioned points differ, 28 unconditioned; page data read in double: 2", "G1 seed 31": "2 of 1957 conditioned points differ, 43 unconditioned; page data read in double: 0", "G1 seed 35": "3 of 1958 conditioned points differ, 42 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1928 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 2 of 1960", "G1t seed 42": "0 of 1944 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 2 of 1963", "G1t seed 43": "1 of 1946 settled points differ (in double: 0); conditioned (G1) poin |
| points | 101 | {"points that differ": 8, "wrong": 2, "by kind": {"right": 1, "wrong": 2, "mixed": 5, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 18006, "chart": 36, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.99105831", "3.07127742", "5.31650253"], "cause": null}, {"vertex": 22816, "chart": 30, "seeds": [35], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "2.63285949", "2.67124113", "2.83151123"], "cause": null}], "wrong points without a known cause": [18006, 22816], "compared": 11776, "wrong, drawn points": 2, "wrong per 1000": 0.16983695652173914} |
| display | 926 | {"start": [-0.5241388683632351, -0.4604832126968528], "score": 0.38999999999999996, "kinds": "9 honest, 1 with good reduction (D3)", "V1_errors": 0, "V2_new": [0.9927937915742794, 0.9944567627494457, 0.9986979166666666, 0.9995659722222222], "pixels that differ from the page before": [0, 0]} |
| pictures | 314 | {"1280": {"seconds": 122.318, "ready": 89.971, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 191.332, "ready": 158.784, "still": true, "errors": [], "failed": [], "over": false}} |
