# A1-p0418: page for the genus 5 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0418 of A1-p0418, stratum A1, tau [3, 4, 5, 6, 6, 7, 5, 3]. x: x = b of reducible_six.py. y: y = (u - 1)/(u - b), u = position of vertex 3, b = position of vertex 1 (vertices 7, 0, 6 at 0, 1, infinity).

Command: `python3 builder/build.py specs/A1-p0418.json --h 0.06`; builder commit 005e6dfc0; spec sha256 7cf87632e06492f4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 31936, E 95832, F 63888, chi -8, bad edges 0, components 1, links ok True; final mesh: V 67706, E 203142, F 135428, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 23, 'collision': 13, 'w_meets': 24, 'total': 60}; spec {'drop': 23, 'collision': 13, 'w_meets': 24, 'total': 60} | yes |
| U1 | < 1e-9 | 8.45e-13 (double), 2.10e-38 (160 bits) | yes |
| U2 | < 1e-8 | -1.56e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.10e-36; 17 vertex cycles, error 6.72e-36 | yes |
| U4 | < 1e-8; 0; -8 | area difference 3.41e-10; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8651 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8264, median 3.8e-06, max 3.5e-05, over 1e-3: 0; x: n 8264, median 4.0e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 186016, median 3.7e-06, max 4.6e-05; x: n 186016, median 4.0e-06, max 3.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.8e-06, 1.1e-05, 1.7e-05; max x 2.1e-04, 3.2e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8759; holes 0; 158 charts | yes |
| P1 | < 1e-30 | closing errors 1.64e-80, 2.72e-79, 3.82e-80, 8.16e-81, 1.82e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2085662 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 1 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 2 of 1994 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 3 of 1997 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1993 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1995; G1s: 1 of 1995; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1990; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18367 | 6.5e-06 | 1.0e-02 | 7.5e-02 | 184 |
| 0.02 to 0.05 | 12717 | 7.4e-06 | 4.0e-04 | 8.0e-02 | 57 |
| 0.05 to 0.1 | 14679 | 8.3e-06 | 1.3e-04 | 4.3e-04 | 0 |
| 0.1 to 0.3 | 55633 | 7.8e-06 | 8.1e-05 | 2.4e-04 | 0 |
| 0.3 to 99 | 84434 | 7.7e-06 | 4.8e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.6e-06, 6.7e-01, 7.6e-01; after the root step 3.0e-17, 6.7e-01, 7.6e-01.

G1, conditioned points that differ (all seeds): vertex 19605 chart 9 settled 1 fails () exact 3 GPU 5 CPU 3 time 600 smallest gap nan; vertex 19881 chart 104 settled 0 fails (iii) exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 19274 chart 0 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 19610 chart 9 settled 0 fails (iii) exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 19883 chart 104 settled 0 fails (iii, iv) exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 23268 chart 30 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 19302 chart 0 settled 0 fails (iii) exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 19607 chart 9 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 23, collision 13, w_meets 24, total 60. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = -2.53389+0i: [2, 1]; y = 1.56982+0i: [2, 1]; y = 0.428327+0.0780967i: [2, 1]; y = 0.428327-0.0780967i: [2, 1]; y = 0.519237+0.303367i: [2, 1]; y = 0.519237-0.303367i: [2, 1]; y = -0.685849+0.358279i: [2, 1]; y = -0.685849-0.358279i: [2, 1]; y = 0.146247+1.0549i: [2, 1]; y = 0.146247-1.0549i: [2, 1]; y = 0+1i: [2, 1]; y = 0-1i: [2, 1]; y = inf: [3].

Shortest distinct translation lengths: 2.56798, 3.26653, 3.55536, 3.93968, 4.07644, 4.23436, 4.53137, 4.57781, 4.66421, 4.76717, 4.94051, 4.96192, 5.06021, 5.14230, 5.14448, 5.18878, 5.28091, 5.33667, 5.34179, 5.34748.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1941504 | 10f6f15c5fbfe366 |
| data/chart_map.png | 31146 | 238f111067d04667 |
| data/chart_meta.json | 62358 | 90d4e4aba56d9da8 |
| data/conformal_data.js | 48061 | afa0d30142e11eae |
| data/curve_data.js | 13643 | 2016bb1e7f43bbcf |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 21, mono 2, metric 32, group 372, charts 17, page 1, browser 1388, gate 182, gate31 182, gate35 175, gate41 176, gate42 176, gate43 188, gate-dyn 70. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. ONE of two components (sign +1, genus 5); the component of sign -1 (genus 15 in the census) is not in this spec. Second plane (shapes/p0418_plane2.py): birational change q = (x-1)/(x-y); the first plane had a point of multiplicity 6 at (1, 1).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 22 honest, 1 with good reduction (D18).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 10f6f15c5fbfe366, data/chart_map.png 238f111067d04667, data/chart_meta.json 90d4e4aba56d9da8, data/conformal_data.js afa0d30142e11eae, data/curve_data.js 2016bb1e7f43bbcf. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
