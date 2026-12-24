# B1-t021: page for the genus 3 curve (RAW)

**Correction, 2026-12-24 (RAW): 397 of 3626 test points are wrong by the final rule (109.5 per 1000). The older "0 of 5351" in this file and the "3 of 5351" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 2763 | 3237 | 6000 |
| counted | 396 | 3230 | 3626 |
| wrong | 396 | 1 | 397 |
| - page undecided, a cycle attracts | 315 | 0 | 315 |
| - page shows another period | 68 | 0 | 68 |
| - colour without support of the exact map | 13 | 1 | 14 |
| not clear-cut, not counted | 38 | 6 | 44 |
| no exact answer, not counted | 2329 | 1 | 2330 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 368 of 3320 (110.8 per 1000). Of the 397 wrong points 370 had been left out of the older count as not settled, 27 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0037 of B1-p0037, B1-p0048, stratum B1, tau [1, 2, 3, 4, 2]. x: T2 = position of vertex 3 (frame of B1-p0037: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T1 = position of vertex 2 (same frame).

Command: `python3 builder/build.py specs/B1-t021.json --h 0.06`; builder commit f27b909a; spec sha256 3931c24cd0bc6506. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 11452, E 34368, F 22912, chi -4, bad edges 0, components 1, links ok True; final mesh: V 32928, E 98796, F 65864, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 2, 'w_meets': 7, 'total': 17}; spec {'drop': 8, 'collision': 2, 'w_meets': 7, 'total': 17} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.48e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.55e-15; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.03e-37; 9 vertex cycles, error 1.75e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference -4.97e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9981 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7707, median 4.3e-06, max 3.9e-05, over 1e-3: 0; x: n 7707, median 4.7e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 85350, median 4.3e-06, max 4.6e-05; x: n 85350, median 4.7e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.4e-06, 1.7e-05, 1.9e-05; max x 1.6e-05, 2.0e-05, 2.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8619; holes 0; 41 charts | yes |
| P1 | < 1e-30 | closing errors 1.97e-81, 3.68e-81, 8.16e-80, 4.81e-80, 1.08e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9978, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1785 of 1786 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1788 of 1789 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 561124 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1892 conditioned points differ, 108 unconditioned; page data read in double: 2 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1888 conditioned points differ, 112 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1906 conditioned points differ, 94 unconditioned; page data read in double: 3 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1800 settled points differ (in double: 1); conditioned (G1) points left out: 83; G1 on this seed: 2 of 1883 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1771 settled points differ (in double: 0); conditioned (G1) points left out: 104; G1 on this seed: 1 of 1875 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1780 settled points differ (in double: 1); conditioned (G1) points left out: 105; G1 on this seed: 0 of 1885 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1816; G1s: 0 of 1868; left out: 76; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1812; G1s: 1 of 1865; left out: 76; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1807; G1s: 0 of 1884; left out: 99; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2012, 0 of 2025, 0 of 2025; conditioned 0 of 2019, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4377 | 4.2e-06 | 2.1e-05 | 3.2e-05 | 0 |
| 0.02 to 0.05 | 5214 | 4.4e-06 | 2.7e-05 | 4.9e-05 | 0 |
| 0.05 to 0.1 | 4356 | 4.9e-06 | 2.8e-05 | 4.0e-05 | 0 |
| 0.1 to 0.3 | 22479 | 5.9e-06 | 9.0e-05 | 5.6e-04 | 0 |
| 0.3 to 99 | 48856 | 8.1e-06 | 9.5e-05 | 3.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.0e-06, 4.3e-04, 8.0e-01; after the root step 2.4e-17, 1.0e-16, 2.9e-05.

G1, conditioned points that differ (all seeds): vertex 22051 chart 33 settled 1 fails () exact 0 GPU 4 CPU 0 time 600 smallest gap nan; vertex 9441 chart 34 settled 0 fails (iii, v) exact 0 GPU 10 CPU 0 time 600 smallest gap nan; vertex 9592 chart 26 settled 0 fails (iii, iv) exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 14960 chart 18 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 8, collision 2, w_meets 7, total 17. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 1.5+0i: [2, 1]; y = -0.195371+0.161423i: [2, 1]; y = -0.195371-0.161423i: [2, 1]; y = -0.0619158+0.342405i: [2, 1]; y = -0.0619158-0.342405i: [2, 1]; y = 1.45172+0.403019i: [2, 1]; y = 1.45172-0.403019i: [2, 1]; y = 1.43057+0.780413i: [2, 1]; y = 1.43057-0.780413i: [2, 1].

Shortest distinct translation lengths: 2.38256, 2.67492, 3.00466, 3.49736, 3.89901, 3.94091, 4.49817, 4.62267, 4.67174, 4.73886, 4.76512, 4.77570, 4.92539, 5.16165, 5.22448, 5.35203, 5.39582, 5.41208, 5.42610, 5.45146.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 503808 | 29bbd447fa40cc12 |
| data/chart_map.png | 19947 | 1bfb37fba397b07a |
| data/chart_meta.json | 17257 | 16936e53bbb11956 |
| data/conformal_data.js | 18821 | 5571a7aa5dd7501d |
| data/curve_data.js | 1291 | f4374695310cb1e3 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 28, group 44, charts 6, page 1, browser 177, gate 66, gate31 64, gate35 63, gate41 61, gate42 62, gate43 66, gate-dyn 35. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T2, y = T1 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: 8 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9978, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9978, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 29bbd447fa40cc12, data/chart_map.png 1bfb37fba397b07a, data/chart_meta.json 16936e53bbb11956, data/conformal_data.js 5571a7aa5dd7501d, data/curve_data.js f4374695310cb1e3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
