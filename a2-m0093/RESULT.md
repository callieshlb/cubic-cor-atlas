Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0093: page for the genus 2 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0093 of A2-m0093, stratum A2, tau [2, 3, 3, 4, 5]. x: position of vertex 4 (census frame of A2-m0093: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A2-m0093.json --h 0.06`; builder commit 713c9c744; spec sha256 c6bd643e30d032bf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9014, E 27048, F 18032, chi -2, bad edges 0, components 1, links ok True; final mesh: V 23355, E 70071, F 46714, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 8 of 8 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10}; spec {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 3.27e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.09e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.10e-36; 7 vertex cycles, error 9.40e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.42e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2201 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8088, median 5.6e-06, max 1.3e-04, over 1e-3: 0; x: n 8088, median 4.8e-06, max 9.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 62635, median 5.5e-06, max 1.3e-04; x: n 62635, median 4.9e-06, max 1.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 2.8e-05, 5.5e-05; max x 2.0e-05, 2.9e-05, 6.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8026; holes 0; 28 charts | yes |
| P1 | < 1e-30 | closing errors 3.94e-80, 1.25e-81, 1.01e-80, 2.75e-81, 1.49e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1769 of 1769 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1776 of 1776 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 384128 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1971 conditioned points differ, 29 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1967 conditioned points differ, 33 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 9 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 9 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1949 settled points differ (in double: 2); conditioned (G1) points left out: 28; G1 on this seed: 3 of 1977 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 10 of 1942 settled points differ (in double: 8); conditioned (G1) points left out: 29; G1 on this seed: 12 of 1971 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1933 settled points differ (in double: 3); conditioned (G1) points left out: 31; G1 on this seed: 5 of 1964 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 5 of 1943; G1s: 5 of 1943; left out: 28; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1940; G1s: 4 of 1940; left out: 27; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 9 of 1943; G1s: 9 of 1943; left out: 21; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2919 | 5.0e-06 | 3.0e-05 | 4.1e-05 | 0 |
| 0.02 to 0.05 | 4263 | 6.7e-06 | 1.1e-04 | 1.7e-04 | 0 |
| 0.05 to 0.1 | 4053 | 5.6e-06 | 8.8e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 13447 | 8.7e-06 | 1.0e-04 | 2.3e-04 | 0 |
| 0.3 to 99 | 37913 | 8.2e-06 | 4.6e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.3e-06, 4.2e-01, 1.0e+00; after the root step 3.2e-17, 2.1e-10, 8.0e-01.

G1, conditioned points that differ (all seeds): vertex 8995 chart 0 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 8638 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8995 chart 0 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 8787 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 14954 chart 12 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 8849 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8851 chart 0 settled 1 fails () exact 0 GPU 12 CPU 12 time 600 smallest gap nan; vertex 8840 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 9010 chart 0 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 8910 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8995 chart 0 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 9011 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8875 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8842 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8853 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8726 chart 0 settled 1 fails () exact 0 GPU 13 CPU 13 time 600 smallest gap nan; vertex 8725 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8938 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8856 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8725 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 2680 chart 24 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 8993 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8660 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8849 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8778 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 2692 chart 24 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 8776 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8723 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 9613 chart 14 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 8874 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 8850 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 2453 chart 2 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 2687 chart 24 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 2446 chart 2 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 8770 chart 0 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 2703 chart 24 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 0 time 600 smallest gap nan; vertex 8993 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 8984 chart 0 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 2687 chart 24 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 8, collision 1, w_meets 1, total 10. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.351718+0i: [2, 1, 1]; y = 0.516113+0i: [2, 1, 1]; y = -0.171065+0.511118i: [2, 1, 1]; y = -0.171065-0.511118i: [2, 1, 1]; y = 1+0i: [3, 1]; y = inf: [4].

Shortest distinct translation lengths: 2.45189, 2.67680, 2.83870, 2.92857, 2.93780, 3.14409, 3.68904, 3.79150, 4.15202, 4.35031, 4.77393, 4.90379, 4.91923, 4.95769, 4.98254, 5.35360, 5.57055, 5.58362, 5.70350, 5.75930.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 344064 | 43b3004439aebe88 |
| data/chart_map.png | 15578 | e89abffcc90f77d4 |
| data/chart_meta.json | 11857 | 4be2bdec30ed474e |
| data/conformal_data.js | 11605 | 6e085e04da132538 |
| data/curve_data.js | 1024 | 48768307dba4562e |

Total 0.4 MB (limit 10 MB). Seconds per stage: spec 0, cover 4, mono 1, metric 18, group 18, charts 4, page 0, browser 1091, gate 124, gate31 122, gate35 125, gate41 126, gate42 137, gate43 131, gate-dyn 66. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0093.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 7 honest, 1 with good reduction (D8).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 43b3004439aebe88, data/chart_map.png e89abffcc90f77d4, data/chart_meta.json 4be2bdec30ed474e, data/conformal_data.js 6e085e04da132538, data/curve_data.js 48768307dba4562e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
