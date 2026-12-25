# A1-m0067: page for the genus 2 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0067 of A1-m0067, stratum A1, tau [1, 0, 1, 5, 2]. x: position of vertex 2 (frame of A1-m0067: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0067.json --h 0.06`; builder commit ; spec sha256 c1e76ba62a29c4de. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 8850, E 26556, F 17704, chi -2, bad edges 0, components 1, links ok True; final mesh: V 24074, E 72228, F 48152, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 5, 'total': 16}; spec {'drop': 11, 'collision': 0, 'w_meets': 5, 'total': 16} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 3.15e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.26e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.72e-37; 5 vertex cycles, error 4.11e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 0.00e+00; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1385 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8144, median 4.2e-06, max 8.4e-05, over 1e-3: 0; x: n 8144, median 4.5e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 65382, median 4.2e-06, max 9.9e-05; x: n 65382, median 4.5e-06, max 1.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.3e-05, 3.4e-05; max x 9.7e-06, 1.9e-05, 5.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8451; holes 0; 62 charts | yes |
| P1 | < 1e-30 | closing errors 1.72e-81, 1.68e-81, 2.18e-82, 3.68e-81, 1.04e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9379, disc off centre 0.9318, dynamical plane start 1.0000, off centre 0.7934 | **NO** |
| V2s start view | raw, no level | 1508 of 1512 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1498 of 1504 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.8e-02, over 1e-4: 1.16 %, over 1e-3: 0.44 %; cycle used for captures: max 4.6e-02, over 1e-4: 1.11 %, over 1e-3: 0.33 % | repair list |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 820320 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1678 conditioned points differ, 322 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 31 | 0 (seed 31) | 12 of 1718 conditioned points differ, 282 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1698 conditioned points differ, 302 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1674 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 5 of 1703 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1664 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 5 of 1687 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1648 settled points differ (in double: 0); conditioned (G1) points left out: 35; G1 on this seed: 9 of 1683 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1647; G1s: 0 of 1649; left out: 31; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1682; G1s: 0 of 1685; left out: 36; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1676; G1s: 0 of 1676; left out: 22; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2004, 0 of 1597, 0 of 2004; conditioned 0 of 2004, 0 of 1611, 0 of 2010 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5354 | 7.0e-06 | 1.4e-04 | 3.0e-02 | 17 |
| 0.02 to 0.05 | 5620 | 5.3e-06 | 9.9e-05 | 2.7e-04 | 0 |
| 0.05 to 0.1 | 6779 | 5.9e-06 | 8.5e-05 | 1.9e-04 | 0 |
| 0.1 to 0.3 | 26137 | 6.1e-06 | 1.0e-04 | 2.6e-04 | 0 |
| 0.3 to 99 | 21429 | 8.2e-06 | 7.2e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 7.4e-01, 9.8e-01; after the root step 1.9e-17, 7.4e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 12895 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 3.6e-01; vertex 21166 chart 34 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 368 smallest gap 5.3e-01; vertex 1749 chart 27 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 312 smallest gap 9.8e-01; vertex 21469 chart 41 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 261 smallest gap 3.2e-01; vertex 17614 chart 11 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 63 smallest gap 5.9e-01; vertex 20956 chart 10 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 7.5e-01; vertex 2072 chart 51 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 2.3e-01; vertex 14158 chart 60 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 9.3e-01; vertex 1350 chart 21 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 166 smallest gap 6.0e-01; vertex 15554 chart 34 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 4.6e-01; vertex 4391 chart 31 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 298 smallest gap 7.5e-01; vertex 4514 chart 38 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.7e-01; vertex 6311 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.7e-01; vertex 12895 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 3.6e-01; vertex 20928 chart 40 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 115 smallest gap 7.5e-01; vertex 13813 chart 44 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 96 smallest gap 2.6e-01; vertex 18473 chart 41 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 39 smallest gap 3.1e-01; vertex 14164 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 37 smallest gap 4.4e-01; vertex 12794 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 36 smallest gap 3.0e-01; vertex 5701 chart 1 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 5.5e-01; vertex 20928 chart 40 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 115 smallest gap 7.5e-01; vertex 851 chart 51 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.6e-02; vertex 339 chart 49 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.9e-01; vertex 2190 chart 6 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 192 smallest gap 4.5e-01; vertex 20956 chart 10 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 7.5e-01; vertex 10006 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 9.6e-01; vertex 21469 chart 41 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 261 smallest gap 3.2e-01; vertex 12217 chart 0 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 85 smallest gap 9.3e-01; vertex 15554 chart 34 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 4.6e-01; vertex 5349 chart 41 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 55 smallest gap 4.5e-01; vertex 1749 chart 27 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 312 smallest gap 9.8e-01; vertex 1210 chart 34 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 151 smallest gap 4.3e-01; vertex 19189 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 72 smallest gap 4.9e-01; vertex 21166 chart 34 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 368 smallest gap 5.3e-01; vertex 4560 chart 17 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 88 smallest gap 2.6e-01; vertex 5701 chart 1 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 5.5e-01; vertex 13071 chart 30 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 260 smallest gap 1.9e-01; vertex 3947 chart 31 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 46 smallest gap 7.4e-01; vertex 6311 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.7e-01.

## Places

