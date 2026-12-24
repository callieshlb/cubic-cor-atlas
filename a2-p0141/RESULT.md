# A2-p0141: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0141 of A2-p0141, stratum A2, tau [2, 3, 3, 4, 5, 6, 5]. x: position of vertex 3 (P-frame of A2-p0141: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: T = parameter of the pair {4, 6}: x_4 = (1 + T + T^2)/T^2, x_6 = 1 + T + T^2 (same frame).

Command: `python3 builder/build.py specs/A2-p0141.json --h 0.06`; builder commit 009b74d74; spec sha256 1c466e43fc491c2b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 60822, E 182496, F 121664, chi -10, bad edges 0, components 1, links ok True; final mesh: V 115375, E 346155, F 230770, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 31, 'collision': 9, 'w_meets': 38, 'total': 78}; spec {'drop': 31, 'collision': 9, 'w_meets': 38, 'total': 78} | yes |
| U1 | < 1e-9 | 7.27e-13 (double), 1.15e-38 (160 bits) | yes |
| U2 | < 1e-8 | 1.85e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.07e-36; 21 vertex cycles, error 1.92e-33 | yes |
| U4 | < 1e-8; 0; -10 | area difference -8.95e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.1275 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7774, median 3.7e-06, max 6.3e-05, over 1e-3: 0; x: n 7774, median 3.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 300727, median 3.7e-06, max 1.0e-04; x: n 300727, median 3.9e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.7e-05, 4.9e-05; max x 1.9e-05, 4.4e-05, 1.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8994; holes 0; 345 charts | yes |
| P1 | < 1e-30 | closing errors 2.73e-79, 1.25e-79, 4.4e-77, 1.78e-80, 3.76e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9950, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1794 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 8.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4539401 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1996 settled points differ (in double: 1); conditioned (G1) points left out: 0; G1 on this seed: 3 of 1996 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 4 of 1993 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 7 of 1995 settled points differ (in double: 1); conditioned (G1) points left out: 2; G1 on this seed: 7 of 1997 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 5 of 1996; G1s: 5 of 1996; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 7 of 1995; G1s: 7 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1993; G1s: 1 of 1993; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1568, 0 of 2025, 0 of 432; conditioned 0 of 2022, 0 of 2025, 5 of 487 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24934 | 4.0e-06 | 1.7e-04 | 9.6e-01 | 212 |
| 0.02 to 0.05 | 15942 | 4.3e-06 | 7.1e-01 | 9.8e-01 | 1021 |
| 0.05 to 0.1 | 21355 | 4.9e-06 | 7.1e-01 | 1.0e+00 | 699 |
| 0.1 to 0.3 | 107818 | 5.5e-06 | 1.5e-04 | 9.9e-01 | 692 |
| 0.3 to 99 | 130436 | 5.3e-06 | 2.2e-03 | 1.1e-01 | 384 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.1e-08, 7.7e-01, 9.7e-01; after the root step 1.3e-17, 7.5e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 98917 chart 331 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 100921 chart 347 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 26650 chart 331 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 98288 chart 10 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 108503 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 78386 chart 347 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 104958 chart 10 settled 1 fails () exact 23 GPU 0 CPU 23 time 600 smallest gap nan; vertex 62311 chart 347 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 64835 chart 10 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 44248 chart 49 settled 1 fails () exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 88355 chart 10 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 26608 chart 331 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 43343 chart 65 settled 1 fails () exact 0 GPU 15 CPU 0 time 600 smallest gap nan; vertex 99075 chart 10 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 100845 chart 331 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 62349 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 13990 chart 331 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 70424 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 44511 chart 81 settled 1 fails () exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 62326 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 78387 chart 347 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 93446 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 94724 chart 10 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 108530 chart 346 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 102257 chart 10 settled 1 fails () exact 2 GPU 1 CPU 2 time 600 smallest gap nan; vertex 43165 chart 32 settled 1 fails () exact 0 GPU 9 CPU 0 time 600 smallest gap nan; vertex 43343 chart 65 settled 1 fails () exact 0 GPU 15 CPU 0 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 31, collision 9, w_meets 38, total 78. 0/0 places: 21. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1, 1, 1, 1]; y = -1.79971+0i: [2, 1, 1, 1, 1]; y = -0.675834+0i: [2, 1, 1, 1, 1]; y = -0.367904+0i: [2, 1, 1, 1, 1]; y = -0.57796+0.135972i: [2, 1, 1, 1, 1]; y = -0.57796-0.135972i: [2, 1, 1, 1, 1]; y = -0.292554+0.255236i: [2, 1, 1, 1, 1]; y = -0.292554-0.255236i: [2, 1, 1, 1, 1]; y = -2.36673+0.266324i: [2, 1, 1, 1, 1]; y = -2.36673-0.266324i: [2, 1, 1, 1, 1]; y = -0.745643+0.549029i: [2, 1, 1, 1, 1]; y = -0.745643-0.549029i: [2, 1, 1, 1, 1]; y = -0.285577+0.555397i: [2, 1, 1, 1, 1]; y = -0.285577-0.555397i: [2, 1, 1, 1, 1]; y = 1.20243+0.908514i: [2, 1, 1, 1, 1]; y = 1.20243-0.908514i: [2, 1, 1, 1, 1]; y = 1.36275+1.09243i: [2, 1, 1, 1, 1]; y = 1.36275-1.09243i: [2, 1, 1, 1, 1]; y = -1+0i: [2, 1, 1, 1, 1]; y = inf: [2, 2, 2].

Shortest distinct translation lengths: 3.47576, 3.87395, 3.89942, 4.01418, 4.06707, 4.09928, 4.41716, 4.44900, 4.48915, 4.92240, 5.16327, 5.16747, 5.58810, 5.59140, 5.60299, 5.61440, 5.62314, 5.63360, 5.64624, 5.65861.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4276224 | b64e8b3f34afaa49 |
| data/chart_map.png | 105922 | 81dea2942f58e0cb |
| data/chart_meta.json | 124735 | e20c141eac705eb1 |
| data/conformal_data.js | 65932 | be2b7925b3d6267b |
| data/curve_data.js | 33571 | f8cb3d3cfb3cdf98 |

Total 4.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 68, mono 11, metric 225, group 430, charts 52, page 1, browser 1943, gate 284, gate31 333, gate35 325, gate41 304, gate42 274, gate43 238, gate-dyn 92. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: census row of the site: tier raw, verifier: CONFIRMED-WEAK. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.168188, 0.291310 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 18 honest, 13 with good reduction (D7, D13, D14, D15, D16, D17, D18, D19, D20, D21, D22, D23, D24).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9950, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9950, disc off centre 0.9939, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b64e8b3f34afaa49, data/chart_map.png 81dea2942f58e0cb, data/chart_meta.json e20c141eac705eb1, data/conformal_data.js be2b7925b3d6267b, data/curve_data.js f8cb3d3cfb3cdf98. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
