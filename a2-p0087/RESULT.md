# A2-p0087: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW, not a theorem. The surface was checked by a session that did not build it: side pairings, equation, boundary, markers and holomorphy. Record: atlas-verify-census-2 7e5ce279, runs/2026-12-22-verify-surfaces/result.md. Two earlier forms of the surface test failed because of the test (difference quotients with h = 1e-4; ring test without folding); their values are in that record. The left picture was counted by a session that did not build the page; the right-hand picture and the display were tested only by the builder.

Member A2-p0087 of A2-p0087, stratum A2, tau [2, 3, 4, 1, 0]. x: u3 = position of vertex 3 (P-frame of A2-p0087: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity; NOT the (s2, s3) model of curves.json: u3 = s2/(s2 - s3), u4 = s2/(s2 - s4)). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0087.json --h 0.06`; builder commit c7833d6b7; spec sha256 1b1192a1701ca01a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 13992, E 41982, F 27988, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27953, E 83865, F 55910, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 35 of 35 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 24, 'total': 34}; spec {'drop': 10, 'collision': 0, 'w_meets': 24, 'total': 34} | yes |
| U1 | < 1e-9 | 1.15e-14 (double), 3.74e-40 (160 bits) | yes |
| U2 | < 1e-8 | 0.00e+00; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.81e-37; 6 vertex cycles, error 1.67e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -6.11e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1590 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7821, median 3.9e-06, max 1.0e-04, over 1e-3: 0; x: n 7821, median 4.8e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 73666, median 3.9e-06, max 1.1e-04; x: n 73666, median 4.8e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.2e-05, 5.1e-05; max x 1.2e-04, 2.2e-04, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8480; holes 0; 62 charts | yes |
| P1 | < 1e-30 | closing errors 2.24e-81, 4.51e-81, 5.57e-81, 1.47e-81, 1.72e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9601, disc off centre 0.9551, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1536 of 1536 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1569 of 1569 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.7e-01, over 1e-4: 2.00 %, over 1e-3: 0.61 %; cycle used for captures: max 6.7e-01, over 1e-4: 1.94 %, over 1e-3: 0.50 % | repair list |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 827588 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1724 conditioned points differ, 276 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1708 conditioned points differ, 292 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1755 conditioned points differ, 245 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1706 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 2 of 1718 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1733 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1744 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1716 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1734 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1702; G1s: 0 of 1702; left out: 22; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1686; G1s: 0 of 1686; left out: 22; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1743; G1s: 0 of 1743; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1327, 0 of 1956, 0 of 1445; conditioned 0 of 1333, 0 of 1959, 1 of 1452 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 11377 | 4.7e-06 | 4.8e-05 | 1.5e-04 | 0 |
| 0.02 to 0.05 | 6834 | 5.5e-06 | 1.9e-04 | 3.0e-04 | 0 |
| 0.05 to 0.1 | 8019 | 6.9e-06 | 1.0e-04 | 2.1e-04 | 0 |
| 0.1 to 0.3 | 33535 | 7.1e-06 | 1.2e-04 | 6.7e-04 | 0 |
| 0.3 to 99 | 13808 | 6.7e-06 | 4.9e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-06, 3.0e-05, 8.6e-04; after the root step 2.1e-17, 1.1e-16, 1.0e-06.

G1, conditioned points that differ (all seeds): vertex 17555 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 33 smallest gap 2.7e-01; vertex 17689 chart 0 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 90 smallest gap 2.1e-01; vertex 17689 chart 0 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 90 smallest gap 2.1e-01; vertex 6002 chart 8 settled 0 fails (iii) exact 5 GPU 3 CPU 3 time 600 smallest gap 2.3e-06; vertex 5957 chart 8 settled 0 fails (iii) exact 35 GPU 36 CPU 35 time 76 smallest gap 4.5e-06; vertex 15332 chart 38 settled 0 fails (iii) exact 36 GPU 32 CPU 35 time 49 smallest gap 8.2e-02.

## Places

Sheets 2. Punctures: drop 10, collision 0, w_meets 24, total 34. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2]; y = 0.5+0.866025i: [2]; y = 0.5-0.866025i: [2]; y = 0.64679+0i: [2]; y = 2.1766+1.20282i: [2]; y = 2.1766-1.20282i: [2].

Shortest distinct translation lengths: 2.55149, 2.75306, 2.82470, 2.94534, 3.07086, 3.73254, 4.01578, 4.08309, 4.23592, 4.37811, 4.88269, 4.91468, 4.96105, 5.10298, 5.24659, 5.42120, 5.50613, 5.60433, 5.64941, 5.66267.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 761856 | 48e9e177594b2905 |
| data/chart_map.png | 20291 | 73ebb5771f915df6 |
| data/chart_meta.json | 22459 | 152a87084ae9beef |
| data/conformal_data.js | 21679 | 4c411296935f45e7 |
| data/curve_data.js | 1303 | 738d949a2120bc4b |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 10, mono 1, metric 27, group 15, charts 5, page 1, browser 417, gate 153, gate31 141, gate35 140, gate41 139, gate42 126, gate43 145, gate-dyn 96. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. F is the P-frame model in (u3, u4), 2 sheets, not the 6-sheet (s2, s3) model whose genus the verdict confirms; same curve by u3 = s2/(s2 - s3), u4 = s2/(s2 - s4) (check X2 of the run).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.315177, -0.549650 of the disc, score 0.4219, 11 visible regions; 30 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9601, disc off centre 0.9551, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9601, disc off centre 0.9551, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 525ef22c63e85581, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 48e9e177594b2905, data/chart_map.png 73ebb5771f915df6, data/chart_meta.json 152a87084ae9beef, data/conformal_data.js 4c411296935f45e7, data/curve_data.js 738d949a2120bc4b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Deciding count and samples near punctures (2026-12-22)

Page checker, atlas-verify-pages 7ff89833f (DEFINITION.md with its corrections, x_A2-p0087.log), software graphics, RAW. Clear-cut means that the exact colour stays the same under small moves. Their size: 0.00001 for the whole area; 0.000000001 for the first sample near punctures; hyperbolic distance 0.0001 for the second one; in the right-hand picture 0.00001 for the point and 0.000000001 for the map. Whole area (6700 points, seed 209, clear-cut under moves of 1e-5; limit 1 per 1000): 2 of 5753 wrong. Second sample (2000, seed 207, moves of 1e-9): 23 of 1930, processor right at all. Near punctures of the drawn drop type (500, seed 208, 1e-5 to 10^-1.5): 58 of 477 (44 undecided although a cycle attracts or captures them, 14 with a wrong period; D1: 18, up to 0.0022, D9: 15, up to 0.00012, D7: 14, up to 0.00016, D10: 8, up to 0.00009, D8: 3, up to 0.00002). Near all punctures, 60 each (3e-4 to 3e-2, seed 8): page checker (earlier version of the rule) 11 of 1970, builder (final rule) 8 of 1966. The two samples differ because the first goes down to 1e-5 and takes only the drawn drop type, the second starts at 3e-4 and takes all punctures. By distance (existing points, near_bins.py):

```
own 0.0003-0.001 6/509 0.001-0.003 2/468 0.003-0.01 0/518 0.01-0.03 0/471
checker wrong 58 0-0.0001 39 0.0001-0.0003 8 0.0003-0.001 6 0.001-0.003 5 0.003-0.04 0
```

Right-hand picture at 10 maps near punctures (seeds 215, 216):

```
map 0 D1 1.6e-03 164 of 188 wrong {'WRONG: undecided, exact answer a capture': 163, 'WRONG: undecided, exact answer a cycle': 1, 'not clear-cut': 12, 'processor wrong at decided points': 164}
all maps 356 of 1968 wrong {'WRONG: undecided, exact answer a capture': 164, 'WRONG: undecided, exact answer a cycle': 192, 'neighbour open': 2, 'no exact answer': 1, 'not clear-cut': 26, 'open at the point, a neighbour answered': 3, 'processor wrong at decided points': 347}
map 1 D5 6.8e-05 0 of 200 wrong {}
map 2 D9 2.1e-04 96 of 195 wrong {'WRONG: undecided, exact answer a capture': 1, 'WRONG: undecided, exact answer a cycle': 95, 'neighbour open': 1, 'not clear-cut': 3, 'open at the point, a neighbour answered': 1, 'processor wrong at decided points': 89}
map 3 D2 1.2e-03 0 of 198 wrong {'not clear-cut': 2}
map 4 D5 1.7e-03 0 of 200 wrong {}
map 5 D8 7.6e-03 0 of 200 wrong {}
map 6 D3 2.4e-03 0 of 196 wrong {'not clear-cut': 4}
map 7 D10 2.7e-04 96 of 193 wrong {'WRONG: undecided, exact answer a cycle': 96, 'neighbour open': 1, 'no exact answer': 1, 'not clear-cut': 3, 'open at the point, a neighbour answered': 2, 'processor wrong at decided points': 94}
map 8 D5 7.2e-03 0 of 198 wrong {'not clear-cut': 2}
map 9 D6 7.4e-05 0 of 200 wrong {}
```

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- New sentence: "Where colours are mixed more finely than about 0.00001, the colour of a single point is not reliable: the stored map is off by typically 0.000006, and by up to 0.00067 at single points of the surface (measured at its grid points, 73573 values)." Values from table C4 above (typical: mean of the five medians, weighted by n, 6.48e-06; largest 6.7e-04).
