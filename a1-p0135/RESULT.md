# A1-p0135: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V4; FAILED and shown: V2, G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

V4, read twice: check_page.py: same chart 199 of 200, so V4 FAILED as the checker reads it; the one point lies in the repair disc, where the page reads the copy 223, and the checker has no rule for copies. tools/v4_alt.py (the checker's reader plus the page's own rule for such discs, nothing else): 200 of 200, largest difference 1.2e-15. The wave lead allows the second reading for this page (2026-12-24, 10:05Z).

Member A1-p0135 of A1-p0135, stratum A1, tau [1, 2, 3, 4, 0]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0135: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0135.json --h 0.06`; builder commit e77b5364b; spec sha256 496a8a30f85ce4f7. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 63916, E 191784, F 127856, chi -12, bad edges 0, components 1, links ok True; final mesh: V 122365, E 367131, F 244754, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 95 of 95 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 0, 'w_meets': 58, 'total': 84}; spec {'drop': 26, 'collision': 0, 'w_meets': 58, 'total': 84} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 5.45e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.27e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.73e-32; 25 vertex cycles, error 3.66e-32 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.39e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.3607 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7988, median 3.6e-06, max 3.2e-05, over 1e-3: 0; x: n 7988, median 3.9e-06, max 8.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 324325, median 3.6e-06, max 4.1e-05; x: n 324325, median 3.9e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 2.5e-05; max x 3.0e-05, 4.6e-05, 8.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8851; holes 0; 222 charts | yes |
| P1 | < 1e-30 | closing errors 4.58e-79, 2.13e-77, 3.81e-78, 2.67e-78, 4.52e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9218, disc off centre 0.9124, dynamical plane start 0.6589, off centre 0.9952 | **NO** |
| V2s start view | raw, no level | 1388 of 1391 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1445 of 1448 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.1e+00, over 1e-4: 3.05 %, over 1e-3: 1.33 %; cycle used for captures: max 3.3e+00, over 1e-4: 3.38 %, over 1e-3: 1.27 % | repair list |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 199 of 200 | **NO** |
| D1 | <= 10e6 | 2975833 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1621 conditioned points differ, 379 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1689 conditioned points differ, 311 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1613 conditioned points differ, 387 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1624 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 1 of 1638 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1618 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1630 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1630 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 1 of 1636 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1608; G1s: 1 of 1608; left out: 13; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1679; G1s: 0 of 1679; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1600; G1s: 0 of 1600; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1479, 0 of 1716, 0 of 1941; conditioned 0 of 1496, 0 of 1723, 0 of 1948 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 32265 | 8.0e-06 | 1.7e-04 | 1.0e+00 | 69 |
| 0.02 to 0.05 | 20829 | 6.3e-06 | 1.0e+00 | 1.0e+00 | 770 |
| 0.05 to 0.1 | 25937 | 5.2e-06 | 1.0e+00 | 1.0e+00 | 542 |
| 0.1 to 0.3 | 99133 | 5.5e-06 | 2.4e-04 | 1.0e+00 | 539 |
| 0.3 to 99 | 145893 | 5.6e-06 | 4.7e-05 | 9.6e-01 | 291 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-07, 6.7e-01, 9.9e-01; after the root step 2.0e-17, 6.7e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 87348 chart 92 settled 1 fails () exact 0 GPU 36 CPU 0 time 600 smallest gap 4.0e-02; vertex 62940 chart 98 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 36 time 600 smallest gap 8.0e-03; vertex 112598 chart 98 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.9e-03; vertex 22792 chart 101 settled 0 fails (iii) exact 34 GPU 35 CPU 35 time 18 smallest gap 2.5e-01; vertex 4698 chart 3 settled 0 fails (iii, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 7.2e-02.

## Places

Sheets 4. Punctures: drop 26, collision 0, w_meets 58, total 84. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.613008+0i: [2, 1, 1]; y = -0.359494+0i: [2, 1, 1]; y = -0.246784+0i: [2, 1, 1]; y = 0.903224+0i: [2, 1, 1]; y = 1.78101+0i: [2, 1, 1]; y = 0.471668+0.242944i: [2, 1, 1]; y = 0.471668-0.242944i: [2, 1, 1]; y = -0.580044+0.248113i: [2, 1, 1]; y = -0.580044-0.248113i: [2, 1, 1]; y = 0.466859+0.257606i: [2, 1, 1]; y = 0.466859-0.257606i: [2, 1, 1]; y = 0.73911+0.403778i: [2, 1, 1]; y = 0.73911-0.403778i: [2, 1, 1]; y = -3.70004+1.60111i: [2, 1, 1]; y = -3.70004-1.60111i: [2, 1, 1]; y = 0.869979+1.77022i: [2, 1, 1]; y = 0.869979-1.77022i: [2, 1, 1]; y = inf: [2, 2].

Shortest distinct translation lengths: 3.29886, 3.85953, 4.09525, 4.12195, 4.18131, 4.47049, 4.60698, 4.63936, 4.84764, 4.88070, 4.89911, 5.07508, 5.09071, 5.13682, 5.15250, 5.30482, 5.46933, 5.50135, 5.56219, 5.58969.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2752512 | 207ec3fe0f73dcb4 |
| data/chart_map.png | 91223 | 997630eae2b75bb7 |
| data/chart_meta.json | 87631 | 2b7f9dd5a7aa5d47 |
| data/conformal_data.js | 67075 | 7f1125fc56e9f947 |
| data/curve_data.js | 13913 | 4f5efa9d81a8f2c2 |

Total 3.0 MB (limit 10 MB). Seconds per stage: spec 0, cover 49, mono 5, metric 52, group 356, charts 39, page 1, browser 343, gate 120, gate31 126, gate35 120, gate41 134, gate42 138, gate43 152, gate-dyn 92. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Genus RAW: census row of the site: tier verified, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9218, disc off centre 0.9124, dynamical plane start 0.6589, off centre 0.9952; before: agreement: disc start 0.9218, disc off centre 0.9124, dynamical plane start 0.6589, off centre 0.9952.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 207ec3fe0f73dcb4, data/chart_map.png 997630eae2b75bb7, data/chart_meta.json 2b7f9dd5a7aa5d47, data/conformal_data.js 7f1125fc56e9f947, data/curve_data.js 4f5efa9d81a8f2c2. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair of 2026-12-24 (REGISTRATION.md, Addenda 35, 39, 41, 44, 45)

In chart 0 the second formula loses x and y at one point (product infinity times 0): before the repair the map drawn there was wrong, by up to 0.87, within about 0.003 of the disk point 0.0844+0.0749i. Repair: a small disc (radius 0.025 in the chart) in which the page reads the first formula from a copy of the chart, number 223. The page's index.html contains the code that reads such discs ("c.alt ||", once); two charts have one. After the repair, read as drawn at 14641 points round the spot: largest error 1.2e-04.

V4: check_page.py: same chart 199 of 200, so V4 FAILED as the checker reads it; the one point lies in the repair disc, where the page reads the copy 223, and the checker has no rule for copies. tools/v4_alt.py (the checker's reader plus the page's own rule for such discs, nothing else): 200 of 200, largest difference 1.2e-15. sha256 of tools/v4_alt.py: 54356b31117a1614b0bdce7b7ff91b59b4bb987f9d8c02775fa7974b0b5820a9.
