# A2-t020: page for the genus 2 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Member A2-p0064 of A2-p0040, A2-p0046, A2-p0064, stratum A2, tau [2, 3, 4, 4, 1]. x: u3 = position of vertex 3 (P-frame of A2-p0040: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-t020.json --h 0.06`; builder commit 97e5906f7; spec sha256 b5b090ae4f99ce14. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 15062, E 45192, F 30128, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26578, E 79740, F 53160, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 39 of 39 candidates equal | yes |
| M4 | equal where given | computed {'drop': 13, 'collision': 0, 'w_meets': 23, 'total': 36}; spec {'drop': 13, 'collision': 0, 'w_meets': 23, 'total': 36} | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 4.55e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.67e-37; 5 vertex cycles, error 2.26e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1283 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8196, median 4.4e-06, max 4.1e-05, over 1e-3: 0; x: n 8196, median 6.0e-06, max 4.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 72442, median 4.5e-06, max 7.2e-05; x: n 72442, median 5.9e-06, max 7.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 4.1e-05, 7.2e-05; max x 2.9e-04, 4.7e-04, 7.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8324; holes 0; 21 charts | yes |
| P1 | < 1e-30 | closing errors 8.39e-81, 1.98e-80, 6.53e-81, 1.35e-81, 3.73e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7755, disc off centre 0.7783, dynamical plane start 0.9996, off centre 0.4188 | **NO** |
| V2s start view | raw, no level | 1049 of 1060 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1085 of 1091 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.4e-01, over 1e-4: 2.38 %, over 1e-3: 0.83 %; cycle used for captures: max 4.4e+00, over 1e-4: 2.38 %, over 1e-3: 0.83 % | repair list |
| V3 | < 1e-12 | largest relative F 9.3e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.3e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 307092 bytes | yes |
| G1 | 0 (seed 32) | 9 of 1250 conditioned points differ, 750 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1249 conditioned points differ, 751 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 7 of 1225 conditioned points differ, 775 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1140 settled points differ (in double: 0); conditioned (G1) points left out: 37; G1 on this seed: 6 of 1177 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1178 settled points differ (in double: 1); conditioned (G1) points left out: 40; G1 on this seed: 8 of 1218 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1165 settled points differ (in double: 0); conditioned (G1) points left out: 51; G1 on this seed: 12 of 1216 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1218; G1s: 1 of 1220; left out: 32; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1201; G1s: 1 of 1203; left out: 48; conditioned points where a change of 1e-14 changes the reference: 19 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1191; G1s: 1 of 1192; left out: 34; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 18, 0 of 134, 0 of 1821; conditioned 12 of 56, 0 of 134, 0 of 1831 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 14419 | 8.7e-06 | 2.3e-04 | 2.9e-04 | 0 |
| 0.02 to 0.05 | 6581 | 7.6e-06 | 2.7e-04 | 4.7e-04 | 0 |
| 0.05 to 0.1 | 6315 | 1.4e-05 | 3.3e-04 | 7.7e-04 | 0 |
| 0.1 to 0.3 | 29663 | 1.2e-05 | 1.7e-04 | 4.8e-04 | 0 |
| 0.3 to 99 | 15351 | 7.1e-06 | 4.7e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-06, 1.2e-05, 2.7e-04; after the root step 1.6e-17, 8.4e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 4381 chart 0 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.3e-01; vertex 4952 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 5.9e-01; vertex 1797 chart 0 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 1.4e-01; vertex 3484 chart 7 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 157 smallest gap 3.1e-01; vertex 15566 chart 13 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 2.3e-01; vertex 9039 chart 17 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 4.1e-03; vertex 9998 chart 5 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 25944 chart 14 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 5.6e-01; vertex 10072 chart 7 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.0e-01; vertex 24211 chart 16 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 24 smallest gap 4.7e-01; vertex 14808 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 9.3e-02; vertex 14830 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.2e-02; vertex 23005 chart 13 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 73 smallest gap 2.0e-01; vertex 24476 chart 18 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.8e-01; vertex 26487 chart 7 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 156 smallest gap 3.5e-01; vertex 9012 chart 17 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 6.2e-03; vertex 1424 chart 20 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 96 smallest gap 4.5e-01; vertex 2850 chart 0 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 32 time 47 smallest gap 1.4e-01; vertex 5185 chart 0 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 1.4e-01; vertex 16490 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 228 smallest gap 4.3e-01; vertex 14830 chart 10 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.2e-02; vertex 9066 chart 17 settled 0 fails (iii) exact 3 GPU 0 CPU 3 time 600 smallest gap 1.8e-03; vertex 19381 chart 5 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 63 smallest gap 3.6e-01; vertex 9049 chart 17 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 2.8e-03; vertex 3871 chart 5 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 48 smallest gap 4.5e-01; vertex 20390 chart 20 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 350 smallest gap 7.1e-01; vertex 24347 chart 5 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 83 smallest gap 3.0e-01; vertex 15092 chart 19 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 243 smallest gap 4.0e-01; vertex 5185 chart 0 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 1.4e-01; vertex 4820 chart 0 settled 0 fails (iii, iv) exact 34 GPU 0 CPU 34 time 218 smallest gap 1.4e-01; vertex 25944 chart 14 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 5.6e-01; vertex 22373 chart 2 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 39 smallest gap 3.9e-01; vertex 19418 chart 7 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 292 smallest gap 3.4e-01; vertex 16549 chart 12 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.1e-01; vertex 15566 chart 13 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 2.3e-01; vertex 24412 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.0e-01; vertex 3952 chart 9 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 70 smallest gap 5.7e-01; vertex 27 chart 5 settled 1 fails () exact 33 GPU 32 CPU 32 time 23 smallest gap 3.5e-01; vertex 2256 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 8.4e-02; vertex 20390 chart 20 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 350 smallest gap 7.1e-01; vertex 383 chart 20 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 6.8e-01; vertex 18389 chart 20 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 87 smallest gap 7.1e-01; vertex 4820 chart 0 settled 0 fails (iii, iv) exact 34 GPU 0 CPU 34 time 218 smallest gap 1.4e-01; vertex 26487 chart 7 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 156 smallest gap 3.5e-01; vertex 9998 chart 5 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 9786 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.5e-01; vertex 9030 chart 17 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 4.2e-03; vertex 14808 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 9.3e-02; vertex 4476 chart 7 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 46 smallest gap 3.3e-01; vertex 14830 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.2e-02; vertex 9069 chart 17 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.8e-03.

