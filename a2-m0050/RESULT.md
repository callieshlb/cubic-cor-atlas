Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0050: page for the genus 2 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0050 of A2-m0050, stratum A2, tau [4, 2, 3, 0]. x: position of vertex 4 (census frame of A2-m0050: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-m0050.json --h 0.06`; builder commit 713c9c744; spec sha256 5082b28ffe8c3a58. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 8410, E 25236, F 16824, chi -2, bad edges 0, components 1, links ok True; final mesh: V 22804, E 68418, F 45612, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 8 of 8 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 0, 'total': 10}; spec {'drop': 10, 'collision': 0, 'w_meets': 0, 'total': 10} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 4.24e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.15e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.88e-37; 3 vertex cycles, error 4.54e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.99e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1338 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8500, median 4.8e-06, max 7.2e-05, over 1e-3: 0; x: n 8500, median 4.5e-06, max 6.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 64117, median 4.7e-06, max 7.2e-05; x: n 64117, median 4.5e-06, max 7.4e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 3.8e-05; max x 1.0e-05, 1.9e-05, 2.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8349; holes 0; 82 charts | yes |
| P1 | < 1e-30 | closing errors 2.11e-81, 1.62e-80, 5.33e-82, 1.13e-78, 5.17e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9991, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1774 of 1774 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1765 of 1765 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.8e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1071904 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1961 conditioned points differ, 39 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1948 conditioned points differ, 52 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1926 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 1 of 1950 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1935 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 1 of 1956 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1914 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1939 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1928; G1s: 1 of 1928; left out: 28; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1928; G1s: 1 of 1928; left out: 33; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1914; G1s: 1 of 1914; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2400 | 3.6e-06 | 1.8e-05 | 3.1e-05 | 0 |
| 0.02 to 0.05 | 4210 | 4.0e-06 | 1.5e-05 | 3.1e-05 | 0 |
| 0.05 to 0.1 | 5321 | 3.9e-06 | 2.2e-05 | 3.9e-05 | 0 |
| 0.1 to 0.3 | 26337 | 5.8e-06 | 6.4e-05 | 3.2e-04 | 0 |
| 0.3 to 99 | 25818 | 8.8e-06 | 7.2e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.9e-06, 8.8e-03, 2.1e-01; after the root step 3.3e-17, 1.2e-16, 1.6e-16.

G1, conditioned points that differ (all seeds): vertex 8402 chart 0 settled 1 fails () exact 5 GPU 4 CPU 5 time 600 smallest gap nan; vertex 8399 chart 0 settled 1 fails () exact 5 GPU 4 CPU 5 time 600 smallest gap nan; vertex 17732 chart 29 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 3022 chart 47 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 8147 chart 13 settled 1 fails () exact 5 GPU 20 CPU 5 time 600 smallest gap nan; vertex 3665 chart 29 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 3022 chart 47 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 8407 chart 0 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 10, collision 0, w_meets 0, total 10. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 2.00065+0.72888i: [2, 1, 1]; y = 2.00065-0.72888i: [2, 1, 1]; y = -0.452264+0.876342i: [2, 1, 1]; y = -0.452264-0.876342i: [2, 1, 1]; y = -0.5+0i: [2, 2]; y = 1+0i: [3, 1].

Shortest distinct translation lengths: 2.33787, 2.56982, 2.82143, 3.05153, 3.49718, 3.60515, 3.82621, 3.92702, 4.15836, 4.52952, 4.58005, 4.67574, 5.04010, 5.13964, 5.24822, 5.32508, 5.55176, 5.64287, 5.73199, 5.75280.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1007616 | 9c11e9b8ddec7c22 |
| data/chart_map.png | 22011 | b98a518f09bd1814 |
| data/chart_meta.json | 28847 | 303baf9491cdb8d9 |
| data/conformal_data.js | 11861 | 5a1d1b16ff83259f |
| data/curve_data.js | 1569 | 32238bad5075a4c4 |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 4, mono 1, metric 15, group 9, charts 4, page 0, browser 826, gate 102, gate31 106, gate35 107, gate41 123, gate42 117, gate43 123, gate-dyn 98. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0050.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 6 honest, 4 with good reduction (D8, D9, D10, D7).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9991, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9991, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 9c11e9b8ddec7c22, data/chart_map.png b98a518f09bd1814, data/chart_meta.json 303baf9491cdb8d9, data/conformal_data.js 5a1d1b16ff83259f, data/curve_data.js 32238bad5075a4c4. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
