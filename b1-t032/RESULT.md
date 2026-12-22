# B1-t032: page for the genus 2 curve (RAW)

Status: **RAW. Released by the automatic rule of 2026-12-22 (AUTO_RELEASE.md). FAILED on the earlier version of this page (table below): G1 seed 31, G1 seed 35, G1t seed 43. On the present version FAILED: G1 seed 32 (6 of 1977), G1 seed 31 (5 of 1974), G1 seed 35 (3 of 1965), G1t seed 41 (1 of 1965), G1t seed 42 (4 of 1951), G1t seed 43 (2 of 1949)**. The points at which it failed were judged again on the present version, `runs/2026-12-21-hyp-pages/diag/g1_final/table.log`; those of the present version are listed with their causes in `diag/g1_final/present/`. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0060 of B1-p0060, B1-p0068, stratum B1, tau [2, 3, 4, 4, 5, 4]. x: T2 = position of vertex 4 (frame of B1-p0060: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T1 = parameter T1 of batch_p5/B1: x_2 = (3*T1 + 3)/(2*T1**2 + 2*T1 + 2), x_3 = 3*T1*(T1 + 1)/(2*T1**2 + 2*T1 + 2), x_5 = -3*T1/(2*T1**2 + 2*T1 + 2) (same frame).

Command: `python3 builder/build.py specs/B1-t032.json --h 0.06`; builder commit 17e7ccad; spec sha256 768607200c2d0345. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 14517, E 43557, F 29038, chi -2, bad edges 0, components 1, links ok True; final mesh: V 35294, E 105888, F 70592, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 26 of 26 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 6, 'w_meets': 6, 'total': 34}; spec {'drop': 22, 'collision': 6, 'w_meets': 6, 'total': 34} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 6.68e-40 (160 bits) | yes |
| U2 | < 1e-8 | -6.75e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.17e-37; 6 vertex cycles, error 4.05e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -9.24e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0718 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8104, median 3.9e-06, max 1.1e-04, over 1e-3: 0; x: n 8104, median 4.7e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 95428, median 3.9e-06, max 1.4e-04; x: n 95428, median 4.6e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 1.8e-05; max x 1.9e-05, 2.9e-05, 3.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8735; holes 0; 104 charts | yes |
| P1 | < 1e-30 | closing errors 2.27e-81, 9.58e-81, 1.06e-76, 7.75e-80, 4.92e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9297, off centre 0.9970 | yes |
| V2s start view | raw, no level | 1778 of 1778 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1790 of 1790 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1364426 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1895 conditioned points differ, 105 unconditioned; page data read in double: 1 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1889 conditioned points differ, 111 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1883 conditioned points differ, 117 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1853 settled points differ (in double: 0); conditioned (G1) points left out: 42; G1 on this seed: 1 of 1895 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1821 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 0 of 1860 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1827 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 1 of 1867 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1849; G1s: 0 of 1886; left out: 46; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1825; G1s: 1 of 1875; left out: 64; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1837; G1s: 1 of 1871; left out: 46; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2024; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 9476 | 5.9e-06 | 1.4e-04 | 2.2e-04 | 0 |
| 0.02 to 0.05 | 6057 | 6.1e-06 | 7.1e-05 | 1.4e-04 | 0 |
| 0.05 to 0.1 | 9692 | 6.0e-06 | 5.3e-05 | 1.4e-04 | 0 |
| 0.1 to 0.3 | 56221 | 6.7e-06 | 2.0e-04 | 1.6e-03 | 0 |
| 0.3 to 99 | 13879 | 8.8e-06 | 1.3e-04 | 8.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.9e-07, 2.6e-05, 7.3e-04; after the root step 1.8e-17, 9.3e-17, 2.4e-16.

