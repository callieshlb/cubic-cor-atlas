# A2-p0122: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0122 of A2-p0122, stratum A2, tau [2, 3, 4, 3, 5, 0]. x: u4 = position of vertex 4 (P-frame of A2-p0122: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A2-p0122.json --h 0.06`; builder commit d760e4537; spec sha256 60d8f1e1110e667e. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 67916, E 203778, F 135852, chi -10, bad edges 0, components 1, links ok True; final mesh: V 102033, E 306129, F 204086, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 73 of 73 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 12, 'w_meets': 36, 'total': 62}; spec gives none | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 3.29e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.99e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.52e-36; 21 vertex cycles, error 7.51e-34 | yes |
| U4 | < 1e-8; 0; -10 | area difference 5.26e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.1680 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8117, median 3.9e-06, max 5.6e-05, over 1e-3: 0; x: n 8117, median 4.0e-06, max 8.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 278472, median 3.9e-06, max 6.3e-05; x: n 278472, median 3.9e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.2e-05, 4.1e-05; max x 3.3e-05, 6.8e-05, 9.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8940; holes 0; 187 charts | yes |
| P1 | < 1e-30 | closing errors 4.01e-80, 1.09e-78, 1.15e-81, 9.61e-82, 1.46e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9141, disc off centre 0.8559, dynamical plane start 1.0000, off centre 0.9831 | **NO** |
| V2s start view | raw, no level | 1436 of 1436 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1281 of 1286 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.5e+01, over 1e-4: 3.05 %, over 1e-3: 1.27 %; cycle used for captures: max 3.5e+01, over 1e-4: 2.94 %, over 1e-3: 1.39 % | repair list |
| V3 | < 1e-12 | largest relative F 8.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2519809 bytes | yes |
| G1 | 0 (seed 32) | 11 of 1430 conditioned points differ, 570 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1447 conditioned points differ, 553 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1443 conditioned points differ, 557 unconditioned; page data read in double: 7 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1406 settled points differ (in double: 3); conditioned (G1) points left out: 24; G1 on this seed: 9 of 1430 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 3 of 1425 settled points differ (in double: 3); conditioned (G1) points left out: 29; G1 on this seed: 5 of 1454 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1408 settled points differ (in double: 3); conditioned (G1) points left out: 30; G1 on this seed: 8 of 1438 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 4 of 1399; G1s: 4 of 1402; left out: 31; conditioned points where a change of 1e-14 changes the reference: 15 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1422; G1s: 4 of 1424; left out: 25; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 5 of 1417; G1s: 5 of 1417; left out: 26; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1428, 0 of 1655, 0 of 1128; conditioned 0 of 1457, 0 of 1667, 0 of 1140 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 27114 | 5.2e-06 | 3.4e-03 | 6.8e-02 | 104 |
| 0.02 to 0.05 | 15057 | 6.2e-06 | 3.2e-04 | 3.8e-02 | 13 |
| 0.05 to 0.1 | 16452 | 6.7e-06 | 3.1e-04 | 1.3e-03 | 0 |
| 0.1 to 0.3 | 76884 | 6.4e-06 | 2.7e-04 | 1.6e-03 | 0 |
| 0.3 to 99 | 142735 | 5.6e-06 | 4.7e-05 | 3.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.4e-07, 3.8e-01, 1.0e+00; after the root step 1.8e-17, 3.6e-01, 8.1e-01.

