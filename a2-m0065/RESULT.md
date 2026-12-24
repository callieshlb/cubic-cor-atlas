Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0065: page for the genus 4 curve (RAW)

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0065 of A2-m0065, stratum A2, tau [5, 2, 3, 4, 5]. x: position of vertex 4 (census frame of A2-m0065: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-m0065.json --h 0.06`; builder commit 370040ade; spec sha256 2ec9052bb0ecd1ac. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 12018, E 36072, F 24048, chi -6, bad edges 0, components 1, links ok True; final mesh: V 37233, E 111717, F 74478, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 11 of 11 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 0, 'total': 12}; spec {'drop': 11, 'collision': 1, 'w_meets': 0, 'total': 12} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.45e-40 (160 bits) | yes |
| U2 | < 1e-8 | -4.97e-14; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.17e-37; 13 vertex cycles, error 2.18e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -2.05e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.4668 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8411, median 4.1e-06, max 4.3e-05, over 1e-3: 0; x: n 8411, median 3.9e-06, max 3.9e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 104098, median 4.2e-06, max 4.5e-05; x: n 104098, median 3.9e-06, max 4.7e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.6e-06, 1.2e-05, 2.2e-05; max x 9.8e-06, 1.2e-05, 1.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8287; holes 0; 76 charts | yes |
| P1 | < 1e-30 | closing errors 0.0, 4.6e-81, 9.5e-82, 1.49e-81, 8.33e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1773 of 1773 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1765 of 1765 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1012296 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1967 conditioned points differ, 33 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1944 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 1 of 1966 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 0 of 1965 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1942 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1967 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1940; G1s: 1 of 1940; left out: 26; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1949; G1s: 2 of 1949; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1934; G1s: 0 of 1934; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2068 | 4.4e-06 | 5.7e-05 | 8.1e-05 | 0 |
| 0.02 to 0.05 | 5973 | 3.7e-06 | 4.2e-05 | 1.1e-04 | 0 |
| 0.05 to 0.1 | 5053 | 3.9e-06 | 4.6e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 13261 | 4.4e-06 | 6.6e-05 | 2.2e-04 | 0 |
| 0.3 to 99 | 77692 | 5.9e-06 | 4.8e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.2e-06, 2.6e-01, 1.0e+00; after the root step 3.4e-17, 1.2e-16, 3.2e-12.

G1, conditioned points that differ (all seeds): vertex 17961 chart 1 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 30669 chart 35 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 4570 chart 20 settled 1 fails () exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 21703 chart 61 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 30669 chart 35 settled 0 fails (iii) exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 3454 chart 24 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 1, w_meets 0, total 12. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.45495+0.114927i: [2, 1, 1]; y = 0.45495-0.114927i: [2, 1, 1]; y = -0.466186+0.173141i: [2, 1, 1]; y = -0.466186-0.173141i: [2, 1, 1]; y = -0.0473585+0.694239i: [2, 1, 1]; y = -0.0473585-0.694239i: [2, 1, 1]; y = -0.5+0i: [2, 2]; y = 1+0i: [3, 1]; y = inf: [4].

Shortest distinct translation lengths: 3.38329, 3.54541, 3.54626, 3.75218, 3.97553, 4.13571, 4.17296, 4.17342, 4.33471, 4.43339, 4.53198, 4.53710, 4.61209, 4.68956, 4.75583, 4.79363, 5.06342, 5.12217, 5.45975, 5.56402.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 933888 | edd7dc2af506f1fe |
| data/chart_map.png | 23751 | cb1ad8edc7d3d076 |
| data/chart_meta.json | 31538 | 1f02bf2a8ca31980 |
| data/conformal_data.js | 21913 | d85ddbb6e76b5340 |
| data/curve_data.js | 1206 | 0c4442c3ede6dd42 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 16, group 239, charts 9, page 1, browser 933, gate 111, gate31 116, gate35 115, gate41 118, gate42 131, gate43 144, gate-dyn 78. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0065.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 10 honest, 1 with good reduction (D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin edd7dc2af506f1fe, data/chart_map.png cb1ad8edc7d3d076, data/chart_meta.json 1f02bf2a8ca31980, data/conformal_data.js d85ddbb6e76b5340, data/curve_data.js 0c4442c3ede6dd42. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
