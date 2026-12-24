# A1-m0040: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0040 of A1-m0040, stratum A1, tau [5, 5, 1, 0, 2]. x: position of vertex 2 (frame of A1-m0040: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0040.json --h 0.06`; builder commit 175f4a48f; spec sha256 f3491f9ea965bae2. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 11861, E 35589, F 23726, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27795, E 83391, F 55594, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 18 of 18 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 5, 'total': 16}; spec {'drop': 11, 'collision': 0, 'w_meets': 5, 'total': 16} | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 4.73e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.15e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.92e-37; 6 vertex cycles, error 1.06e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.25e-11; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0884 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8410, median 4.3e-06, max 9.9e-05, over 1e-3: 0; x: n 8410, median 4.1e-06, max 2.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 78097, median 4.4e-06, max 1.2e-04; x: n 78097, median 4.1e-06, max 2.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 3.7e-05, 8.0e-05; max x 1.4e-04, 2.2e-04, 2.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8473; holes 0; 63 charts | yes |
| P1 | < 1e-30 | closing errors 1.96e-81, 3.3e-81, 4.11e-81, 9.5e-80, 3.4e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1755 of 1755 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1747 of 1747 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 833848 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1904 settled points differ (in double: 1); conditioned (G1) points left out: 46; G1 on this seed: 2 of 1950 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1915 settled points differ (in double: 1); conditioned (G1) points left out: 31; G1 on this seed: 2 of 1946 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1922 settled points differ (in double: 2); conditioned (G1) points left out: 29; G1 on this seed: 2 of 1951 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1908; G1s: 2 of 1908; left out: 42; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1928; G1s: 2 of 1928; left out: 32; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1940; G1s: 0 of 1940; left out: 20; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 8158 | 1.1e-05 | 3.2e-04 | 4.5e-04 | 0 |
| 0.02 to 0.05 | 5009 | 8.5e-06 | 3.2e-04 | 6.7e-04 | 0 |
| 0.05 to 0.1 | 6052 | 6.2e-06 | 3.9e-04 | 8.7e-04 | 0 |
| 0.1 to 0.3 | 33160 | 5.5e-06 | 1.9e-04 | 6.3e-04 | 0 |
| 0.3 to 99 | 25656 | 9.0e-06 | 7.8e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.7e-07, 3.4e-05, 1.1e-03; after the root step 2.4e-17, 9.0e-17, 1.2e-12.

G1, conditioned points that differ (all seeds): vertex 1 chart 45 settled 0 fails (iii) exact 0 GPU 12 CPU 12 time 600 smallest gap nan; vertex 25101 chart 7 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 868 chart 0 settled 1 fails () exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 2549 chart 0 settled 1 fails () exact 5 GPU 0 CPU 0 time 600 smallest gap nan; vertex 4687 chart 0 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 3994 chart 0 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 2549 chart 0 settled 1 fails () exact 5 GPU 0 CPU 0 time 600 smallest gap nan; vertex 5355 chart 45 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 14453 chart 34 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 2549 chart 0 settled 1 fails () exact 5 GPU 0 CPU 0 time 600 smallest gap nan; vertex 22315 chart 57 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 2549 chart 0 settled 1 fails () exact 5 GPU 0 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 11, collision 0, w_meets 5, total 16. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.108267+0i: [2, 1]; y = 0.793863+0i: [2, 1]; y = 6.62576+0i: [2, 1]; y = 0.218939+0.699627i: [2, 1]; y = 0.218939-0.699627i: [2, 1]; y = 3.51711+0.83659i: [2, 1]; y = 3.51711-0.83659i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.38682, 2.43333, 2.78877, 3.08612, 3.13331, 3.46745, 3.80301, 3.82279, 3.98628, 4.77364, 4.79647, 4.80127, 4.86667, 5.20207, 5.26267, 5.28183, 5.33720, 5.71849, 5.84283, 5.89263.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 774144 | 9a677b9a616cc27a |
| data/chart_map.png | 19920 | 99346455e1ba6276 |
| data/chart_meta.json | 23846 | fd7c28c30977806f |
| data/conformal_data.js | 14643 | 3278bfa05e56b2be |
| data/curve_data.js | 1295 | 0ea20acbe5a3df24 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 19, group 13, charts 4, page 0, browser 720, gate 100, gate31 102, gate35 100, gate41 104, gate42 100, gate43 101, gate-dyn 68. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.465141, 0.124634 of the disc, score 0.0000, 1 visible regions; 81 of 97 candidates admissible.

Puncture kinds: 10 honest, 1 with good reduction (D3).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 9a677b9a616cc27a, data/chart_map.png 99346455e1ba6276, data/chart_meta.json fd7c28c30977806f, data/conformal_data.js 3278bfa05e56b2be, data/curve_data.js 0ea20acbe5a3df24. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 45 | {"map size": 1024, "last line": "A1-m0040 rc 0 wall 45 s {'spec': 1, 'cover': 6, 'mono': 1, 'metric': 19, 'group': 13, 'charts': 4, 'page': 0} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": false} |
| model | 0 | {"done": "nothing to do"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 100 | {"result": "A1-m0040 close-up places 16 largest 1.2e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 5 | {"same charts": true, "step limit of the page": "1e-8", "vertices": 27795, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['4.7e-04', '0.0e+00', '2.8e-04', '1.2e-04', '0.0e+00', '1.6e-16', '8.7e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.19560850095779078, "nearest": "D10 drop", "level": 0.15, "fits": true, "cycles": [{"period": 2, "multiplier": 0.7059924678699994, "marked": []}]} |
| v2 | 721 | {"V2": [1, 0.9988913525498891, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.2679494502570802e-16, "V4 largest": 8.049116928532385e-16, "attracting cycles, start view": [{"period": 2, "multiplier": 0.7059924678699994, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 5.149099525553295e-05, "marked": []}]} |
| build | 676 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "3 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 3", "G1 seed 31": "3 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 3", "G1 seed 35": "0 of 1960 conditioned points differ, 40 unconditioned; page data read in double: 0", "G1t seed 41": "1 of 1904 settled points differ (in double: 1); conditioned (G1) points left out: 46; G1 on this seed: 2 of 1950", "G1t seed 42": "1 of 1915 settled points differ (in double: 1); conditioned (G1) points left out: 31; G1 on this seed: 2 of 1946", "G1t seed 43": "2 of 1922 settled points differ (in double: 2); conditioned (G1) points left out: 29; G1 on this seed:  |
| points | 86 | {"points that differ": 9, "wrong": 0, "by kind": {"right": 1, "wrong": 0, "mixed": 7, "noanswer_colour": 0, "noanswer_none": 1}, "wrong points": []} |
| display | 1301 | {"start": [0.46514138688437834, 0.12463425898196157], "score": 0, "kinds": "10 honest, 1 with good reduction (D3)", "V1_errors": 0, "V2_new": [1, 0.9988913525498891, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 448 | {"1280": {"seconds": 142.868, "ready": 110.589, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 304.169, "ready": 271.829, "still": true, "errors": [], "failed": [], "over": false}} |
