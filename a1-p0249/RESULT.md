# A1-p0249: page for the genus 9 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0249 of A1-p0249, stratum A1, tau [1, 3, 4, 1, 5, 6, 3]. x: position of vertex 3 (frame of A1-p0249: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0249.json --h 0.06`; builder commit 97e5906f7; spec sha256 a1dfb9b2da4b010d. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 57682, E 173094, F 115396, chi -16, bad edges 0, components 1, links ok True; final mesh: V 124692, E 374124, F 249416, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 67 of 67 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 9, 'w_meets': 31, 'total': 60}; spec {'drop': 20, 'collision': 9, 'w_meets': 31, 'total': 60} | yes |
| U1 | < 1e-9 | 1.78e-14 (double), 2.00e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.27e-13; area 100.530964914874 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.46e-35; 32 vertex cycles, error 1.88e-34 | yes |
| U4 | < 1e-8; 0; -16 | area difference -1.65e-12; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.6799 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7860, median 3.7e-06, max 3.3e-05, over 1e-3: 0; x: n 7860, median 3.8e-06, max 7.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 325057, median 3.7e-06, max 4.3e-05; x: n 325057, median 3.9e-06, max 8.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 2.2e-05; max x 8.6e-04, 8.8e-04, 4.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8806; holes 0; 206 charts | yes |
| P1 | < 1e-30 | closing errors 8.66e-81, 9.36e-80, 7.49e-79, 6.17e-80, 7.06e-77; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9618, disc off centre 0.9302, dynamical plane start 1.0000, off centre 0.9553 | yes |
| V2s start view | raw, no level | 1553 of 1559 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1420 of 1426 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.6e+00, over 1e-4: 2.72 %, over 1e-3: 1.22 %; cycle used for captures: max 1.6e+00, over 1e-4: 2.77 %, over 1e-3: 1.16 % | repair list |
| V3 | < 1e-12 | largest relative F 9.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2726690 bytes | yes |
| G1 | 0 (seed 32) | 8 of 1668 conditioned points differ, 332 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 11 of 1676 conditioned points differ, 324 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1655 conditioned points differ, 345 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1626 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 11 of 1670 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1662 settled points differ (in double: 0); conditioned (G1) points left out: 35; G1 on this seed: 7 of 1697 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1639 settled points differ (in double: 1); conditioned (G1) points left out: 34; G1 on this seed: 7 of 1673 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1640; G1s: 0 of 1640; left out: 28; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1639; G1s: 0 of 1640; left out: 37; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1625; G1s: 0 of 1625; left out: 30; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1860, 0 of 1922, 0 of 1911; conditioned 0 of 1872, 0 of 1936, 0 of 1927 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22493 | 1.2e-05 | 7.2e-02 | 1.0e+00 | 322 |
| 0.02 to 0.05 | 14476 | 1.0e-05 | 7.1e-01 | 1.0e+00 | 431 |
| 0.05 to 0.1 | 14393 | 9.8e-06 | 7.1e-01 | 1.0e+00 | 347 |
| 0.1 to 0.3 | 68191 | 7.6e-06 | 1.9e-04 | 9.8e-01 | 129 |
| 0.3 to 99 | 205296 | 6.1e-06 | 4.6e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.4e-08, 6.2e-01, 9.9e-01; after the root step 1.9e-17, 6.2e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 101596 chart 77 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 5.7e-01; vertex 100352 chart 60 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 120 smallest gap 5.7e-01; vertex 73739 chart 89 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 7.2e-01; vertex 4311 chart 115 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 294 smallest gap 8.5e-02; vertex 50133 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 2.6e-01; vertex 10124 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 46 smallest gap 6.9e-01; vertex 21832 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 1.9e-01; vertex 26166 chart 14 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 7.1e-01; vertex 60712 chart 119 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 61 smallest gap 1.7e-01; vertex 117117 chart 113 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 2.5e-01; vertex 85729 chart 119 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 45 smallest gap 1.0e-01; vertex 107792 chart 188 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 144 smallest gap 5.0e-01; vertex 70288 chart 130 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 139 smallest gap 3.3e-01; vertex 69101 chart 30 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 380 smallest gap 5.8e-01; vertex 93501 chart 187 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 2.3e-01; vertex 85221 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 7.5e-01; vertex 768 chart 37 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 5.3e-01; vertex 100273 chart 57 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.4e-01; vertex 85729 chart 119 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 45 smallest gap 1.0e-01; vertex 109411 chart 155 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 7.3e-01; vertex 74539 chart 169 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 132 smallest gap 8.3e-01; vertex 18395 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 8.1e-01; vertex 94414 chart 37 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 146 smallest gap 5.6e-01; vertex 110870 chart 60 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 129 smallest gap 5.6e-01; vertex 92463 chart 46 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 3.6e-01; vertex 68361 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 2.2e-01; vertex 100833 chart 134 settled 0 fails (iii) exact 33 GPU 32 CPU 0 time 85 smallest gap 5.8e-01; vertex 68513 chart 154 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 33 smallest gap 8.2e-01; vertex 115655 chart 107 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 2.6e-01; vertex 8538 chart 42 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 1.5e-01; vertex 17490 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 8.1e-01; vertex 2085 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.1e-01; vertex 107135 chart 147 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 78 smallest gap 5.4e-01; vertex 92785 chart 49 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 162 smallest gap 7.1e-01; vertex 102048 chart 21 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 83 smallest gap 5.9e-01; vertex 9667 chart 112 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 5.4e-01; vertex 119264 chart 107 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 77 smallest gap 2.6e-01; vertex 19589 chart 41 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 3.1e-01; vertex 64 chart 89 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 143 smallest gap 7.1e-01; vertex 71685 chart 181 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.0e-01; vertex 58506 chart 16 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 2.5e-01; vertex 5194 chart 95 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 32 smallest gap 5.9e-01; vertex 109867 chart 124 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 2.6e-01; vertex 16699 chart 89 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 66 smallest gap 6.9e-01; vertex 6770 chart 164 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 1.0e-01; vertex 89225 chart 143 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 3.5e-01; vertex 23160 chart 90 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 1.7e-01; vertex 109411 chart 155 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 7.3e-01.

