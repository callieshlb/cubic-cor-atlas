# A2-p0083: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0083 of A2-p0083, stratum A2, tau [2, 1, 3, 4, 0]. x: u4 = position of vertex 4 (P-frame of A2-p0083: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0083.json --h 0.06`; builder commit 072f6877c; spec sha256 f8d06a956b86bba0. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 37314, E 111960, F 74640, chi -6, bad edges 0, components 1, links ok True; final mesh: V 59013, E 177057, F 118038, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 72 of 72 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 0, 'w_meets': 48, 'total': 66}; spec {'drop': 18, 'collision': 0, 'w_meets': 48, 'total': 66} | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 2.57e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.72e-36; 14 vertex cycles, error 1.23e-33 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.28e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.3670 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8405, median 3.9e-06, max 5.1e-05, over 1e-3: 0; x: n 8405, median 4.4e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 166013, median 3.9e-06, max 6.4e-05; x: n 166013, median 4.4e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.4e-05, 5.6e-05; max x 4.8e-05, 1.1e-04, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8624; holes 0; 68 charts | yes |
| P1 | < 1e-30 | closing errors 1.66e-81, 5.52e-81, 1.42e-80, 3.56e-81, 1.91e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9490, disc off centre 0.9678, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1523 of 1529 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1637 of 1638 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.1e+00, over 1e-4: 2.44 %, over 1e-3: 1.00 %; cycle used for captures: max 1.3e+00, over 1e-4: 2.44 %, over 1e-3: 1.05 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 933547 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1747 conditioned points differ, 253 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1737 conditioned points differ, 263 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1738 conditioned points differ, 262 unconditioned; page data read in double: 14 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 5 of 1740 settled points differ (in double: 5); conditioned (G1) points left out: 28; G1 on this seed: 9 of 1768 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 5 of 1736 settled points differ (in double: 7); conditioned (G1) points left out: 27; G1 on this seed: 8 of 1763 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 5 of 1709 settled points differ (in double: 2); conditioned (G1) points left out: 30; G1 on this seed: 9 of 1739 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 4 of 1718; G1s: 4 of 1718; left out: 29; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 5 of 1718; G1s: 5 of 1719; left out: 19; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 6 of 1715; G1s: 6 of 1715; left out: 23; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 1 of 1536, 0 of 2018, 0 of 273; conditioned 8 of 1683, 0 of 2018, 8 of 298 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26167 | 5.7e-06 | 4.7e-05 | 9.0e-05 | 0 |
| 0.02 to 0.05 | 14659 | 6.2e-06 | 5.2e-05 | 1.3e-04 | 0 |
| 0.05 to 0.1 | 11440 | 7.2e-06 | 9.4e-05 | 1.9e-04 | 0 |
| 0.1 to 0.3 | 54871 | 7.6e-06 | 1.1e-04 | 2.6e-04 | 0 |
| 0.3 to 99 | 58662 | 5.0e-06 | 3.4e-05 | 9.6e-05 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.7e-07, 1.9e-05, 2.0e-03; after the root step 1.7e-17, 7.8e-17, 7.0e-13.

