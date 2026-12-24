# A2-p0115: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0115 of A2-p0115, stratum A2, tau [2, 3, 4, 0, 5, 3]. x: u3 = position of vertex 3 (P-frame of A2-p0115: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0115.json --h 0.06`; builder commit 614ee4162; spec sha256 9c268e1dae6bb3ac. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 37902, E 113712, F 75808, chi -2, bad edges 0, components 1, links ok True; final mesh: V 52170, E 156516, F 104344, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 59 of 59 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 10, 'w_meets': 30, 'total': 58}; spec {'drop': 18, 'collision': 10, 'w_meets': 30, 'total': 58} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.68e-39 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.29e-36; 6 vertex cycles, error 4.88e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.51e-11; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.4594 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8205, median 4.1e-06, max 1.2e-04, over 1e-3: 0; x: n 8205, median 4.2e-06, max 2.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 142897, median 4.0e-06, max 1.5e-04; x: n 142897, median 4.2e-06, max 3.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 3.4e-05, 6.4e-05, 1.1e-04; max x 2.4e-04, 3.2e-04, 3.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8480; holes 0; 63 charts | yes |
| P1 | < 1e-30 | closing errors 4.43e-80, 2.22e-79, 7.55e-80, 2.0e-81, 2.94e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7212, disc off centre 0.6962, dynamical plane start 0.8724, off centre 0.9996 | **NO** |
| V2s start view | raw, no level | 934 of 934 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 950 of 952 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 9.9e+02, over 1e-4: 4.66 %, over 1e-3: 1.83 %; cycle used for captures: max 9.9e+02, over 1e-4: 4.82 %, over 1e-3: 2.11 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 853312 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1192 conditioned points differ, 808 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1181 conditioned points differ, 819 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1101 conditioned points differ, 899 unconditioned; page data read in double: 6 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1137 settled points differ (in double: 4); conditioned (G1) points left out: 16; G1 on this seed: 6 of 1153 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1112 settled points differ (in double: 3); conditioned (G1) points left out: 10; G1 on this seed: 5 of 1122 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1159 settled points differ (in double: 2); conditioned (G1) points left out: 9; G1 on this seed: 4 of 1168 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1183; G1s: 1 of 1183; left out: 9; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1168; G1s: 2 of 1169; left out: 13; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 4 of 1090; G1s: 4 of 1090; left out: 11; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1898, 0 of 1972, 0 of 1696; conditioned 0 of 1911, 1 of 1982, 0 of 1713 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26632 | 6.1e-06 | 9.9e-05 | 5.9e-03 | 0 |
| 0.02 to 0.05 | 15107 | 7.1e-06 | 1.6e-04 | 3.2e-04 | 0 |
| 0.05 to 0.1 | 24632 | 6.2e-06 | 1.4e-04 | 4.8e-04 | 0 |
| 0.1 to 0.3 | 65560 | 6.9e-06 | 1.6e-04 | 8.0e-04 | 0 |
| 0.3 to 99 | 10782 | 7.9e-06 | 5.5e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.5e-07, 4.8e-01, 9.9e-01; after the root step 2.3e-17, 4.8e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 25361 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 41500 chart 10 settled 0 fails (iii) exact 34 GPU 36 CPU 32 time 53 smallest gap 2.3e-01; vertex 20738 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.5e-02; vertex 23867 chart 13 settled 1 fails () exact 34 GPU 0 CPU 34 time 13 smallest gap 1.9e-05; vertex 25362 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 3 chart 3 settled 1 fails () exact 34 GPU 35 CPU 0 time 3 smallest gap 2.8e-04; vertex 25369 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 25354 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 8840 chart 44 settled 0 fails (iii) exact 36 GPU 35 CPU 34 time 51 smallest gap 1.7e-01; vertex 25348 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 7.1e-03; vertex 7781 chart 56 settled 0 fails (iii) exact 36 GPU 33 CPU 36 time 56 smallest gap 4.9e-02; vertex 41232 chart 35 settled 0 fails (iii) exact 33 GPU 35 CPU 32 time 74 smallest gap 1.4e-01; vertex 40913 chart 22 settled 0 fails (iii) exact 0 GPU 36 CPU 32 time 600 smallest gap 1.9e-01; vertex 25062 chart 9 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 7.2e-03; vertex 29844 chart 40 settled 0 fails (iii) exact 36 GPU 35 CPU 32 time 46 smallest gap 2.0e-01; vertex 45587 chart 51 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.1e-01; vertex 25355 chart 22 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 47861 chart 36 settled 1 fails () exact 34 GPU 32 CPU 34 time 13 smallest gap 3.0e-03; vertex 7781 chart 56 settled 0 fails (iii) exact 36 GPU 33 CPU 36 time 56 smallest gap 4.9e-02; vertex 23380 chart 14 settled 1 fails () exact 35 GPU 0 CPU 32 time 7 smallest gap 8.1e-06; vertex 25071 chart 9 settled 1 fails () exact 36 GPU 0 CPU 0 time 1 smallest gap 7.1e-03; vertex 25092 chart 9 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.7e-03; vertex 14028 chart 9 settled 1 fails () exact 0 GPU 33 CPU 33 time 600 smallest gap 5.6e-01; vertex 50264 chart 9 settled 0 fails (iii) exact 36 GPU 34 CPU 36 time 61 smallest gap 5.4e-01; vertex 25082 chart 9 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 4.8e-03; vertex 47917 chart 3 settled 0 fails (iii, iv) exact 33 GPU 36 CPU 36 time 134 smallest gap 1.7e-02.

## Places

Sheets 4. Punctures: drop 18, collision 10, w_meets 30, total 58. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0.175789+0i: [2, 1, 1]; y = 8.3725+0i: [2, 1, 1]; y = 0.288149+0.135359i: [2, 1, 1]; y = 0.288149-0.135359i: [2, 1, 1]; y = 0.490916+0.825273i: [2, 1, 1]; y = 0.490916-0.825273i: [2, 1, 1]; y = -0.203209+0.828096i: [2, 1, 1]; y = -0.203209-0.828096i: [2, 1, 1]; y = 1+0i: [2, 2].

Shortest distinct translation lengths: 1.93733, 2.37733, 2.82770, 2.91149, 2.92605, 3.80677, 3.84633, 3.87466, 3.93430, 4.39458, 4.64243, 4.75466, 4.76613, 4.82792, 4.94771, 5.02196, 5.23195, 5.45147, 5.45744, 5.55219.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 774144 | e471bff535223fdd |
| data/chart_map.png | 20177 | 0a16598a4b96e84f |
| data/chart_meta.json | 24131 | 20107581ef696c3a |
| data/conformal_data.js | 33311 | 8031cb6d4fa70f82 |
| data/curve_data.js | 5036 | 523d7d1a28b36a2f |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 0, cover 21, mono 2, metric 9, group 19, charts 7, page 0, browser 448, gate 140, gate31 134, gate35 135, gate41 138, gate42 139, gate43 191, gate-dyn 156. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model', 'A:nor', 'B'].

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 5 of 97 candidates admissible.

Puncture kinds: 18 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7212, disc off centre 0.6962, dynamical plane start 0.8724, off centre 0.9996; before: agreement: disc start 0.7212, disc off centre 0.6962, dynamical plane start 0.8724, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e471bff535223fdd, data/chart_map.png 0a16598a4b96e84f, data/chart_meta.json 20107581ef696c3a, data/conformal_data.js 8031cb6d4fa70f82, data/curve_data.js 523d7d1a28b36a2f. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
