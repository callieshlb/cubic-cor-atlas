# A1-p0310: page for the genus 4 curve (RAW)

Status: **HELD, STOP: failed V2, G1t seed 42; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0310 of A1-p0310, stratum A1, tau [3, 4, 5, 0, 4, 6, 3]. x: x = x4 = position of vertex 4 (frame of A1-p0310: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0310.json --h 0.06`; builder commit 685089e72; spec sha256 c22687a87958b5c4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 66050, E 198168, F 132112, chi -6, bad edges 0, components 1, links ok True; final mesh: V 91501, E 274521, F 183014, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 71 of 71 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 15, 'w_meets': 29, 'total': 68}; spec {'drop': 24, 'collision': 15, 'w_meets': 29, 'total': 68} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 7.98e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.99e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.06e-36; 15 vertex cycles, error 3.78e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference -1.56e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4129 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7576, median 4.3e-06, max 8.3e-05, over 1e-3: 0; x: n 7576, median 4.3e-06, max 2.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 231567, median 4.3e-06, max 1.6e-04; x: n 231567, median 4.4e-06, max 2.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.8e-05, 3.6e-05, 7.7e-05; max x 4.9e-05, 1.4e-04, 2.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8689; holes 0; 112 charts | yes |
| P1 | < 1e-30 | closing errors 6.33e-81, 9.49e-81, 1.81e-79, 4.93e-81, 5.36e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9202, disc off centre 0.8897, dynamical plane start 1.0000, off centre 0.9805 | **NO** |
| V2s start view | raw, no level | 1346 of 1349 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1292 of 1308 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.5e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 8.6e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1497856 bytes | yes |
| G1 | 0 (seed 32) | 13 of 1533 conditioned points differ, 467 unconditioned; page data read in double: 18 | **NO** |
| G1 seed 31 | 0 (seed 31) | 14 of 1524 conditioned points differ, 476 unconditioned; page data read in double: 17 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1517 conditioned points differ, 483 unconditioned; page data read in double: 17 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1499 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 11 of 1547 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1490 settled points differ (in double: 1); conditioned (G1) points left out: 57; G1 on this seed: 7 of 1547 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1472 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 11 of 1516 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1478; G1s: 1 of 1479; left out: 55; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1474; G1s: 0 of 1478; left out: 50; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1478; G1s: 0 of 1479; left out: 39; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2020, 0 of 1516, 0 of 81; conditioned 0 of 2020, 1 of 1543, 2 of 1866 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25801 | 8.1e-06 | 1.0e+00 | 1.0e+00 | 1042 |
| 0.02 to 0.05 | 13375 | 9.7e-06 | 3.0e-01 | 9.8e-01 | 294 |
| 0.05 to 0.1 | 15069 | 9.8e-06 | 1.8e-04 | 1.3e-01 | 44 |
| 0.1 to 0.3 | 91474 | 7.4e-06 | 1.5e-04 | 1.7e-01 | 7 |
| 0.3 to 99 | 85645 | 6.8e-06 | 5.7e-05 | 2.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.8e-07, 1.0e+00, 1.0e+00; after the root step 2.4e-17, 1.0e+00, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 32333 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 7.8e-01; vertex 82162 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 6.7e-01; vertex 76577 chart 6 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 6.9e-01; vertex 31777 chart 108 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 75 smallest gap 7.5e-01; vertex 81008 chart 61 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 169 smallest gap 3.1e-01; vertex 14751 chart 32 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 7.0e-01; vertex 16352 chart 25 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 0 time 231 smallest gap 6.5e-01; vertex 67680 chart 108 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 179 smallest gap 8.2e-01; vertex 43174 chart 54 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.0e+00; vertex 87750 chart 44 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 66 smallest gap 9.1e-01; vertex 16599 chart 51 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 81 smallest gap 6.8e-01; vertex 67345 chart 53 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 304 smallest gap 9.4e-01; vertex 11028 chart 21 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 64 smallest gap 3.6e-01; vertex 17338 chart 64 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 4.8e-01; vertex 31226 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 64 smallest gap 3.6e-01; vertex 67670 chart 42 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 267 smallest gap 8.2e-01; vertex 72846 chart 42 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 8.1e-01; vertex 77453 chart 38 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 4.7e-01; vertex 39 chart 78 settled 0 fails (iii) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.0e-02; vertex 70754 chart 27 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 33 time 326 smallest gap 2.0e-01; vertex 49033 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 0 time 200 smallest gap 1.7e-01; vertex 40602 chart 62 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 66 smallest gap 6.8e-01; vertex 12077 chart 36 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 6.0e-01; vertex 70964 chart 76 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 7.4e-01; vertex 83379 chart 78 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.3e-01; vertex 43363 chart 54 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 370 smallest gap 1.0e+00; vertex 60010 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 247 smallest gap 8.6e-01; vertex 25072 chart 25 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 7.0e-01; vertex 69818 chart 69 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 69 smallest gap 1.0e+00; vertex 82078 chart 11 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 98 smallest gap 5.9e-01; vertex 8390 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 27 smallest gap 5.4e-01; vertex 30928 chart 25 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 298 smallest gap 6.9e-01; vertex 81008 chart 61 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 169 smallest gap 3.1e-01; vertex 84657 chart 64 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 387 smallest gap 4.2e-01; vertex 62335 chart 73 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 275 smallest gap 7.0e-01; vertex 76831 chart 74 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 9.5e-01; vertex 76577 chart 6 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 6.9e-01; vertex 76422 chart 29 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 27 smallest gap 8.8e-01; vertex 70293 chart 20 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 41 smallest gap 9.2e-01; vertex 5037 chart 107 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 117 smallest gap 4.0e-01; vertex 26545 chart 35 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 7.7e-01; vertex 62773 chart 79 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 133 smallest gap 6.2e-01; vertex 32333 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 7.8e-01; vertex 67670 chart 42 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 267 smallest gap 8.2e-01; vertex 40386 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 6.8e-01; vertex 16840 chart 100 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 5.5e-01; vertex 12812 chart 32 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.0e-01; vertex 33364 chart 78 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.6e-02; vertex 67807 chart 42 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 8.4e-01; vertex 82162 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 6.7e-01; vertex 19749 chart 78 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.4e-01; vertex 76186 chart 91 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 5.4e-01; vertex 79810 chart 59 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 83 smallest gap 6.9e-01; vertex 29547 chart 34 settled 1 fails () exact 0 GPU 33 CPU 33 time 600 smallest gap 1.0e+00; vertex 52760 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 4.5e-01; vertex 81812 chart 57 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 75 smallest gap 7.4e-01; vertex 30116 chart 94 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 59 smallest gap 7.3e-01; vertex 84736 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 9.2e-01; vertex 33364 chart 78 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.6e-02; vertex 36274 chart 16 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 98 smallest gap 7.7e-01; vertex 82162 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 6.7e-01; vertex 74926 chart 34 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.1e-01; vertex 13229 chart 36 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 70 smallest gap 4.9e-01; vertex 10320 chart 77 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 39 smallest gap 7.6e-01; vertex 32333 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 7.8e-01; vertex 76577 chart 6 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 6.9e-01.

## Places

Sheets 6. Punctures: drop 24, collision 15, w_meets 29, total 68. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1, 1]; y = -1.26234+0i: [2, 1, 1, 1, 1]; y = 0.612752+0i: [2, 1, 1, 1, 1]; y = 0.936653+0i: [2, 1, 1, 1, 1]; y = 1.21442+0i: [2, 1, 1, 1, 1]; y = 0.18074+0.010957i: [2, 1, 1, 1, 1]; y = 0.18074-0.010957i: [2, 1, 1, 1, 1]; y = 0.909043+0.113232i: [2, 1, 1, 1, 1]; y = 0.909043-0.113232i: [2, 1, 1, 1, 1]; y = 0.789781+0.495351i: [2, 1, 1, 1, 1]; y = 0.789781-0.495351i: [2, 1, 1, 1, 1]; y = 0.00207946+0.695907i: [2, 1, 1, 1, 1]; y = 0.00207946-0.695907i: [2, 1, 1, 1, 1]; y = 1.61762+10.3822i: [2, 1, 1, 1, 1]; y = 1.61762-10.3822i: [2, 1, 1, 1, 1]; y = inf: [2, 2, 1, 1].

Shortest distinct translation lengths: 3.22897, 3.34385, 3.76188, 3.79334, 4.16223, 4.29478, 4.31498, 4.43780, 4.58057, 4.85234, 4.86580, 4.92069, 4.97428, 5.15065, 5.16377, 5.16570, 5.35109, 5.41044, 5.41823, 5.46583.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1449984 | 9caa3324ecbb1196 |
| data/chart_map.png | 28171 | e3d8734f5c7b9d17 |
| data/chart_meta.json | 45848 | cfe64f97a8bc72b3 |
| data/conformal_data.js | 46111 | 362b6c84dbcf73b2 |
| data/curve_data.js | 30353 | 0fe033f7c394d3bf |

Total 1.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 72, mono 11, metric 77, group 267, charts 20, page 1, browser 498, gate 142, gate31 589, gate35 115, gate41 129, gate42 128, gate43 123, gate-dyn 74. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0310/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0310/). The other variables on the model: t = (-2*x - 1)/x; x5 = (2*x**2*y - x**2 + x*y)/(x**2*y - 2*x*y**2 + 4*x*y - x + y**3 - 2*y**2 + y); x6 = x + 2 f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 4 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9202, disc off centre 0.8897, dynamical plane start 1.0000, off centre 0.9805; before: agreement: disc start 0.9202, disc off centre 0.8897, dynamical plane start 1.0000, off centre 0.9805.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 9caa3324ecbb1196, data/chart_map.png e3d8734f5c7b9d17, data/chart_meta.json cfe64f97a8bc72b3, data/conformal_data.js 362b6c84dbcf73b2, data/curve_data.js 0fe033f7c394d3bf. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Under "pages first" (2026-12-24; runs/2026-12-22-mesh-2 REGISTRATION.md, Addenda 78 and 80)
The status line above is the builder's. Under the owner's rule of 2026-12-24 (pages first) the page goes out RAW with the failed checks named in its text: V2 (0.9202, 0.8897, 1.0000, 0.9805; level 0.90 in each view) and G1t seed 42 (1 of 1490). G1 is shown and has no level for release.
Opening map: chosen by opening.py before the first V2, point (0, 0), 0.161 from the nearest puncture (C2); with 60 and with 200 digits every critical orbit ends in a cycle: the marked 2-cycle of v0 and v3 (superattracting) and a fixed point with multiplier 0.0846963 in absolute value.
The differing V2 cells: of the 1804 cells of each disc view 144 and 199 differ, 121 and 161 of them between codes 32 and 33, the two phases of the marked cycle of v0 and v3. 40 of these 282 drawn at random (seed 3101) and judged exactly (judge2 466445746): 27 not clear-cut, 3 without exact answer, of the 10 clear-cut the graphics card wrong at 9, the processor at 1, both at 0.
The point of G1t seed 42: vertex 29547, p = (-0.29873, -0.76008), chart 34; graphics card 33, processor 33, exact answer none within 600 steps; settled. Cause not examined.
Share of the tile inside |z| < 0.97 (share.py of the pages lead, seed 97): 1.0 by hyperbolic area and 1.0 of the picture; largest corner 0.9362; marked places outside 0.97: 0 of 68.
Map error at every mesh vertex (whole.py of the pages lead, scripts/whole_nan_s.py, step limit 1e-8, model and charts as built): 0 of 91501 vertices over 1e-3, 0 not finite, largest 5.8e-04.
Not yet had: the count of the whole area and the sample near the punctures (by a second session), the surface test of a second session, the clear-cut V2, the time of the first picture.
