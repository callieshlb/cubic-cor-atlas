# A1-p0191: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0191 of A1-p0191, stratum A1, tau [1, 3, 4, 5, 0, 3]. x: position of vertex 3 (frame of A1-p0191: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0191.json --h 0.06`; builder commit c7833d6b7; spec sha256 28d66656444d7462. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 36113, E 108351, F 72234, chi -4, bad edges 0, components 1, links ok True; final mesh: V 49910, E 149742, F 99828, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 70 of 70 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 10, 'w_meets': 35, 'total': 66}; spec {'drop': 21, 'collision': 10, 'w_meets': 35, 'total': 66} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 3.56e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.27e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.55e-37; 11 vertex cycles, error 2.02e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 2.84e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.6446 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8092, median 4.1e-06, max 5.2e-05, over 1e-3: 0; x: n 8092, median 4.4e-06, max 4.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 134826, median 4.1e-06, max 8.0e-05; x: n 134826, median 4.4e-06, max 4.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.7e-05, 2.6e-05, 5.3e-05; max x 1.5e-04, 2.7e-04, 4.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8513; holes 0; 84 charts | yes |
| P1 | < 1e-30 | closing errors 5.29e-81, 3.53e-81, 2.56e-81, 2.38e-81, 1.89e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.6e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1132141 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1985 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1988 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1995 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1998 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1990; left out: 4; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1991; G1s: 0 of 1991; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1993; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26759 | 9.8e-06 | 1.9e-04 | 1.0e+00 | 256 |
| 0.02 to 0.05 | 11297 | 1.1e-05 | 9.7e-04 | 2.3e-01 | 61 |
| 0.05 to 0.1 | 9673 | 1.8e-05 | 3.3e-04 | 8.5e-04 | 0 |
| 0.1 to 0.3 | 39942 | 1.1e-05 | 2.2e-04 | 8.4e-04 | 0 |
| 0.3 to 99 | 46956 | 6.1e-06 | 4.5e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-06, 7.4e-01, 1.0e+00; after the root step 2.2e-17, 7.4e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 3. Punctures: drop 21, collision 10, w_meets 35, total 66. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1]; y = -3.25467+0i: [2, 1]; y = -0.215011+0i: [2, 1]; y = 2.15293+0i: [2, 1]; y = 0.437731+0.257151i: [2, 1]; y = 0.437731-0.257151i: [2, 1]; y = 1.57577+0.674688i: [2, 1]; y = 1.57577-0.674688i: [2, 1]; y = -0.855127+1.01079i: [2, 1]; y = -0.855127-1.01079i: [2, 1].

Shortest distinct translation lengths: 2.95189, 3.20564, 3.28326, 3.40717, 3.46102, 3.47961, 3.80725, 4.29537, 4.41720, 4.43147, 4.43364, 4.45933, 4.50223, 4.51751, 4.52115, 4.55561, 4.59438, 4.62744, 4.66528, 4.71473.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1032192 | 1590a6b5ebb49953 |
| data/chart_map.png | 24619 | 85f699f1b375293a |
| data/chart_meta.json | 31886 | bd3cc66b7d004783 |
| data/conformal_data.js | 40997 | 92341bdce7fec7e1 |
| data/curve_data.js | 4917 | 473359d1f16b3d97 |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 33, mono 4, metric 11, group 64, charts 11, page 1, browser 1504, gate 190, gate31 196, gate35 200, gate41 199, gate42 210, gate43 200, gate-dyn 81. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus: record 2d131385 (F:A=3, F:B=3, G:A=3, G:B=3 (G = F)); CONFIRMED in 23b65d36 verify_genus_sweep/VERDICT.md. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1590a6b5ebb49953, data/chart_map.png 85f699f1b375293a, data/chart_meta.json bd3cc66b7d004783, data/conformal_data.js 92341bdce7fec7e1, data/curve_data.js 473359d1f16b3d97. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A1-p0191 close-up places 66 largest 1.7e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 49910 over 1e-3, largest 8.5e-04. Missed: none. Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
