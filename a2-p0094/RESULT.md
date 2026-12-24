# A2-p0094: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The status line below is the builder's record from before the release (line added by the orchestrator at release).

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0094 of A2-p0094, stratum A2, tau [1, 2, 3, 4, 5, 4]. x: u3 = position of vertex 3 (P-frame of A2-p0094: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0094.json --h 0.06`; builder commit 72ef0531d; spec sha256 14ca0eae42b0dab2. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 56612, E 169860, F 113240, chi -8, bad edges 0, components 1, links ok True; final mesh: V 80451, E 241377, F 160918, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 87 of 87 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 13, 'w_meets': 50, 'total': 80}; spec {'drop': 17, 'collision': 13, 'w_meets': 50, 'total': 80} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 3.77e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.26e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.17e-36; 17 vertex cycles, error 1.25e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -4.97e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.6242 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8332, median 4.0e-06, max 4.2e-05, over 1e-3: 0; x: n 8332, median 4.2e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 223045, median 3.9e-06, max 6.4e-05; x: n 223045, median 4.2e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 3.0e-05, 5.1e-05; max x 6.6e-05, 9.8e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8725; holes 0; 88 charts | yes |
| P1 | < 1e-30 | closing errors 5.23e-81, 4.15e-79, 3.06e-80, 9.04e-81, 1.54e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1799 of 1799 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1241465 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 2 of 1995 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1987 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 2 of 1994 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1985 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 2 of 1993 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1997; G1s: 1 of 1997; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1991; G1s: 2 of 1992; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1991; G1s: 0 of 1991; left out: 3; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 31327 | 5.6e-06 | 1.1e-04 | 9.8e-01 | 132 |
| 0.02 to 0.05 | 17104 | 5.1e-06 | 2.0e-04 | 9.1e-01 | 18 |
| 0.05 to 0.1 | 16188 | 5.9e-06 | 3.6e-04 | 7.5e-04 | 0 |
| 0.1 to 0.3 | 63696 | 7.6e-06 | 1.7e-04 | 1.0e-03 | 0 |
| 0.3 to 99 | 94479 | 5.7e-06 | 5.3e-05 | 2.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-06, 3.4e-01, 1.0e+00; after the root step 2.5e-17, 3.4e-01, 5.8e-01.

G1, conditioned points that differ (all seeds): vertex 35659 chart 10 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35638 chart 10 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35678 chart 10 settled 0 fails (v) exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35843 chart 10 settled 0 fails (iii) exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35646 chart 10 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35694 chart 10 settled 0 fails (iii) exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35678 chart 10 settled 0 fails (v) exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35621 chart 10 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 35659 chart 10 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 17, collision 13, w_meets 50, total 80. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = -3.15165+0i: [2, 1, 1]; y = -1.08938+0i: [2, 1, 1]; y = 0.260114+0i: [2, 1, 1]; y = 0.740108+0i: [2, 1, 1]; y = 0.621859+0.0085889i: [2, 1, 1]; y = 0.621859-0.0085889i: [2, 1, 1]; y = -0.350935+0.454446i: [2, 1, 1]; y = -0.350935-0.454446i: [2, 1, 1]; y = -0.151463+1.57431i: [2, 1, 1]; y = -0.151463-1.57431i: [2, 1, 1]; y = -0.186555+1.71167i: [2, 1, 1]; y = -0.186555-1.71167i: [2, 1, 1]; y = 1+0i: [4]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 2.95747, 2.95792, 3.52837, 3.60799, 3.60822, 3.72921, 4.44596, 5.04282, 5.04341, 5.20628, 5.20665, 5.23384, 5.48844, 5.48885, 5.55159, 5.58167, 5.58189, 5.60452, 5.65184, 5.65207.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1081344 | bd22f1b6b0073a40 |
| data/chart_map.png | 67652 | 9c8d7d404f68aff4 |
| data/chart_meta.json | 35389 | 62bcfd0cfba970e7 |
| data/conformal_data.js | 55243 | 9eb286052936f06f |
| data/curve_data.js | 6247 | 2f6b1f9b60d1fe60 |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 42, mono 5, metric 27, group 452, charts 23, page 1, browser 2029, gate 220, gate31 244, gate35 243, gate41 243, gate42 237, gate43 216, gate-dyn 73. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model', 'A:nor', 'B']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 16 honest, 1 with good reduction (D16).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9996; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin bd22f1b6b0073a40, data/chart_map.png 9c8d7d404f68aff4, data/chart_meta.json 62bcfd0cfba970e7, data/conformal_data.js 9eb286052936f06f, data/curve_data.js 2f6b1f9b60d1fe60. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
