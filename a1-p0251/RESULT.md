# A1-p0251: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0251 of A1-p0251, stratum A1, tau [1, 3, 4, 1, 5, 6, 5]. x: position of vertex 3 (frame of A1-p0251: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0251.json --h 0.06`; builder commit b18097e98; spec sha256 30536f86e481d741. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 43096, E 129312, F 86208, chi -8, bad edges 0, components 1, links ok True; final mesh: V 76872, E 230640, F 153760, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 63 of 63 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 17, 'w_meets': 33, 'total': 70}; spec {'drop': 20, 'collision': 17, 'w_meets': 33, 'total': 70} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.41e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.97e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.42e-35; 18 vertex cycles, error 1.10e-31 | yes |
| U4 | < 1e-8; 0; -8 | area difference -3.57e-10; 54 faces, 0 without partner; V - E + F = -8; circumradius 4.0687 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8325, median 4.0e-06, max 4.4e-05, over 1e-3: 0; x: n 8325, median 4.1e-06, max 2.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 213499, median 4.0e-06, max 7.3e-05; x: n 213499, median 4.2e-06, max 3.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 2.3e-05, 4.5e-05; max x 7.9e-05, 1.9e-04, 3.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8817; holes 0; 126 charts | yes |
| P1 | < 1e-30 | closing errors 1.63e-78, 2.69e-77, 3.4e-78, 2.97e-81, 3.65e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9435, disc off centre 0.9640, dynamical plane start 1.0000, off centre 0.9800 | yes |
| V2s start view | raw, no level | 1427 of 1435 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1512 of 1516 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e+04, over 1e-4: 1.88 %, over 1e-3: 0.55 %; cycle used for captures: max 7.2e+01, over 1e-4: 1.83 %, over 1e-3: 0.67 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1728967 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1692 conditioned points differ, 308 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1727 conditioned points differ, 273 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1714 conditioned points differ, 286 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1647 settled points differ (in double: 0); conditioned (G1) points left out: 43; G1 on this seed: 12 of 1690 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1649 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 2 of 1687 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1690 settled points differ (in double: 0); conditioned (G1) points left out: 37; G1 on this seed: 7 of 1727 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1664; G1s: 0 of 1665; left out: 28; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1692; G1s: 0 of 1693; left out: 35; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1682; G1s: 0 of 1682; left out: 32; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 600, 0 of 1759, 0 of 804; conditioned 8 of 651, 1 of 1792, 7 of 839 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25739 | 9.1e-06 | 6.7e-01 | 1.0e+00 | 432 |
| 0.02 to 0.05 | 13220 | 9.6e-06 | 6.2e-01 | 9.9e-01 | 220 |
| 0.05 to 0.1 | 15354 | 1.1e-05 | 2.9e-02 | 6.3e-01 | 174 |
| 0.1 to 0.3 | 64877 | 7.8e-06 | 1.9e-04 | 2.6e-01 | 41 |
| 0.3 to 99 | 94088 | 6.8e-06 | 5.0e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.8e-07, 3.1e-01, 6.5e-01; after the root step 1.9e-17, 3.1e-01, 6.5e-01.

G1, conditioned points that differ (all seeds): vertex 8256 chart 52 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 58 smallest gap 1.7e-01; vertex 8172 chart 69 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 112 smallest gap 2.6e-01; vertex 4546 chart 123 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 7.2e-01; vertex 62368 chart 11 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 0 time 163 smallest gap 5.7e-01; vertex 22563 chart 1 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.2e-01; vertex 22585 chart 1 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.0e-01; vertex 17564 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 60 smallest gap 2.6e-01; vertex 55065 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 7.9e-01; vertex 40534 chart 77 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 87 smallest gap 9.1e-01; vertex 51684 chart 70 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 23 smallest gap 2.3e-01; vertex 73554 chart 76 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 185 smallest gap 8.8e-01; vertex 56526 chart 110 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 98 smallest gap 9.1e-01; vertex 43336 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 88 smallest gap 5.6e-01; vertex 48764 chart 76 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 8.1e-01; vertex 9041 chart 64 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 3.4e-01; vertex 72956 chart 44 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 5.5e-01; vertex 27424 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 23 smallest gap 1.4e-01; vertex 73554 chart 76 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 185 smallest gap 8.8e-01; vertex 70208 chart 117 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 66 smallest gap 4.6e-01; vertex 48114 chart 38 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 81 smallest gap 2.5e-01; vertex 22373 chart 1 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 33 time 261 smallest gap 7.4e-01; vertex 48425 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 3.0e-01; vertex 36929 chart 108 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 5.3e-01; vertex 6936 chart 100 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 1.9e-01; vertex 73745 chart 9 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 32 smallest gap 1.2e-01; vertex 43170 chart 106 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 7.1e-02; vertex 43336 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 88 smallest gap 5.6e-01; vertex 51111 chart 9 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 1.4e-01; vertex 63981 chart 38 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 1.5e-01; vertex 18117 chart 25 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 286 smallest gap 8.7e-01; vertex 6361 chart 70 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 2.3e-01; vertex 75941 chart 76 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 8.7e-01; vertex 53086 chart 97 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 1.3e-01; vertex 70665 chart 97 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 1.6e-01; vertex 55500 chart 70 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 2.4e-01; vertex 52328 chart 97 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 1.2e-01; vertex 4546 chart 123 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 7.2e-01; vertex 15081 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 59 smallest gap 1.5e-01.

## Places

Sheets 4. Punctures: drop 20, collision 17, w_meets 33, total 70. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = -1+0i: [2, 1, 1]; y = -3.30278+0i: [2, 1, 1]; y = 0.302776+0i: [2, 1, 1]; y = -2.41421+0i: [2, 1, 1]; y = 0.414214+0i: [2, 1, 1]; y = 0.5+0.866025i: [2, 1, 1]; y = 0.5-0.866025i: [2, 1, 1]; y = 0.914214+0.579471i: [2, 2]; y = 0.914214-0.579471i: [2, 2]; y = -1.91421+1.77882i: [2, 2]; y = -1.91421-1.77882i: [2, 2]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 2.52335, 3.50794, 3.86984, 3.90304, 4.36925, 4.45614, 4.45975, 4.48213, 4.54644, 4.97167, 5.04670, 5.13953, 5.22866, 5.36746, 5.42157, 5.61956, 5.64593, 5.76783, 5.91266.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1560576 | 1209cdb23569aa63 |
| data/chart_map.png | 72132 | 3544473588be53cd |
| data/chart_meta.json | 51649 | ab2461d52b0762db |
| data/conformal_data.js | 53424 | 0d5d13e89eacc413 |
| data/curve_data.js | 12153 | 5fb6e9226e109711 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 29, mono 5, metric 26, group 329, charts 25, page 1, browser 262, gate 332, gate31 107, gate35 103, gate41 300, gate42 101, gate43 103, gate-dyn 58. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 20 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9435, disc off centre 0.9640, dynamical plane start 1.0000, off centre 0.9800; before: agreement: disc start 0.9435, disc off centre 0.9640, dynamical plane start 1.0000, off centre 0.9800.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1209cdb23569aa63, data/chart_map.png 3544473588be53cd, data/chart_meta.json ab2461d52b0762db, data/conformal_data.js 0d5d13e89eacc413, data/curve_data.js 5fb6e9226e109711. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
