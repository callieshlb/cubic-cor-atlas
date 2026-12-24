# A1-p0355: page for the genus 5 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0355 of A1-p0355, stratum A1, tau [3, 4, 5, 3, 4, 6, 2]. x: position of vertex 3 (P-frame of A1-p0355: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 6 (same frame).

Command: `python3 builder/build.py specs/A1-p0355.json --h 0.06`; builder commit 099775093; spec sha256 537507e76c5c73fe. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 92628, E 277908, F 185272, chi -8, bad edges 0, components 1, links ok True; final mesh: V 137048, E 411168, F 274112, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 88 of 88 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 24, 'w_meets': 36, 'total': 88}; spec {'drop': 28, 'collision': 24, 'w_meets': 36, 'total': 88} | yes |
| U1 | < 1e-9 | 2.04e-14 (double), 2.10e-39 (160 bits) | yes |
| U2 | < 1e-8 | 6.39e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.78e-36; 17 vertex cycles, error 8.14e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference -1.23e-10; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7942 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7835, median 3.6e-06, max 7.5e-05, over 1e-3: 0; x: n 7835, median 3.7e-06, max 8.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 358118, median 3.6e-06, max 7.5e-05; x: n 358118, median 3.8e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.8e-05, 5.6e-05; max x 1.1e-05, 3.4e-05, 7.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8940; holes 0; 330 charts | yes |
| P1 | < 1e-30 | closing errors 3.45e-80, 8.54e-79, 1.7e-79, 3.27e-80, 2.13e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8276, disc off centre 0.8293, dynamical plane start 1.0000, off centre 0.8898 | **NO** |
| V2s start view | raw, no level | 1236 of 1244 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1285 of 1293 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.6e+03, over 1e-4: 3.33 %, over 1e-3: 1.22 %; cycle used for captures: max 1.6e+03, over 1e-4: 3.27 %, over 1e-3: 1.22 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4281540 bytes | yes |
| G1 | 0 (seed 32) | 19 of 1472 conditioned points differ, 528 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 31 | 0 (seed 31) | 12 of 1498 conditioned points differ, 502 unconditioned; page data read in double: 10 | **NO** |
| G1 seed 35 | 0 (seed 35) | 13 of 1486 conditioned points differ, 514 unconditioned; page data read in double: 10 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1438 settled points differ (in double: 0); conditioned (G1) points left out: 43; G1 on this seed: 13 of 1481 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1418 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 8 of 1457 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1419 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 14 of 1463 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 6 of 1420; G1s: 7 of 1425; left out: 52; conditioned points where a change of 1e-14 changes the reference: 27 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1452; G1s: 3 of 1455; left out: 46; conditioned points where a change of 1e-14 changes the reference: 22 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1434; G1s: 4 of 1436; left out: 52; conditioned points where a change of 1e-14 changes the reference: 23 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 142, 0 of 1971, 0 of 2025; conditioned 0 of 146, 0 of 1975, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 33738 | 8.4e-06 | 6.7e-01 | 9.9e-01 | 983 |
| 0.02 to 0.05 | 25418 | 8.0e-06 | 7.1e-01 | 1.0e+00 | 1725 |
| 0.05 to 0.1 | 51130 | 4.8e-06 | 1.6e-01 | 9.9e-01 | 1353 |
| 0.1 to 0.3 | 155076 | 5.6e-06 | 1.1e-04 | 8.4e-01 | 189 |
| 0.3 to 99 | 92497 | 8.8e-06 | 2.1e-03 | 6.3e-01 | 360 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.0e-09, 9.6e-01, 1.0e+00; after the root step 1.9e-17, 9.6e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 128502 chart 324 settled 0 fails (v) exact 0 GPU 34 CPU 32 time 600 smallest gap 5.1e-02; vertex 133846 chart 32 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.0e-01; vertex 107783 chart 32 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 32 time 89 smallest gap 4.9e-01; vertex 95146 chart 290 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 229 smallest gap 6.4e-01; vertex 127634 chart 272 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.2e-01; vertex 60719 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-06; vertex 58767 chart 223 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 1.3e-02; vertex 60675 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.7e-06; vertex 117053 chart 190 settled 0 fails (iii) exact 33 GPU 34 CPU 33 time 65 smallest gap 4.1e-01; vertex 61311 chart 119 settled 0 fails (iv) exact 0 GPU 34 CPU 3 time 600 smallest gap 3.4e-07; vertex 89949 chart 94 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.7e-01; vertex 60617 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 6.7e-06; vertex 60606 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 6.6e-06; vertex 60714 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-06; vertex 74769 chart 32 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.5e-01; vertex 22993 chart 136 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.9e-01; vertex 85103 chart 156 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 44 smallest gap 6.5e-01; vertex 61495 chart 119 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.8e-07; vertex 60518 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 9.2e-06; vertex 4154 chart 57 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 4.5e-01; vertex 121108 chart 286 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 87 smallest gap 5.3e-01; vertex 58767 chart 223 settled 0 fails (iii, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 1.3e-02; vertex 33980 chart 10 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 139 smallest gap 5.2e-01; vertex 47587 chart 122 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 228 smallest gap 5.5e-01; vertex 29478 chart 105 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 32 time 76 smallest gap 5.1e-01; vertex 127634 chart 272 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.2e-01; vertex 60729 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-06; vertex 60097 chart 266 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-05; vertex 60720 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-06; vertex 61522 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 1.8e-07; vertex 9182 chart 136 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.7e-01; vertex 59093 chart 119 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.8e-03; vertex 125703 chart 310 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 35 smallest gap 1.9e-01; vertex 128502 chart 324 settled 0 fails (v) exact 0 GPU 34 CPU 32 time 600 smallest gap 5.1e-02; vertex 105388 chart 98 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 33 time 76 smallest gap 5.3e-01; vertex 7216 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 8.9e-02; vertex 61307 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 3.4e-07; vertex 60267 chart 266 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 2.5e-05; vertex 60684 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.8e-06; vertex 9196 chart 94 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.8e-01; vertex 60527 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 9.3e-06; vertex 59173 chart 119 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 2.7e-03; vertex 61389 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 2.5e-07; vertex 33980 chart 10 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 139 smallest gap 5.2e-01; vertex 69780 chart 180 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.4e-01; vertex 58767 chart 223 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 1.3e-02; vertex 6428 chart 99 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 79 smallest gap 6.7e-01; vertex 3772 chart 16 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.2e-01; vertex 23411 chart 229 settled 0 fails (iii) exact 34 GPU 32 CPU 34 time 40 smallest gap 6.2e-01; vertex 82817 chart 324 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 3.3e-02; vertex 34061 chart 143 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 1.5e-01; vertex 61377 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 2.5e-07; vertex 60671 chart 266 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.8e-06; vertex 21310 chart 145 settled 0 fails (iii) exact 34 GPU 32 CPU 33 time 46 smallest gap 6.0e-01; vertex 106623 chart 143 settled 0 fails (v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.9e-01; vertex 61522 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 1.8e-07; vertex 61420 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 2.5e-07; vertex 44505 chart 308 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 5.4e-03; vertex 60133 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.9e-05; vertex 60425 chart 266 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 1.3e-05; vertex 60409 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 1.8e-05; vertex 61442 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 2.5e-07; vertex 61595 chart 119 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap 1.3e-07; vertex 36122 chart 42 settled 0 fails (iii) exact 34 GPU 32 CPU 33 time 46 smallest gap 7.9e-01; vertex 135085 chart 37 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 127928 chart 29 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 1.1e-01; vertex 59017 chart 119 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.4e-03; vertex 22538 chart 143 settled 0 fails (iii) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.8e-01; vertex 14622 chart 65 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.1e-01; vertex 97768 chart 180 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 7.0e-01; vertex 106312 chart 131 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 34 time 202 smallest gap 4.8e-02; vertex 44505 chart 308 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 5.4e-03; vertex 135085 chart 37 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 82639 chart 109 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 6.8e-01; vertex 85486 chart 10 settled 0 fails (iii) exact 34 GPU 32 CPU 33 time 43 smallest gap 6.5e-01; vertex 5228 chart 32 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.5e-01; vertex 10987 chart 171 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 6.1e-01; vertex 60684 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 4.8e-06; vertex 60326 chart 119 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 2.5e-05.

## Places

Sheets 7. Punctures: drop 28, collision 24, w_meets 36, total 88. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 1, 1]; y = 0.0441076+0.10572i: [2, 1, 1, 1, 1, 1]; y = 0.0441076-0.10572i: [2, 1, 1, 1, 1, 1]; y = 0.955892+0.10572i: [2, 1, 1, 1, 1, 1]; y = 0.955892-0.10572i: [2, 1, 1, 1, 1, 1]; y = 0.5+0.322127i: [2, 1, 1, 1, 1, 1]; y = 0.5-0.322127i: [2, 1, 1, 1, 1, 1]; y = -0.0111028+0.434258i: [2, 1, 1, 1, 1, 1]; y = -0.0111028-0.434258i: [2, 1, 1, 1, 1, 1]; y = 1.0111+0.434258i: [2, 1, 1, 1, 1, 1]; y = 1.0111-0.434258i: [2, 1, 1, 1, 1, 1]; y = 0.5+3.07433i: [2, 1, 1, 1, 1, 1]; y = 0.5-3.07433i: [2, 1, 1, 1, 1, 1]; y = 2+0i: [2, 1, 1, 1, 1, 1]; y = -1+0i: [2, 1, 1, 1, 1, 1]; y = 1+0i: [5, 1, 1].

Shortest distinct translation lengths: 3.51144, 3.98415, 4.05356, 4.08296, 4.28698, 4.30385, 4.30417, 4.52685, 4.82141, 4.98631, 4.98658, 5.07604, 5.36775, 5.50316, 5.56768, 5.60910, 5.68345, 5.79421, 5.79451, 5.98093.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4055040 | 451dbf5ff8f9437c |
| data/chart_map.png | 44297 | fcec66442afd7f8e |
| data/chart_meta.json | 116013 | d5e21ca7ae108c30 |
| data/conformal_data.js | 62769 | db00725db053c411 |
| data/curve_data.js | 22639 | 463ed90c6c432690 |

Total 4.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 92, mono 49, metric 185, group 364, charts 60, page 1, browser 669, gate 274, gate31 215, gate35 209, gate41 182, gate42 166, gate43 159, gate-dyn 90. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8276, disc off centre 0.8293, dynamical plane start 1.0000, off centre 0.8898; before: agreement: disc start 0.8276, disc off centre 0.8293, dynamical plane start 1.0000, off centre 0.8898.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 451dbf5ff8f9437c, data/chart_map.png fcec66442afd7f8e, data/chart_meta.json d5e21ca7ae108c30, data/conformal_data.js db00725db053c411, data/curve_data.js 463ed90c6c432690. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
