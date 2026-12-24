# A2-p0081: page for the genus 4 curve (RAW)

**Correction, 2026-12-24 (RAW): 84 of 4421 test points are wrong by the final rule (19.0 per 1000). The older "0 of 4307" in the table below and the "61 of 4307" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 975 | 5025 | 6000 |
| counted | 79 | 4342 | 4421 |
| wrong | 76 | 8 | 84 |
| - page undecided, a cycle attracts | 56 | 0 | 56 |
| - page shows another period | 19 | 0 | 19 |
| - marked cycle right, point of the cycle wrong | 1 | 5 | 6 |
| - colour without support of the exact map | 0 | 2 | 2 |
| - page shows a marked cycle, another cycle attracts | 0 | 1 | 1 |
| not clear-cut, not counted | 895 | 683 | 1578 |
| no exact answer, not counted | 1 | 0 | 1 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 81 of 4178 (19.4 per 1000). Of the settled points of the older count, 61 with a marked colour differ from the exact answer at the point itself, as on 2026-12-22; 56 of them are not clear-cut and not counted here, 5 are among the 84. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0081 of A2-p0081, stratum A2, tau [1, 2, 3, 4, 0]. x: u3 = position of vertex 3 in the P-frame (vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 in the P-frame.

Command: `python3 builder/build.py specs/A2-p0081.json --h 0.06`; builder commit ab77c85dc; spec sha256 244a2bcce0ded886. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 31870, E 95628, F 63752, chi -6, bad edges 0, components 1, links ok True; final mesh: V 51593, E 154797, F 103198, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 40, 'total': 54}; spec gives none | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 1.77e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.13e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.74e-36; 14 vertex cycles, error 9.34e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference 8.53e-14; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4581 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8427, median 4.3e-06, max 5.7e-05, over 1e-3: 0; x: n 8427, median 4.6e-06, max 1.1e-03, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 145062, median 4.3e-06, max 8.4e-05; x: n 145062, median 4.6e-06, max 1.5e-03 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 3.2e-05, 5.2e-05, 5.2e-05; max x 1.2e-03, 1.5e-03, 9.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8725; holes 0; 67 charts | yes |
| P1 | < 1e-30 | closing errors 5.11e-81, 6.28e-81, 3.08e-79, 7.66e-81, 1.19e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9274, disc off centre 0.9024, dynamical plane start 0.9935, off centre 0.8958 | **NO** |
| V2s start view | raw, no level | 1389 of 1389 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1384 of 1384 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.5e-02, over 1e-4: 1.88 %, over 1e-3: 0.72 %; cycle used for captures: max 6.5e-02, over 1e-4: 1.77 %, over 1e-3: 0.72 % | repair list |
| V3 | < 1e-12 | largest relative F 8.6e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 915748 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1411 conditioned points differ, 589 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1466 conditioned points differ, 534 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1447 conditioned points differ, 553 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1412 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 0 of 1432 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1460 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 1 of 1475 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1435 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 1 of 1456 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1382; G1s: 0 of 1397; left out: 29; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1432; G1s: 0 of 1451; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1421; G1s: 0 of 1435; left out: 26; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 790, 0 of 1906, 0 of 1635; conditioned 0 of 803, 0 of 1912, 0 of 1649 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 5 of 5 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 4307, G1: 5 of 4324 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22559 | 5.7e-06 | 8.5e-04 | 1.2e-03 | 0 |
| 0.02 to 0.05 | 10781 | 4.7e-06 | 9.7e-04 | 1.5e-03 | 0 |
| 0.05 to 0.1 | 9408 | 5.7e-06 | 1.2e-04 | 9.8e-04 | 0 |
| 0.1 to 0.3 | 42754 | 8.7e-06 | 1.3e-04 | 7.1e-04 | 0 |
| 0.3 to 99 | 59382 | 5.7e-06 | 4.3e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.2e-06, 2.6e-05, 1.8e-02; after the root step 1.8e-17, 7.7e-17, 1.5e-16.

G1, conditioned points that differ (all seeds): vertex 35652 chart 6 settled 0 fails (iii) exact 36 GPU 32 CPU 32 time 46 smallest gap 8.6e-02; vertex 35034 chart 33 settled 0 fails (iii) exact 34 GPU 36 CPU 33 time 59 smallest gap 2.3e-01; vertex 38780 chart 14 settled 0 fails (iii, iv) exact 32 GPU 35 CPU 36 time 76 smallest gap 6.0e-02; vertex 39850 chart 44 settled 0 fails (iii) exact 36 GPU 33 CPU 32 time 46 smallest gap 5.1e-01; vertex 47753 chart 54 settled 0 fails (iii) exact 33 GPU 36 CPU 36 time 30 smallest gap 6.4e-02; vertex 40128 chart 7 settled 0 fails (iii) exact 34 GPU 36 CPU 32 time 54 smallest gap 2.4e-01; vertex 11486 chart 12 settled 0 fails (iii) exact 36 GPU 33 CPU 35 time 37 smallest gap 6.9e-02.

## Places

Sheets 3. Punctures: drop 14, collision 0, w_meets 40, total 54. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1]; y = 0.288006+0i: [2, 1]; y = 0.457063+0i: [2, 1]; y = 0.517585+0i: [2, 1]; y = 0.895366+0i: [2, 1]; y = 3.20657+0i: [2, 1]; y = -0.571661+0.597186i: [2, 1]; y = -0.571661-0.597186i: [2, 1]; y = 0.61242+2.32737i: [2, 1]; y = 0.61242-2.32737i: [2, 1]; y = 0.776948+2.4195i: [2, 1]; y = 0.776948-2.4195i: [2, 1].

Shortest distinct translation lengths: 2.63055, 3.05368, 3.23841, 3.52385, 3.66119, 4.08630, 4.17736, 4.30601, 4.51899, 4.66217, 4.71698, 4.87670, 4.92100, 4.99305, 5.06282, 5.20461, 5.21487, 5.31921, 5.37094, 5.45490.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 823296 | 7df2965308c84396 |
| data/chart_map.png | 23526 | c64a3141f2ac397a |
| data/chart_meta.json | 28531 | 25da4e72674e3914 |
| data/conformal_data.js | 38925 | 653d3549bd6c9cf4 |
| data/curve_data.js | 1470 | f5065fb2aaa2458a |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 20, mono 2, metric 42, group 169, charts 9, page 1, browser 213, gate 114, gate31 107, gate35 132, gate41 110, gate42 99, gate43 102, gate-dyn 72. Peak memory of one process 2.0 GB.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.124634, -0.465141 of the disc, score 0.4642, 7 visible regions; 32 of 97 candidates admissible.

Puncture kinds: all 14 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9274, disc off centre 0.9024, dynamical plane start 0.9974, off centre 0.8958; before: agreement: disc start 0.9274, disc off centre 0.9024, dynamical plane start 0.9935, off centre 0.8958.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 7df2965308c84396, data/chart_map.png c64a3141f2ac397a, data/chart_meta.json 25da4e72674e3914, data/conformal_data.js 653d3549bd6c9cf4, data/curve_data.js f5065fb2aaa2458a. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
