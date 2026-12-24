# A1-p0176: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0176 of A1-p0176, stratum A1, tau [1, 3, 4, 0, 5, 4]. x: position of vertex 4 (frame of A1-p0176: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0176.json --h 0.06`; builder commit 8e52e5df; spec sha256 f3520a38a46aad0a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 22238, E 66720, F 44480, chi -2, bad edges 0, components 1, links ok True; final mesh: V 29913, E 89745, F 59830, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 63 of 63 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 13, 'w_meets': 31, 'total': 60}; spec {'drop': 16, 'collision': 13, 'w_meets': 31, 'total': 60} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 4.88e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.21e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.73e-37; 7 vertex cycles, error 1.34e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.42e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0767 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7610, median 4.1e-06, max 8.2e-05, over 1e-3: 0; x: n 7610, median 4.4e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 75493, median 4.0e-06, max 9.5e-05; x: n 75493, median 4.3e-06, max 2.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 3.0e-05, 6.4e-05; max x 4.0e-05, 1.4e-04, 2.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8637; holes 0; 90 charts | yes |
| P1 | < 1e-30 | closing errors 4.62e-81, 9.99e-81, 4.98e-80, 5.36e-81, 1.4e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9690, disc off centre 0.9512, dynamical plane start 0.9987, off centre 0.9449 | yes |
| V2s start view | raw, no level | 1549 of 1549 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1554 of 1555 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 9.1e+01, over 1e-4: 2.33 %, over 1e-3: 0.83 %; cycle used for captures: max 9.1e+01, over 1e-4: 2.33 %, over 1e-3: 0.83 % | repair list |
| V3 | < 1e-12 | largest relative F 9.0e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1196458 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1764 conditioned points differ, 236 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1764 conditioned points differ, 236 unconditioned; page data read in double: 2 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1763 conditioned points differ, 237 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1757 settled points differ (in double: 1); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1767 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1760 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1772 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1740 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 1 of 1756 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1742; G1s: 0 of 1744; left out: 22; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1751; G1s: 0 of 1751; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1747; G1s: 1 of 1750; left out: 16; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2018, 0 of 1942, 0 of 1788; conditioned 0 of 2018, 0 of 1948, 0 of 1793 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18969 | 6.5e-06 | 9.6e-05 | 1.4e-04 | 0 |
| 0.02 to 0.05 | 8048 | 7.0e-06 | 9.1e-05 | 3.3e-04 | 0 |
| 0.05 to 0.1 | 8334 | 9.1e-06 | 2.3e-04 | 5.6e-04 | 0 |
| 0.1 to 0.3 | 29683 | 8.3e-06 | 1.5e-04 | 6.6e-04 | 0 |
| 0.3 to 99 | 10293 | 7.3e-06 | 6.3e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.5e-06, 6.6e-05, 2.3e-03; after the root step 2.3e-17, 9.4e-17, 3.6e-16.

G1, conditioned points that differ (all seeds): vertex 28476 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 60 smallest gap 2.8e-01; vertex 12430 chart 27 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 2.3e-02; vertex 18 chart 54 settled 1 fails () exact 34 GPU 33 CPU 34 time 23 smallest gap 2.1e-01; vertex 12510 chart 27 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 3.0e-03; vertex 878 chart 10 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 48 smallest gap 5.8e-01.

## Places

Sheets 2. Punctures: drop 16, collision 13, w_meets 31, total 60. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0.229083+0i: [2]; y = 1.38546+1.56388i: [2]; y = 1.38546-1.56388i: [2]; y = 0.543689+0i: [2]; y = -0.771845+1.11514i: [2]; y = -0.771845-1.11514i: [2].

Shortest distinct translation lengths: 2.22064, 2.67909, 2.92083, 2.96048, 3.38682, 3.41096, 3.74544, 3.92787, 3.96803, 4.44127, 4.89549, 4.90817, 4.93193, 4.98813, 5.35818, 5.47641, 5.52799, 5.75264, 5.86546, 5.90911.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1105920 | d12b697bc67edf3a |
| data/chart_map.png | 22983 | 957f910bab574abc |
| data/chart_meta.json | 31377 | 0d8b1c6852ae7dff |
| data/conformal_data.js | 33475 | 3e965ce2a3fe006c |
| data/curve_data.js | 2703 | 1bbf8c5c481fcba7 |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 0, cover 21, mono 2, metric 8, group 17, charts 6, page 1, browser 291, gate 87, gate31 85, gate35 88, gate41 95, gate42 86, gate43 85, gate-dyn 47. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW, not in verify/VERDICT.md: Singular in the A1 record (batch_p5/A1/RESULT.md at 2d131385), models F and G, routes A and B, all 2. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.
