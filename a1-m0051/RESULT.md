# A1-m0051: page for the genus 3 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0051 of A1-m0051, stratum A1, tau [0, 5, 1, 1, 2]. x: position of vertex 2 (frame of A1-m0051: vertices 1, 5, 4 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0051.json --h 0.06`; builder commit db1596233; spec sha256 33abda4a3aa1bac9. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 12044, E 36144, F 24096, chi -4, bad edges 0, components 1, links ok True; final mesh: V 34144, E 102444, F 68296, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 2, 'w_meets': 4, 'total': 18}; spec {'drop': 12, 'collision': 2, 'w_meets': 4, 'total': 18} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.78e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.10e-36; 9 vertex cycles, error 9.05e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -8.88e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8445 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8466, median 4.4e-06, max 1.1e-04, over 1e-3: 0; x: n 8466, median 4.0e-06, max 6.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 97174, median 4.4e-06, max 1.1e-04; x: n 97174, median 4.1e-06, max 8.2e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.2e-05, 4.3e-05; max x 1.3e-05, 1.5e-05, 4.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8459; holes 0; 60 charts | yes |
| P1 | < 1e-30 | closing errors 1.65e-81, 1.72e-81, 1.82e-81, 9.92e-82, 1.75e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9961, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1776 of 1777 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1775 of 1779 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 805369 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1980 conditioned points differ, 20 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1967 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1976 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1944 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 3 of 1962 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1963 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 0 of 1977 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1965; G1s: 1 of 1966; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1964; G1s: 0 of 1965; left out: 17; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1970; G1s: 0 of 1970; left out: 10; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3942 | 7.3e-06 | 6.7e-05 | 3.1e-02 | 17 |
| 0.02 to 0.05 | 5799 | 5.7e-06 | 5.1e-05 | 2.3e-02 | 5 |
| 0.05 to 0.1 | 5396 | 5.1e-06 | 4.3e-05 | 1.7e-04 | 0 |
| 0.1 to 0.3 | 23443 | 6.0e-06 | 7.9e-05 | 2.9e-04 | 0 |
| 0.3 to 99 | 58527 | 6.9e-06 | 5.6e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.9e-07, 4.9e-01, 9.6e-01; after the root step 1.7e-17, 4.9e-01, 9.6e-01.

G1, conditioned points that differ (all seeds): vertex 25438 chart 36 settled 0 fails (v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 27260 chart 36 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 136 smallest gap 1.0e+00; vertex 25260 chart 23 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 84 smallest gap 1.0e+00; vertex 2885 chart 34 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 70 smallest gap 1.0e+00; vertex 15899 chart 6 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 25098 chart 51 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 92 smallest gap 1.0e+00; vertex 25499 chart 6 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 2885 chart 34 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 70 smallest gap 1.0e+00; vertex 25426 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15896 chart 36 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 27109 chart 20 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 394 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 12, collision 2, w_meets 4, total 18. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.980663+0.213553i: [2, 1, 1]; y = 0.980663-0.213553i: [2, 1, 1]; y = -0.0335202+0.297979i: [2, 1, 1]; y = -0.0335202-0.297979i: [2, 1, 1]; y = 0.372302+0.474215i: [2, 1, 1]; y = 0.372302-0.474215i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = 0.666667+0i: [4]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.27896, 3.31985, 3.38752, 3.71131, 3.93653, 3.93678, 3.95728, 4.04532, 4.24769, 4.28774, 4.39361, 4.50086, 4.58075, 4.72635, 4.77838, 4.80833, 4.85762, 4.99409, 5.00956, 5.49615.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 737280 | c31a12db2c1244ba |
| data/chart_map.png | 22617 | 73ba0725c869bb31 |
| data/chart_meta.json | 24158 | cac2e408986ac461 |
| data/conformal_data.js | 19990 | 0a8094928256c62b |
| data/curve_data.js | 2500 | 05dcf119e37ba369 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 30, group 41, charts 6, page 1, browser 347, gate 89, gate31 94, gate35 89, gate41 84, gate42 83, gate43 84, gate-dyn 58. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.704425, -0.083065 of the disc, score 0.4211, 4 visible regions; 10 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9961, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9961, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c31a12db2c1244ba, data/chart_map.png 73ba0725c869bb31, data/chart_meta.json cac2e408986ac461, data/conformal_data.js 0a8094928256c62b, data/curve_data.js 05dcf119e37ba369. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 83 | {"map size": 1024, "last line": "A1-m0051 rc 0 wall 83 s {'spec': 0, 'cover': 4, 'mono': 1, 'metric': 30, 'group': 41, 'charts': 6, 'page': 1} peak GB 0.5", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 0 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 8 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 71 | {"result": "A1-m0051 close-up places 18 largest 1.6e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 18, with a result 18, no point kept 0"} |
| whole | 2 | {"step limit of the page": "1e-8", "vertices": 34144, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.9e-04', '0.0e+00', '8.6e-05', '9.7e-05', '0.0e+00', '1.6e-16', '1.8e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.308570155199049, "nearest": "D11 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 1 | {"V2": [0.996119733924612, 0.9927937915742794, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 8.839705555829882e-17, "V4 largest": 8.81239525796218e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}, {"period": 1, "multiplier": 0.0005508462298864091, "marked": []}], "V2 missed views": [], "V2 gate": "passed"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "2 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0", "G1 seed 31": "4 of 1981 conditioned points differ, 19 unconditioned; page data read in double: 3", "G1 seed 35": "2 of 1980 conditioned points differ, 20 unconditioned; page data read in double: 2", "G1t seed 41": "0 of 1967 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1976", "G1t seed 42": "0 of 1944 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 3 of 1962", "G1t seed 43": "0 of 1963 settled points differ (in double: 0); conditioned (G1) points left out: 1 |
| points | 131 | {"points that differ": 10, "wrong": 4, "by kind": {"right": 0, "wrong": 4, "mixed": 6, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [{"vertex": 27260, "chart": 36, "seeds": [32], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.12071062", "1.53082549", "1.96954468"], "cause": null}, {"vertex": 25260, "chart": 23, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.1189625", "2.78467702", "9.93288309"], "cause": null}, {"vertex": 2885, "chart": 34, "seeds": [31, 35], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.07960212", "1.73171916", "2.12160087"], "cause": null}, {"vertex": 27109, "chart": 20, "seeds": [42], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "1.03406688", "1.42649758", "2.09891605"], "cause": null}], "wrong points without  |
| display | 734 | {"start": [-0.7044249238558534, -0.0830648592930781], "score": 0.42111111111111105, "kinds": "12 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.996119733924612, 0.9927937915742794, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 302 | {"1280": {"seconds": 115.595, "ready": 83.303, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 185.61, "ready": 153.103, "still": true, "errors": [], "failed": [], "over": false}} |
