Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0052: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0052 of A2-m0052, stratum A2, tau [2, 0, 3, 4]. x: position of vertex 3 (census frame of A2-m0052: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0052.json --h 0.06`; builder commit 0fb816641; spec sha256 b9cf30b1a8587c78. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 8306, E 24924, F 16616, chi -2, bad edges 0, components 1, links ok True; final mesh: V 24603, E 73815, F 49210, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 8 of 8 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 0, 'w_meets': 1, 'total': 10}; spec {'drop': 9, 'collision': 0, 'w_meets': 1, 'total': 10} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 3.18e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.30e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.22e-36; 6 vertex cycles, error 1.03e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 4.41e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0964 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8807, median 5.0e-06, max 8.6e-05, over 1e-3: 0; x: n 8807, median 4.5e-06, max 8.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 71590, median 5.0e-06, max 1.1e-04; x: n 71590, median 4.6e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 4.4e-05, 8.6e-05; max x 1.7e-05, 3.0e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8351; holes 0; 45 charts | yes |
| P1 | < 1e-30 | closing errors 1.93e-81, 8.07e-82, 2.05e-81, 9.82e-82, 1.26e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 0.9145 | yes |
| V2s start view | raw, no level | 1760 of 1760 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1759 of 1760 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.9e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 601697 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1936 conditioned points differ, 64 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1942 conditioned points differ, 58 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1940 conditioned points differ, 60 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1907 settled points differ (in double: 0); conditioned (G1) points left out: 34; G1 on this seed: 1 of 1941 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1901 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 1 of 1941 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1897 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 1 of 1937 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1906; G1s: 1 of 1906; left out: 30; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1904; G1s: 0 of 1904; left out: 38; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1901; G1s: 0 of 1901; left out: 39; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3220 | 5.2e-06 | 2.5e-05 | 4.8e-05 | 0 |
| 0.02 to 0.05 | 5527 | 4.6e-06 | 2.8e-05 | 5.2e-05 | 0 |
| 0.05 to 0.1 | 6228 | 4.6e-06 | 3.2e-05 | 1.1e-04 | 0 |
| 0.1 to 0.3 | 25959 | 7.4e-06 | 1.1e-04 | 4.7e-04 | 0 |
| 0.3 to 99 | 30609 | 6.7e-06 | 8.4e-05 | 3.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.1e-06, 2.8e-03, 2.0e-01; after the root step 2.3e-17, 1.1e-16, 3.2e-16.

G1, conditioned points that differ (all seeds): vertex 11571 chart 18 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 13037 chart 0 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 15190 chart 8 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 1462 chart 36 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 1263 chart 7 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 13148 chart 8 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 1263 chart 7 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 1462 chart 36 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 1263 chart 7 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 1462 chart 36 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 1462 chart 36 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 9, collision 0, w_meets 1, total 10. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -1.00065+0.72888i: [2, 1, 1]; y = -1.00065-0.72888i: [2, 1, 1]; y = 1.45226+0.876342i: [2, 1, 1]; y = 1.45226-0.876342i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = 1+0i: [3, 1].

Shortest distinct translation lengths: 2.33779, 2.56989, 2.82132, 3.05157, 3.49710, 3.60522, 3.82617, 3.92701, 4.15836, 4.52949, 4.57998, 4.67559, 5.04019, 5.13978, 5.24822, 5.32515, 5.55177, 5.64264, 5.73200, 5.75276.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 552960 | 50fabcd0e4ab9fbc |
| data/chart_map.png | 18068 | ec4b9cbd2da7303b |
| data/chart_meta.json | 17995 | c99c04c3dd490aa7 |
| data/conformal_data.js | 11755 | 1db32711ebaa491a |
| data/curve_data.js | 919 | a1daa2645e33ae81 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 3, mono 1, metric 16, group 12, charts 3, page 0, browser 775, gate 111, gate31 107, gate35 109, gate41 109, gate42 106, gate43 111, gate-dyn 59. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0052.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 5 honest, 4 with good reduction (D7, D8, D9, D6).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 0.9145; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 0.9145.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 50fabcd0e4ab9fbc, data/chart_map.png ec4b9cbd2da7303b, data/chart_meta.json c99c04c3dd490aa7, data/conformal_data.js 1db32711ebaa491a, data/curve_data.js a1daa2645e33ae81. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
