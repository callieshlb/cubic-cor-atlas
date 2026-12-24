# A1-p0165: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0165 of A1-p0165, stratum A1, tau [1, 0, 3, 4, 5, 3]. x: position of vertex 3 (frame of A1-p0165: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame); second plane model of the record, see notes.

Command: `python3 builder/build.py specs/A1-p0165.json --h 0.06`; builder commit 8e52e5df; spec sha256 4b3106bffa5b1242. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 18886, E 56664, F 37776, chi -2, bad edges 0, components 1, links ok True; final mesh: V 31117, E 93357, F 62238, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 51 of 51 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 10, 'w_meets': 28, 'total': 54}; spec {'drop': 16, 'collision': 10, 'w_meets': 28, 'total': 54} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 5.11e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.60e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.54e-37; 5 vertex cycles, error 1.76e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -9.95e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1539 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8469, median 4.0e-06, max 3.8e-05, over 1e-3: 0; x: n 8469, median 5.0e-06, max 2.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 87903, median 4.0e-06, max 4.8e-05; x: n 87903, median 5.0e-06, max 2.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.9e-05, 3.4e-05; max x 6.8e-05, 1.3e-04, 2.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8847; holes 0; 75 charts | yes |
| P1 | < 1e-30 | closing errors 2.28e-81, 2.05e-81, 1.7e-81, 9.03e-82, 2.46e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9922, disc off centre 0.9917, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1704 of 1704 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1691 of 1691 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.4e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 4.4e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.1e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1002157 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1903 conditioned points differ, 97 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1896 conditioned points differ, 104 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1887 conditioned points differ, 113 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1873 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 2 of 1890 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1892 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 2 of 1906 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1885 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 2 of 1905 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1888; G1s: 0 of 1888; left out: 15; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1879; G1s: 0 of 1879; left out: 17; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1875; G1s: 0 of 1875; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2024, 0 of 2021, 0 of 2018; conditioned 0 of 2024, 0 of 2021, 0 of 2019 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18556 | 7.2e-06 | 7.1e-05 | 2.5e-04 | 0 |
| 0.02 to 0.05 | 8152 | 6.8e-06 | 1.2e-04 | 4.3e-04 | 0 |
| 0.05 to 0.1 | 12197 | 9.1e-06 | 2.2e-04 | 7.8e-04 | 0 |
| 0.1 to 0.3 | 37296 | 9.0e-06 | 1.7e-04 | 7.5e-04 | 0 |
| 0.3 to 99 | 11544 | 9.1e-06 | 5.8e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.9e-06, 1.9e-05, 2.7e-04; after the root step 1.9e-17, 7.4e-17, 1.3e-16.

G1, conditioned points that differ (all seeds): vertex 19736 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 7.1e-01; vertex 19601 chart 49 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 53 smallest gap 7.1e-01; vertex 376 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 135 smallest gap 7.1e-01; vertex 454 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 7.1e-01; vertex 4467 chart 29 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 132 smallest gap 7.1e-01; vertex 885 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 7.1e-01; vertex 22423 chart 15 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 205 smallest gap 7.1e-01; vertex 19601 chart 49 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 53 smallest gap 7.1e-01; vertex 23207 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 39 smallest gap 7.1e-01; vertex 484 chart 22 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 88 smallest gap 7.1e-01; vertex 29347 chart 58 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 63 smallest gap 7.1e-01.

## Places

Sheets 2. Punctures: drop 16, collision 10, w_meets 28, total 54. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0.5+0.5i: [2]; y = 0.5-0.5i: [2]; y = 0.0346976+0.465302i: [2]; y = 0.0346976-0.465302i: [2]; y = 0.965302+0.465302i: [2]; y = 0.965302-0.465302i: [2].

Shortest distinct translation lengths: 2.48292, 3.04584, 3.49533, 4.16390, 4.17097, 4.30419, 4.36420, 4.55187, 4.76951, 4.96584, 5.43764, 5.82212, 5.86880, 5.95569.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 921600 | 8e60aaab9b82760d |
| data/chart_map.png | 21589 | 86b878f6de93fe5d |
| data/chart_meta.json | 25039 | bf909aac9e56eecd |
| data/conformal_data.js | 31843 | 89ccb27ccb273b90 |
| data/curve_data.js | 2086 | b5b742a947eab458 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 13, mono 2, metric 21, group 16, charts 6, page 0, browser 216, gate 86, gate31 87, gate35 83, gate41 86, gate42 89, gate43 81, gate-dyn 44. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus: record 2d131385 (F:A=2, F:B=n/f, G:A=2, G:B=2); one session, not checked independently. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder. F is not the F(t, x3) of the record (4 sheets) but its second plane model G(x3, x4) (field genus_G, certified birational there), 2 sheets; t = -B/A, where t*A + B = 0 is the closure f(x3) = x4 (linear in t). Same curve.
