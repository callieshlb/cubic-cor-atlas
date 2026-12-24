# A1-p0179: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0179 of A1-p0179, stratum A1, tau [1, 3, 4, 1, 5, 2]. x: position of vertex 3 (frame of A1-p0179: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0179.json --h 0.06`; builder commit 614ee4162; spec sha256 b8a76fd3cbd08f83. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 38568, E 115728, F 77152, chi -8, bad edges 0, components 1, links ok True; final mesh: V 73515, E 220569, F 147046, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 6, 'w_meets': 32, 'total': 56}; spec {'drop': 18, 'collision': 6, 'w_meets': 32, 'total': 56} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 2.28e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.83e-13; area 50.265482457436 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.45e-36; 17 vertex cycles, error 2.32e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference -2.56e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.6602 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8462, median 3.9e-06, max 5.3e-05, over 1e-3: 0; x: n 8462, median 4.1e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 208079, median 3.9e-06, max 5.6e-05; x: n 208079, median 4.0e-06, max 1.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.2e-05, 2.5e-05; max x 1.7e-05, 1.9e-05, 2.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8644; holes 0; 126 charts | yes |
| P1 | < 1e-30 | closing errors 9.87e-81, 5.67e-80, 5.73e-80, 9.96e-82, 6.97e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9584, disc off centre 0.9568, dynamical plane start 0.9957, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1528 of 1528 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1561 of 1564 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.2e+01, over 1e-4: 2.00 %, over 1e-3: 0.83 %; cycle used for captures: max 6.2e+01, over 1e-4: 1.94 %, over 1e-3: 0.83 % | repair list |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1677482 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1713 conditioned points differ, 287 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1741 conditioned points differ, 259 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1761 conditioned points differ, 239 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1709 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1720 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1703 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 4 of 1723 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1702 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1717 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1694; G1s: 1 of 1694; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1726; G1s: 0 of 1726; left out: 15; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1733; G1s: 0 of 1733; left out: 28; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1578, 0 of 2024, 0 of 1991; conditioned 0 of 1603, 0 of 2024, 0 of 1997 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17917 | 7.9e-06 | 1.5e-03 | 9.9e-01 | 113 |
| 0.02 to 0.05 | 12421 | 7.2e-06 | 5.1e-05 | 2.6e-04 | 0 |
| 0.05 to 0.1 | 13700 | 7.5e-06 | 7.2e-05 | 2.2e-04 | 0 |
| 0.1 to 0.3 | 71647 | 6.1e-06 | 1.2e-04 | 4.7e-04 | 0 |
| 0.3 to 99 | 92204 | 6.4e-06 | 5.4e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.4e-07, 7.5e-02, 9.8e-01; after the root step 2.0e-17, 7.4e-02, 1.6e-01.

G1, conditioned points that differ (all seeds): vertex 7537 chart 45 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 8.1e-02; vertex 26140 chart 46 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap 1.7e-04; vertex 31615 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 1.4e-01; vertex 61267 chart 57 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 73 smallest gap 3.8e-01; vertex 67306 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 2.7e-01; vertex 62050 chart 106 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 29 smallest gap 3.7e-01; vertex 17520 chart 41 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 3.4e-01; vertex 26127 chart 46 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 50 smallest gap 1.7e-04; vertex 7537 chart 45 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 8.1e-02; vertex 17110 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 1.2e-01; vertex 4904 chart 121 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 2.6e-01; vertex 7537 chart 45 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 8.1e-02; vertex 502 chart 87 settled 0 fails (iii) exact 33 GPU 36 CPU 33 time 43 smallest gap 2.0e-01; vertex 5396 chart 97 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 1.0e-01; vertex 26151 chart 46 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap 1.1e-04.

## Places

Sheets 4. Punctures: drop 18, collision 6, w_meets 32, total 56. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0.362131+0i: [2, 1, 1]; y = -0.9531+0.114832i: [2, 1, 1]; y = -0.9531-0.114832i: [2, 1, 1]; y = 0.45327+0.229066i: [2, 1, 1]; y = 0.45327-0.229066i: [2, 1, 1]; y = 0.38577+0.354847i: [2, 1, 1]; y = 0.38577-0.354847i: [2, 1, 1]; y = 0.918654+0.593553i: [2, 1, 1]; y = 0.918654-0.593553i: [2, 1, 1]; y = 0.675702+1.19323i: [2, 1, 1]; y = 0.675702-1.19323i: [2, 1, 1]; y = -1.77006+3.15348i: [2, 1, 1]; y = -1.77006-3.15348i: [2, 1, 1]; y = -1+0i: [2, 2]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 2.96052, 3.30318, 3.76089, 4.15117, 4.22324, 4.38690, 4.86761, 4.93926, 4.98153, 5.03555, 5.05047, 5.05264, 5.14972, 5.22430, 5.32950, 5.36906, 5.40087, 5.46040, 5.62337, 5.62547.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1548288 | 487c14712a7f72b1 |
| data/chart_map.png | 30554 | 9772db552b1cadf8 |
| data/chart_meta.json | 50001 | 62444277d717ff04 |
| data/conformal_data.js | 46529 | 223bc33c976388e0 |
| data/curve_data.js | 5057 | d47866a66d98e8bd |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 32, mono 4, metric 79, group 376, charts 17, page 1, browser 1076, gate 109, gate31 117, gate35 118, gate41 113, gate42 113, gate43 110, gate-dyn 76. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 30 of 97 candidates admissible.

Puncture kinds: 18 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9584, disc off centre 0.9568, dynamical plane start 0.9957, off centre 1.0000; before: agreement: disc start 0.9584, disc off centre 0.9568, dynamical plane start 0.9957, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 487c14712a7f72b1, data/chart_map.png 9772db552b1cadf8, data/chart_meta.json 62444277d717ff04, data/conformal_data.js 223bc33c976388e0, data/curve_data.js d47866a66d98e8bd. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
