Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0046: page for the genus 2 curve (RAW)

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0046 of A2-m0046, stratum A2, tau [2, 4, 3, 0]. x: position of vertex 3 (census frame of A2-m0046: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0046.json --h 0.06`; builder commit 0fb816641; spec sha256 5da5b7f2ece33be2. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10178, E 30540, F 20360, chi -2, bad edges 0, components 1, links ok True; final mesh: V 28168, E 84510, F 56340, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 1, 'w_meets': 1, 'total': 12}; spec {'drop': 10, 'collision': 1, 'w_meets': 1, 'total': 12} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 6.45e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.12e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.21e-36; 6 vertex cycles, error 3.72e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -3.55e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1671 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7914, median 4.9e-06, max 1.3e-04, over 1e-3: 0; x: n 7914, median 4.9e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 74059, median 4.8e-06, max 2.3e-04; x: n 74059, median 4.9e-06, max 2.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 4.3e-05, 9.8e-05, 1.8e-04; max x 1.3e-04, 2.2e-04, 2.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8492; holes 0; 50 charts | yes |
| P1 | < 1e-30 | closing errors 4.64e-81, 5.06e-82, 1.11e-81, 7.9e-82, 1.4e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9728, disc off centre 0.9590, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1631 of 1631 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1604 of 1607 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.9e-02, over 1e-4: 0.78 %, over 1e-3: 0.17 %; cycle used for captures: max 8.9e-02, over 1e-4: 0.67 %, over 1e-3: 0.11 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 664633 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1816 conditioned points differ, 184 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1797 conditioned points differ, 203 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1797 conditioned points differ, 203 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1804 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 1 of 1818 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1782 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1791 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1791 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1801 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1809; G1s: 0 of 1809; left out: 7; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1784; G1s: 0 of 1784; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1788; G1s: 0 of 1788; left out: 9; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2016, 0 of 1975, 0 of 2009; conditioned 0 of 2019, 0 of 1982, 0 of 2011 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4369 | 6.2e-06 | 8.1e-05 | 1.3e-04 | 0 |
| 0.02 to 0.05 | 4828 | 3.9e-06 | 1.4e-04 | 2.3e-04 | 0 |
| 0.05 to 0.1 | 5499 | 4.0e-06 | 1.5e-04 | 2.5e-04 | 0 |
| 0.1 to 0.3 | 31432 | 6.4e-06 | 7.8e-05 | 3.3e-04 | 0 |
| 0.3 to 99 | 27891 | 8.5e-06 | 6.5e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.0e-06, 1.3e-03, 4.3e-01; after the root step 2.4e-17, 1.2e-16, 1.0e-10.

G1, conditioned points that differ (all seeds): vertex 5794 chart 40 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 173 smallest gap 6.8e-01; vertex 22156 chart 4 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 55 smallest gap 9.9e-02; vertex 21000 chart 33 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 69 smallest gap 3.3e-01; vertex 6161 chart 15 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 78 smallest gap 3.0e-01; vertex 5561 chart 40 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 34 time 196 smallest gap 6.7e-01; vertex 2984 chart 40 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 6.4e-01; vertex 4377 chart 37 settled 1 fails () exact 34 GPU 0 CPU 34 time 1 smallest gap 4.7e-04.

## Places

Sheets 4. Punctures: drop 10, collision 1, w_meets 1, total 12. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 1+0i: [2, 1, 1]; y = -0.507143+0i: [2, 1, 1]; y = 1.24061+0.282184i: [2, 1, 1]; y = 1.24061-0.282184i: [2, 1, 1]; y = 0.792434+0.314849i: [2, 1, 1]; y = 0.792434-0.314849i: [2, 1, 1]; y = 1.5+0i: [2, 2].

Shortest distinct translation lengths: 2.35464, 2.47631, 2.56220, 2.85519, 3.10157, 3.36238, 3.81702, 4.09872, 4.27281, 4.31267, 4.47920, 4.70929, 4.95262, 4.96854, 5.11314, 5.12440, 5.24318, 5.40811, 5.43713, 5.49636.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 614400 | 9f9299e6439b6c05 |
| data/chart_map.png | 18475 | ed6b800eb8865c0f |
| data/chart_meta.json | 18373 | 41e12963e2ef4463 |
| data/conformal_data.js | 12538 | f439f246d5f26c32 |
| data/curve_data.js | 847 | b882b6ab8220426f |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 7, mono 1, metric 21, group 19, charts 4, page 0, browser 462, gate 104, gate31 106, gate35 109, gate41 117, gate42 116, gate43 115, gate-dyn 71. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0046.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 6 honest, 4 with good reduction (D7, D8, D9, D10).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9728, disc off centre 0.9590, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9728, disc off centre 0.9590, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 20857d09c3f13a41, js/curve_core.js 393ecd4bd84628df, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 9f9299e6439b6c05, data/chart_map.png ed6b800eb8865c0f, data/chart_meta.json 41e12963e2ef4463, data/conformal_data.js f439f246d5f26c32, data/curve_data.js b882b6ab8220426f. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
