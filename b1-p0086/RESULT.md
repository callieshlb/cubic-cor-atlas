# B1-p0086: page for the genus 8 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0086 of B1-p0086, stratum B1, tau [2, 3, 0, 4, 5, 2]. x: position of vertex 2 (normal form B1, f = mu o h). y: position of vertex 3.

Command: `python3 builder/build.py specs/B1-p0086.json --h 0.06`; builder commit ae8a1e3249; spec sha256 57680359e03ef43c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -14 | cover: V 48108, E 144366, F 96244, chi -14, bad edges 0, components 1, links ok True; final mesh: V 106424, E 319314, F 212876, chi -14, bad edges 0, components 1, links ok True | yes |
| M2 | = 8; true; true | genus by Riemann-Hurwitz 8.0 (builder), 8.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 47 of 47 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 0, 'w_meets': 20, 'total': 46}; spec gives none | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.14e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 87.964594300514 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.22e-34; 28 vertex cycles, error 8.32e-34 | yes |
| U4 | < 1e-8; 0; -14 | area difference -7.38e-12; 90 faces, 0 without partner; V - E + F = -14; circumradius 4.6458 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7833, median 3.9e-06, max 4.9e-05, over 1e-3: 0; x: n 7833, median 3.9e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 277023, median 3.9e-06, max 5.8e-05; x: n 277023, median 3.9e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 2.4e-05; max x 2.1e-05, 5.4e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8728; holes 0; 176 charts | yes |
| P1 | < 1e-30 | closing errors 8.52e-81, 2.85e-80, 6.08e-81, 5.31e-80, 7.37e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9185, disc off centre 0.9002, dynamical plane start 0.9505, off centre 0.9266 | yes |
| V2s start view | raw, no level | 1436 of 1445 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1374 of 1381 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.3e-02, over 1e-4: 1.22 %, over 1e-3: 0.55 %; cycle used for captures: max 9.2e-02, over 1e-4: 1.27 %, over 1e-3: 0.55 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2329712 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1498 conditioned points differ, 502 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 31 | 0 (seed 31) | 8 of 1544 conditioned points differ, 456 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 35 | 0 (seed 35) | 12 of 1533 conditioned points differ, 467 unconditioned; page data read in double: 14 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1489 settled points differ (in double: 3); conditioned (G1) points left out: 45; G1 on this seed: 16 of 1534 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1494 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 15 of 1535 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1481 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 7 of 1520 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1443; G1s: 3 of 1450; left out: 55; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1495; G1s: 1 of 1497; left out: 49; conditioned points where a change of 1e-14 changes the reference: 21 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1484; G1s: 2 of 1488; left out: 49; conditioned points where a change of 1e-14 changes the reference: 20 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 12, 0 of 275, 0 of 2009; conditioned 50 of 269, 5 of 286, 0 of 2022 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 13143 | 7.7e-06 | 2.6e-04 | 2.2e-02 | 7 |
| 0.02 to 0.05 | 14171 | 7.2e-06 | 1.3e-02 | 2.1e-01 | 179 |
| 0.05 to 0.1 | 13717 | 5.9e-06 | 1.3e-03 | 1.6e-02 | 3 |
| 0.1 to 0.3 | 53104 | 6.3e-06 | 1.7e-04 | 1.7e-03 | 0 |
| 0.3 to 99 | 182723 | 6.4e-06 | 6.6e-05 | 2.2e-03 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.8e-08, 9.4e-01, 1.0e+00; after the root step 2.3e-17, 9.4e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 63802 chart 109 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 46 smallest gap 5.3e-01; vertex 65913 chart 66 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 105 smallest gap 5.5e-01; vertex 47559 chart 139 settled 1 fails () exact 33 GPU 2 CPU 33 time 3 smallest gap 1.9e-01; vertex 105864 chart 91 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 194 smallest gap 3.4e-01; vertex 43813 chart 105 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-01; vertex 11032 chart 122 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 4.6e-01; vertex 9529 chart 91 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 312 smallest gap 1.9e-01; vertex 41911 chart 154 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 208 smallest gap 2.6e-01; vertex 85842 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 8.4e-01; vertex 47533 chart 139 settled 1 fails () exact 33 GPU 0 CPU 33 time 3 smallest gap 2.0e-01; vertex 19521 chart 97 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 371 smallest gap 8.2e-01; vertex 42982 chart 138 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 38 smallest gap 8.7e-01; vertex 96741 chart 141 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 7.0e-01; vertex 19943 chart 94 settled 1 fails () exact 0 GPU 7 CPU 0 time 600 smallest gap 8.3e-01; vertex 57593 chart 26 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.4e-01; vertex 104551 chart 159 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 201 smallest gap 4.7e-01; vertex 104551 chart 159 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 201 smallest gap 4.7e-01; vertex 45023 chart 69 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 159 smallest gap 8.2e-01; vertex 95908 chart 134 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 7.3e-01; vertex 10861 chart 112 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.9e-01; vertex 13346 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 7.8e-01; vertex 12239 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 8.6e-01; vertex 19054 chart 74 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 112 smallest gap 8.9e-01; vertex 64802 chart 30 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 104 smallest gap 2.9e-01; vertex 28799 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 7.7e-01; vertex 15665 chart 66 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 125 smallest gap 4.5e-01; vertex 85842 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 8.4e-01; vertex 86404 chart 30 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 149 smallest gap 3.0e-01; vertex 47551 chart 139 settled 1 fails () exact 33 GPU 0 CPU 33 time 3 smallest gap 2.0e-01; vertex 96579 chart 146 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.5e-01; vertex 13843 chart 146 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.6e-01; vertex 27837 chart 4 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.8e-01; vertex 55546 chart 158 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 63 smallest gap 5.5e-01; vertex 24236 chart 21 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 135 smallest gap 5.5e-01; vertex 68101 chart 128 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 118 smallest gap 7.4e-01; vertex 99263 chart 49 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 105 smallest gap 3.5e-01; vertex 105268 chart 146 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.3e-01; vertex 15102 chart 41 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 72 smallest gap 9.0e-01; vertex 71046 chart 94 settled 1 fails () exact 7 GPU 0 CPU 7 time 600 smallest gap 8.3e-01; vertex 68101 chart 128 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 118 smallest gap 7.4e-01; vertex 47564 chart 139 settled 1 fails () exact 33 GPU 0 CPU 33 time 3 smallest gap 2.0e-01; vertex 86734 chart 37 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 2.7e-01; vertex 56395 chart 160 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 173 smallest gap 1.7e-01; vertex 100964 chart 24 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 6.4e-01; vertex 59200 chart 80 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 8.9e-01; vertex 104960 chart 115 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 90 smallest gap 7.7e-01; vertex 86298 chart 4 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.9e-01; vertex 11518 chart 103 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 159 smallest gap 4.6e-01; vertex 50174 chart 66 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 221 smallest gap 4.4e-01; vertex 71097 chart 94 settled 1 fails () exact 0 GPU 16 CPU 0 time 600 smallest gap 8.3e-01; vertex 82960 chart 15 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 8.9e-01; vertex 60807 chart 113 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 3.6e-01; vertex 83696 chart 58 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 119 smallest gap 4.8e-01; vertex 19915 chart 94 settled 1 fails () exact 0 GPU 13 CPU 0 time 600 smallest gap 8.3e-01; vertex 71092 chart 94 settled 1 fails () exact 13 GPU 0 CPU 13 time 600 smallest gap 8.3e-01; vertex 10861 chart 112 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.9e-01; vertex 84065 chart 11 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 102 smallest gap 9.0e-01; vertex 79282 chart 121 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 68 smallest gap 9.1e-01; vertex 4592 chart 91 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 112 smallest gap 2.2e-01; vertex 12049 chart 37 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 192 smallest gap 2.7e-01; vertex 47515 chart 139 settled 1 fails () exact 33 GPU 0 CPU 33 time 5 smallest gap 1.9e-01; vertex 24279 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 6.1e-01; vertex 89607 chart 35 settled 0 fails (iii, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 8.4e-01; vertex 74857 chart 100 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.8e-01; vertex 7089 chart 71 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 115 smallest gap 3.6e-01; vertex 47511 chart 139 settled 1 fails () exact 33 GPU 32 CPU 33 time 5 smallest gap 1.9e-01; vertex 47551 chart 139 settled 1 fails () exact 33 GPU 0 CPU 33 time 3 smallest gap 2.0e-01; vertex 65658 chart 52 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.8e-01.

## Places

Sheets 6. Punctures: drop 26, collision 0, w_meets 20, total 46. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1, 1]; y = 2.37709+0i: [2, 1, 1, 1, 1]; y = 1.13207+0.0557339i: [2, 1, 1, 1, 1]; y = 1.13207-0.0557339i: [2, 1, 1, 1, 1]; y = -0.509892+0.0558471i: [2, 1, 1, 1, 1]; y = -0.509892-0.0558471i: [2, 1, 1, 1, 1]; y = -0.594749+0.129446i: [2, 1, 1, 1, 1]; y = -0.594749-0.129446i: [2, 1, 1, 1, 1]; y = 1.28181+0.299307i: [2, 1, 1, 1, 1]; y = 1.28181-0.299307i: [2, 1, 1, 1, 1]; y = 0.799095+0.315484i: [2, 1, 1, 1, 1]; y = 0.799095-0.315484i: [2, 1, 1, 1, 1]; y = 0.686888+0.34207i: [2, 1, 1, 1, 1]; y = 0.686888-0.34207i: [2, 1, 1, 1, 1]; y = 0.721295+0.523421i: [2, 1, 1, 1, 1]; y = 0.721295-0.523421i: [2, 1, 1, 1, 1]; y = -0.520061+0.528546i: [2, 1, 1, 1, 1]; y = -0.520061-0.528546i: [2, 1, 1, 1, 1]; y = 0.390809+1.01819i: [2, 1, 1, 1, 1]; y = 0.390809-1.01819i: [2, 1, 1, 1, 1]; y = -0.5+0i: [4, 1, 1]; y = 1+0i: [3, 1, 1, 1].