G1, conditioned points that differ (all seeds): vertex 30384 chart 18 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 5520 chart 71 settled 1 fails () exact 0 GPU 21 CPU 0 time 600 smallest gap nan; vertex 17593 chart 67 settled 0 fails (iii) exact 15 GPU 0 CPU 0 time 600 smallest gap nan; vertex 5520 chart 71 settled 1 fails () exact 0 GPU 21 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 22, collision 6, w_meets 6, total 34. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -0.5+0i: [2, 1]; y = -4.65249+0i: [2, 1]; y = -3.13101+0i: [2, 1]; y = -1.18695+0.267792i: [2, 1]; y = -1.18695-0.267792i: [2, 1]; y = 1.3287+1.09636i: [2, 1]; y = 1.3287-1.09636i: [2, 1].

Shortest distinct translation lengths: 2.77434, 2.80491, 3.24374, 3.35337, 3.88268, 4.01288, 4.82031, 5.09146, 5.42133, 5.42619, 5.54868, 5.59069, 5.60996, 5.78782.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1277952 | 368ae5f07c3021c9 |
| data/chart_map.png | 23739 | b15c333b55fd6635 |
| data/chart_meta.json | 35806 | 1d517889b7b71d65 |
| data/conformal_data.js | 22553 | bf9f57490ef9894f |
| data/curve_data.js | 4376 | a1d32b90a183767a |

Total 1.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 10, mono 1, metric 32, group 22, charts 9, page 1, browser 242, gate 88, gate31 90, gate35 87, gate41 91, gate42 91, gate43 90, gate-dyn 42. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T2, y = T1 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: 16 honest, 6 with good reduction (D14, D15, D16, D17, D18, D19).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9297, off centre 0.9970; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9297, off centre 0.9970.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 368ae5f07c3021c9, data/chart_map.png b15c333b55fd6635, data/chart_meta.json 1d517889b7b71d65, data/conformal_data.js bf9f57490ef9894f, data/curve_data.js a1d32b90a183767a. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Final build, 2026-12-22 (RAW; released by the automatic rule of 2026-12-22; the numbers above belong to an earlier version, never live)

Page program: `builder/common_rules.py PAGEDIR SPEC H` (cubic_core 538b97c3: rule H, merged cycle rule, root step limit). Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages:

| sample | wrong | no exact answer |
|---|---|---|
| whole area, checker's count, seeds 229 and 231 | 5 of 5207 | 2439 |

Level, whole area at most 1 per 1000: 0.96, **met**. V2 1.0000, 1.0000, 1.0000, 1.0000. Planes: 0 of 6075 settled points differ. Right-hand picture: 0 false captures of 48 points. Surface: 2 of 35294 mesh vertices over 1e-3, largest 1.6e-03; 34 special places, median 2.1e-06, largest 3.1e-04.
The surface was checked by a session that did not build it: side pairings, equation, boundary, markers and holomorphy; all passed.
Checker's count: 5 of 5207 clear-cut points wrong (0.96 in 1000; first draw 4 of 4508, seed 229; enlargement 1 of 699, seed 231), all undecided, no wrong colour.

## Which version each test was run on

Present version: cubic_core.js 538b97c3, curve_core.js c65836d2, dynpane.js a9d55297, chart_grids.bin 368ae5f0; of index.html only the text differs from the tested file 77e24169.

| test | version | result |
|---|---|---|
| V1, V2, V2s, V3, V4, CC | present | V2 1.0000, 1.0000, 1.0000, 1.0000; V1, V3, V4 pass |
| GD, planes of three sample maps | present | 0 of 6075 settled points differ |
| right-hand picture | present | 0 false captures of 48 points |
| count, whole area | present | 5 of 5207 |
| close-up at the special places | present | largest 3.1e-04 |
| whole.py, all mesh vertices | present | 2 of 35294 over 1e-3, largest 1.6e-03 |
| surface test by another session | present | The surface was checked by a session that did not build it: side pairings, equation, boundary, markers and holomorphy; all passed. |
| second count by the page checker | present | Checker's count: 5 of 5207 clear-cut points wrong (0.96 in 1000; first draw 4 of 4508, seed 229; enlargement 1 of 699, seed 231), all undecided, no wrong colour. |
| G1 seed 32 | present | 6 of 1977 conditioned points differ |
| G1 seed 31 | present | 5 of 1974 conditioned points differ |
| G1 seed 35 | present | 3 of 1965 conditioned points differ |
| G1t seed 41 | present | 1 of 1965 settled points differ |
| G1t seed 42 | present | 4 of 1951 settled points differ |
| G1t seed 43 | present | 2 of 1949 settled points differ |
| close to the punctures | not counted |  |
| builder's count | not finished |  |
| M1 to M4, U1 to U4, P1 | earlier build, same mesh | table above |
| C1 to C5 | earlier build, same chart_grids.bin | table above |
| D1, size of the data | present | 1365620 bytes, level 10e6 |

