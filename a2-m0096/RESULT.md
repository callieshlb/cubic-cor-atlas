Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0096: page for the genus 5 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0096 of A2-m0096, stratum A2, tau [5, 2, 3, 4, 2]. x: position of vertex 3 (census frame of A2-m0096: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0096.json --h 0.06`; builder commit 761ba26bf; spec sha256 98c12e35f3b28539. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 13288, E 39888, F 26592, chi -8, bad edges 0, components 1, links ok True; final mesh: V 48294, E 144906, F 96604, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 3, 'w_meets': 1, 'total': 13}; spec {'drop': 9, 'collision': 3, 'w_meets': 1, 'total': 13} | yes |
| U1 | < 1e-9 | 6.96e-13 (double), 8.49e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.78e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.57e-36; 17 vertex cycles, error 2.10e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference -1.42e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 4.0807 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8439, median 3.9e-06, max 3.9e-05, over 1e-3: 0; x: n 8439, median 4.0e-06, max 4.1e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 136086, median 4.0e-06, max 5.5e-05; x: n 136086, median 4.0e-06, max 5.7e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.4e-05, 2.4e-05; max x 1.1e-05, 1.3e-05, 2.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8391; holes 0; 89 charts | yes |
| P1 | < 1e-30 | closing errors 1.4e-81, 6.66e-81, 1.29e-81, 4.15e-82, 3.33e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1783 of 1783 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1788 of 1788 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1185776 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1947 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 0 of 1964 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1954 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 0 of 1976 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1953 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 0 of 1974 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1953; G1s: 0 of 1953; left out: 24; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1961; G1s: 1 of 1962; left out: 17; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1956; G1s: 0 of 1956; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 3 of 1314, 0 of 0, 0 of 61; conditioned 5 of 1909, 0 of 2017, 0 of 61 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2052 | 4.0e-06 | 2.2e-05 | 2.5e-05 | 0 |
| 0.02 to 0.05 | 6205 | 3.7e-06 | 1.7e-05 | 3.9e-05 | 0 |
| 0.05 to 0.1 | 4873 | 4.0e-06 | 2.6e-05 | 6.4e-05 | 0 |
| 0.1 to 0.3 | 14673 | 4.7e-06 | 3.2e-05 | 9.7e-05 | 0 |
| 0.3 to 99 | 108222 | 5.9e-06 | 3.5e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.1e-06, 5.4e-03, 1.0e+00; after the root step 2.4e-17, 1.3e-16, 4.0e-06.

G1, conditioned points that differ (all seeds): vertex 42238 chart 87 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 24977 chart 59 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 9, collision 3, w_meets 1, total 13. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -1.1848+0i: [2, 1, 1]; y = 1.42814+0.155729i: [2, 1, 1]; y = 1.42814-0.155729i: [2, 1, 1]; y = -0.876028+0.323145i: [2, 1, 1]; y = -0.876028-0.323145i: [2, 1, 1]; y = 0.621047+0.670437i: [2, 1, 1]; y = 0.621047-0.670437i: [2, 1, 1]; y = 0.0859033+0.838714i: [2, 1, 1]; y = 0.0859033-0.838714i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = -0.5+0i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.08454, 3.24508, 3.56256, 3.78473, 3.94525, 4.09573, 4.39978, 4.42215, 4.61353, 4.78735, 4.84588, 4.94815, 4.95360, 5.03474, 5.10821, 5.27168, 5.30451, 5.35685, 5.37121, 5.54404.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1093632 | 01588468f4a58d53 |
| data/chart_map.png | 26067 | e1379a54e10f7e84 |
| data/chart_meta.json | 37808 | 8f9d4ecf537ce82d |
| data/conformal_data.js | 26973 | 47b1dbe997318589 |
| data/curve_data.js | 1296 | fa51c2f2faa12e74 |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 41, group 450, charts 12, page 1, browser 1012, gate 167, gate31 223, gate35 313, gate41 139, gate42 134, gate43 185, gate-dyn 133. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0096.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 8 honest, 1 with good reduction (D9).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 01588468f4a58d53, data/chart_map.png e1379a54e10f7e84, data/chart_meta.json 8f9d4ecf537ce82d, data/conformal_data.js 47b1dbe997318589, data/curve_data.js fa51c2f2faa12e74. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
