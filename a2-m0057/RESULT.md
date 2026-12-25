Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0057: page for the genus 4 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0057 of A2-m0057, stratum A2, tau [1, 2, 3, 4]. x: position of vertex 3 (census frame of A2-m0057: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0057.json --h 0.06`; builder commit 370040ade; spec sha256 6fecc2561656ace9. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 12482, E 37464, F 24976, chi -6, bad edges 0, components 1, links ok True; final mesh: V 38567, E 115719, F 77146, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 11 of 11 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 1, 'total': 12}; spec {'drop': 11, 'collision': 0, 'w_meets': 1, 'total': 12} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.45e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.92e-13; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.13e-36; 12 vertex cycles, error 2.09e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -1.85e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.7500 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8361, median 4.3e-06, max 3.5e-05, over 1e-3: 0; x: n 8361, median 4.0e-06, max 3.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 106674, median 4.3e-06, max 4.6e-05; x: n 106674, median 4.1e-06, max 6.1e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.9e-06, 1.4e-05, 2.6e-05; max x 1.1e-05, 2.0e-05, 2.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8526; holes 0; 65 charts | yes |
| P1 | < 1e-30 | closing errors 2.24e-80, 9.8e-81, 1.02e-80, 1.52e-81, 4.27e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1779 of 1779 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1775 of 1775 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 873969 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 5 of 1952 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 6 of 1976 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 6 of 1952 settled points differ (in double: 1); conditioned (G1) points left out: 23; G1 on this seed: 6 of 1975 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1950 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 1 of 1963 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 5 of 1934; G1s: 5 of 1934; left out: 25; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1946; G1s: 2 of 1946; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1941; G1s: 2 of 1941; left out: 18; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2844 | 3.7e-06 | 2.5e-05 | 2.8e-05 | 0 |
| 0.02 to 0.05 | 5624 | 3.8e-06 | 2.4e-05 | 6.5e-05 | 0 |
| 0.05 to 0.1 | 5567 | 4.2e-06 | 2.8e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 13898 | 5.2e-06 | 6.4e-05 | 1.8e-04 | 0 |
| 0.3 to 99 | 78689 | 6.4e-06 | 6.1e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.3e-06, 2.1e-01, 1.0e+00; after the root step 2.6e-17, 1.3e-16, 1.1e-09.

G1, conditioned points that differ (all seeds): vertex 10221 chart 4 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 26404 chart 31 settled 0 fails (iii) exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 9060 chart 34 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 10201 chart 4 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 9925 chart 29 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 9945 chart 29 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 10134 chart 34 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 4778 chart 36 settled 1 fails () exact 7 GPU 0 CPU 7 time 600 smallest gap nan; vertex 10218 chart 4 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 4800 chart 36 settled 1 fails () exact 7 GPU 0 CPU 7 time 600 smallest gap nan; vertex 28070 chart 30 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 5248 chart 10 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 4799 chart 36 settled 0 fails (iv) exact 13 GPU 0 CPU 13 time 600 smallest gap nan; vertex 23186 chart 28 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 10119 chart 34 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 9936 chart 29 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 10114 chart 34 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 30827 chart 28 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 26578 chart 51 settled 1 fails () exact 0 GPU 23 CPU 0 time 600 smallest gap nan; vertex 4799 chart 36 settled 1 fails () exact 13 GPU 0 CPU 13 time 600 smallest gap nan; vertex 4803 chart 36 settled 1 fails () exact 13 GPU 0 CPU 13 time 600 smallest gap nan; vertex 4800 chart 36 settled 1 fails () exact 7 GPU 0 CPU 7 time 600 smallest gap nan; vertex 9927 chart 29 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 9945 chart 29 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 5248 chart 10 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 10193 chart 4 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 0, w_meets 1, total 12. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -0.5+0i: [2, 1, 1]; y = -0.312628+0i: [2, 1, 1]; y = 0.84939+0i: [2, 1, 1]; y = -0.622852+0.161115i: [2, 1, 1]; y = -0.622852-0.161115i: [2, 1, 1]; y = 1.07591+0.238585i: [2, 1, 1]; y = 1.07591-0.238585i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = inf: [4].

Shortest distinct translation lengths: 2.72855, 2.97769, 3.11842, 3.34336, 3.40026, 3.66792, 4.23309, 4.33754, 4.40055, 4.66783, 4.76323, 4.95443, 4.95876, 5.03923, 5.16664, 5.24951, 5.33479, 5.33872, 5.51634, 5.53289.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 798720 | 452d8a4369c51346 |
| data/chart_map.png | 24362 | 50a701bacff0de51 |
| data/chart_meta.json | 27856 | d70964fcb9bfb472 |
| data/conformal_data.js | 21925 | f62b4fe6c8f87a4d |
| data/curve_data.js | 1106 | 29048c131392d616 |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 39, group 175, charts 7, page 1, browser 937, gate 124, gate31 119, gate35 121, gate41 133, gate42 124, gate43 113, gate-dyn 67. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0057.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 11 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 452d8a4369c51346, data/chart_map.png 50a701bacff0de51, data/chart_meta.json d70964fcb9bfb472, data/conformal_data.js f62b4fe6c8f87a4d, data/curve_data.js 29048c131392d616. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
