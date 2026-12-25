Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0080: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0080 of A2-m0080, stratum A2, tau [2, 3, 4, 3, 5]. x: position of vertex 3 (census frame of A2-m0080: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A2-m0080.json --h 0.06`; builder commit 761ba26bf; spec sha256 d06ae0923b617a9d. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 10256, E 30780, F 20520, chi -4, bad edges 0, components 1, links ok True; final mesh: V 32404, E 97224, F 64816, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10}; spec {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.97e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.97e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.32e-36; 10 vertex cycles, error 1.45e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.49e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7371 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7964, median 4.4e-06, max 4.8e-05, over 1e-3: 0; x: n 7964, median 4.3e-06, max 5.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 86570, median 4.4e-06, max 6.5e-05; x: n 86570, median 4.3e-06, max 8.9e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.5e-06, 1.4e-05, 2.8e-05; max x 1.0e-05, 2.1e-05, 2.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8550; holes 0; 56 charts | yes |
| P1 | < 1e-30 | closing errors 2.41e-81, 8.65e-81, 5.6e-81, 8.24e-81, 1.81e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1783 of 1783 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1783 of 1783 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 2.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 751277 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1970 conditioned points differ, 30 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1971 conditioned points differ, 29 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1950 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 0 of 1977 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1948 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 0 of 1968 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1949 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 1 of 1973 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1944; G1s: 0 of 1944; left out: 26; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1947; G1s: 2 of 1947; left out: 24; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1954; G1s: 3 of 1954; left out: 25; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 1449 | 6.6e-06 | 2.1e-05 | 2.7e-05 | 0 |
| 0.02 to 0.05 | 5324 | 7.1e-06 | 9.9e-01 | 1.0e+00 | 794 |
| 0.05 to 0.1 | 4448 | 5.9e-06 | 7.1e-01 | 1.0e+00 | 163 |
| 0.1 to 0.3 | 15328 | 5.9e-06 | 7.0e-05 | 2.1e-04 | 0 |
| 0.3 to 99 | 59978 | 6.1e-06 | 5.0e-05 | 2.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.0e-06, 9.8e-01, 1.0e+00; after the root step 1.8e-17, 9.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 27429 chart 26 settled 0 fails (iii) exact 0 GPU 22 CPU 0 time 600 smallest gap nan; vertex 13047 chart 29 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 4998 chart 37 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 3498 chart 2 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 29505 chart 35 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 6291 chart 55 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 3488 chart 2 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 5585 chart 28 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 8, collision 1, w_meets 1, total 10. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 1.89567+0.265467i: [2, 1, 1]; y = 1.89567-0.265467i: [2, 1, 1]; y = -0.527518+0.301245i: [2, 1, 1]; y = -0.527518-0.301245i: [2, 1, 1]; y = 0.668881+0.699018i: [2, 1, 1]; y = 0.668881-0.699018i: [2, 1, 1]; y = 1+0i: [3, 1]; y = inf: [3, 1].

Shortest distinct translation lengths: 3.30280, 3.31958, 3.34897, 3.66903, 3.73517, 3.73869, 3.74925, 3.75754, 4.17704, 4.22855, 4.80855, 4.83294, 4.84337, 4.88194, 5.01868, 5.05399, 5.07182, 5.20159, 5.21410, 5.45333.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 688128 | 74b6fb3107f07323 |
| data/chart_map.png | 21924 | 156ea5cd951df431 |
| data/chart_meta.json | 22706 | 4a182ff759517d26 |
| data/conformal_data.js | 16428 | 536acd46610b391e |
| data/curve_data.js | 3916 | 4e7ea8eb3a5119e1 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 5, mono 1, metric 30, group 57, charts 7, page 1, browser 1443, gate 199, gate31 215, gate35 222, gate41 216, gate42 225, gate43 187, gate-dyn 104. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0080.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 8 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 74b6fb3107f07323, data/chart_map.png 156ea5cd951df431, data/chart_meta.json 4a182ff759517d26, data/conformal_data.js 536acd46610b391e, data/curve_data.js 4e7ea8eb3a5119e1. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
