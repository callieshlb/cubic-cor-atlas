# A1-m0028: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0028 of A1-m0028, stratum A1, tau [1, 2, 0, 5, 0]. x: position of vertex 2 (frame of A1-m0028: vertices 5, 4, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0028.json --h 0.06`; builder commit 175f4a48f; spec sha256 7bd9052863a5c05c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 12368, E 37116, F 24744, chi -4, bad edges 0, components 1, links ok True; final mesh: V 34622, E 103878, F 69252, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 2, 'w_meets': 4, 'total': 18}; spec {'drop': 12, 'collision': 2, 'w_meets': 4, 'total': 18} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 2.15e-40 (160 bits) | yes |
| U2 | < 1e-8 | -6.39e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.63e-37; 9 vertex cycles, error 6.42e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.42e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8783 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8071, median 4.2e-06, max 6.6e-05, over 1e-3: 0; x: n 8071, median 4.0e-06, max 6.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 92981, median 4.3e-06, max 9.8e-05; x: n 92981, median 4.0e-06, max 1.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.7e-06, 2.1e-05, 2.8e-05; max x 1.6e-05, 2.1e-05, 3.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8341; holes 0; 64 charts | yes |
| P1 | < 1e-30 | closing errors 1.22e-80, 8.18e-80, 5.17e-81, 2.48e-79, 1.13e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9507, disc off centre 0.9468, dynamical plane start 0.9974, off centre 0.9527 | yes |
| V2s start view | raw, no level | 1582 of 1583 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1609 of 1611 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.2e-01, over 1e-4: 0.94 %, over 1e-3: 0.17 %; cycle used for captures: max 1.0e+00, over 1e-4: 1.05 %, over 1e-3: 0.28 % | repair list |
| V3 | < 1e-12 | largest relative F 9.2e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 858196 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1800 conditioned points differ, 200 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1801 conditioned points differ, 199 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1765 conditioned points differ, 235 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1758 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 5 of 1775 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1768 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 4 of 1787 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1776 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 3 of 1796 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1779; G1s: 1 of 1781; left out: 21; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1783; G1s: 1 of 1784; left out: 18; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1745; G1s: 0 of 1746; left out: 20; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2023, 0 of 364, 0 of 2023; conditioned 0 of 2024, 1 of 368, 0 of 2023 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4132 | 7.3e-06 | 6.7e-01 | 7.3e-01 | 109 |
| 0.02 to 0.05 | 5460 | 5.9e-06 | 6.6e-01 | 8.0e-01 | 93 |
| 0.05 to 0.1 | 5931 | 5.1e-06 | 5.0e-05 | 1.4e-04 | 0 |
| 0.1 to 0.3 | 21978 | 5.8e-06 | 7.4e-05 | 1.9e-04 | 0 |
| 0.3 to 99 | 55418 | 7.4e-06 | 5.6e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.6e-07, 5.0e-01, 6.5e-01; after the root step 1.6e-17, 5.0e-01, 6.5e-01.

G1, conditioned points that differ (all seeds): vertex 22150 chart 56 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 7.2e-02; vertex 21524 chart 56 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 194 smallest gap 9.4e-02; vertex 13680 chart 26 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 200 smallest gap 2.8e-01; vertex 14602 chart 1 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 213 smallest gap 3.9e-01; vertex 16445 chart 19 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 302 smallest gap 5.9e-01; vertex 14602 chart 1 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 213 smallest gap 3.9e-01; vertex 22192 chart 36 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 6.8e-02; vertex 2559 chart 6 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.8e-02; vertex 20955 chart 14 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.1e-02; vertex 13680 chart 26 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 200 smallest gap 2.8e-01; vertex 14602 chart 1 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 213 smallest gap 3.9e-01; vertex 21524 chart 56 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 194 smallest gap 9.4e-02; vertex 4247 chart 56 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 8.2e-02; vertex 25891 chart 18 settled 0 fails (iii) exact 33 GPU 34 CPU 33 time 50 smallest gap 9.7e-02; vertex 20955 chart 14 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.1e-02; vertex 2471 chart 56 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 41 smallest gap 9.8e-02; vertex 2559 chart 6 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.8e-02; vertex 3196 chart 52 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 189 smallest gap 5.8e-01; vertex 29649 chart 56 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 33 time 600 smallest gap 8.2e-02; vertex 3012 chart 19 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 32 time 82 smallest gap 6.1e-01; vertex 11779 chart 18 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.3e-02.

## Places

