# A1-m0064: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0064 of A1-m0064, stratum A1, tau [1, 2, 5, 0, 2]. x: position of vertex 2 (frame of A1-m0064: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0064.json --h 0.06`; builder commit ; spec sha256 4401081e632f39bb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 11853, E 35565, F 23710, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26968, E 80910, F 53940, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 18 of 18 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 2, 'w_meets': 4, 'total': 16}; spec {'drop': 10, 'collision': 2, 'w_meets': 4, 'total': 16} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 5.08e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-15; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.66e-37; 7 vertex cycles, error 5.33e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.4259 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7967, median 4.4e-06, max 1.3e-04, over 1e-3: 0; x: n 7967, median 4.6e-06, max 2.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 71586, median 4.4e-06, max 1.4e-04; x: n 71586, median 4.5e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.0e-05, 3.5e-05, 1.0e-04; max x 1.3e-04, 1.2e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8550; holes 0; 56 charts | yes |
| P1 | < 1e-30 | closing errors 1.73e-81, 2.36e-80, 7.9e-82, 1.86e-81, 4.68e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1767 of 1767 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1770 of 1771 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 745339 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1958 conditioned points differ, 42 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1905 settled points differ (in double: 1); conditioned (G1) points left out: 45; G1 on this seed: 1 of 1950 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1913 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 0 of 1961 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 1 of 1952 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1895; G1s: 1 of 1895; left out: 55; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1902; G1s: 3 of 1902; left out: 49; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1916; G1s: 2 of 1916; left out: 42; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 8475 | 1.0e-05 | 5.9e-04 | 8.0e-04 | 0 |
| 0.02 to 0.05 | 5025 | 6.8e-06 | 5.4e-04 | 7.5e-04 | 0 |
| 0.05 to 0.1 | 7456 | 5.9e-06 | 5.8e-04 | 1.3e-03 | 0 |
| 0.1 to 0.3 | 29654 | 6.2e-06 | 1.8e-04 | 1.3e-03 | 0 |
| 0.3 to 99 | 20910 | 9.0e-06 | 8.4e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.9e-07, 6.0e-05, 6.1e-04; after the root step 2.5e-17, 1.0e-16, 1.1e-13.

G1, conditioned points that differ (all seeds): vertex 1263 chart 41 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 18809 chart 0 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 23126 chart 41 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 9002 chart 27 settled 1 fails () exact 2 GPU 0 CPU 0 time 600 smallest gap nan; vertex 9035 chart 27 settled 1 fails () exact 2 GPU 0 CPU 0 time 600 smallest gap nan; vertex 9069 chart 27 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 11695 chart 42 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 21621 chart 24 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 9069 chart 27 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 10, collision 2, w_meets 4, total 16. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = -0.413939+0i: [2, 1]; y = -0.114095+0i: [2, 1]; y = 0.0889561+0i: [2, 1]; y = 0.900764+0.134897i: [2, 1]; y = 0.900764-0.134897i: [2, 1]; y = 0.833927+1.21583i: [2, 1]; y = 0.833927-1.21583i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 1.90211, 2.51367, 2.64113, 2.96227, 3.54678, 3.61961, 3.69274, 4.04070, 4.56790, 4.77662, 4.79310, 4.95047, 5.02734, 5.13437, 5.25825, 5.28225, 5.40488, 5.44884, 5.50367, 5.58650.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 688128 | 3f89f82df160ba75 |
| data/chart_map.png | 20044 | 9f6d6fb1b594a825 |
| data/chart_meta.json | 21163 | 876b1c00fee59eff |
| data/conformal_data.js | 14537 | 6d01bcc9e9899a39 |
| data/curve_data.js | 1467 | e12b5632114b3496 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 8, mono 1, metric 25, group 19, charts 5, page 1, browser 775, gate 140, gate31 135, gate35 134, gate41 157, gate42 159, gate43 172, gate-dyn 114. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.145437, 0.051672 of the disc, score 0.0000, 1 visible regions; 74 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 3f89f82df160ba75, data/chart_map.png 9f6d6fb1b594a825, data/chart_meta.json 876b1c00fee59eff, data/conformal_data.js 6d01bcc9e9899a39, data/curve_data.js e12b5632114b3496. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 60 | {"map size": 1024, "last line": "A1-m0064 rc 0 wall 60 s {'spec': 1, 'cover': 8, 'mono': 1, 'metric': 25, 'group': 19, 'charts': 5, 'page': 1} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 114 | {"result": "A1-m0064 close-up places 18 largest 3.5e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 6 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 26968, "in no chart": 0, "over 1e-3": 13, "no value": 0, "tool says": "FAILED", "largest, coefficients and marked points": "['1.3e-03', '0.0e+00', '2.3e-04', '1.0e-04', '1.6e-16', '0.0e+00', '4.8e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.3472946536431567, "nearest": "C2 collision", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.8808619846431248, "marked": []}]} |
| v2 | 777 | {"V2": [0.9994456762749445, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.1138448263903149e-16, "V4 largest": 1.0547118733938987e-15, "attracting cycles, start view": [{"period": 1, "multiplier": 0.8808619846431248, "marked": []}], "attracting cycles, second view": []} |
| build | 602 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "2 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 2", "G1 seed 31": "3 of 1951 conditioned points differ, 49 unconditioned; page data read in double: 3", "G1 seed 35": "2 of 1958 conditioned points differ, 42 unconditioned; page data read in double: 1", "G1t seed 41": "1 of 1905 settled points differ (in double: 1); conditioned (G1) points left out: 45; G1 on this seed: 1 of 1950", "G1t seed 42": "0 of 1913 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 0 of 1961", "G1t seed 43": "1 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 1 |
| points | 185 | {"points that differ": 8, "wrong": 1, "by kind": {"right": 0, "wrong": 1, "mixed": 5, "noanswer_colour": 0, "noanswer_none": 2}, "wrong points": [{"vertex": 9069, "chart": 27, "seeds": [35, 43], "shown": 0, "exact": 2, "how": "cycle", "multipliers": [], "fixed": ["0.74850819", "1.25359899", "61.1723396", "3545134.74"], "cause": null}], "wrong points without a known cause": [9069], "compared": 11722, "wrong, drawn points": 2, "wrong per 1000": 0.17061934823408975} |
| display | 1346 | {"start": [-0.14543683858970405, 0.05167200126255317], "score": 0, "kinds": "10 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 488 | {"1280": {"seconds": 140.796, "ready": 108.452, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 346.422, "ready": 313.942, "still": true, "errors": [], "failed": [], "over": false}} |
