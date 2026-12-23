# A1-p0136: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW, not a theorem. The surface was checked by a session that did not build it: side pairings, equation, boundary, markers and holomorphy. Record: atlas-verify-census-2 7e5ce279, runs/2026-12-22-verify-surfaces/result.md. Two earlier forms of the surface test failed because of the test (difference quotients with h = 1e-4; ring test without folding); their values are in that record. The left picture was counted by a session that did not build the page; the right-hand picture and the display were tested only by the builder.

Member A1-p0136 of A1-p0136, stratum A1, tau [1, 3, 4, 0, 2]. x: position of vertex 4 (frame of A1-p0136: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0136.json --h 0.06`; builder commit c7833d6b7; spec sha256 41cd79c27850c184. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 19574, E 58728, F 39152, chi -2, bad edges 0, components 1, links ok True; final mesh: V 31130, E 93396, F 62264, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 53 of 53 candidates equal | yes |
| M4 | equal where given | computed {'drop': 19, 'collision': 0, 'w_meets': 33, 'total': 52}; spec {'drop': 19, 'collision': 0, 'w_meets': 33, 'total': 52} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 5.51e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.62e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.47e-37; 6 vertex cycles, error 3.19e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 4.26e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1572 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8170, median 4.2e-06, max 4.8e-05, over 1e-3: 0; x: n 8170, median 4.7e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 85223, median 4.2e-06, max 5.1e-05; x: n 85223, median 4.7e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.3e-05, 3.6e-05; max x 5.6e-05, 8.3e-05, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8855; holes 0; 55 charts | yes |
| P1 | < 1e-30 | closing errors 1.6e-81, 3.5e-81, 3.81e-81, 2.93e-81, 4.14e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9756, disc off centre 0.9728, dynamical plane start 0.9961, off centre 0.9991 | yes |
| V2s start view | raw, no level | 1578 of 1579 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1600 of 1600 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.4e-02, over 1e-4: 0.94 %, over 1e-3: 0.39 %; cycle used for captures: max 1.4e-02, over 1e-4: 0.94 %, over 1e-3: 0.39 % | yes |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 746863 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1797 conditioned points differ, 203 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1797 conditioned points differ, 203 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1786 conditioned points differ, 214 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1787 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1805 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1808 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1816 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1780 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1792 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1784; G1s: 0 of 1784; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1787; G1s: 0 of 1787; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1770; G1s: 0 of 1770; left out: 16; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1545, 0 of 1745, 0 of 1975; conditioned 0 of 1554, 0 of 1758, 0 of 1977 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17865 | 6.5e-06 | 4.5e-05 | 8.3e-05 | 0 |
| 0.02 to 0.05 | 9276 | 6.9e-06 | 6.9e-05 | 1.1e-04 | 0 |
| 0.05 to 0.1 | 12167 | 8.1e-06 | 8.1e-05 | 1.7e-04 | 0 |
| 0.1 to 0.3 | 36736 | 8.8e-06 | 1.1e-04 | 2.5e-04 | 0 |
| 0.3 to 99 | 9023 | 8.7e-06 | 5.5e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-06, 6.8e-05, 5.9e-02; after the root step 1.6e-17, 8.6e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 26997 chart 19 settled 0 fails (iii, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.2e-01; vertex 7997 chart 52 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 68 smallest gap 1.7e-01; vertex 21587 chart 10 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 62 smallest gap 9.9e-02; vertex 30459 chart 4 settled 0 fails (iii) exact 34 GPU 32 CPU 36 time 32 smallest gap 2.1e-01.

## Places

Sheets 2. Punctures: drop 19, collision 0, w_meets 33, total 52. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0.82241+0.26242i: [2]; y = 0.82241-0.26242i: [2]; y = 0.203399+1.12799i: [2]; y = 0.203399-1.12799i: [2]; y = 1.97419+2.06735i: [2]; y = 1.97419-2.06735i: [2].

Shortest distinct translation lengths: 2.54323, 2.57716, 2.90154, 2.92182, 3.43402, 3.52713, 3.86981, 3.92613, 4.10000, 4.62748, 4.68434, 4.95253, 5.08647, 5.15432, 5.28650, 5.29846, 5.58338, 5.76246, 5.77134, 5.80308.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 675840 | fa13f3f0dce9b35d |
| data/chart_map.png | 19268 | f793e491c3d39f45 |
| data/chart_meta.json | 20274 | 29ba826c400ce5c6 |
| data/conformal_data.js | 29803 | e0b7ceff240a1a4c |
| data/curve_data.js | 1678 | 66b964a5b5f3c971 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 18, mono 2, metric 23, group 16, charts 6, page 1, browser 419, gate 142, gate31 156, gate35 144, gate41 142, gate42 125, gate43 137, gate-dyn 106. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.124634, 0.465141 of the disc, score 0.4433, 10 visible regions; 34 of 97 candidates admissible.

Puncture kinds: 19 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9756, disc off centre 0.9728, dynamical plane start 0.9991, off centre 0.9991; before: agreement: disc start 0.9756, disc off centre 0.9728, dynamical plane start 0.9961, off centre 0.9991.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin fa13f3f0dce9b35d, data/chart_map.png f793e491c3d39f45, data/chart_meta.json 29ba826c400ce5c6, data/conformal_data.js e0b7ceff240a1a4c, data/curve_data.js 66b964a5b5f3c971. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Deciding count and samples near punctures (2026-12-22)

Page checker, atlas-verify-pages 7ff89833f (DEFINITION.md with its corrections, x_A1-p0136.log), software graphics, RAW. Clear-cut means that the exact colour stays the same under small moves. Their size: 0.00001 for the whole area; 0.000000001 for the first sample near punctures; hyperbolic distance 0.0001 for the second one; in the right-hand picture 0.00001 for the point and 0.000000001 for the map. Whole area (6700 points, seed 209, clear-cut under moves of 1e-5; limit 1 per 1000): 1 of 6047 wrong. Second sample (2000, seed 207, moves of 1e-9): 14 of 1961, processor right at all. Near punctures of the drawn drop type (500, seed 208, 1e-5 to 10^-1.5): 14 of 494 (5 undecided although a cycle attracts or captures them, 6 with a wrong period, 2 with another marked colour than the exact one, 1 with the colour of a marked cycle that does not capture it; D3: 10, up to 0.00044, D19: 2, up to 0.00002, D1: 1, up to 0.00032, D2: 1, up to 0.019). Near all punctures, 60 each (3e-4 to 3e-2, seed 8): page checker (earlier version of the rule) 5 of 3038, builder (final rule) 5 of 3040. The two samples differ because the first goes down to 1e-5 and takes only the drawn drop type, the second starts at 3e-4 and takes all punctures. By distance (existing points, near_bins.py):

```
own 0.0003-0.001 5/823 0.001-0.003 0/730 0.003-0.01 0/764 0.01-0.03 0/723
checker wrong 14 0-0.0001 7 0.0001-0.0003 3 0.0003-0.001 3 0.001-0.003 0 0.003-0.04 1
```

Right-hand picture at 10 maps near punctures (seeds 215, 216):

```
map 0 D2 1.6e-03 0 of 199 wrong {'not clear-cut': 1}
all maps 99 of 1974 wrong {'WRONG: undecided, exact answer a cycle': 98, 'WRONG: wrong period': 1, 'not clear-cut': 26, 'processor wrong at decided points': 109}
map 1 D10 6.8e-05 0 of 194 wrong {'not clear-cut': 6}
map 2 D18 2.1e-04 0 of 200 wrong {}
map 3 D4 1.2e-03 1 of 198 wrong {'WRONG: wrong period': 1, 'not clear-cut': 2}
map 4 D9 1.7e-03 0 of 198 wrong {'not clear-cut': 2}
map 5 D15 7.6e-03 98 of 194 wrong {'WRONG: undecided, exact answer a cycle': 98, 'not clear-cut': 6, 'processor wrong at decided points': 109}
map 6 D5 2.4e-03 0 of 198 wrong {'not clear-cut': 2}
map 7 D19 2.7e-04 0 of 200 wrong {}
map 8 D9 7.2e-03 0 of 194 wrong {'not clear-cut': 6}
map 9 D11 7.4e-05 0 of 199 wrong {'not clear-cut': 1}
```

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- New sentence: "Where colours are mixed more finely than about 0.00001, the colour of a single point is not reliable: the stored map is off by typically 0.000008, and by up to 0.00025 at single points of the surface (measured at its grid points, 85067 values)." Values from table C4 above (typical: mean of the five medians, weighted by n, 8.00e-06; largest 2.5e-04).
