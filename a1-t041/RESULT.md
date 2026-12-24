# A1-t041: page for the genus 3 curve (RAW)

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0119 of A1-p0119, A1-p0120, A1-p0125, A1-p0126, stratum A1, tau [3, 4, 5, 3, 5, 6, 6]. x: position of vertex 4 (P-frame of A1-p0119: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-t041.json --h 0.06`; builder commit 32942d369; spec sha256 3d61e0a6f371fe8b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 49714, E 149154, F 99436, chi -4, bad edges 0, components 1, links ok True; final mesh: V 78315, E 234957, F 156638, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 53 of 53 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 16, 'w_meets': 18, 'total': 54}; spec {'drop': 20, 'collision': 16, 'w_meets': 18, 'total': 54} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.24e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.17e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.94e-36; 10 vertex cycles, error 1.97e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -4.50e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9157 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8009, median 3.9e-06, max 9.2e-05, over 1e-3: 0; x: n 8009, median 4.0e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 208925, median 3.9e-06, max 1.5e-04; x: n 208925, median 4.1e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.8e-05, 3.9e-05, 1.0e-04; max x 2.8e-05, 4.5e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8973; holes 0; 170 charts | yes |
| P1 | < 1e-30 | closing errors 2.74e-80, 4.51e-79, 7.76e-80, 7.68e-78, 2.02e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2223702 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1992 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1990 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1990 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1996; G1s: 0 of 1996; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1992; G1s: 0 of 1992; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1997; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 21883 | 7.7e-06 | 9.7e-01 | 9.9e-01 | 1249 |
| 0.02 to 0.05 | 13139 | 8.0e-06 | 9.4e-01 | 1.0e+00 | 576 |
| 0.05 to 0.1 | 20811 | 6.9e-06 | 8.4e-03 | 3.5e-01 | 193 |
| 0.1 to 0.3 | 90886 | 5.7e-06 | 1.7e-04 | 9.1e-02 | 4 |
| 0.3 to 99 | 62031 | 5.8e-06 | 5.5e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.2e-08, 9.4e-01, 1.0e+00; after the root step 2.2e-17, 9.4e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 6. Punctures: drop 20, collision 16, w_meets 18, total 54. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1]; y = -1.41421+0i: [2, 1, 1, 1, 1]; y = 1.41421+0i: [2, 1, 1, 1, 1]; y = -2.88215+0i: [2, 1, 1, 1, 1]; y = 0.302819+0i: [2, 1, 1, 1, 1]; y = 4.97574+0i: [2, 1, 1, 1, 1]; y = 1.12786+0.223563i: [2, 1, 1, 1, 1]; y = 1.12786-0.223563i: [2, 1, 1, 1, 1]; y = 1.40472+0.291994i: [2, 1, 1, 1, 1]; y = 1.40472-0.291994i: [2, 1, 1, 1, 1]; y = 0.434537+0.471418i: [2, 1, 1, 1, 1]; y = 0.434537-0.471418i: [2, 1, 1, 1, 1]; y = 0.334668+1.00842i: [2, 1, 1, 1, 1]; y = 0.334668-1.00842i: [2, 1, 1, 1, 1]; y = inf: [2, 1, 1, 1, 1].

Shortest distinct translation lengths: 2.89324, 3.29051, 3.30304, 3.49125, 3.53810, 3.72443, 3.99723, 4.03841, 4.33475, 4.85786, 4.85818, 4.93682, 5.05593, 5.10551, 5.12331, 5.35057, 5.50861, 5.56931, 5.56956, 5.58921.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2088960 | 07dbe4b2fda9a480 |
| data/chart_map.png | 32944 | dd52ea3faf7f5051 |
| data/chart_meta.json | 61436 | 9f067a770041dd4e |
| data/conformal_data.js | 37752 | 18aa61ba4dd68f0c |
| data/curve_data.js | 35824 | 20b6c33cc23e64eb |

Total 2.3 MB (limit 10 MB). Seconds per stage: spec 4, cover 41, mono 16, metric 66, group 74, charts 23, page 1, browser 1356, gate 173, gate31 195, gate35 196, gate41 180, gate42 185, gate43 176, gate-dyn 76. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.291310, -0.168188 of the disc, score 0.0000, 1 visible regions; 49 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 07dbe4b2fda9a480, data/chart_map.png dd52ea3faf7f5051, data/chart_meta.json 9f067a770041dd4e, data/conformal_data.js 18aa61ba4dd68f0c, data/curve_data.js 20b6c33cc23e64eb. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
