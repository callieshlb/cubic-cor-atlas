# A1-p0174: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0174 of A1-p0174, stratum A1, tau [1, 3, 4, 0, 5, 1]. x: position of vertex 4 (frame of A1-p0174: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0174.json --h 0.06`; builder commit b18097e98; spec sha256 2ecbef912f89e307. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 58000, E 174036, F 116024, chi -12, bad edges 0, components 1, links ok True; final mesh: V 102331, E 307029, F 204686, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 84 of 84 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 6, 'w_meets': 44, 'total': 76}; spec {'drop': 26, 'collision': 6, 'w_meets': 44, 'total': 76} | yes |
| U1 | < 1e-9 | 1.15e-14 (double), 2.97e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.99e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.80e-35; 26 vertex cycles, error 1.79e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.27e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.2611 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8236, median 3.7e-06, max 3.7e-05, over 1e-3: 0; x: n 8236, median 4.2e-06, max 3.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 280144, median 3.8e-06, max 4.5e-05; x: n 280144, median 4.2e-06, max 4.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 3.1e-05, 4.0e-05; max x 2.6e-04, 4.1e-04, 3.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8880; holes 0; 178 charts | yes |
| P1 | < 1e-30 | closing errors 5.2e-81, 2.25e-81, 2.76e-80, 3.3e-81, 1.11e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9706, disc off centre 0.8758, dynamical plane start 0.9948, off centre 0.5525 | **NO** |
| V2s start view | raw, no level | 1583 of 1584 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1325 of 1326 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.8e-02, over 1e-4: 1.16 %, over 1e-3: 0.28 %; cycle used for captures: max 2.8e-02, over 1e-4: 1.11 %, over 1e-3: 0.28 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2405417 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1705 conditioned points differ, 295 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1702 conditioned points differ, 298 unconditioned; page data read in double: 1 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1708 conditioned points differ, 292 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1694 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 1 of 1708 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1676 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1692 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1694 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 5 of 1714 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1687; G1s: 0 of 1688; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1677; G1s: 0 of 1677; left out: 25; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1695; G1s: 0 of 1695; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 885, 0 of 1040, 0 of 1986; conditioned 0 of 911, 0 of 1047, 0 of 1990 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 31924 | 8.6e-06 | 1.6e-04 | 8.9e-03 | 0 |
| 0.02 to 0.05 | 18589 | 6.3e-06 | 2.2e-04 | 4.1e-04 | 0 |
| 0.05 to 0.1 | 15887 | 5.8e-06 | 1.8e-04 | 4.1e-04 | 0 |
| 0.1 to 0.3 | 73202 | 7.0e-06 | 1.3e-04 | 7.1e-04 | 0 |
| 0.3 to 99 | 140284 | 6.7e-06 | 4.4e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-06, 9.5e-01, 1.0e+00; after the root step 1.8e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 13530 chart 126 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 44 smallest gap 7.1e-01; vertex 81808 chart 12 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 45 smallest gap 5.1e-01; vertex 8769 chart 112 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 22 smallest gap 3.1e-01; vertex 58226 chart 72 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.1e-01; vertex 73361 chart 27 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 47 smallest gap 2.2e-01; vertex 14789 chart 26 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 34 smallest gap 7.0e-01; vertex 69700 chart 23 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 55 smallest gap 5.4e-01; vertex 82597 chart 13 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 75 smallest gap 3.0e-01; vertex 40688 chart 174 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 6.6e-01.

## Places

Sheets 4. Punctures: drop 26, collision 6, w_meets 44, total 76. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = 0.421466+0i: [2, 1, 1]; y = 0.869887+0i: [2, 1, 1]; y = 0.626638+0.22127i: [2, 1, 1]; y = 0.626638-0.22127i: [2, 1, 1]; y = -1.05088+0.49492i: [2, 1, 1]; y = -1.05088-0.49492i: [2, 1, 1]; y = 1.38256+0.579282i: [2, 1, 1]; y = 1.38256-0.579282i: [2, 1, 1]; y = -0.742725+0.68334i: [2, 1, 1]; y = -0.742725-0.68334i: [2, 1, 1]; y = -0.175619+1.20288i: [2, 1, 1]; y = -0.175619-1.20288i: [2, 1, 1]; y = -0.0380669+1.39726i: [2, 1, 1]; y = -0.0380669-1.39726i: [2, 1, 1]; y = 1.23656+1.52504i: [2, 1, 1]; y = 1.23656-1.52504i: [2, 1, 1]; y = 2.43956+1.88206i: [2, 1, 1]; y = 2.43956-1.88206i: [2, 1, 1]; y = 2.6763+1.93368i: [2, 1, 1]; y = 2.6763-1.93368i: [2, 1, 1].

Shortest distinct translation lengths: 3.35982, 3.52430, 3.96824, 4.02594, 4.07113, 4.15075, 4.41325, 4.62764, 4.71824, 4.72150, 4.72179, 4.81393, 4.90097, 4.98565, 4.99844, 5.05771, 5.06605, 5.09457, 5.21322, 5.39827.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2187264 | f8b45454916ffe01 |
| data/chart_map.png | 80440 | 30e8e96f63ff620b |
| data/chart_meta.json | 68999 | d808bc8ef6ade538 |
| data/conformal_data.js | 65530 | d3ba841d54b94dc4 |
| data/curve_data.js | 16196 | 11f6e8d7c939c72b |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 40, mono 4, metric 105, group 341, charts 33, page 1, browser 256, gate 103, gate31 101, gate35 100, gate41 99, gate42 99, gate43 473, gate-dyn 107. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus: census (RAW), record 2d131385 (F:A=n/f, F:B=n/f, G:A=n/f, G:B=n/f (G = F)); one session, not checked independently. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9706, disc off centre 0.8758, dynamical plane start 0.9948, off centre 0.5525; before: agreement: disc start 0.9706, disc off centre 0.8758, dynamical plane start 0.9948, off centre 0.5525.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin f8b45454916ffe01, data/chart_map.png 30e8e96f63ff620b, data/chart_meta.json d808bc8ef6ade538, data/conformal_data.js d3ba841d54b94dc4, data/curve_data.js 11f6e8d7c939c72b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
