# B1-t012: page for the genus 3 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Member B1-p0028 of B1-p0028, stratum B1, tau [0, 2, 3, 1]. x: u = position of vertex 2 (frame of B1-p0028: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: v = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t012.json --h 0.06`; builder commit 97e5906f7; spec sha256 73521db7cf905f17. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 15552, E 46668, F 31112, chi -4, bad edges 0, components 1, links ok True; final mesh: V 37657, E 112983, F 75322, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20}; spec {'drop': 12, 'collision': 0, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.18e-40 (160 bits) | yes |
| U2 | < 1e-8 | -8.88e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.92e-37; 7 vertex cycles, error 2.07e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 3.55e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9161 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8679, median 4.9e-06, max 7.4e-05, over 1e-3: 0; x: n 8679, median 4.9e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 108828, median 4.9e-06, max 9.2e-05; x: n 108828, median 5.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 2.6e-05, 3.6e-05; max x 2.0e-05, 3.9e-05, 4.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8374; holes 0; 45 charts | yes |
| P1 | < 1e-30 | closing errors 4.98e-80, 1.1e-81, 2.84e-80, 1.08e-81, 9.3e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9717, disc off centre 0.9773, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1662 of 1666 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1695 of 1698 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 9.8e-03, over 1e-4: 0.94 %, over 1e-3: 0.28 %; cycle used for captures: max 1.1e-02, over 1e-4: 1.00 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 612920 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1870 conditioned points differ, 130 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1876 conditioned points differ, 124 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1852 conditioned points differ, 148 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1838 settled points differ (in double: 1); conditioned (G1) points left out: 40; G1 on this seed: 9 of 1878 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1848 settled points differ (in double: 0); conditioned (G1) points left out: 34; G1 on this seed: 2 of 1882 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1844 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 3 of 1872 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1847; G1s: 1 of 1847; left out: 23; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1844; G1s: 0 of 1845; left out: 32; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1817; G1s: 0 of 1817; left out: 35; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2022, 0 of 2024, 0 of 2016; conditioned 0 of 2023, 0 of 2024, 0 of 2016 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7104 | 3.9e-06 | 2.1e-05 | 5.7e-05 | 0 |
| 0.02 to 0.05 | 6767 | 4.0e-06 | 3.4e-05 | 1.4e-04 | 0 |
| 0.05 to 0.1 | 6427 | 4.7e-06 | 4.3e-05 | 2.0e-04 | 0 |
| 0.1 to 0.3 | 28827 | 8.0e-06 | 1.1e-04 | 3.8e-04 | 0 |
| 0.3 to 99 | 59624 | 9.1e-06 | 9.3e-05 | 3.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.1e-06, 3.7e-05, 1.4e-03; after the root step 2.0e-17, 1.2e-16, 1.8e-16.

G1, conditioned points that differ (all seeds): vertex 21427 chart 22 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 81 smallest gap 1.8e-01; vertex 20391 chart 26 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 92 smallest gap 3.6e-01; vertex 32842 chart 16 settled 1 fails () exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 31886 chart 3 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 189 smallest gap 1.9e-01; vertex 16651 chart 0 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 55 smallest gap 2.3e-01; vertex 17338 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 35 time 84 smallest gap 3.0e-01; vertex 24202 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 139 smallest gap 4.7e-01; vertex 25203 chart 28 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 3.8e-01; vertex 24202 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 139 smallest gap 4.7e-01; vertex 24202 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 139 smallest gap 4.7e-01; vertex 25518 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 33 time 277 smallest gap 1.9e-01; vertex 4185 chart 42 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 47 smallest gap 3.1e-01; vertex 30885 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 1.9e-01; vertex 37040 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 34 time 108 smallest gap 1.8e-01; vertex 2958 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 85 smallest gap 3.0e-01; vertex 33969 chart 5 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 2.5e-01; vertex 22691 chart 16 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.0e-01; vertex 32334 chart 11 settled 1 fails () exact 32 GPU 0 CPU 32 time 142 smallest gap 2.5e-01; vertex 16093 chart 42 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 27 smallest gap 3.5e-01; vertex 24389 chart 35 settled 1 fails () exact 32 GPU 35 CPU 32 time 41 smallest gap 5.8e-01; vertex 24202 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 139 smallest gap 4.7e-01; vertex 35278 chart 22 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 31 smallest gap 1.8e-01; vertex 23837 chart 3 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 66 smallest gap 1.8e-01; vertex 34193 chart 42 settled 0 fails (iv) exact 32 GPU 34 CPU 32 time 98 smallest gap 2.7e-01.

## Places

Sheets 4. Punctures: drop 12, collision 0, w_meets 8, total 20. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = -0.455574+0i: [2, 1, 1]; y = -0.365499+0i: [2, 1, 1]; y = 1.76064+0.103276i: [2, 1, 1]; y = 1.76064-0.103276i: [2, 1, 1]; y = 0.641974+0.473823i: [2, 1, 1]; y = 0.641974-0.473823i: [2, 1, 1]; y = 0.578142+0.66375i: [2, 1, 1]; y = 0.578142-0.66375i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = -0.5+0i: [3, 1].

Shortest distinct translation lengths: 1.73412, 2.58062, 3.25095, 3.46825, 3.71307, 4.09541, 4.24853, 4.28819, 4.32460, 4.37873, 4.70458, 4.78253, 4.84721, 4.86803, 4.86830, 4.88695, 5.16124, 5.20237, 5.25433, 5.25945.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 552960 | 11e0ec1e3fc3d06e |
| data/chart_map.png | 20121 | 1459884edc163874 |
| data/chart_meta.json | 18262 | af5cf65fe7fcc7b8 |
| data/conformal_data.js | 20338 | c778cb8d0b6e49c8 |
| data/curve_data.js | 1239 | a7fbd4fb206e351d |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 12, mono 1, metric 22, group 38, charts 9, page 1, browser 350, gate 121, gate31 261, gate35 115, gate41 123, gate42 125, gate43 125, gate-dyn 81. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u, y = v of the source record.

## Counts of this version (24 December 2026)

Whole area In two counts of the left picture, 13 of 6198 clear-cut points (2.1 per 1000; own count) and 12 of 6277 (1.9 per 1000; a second session's own draw) have a wrong colour. The level of 1 per 1000 is missed.. Second sample 17 of 1923 wrong, near punctures (1e-5 to 10^-1.5) 33 of 498. V2 0.9717, 0.9773, 1.0000, 1.0000 (level 0.90: passed); not measured on clear-cut cells. Close-up 3.7e-4 at 20 places. Not had: second look at the near and second samples by another session. Source: result.md, "B1-t012, deciding count", "close-up with the page's own step limit", "colour gates"; whole/near/checker/x_B1-t012.log; atlas-verify-pages 3ce8ce6b4.
