# A1-m0047: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0047 of A1-m0047, stratum A1, tau [0, 5, 2, 1, 2]. x: position of vertex 2 (frame of A1-m0047: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0047.json --h 0.06`; builder commit db1596233; spec sha256 3a47ed811fefefea. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 13962, E 41904, F 27936, chi -6, bad edges 0, components 1, links ok True; final mesh: V 42989, E 128985, F 85990, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16}; spec {'drop': 12, 'collision': 1, 'w_meets': 3, 'total': 16} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 1.50e-40 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.73e-37; 13 vertex cycles, error 8.58e-37 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.14e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.5134 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8459, median 4.2e-06, max 5.9e-05, over 1e-3: 0; x: n 8459, median 4.0e-06, max 7.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 121021, median 4.2e-06, max 8.1e-05; x: n 121021, median 4.0e-06, max 8.1e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.5e-05, 2.0e-05; max x 8.6e-06, 9.6e-06, 1.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8252; holes 0; 67 charts | yes |
| P1 | < 1e-30 | closing errors 3.13e-81, 2.54e-81, 7.5e-82, 6.47e-82, 2.84e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1794 of 1796 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1784 of 1785 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 900499 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 2 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1970 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1981 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1973 settled points differ (in double: 1); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1981 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 0 of 1980 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1965; G1s: 0 of 1965; left out: 12; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1973; G1s: 0 of 1974; left out: 10; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1968; G1s: 1 of 1968; left out: 11; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2023, 0 of 1966; conditioned 0 of 2025, 0 of 2024, 0 of 1989 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3858 | 6.1e-06 | 4.6e-03 | 4.8e-02 | 34 |
| 0.02 to 0.05 | 5830 | 4.5e-06 | 4.1e-05 | 1.6e-03 | 0 |
| 0.05 to 0.1 | 5260 | 4.3e-06 | 3.9e-05 | 1.1e-04 | 0 |
| 0.1 to 0.3 | 17388 | 5.8e-06 | 5.9e-05 | 1.9e-04 | 0 |
| 0.3 to 99 | 88621 | 6.4e-06 | 4.0e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.9e-07, 6.4e-01, 1.0e+00; after the root step 1.5e-17, 5.7e-01, 7.2e-01.

G1, conditioned points that differ (all seeds): vertex 33822 chart 39 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 396 smallest gap 1.0e+00; vertex 39670 chart 31 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 37059 chart 39 settled 1 fails () exact 32 GPU 0 CPU 32 time 34 smallest gap 1.0e+00; vertex 909 chart 43 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 303 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 12, collision 1, w_meets 3, total 16. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.918798+0i: [2, 1, 1]; y = 1.12371+0i: [2, 1, 1]; y = 0.413043+0.0308257i: [2, 1, 1]; y = 0.413043-0.0308257i: [2, 1, 1]; y = 0.262722+0.138534i: [2, 1, 1]; y = 0.262722-0.138534i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = 0.666667+0i: [4]; y = inf: [4].

Shortest distinct translation lengths: 2.85490, 3.16223, 3.59303, 3.63811, 3.88230, 4.31173, 4.33125, 4.36595, 4.69557, 4.74612, 4.75895, 4.85639, 4.89303, 5.02115, 5.12195, 5.24693, 5.32453, 5.32761, 5.45632, 5.54459.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 823296 | cc3808ee63378f51 |
| data/chart_map.png | 24001 | e72f6f71330d626b |
| data/chart_meta.json | 28092 | 11558e2efeead290 |
| data/conformal_data.js | 23884 | d2b975ce972f5cb9 |
| data/curve_data.js | 2593 | 098ddc31d6774e12 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 19, group 193, charts 8, page 1, browser 320, gate 97, gate31 98, gate35 95, gate41 96, gate42 89, gate43 98, gate-dyn 101. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.168188, -0.291310 of the disc, score 0.4639, 3 visible regions; 19 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin cc3808ee63378f51, data/chart_map.png e72f6f71330d626b, data/chart_meta.json 11558e2efeead290, data/conformal_data.js d2b975ce972f5cb9, data/curve_data.js 098ddc31d6774e12. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 229 | {"map size": 1024, "last line": "A1-m0047 rc 0 wall 229 s {'spec': 1, 'cover': 7, 'mono': 1, 'metric': 19, 'group': 193, 'charts': 8, 'page': 1} peak GB 1.7", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 11 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 60 | {"result": "A1-m0047 close-up places 16 largest 1.4e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 42989, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.2e-04', '0.0e+00', '8.2e-05', '6.7e-05', '1.6e-16', '0.0e+00', '3.3e-04']"} |
| opening | 2 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.699571964148487, "nearest": "W3 w_meets", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.4384047431065757, "marked": []}]} |
| v2 | 1 | {"V2": [0.9988913525498891, 0.9983370288248337, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.0003654248735436e-16, "V4 largest": 9.43689570931383e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.4384047431065757, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "0 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 2", "G1 seed 31": "1 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 1", "G1 seed 35": "2 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1970 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1981", "G1t seed 42": "0 of 1973 settled points differ (in double: 1); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1981", "G1t seed 43": "0 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 o |
| points | 66 | {"points that differ": 4, "wrong": 2, "by kind": {"right": 1, "wrong": 2, "mixed": 1, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 37059, "chart": 39, "seeds": [35], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.45590282", "1.94470567", "2.18136639"], "cause": null}, {"vertex": 909, "chart": 43, "seeds": [41], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.01504629", "1.0879708", "3.4511354"], "cause": null}], "wrong points without a known cause": [37059, 909], "points gate": "stated, not stopping (the owner, 2026-12-24 22:05Z)"} |
| display | 472 | {"start": [-0.16818777216816624, -0.2913097666070824], "score": 0.46388888888888885, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9988913525498891, 0.9983370288248337, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 284 | {"1280": {"seconds": 108.396, "ready": 76.044, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 174.538, "ready": 142.007, "still": true, "errors": [], "failed": [], "over": false}} |
