Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0047: page for the genus 2 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0047 of A2-m0047, stratum A2, tau [1, 2, 3, 4]. x: position of vertex 3 (census frame of A2-m0047: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0047.json --h 0.06`; builder commit 0fb816641; spec sha256 b61e2572c3d588fc. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10202, E 30612, F 20408, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26451, E 79359, F 52906, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 8 of 8 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 0, 'w_meets': 2, 'total': 10}; spec {'drop': 8, 'collision': 0, 'w_meets': 2, 'total': 10} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 3.61e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.09e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.71e-37; 7 vertex cycles, error 1.29e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.47e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1880 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7584, median 5.6e-06, max 1.2e-04, over 1e-3: 0; x: n 7584, median 5.0e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 66602, median 5.5e-06, max 1.9e-04; x: n 66602, median 5.0e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.5e-05, 6.1e-05, 1.2e-04; max x 5.4e-05, 8.7e-05, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8477; holes 0; 45 charts | yes |
| P1 | < 1e-30 | closing errors 1.74e-81, 1.12e-81, 7.1e-82, 6.35e-82, 1.43e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1731 of 1731 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1736 of 1736 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 598897 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1911 conditioned points differ, 89 unconditioned; page data read in double: 10 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1899 conditioned points differ, 101 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 12 of 1936 conditioned points differ, 64 unconditioned; page data read in double: 12 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 6 of 1848 settled points differ (in double: 6); conditioned (G1) points left out: 56; G1 on this seed: 10 of 1904 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 5 of 1870 settled points differ (in double: 5); conditioned (G1) points left out: 48; G1 on this seed: 7 of 1918 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1872 settled points differ (in double: 2); conditioned (G1) points left out: 45; G1 on this seed: 2 of 1917 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 9 of 1859; G1s: 9 of 1859; left out: 52; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1834; G1s: 3 of 1834; left out: 65; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 9 of 1881; G1s: 9 of 1881; left out: 55; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4523 | 4.9e-06 | 7.4e-05 | 1.5e-04 | 0 |
| 0.02 to 0.05 | 3890 | 5.5e-06 | 6.0e-05 | 1.9e-04 | 0 |
| 0.05 to 0.1 | 4729 | 5.3e-06 | 9.3e-05 | 2.1e-04 | 0 |
| 0.1 to 0.3 | 17473 | 9.8e-06 | 1.2e-04 | 8.5e-04 | 0 |
| 0.3 to 99 | 35957 | 1.1e-05 | 5.4e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.3e-06, 8.2e-02, 1.0e+00; after the root step 2.3e-17, 1.7e-16, 9.6e-01.

G1, conditioned points that differ (all seeds): vertex 360 chart 16 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 9939 chart 0 settled 1 fails () exact 0 GPU 5 CPU 5 time 600 smallest gap nan; vertex 9993 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 9810 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9953 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10124 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10084 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 3715 chart 16 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 20996 chart 17 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 10172 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10107 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9933 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10018 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 1973 chart 40 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 1572 chart 23 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 9870 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9698 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 1881 chart 4 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 9931 chart 0 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 9875 chart 0 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10044 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10131 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 9804 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10172 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10124 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 1413 chart 4 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 15777 chart 2 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 9868 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 23277 chart 27 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 9934 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 24387 chart 33 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 3715 chart 16 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 6394 chart 16 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 10190 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9762 chart 0 settled 1 fails () exact 0 GPU 11 CPU 11 time 600 smallest gap nan; vertex 12245 chart 4 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 9754 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 15800 chart 36 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 10068 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 9937 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9707 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10046 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10191 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 9980 chart 0 settled 1 fails () exact 0 GPU 5 CPU 5 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 8, collision 0, w_meets 2, total 10. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 1.5+0i: [2, 1, 1]; y = -0.12514+0i: [2, 1, 1]; y = 0.057255+0i: [2, 1, 1]; y = 1.37227+0i: [2, 1, 1]; y = 1.67608+0i: [2, 1, 1]; y = 1+0i: [3, 1]; y = inf: [4].

Shortest distinct translation lengths: 2.27191, 2.53800, 2.83331, 2.95107, 3.01172, 3.55345, 3.91881, 4.04890, 4.22767, 4.54382, 4.87265, 5.02093, 5.07599, 5.09534, 5.14597, 5.17417, 5.39622, 5.43685, 5.47231, 5.49041.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 552960 | 1098fce17d34512b |
| data/chart_map.png | 17113 | 1319f7508052c71a |
| data/chart_meta.json | 16329 | 99ce797dcc18ceec |
| data/conformal_data.js | 11646 | 4d80309f54fb0d3a |
| data/curve_data.js | 849 | 32ec1e2c66ef6efe |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 18, group 14, charts 4, page 1, browser 914, gate 128, gate31 125, gate35 121, gate41 128, gate42 125, gate43 118, gate-dyn 64. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0047.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 7 honest, 1 with good reduction (D8).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1098fce17d34512b, data/chart_map.png 1319f7508052c71a, data/chart_meta.json 99ce797dcc18ceec, data/conformal_data.js 4d80309f54fb0d3a, data/curve_data.js 32ec1e2c66ef6efe. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
