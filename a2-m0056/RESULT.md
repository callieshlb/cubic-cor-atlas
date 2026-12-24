Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0056: page for the genus 4 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0056 of A2-m0056, stratum A2, tau [4, 2, 3, 0]. x: position of vertex 4 (census frame of A2-m0056: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-m0056.json --h 0.06`; builder commit 370040ade; spec sha256 33bb5a73e718b400. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 12554, E 37680, F 25120, chi -6, bad edges 0, components 1, links ok True; final mesh: V 39065, E 117213, F 78142, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 11 of 11 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 1, 'total': 12}; spec {'drop': 11, 'collision': 0, 'w_meets': 1, 'total': 12} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.43e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.37e-37; 14 vertex cycles, error 2.26e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -4.83e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.5807 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8284, median 4.2e-06, max 3.7e-05, over 1e-3: 0; x: n 8284, median 4.0e-06, max 4.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 108407, median 4.2e-06, max 8.5e-05; x: n 108407, median 4.1e-06, max 5.3e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.7e-05, 2.6e-05; max x 1.1e-05, 1.2e-05, 2.0e-05 | yes |
| C5 | <= 0.9; 0 | 0.8225; holes 0; 64 charts | yes |
| P1 | < 1e-30 | closing errors 1.52e-81, 2.57e-80, 1.75e-81, 1.17e-81, 4.38e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1782 of 1782 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1782 of 1782 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 860974 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1967 conditioned points differ, 33 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1970 conditioned points differ, 30 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1957 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1975 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1952 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 0 of 1969 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1949 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 0 of 1966 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1942; G1s: 2 of 1942; left out: 25; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1941; G1s: 0 of 1941; left out: 29; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1947; G1s: 0 of 1947; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2857 | 3.1e-06 | 5.8e-05 | 8.7e-05 | 0 |
| 0.02 to 0.05 | 5728 | 3.4e-06 | 5.5e-05 | 8.4e-05 | 0 |
| 0.05 to 0.1 | 5942 | 3.8e-06 | 4.7e-05 | 8.5e-05 | 0 |
| 0.1 to 0.3 | 15133 | 5.1e-06 | 4.0e-05 | 7.6e-05 | 0 |
| 0.3 to 99 | 78695 | 7.2e-06 | 4.5e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.8e-06, 6.3e-02, 1.0e+00; after the root step 2.6e-17, 1.1e-16, 1.9e-16.

G1, conditioned points that differ (all seeds): vertex 38205 chart 9 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 13465 chart 56 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 13897 chart 8 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 36212 chart 25 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 36212 chart 25 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 0, w_meets 1, total 12. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 1.5+0i: [2, 1, 1]; y = 0.15061+0i: [2, 1, 1]; y = 1.31263+0i: [2, 1, 1]; y = 1.62285+0.161115i: [2, 1, 1]; y = 1.62285-0.161115i: [2, 1, 1]; y = -0.0759063+0.238585i: [2, 1, 1]; y = -0.0759063-0.238585i: [2, 1, 1]; y = -0.5+0i: [2, 2]; y = 1+0i: [3, 1]; y = inf: [4].

Shortest distinct translation lengths: 2.72841, 2.97760, 3.11845, 3.34354, 3.39997, 3.66783, 4.23307, 4.33768, 4.40048, 4.66769, 4.76335, 4.95430, 4.95894, 5.03934, 5.16651, 5.17158, 5.24953, 5.33484, 5.33863, 5.45682.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 786432 | 260340896b3e9518 |
| data/chart_map.png | 23461 | a73ac87164062ccd |
| data/chart_meta.json | 27953 | b2acf550c89fbcf0 |
| data/conformal_data.js | 21886 | 21de17f813a1692d |
| data/curve_data.js | 1242 | 03f75b7276efc591 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 35, group 206, charts 7, page 1, browser 928, gate 143, gate31 132, gate35 128, gate41 117, gate42 129, gate43 111, gate-dyn 79. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0056.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 10 honest, 1 with good reduction (D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 260340896b3e9518, data/chart_map.png a73ac87164062ccd, data/chart_meta.json b2acf550c89fbcf0, data/conformal_data.js 21de17f813a1692d, data/curve_data.js 03f75b7276efc591. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
