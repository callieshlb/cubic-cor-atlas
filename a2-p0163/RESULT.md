# A2-p0163: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0163 of A2-p0163, stratum A2, tau [2, 3, 4, 5, 6, 3, 6]. x: u5 = position of vertex 5 (P-frame of A2-p0163: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0163.json --h 0.06`; builder commit d760e4537; spec sha256 82c2ae6a4b2aa633. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 51433, E 154329, F 102886, chi -10, bad edges 0, components 1, links ok True; final mesh: V 111014, E 333072, F 222048, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 102 of 102 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 32, 'w_meets': 46, 'total': 98}; spec gives none | yes |
| U1 | < 1e-9 | 5.77e-14 (double), 4.74e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.48e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.31e-35; 21 vertex cycles, error 1.00e-33 | yes |
| U4 | < 1e-8; 0; -10 | area difference -2.46e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.6649 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7992, median 3.4e-06, max 7.4e-05, over 1e-3: 0; x: n 7992, median 4.1e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 295579, median 3.4e-06, max 1.1e-04; x: n 295579, median 4.2e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.9e-05, 2.8e-05; max x 6.7e-05, 2.2e-04, 2.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8847; holes 0; 206 charts | yes |
| P1 | < 1e-30 | closing errors 4.5e-77, 3.0e-75, 1.83e-80, 2.8e-80, 1.07e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9978, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1799 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2773485 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 9 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 9 of 1994 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 6 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 6 of 1994 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 7 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 7 of 1995 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 5 of 1996; G1s: 5 of 1996; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1996; G1s: 3 of 1997; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 5 of 1993; G1s: 5 of 1994; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 33252 | 5.7e-06 | 8.4e-01 | 1.0e+00 | 1194 |
| 0.02 to 0.05 | 17107 | 5.4e-06 | 7.1e-01 | 9.3e-01 | 448 |
| 0.05 to 0.1 | 20303 | 5.9e-06 | 4.2e-01 | 1.0e+00 | 358 |
| 0.1 to 0.3 | 103101 | 5.8e-06 | 1.3e-04 | 9.5e-01 | 363 |
| 0.3 to 99 | 121513 | 5.8e-06 | 3.2e-02 | 9.9e-01 | 1924 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.2e-12, 9.7e-01, 1.0e+00; after the root step 1.8e-17, 9.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 22607 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22648 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22806 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23066 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22605 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22688 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22780 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22857 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22954 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 108434 chart 10 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 22721 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23069 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22885 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22693 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23095 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23135 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22671 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22770 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22722 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23165 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22946 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22848 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22625 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23133 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22973 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22672 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22796 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22843 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23068 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22648 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22973 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23105 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 22890 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23157 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 23063 chart 13 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 20, collision 32, w_meets 46, total 98. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = 0.571374+0.187995i: [2, 1]; y = 0.571374-0.187995i: [2, 1]; y = 0.70126+0.191095i: [2, 1]; y = 0.70126-0.191095i: [2, 1]; y = 0.515046+0.216838i: [2, 1]; y = 0.515046-0.216838i: [2, 1]; y = 0.453432+0.257068i: [2, 1]; y = 0.453432-0.257068i: [2, 1]; y = 0.601869+0.284817i: [2, 1]; y = 0.601869-0.284817i: [2, 1]; y = 0.747812+0.505665i: [2, 1]; y = 0.747812-0.505665i: [2, 1]; y = 1+0i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 3.22505, 3.47107, 3.82467, 4.05432, 4.61405, 4.75846, 4.96327, 5.00467, 5.07008, 5.19814, 5.20013, 5.22807, 5.31014, 5.31148, 5.34201, 5.50320, 5.56423, 5.57472, 5.57786, 5.62539.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2678784 | 17a7cd50b0bcfb1d |
| data/chart_map.png | 93288 | 997d943125585299 |
| data/chart_meta.json | 79875 | 504107109e0e3713 |
| data/conformal_data.js | 68602 | cb4f70924797918b |
| data/curve_data.js | 20097 | 434012510cfce07a |

Total 2.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 50, mono 11, metric 87, group 413, charts 33, page 1, browser 2636, gate 176, gate31 180, gate35 149, gate41 151, gate42 159, gate43 155, gate-dyn 61. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u5, y = u3 of the source record. Genus RAW, one route on file: ['census']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.291310, 0.168188 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 20 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9978, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9978, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 17a7cd50b0bcfb1d, data/chart_map.png 997d943125585299, data/chart_meta.json 504107109e0e3713, data/conformal_data.js cb4f70924797918b, data/curve_data.js 434012510cfce07a. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
