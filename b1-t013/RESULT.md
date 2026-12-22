# B1-t013: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0029 of B1-p0029, stratum B1, tau [1, 2, 3, 0]. x: u = position of vertex 2 (frame of B1-p0029: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: v = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t013.json --h 0.06`; builder commit be8da432; spec sha256 ff9c698bb6f9d404. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9633, E 28905, F 19270, chi -2, bad edges 0, components 1, links ok True; final mesh: V 24800, E 74406, F 49604, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16}; spec {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16} | yes |
| U1 | < 1e-9 | 3.11e-14 (double), 3.26e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.78e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.27e-35; 4 vertex cycles, error 4.67e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -1.42e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1441 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8653, median 4.8e-06, max 1.3e-04, over 1e-3: 0; x: n 8653, median 5.0e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 71153, median 4.8e-06, max 1.3e-04; x: n 71153, median 5.0e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.7e-05, 4.7e-05; max x 2.8e-05, 3.9e-05, 6.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8476; holes 0; 41 charts | yes |
| P1 | < 1e-30 | closing errors 1.84e-80, 6.42e-80, 7.53e-82, 7.56e-82, 9.87e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9058, disc off centre 0.9113, dynamical plane start 0.9744, off centre 0.9991 | yes |
| V2s start view | raw, no level | 1446 of 1448 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1461 of 1463 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.3e-03, over 1e-4: 0.94 %, over 1e-3: 0.22 %; cycle used for captures: max 4.5e-03, over 1e-4: 0.83 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 552015 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1612 conditioned points differ, 388 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1619 conditioned points differ, 381 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1638 conditioned points differ, 362 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1549 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 0 of 1581 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1587 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 2 of 1609 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1558 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 0 of 1583 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1584; G1s: 0 of 1600; left out: 28; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1585; G1s: 0 of 1609; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1606; G1s: 0 of 1630; left out: 32; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 763, 0 of 1038, 0 of 2009; conditioned 0 of 771, 0 of 1044, 0 of 2010 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5975 | 4.1e-06 | 4.2e-05 | 8.6e-05 | 0 |
| 0.02 to 0.05 | 4692 | 4.7e-06 | 3.4e-05 | 2.7e-04 | 0 |
| 0.05 to 0.1 | 5110 | 5.0e-06 | 6.2e-05 | 4.2e-04 | 0 |
| 0.1 to 0.3 | 30005 | 7.1e-06 | 1.9e-04 | 6.5e-04 | 0 |
| 0.3 to 99 | 25308 | 1.1e-05 | 1.4e-04 | 5.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.4e-06, 3.4e-05, 1.0e-03; after the root step 2.2e-17, 8.2e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 13736 chart 31 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 10304 chart 25 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 120 smallest gap 1.3e-01; vertex 6652 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 44 smallest gap 4.9e-01; vertex 11048 chart 16 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.7e-01; vertex 13736 chart 31 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 2858 chart 0 settled 0 fails (iii) exact 34 GPU 35 CPU 34 time 103 smallest gap 1.4e-01; vertex 4229 chart 4 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.6e-02.

## Places

Sheets 3. Punctures: drop 10, collision 0, w_meets 6, total 16. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 1.5+0i: [2, 1]; y = -0.5+0i: [2, 1]; y = 1.19461+0.111756i: [2, 1]; y = 1.19461-0.111756i: [2, 1]; y = -0.406269+0.396224i: [2, 1]; y = -0.406269-0.396224i: [2, 1]; y = -0.367473+0.623451i: [2, 1]; y = -0.367473-0.623451i: [2, 1].

Shortest distinct translation lengths: 1.59279, 2.59142, 2.87979, 3.18559, 3.61852, 3.67342, 3.89213, 3.95656, 4.36311, 4.36670, 4.48650, 4.61182, 4.77838, 4.82207, 4.94213, 5.18285, 5.18404, 5.39868, 5.40327, 5.51467.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 503808 | 695d9640a9ff0f0b |
| data/chart_map.png | 17220 | 397bec14cecfa9fd |
| data/chart_meta.json | 15587 | b47454e20dcb60b7 |
| data/conformal_data.js | 14145 | b1368d23d285e8ac |
| data/curve_data.js | 1255 | ff8b003c63c34ed5 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 6, group 15, charts 5, page 1, browser 256, gate 116, gate31 119, gate35 112, gate41 105, gate42 100, gate43 105, gate-dyn 68. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u, y = v of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.340507, 0.340507 of the disc, score 0.4264, 4 visible regions; 31 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9058, disc off centre 0.9113, dynamical plane start 0.9996, off centre 0.9991; before: agreement: disc start 0.9058, disc off centre 0.9113, dynamical plane start 0.9744, off centre 0.9991.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 695d9640a9ff0f0b, data/chart_map.png 397bec14cecfa9fd, data/chart_meta.json b47454e20dcb60b7, data/conformal_data.js b1368d23d285e8ac, data/curve_data.js ff8b003c63c34ed5. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
