Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0102: page for the genus 2 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0102 of A2-m0102, stratum A2, tau [2, 3, 5, 4, 2]. x: position of vertex 3 (census frame of A2-m0102: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0102.json --h 0.06`; builder commit 713c9c744; spec sha256 37be304f3d5ec7f5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9186, E 27564, F 18376, chi -2, bad edges 0, components 1, links ok True; final mesh: V 23910, E 71736, F 47824, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 1, 'w_meets': 1, 'total': 16}; spec {'drop': 14, 'collision': 1, 'w_meets': 1, 'total': 16} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 2.70e-40 (160 bits) | yes |
| U2 | < 1e-8 | -8.53e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.47e-37; 6 vertex cycles, error 5.04e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.74e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.5005 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8653, median 5.0e-06, max 9.3e-05, over 1e-3: 0; x: n 8653, median 5.0e-06, max 7.6e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 68989, median 5.0e-06, max 1.5e-04; x: n 68989, median 4.9e-06, max 9.9e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.7e-05, 1.8e-05, 2.4e-05; max x 1.2e-05, 2.5e-05, 2.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8162; holes 0; 34 charts | yes |
| P1 | < 1e-30 | closing errors 7.1e-81, 1.54e-80, 1.5e-81, 2.2e-80, 1.67e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1786 of 1786 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1778 of 1778 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 464736 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1958 conditioned points differ, 42 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1962 conditioned points differ, 38 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1972 conditioned points differ, 28 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1928 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 1 of 1956 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1944 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 4 of 1963 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1951 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 2 of 1973 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 4 of 1947; G1s: 4 of 1947; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1934; G1s: 4 of 1934; left out: 28; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1950; G1s: 3 of 1950; left out: 22; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4651 | 5.4e-06 | 5.2e-05 | 1.1e-04 | 0 |
| 0.02 to 0.05 | 4547 | 4.8e-06 | 6.4e-05 | 1.2e-04 | 0 |
| 0.05 to 0.1 | 4311 | 6.2e-06 | 6.5e-05 | 1.9e-04 | 0 |
| 0.1 to 0.3 | 25436 | 7.9e-06 | 1.1e-04 | 3.6e-04 | 0 |
| 0.3 to 99 | 29986 | 8.8e-06 | 8.5e-05 | 3.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.1e-07, 1.7e-05, 7.1e-04; after the root step 1.8e-17, 8.4e-17, 1.2e-16.

G1, conditioned points that differ (all seeds): vertex 7723 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7714 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7726 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7725 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7707 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7721 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7726 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 616 chart 30 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 7722 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7711 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7703 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7727 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 616 chart 30 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 7726 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7716 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7725 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7714 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 7701 chart 26 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 14, collision 1, w_meets 1, total 16. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -0.5+0i: [2, 1]; y = 1.21041+0.143729i: [2, 1]; y = 1.21041-0.143729i: [2, 1]; y = -0.375038+0.208716i: [2, 1]; y = -0.375038-0.208716i: [2, 1]; y = 1.0813+0.220646i: [2, 1]; y = 1.0813-0.220646i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 1.85700, 2.03485, 2.05884, 3.53361, 3.55375, 3.71400, 3.77204, 4.06970, 4.11767, 4.18176, 4.30410, 4.32577, 4.46244, 4.74202, 4.78190, 4.81773, 5.00709, 5.01628, 5.08634, 5.13556.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 417792 | a0b59430658b605a |
| data/chart_map.png | 17381 | 525c043f23f88709 |
| data/chart_meta.json | 13788 | b5689eb510792364 |
| data/conformal_data.js | 14423 | d1f3b64150617abd |
| data/curve_data.js | 1352 | b7982b41238ba20e |

Total 0.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 5, mono 1, metric 16, group 15, charts 4, page 0, browser 997, gate 126, gate31 134, gate35 122, gate41 109, gate42 114, gate43 123, gate-dyn 74. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0102.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 14 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin a0b59430658b605a, data/chart_map.png 525c043f23f88709, data/chart_meta.json b5689eb510792364, data/conformal_data.js d1f3b64150617abd, data/curve_data.js b7982b41238ba20e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
