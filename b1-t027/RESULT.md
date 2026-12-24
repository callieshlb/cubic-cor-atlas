# B1-t027: page for the genus 3 curve (RAW)

**Correction, 2026-12-24 (RAW): 357 of 4133 test points are wrong by the final rule (86.4 per 1000). The older "0 of 5503" in this file and the "8 of 5503" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 2209 | 3791 | 6000 |
| counted | 351 | 3782 | 4133 |
| wrong | 351 | 6 | 357 |
| - page undecided, a cycle attracts | 287 | 0 | 287 |
| - page shows another period | 64 | 6 | 70 |
| not clear-cut, not counted | 38 | 9 | 47 |
| no exact answer, not counted | 1820 | 0 | 1820 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 330 of 3805 (86.7 per 1000). Of the 357 wrong points 331 had been left out of the older count as not settled, 26 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0053 of B1-p0053, stratum B1, tau [2, 3, 2, 4, 5, 3]. x: T1 = position of vertex 3 (frame of B1-p0053: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/B1-t027.json --h 0.06`; builder commit f27b909a; spec sha256 60394d2198320afb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 14444, E 43344, F 28896, chi -4, bad edges 0, components 1, links ok True; final mesh: V 36824, E 110484, F 73656, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 2, 'w_meets': 8, 'total': 20}; spec {'drop': 10, 'collision': 2, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 2.18e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.69e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.40e-37; 8 vertex cycles, error 3.26e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 4.26e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.2252 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8308, median 4.7e-06, max 9.0e-05, over 1e-3: 0; x: n 8308, median 4.7e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 101685, median 4.6e-06, max 9.0e-05; x: n 101685, median 4.6e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.1e-05, 2.7e-05; max x 1.3e-05, 2.8e-05, 4.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8274; holes 0; 63 charts | yes |
| P1 | < 1e-30 | closing errors 2.11e-80, 2.79e-81, 2.35e-80, 1.42e-80, 1.15e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1793 of 1793 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1784 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 843409 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1900 conditioned points differ, 100 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1901 conditioned points differ, 99 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1916 conditioned points differ, 84 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1849 settled points differ (in double: 0); conditioned (G1) points left out: 60; G1 on this seed: 0 of 1909 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1815 settled points differ (in double: 0); conditioned (G1) points left out: 76; G1 on this seed: 0 of 1891 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1839 settled points differ (in double: 0); conditioned (G1) points left out: 68; G1 on this seed: 0 of 1907 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1832; G1s: 0 of 1890; left out: 68; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1845; G1s: 0 of 1895; left out: 56; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1853; G1s: 0 of 1910; left out: 63; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2024, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5343 | 5.0e-06 | 2.5e-05 | 4.2e-05 | 0 |
| 0.02 to 0.05 | 6056 | 4.4e-06 | 2.8e-05 | 9.6e-05 | 0 |
| 0.05 to 0.1 | 5949 | 4.9e-06 | 4.3e-05 | 1.0e-04 | 0 |
| 0.1 to 0.3 | 34400 | 6.6e-06 | 8.8e-05 | 2.2e-04 | 0 |
| 0.3 to 99 | 49868 | 7.5e-06 | 6.2e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.9e-06, 4.6e-04, 3.0e-01; after the root step 2.0e-17, 1.1e-16, 2.5e-13.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 4. Punctures: drop 10, collision 2, w_meets 8, total 20. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 1.20771+0.132758i: [2, 1, 1]; y = 1.20771-0.132758i: [2, 1, 1]; y = 0.993718+0.380483i: [2, 1, 1]; y = 0.993718-0.380483i: [2, 1, 1]; y = -0.738841+0.428701i: [2, 1, 1]; y = -0.738841-0.428701i: [2, 1, 1]; y = -0.606088+0.798647i: [2, 1, 1]; y = -0.606088-0.798647i: [2, 1, 1]; y = -0.5+0i: [2, 1, 1]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 1.90767, 3.21263, 3.81534, 3.94151, 3.96743, 4.19758, 4.27183, 4.28890, 4.64747, 4.64807, 4.76410, 4.87534, 5.14042, 5.26311, 5.26395, 5.31344, 5.43580, 5.65121, 5.68483, 5.69719.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 774144 | c75b3fce30f23f90 |
| data/chart_map.png | 21149 | 9b64f9b0b3d07d0f |
| data/chart_meta.json | 26302 | eb818c91e819b5e2 |
| data/conformal_data.js | 20206 | 6390c630b6b37123 |
| data/curve_data.js | 1608 | cf72ccd2de6eb6b7 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 9, mono 1, metric 34, group 32, charts 6, page 0, browser 172, gate 70, gate31 68, gate35 74, gate41 77, gate42 75, gate43 77, gate-dyn 36. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the centre. The rule found 1 admissible candidate of 97, 0.167332, -0.044837 of the disc, score 0.1250; it was set aside (R126 of the lead: at least 90 % settled points): 0 of 2025 points of its dynamical plane are settled, and with 1000 iterates or more all 2025 have another code than most show with 500.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin c75b3fce30f23f90, data/chart_map.png 9b64f9b0b3d07d0f, data/chart_meta.json eb818c91e819b5e2, data/conformal_data.js 6390c630b6b37123, data/curve_data.js cf72ccd2de6eb6b7. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
