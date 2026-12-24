# A1-m0050: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0050 of A1-m0050, stratum A1, tau [1, 0, 2, 5, 2]. x: position of vertex 2 (frame of A1-m0050: vertices 1, 4, 5 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0050.json --h 0.06`; builder commit 175f4a48f; spec sha256 cf2af1a8f451bfb4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 8472, E 25422, F 16948, chi -2, bad edges 0, components 1, links ok True; final mesh: V 24271, E 72819, F 48546, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 4, 'total': 16}; spec {'drop': 11, 'collision': 1, 'w_meets': 4, 'total': 16} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 3.88e-40 (160 bits) | yes |
| U2 | < 1e-8 | 7.11e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.44e-35; 6 vertex cycles, error 3.56e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.4277 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8401, median 4.2e-06, max 8.6e-05, over 1e-3: 0; x: n 8401, median 4.2e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 68075, median 4.1e-06, max 1.1e-04; x: n 68075, median 4.3e-06, max 1.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 2.1e-05; max x 9.8e-06, 1.4e-05, 3.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8695; holes 0; 57 charts | yes |
| P1 | < 1e-30 | closing errors 3.63e-80, 2.35e-78, 2.79e-82, 1.18e-81, 3.27e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9745, disc off centre 0.9667, dynamical plane start 0.7717, off centre 0.9622 | **NO** |
| V2s start view | raw, no level | 1672 of 1673 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1666 of 1670 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e+00, over 1e-4: 3.77 %, over 1e-3: 1.50 %; cycle used for captures: max 1.3e+00, over 1e-4: 3.82 %, over 1e-3: 1.50 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 759041 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1854 conditioned points differ, 146 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1825 conditioned points differ, 175 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1832 conditioned points differ, 168 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1809 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1825 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1838 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1853 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1827 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 1 of 1846 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1841; G1s: 0 of 1843; left out: 13; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1811; G1s: 0 of 1812; left out: 14; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1821; G1s: 0 of 1822; left out: 11; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1802, 0 of 1846, 0 of 691; conditioned 1 of 1819, 0 of 1854, 2 of 697 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4624 | 5.4e-06 | 1.6e-02 | 8.2e-02 | 71 |
| 0.02 to 0.05 | 5259 | 5.6e-06 | 1.6e-04 | 3.2e-02 | 15 |
| 0.05 to 0.1 | 7406 | 5.9e-06 | 4.9e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 28129 | 6.2e-06 | 7.3e-05 | 2.3e-04 | 0 |
| 0.3 to 99 | 22597 | 9.6e-06 | 6.9e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 6.4e-01, 7.7e-01; after the root step 2.0e-17, 6.4e-01, 7.7e-01.

