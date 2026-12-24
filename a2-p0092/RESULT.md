# A2-p0092: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0092 of A2-p0092, stratum A2, tau [1, 2, 3, 4, 5, 2]. x: u4 = position of vertex 4 (P-frame of A2-p0092: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0092.json --h 0.06`; builder commit 072f6877c; spec sha256 bf8df7e4f00db755. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 23402, E 70224, F 46816, chi -6, bad edges 0, components 1, links ok True; final mesh: V 50960, E 152898, F 101932, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 59 of 59 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 8, 'w_meets': 30, 'total': 54}; spec {'drop': 16, 'collision': 8, 'w_meets': 30, 'total': 54} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 2.13e-40 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.26e-34; 12 vertex cycles, error 5.56e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 4.26e-14; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4907 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8413, median 3.7e-06, max 2.8e-05, over 1e-3: 0; x: n 8413, median 4.7e-06, max 2.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 142070, median 3.7e-06, max 3.4e-05; x: n 142070, median 4.6e-06, max 3.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.1e-05, 1.6e-05; max x 4.8e-05, 6.6e-05, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8476; holes 0; 75 charts | yes |
| P1 | < 1e-30 | closing errors 2.45e-81, 3.37e-81, 4.42e-81, 2.29e-80, 1.41e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1804 of 1804 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.6e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1017911 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1993 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1994 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1991; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1994; G1s: 0 of 1997; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1991; G1s: 0 of 1991; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17456 | 5.3e-06 | 9.6e-05 | 1.9e-04 | 0 |
| 0.02 to 0.05 | 9318 | 5.0e-06 | 1.1e-04 | 2.4e-04 | 0 |
| 0.05 to 0.1 | 8649 | 6.3e-06 | 2.2e-04 | 4.6e-04 | 0 |
| 0.1 to 0.3 | 38858 | 7.3e-06 | 1.9e-04 | 6.2e-04 | 0 |
| 0.3 to 99 | 67623 | 5.3e-06 | 4.0e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.4e-07, 1.5e-05, 1.7e-04; after the root step 1.6e-17, 8.2e-17, 1.7e-16.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 2. Punctures: drop 16, collision 8, w_meets 30, total 54. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2]; y = -2.89875+0i: [2]; y = 0.331564+0.052596i: [2]; y = 0.331564-0.052596i: [2]; y = -1.63851+0.112648i: [2]; y = -1.63851-0.112648i: [2]; y = 0.527639+0.368031i: [2]; y = 0.527639-0.368031i: [2]; y = 0.728686+0.393093i: [2]; y = 0.728686-0.393093i: [2].

Shortest distinct translation lengths: 2.02396, 2.54737, 2.74659, 3.17771, 3.64450, 4.04792, 4.10172, 4.73965, 4.88268, 5.09475, 5.29830, 5.31626, 5.41977, 5.44698, 5.47013, 5.49319, 5.55205, 5.66261, 5.66379, 5.69503.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 921600 | 1e19c46cafde4942 |
| data/chart_map.png | 23410 | 4e1eb3594e0b4f60 |
| data/chart_meta.json | 30279 | 72d2456bc57301d0 |
| data/conformal_data.js | 40726 | 9e89c5daa80365e8 |
| data/curve_data.js | 1896 | a05ae2e525f03726 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 22, mono 2, metric 41, group 143, charts 10, page 1, browser 2097, gate 602, gate31 241, gate35 352, gate41 375, gate42 201, gate43 210, gate-dyn 59. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model', 'A:nor', 'B']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1e19c46cafde4942, data/chart_map.png 4e1eb3594e0b4f60, data/chart_meta.json 72d2456bc57301d0, data/conformal_data.js 9e89c5daa80365e8, data/curve_data.js a05ae2e525f03726. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
