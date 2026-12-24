# A1-p0250: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0250 of A1-p0250, stratum A1, tau [1, 3, 4, 1, 5, 6, 4]. x: position of vertex 3 (frame of A1-p0250: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0250.json --h 0.06`; builder commit 614ee4162; spec sha256 256f9586b287b446. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 21844, E 65538, F 43692, chi -2, bad edges 0, components 1, links ok True; final mesh: V 41332, E 124002, F 82668, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 57 of 57 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 16, 'w_meets': 26, 'total': 62}; spec {'drop': 20, 'collision': 16, 'w_meets': 26, 'total': 62} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.19e-39 (160 bits) | yes |
| U2 | < 1e-8 | 1.46e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.40e-36; 5 vertex cycles, error 2.56e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.42e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2870 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7559, median 3.6e-06, max 6.6e-05, over 1e-3: 0; x: n 7559, median 4.4e-06, max 3.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 104303, median 3.6e-06, max 6.6e-05; x: n 104303, median 4.4e-06, max 4.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 4.5e-05; max x 2.1e-04, 4.1e-04, 3.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8968; holes 0; 136 charts | yes |
| P1 | < 1e-30 | closing errors 8.76e-79, 2.27e-78, 3.48e-78, 1.86e-79, 4.53e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9302, disc off centre 0.9229, dynamical plane start 0.7982, off centre 0.7166 | **NO** |
| V2s start view | raw, no level | 1431 of 1435 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1375 of 1388 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e-01, over 1e-4: 1.22 %, over 1e-3: 0.33 %; cycle used for captures: max 1.3e-01, over 1e-4: 1.22 %, over 1e-3: 0.39 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1783856 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1665 conditioned points differ, 335 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 8 of 1670 conditioned points differ, 330 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 13 of 1654 conditioned points differ, 346 unconditioned; page data read in double: 12 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1640 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 6 of 1673 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1609 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 6 of 1650 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1621 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 12 of 1668 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1627; G1s: 0 of 1628; left out: 38; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1637; G1s: 1 of 1637; left out: 33; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1622; G1s: 0 of 1623; left out: 32; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1869, 0 of 1984, 0 of 2004; conditioned 0 of 1893, 0 of 1991, 0 of 2005 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22460 | 9.3e-06 | 8.5e-04 | 2.1e-01 | 180 |
| 0.02 to 0.05 | 11270 | 7.8e-06 | 3.0e-04 | 5.3e-02 | 1 |
| 0.05 to 0.1 | 18068 | 6.1e-06 | 2.3e-04 | 7.3e-04 | 0 |
| 0.1 to 0.3 | 41945 | 6.3e-06 | 1.4e-04 | 4.5e-04 | 0 |
| 0.3 to 99 | 10390 | 7.8e-06 | 4.0e-05 | 1.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.3e-07, 1.7e-01, 2.1e-01; after the root step 1.8e-17, 1.7e-01, 2.1e-01.

