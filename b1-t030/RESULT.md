# B1-t030: page for the genus 2 curve (RAW)

**Correction, 2026-12-24 (RAW): 320 of 3397 test points are wrong by the final rule (94.2 per 1000). The older "1 of 5523" in this file is out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 2906 | 3094 | 6000 |
| counted | 307 | 3090 | 3397 |
| wrong | 307 | 13 | 320 |
| - page undecided, a cycle attracts | 208 | 0 | 208 |
| - page shows another period | 99 | 13 | 112 |
| not clear-cut, not counted | 39 | 4 | 43 |
| no exact answer, not counted | 2560 | 0 | 2560 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 288 of 2984 (96.5 per 1000). Of the 320 wrong points 304 had been left out of the older count as not settled, 16 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **released under the owner's rule of 2026-12-22 (at most 1 in 1000): 1 of 5523 settled points wrong; cause: the page stores this point about 0.00002 off, and the colour there changes within that distance; FAILED and shown: G1t seed 42**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0056 of B1-p0056, stratum B1, tau [2, 3, 3, 4, 5, 2]. x: T1 = position of vertex 3 (frame of B1-p0056: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/B1-t030.json --h 0.06`; builder commit 17e7ccad; spec sha256 a8ee31670d619afb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9585, E 28761, F 19174, chi -2, bad edges 0, components 1, links ok True; final mesh: V 23563, E 70695, F 47130, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16}; spec {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 2.95e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.62e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.32e-37; 6 vertex cycles, error 5.12e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0100 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8685, median 4.5e-06, max 6.5e-05, over 1e-3: 0; x: n 8685, median 4.8e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 67758, median 4.5e-06, max 8.0e-05; x: n 67758, median 4.7e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.4e-05, 2.3e-05; max x 2.3e-05, 3.9e-05, 4.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8428; holes 0; 50 charts | yes |
| P1 | < 1e-30 | closing errors 6.61e-81, 1.48e-80, 3.95e-81, 3.37e-81, 9.44e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1784 of 1784 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1787 of 1787 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 666576 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1887 conditioned points differ, 113 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1880 conditioned points differ, 120 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1895 conditioned points differ, 105 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1843 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 0 of 1891 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1853 settled points differ (in double: 1); conditioned (G1) points left out: 42; G1 on this seed: 1 of 1895 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1827 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 0 of 1874 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1844; G1s: 0 of 1874; left out: 43; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1842; G1s: 0 of 1870; left out: 38; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1835; G1s: 0 of 1879; left out: 60; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4904 | 4.1e-06 | 3.7e-05 | 5.3e-05 | 0 |
| 0.02 to 0.05 | 5055 | 3.8e-06 | 3.4e-05 | 6.2e-05 | 0 |
| 0.05 to 0.1 | 5509 | 4.9e-06 | 3.9e-05 | 1.6e-04 | 0 |
| 0.1 to 0.3 | 26316 | 6.4e-06 | 1.2e-04 | 3.0e-04 | 0 |
| 0.3 to 99 | 25919 | 9.0e-06 | 9.0e-05 | 3.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-06, 2.0e-03, 3.4e-01; after the root step 1.9e-17, 1.3e-16, 1.4e-12.

G1, conditioned points that differ (all seeds): vertex 16578 chart 14 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 10, collision 0, w_meets 6, total 16. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = 1.5+0i: [2, 1]; y = 2.03083+0.170715i: [2, 1]; y = 2.03083-0.170715i: [2, 1]; y = 0.75488+0.907277i: [2, 1]; y = 0.75488-0.907277i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.46113, 2.68591, 2.94539, 3.04662, 3.30016, 3.56464, 4.05084, 4.16889, 4.18349, 4.44594, 4.50802, 4.92225, 5.26040, 5.30030, 5.30520, 5.37182, 5.39733, 5.45702, 5.69306, 5.69561.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 614400 | e334ad3b5689ec4a |
| data/chart_map.png | 17765 | bab3ff1cbdedb5d7 |
| data/chart_meta.json | 19174 | c4e449bb7ef7dd54 |
| data/conformal_data.js | 13920 | 7e14822484ae2dba |
| data/curve_data.js | 1317 | 9a7a9653019ef709 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 19, group 17, charts 6, page 1, browser 208, gate 80, gate31 82, gate35 79, gate41 69, gate42 68, gate43 69, gate-dyn 37. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin e334ad3b5689ec4a, data/chart_map.png bab3ff1cbdedb5d7, data/chart_meta.json c4e449bb7ef7dd54, data/conformal_data.js 7e14822484ae2dba, data/curve_data.js 9a7a9653019ef709. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