Sheets 4. Punctures: drop 12, collision 2, w_meets 4, total 18. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.973552+0.212004i: [2, 1, 1]; y = 0.973552-0.212004i: [2, 1, 1]; y = 1.02425+1.30462i: [2, 1, 1]; y = 1.02425-1.30462i: [2, 1, 1]; y = -0.372799+3.31401i: [2, 1, 1]; y = -0.372799-3.31401i: [2, 1, 1]; y = 1.5+0i: [4]; y = 1+0i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.27892, 3.31977, 3.38749, 3.71128, 3.93651, 3.93688, 3.95725, 4.04541, 4.24782, 4.28798, 4.39361, 4.50089, 4.58065, 4.72646, 4.77834, 4.80824, 4.85770, 4.99414, 5.00957, 5.49601.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 786432 | 8fdda3cd0f9ee935 |
| data/chart_map.png | 23986 | 7fa877addeec2acb |
| data/chart_meta.json | 25894 | ed3ac627c9ab52c2 |
| data/conformal_data.js | 19962 | b728a068e58a1ad9 |
| data/curve_data.js | 4044 | 29f143c62b2fa3f9 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 26, group 35, charts 5, page 0, browser 454, gate 108, gate31 106, gate35 113, gate41 120, gate42 121, gate43 112, gate-dyn 87. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.291310, 0.168188 of the disc, score 0.5400, 9 visible regions; 25 of 97 candidates admissible.

Puncture kinds: 10 honest, 2 with good reduction (D6, D1).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9507, disc off centre 0.9468, dynamical plane start 1.0000, off centre 0.9527; before: agreement: disc start 0.9507, disc off centre 0.9468, dynamical plane start 0.9974, off centre 0.9527.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 8fdda3cd0f9ee935, data/chart_map.png 7fa877addeec2acb, data/chart_meta.json ed3ac627c9ab52c2, data/conformal_data.js b728a068e58a1ad9, data/curve_data.js 29f143c62b2fa3f9. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 72 | {"map size": 1024, "last line": "A1-m0028 rc 0 wall 72 s {'spec': 0, 'cover': 4, 'mono': 1, 'metric': 26, 'group': 35, 'charts': 5, 'page': 0} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 7 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 86 | {"result": "A1-m0028 close-up places 18 largest 1.3e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 34622, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['1.9e-04', '0.0e+00', '1.1e-04', '8.8e-05', '1.6e-16', '0.0e+00', '1.6e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.5710481938173758, "nearest": "D11 drop", "level": 0.15, "fits": true, "cycles": [{"period": 3, "multiplier": 3.1656361253914274e-89, "marked": [0, 1, 2]}, {"period": 3, "multiplier": 0.3238066416307015, "marked": []}]} |
| v2 | 455 | {"V2": [0.9506651884700665, 0.9467849223946785, 0.9973958333333334, 0.9526909722222222], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 9.185219761760265e-17, "V4 largest": 9.298117831235686e-16, "attracting cycles, start view": [{"period": 3, "multiplier": 3.1656361253914274e-89, "marked": [0, 1, 2]}, {"period": 3, "multiplier": 0.3238066416307015, "marked": []}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.11449348283757901, "marked": []}, {"period": 3, "multiplier": 6.712587207196343e-80, "marked": [0, 1, 2]}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 766 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 8.2e-01, over 1e-4: 0.94 %, over 1e-3: 0.17 %; cycle used for captures: max 1.0e+00, over 1e-4: 1.05 %, over 1e-3: 0.28 %", "G1": "5 of 1800 conditioned points differ, 200 unconditioned; page data read in double: 3", "G1 seed 31": "3 of 1801 conditioned points differ, 199 unconditioned; page data read in double: 2", "G1 seed 35": "1 of 1765 conditioned points differ, 235 unconditioned; page data read in double: 4", "G1t seed 41": "0 of 1758 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 5 of 1775", "G1t seed 42": "0 of 1768 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 4 of 1787", "G1t seed 43": "0 of 1776 settled points differ (in double: 0); conditioned (G1) points left ou |
| points | 154 | {"points that differ": 15, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 15, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": []} |
| display | 802 | {"start": [0.29130976660708247, 0.16818777216816608], "score": 0.54, "kinds": "10 honest, 2 with good reduction (D6, D1)", "V1_errors": 0, "V2_new": [0.9506651884700665, 0.9467849223946785, 1, 0.9526909722222222], "pixels that differ from the page before": [0, 0]} |
| pictures | 317 | {"1280": {"seconds": 118.436, "ready": 86.098, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 197.952, "ready": 165.472, "still": true, "errors": [], "failed": [], "over": false}} |