G1, conditioned points that differ (all seeds): vertex 18590 chart 19 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 33 time 600 smallest gap 6.9e-01; vertex 1443 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 60 smallest gap 5.6e-01; vertex 14526 chart 56 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 8.8e-01; vertex 15890 chart 39 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 6.8e-01; vertex 5541 chart 48 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 114 smallest gap 8.1e-01; vertex 12519 chart 39 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 9.7e-01; vertex 14526 chart 56 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 8.8e-01; vertex 15890 chart 39 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 6.8e-01; vertex 1679 chart 0 settled 0 fails (iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.1e-01; vertex 15333 chart 54 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 3.6e-01; vertex 16059 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 64 smallest gap 5.7e-01.

## Places

Sheets 3. Punctures: drop 11, collision 1, w_meets 4, total 16. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.666667+0i: [2, 1]; y = -0.0790371+0.180036i: [2, 1]; y = -0.0790371-0.180036i: [2, 1]; y = 0.899976+0.20937i: [2, 1]; y = 0.899976-0.20937i: [2, 1]; y = 0.493876+0.504764i: [2, 1]; y = 0.493876-0.504764i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 1.90207, 2.51411, 2.64095, 2.96204, 3.54643, 3.61992, 3.69283, 4.04087, 4.56787, 4.77693, 4.79332, 4.95008, 5.02822, 5.13446, 5.25784, 5.28190, 5.40462, 5.44906, 5.50362, 5.58633.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 700416 | 938e48ccc9a32cfd |
| data/chart_map.png | 20322 | 65248a32bec86fe3 |
| data/chart_meta.json | 22020 | 7f58f946b6fe1a1f |
| data/conformal_data.js | 14546 | 74018603872b43b4 |
| data/curve_data.js | 3651 | 017bfba4db6a4a30 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 3, mono 1, metric 14, group 11, charts 4, page 0, browser 357, gate 103, gate31 99, gate35 101, gate41 94, gate42 93, gate43 91, gate-dyn 56. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.302184, -0.523398 of the disc, score 0.4981, 8 visible regions; 8 of 97 candidates admissible.

Puncture kinds: 10 honest, 1 with good reduction (D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9745, disc off centre 0.9667, dynamical plane start 1.0000, off centre 0.9622; before: agreement: disc start 0.9745, disc off centre 0.9667, dynamical plane start 0.7717, off centre 0.9622.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 938e48ccc9a32cfd, data/chart_map.png 65248a32bec86fe3, data/chart_meta.json 7f58f946b6fe1a1f, data/conformal_data.js 74018603872b43b4, data/curve_data.js 017bfba4db6a4a30. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 34 | {"map size": 1024, "last line": "A1-m0050 rc 0 wall 34 s {'spec': 0, 'cover': 3, 'mono': 1, 'metric': 14, 'group': 11, 'charts': 4, 'page': 0} peak GB 0.4", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 5 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 73 | {"result": "A1-m0050 close-up places 16 largest 9.8e-05 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 24271, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.3e-04', '0.0e+00', '1.0e-04', '1.1e-04', '1.6e-16', '0.0e+00', '1.6e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.044836558128951196, 0.16733231297376125], "candidate": 3, "distance": 0.26091734476990125, "nearest": "D8 drop", "level": 0.15, "fits": true, "cycles": [{"period": 2, "multiplier": 3.51101527414488e-88, "marked": [0, 1]}]} |
| v2 | 1 | {"V2": [0.9745011086474501, 0.9667405764966741, 0.7717013888888888, 0.9622395833333334], "passed": {"V1": true, "V2": false, "V3": true, "V4": true}, "opening point": [0.044836558128951196, 0.16733231297376125], "V3 largest": 1.0978264459458794e-16, "V4 largest": 9.298117831235686e-16, "attracting cycles, start view": [{"period": 2, "multiplier": 3.51101527414488e-88, "marked": [0, 1]}], "attracting cycles, second view": [{"period": 2, "multiplier": 7.3126529411052235e-90, "marked": [0, 1]}], "V2 missed views": [2], "V2 gate": "MISSED (stated, M3 ruling 10:40Z)"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['V2', 'G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 1.3e+00, over 1e-4: 3.77 %, over 1e-3: 1.50 %; cycle used for captures: max 1.3e+00, over 1e-4: 3.82 %, over 1e-3: 1.50 %", "G1": "1 of 1854 conditioned points differ, 146 unconditioned; page data read in double: 3", "G1 seed 31": "3 of 1825 conditioned points differ, 175 unconditioned; page data read in double: 3", "G1 seed 35": "1 of 1832 conditioned points differ, 168 unconditioned; page data read in double: 2", "G1t seed 41": "0 of 1809 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1825", "G1t seed 42": "0 of 1838 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1853", "G1t seed 43": "0 of 1827 settled points differ (in double: 1); conditioned (G1) points l |
| points | 84 | {"points that differ": 9, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 9, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 859 | {"start": [-0.3021838885585821, -0.5233978482121951], "score": 0.4980555555555556, "kinds": "10 honest, 1 with good reduction (D11)", "V1_errors": 0, "V2_new": [0.9745011086474501, 0.9667405764966741, 1, 0.9622395833333334], "pixels that differ from the page before": [0, 0]} |
| pictures | 316 | {"1280": {"seconds": 123.116, "ready": 90.778, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 191.976, "ready": 159.45, "still": true, "errors": [], "failed": [], "over": false}} |
