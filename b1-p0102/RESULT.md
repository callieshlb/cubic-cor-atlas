# B1-p0102: page for the genus 5 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0102 of B1-p0102, stratum B1, tau [2, 3, 4, 5, 0, 3]. x: position of vertex 3 (normal form B1, f = mu o h). y: position of vertex 2.

Command: `python3 builder/build.py specs/B1-p0102.json --h 0.06`; builder commit ae8a1e3249; spec sha256 fee0d3628f4e7ec0. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 42502, E 127530, F 85020, chi -8, bad edges 0, components 1, links ok True; final mesh: V 81493, E 244503, F 163002, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 41 of 41 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 6, 'w_meets': 18, 'total': 46}; spec gives none | yes |
| U1 | < 1e-9 | 1.60e-13 (double), 3.52e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.85e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.77e-33; 18 vertex cycles, error 2.92e-31 | yes |
| U4 | < 1e-8; 0; -8 | area difference 1.10e-10; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8078 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7676, median 3.8e-06, max 8.4e-05, over 1e-3: 0; x: n 7676, median 4.0e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 209539, median 3.8e-06, max 1.0e-04; x: n 209539, median 3.9e-06, max 2.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 2.4e-05; max x 9.2e-05, 1.7e-04, 2.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8998; holes 0; 518 charts | yes |
| P1 | < 1e-30 | closing errors 4.23e-81, 6.74e-79, 8.53e-80, 3.55e-79, 1.63e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9263, disc off centre 0.9146, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1506 of 1509 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1482 of 1488 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.1e+03, over 1e-4: 4.66 %, over 1e-3: 2.38 %; cycle used for captures: max 7.6e+03, over 1e-4: 4.55 %, over 1e-3: 2.33 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 5.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 6644897 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1642 conditioned points differ, 358 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1644 conditioned points differ, 356 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 8 of 1653 conditioned points differ, 347 unconditioned; page data read in double: 9 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1618 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 8 of 1666 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1616 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 7 of 1663 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1611 settled points differ (in double: 0); conditioned (G1) points left out: 50; G1 on this seed: 4 of 1661 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1615; G1s: 0 of 1617; left out: 27; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1609; G1s: 2 of 1613; left out: 35; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1613; G1s: 2 of 1614; left out: 40; conditioned points where a change of 1e-14 changes the reference: 15 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1671, 0 of 2012, 0 of 1334; conditioned 0 of 1682, 0 of 2015, 0 of 1349 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17812 | 1.3e-05 | 1.6e-02 | 9.9e-01 | 350 |
| 0.02 to 0.05 | 11903 | 7.7e-06 | 3.1e-02 | 9.3e-01 | 314 |
| 0.05 to 0.1 | 11986 | 1.0e-05 | 2.2e-03 | 1.4e-01 | 11 |
| 0.1 to 0.3 | 57485 | 6.3e-06 | 1.6e-04 | 4.6e-04 | 0 |
| 0.3 to 99 | 110215 | 5.9e-06 | 6.4e-05 | 3.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.1e-09, 3.7e-01, 9.9e-01; after the root step 1.4e-17, 3.7e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 16665 chart 256 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.5e-01; vertex 75084 chart 353 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 162 smallest gap 7.9e-01; vertex 49740 chart 61 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.5e-01; vertex 17136 chart 319 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 32 time 600 smallest gap 1.1e-01; vertex 68639 chart 462 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 66 smallest gap 6.5e-01; vertex 52348 chart 19 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 6.6e-01; vertex 939 chart 295 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.5e-01; vertex 36548 chart 88 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.1e-01; vertex 17948 chart 267 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.1e-01; vertex 52486 chart 324 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.3e-01; vertex 3206 chart 187 settled 0 fails (iii) exact 34 GPU 32 CPU 34 time 46 smallest gap 2.2e-01; vertex 32322 chart 169 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 4.5e-01; vertex 26413 chart 267 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.5e-01; vertex 38334 chart 103 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 1.4e-01; vertex 50711 chart 195 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.0e-01; vertex 6535 chart 315 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.4e-01; vertex 9869 chart 143 settled 0 fails (iii) exact 34 GPU 0 CPU 0 time 28 smallest gap 2.0e-01; vertex 51822 chart 195 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.6e-01; vertex 74188 chart 224 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 4.6e-01; vertex 15505 chart 351 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 2.5e-01; vertex 45102 chart 237 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 6.3e-01; vertex 10967 chart 434 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 71 smallest gap 1.7e-01; vertex 32328 chart 169 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 4.5e-01; vertex 75155 chart 241 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 24 smallest gap 4.1e-01; vertex 75084 chart 353 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 162 smallest gap 7.9e-01; vertex 52442 chart 362 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 3.7e-01; vertex 17909 chart 73 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 1.9e-01; vertex 23854 chart 268 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 52 smallest gap 6.9e-01; vertex 7658 chart 330 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 76 smallest gap 4.5e-01; vertex 64012 chart 435 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 58 smallest gap 1.3e-01; vertex 71836 chart 216 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 175 smallest gap 1.9e-01; vertex 17970 chart 118 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e-01; vertex 65007 chart 285 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 7.4e-01; vertex 939 chart 295 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.5e-01; vertex 49669 chart 224 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.3e-01; vertex 42614 chart 308 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.0e-01; vertex 53062 chart 164 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 73 smallest gap 7.8e-01; vertex 34891 chart 376 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 8.1e-01; vertex 2885 chart 103 settled 0 fails (iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.3e-01; vertex 64465 chart 434 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 61 smallest gap 1.7e-01; vertex 6170 chart 267 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.6e-01; vertex 32322 chart 169 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 4.5e-01.

## Places

Sheets 6. Punctures: drop 22, collision 6, w_meets 18, total 46. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = -0.373209+0i: [2, 1, 1, 1, 1]; y = -0.340026+0i: [2, 1, 1, 1, 1]; y = -0.31969+0i: [2, 1, 1, 1, 1]; y = 0.626859+0.271719i: [2, 1, 1, 1, 1]; y = 0.626859-0.271719i: [2, 1, 1, 1, 1]; y = 0.727094+0.603597i: [2, 1, 1, 1, 1]; y = 0.727094-0.603597i: [2, 1, 1, 1, 1]; y = 1.7389+0.654519i: [2, 1, 1, 1, 1]; y = 1.7389-0.654519i: [2, 1, 1, 1, 1]; y = 0.132016+0.770978i: [2, 1, 1, 1, 1]; y = 0.132016-0.770978i: [2, 1, 1, 1, 1]; y = -0.5+0i: [2, 2, 2]; y = 1.5+0i: [3, 3]; y = 1+0i: [3, 1, 1, 1].

Shortest distinct translation lengths: 1.96454, 3.55974, 3.86071, 3.89375, 3.92908, 4.06148, 4.30074, 4.38735, 4.52685, 4.90776, 5.04952, 5.29848, 5.32459, 5.34667, 5.36023, 5.40389, 5.44312, 5.50385, 5.54858, 5.62009.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 6365184 | 69b9970126173a4d |
| data/chart_map.png | 58806 | e47ea3131ac41b41 |
| data/chart_meta.json | 178129 | ea7bfc6f7323be7c |
| data/conformal_data.js | 40586 | 7d84b6f82cb3f860 |
| data/curve_data.js | 11313 | 3addbeadcd952868 |

Total 6.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 25, mono 2, metric 96, group 397, charts 20, page 1, browser 569, gate 141, gate31 147, gate35 146, gate41 132, gate42 155, gate43 141, gate-dyn 94. Peak memory of one process 4.3 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 6, "points": 15, "worst_chordal": "1.9313e-41", "crit_and_distinct_failures": [], "cycles_have_critical": false} formula B (lead 15:06Z): mu = cofactors of arrow rows [0, 1, 3] (x, y only); marked points ['4'] from forward orbits of x, y; proportional to the earlier formula modulo F exactly (scripts/formulaB.py). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.390903, 0.677064 of the disc, score 0.3828, 8 visible regions; 10 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9263, disc off centre 0.9146, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9263, disc off centre 0.9146, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 69b9970126173a4d, data/chart_map.png e47ea3131ac41b41, data/chart_meta.json ea7bfc6f7323be7c, data/conformal_data.js 7d84b6f82cb3f860, data/curve_data.js 3addbeadcd952868. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
