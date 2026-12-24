# A1-p0156: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0156 of A1-p0156, stratum A1, tau [0, 3, 4, 2, 5, 3]. x: position of vertex 4 (frame of A1-p0156: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0156.json --h 0.06`; builder commit 005e6dfc0; spec sha256 0d9a736b40ab8bf1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 89605, E 268863, F 179242, chi -16, bad edges 0, components 1, links ok True; final mesh: V 140251, E 420801, F 280534, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 109 of 109 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 12, 'w_meets': 56, 'total': 96}; spec {'drop': 28, 'collision': 12, 'w_meets': 56, 'total': 96} | yes |
| U1 | < 1e-9 | 1.15e-14 (double), 2.30e-40 (160 bits) | yes |
| U2 | < 1e-8 | 8.53e-14; area 100.530964914873 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.84e-35; 34 vertex cycles, error 2.18e-34 | yes |
| U4 | < 1e-8; 0; -16 | area difference -8.13e-10; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.5121 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8122, median 3.8e-06, max 5.0e-05, over 1e-3: 0; x: n 8122, median 4.0e-06, max 1.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 382623, median 3.7e-06, max 5.7e-05; x: n 382623, median 4.0e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.2e-05, 2.9e-05; max x 3.8e-05, 1.2e-04, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8599; holes 0; 181 charts | yes |
| P1 | < 1e-30 | closing errors 2.95e-81, 1.75e-80, 1.3e-80, 3.45e-81, 2.08e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9285, disc off centre 0.9484, dynamical plane start 0.7361, off centre 1.0000 | **NO** |
| V2s start view | raw, no level | 1469 of 1473 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1586 of 1588 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.0e+00, over 1e-4: 1.88 %, over 1e-3: 1.11 %; cycle used for captures: max 1.0e+00, over 1e-4: 1.88 %, over 1e-3: 1.16 % | repair list |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2424468 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1879 conditioned points differ, 121 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1853 conditioned points differ, 147 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1828 conditioned points differ, 172 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1805 settled points differ (in double: 2); conditioned (G1) points left out: 36; G1 on this seed: 6 of 1841 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1826 settled points differ (in double: 4); conditioned (G1) points left out: 39; G1 on this seed: 7 of 1865 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1797 settled points differ (in double: 3); conditioned (G1) points left out: 46; G1 on this seed: 8 of 1843 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 6 of 1834; G1s: 6 of 1834; left out: 45; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1816; G1s: 2 of 1816; left out: 37; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1798; G1s: 3 of 1798; left out: 30; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 6 of 975, 0 of 2011; conditioned 0 of 2025, 36 of 1291, 0 of 2015 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 38475 | 1.0e-05 | 8.0e-04 | 1.0e+00 | 177 |
| 0.02 to 0.05 | 22043 | 1.0e-05 | 8.4e-04 | 1.0e+00 | 75 |
| 0.05 to 0.1 | 19815 | 9.8e-06 | 3.1e-04 | 5.5e-03 | 0 |
| 0.1 to 0.3 | 73859 | 8.3e-06 | 2.1e-04 | 3.9e-03 | 0 |
| 0.3 to 99 | 228124 | 6.1e-06 | 4.4e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.4e-07, 5.9e-01, 1.0e+00; after the root step 2.1e-17, 5.8e-01, 9.0e-01.

