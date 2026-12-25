# A1-m0082: page for the genus 4 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0082 of A1-m0082, stratum A1, tau [0, 0, 0, 6, 1, 2]. x: position of vertex 1 (frame of A1-m0082: vertices 4, 5, 6 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0082.json --h 0.06`; builder commit ; spec sha256 a0a8e789c6e24e74. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 36202, E 108624, F 72416, chi -6, bad edges 0, components 1, links ok True; final mesh: V 56805, E 170433, F 113622, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 52 of 52 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 0, 'w_meets': 18, 'total': 42}; spec {'drop': 24, 'collision': 0, 'w_meets': 18, 'total': 42} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 2.22e-40 (160 bits) | yes |
| U2 | < 1e-8 | -6.39e-14; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.53e-36; 14 vertex cycles, error 1.04e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference -4.12e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4849 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7645, median 4.0e-06, max 9.3e-05, over 1e-3: 0; x: n 7645, median 4.2e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 144018, median 4.1e-06, max 9.3e-05; x: n 144018, median 4.2e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.1e-05, 4.5e-05; max x 4.4e-05, 1.2e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8759; holes 0; 110 charts | yes |
| P1 | < 1e-30 | closing errors 1.91e-79, 3.83e-79, 2.48e-79, 2.07e-78, 6.77e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1765 of 1765 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1778 of 1778 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.5e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1474928 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1967 conditioned points differ, 33 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1956 settled points differ (in double: 3); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1971 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1952 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1977 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1951 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1976 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1940; G1s: 0 of 1940; left out: 27; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1949; G1s: 2 of 1949; left out: 20; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1945; G1s: 0 of 1945; left out: 21; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18133 | 5.6e-06 | 8.1e-05 | 1.0e+00 | 72 |
| 0.02 to 0.05 | 10080 | 6.8e-06 | 9.8e-05 | 2.4e-04 | 0 |
| 0.05 to 0.1 | 9935 | 7.6e-06 | 1.9e-04 | 3.8e-04 | 0 |
| 0.1 to 0.3 | 40517 | 9.3e-06 | 1.7e-04 | 6.0e-04 | 0 |
| 0.3 to 99 | 65199 | 6.8e-06 | 5.9e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.9e-07, 9.1e-01, 1.0e+00; after the root step 2.0e-17, 9.1e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 41880 chart 105 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 2056 chart 20 settled 1 fails () exact 0 GPU 22 CPU 0 time 600 smallest gap nan; vertex 49871 chart 30 settled 0 fails (iii) exact 0 GPU 19 CPU 0 time 600 smallest gap nan; vertex 47970 chart 59 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 34537 chart 97 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 2056 chart 20 settled 1 fails () exact 0 GPU 22 CPU 0 time 600 smallest gap nan; vertex 7767 chart 75 settled 1 fails () exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 19569 chart 56 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 24, collision 0, w_meets 18, total 42. 0/0 places: 19. Cycle types over the branch candidates that are not trivial: y = -2.67629+0i: [2, 1, 1]; y = -0.373651+0i: [2, 1, 1]; y = 0.170163+0i: [2, 1, 1]; y = 5.87672+0i: [2, 1, 1]; y = 0.473556+0.0373644i: [2, 1, 1]; y = 0.473556-0.0373644i: [2, 1, 1]; y = 2.09862+0.165585i: [2, 1, 1]; y = 2.09862-0.165585i: [2, 1, 1]; y = -0.818425+0.574614i: [2, 1, 1]; y = -0.818425-0.574614i: [2, 1, 1]; y = -0.25222+0.96767i: [2, 1, 1]; y = -0.25222-0.96767i: [2, 1, 1]; y = 1+0i: [2, 2].

Shortest distinct translation lengths: 3.43857, 3.43883, 3.77307, 3.77330, 4.65472, 4.65495, 5.15633, 5.15657, 5.60899, 5.60919, 5.66051, 5.66072.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1351680 | af5c839e740fd55e |
| data/chart_map.png | 28167 | 2a2604b3b562e8e5 |
| data/chart_meta.json | 43618 | b6ced2fca07e36fa |
| data/conformal_data.js | 36715 | c601e53952cff13f |
| data/curve_data.js | 61103 | f7fd76617959f56c |

Total 1.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 19, mono 2, metric 50, group 148, charts 17, page 1, browser 994, gate 159, gate31 170, gate35 153, gate41 139, gate42 129, gate43 152, gate-dyn 96. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 6 = the root. w_meets = the root meets a vertex. x = x1, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.182184, 0.679921 of the disc, score 0.0000, 1 visible regions; 64 of 97 candidates admissible.

Puncture kinds: 24 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin af5c839e740fd55e, data/chart_map.png 2a2604b3b562e8e5, data/chart_meta.json b6ced2fca07e36fa, data/conformal_data.js c601e53952cff13f, data/curve_data.js f7fd76617959f56c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 238 | {"map size": 1024, "last line": "A1-m0082 rc 0 wall 238 s {'spec': 1, 'cover': 19, 'mono': 2, 'metric': 50, 'group': 148, 'charts': 17, 'page': 1} peak GB 2.0", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 22 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 125 | {"result": "A1-m0082 close-up places 50 largest 2.3e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 50, with a result 50, no point kept 0"} |
| whole | 3 | {"step limit of the page": "1e-8", "vertices": 56805, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['4.0e-04', '2.2e-04', '1.9e-04', '7.7e-05', '0.0e+00', '1.6e-16', '0.0e+00', '6.0e-04']"} |
| opening | 3 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.31359951988928536, "nearest": "D18 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.7577862414409571, "marked": []}]} |
| v2 | 995 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 9.510156353773784e-17, "V4 largest": 7.216449660063518e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.7577862414409571, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.5162750033729362, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 999 | {"checks": "31, failed ['G1t seed 41', 'G1t seed 42', 'G1t seed 43'], failed and shown ['G1 seed 31']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "0 of 1967 conditioned points differ, 33 unconditioned; page data read in double: 0", "G1 seed 31": "3 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 1", "G1 seed 35": "0 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 0", "G1t seed 41": "3 of 1956 settled points differ (in double: 3); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1971", "G1t seed 42": "1 of 1952 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1977", "G1t seed 43": "1 of 1951 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1 |
| points | 83 | {"points that differ": 7, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 5, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "compared": 11826, "wrong, drawn points": 0, "wrong per 1000": 0.0} |
| display | 1667 | {"start": [-0.18218417625318953, 0.6799206021119865], "score": 0, "kinds": "24 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0], "V2 display gate": "passed"} |
| pictures | 620 | {"1280": {"seconds": 191.434, "ready": 159.098, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 427.925, "ready": 395.449, "still": true, "errors": [], "failed": [], "over": false}} |