G1, conditioned points that differ (all seeds): vertex 97455 chart 40 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.1e-01; vertex 11586 chart 41 settled 1 fails () exact 35 GPU 0 CPU 35 time 14 smallest gap 3.4e-04; vertex 21997 chart 5 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 6.0e-01; vertex 20268 chart 41 settled 1 fails () exact 35 GPU 0 CPU 35 time 10 smallest gap 2.5e-04; vertex 51916 chart 12 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e-01; vertex 48278 chart 126 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.4e-08; vertex 5029 chart 59 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.5e-01; vertex 8911 chart 59 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 4.5e-01; vertex 1069 chart 59 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.5e-01; vertex 32717 chart 125 settled 1 fails () exact 0 GPU 3 CPU 2 time 600 smallest gap 4.7e-08; vertex 85861 chart 32 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 5.2e-02; vertex 48409 chart 59 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 3.8e-03; vertex 48395 chart 59 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 5.8e-03; vertex 32952 chart 125 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.5e-09; vertex 32830 chart 125 settled 1 fails () exact 0 GPU 3 CPU 2 time 600 smallest gap 6.0e-09; vertex 26437 chart 116 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 35 time 600 smallest gap 1.8e-02; vertex 12 chart 41 settled 1 fails () exact 35 GPU 0 CPU 35 time 6 smallest gap 1.0e-04; vertex 68364 chart 126 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.9e-02; vertex 28026 chart 96 settled 0 fails (iii, iv) exact 35 GPU 33 CPU 35 time 141 smallest gap 1.1e-01; vertex 33063 chart 125 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 3.9e-10; vertex 33003 chart 125 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 7.7e-10; vertex 30277 chart 95 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 4.5e-01; vertex 32668 chart 125 settled 1 fails () exact 0 GPU 3 CPU 2 time 600 smallest gap 9.4e-08; vertex 48278 chart 126 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.4e-08; vertex 39032 chart 78 settled 0 fails (iii, iv) exact 34 GPU 35 CPU 35 time 82 smallest gap 3.0e-01; vertex 79285 chart 129 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 136 smallest gap 3.6e-01; vertex 81743 chart 142 settled 0 fails (iii, iv) exact 34 GPU 35 CPU 34 time 179 smallest gap 2.8e-02; vertex 97088 chart 131 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.1e-01; vertex 73735 chart 182 settled 0 fails (iii) exact 35 GPU 33 CPU 33 time 37 smallest gap 2.5e-01; vertex 48365 chart 59 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.3e-02; vertex 20439 chart 131 settled 0 fails (iii, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.4e-01; vertex 4753 chart 52 settled 0 fails (iii) exact 0 GPU 35 CPU 0 time 600 smallest gap 9.5e-03; vertex 28740 chart 173 settled 1 fails () exact 35 GPU 0 CPU 35 time 18 smallest gap 1.6e-04; vertex 7484 chart 52 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 8.7e-03; vertex 100532 chart 173 settled 0 fails (iii) exact 33 GPU 35 CPU 35 time 39 smallest gap 3.5e-02; vertex 32429 chart 125 settled 1 fails () exact 3 GPU 0 CPU 0 time 600 smallest gap 2.9e-06; vertex 32765 chart 125 settled 1 fails () exact 0 GPU 3 CPU 2 time 600 smallest gap 2.4e-08; vertex 32986 chart 125 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 7.7e-10; vertex 32582 chart 125 settled 0 fails (iv) exact 0 GPU 3 CPU 2 time 600 smallest gap 3.7e-07; vertex 27409 chart 59 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.5e-01; vertex 91754 chart 52 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.8e-02; vertex 88291 chart 19 settled 0 fails (iii) exact 33 GPU 35 CPU 34 time 43 smallest gap 3.8e-01; vertex 62846 chart 37 settled 0 fails (iii) exact 33 GPU 34 CPU 35 time 71 smallest gap 1.8e-02; vertex 48382 chart 59 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 8.6e-03; vertex 97088 chart 131 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.1e-01; vertex 32210 chart 125 settled 1 fails () exact 35 GPU 0 CPU 35 time 18 smallest gap 4.6e-05; vertex 85938 chart 169 settled 0 fails (iii) exact 33 GPU 35 CPU 32 time 43 smallest gap 8.1e-02.

## Places

Sheets 6. Punctures: drop 14, collision 12, w_meets 36, total 62. 0/0 places: 17. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1]; y = -0.542259+0i: [2, 1, 1, 1, 1]; y = 0.195005+0i: [2, 1, 1, 1, 1]; y = 0.659431+0i: [2, 1, 1, 1, 1]; y = 0.738667+0i: [2, 1, 1, 1, 1]; y = 1.79773+0i: [2, 1, 1, 1, 1]; y = 3.62597+0i: [2, 1, 1, 1, 1]; y = 0.734913+0.0259091i: [2, 1, 1, 1, 1]; y = 0.734913-0.0259091i: [2, 1, 1, 1, 1]; y = 0.300908+0.0916795i: [2, 1, 1, 1, 1]; y = 0.300908-0.0916795i: [2, 1, 1, 1, 1]; y = 1.98733+0.101582i: [2, 1, 1, 1, 1]; y = 1.98733-0.101582i: [2, 1, 1, 1, 1]; y = 0.497632+0.365084i: [2, 1, 1, 1, 1]; y = 0.497632-0.365084i: [2, 1, 1, 1, 1]; y = 0.128432+0.438154i: [2, 1, 1, 1, 1]; y = 0.128432-0.438154i: [2, 1, 1, 1, 1]; y = 0.426016+1.467i: [2, 1, 1, 1, 1]; y = 0.426016-1.467i: [2, 1, 1, 1, 1]; y = inf: [2, 2, 1, 1].

Shortest distinct translation lengths: 3.66153, 3.91707, 4.27211, 4.56842, 4.61582, 4.66017, 4.74453, 4.76241, 4.92382, 4.93567, 4.96413, 4.97137, 5.05583, 5.06996, 5.12533, 5.20492, 5.21837, 5.36610, 5.41611, 5.49633.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2297856 | b3752333ae89045f |
| data/chart_map.png | 89778 | 7fdcb40c5b49cda9 |
| data/chart_meta.json | 72116 | 1f5461f4092c82e2 |
| data/conformal_data.js | 53552 | fadf45641418ef54 |
| data/curve_data.js | 29530 | f5954332176bf742 |

Total 2.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 47, mono 5, metric 128, group 462, charts 41, page 1, browser 2479, gate 139, gate31 146, gate35 147, gate41 152, gate42 165, gate43 186, gate-dyn 112. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u5 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.044837, 0.167332 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 14 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9141, disc off centre 0.8559, dynamical plane start 1.0000, off centre 0.9831; before: agreement: disc start 0.9141, disc off centre 0.8559, dynamical plane start 1.0000, off centre 0.9831.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 960671c3c0f6239a, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin b3752333ae89045f, data/chart_map.png 7fdcb40c5b49cda9, data/chart_meta.json 1f5461f4092c82e2, data/conformal_data.js fadf45641418ef54, data/curve_data.js f5954332176bf742. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