Sheets 3. Punctures: drop 11, collision 0, w_meets 5, total 16. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 0.5+0i: [2, 1]; y = 0.922207+0i: [2, 1]; y = 1.17468+0i: [2, 1]; y = 0.47298+0.0506503i: [2, 1]; y = 0.47298-0.0506503i: [2, 1]; y = 0.145242+0.282196i: [2, 1]; y = 0.145242-0.282196i: [2, 1].

Shortest distinct translation lengths: 2.38670, 2.43308, 2.78867, 3.08629, 3.13334, 3.46765, 3.80302, 3.82276, 3.98635, 4.77340, 4.79638, 4.80118, 4.86616, 5.20218, 5.26260, 5.28190, 5.33712, 5.57734, 5.71823, 5.84303.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 761856 | bd948319e9f2ed4b |
| data/chart_map.png | 19610 | 194d0aa6644c2ce8 |
| data/chart_meta.json | 23047 | 25a8ed9051878e7e |
| data/conformal_data.js | 14658 | 5fdf40a1067f956d |
| data/curve_data.js | 2170 | b343f5a222c1aecb |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 19, group 13, charts 5, page 1, browser 454, gate 108, gate31 129, gate35 102, gate41 100, gate42 114, gate43 122, gate-dyn 73. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.683911, -0.327682 of the disc, score 0.5750, 8 visible regions; 16 of 97 candidates admissible.

Puncture kinds: 7 honest, 4 with good reduction (D8, D9, D10, D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9379, disc off centre 0.9318, dynamical plane start 1.0000, off centre 0.7934; before: agreement: disc start 0.9379, disc off centre 0.9318, dynamical plane start 1.0000, off centre 0.7934.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin bd948319e9f2ed4b, data/chart_map.png 194d0aa6644c2ce8, data/chart_meta.json 25a8ed9051878e7e, data/conformal_data.js 5fdf40a1067f956d, data/curve_data.js b343f5a222c1aecb. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 44 | {"map size": 1024, "last line": "A1-m0067 rc 0 wall 44 s {'spec': 0, 'cover': 5, 'mono': 1, 'metric': 19, 'group': 13, 'charts': 5, 'page': 1} peak GB 0.3", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 1 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 7 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 2}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off"} |
| closeup | 84 | {"result": "A1-m0067 close-up places 16 largest 2.0e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 16, with a result 16, no point kept 0"} |
| whole | 1 | {"step limit of the page": "1e-8", "vertices": 24074, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.7e-04', '0.0e+00', '1.2e-04', '9.7e-05', '0.0e+00', '1.6e-16', '2.0e-04']"} |
| opening | 1 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.16011997656433297, "nearest": "D10 drop", "level": 0.15, "fits": true, "cycles": [{"period": 2, "multiplier": 1.660843374424166e-89, "marked": [0, 1]}]} |
| v2 | 1 | {"V2": [0.9379157427937915, 0.9318181818181818, 1, 0.7934027777777778], "passed": {"V1": true, "V2": false, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.324646208708623e-16, "V4 largest": 6.106226635438361e-16, "attracting cycles, start view": [{"period": 2, "multiplier": 1.660843374424166e-89, "marked": [0, 1]}], "attracting cycles, second view": [{"period": 2, "multiplier": 2.6086728097875705e-90, "marked": [0, 1]}], "V2 missed views": [3], "V2 gate": "MISSED (stated, M3 ruling 10:40Z)"} |
| build | 0 | {"checks": "31, failed [], failed and shown ['V2', 'G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 7.8e-02, over 1e-4: 1.16 %, over 1e-3: 0.44 %; cycle used for captures: max 4.6e-02, over 1e-4: 1.11 %, over 1e-3: 0.33 %", "G1": "7 of 1678 conditioned points differ, 322 unconditioned; page data read in double: 9", "G1 seed 31": "12 of 1718 conditioned points differ, 282 unconditioned; page data read in double: 8", "G1 seed 35": "1 of 1698 conditioned points differ, 302 unconditioned; page data read in double: 1", "G1t seed 41": "0 of 1674 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 5 of 1703", "G1t seed 42": "0 of 1664 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 5 of 1687", "G1t seed 43": "0 of 1648 settled points differ (in double: 0); conditioned (G1) points  |
| points | 153 | {"points that differ": 30, "wrong": 0, "by kind": {"right": 0, "wrong": 0, "mixed": 30, "noanswer_colour": 0, "noanswer_none": 0}, "wrong points": [], "wrong points without a known cause": [], "compared": 10167, "wrong, drawn points": 0, "wrong per 1000": 0.0} |
| display | 670 | {"start": [-0.6839113569017984, -0.3276822516336134], "score": 0.5750000000000002, "kinds": "7 honest, 4 with good reduction (D8, D9, D10, D11)", "V1_errors": 0, "V2_new": [0.9379157427937915, 0.9318181818181818, 1, 0.7934027777777778], "pixels that differ from the page before": [0, 0], "V2 display gate": "MISSED, same four numbers as the step v2 (stated, M3 2026-12-25 06:05Z)"} |
| pictures | 343 | {"1280": {"seconds": 133.384, "ready": 101.041, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 208.528, "ready": 176.077, "still": true, "errors": [], "failed": [], "over": false}} |