Shortest distinct translation lengths: 2.37596, 3.41728, 3.45822, 3.54110, 3.62148, 3.95764, 4.43456, 4.75193, 4.77223, 4.92339, 4.98870, 5.20448, 5.24877, 5.25492, 5.30363, 5.35383, 5.58208, 5.58475, 5.64476, 5.74600.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2174976 | 7f9923c2cefd1a13 |
| data/chart_map.png | 34609 | fe2b568c246ede63 |
| data/chart_meta.json | 74855 | b59154177929b167 |
| data/conformal_data.js | 55499 | ec79a7056ba657c6 |
| data/curve_data.js | 30643 | 24305272e3aeb7fe |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 2, cover 45, mono 6, metric 202, group 368, charts 28, page 1, browser 571, gate 137, gate31 133, gate35 126, gate41 146, gate42 160, gate43 146, gate-dyn 69. Peak memory of one process 4.4 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 6, "points": 15, "worst_chordal": "2.2639e-41", "crit_and_distinct_failures": [], "cycles_have_critical": true} formula B (mesh-4, HOWTO_formulaB.md): mu = cofactors of arrow rows [0, 1, 2] (x, y only); marked points ['4', '5'] from forward orbits of x, y; proportional to the earlier formula modulo F exactly (scripts/formulaB.py).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.594764, 0.594764 of the disc, score 0.5278, 6 visible regions; 5 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9185, disc off centre 0.9002, dynamical plane start 1.0000, off centre 0.9266; before: agreement: disc start 0.9185, disc off centre 0.9002, dynamical plane start 0.9505, off centre 0.9266.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 7f9923c2cefd1a13, data/chart_map.png fe2b568c246ede63, data/chart_meta.json b59154177929b167, data/conformal_data.js ec79a7056ba657c6, data/curve_data.js 24305272e3aeb7fe. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