## The points at which G1 and G1t differ (present version)

| vertex | seeds | page | exact | cause |
|---|---|---|---|---|
| 10082 | 32 42 | 0 | 4 | floor: the picture's Newton residual stops at about 6e-08 (limit 1e-9), exact multiplier = 0.6739, period 3 |
| 9594 | 32 | 0 | 2 | slow: multiplier = 0.999964, exact period 1 |
| 10064 | 32 | 0 | 4 | floor: the picture's Newton residual stops at about 1e-08 (limit 1e-9), exact multiplier = 0.4472, period 3 |
| 10207 | 32 | 0 | 4 | floor: the picture's Newton residual stops at about 1e-08 (limit 1e-9), exact multiplier = 0.1944, period 3 |
| 9948 | 32 | 0 | 4 | floor: the picture's Newton residual stops at about 2e-07 (limit 1e-9), exact multiplier = 0.7056, period 3 |
| 10077 | 32 42 | 0 | 4 | floor: the picture's Newton residual stops at about 2e-07 (limit 1e-9), exact multiplier = 0.5110, period 3 |
| 10185 | 31 | 0 | 7 | floor: the picture's Newton residual stops at about 4e-09 (limit 1e-9), exact multiplier = 0.9188, period 6 |
| 10196 | 31 | 0 | 4 | floor: the picture's Newton residual stops at about 6e-08 (limit 1e-9), exact multiplier = 0.5480, period 3 |
| 9552 | 31 43 | 2 | 2 | right |
| 10226 | 31 | 0 | 4 | floor: the picture's Newton residual stops at about 2e-07 (limit 1e-9), exact multiplier = 0.2354, period 3 |
| 30384 | 31 | 13 | 13 | not clear-cut |
| 9596 | 35 | 0 | 2 | slow: multiplier = 0.999985, exact period 1 |
| 9553 | 35 | 2 | 2 | right |
| 9939 | 35 | 0 | 4 | floor: the picture's Newton residual stops at about 2e-07 (limit 1e-9), exact multiplier = 0.6008, period 3 |
| 17593 | 41 | 0 | 0 | not clear-cut |
| 10081 | 41 | 0 | 4 | floor: the picture's Newton residual stops at about 6e-08 (limit 1e-9), exact multiplier = 0.5934, period 3 |
| 10372 | 41 42 | 4 | 0 | none: a change of 1e-10 in the coefficients gives an attracting cycle (56 of 60 trials) |
| 14220 | 42 | 0 | 2 | slow: multiplier = 0.999891, exact period 1 |
| 10062 | 43 | 0 | 4 | floor: the picture's Newton residual stops at about 1e-08 (limit 1e-9), exact multiplier = 0.3924, period 3 |
| 9598 | 43 | 0 | 2 | slow: multiplier = 0.999964, exact period 1 |

15 wrong with known cause (floor, slow), 1 a colour without exact answer (also wrong by the rule of the count), 2 not clear-cut, 2 right.

whole.py was run twice: with the root step limit 1e-4 and with the limit of the page, 1e-8 (STEP2, diag/whole_B1-t032_step2.log). Both give 2 of 35294, largest 1.6e-03.