## Places

Sheets 5. Punctures: drop 20, collision 9, w_meets 31, total 60. 0/0 places: 14. Cycle types over the branch candidates that are not trivial: y = -6.43516+0i: [2, 1, 1, 1]; y = -1.90246+0i: [2, 1, 1, 1]; y = -0.520592+0i: [2, 1, 1, 1]; y = 0.37452+0i: [2, 1, 1, 1]; y = -0.963024+0.0448664i: [2, 1, 1, 1]; y = -0.963024-0.0448664i: [2, 1, 1, 1]; y = 0.365202+0.090106i: [2, 1, 1, 1]; y = 0.365202-0.090106i: [2, 1, 1, 1]; y = 0.82088+0.394507i: [2, 1, 1, 1]; y = 0.82088-0.394507i: [2, 1, 1, 1]; y = 0.592493+0.455861i: [2, 1, 1, 1]; y = 0.592493-0.455861i: [2, 1, 1, 1]; y = 0.374732+0.520758i: [2, 1, 1, 1]; y = 0.374732-0.520758i: [2, 1, 1, 1]; y = 0.922888+0.585828i: [2, 1, 1, 1]; y = 0.922888-0.585828i: [2, 1, 1, 1]; y = 0.909508+0.586337i: [2, 1, 1, 1]; y = 0.909508-0.586337i: [2, 1, 1, 1]; y = -0.499354+2.32537i: [2, 1, 1, 1]; y = -0.499354-2.32537i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1]; y = -1+0i: [3, 2]; y = inf: [3, 1, 1].

Shortest distinct translation lengths: 3.36779, 3.82514, 3.98692, 4.11902, 4.28790, 4.51694, 4.58898, 4.84176, 4.86021, 4.94184, 5.01166, 5.03452, 5.03757, 5.18124, 5.34237, 5.47788, 5.53409, 5.66147, 5.74346, 5.81710.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2531328 | 7017e6546d350bad |
| data/chart_map.png | 37636 | 6beaedad5abf2ff1 |
| data/chart_meta.json | 85346 | fb480fa7599cdf0b |
| data/conformal_data.js | 68506 | caf09cd2da820b98 |
| data/curve_data.js | 14998 | 1c465e7562a8cfeb |

Total 2.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 54, mono 5, metric 212, group 439, charts 39, page 1, browser 292, gate 121, gate31 129, gate35 119, gate41 133, gate42 125, gate43 121, gate-dyn 60. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.679921, 0.182184 of the disc, score 0.2253, 8 visible regions; 12 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9618, disc off centre 0.9302, dynamical plane start 0.9922, off centre 0.9553; before: agreement: disc start 0.9618, disc off centre 0.9302, dynamical plane start 1.0000, off centre 0.9553.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 7017e6546d350bad, data/chart_map.png 6beaedad5abf2ff1, data/chart_meta.json fb480fa7599cdf0b, data/conformal_data.js caf09cd2da820b98, data/curve_data.js 1c465e7562a8cfeb. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A1-p0249 close-up places 60 largest 2.7e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 124692 over 1e-3, largest 8.8e-04. Missed: G1 (8 of 1668, 11 of 1676, 4 of 1655). Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
