Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0076: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0076 of A2-m0076, stratum A2, tau [5, 2, 3, 4, 3]. x: position of vertex 4 (census frame of A2-m0076: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-m0076.json --h 0.06`; builder commit 761ba26bf; spec sha256 6c4277b53b1407eb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 19080, E 57252, F 38168, chi -4, bad edges 0, components 1, links ok True; final mesh: V 43008, E 129036, F 86024, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 13 of 13 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 5, 'w_meets': 0, 'total': 22}; spec {'drop': 17, 'collision': 5, 'w_meets': 0, 'total': 22} | yes |
| U1 | < 1e-9 | 1.95e-14 (double), 6.34e-40 (160 bits) | yes |
| U2 | < 1e-8 | 9.59e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.50e-37; 8 vertex cycles, error 1.89e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference -3.77e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9104 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7936, median 4.8e-06, max 5.7e-05, over 1e-3: 0; x: n 7936, median 4.3e-06, max 8.9e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 113822, median 4.8e-06, max 1.0e-04; x: n 113822, median 4.4e-06, max 9.9e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.9e-05, 2.9e-05; max x 1.0e-05, 2.2e-05, 4.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8715; holes 0; 142 charts | yes |
| P1 | < 1e-30 | closing errors 2.13e-79, 4.39e-79, 1.59e-81, 2.41e-81, 3.39e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1765 of 1765 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1767 of 1768 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1848614 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1945 conditioned points differ, 55 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1913 settled points differ (in double: 1); conditioned (G1) points left out: 35; G1 on this seed: 2 of 1948 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1912 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 1 of 1953 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1917 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 0 of 1946 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1915; G1s: 0 of 1915; left out: 40; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1918; G1s: 0 of 1918; left out: 32; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1914; G1s: 0 of 1915; left out: 31; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4469 | 4.0e-06 | 2.0e-02 | 6.8e-02 | 77 |
| 0.02 to 0.05 | 5941 | 4.0e-06 | 8.8e-01 | 1.0e+00 | 242 |
| 0.05 to 0.1 | 7947 | 4.6e-06 | 2.8e-04 | 6.2e-03 | 0 |
| 0.1 to 0.3 | 39410 | 5.6e-06 | 5.2e-05 | 1.9e-04 | 0 |
| 0.3 to 99 | 55993 | 7.9e-06 | 8.6e-05 | 2.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.5e-06, 8.5e-01, 9.7e-01; after the root step 3.4e-17, 8.5e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 22678 chart 134 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 4402 chart 25 settled 0 fails (iii) exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 4784 chart 27 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 22678 chart 134 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 22770 chart 79 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 4784 chart 27 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 17, collision 5, w_meets 0, total 22. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1]; y = -0.530607+0.603404i: [2, 1, 1, 1, 1]; y = -0.530607-0.603404i: [2, 1, 1, 1, 1]; y = 1.45918+0.926214i: [2, 1, 1, 1, 1]; y = 1.45918-0.926214i: [2, 1, 1, 1, 1]; y = 1.5+0i: [6]; y = -0.5+0i: [2, 2, 2]; y = 1+0i: [3, 1, 1, 1].

Shortest distinct translation lengths: 2.89077, 3.08475, 3.50085, 3.71509, 3.81660, 3.84908, 4.24878, 4.26801, 4.26824, 4.29824, 5.04667, 5.10046, 5.35628, 5.39407, 5.39908, 5.40111, 5.49572, 5.56155, 5.61187, 5.68011.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1744896 | d17495d90c9493d1 |
| data/chart_map.png | 30976 | 42846ab60209e23f |
| data/chart_meta.json | 48223 | a4579d54bfe72d9e |
| data/conformal_data.js | 22846 | 2016f0e83b291a22 |
| data/curve_data.js | 12647 | 020f7a2edb508c06 |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 8, mono 1, metric 39, group 45, charts 9, page 1, browser 1216, gate 190, gate31 164, gate35 167, gate41 175, gate42 184, gate43 166, gate-dyn 131. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0076.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 11 honest, 6 with good reduction (D14, D15, D16, D17, D12, D13).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d17495d90c9493d1, data/chart_map.png 42846ab60209e23f, data/chart_meta.json a4579d54bfe72d9e, data/conformal_data.js 2016f0e83b291a22, data/curve_data.js 020f7a2edb508c06. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