G1, conditioned points that differ (all seeds): vertex 139028 chart 8 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 31 smallest gap 1.3e-01; vertex 120350 chart 160 settled 1 fails () exact 32 GPU 35 CPU 32 time 28 smallest gap 3.9e-01; vertex 22611 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 63 smallest gap 2.5e-01; vertex 16064 chart 71 settled 1 fails () exact 32 GPU 34 CPU 32 time 32 smallest gap 9.0e-02; vertex 130229 chart 48 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 146 smallest gap 5.3e-02; vertex 89473 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 5.1e-09; vertex 89529 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 6.5e-10; vertex 89548 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 2.3e-10; vertex 94531 chart 32 settled 1 fails () exact 32 GPU 35 CPU 32 time 40 smallest gap 1.4e-01; vertex 127542 chart 142 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 3.8e-01; vertex 108022 chart 103 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 141 smallest gap 1.7e-02; vertex 89428 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 1.4e-08; vertex 139887 chart 26 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 48 smallest gap 2.2e-01; vertex 112319 chart 86 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 1.8e-01; vertex 89488 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 1.8e-09; vertex 15789 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 6.3e-01; vertex 9411 chart 48 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 99 smallest gap 5.8e-02; vertex 101322 chart 81 settled 0 fails (iii) exact 32 GPU 36 CPU 32 time 32 smallest gap 4.8e-01; vertex 89456 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 5.1e-09; vertex 89590 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 8.2e-11; vertex 89539 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 6.5e-10; vertex 89226 chart 34 settled 0 fails (v) exact 0 GPU 2 CPU 2 time 600 smallest gap 6.9e-06; vertex 89200 chart 34 settled 1 fails () exact 2 GPU 3 CPU 3 time 600 smallest gap 1.9e-05; vertex 89591 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 8.2e-11; vertex 129525 chart 99 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 62 smallest gap 2.3e-01; vertex 109529 chart 53 settled 0 fails (iii) exact 32 GPU 36 CPU 36 time 64 smallest gap 7.3e-02; vertex 62451 chart 100 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 241 smallest gap 3.3e-01; vertex 89347 chart 85 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 3.1e-07; vertex 89440 chart 85 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 1.4e-08; vertex 8831 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 51 smallest gap 1.2e-01; vertex 89326 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 3.1e-07; vertex 120011 chart 46 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 36 smallest gap 2.5e-01; vertex 3351 chart 134 settled 0 fails (iii) exact 32 GPU 35 CPU 33 time 78 smallest gap 4.5e-01; vertex 89500 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 1.8e-09; vertex 97224 chart 125 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 74 smallest gap 5.2e-02; vertex 89258 chart 34 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 2.5e-06; vertex 110079 chart 176 settled 0 fails (iii, iv) exact 32 GPU 36 CPU 34 time 211 smallest gap 1.2e-01; vertex 2987 chart 15 settled 0 fails (iii, v) exact 0 GPU 35 CPU 35 time 600 smallest gap 3.9e-01; vertex 26419 chart 30 settled 0 fails (iii) exact 32 GPU 36 CPU 32 time 28 smallest gap 5.9e-01; vertex 89484 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 1.8e-09; vertex 113139 chart 80 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 41 smallest gap 2.6e-01; vertex 89592 chart 34 settled 1 fails () exact 2 GPU 35 CPU 35 time 600 smallest gap 8.2e-11.

## Places

Sheets 5. Punctures: drop 28, collision 12, w_meets 56, total 96. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1]; y = -8.70497+0i: [2, 1, 1, 1]; y = -1.33531+0i: [2, 1, 1, 1]; y = 0.111668+0i: [2, 1, 1, 1]; y = 0.275176+0i: [2, 1, 1, 1]; y = 1.36724+0i: [2, 1, 1, 1]; y = 5.18715+0i: [2, 1, 1, 1]; y = 0.0664335+0.130186i: [2, 1, 1, 1]; y = 0.0664335-0.130186i: [2, 1, 1, 1]; y = 1.18589+0.341388i: [2, 1, 1, 1]; y = 1.18589-0.341388i: [2, 1, 1, 1]; y = 1.06467+0.359111i: [2, 1, 1, 1]; y = 1.06467-0.359111i: [2, 1, 1, 1]; y = 0.591797+0.449928i: [2, 1, 1, 1]; y = 0.591797-0.449928i: [2, 1, 1, 1]; y = 0.98247+0.451106i: [2, 1, 1, 1]; y = 0.98247-0.451106i: [2, 1, 1, 1]; y = 0.855171+0.76308i: [2, 1, 1, 1]; y = 0.855171-0.76308i: [2, 1, 1, 1]; y = -0.786954+0.794733i: [2, 1, 1, 1]; y = -0.786954-0.794733i: [2, 1, 1, 1]; y = 0.0900449+3.00798i: [2, 1, 1, 1]; y = 0.0900449-3.00798i: [2, 1, 1, 1]; y = inf: [2, 2, 1].

Shortest distinct translation lengths: 2.92166, 4.28592, 4.36686, 4.38055, 4.52855, 4.66195, 4.70544, 4.71733, 4.90225, 4.95026, 4.98608, 4.99982, 5.62613, 5.69967, 5.73450, 5.75062, 5.76749, 5.84332, 5.85752, 5.87185.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2224128 | c818ff5d7c27585e |
| data/chart_map.png | 36442 | 2d33f48f9e6d7149 |
| data/chart_meta.json | 78914 | 7ef1221b529ac927 |
| data/conformal_data.js | 82634 | da93cc993d31ef34 |
| data/curve_data.js | 13026 | 6b5e6118d6c7ba94 |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 80, mono 9, metric 152, group 377, charts 39, page 1, browser 398, gate 271, gate31 604, gate35 122, gate41 127, gate42 116, gate43 118, gate-dyn 88. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9285, disc off centre 0.9484, dynamical plane start 0.7361, off centre 1.0000; before: agreement: disc start 0.9285, disc off centre 0.9484, dynamical plane start 0.7361, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c818ff5d7c27585e, data/chart_map.png 2d33f48f9e6d7149, data/chart_meta.json 7ef1221b529ac927, data/conformal_data.js da93cc993d31ef34, data/curve_data.js 6b5e6118d6c7ba94. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
