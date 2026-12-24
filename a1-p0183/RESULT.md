# A1-p0183: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0183 of A1-p0183, stratum A1, tau [1, 3, 4, 2, 5, 4]. x: position of vertex 4 (frame of A1-p0183: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0183.json --h 0.06`; builder commit 8e52e5df; spec sha256 e2e56e167bcf8009. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 23428, E 70290, F 46860, chi -2, bad edges 0, components 1, links ok True; final mesh: V 31430, E 94296, F 62864, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 65 of 65 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 13, 'w_meets': 32, 'total': 62}; spec {'drop': 17, 'collision': 13, 'w_meets': 32, 'total': 62} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 5.79e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.21e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.33e-34; 7 vertex cycles, error 5.93e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 0.00e+00; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.3426 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8225, median 3.9e-06, max 6.2e-05, over 1e-3: 0; x: n 8225, median 4.5e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 86217, median 4.0e-06, max 8.7e-05; x: n 86217, median 4.6e-06, max 2.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 2.2e-05, 5.1e-05; max x 9.2e-05, 1.4e-04, 1.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8495; holes 0; 80 charts | yes |
| P1 | < 1e-30 | closing errors 3.77e-81, 2.13e-80, 6.49e-81, 1.22e-80, 2.66e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1799 of 1799 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1070370 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1983 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1988 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1986 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1988 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1988; G1s: 0 of 1988; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1985; G1s: 0 of 1985; left out: 4; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1985; G1s: 0 of 1985; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 23461 | 7.4e-06 | 8.0e-05 | 1.5e-04 | 0 |
| 0.02 to 0.05 | 10118 | 9.5e-06 | 1.2e-04 | 2.7e-04 | 0 |
| 0.05 to 0.1 | 10169 | 1.2e-05 | 2.3e-04 | 5.0e-04 | 0 |
| 0.1 to 0.3 | 32753 | 9.9e-06 | 1.6e-04 | 6.5e-04 | 0 |
| 0.3 to 99 | 9532 | 6.3e-06 | 4.6e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.9e-06, 7.2e-05, 2.6e-02; after the root step 2.2e-17, 8.3e-17, 1.2e-16.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 2. Punctures: drop 17, collision 13, w_meets 32, total 62. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = -0.675131+0i: [2]; y = 0.460811+0i: [2]; y = 3.21432+0i: [2]; y = -2.8662+0i: [2]; y = 0.210756+0i: [2]; y = 1.65544+0i: [2].

Shortest distinct translation lengths: 2.12230, 2.22380, 2.46122, 2.88802, 3.00286, 3.26683, 4.00318, 4.02659, 4.20549, 4.24459, 4.27625, 4.31180, 4.35920, 4.44760, 4.53421, 4.62055, 4.78667, 4.92245, 5.35492, 5.45910.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 983040 | a45347cdb8ae157c |
| data/chart_map.png | 21995 | 2d2fe59cdc38a46f |
| data/chart_meta.json | 28827 | 1fb63e72ac8e9d23 |
| data/conformal_data.js | 34338 | 444d230fc10f5e47 |
| data/curve_data.js | 2170 | f8e2505bd964253f |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 17, mono 3, metric 5, group 15, charts 6, page 0, browser 1662, gate 163, gate31 179, gate35 176, gate41 190, gate42 196, gate43 174, gate-dyn 73. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW, not in verify/VERDICT.md: Singular in the A1 record (batch_p5/A1/RESULT.md at 2d131385), models F and G, routes A and B, all 2. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.