## Places

Sheets 2. Punctures: drop 13, collision 0, w_meets 23, total 36. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0.450353+0i: [2]; y = 0.753339+0i: [2]; y = 0.781659+1.11081i: [2]; y = 0.781659-1.11081i: [2]; y = 1.6165+2.31848i: [2]; y = 1.6165-2.31848i: [2].

Shortest distinct translation lengths: 2.22030, 2.30411, 2.97140, 3.37724, 3.38863, 4.13361, 4.13578, 4.16044, 4.17261, 4.44060, 4.55240, 4.60823, 4.62101, 4.83408, 4.87981, 5.14927, 5.16916, 5.43268, 5.47068, 5.49923.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 258048 | 540e4a0acac5236b |
| data/chart_map.png | 14778 | ef2b8285d872eafa |
| data/chart_meta.json | 9672 | f0ea94d332da2800 |
| data/conformal_data.js | 22932 | 28b43bfb1181da3e |
| data/curve_data.js | 1662 | a6bcf06797174e65 |

Total 0.3 MB (limit 10 MB). Seconds per stage: spec 0, cover 12, mono 2, metric 16, group 18, charts 6, page 1, browser 638, gate 121, gate31 217, gate35 246, gate41 138, gate42 133, gate43 138, gate-dyn 85. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Map = s o f, f the map of the representative A2-p0040, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['y', '-x*y + x - y', '1', '-y']; labels representative -> member: {"0": 0, "1": 1, "2": 4, "3": 2, "4": 3}.

## Counts of this version (24 December 2026)

Whole area In the count of the left picture 22 of 3894 clear-cut points (5.6 per 1000) have a wrong colour. The level of 1 per 1000 is missed. This is the builder's own count, not yet counted by a second session.. Second sample 57 of 1441 wrong, near punctures (1e-5 to 10^-1.5) 67 of 349. V2 0.7755, 0.7783, 0.9996, 0.4188 (level 0.90: FAILED in three views); on clear-cut cells 0.9884, 0.9963 (left pictures), 0.9992, 0.9066 (dynamical planes); level 0.999: FAILED in three views. Close-up 1.3e-4 at 36 places. Not had: count by a second session. Source: result.md, "A2-t020, new build (v7, opening point)", "colour gates", "own count", "V2 on clear-cut cells", "all 51 differing".
