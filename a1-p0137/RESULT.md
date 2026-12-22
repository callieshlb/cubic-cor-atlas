# A1-p0137: page for the genus 5 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0137 of A1-p0137, stratum A1, tau [1, 3, 4, 2, 0]. x: x4, the position of vertex 4 (vertices 0, 1, 2 at 0, 1, infinity). y: x3, the position of vertex 3.

Command: `python3 builder/build.py specs/A1-p0137.json --h 0.06`; builder commit ab77c85dc; spec sha256 353dc7635d696f87. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 46985, E 140979, F 93986, chi -8, bad edges 0, components 1, links ok True; final mesh: V 71210, E 213654, F 142436, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 96 of 96 candidates equal | yes |
| M4 | equal where given | computed {'drop': 30, 'collision': 0, 'w_meets': 58, 'total': 88}; spec gives none | yes |
| U1 | < 1e-9 | 1.78e-14 (double), 2.53e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.84e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.79e-36; 18 vertex cycles, error 2.98e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference 1.42e-14; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7324 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7998, median 3.8e-06, max 7.4e-05, over 1e-3: 0; x: n 7998, median 4.3e-06, max 2.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 191550, median 3.8e-06, max 1.2e-04; x: n 191550, median 4.2e-06, max 5.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.3e-05, 6.5e-05, 1.2e-04; max x 1.9e-04, 3.6e-04, 5.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8462; holes 0; 101 charts | yes |
| P1 | < 1e-30 | closing errors 9.89e-81, 4.77e-81, 1.82e-80, 9.53e-82, 6.65e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9185, disc off centre 0.9196, dynamical plane start 0.8273, off centre 0.9991 | **NO** |
| V2s start view | raw, no level | 1408 of 1408 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1465 of 1467 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.4e+01, over 1e-4: 5.32 %, over 1e-3: 2.33 %; cycle used for captures: max 7.4e+01, over 1e-4: 5.32 %, over 1e-3: 2.27 % | repair list |
| V3 | < 1e-12 | largest relative F 8.1e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1372579 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1634 conditioned points differ, 366 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1621 conditioned points differ, 379 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1588 conditioned points differ, 412 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1583 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 0 of 1601 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1568 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 0 of 1590 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1581 settled points differ (in double: 0); conditioned (G1) points left out: 26; G1 on this seed: 1 of 1607 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1603; G1s: 0 of 1614; left out: 31; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1591; G1s: 0 of 1602; left out: 30; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1572; G1s: 0 of 1582; left out: 16; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1618, 0 of 2010, 0 of 1582; conditioned 0 of 1633, 0 of 2016, 0 of 1601 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 1 of 1 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 4732, G1: 1 of 4843 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 29106 | 7.3e-06 | 5.2e-04 | 6.9e-04 | 0 |
| 0.02 to 0.05 | 16179 | 6.4e-06 | 4.3e-04 | 1.3e-03 | 0 |
| 0.05 to 0.1 | 14465 | 8.2e-06 | 1.4e-04 | 2.1e-03 | 0 |
| 0.1 to 0.3 | 61201 | 9.9e-06 | 1.4e-04 | 1.1e-03 | 0 |
| 0.3 to 99 | 70339 | 7.3e-06 | 5.6e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-06, 4.4e-05, 1.3e-01; after the root step 1.7e-17, 8.5e-17, 1.6e-16.

G1, conditioned points that differ (all seeds): vertex 69920 chart 42 settled 0 fails (iii) exact 34 GPU 36 CPU 36 time 31 smallest gap 2.1e-01; vertex 19929 chart 66 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 35 smallest gap 6.7e-02.

## Places

Sheets 3. Punctures: drop 30, collision 0, w_meets 58, total 88. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1]; y = -3.36433+0i: [2, 1]; y = 0.486708+0i: [2, 1]; y = 3.66808+0i: [2, 1]; y = 0.169537+0.0265279i: [2, 1]; y = 0.169537-0.0265279i: [2, 1]; y = 0.856+0.226709i: [2, 1]; y = 0.856-0.226709i: [2, 1]; y = 1.54917+0.734983i: [2, 1]; y = 1.54917-0.734983i: [2, 1]; y = 1.48053+0.831516i: [2, 1]; y = 1.48053-0.831516i: [2, 1]; y = -0.550469+1.02853i: [2, 1]; y = -0.550469-1.02853i: [2, 1].

Shortest distinct translation lengths: 3.68327, 3.69442, 3.94658, 4.11569, 4.12969, 4.21356, 4.40478, 4.44874, 4.55827, 4.57049, 4.85914, 4.93035, 4.93456, 4.98717, 5.03932, 5.17353, 5.21808, 5.24751, 5.27661, 5.43654.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1241088 | 92c88a3648bdd9d6 |
| data/chart_map.png | 29759 | f2c0dcb8457eb20e |
| data/chart_meta.json | 41436 | 2dec266af45ea469 |
| data/conformal_data.js | 58512 | fc2e7822fed769af |
| data/curve_data.js | 1784 | 085bd1926f615d8b |

Total 1.4 MB (limit 10 MB). Seconds per stage: spec 0, cover 36, mono 4, metric 70, group 343, charts 15, page 1, browser 234, gate 100, gate31 107, gate35 101, gate41 104, gate42 109, gate43 116, gate-dyn 72. Peak memory of one process 4.2 GB.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.497736, -0.497736 of the disc, score 0.2828, 7 visible regions; 28 of 97 candidates admissible.

Puncture kinds: all 30 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9185, disc off centre 0.9196, dynamical plane start 0.9935, off centre 0.9991; before: agreement: disc start 0.9185, disc off centre 0.9196, dynamical plane start 0.8273, off centre 0.9991.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 92c88a3648bdd9d6, data/chart_map.png f2c0dcb8457eb20e, data/chart_meta.json 2dec266af45ea469, data/conformal_data.js fc2e7822fed769af, data/curve_data.js 085bd1926f615d8b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Newest count of the left picture of the live page, 2026-12-22 (RAW)

The page checker's program, unchanged, run by the session that builds the page: branch atlas-hyp-batch-p4-2, commit 2b2e1be6, `runs/2026-12-22-hyp-batch-r/lc/` (scripts/DEFINITION.md, lc_A1-p0137.log). Whole area, 6700 points, clear-cut under moves of 1e-5: 76 of 5298 wrong (14.35 per 1000); start view 68 of 1827; close to punctures (moves of 1e-9) 44 of 438. The registered level is 1 per 1000.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 78 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.