G1, conditioned points that differ (all seeds): vertex 24487 chart 59 settled 1 fails () exact 32 GPU 36 CPU 32 time 4 smallest gap 2.6e-02; vertex 37523 chart 15 settled 1 fails () exact 36 GPU 34 CPU 36 time 42 smallest gap 2.9e-01; vertex 24549 chart 59 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 5.0e-03; vertex 24303 chart 53 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 7.6e-03; vertex 44933 chart 31 settled 0 fails (iii) exact 36 GPU 34 CPU 34 time 66 smallest gap 3.8e-01; vertex 562 chart 30 settled 1 fails () exact 33 GPU 36 CPU 36 time 3 smallest gap 4.0e-06; vertex 38872 chart 67 settled 0 fails (iii, iv) exact 36 GPU 33 CPU 35 time 109 smallest gap 4.9e-01; vertex 23270 chart 36 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 1.6e-03; vertex 24546 chart 59 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 5.0e-03; vertex 14826 chart 35 settled 1 fails () exact 36 GPU 34 CPU 34 time 69 smallest gap 2.5e-01; vertex 37635 chart 15 settled 1 fails () exact 36 GPU 34 CPU 36 time 48 smallest gap 2.7e-01; vertex 48958 chart 47 settled 0 fails (iii) exact 34 GPU 35 CPU 35 time 114 smallest gap 1.9e-01; vertex 39388 chart 24 settled 0 fails (iii) exact 36 GPU 34 CPU 33 time 34 smallest gap 1.0e-01; vertex 2281 chart 30 settled 1 fails () exact 33 GPU 36 CPU 36 time 3 smallest gap 2.6e-05; vertex 24554 chart 59 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 3.3e-03; vertex 23262 chart 36 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 1.6e-03; vertex 43009 chart 8 settled 0 fails (iii) exact 36 GPU 35 CPU 36 time 149 smallest gap 2.3e-01; vertex 49314 chart 29 settled 0 fails (iii, iv) exact 36 GPU 35 CPU 36 time 162 smallest gap 8.1e-02; vertex 24329 chart 53 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 3.3e-03; vertex 24302 chart 53 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 7.6e-03; vertex 22662 chart 6 settled 1 fails () exact 35 GPU 2 CPU 2 time 1 smallest gap 2.2e-04; vertex 28314 chart 41 settled 0 fails (iii) exact 36 GPU 33 CPU 36 time 26 smallest gap 1.7e-01; vertex 39388 chart 24 settled 0 fails (iii) exact 36 GPU 34 CPU 33 time 34 smallest gap 1.0e-01; vertex 2775 chart 66 settled 0 fails (iii) exact 36 GPU 33 CPU 32 time 37 smallest gap 2.0e-01; vertex 24566 chart 59 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 3.3e-03; vertex 24083 chart 32 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 4.5e-03; vertex 679 chart 32 settled 1 fails () exact 32 GPU 36 CPU 36 time 4 smallest gap 1.5e-02; vertex 37745 chart 15 settled 0 fails (iii, iv) exact 36 GPU 35 CPU 35 time 227 smallest gap 1.6e-01; vertex 25184 chart 51 settled 1 fails () exact 36 GPU 34 CPU 34 time 47 smallest gap 3.4e-01; vertex 24528 chart 59 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 7.6e-03; vertex 58003 chart 47 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 43 smallest gap 2.5e-01; vertex 22660 chart 6 settled 1 fails () exact 35 GPU 2 CPU 2 time 1 smallest gap 2.2e-04; vertex 44160 chart 35 settled 0 fails (iii, iv) exact 36 GPU 34 CPU 36 time 146 smallest gap 2.1e-01; vertex 43009 chart 8 settled 0 fails (iii) exact 36 GPU 35 CPU 36 time 149 smallest gap 2.3e-01; vertex 23234 chart 36 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 3.7e-03; vertex 24327 chart 53 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 3.3e-03; vertex 23237 chart 36 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 3.7e-03; vertex 23248 chart 36 settled 1 fails () exact 35 GPU 0 CPU 0 time 1 smallest gap 2.4e-03; vertex 42490 chart 7 settled 0 fails (iii) exact 36 GPU 34 CPU 36 time 82 smallest gap 7.5e-02; vertex 54879 chart 43 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 106 smallest gap 3.8e-01; vertex 54938 chart 54 settled 0 fails (iii) exact 36 GPU 34 CPU 34 time 24 smallest gap 3.7e-01; vertex 8650 chart 30 settled 1 fails () exact 33 GPU 36 CPU 33 time 23 smallest gap 1.0e-04; vertex 38872 chart 67 settled 0 fails (iii, iv) exact 36 GPU 33 CPU 35 time 109 smallest gap 4.9e-01; vertex 43224 chart 30 settled 1 fails () exact 36 GPU 34 CPU 36 time 30 smallest gap 5.1e-04; vertex 24295 chart 53 settled 1 fails () exact 35 GPU 4 CPU 4 time 1 smallest gap 7.6e-03; vertex 23176 chart 36 settled 1 fails () exact 33 GPU 36 CPU 33 time 3 smallest gap 1.9e-02; vertex 37523 chart 15 settled 1 fails () exact 36 GPU 34 CPU 36 time 42 smallest gap 2.9e-01.

## Places

Sheets 3. Punctures: drop 18, collision 0, w_meets 48, total 66. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.253658+0i: [2, 1]; y = 0.381224+0i: [2, 1]; y = 0.45303+0i: [2, 1]; y = 5.32173+0i: [2, 1]; y = -0.108246+0.753377i: [2, 1]; y = -0.108246-0.753377i: [2, 1]; y = 0.820734+1.12677i: [2, 1]; y = 0.820734-1.12677i: [2, 1]; y = 1.08269+1.62426i: [2, 1]; y = 1.08269-1.62426i: [2, 1]; y = 1+0i: [3].

Shortest distinct translation lengths: 2.47247, 3.50568, 3.95863, 4.05538, 4.11914, 4.29801, 4.34073, 4.56369, 4.59249, 4.65691, 4.73279, 4.85566, 4.92598, 4.94494, 4.95709, 5.04765, 5.08071, 5.11315, 5.16275, 5.18002.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 835584 | f6cffceb8a35ed8f |
| data/chart_map.png | 23763 | b9595afcd0bf96eb |
| data/chart_meta.json | 28301 | cd182ea7bb20dab9 |
| data/conformal_data.js | 44583 | 80262c223bf7d677 |
| data/curve_data.js | 1316 | 8363e8b2ac0e91d0 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 35, mono 4, metric 12, group 228, charts 10, page 1, browser 334, gate 101, gate31 103, gate35 99, gate41 105, gate42 372, gate43 797, gate-dyn 62. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 18 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9490, disc off centre 0.9678, dynamical plane start 0.9996, off centre 1.0000; before: agreement: disc start 0.9490, disc off centre 0.9678, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin f6cffceb8a35ed8f, data/chart_map.png b9595afcd0bf96eb, data/chart_meta.json cd182ea7bb20dab9, data/conformal_data.js 80262c223bf7d677, data/curve_data.js 8363e8b2ac0e91d0. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
