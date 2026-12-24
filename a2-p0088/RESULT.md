# A2-p0088: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0088 of A2-p0088, stratum A2, tau [0, 2, 3, 4, 5, 2]. x: u4 = position of vertex 4 (P-frame of A2-p0088: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0088.json --h 0.06`; builder commit 072f6877c; spec sha256 c32ef0091de0b4b7. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 50106, E 150348, F 100232, chi -10, bad edges 0, components 1, links ok True; final mesh: V 89421, E 268293, F 178862, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 71 of 71 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 17, 'w_meets': 36, 'total': 62}; spec {'drop': 9, 'collision': 17, 'w_meets': 36, 'total': 62} | yes |
| U1 | < 1e-9 | 1.44e-13 (double), 2.28e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.35e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.12e-35; 22 vertex cycles, error 5.74e-34 | yes |
| U4 | < 1e-8; 0; -10 | area difference 7.11e-14; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.6548 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8196, median 3.8e-06, max 5.1e-05, over 1e-3: 0; x: n 8196, median 4.1e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 243610, median 3.8e-06, max 6.1e-05; x: n 243610, median 4.1e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 3.3e-05; max x 3.1e-05, 5.8e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8704; holes 0; 143 charts | yes |
| P1 | < 1e-30 | closing errors 2.53e-79, 1.69e-78, 4.49e-79, 1.09e-79, 1.08e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1901877 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1996 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1988 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1991 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1989; left out: 5; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1991; G1s: 0 of 1991; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1994; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26498 | 4.9e-06 | 7.4e-04 | 8.9e-02 | 14 |
| 0.02 to 0.05 | 14466 | 5.5e-06 | 5.6e-04 | 3.1e-03 | 0 |
| 0.05 to 0.1 | 12923 | 5.6e-06 | 1.4e-04 | 7.8e-04 | 0 |
| 0.1 to 0.3 | 55814 | 6.4e-06 | 8.7e-05 | 5.2e-03 | 0 |
| 0.3 to 99 | 133703 | 5.0e-06 | 3.2e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.8e-07, 6.0e-01, 7.7e-01; after the root step 2.0e-17, 6.0e-01, 7.7e-01.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 4. Punctures: drop 9, collision 17, w_meets 36, total 62. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = -1.19223+0i: [2, 1, 1]; y = 0.2721+0i: [2, 1, 1]; y = 0.418533+0i: [2, 1, 1]; y = 0.350839+0.00469654i: [2, 1, 1]; y = 0.350839-0.00469654i: [2, 1, 1]; y = 0.761897+0.13098i: [2, 1, 1]; y = 0.761897-0.13098i: [2, 1, 1]; y = -1.0368+0.465285i: [2, 1, 1]; y = -1.0368-0.465285i: [2, 1, 1]; y = 0.94211+0.557234i: [2, 1, 1]; y = 0.94211-0.557234i: [2, 1, 1]; y = 0.13474+0.702836i: [2, 1, 1]; y = 0.13474-0.702836i: [2, 1, 1]; y = -0.040066+0.763998i: [2, 1, 1]; y = -0.040066-0.763998i: [2, 1, 1]; y = 1.13808+3.49207i: [2, 1, 1]; y = 1.13808-3.49207i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.04084, 3.37906, 3.83859, 4.36818, 4.59002, 4.73755, 4.96267, 5.02611, 5.03693, 5.07829, 5.19484, 5.25744, 5.42750, 5.49286, 5.55802, 5.58246, 5.60790, 5.66746, 5.76076, 5.80924.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1757184 | e1a014e11e643a52 |
| data/chart_map.png | 32476 | bf0b4422b156a622 |
| data/chart_meta.json | 57476 | 30ac5214e80595f1 |
| data/conformal_data.js | 53014 | e670cdf75ccc7de9 |
| data/curve_data.js | 11050 | ac1b0f0a47bb554c |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 39, mono 3, metric 94, group 458, charts 21, page 1, browser 224, gate 610, gate31 102, gate35 114, gate41 102, gate42 95, gate43 99, gate-dyn 55. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e1a014e11e643a52, data/chart_map.png bf0b4422b156a622, data/chart_meta.json 30ac5214e80595f1, data/conformal_data.js e670cdf75ccc7de9, data/curve_data.js ac1b0f0a47bb554c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
