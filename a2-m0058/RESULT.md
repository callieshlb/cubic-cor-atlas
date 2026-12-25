Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0058: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0058 of A2-m0058, stratum A2, tau [2, 3, 4, 0]. x: position of vertex 3 (census frame of A2-m0058: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0058.json --h 0.06`; builder commit 370040ade; spec sha256 4577d7ca58db76c3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 10150, E 30462, F 20308, chi -4, bad edges 0, components 1, links ok True; final mesh: V 29965, E 89907, F 59938, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 1, 'w_meets': 1, 'total': 14}; spec {'drop': 12, 'collision': 1, 'w_meets': 1, 'total': 14} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 1.32e-40 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.23e-36; 9 vertex cycles, error 2.66e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.71e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0626 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7956, median 4.6e-06, max 3.5e-05, over 1e-3: 0; x: n 7956, median 4.5e-06, max 7.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 79145, median 4.5e-06, max 4.0e-05; x: n 79145, median 4.5e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 2.2e-05, 2.8e-05; max x 1.3e-05, 2.6e-05, 2.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8294; holes 0; 46 charts | yes |
| P1 | < 1e-30 | closing errors 1.54e-81, 5.77e-80, 1.33e-80, 1.14e-81, 1.7e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1769 of 1769 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1779 of 1779 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 624281 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1971 conditioned points differ, 29 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1933 settled points differ (in double: 1); conditioned (G1) points left out: 27; G1 on this seed: 2 of 1960 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1950 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 0 of 1972 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1938 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 1 of 1968 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1936; G1s: 0 of 1936; left out: 28; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1933; G1s: 0 of 1933; left out: 33; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1945; G1s: 0 of 1945; left out: 26; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2924 | 4.5e-06 | 3.0e-05 | 4.0e-05 | 0 |
| 0.02 to 0.05 | 4326 | 4.4e-06 | 3.7e-05 | 8.5e-05 | 0 |
| 0.05 to 0.1 | 4000 | 5.0e-06 | 4.7e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 15811 | 8.2e-06 | 9.4e-05 | 2.4e-04 | 0 |
| 0.3 to 99 | 52033 | 8.6e-06 | 7.2e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-06, 2.1e-05, 5.6e-04; after the root step 1.9e-17, 9.6e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 2853 chart 37 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 11746 chart 29 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 20834 chart 30 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 11746 chart 29 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 25602 chart 35 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 8851 chart 8 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 2853 chart 37 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 8693 chart 3 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 12, collision 1, w_meets 1, total 14. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -0.5+0i: [2, 1]; y = 0.610853+0i: [2, 1]; y = 1.37693+0i: [2, 1]; y = -0.461582+0.0218448i: [2, 1]; y = -0.461582-0.0218448i: [2, 1]; y = 0.759356+0.345468i: [2, 1]; y = 0.759356-0.345468i: [2, 1]; y = 1.5+0i: [3]; y = inf: [2, 1].

Shortest distinct translation lengths: 1.94760, 1.94804, 3.65846, 3.67219, 3.67245, 3.89520, 3.94243, 4.00733, 4.00762, 4.08112, 4.23951, 4.82992, 4.83047, 4.85609, 4.97244, 4.97297, 5.52084, 5.55272, 5.55328, 5.59623.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 565248 | d7c76d8998462750 |
| data/chart_map.png | 20587 | 31c10a6082547aa5 |
| data/chart_meta.json | 19106 | 1ee106685cecfe11 |
| data/conformal_data.js | 18074 | b115ea569882b0f4 |
| data/curve_data.js | 1266 | aa65123b7f9ebf35 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 26, group 54, charts 5, page 1, browser 909, gate 136, gate31 139, gate35 137, gate41 143, gate42 136, gate43 136, gate-dyn 88. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0058.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d7c76d8998462750, data/chart_map.png 31c10a6082547aa5, data/chart_meta.json 1ee106685cecfe11, data/conformal_data.js b115ea569882b0f4, data/curve_data.js aa65123b7f9ebf35. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
