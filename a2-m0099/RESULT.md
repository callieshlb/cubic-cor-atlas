Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0099: page for the genus 5 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0099 of A2-m0099, stratum A2, tau [2, 3, 2, 4, 5]. x: position of vertex 4 (census frame of A2-m0099: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A2-m0099.json --h 0.06`; builder commit 761ba26bf; spec sha256 8325428683a0e01c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 14556, E 43692, F 29128, chi -8, bad edges 0, components 1, links ok True; final mesh: V 48897, E 146715, F 97810, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13}; spec {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 1.22e-40 (160 bits) | yes |
| U2 | < 1e-8 | 7.11e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.97e-35; 18 vertex cycles, error 1.97e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -2.12e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.9358 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8637, median 4.0e-06, max 3.7e-05, over 1e-3: 0; x: n 8637, median 4.0e-06, max 5.6e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 141327, median 4.0e-06, max 3.7e-05; x: n 141327, median 3.9e-06, max 5.9e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.8e-06, 1.9e-05, 2.5e-05; max x 9.4e-06, 1.4e-05, 2.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8408; holes 0; 92 charts | yes |
| P1 | < 1e-30 | closing errors 4.26e-81, 1.13e-80, 2.12e-81, 1.31e-81, 1.0e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1785 of 1785 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1784 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.4e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1224605 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1988 conditioned points differ, 12 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1968 settled points differ (in double: 1); conditioned (G1) points left out: 15; G1 on this seed: 2 of 1983 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1976 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 0 of 1986 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 1 of 1987 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1976; G1s: 0 of 1976; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1972; G1s: 0 of 1972; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1972; G1s: 1 of 1972; left out: 16; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3118 | 5.1e-06 | 4.5e-05 | 7.4e-05 | 0 |
| 0.02 to 0.05 | 6501 | 4.1e-06 | 4.1e-05 | 8.6e-05 | 0 |
| 0.05 to 0.1 | 5996 | 3.9e-06 | 5.8e-05 | 1.3e-04 | 0 |
| 0.1 to 0.3 | 17248 | 5.0e-06 | 6.5e-05 | 1.9e-04 | 0 |
| 0.3 to 99 | 108398 | 5.3e-06 | 3.4e-05 | 1.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-06, 1.2e-01, 1.0e+00; after the root step 2.2e-17, 1.3e-16, 1.4e-12.

G1, conditioned points that differ (all seeds): vertex 4906 chart 51 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 4795 chart 8 settled 1 fails () exact 4 GPU 2 CPU 2 time 600 smallest gap nan; vertex 4908 chart 51 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 4902 chart 51 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 1, w_meets 1, total 13. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -0.5+0i: [2, 1, 1]; y = -0.288879+0i: [2, 1, 1]; y = 0.639951+0i: [2, 1, 1]; y = 1.17796+0i: [2, 1, 1]; y = 1.23655+0.0941903i: [2, 1, 1]; y = 1.23655-0.0941903i: [2, 1, 1]; y = -0.629091+0.271533i: [2, 1, 1]; y = -0.629091-0.271533i: [2, 1, 1]; y = 0.811622+0.436135i: [2, 1, 1]; y = 0.811622-0.436135i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = inf: [4].

Shortest distinct translation lengths: 3.08474, 3.24497, 3.56274, 3.78546, 3.94496, 4.09518, 4.23479, 4.39985, 4.42140, 4.61392, 4.78701, 4.84578, 4.94807, 4.95354, 5.03465, 5.10839, 5.27137, 5.30466, 5.35662, 5.37098.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1130496 | fc096bf8ecd6148a |
| data/chart_map.png | 26790 | d83a9502d5d9d330 |
| data/chart_meta.json | 38964 | 21ecca6dde361df4 |
| data/conformal_data.js | 26995 | d2ccfbd1d91a3d9a |
| data/curve_data.js | 1360 | 84f2ec621e9956ea |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 46, group 446, charts 9, page 0, browser 916, gate 356, gate31 410, gate35 126, gate41 131, gate42 121, gate43 114, gate-dyn 81. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0099.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 11 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin fc096bf8ecd6148a, data/chart_map.png d83a9502d5d9d330, data/chart_meta.json 21ecca6dde361df4, data/conformal_data.js d2ccfbd1d91a3d9a, data/curve_data.js 84f2ec621e9956ea. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