G1, conditioned points that differ (all seeds): vertex 7524 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.5e-01; vertex 25944 chart 108 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 8.6e-01; vertex 12374 chart 81 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.0e-01; vertex 16052 chart 65 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 2.5e-01; vertex 12542 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.9e-01; vertex 26587 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 2.2e-01; vertex 5885 chart 134 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 64 smallest gap 6.2e-01; vertex 20349 chart 67 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 5.1e-01; vertex 40577 chart 42 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 7.5e-01; vertex 27999 chart 89 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 39 smallest gap 9.4e-01; vertex 40792 chart 96 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 8.7e-01; vertex 9599 chart 3 settled 1 fails () exact 21 GPU 0 CPU 21 time 600 smallest gap 7.0e-01; vertex 9711 chart 3 settled 0 fails (iv) exact 32 GPU 33 CPU 32 time 93 smallest gap 7.1e-01; vertex 34865 chart 101 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 75 smallest gap 2.6e-01; vertex 4333 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 4.3e-01; vertex 26269 chart 124 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 105 smallest gap 5.4e-01; vertex 36395 chart 129 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 108 smallest gap 5.7e-01; vertex 37067 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.3e-01; vertex 9784 chart 27 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 3.0e-01; vertex 28137 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 23 smallest gap 2.3e-01; vertex 4817 chart 61 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 70 smallest gap 2.9e-01; vertex 7754 chart 41 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 5.8e-01; vertex 11150 chart 81 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 6.6e-01; vertex 37067 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.3e-01; vertex 2061 chart 96 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 275 smallest gap 9.1e-01; vertex 5553 chart 81 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.1e-01; vertex 40547 chart 70 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 7.7e-01; vertex 7524 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.5e-01; vertex 1735 chart 42 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 25 smallest gap 8.3e-01; vertex 28549 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 7.2e-01; vertex 4333 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 4.3e-01; vertex 35792 chart 1 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 25 smallest gap 8.8e-01; vertex 36395 chart 129 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 108 smallest gap 5.7e-01; vertex 3931 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 60 smallest gap 4.6e-01; vertex 7524 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.5e-01; vertex 13217 chart 55 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.6e-01; vertex 4333 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 4.3e-01; vertex 13225 chart 55 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 9.6e-01; vertex 5885 chart 134 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 64 smallest gap 6.2e-01; vertex 5997 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 2.9e-01; vertex 40547 chart 70 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 7.7e-01; vertex 7524 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.5e-01; vertex 3931 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 60 smallest gap 4.6e-01; vertex 4636 chart 37 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 58 smallest gap 2.8e-01; vertex 7365 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 6.3e-01; vertex 25944 chart 108 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 8.6e-01; vertex 3702 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 2.7e-01; vertex 29461 chart 9 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 117 smallest gap 9.0e-01; vertex 34865 chart 101 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 75 smallest gap 2.6e-01; vertex 37067 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.3e-01.

## Places

Sheets 2. Punctures: drop 20, collision 16, w_meets 26, total 62. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2]; y = -1+0i: [2]; y = -3.39706+0i: [2]; y = -2.33775+0i: [2]; y = 0.867409+0.504943i: [2]; y = 0.867409-0.504943i: [2].

Shortest distinct translation lengths: 1.94027, 2.29197, 2.66905, 3.45528, 3.56996, 3.59167, 3.63336, 3.88053, 4.06024, 4.26963, 4.45276, 4.58080, 4.58393, 5.16328, 5.25989, 5.26766, 5.32845, 5.33809, 5.41471, 5.49990.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1671168 | e18de06a7fea29b9 |
| data/chart_map.png | 26168 | a6a32dad43662ead |
| data/chart_meta.json | 47022 | 2ddb36be90f1d2d1 |
| data/conformal_data.js | 36103 | b8c48a146e5e0e02 |
| data/curve_data.js | 7075 | cd64235bbfbd5969 |
| data/display.js | 1303 | a0e5d40532c83d46 |

Total 1.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 17, mono 2, metric 7, group 17, charts 10, page 1, browser 396, gate 161, gate31 173, gate35 171, gate41 161, gate42 172, gate43 161, gate-dyn 111. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus: record 2d131385 (F:A=2, F:B=2, G:A=2, G:B=2 (G = F)); CONFIRMED in 23b65d36 verify_genus_sweep/VERDICT.md. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.122496, 0.122496 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 9 of 97 candidates admissible.

Puncture kinds: 20 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9302, disc off centre 0.9229, dynamical plane start 0.9084, off centre 0.7166; before: agreement: disc start 0.9302, disc off centre 0.9229, dynamical plane start 0.7982, off centre 0.7166.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e18de06a7fea29b9, data/chart_map.png a6a32dad43662ead, data/chart_meta.json 2ddb36be90f1d2d1, data/conformal_data.js b8c48a146e5e0e02, data/curve_data.js cd64235bbfbd5969. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
