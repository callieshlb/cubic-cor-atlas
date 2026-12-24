# A1-p0190: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0190 of A1-p0190, stratum A1, tau [1, 3, 4, 5, 0, 1]. x: position of vertex 3 (frame of A1-p0190: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0190.json --h 0.06`; builder commit b18097e98; spec sha256 536ad23b71325243. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 74350, E 223086, F 148724, chi -12, bad edges 0, components 1, links ok True; final mesh: V 112705, E 338151, F 225434, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 88 of 88 candidates equal | yes |
| M4 | equal where given | computed {'drop': 27, 'collision': 6, 'w_meets': 45, 'total': 78}; spec {'drop': 27, 'collision': 6, 'w_meets': 45, 'total': 78} | yes |
| U1 | < 1e-9 | 6.24e-13 (double), 3.21e-39 (160 bits) | yes |
| U2 | < 1e-8 | -2.98e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.35e-35; 25 vertex cycles, error 1.64e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference 2.84e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.2712 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8001, median 3.8e-06, max 3.8e-05, over 1e-3: 0; x: n 8001, median 4.0e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 299289, median 3.8e-06, max 5.3e-05; x: n 299289, median 4.0e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 3.4e-05; max x 3.3e-05, 7.5e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8954; holes 0; 153 charts | yes |
| P1 | < 1e-30 | closing errors 2.86e-81, 5.78e-80, 2.28e-80, 2.27e-81, 1.56e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8836, disc off centre 0.9047, dynamical plane start 1.0000, off centre 0.9813 | **NO** |
| V2s start view | raw, no level | 1295 of 1300 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1394 of 1395 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.4e+01, over 1e-4: 3.10 %, over 1e-3: 1.22 %; cycle used for captures: max 7.4e+01, over 1e-4: 3.16 %, over 1e-3: 1.05 % | repair list |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2093097 bytes | yes |
| G1 | 0 (seed 32) | 8 of 1496 conditioned points differ, 504 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1470 conditioned points differ, 530 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1462 conditioned points differ, 538 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1437 settled points differ (in double: 0); conditioned (G1) points left out: 24; G1 on this seed: 8 of 1461 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1445 settled points differ (in double: 0); conditioned (G1) points left out: 24; G1 on this seed: 6 of 1469 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1443 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 2 of 1460 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1464; G1s: 0 of 1464; left out: 32; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1452; G1s: 0 of 1453; left out: 18; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1442; G1s: 1 of 1442; left out: 20; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1708, 0 of 1504, 0 of 239; conditioned 0 of 1732, 0 of 1526, 0 of 250 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 39667 | 7.1e-06 | 1.5e-04 | 6.2e-02 | 67 |
| 0.02 to 0.05 | 18386 | 7.6e-06 | 4.1e-04 | 2.1e-03 | 0 |
| 0.05 to 0.1 | 20491 | 8.7e-06 | 3.3e-04 | 1.1e-03 | 0 |
| 0.1 to 0.3 | 75294 | 9.1e-06 | 2.2e-04 | 3.3e-03 | 0 |
| 0.3 to 99 | 145183 | 6.6e-06 | 5.1e-05 | 3.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 6.1e-01, 8.7e-01; after the root step 2.7e-17, 6.1e-01, 8.7e-01.

G1, conditioned points that differ (all seeds): vertex 8171 chart 25 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 37 smallest gap 3.7e-01; vertex 76658 chart 6 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 149 smallest gap 5.0e-01; vertex 17552 chart 65 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 140 smallest gap 3.1e-01; vertex 109968 chart 16 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 33 smallest gap 1.7e-01; vertex 34474 chart 101 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.3e-02; vertex 73168 chart 7 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 34 time 73 smallest gap 4.1e-01; vertex 82225 chart 7 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 42 smallest gap 4.0e-01; vertex 108073 chart 86 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 34 smallest gap 3.9e-01; vertex 34795 chart 108 settled 0 fails (iii) exact 34 GPU 32 CPU 33 time 82 smallest gap 4.9e-02; vertex 96822 chart 89 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 23 smallest gap 1.5e-01; vertex 94101 chart 124 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.8e-01; vertex 107913 chart 103 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 226 smallest gap 3.0e-01; vertex 110738 chart 99 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 52 smallest gap 1.3e-01; vertex 88641 chart 3 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 85 smallest gap 3.6e-01; vertex 2825 chart 19 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 3.9e-03; vertex 95379 chart 5 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 19 smallest gap 2.1e-01; vertex 675 chart 57 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 251 smallest gap 7.3e-02; vertex 36244 chart 124 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 29 smallest gap 1.1e-01; vertex 109944 chart 11 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 37 smallest gap 1.0e-01; vertex 29529 chart 83 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 88 smallest gap 1.9e-01; vertex 90931 chart 19 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.8e-03; vertex 47646 chart 143 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 58 smallest gap 4.7e-01; vertex 15509 chart 56 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 60 smallest gap 3.1e-01; vertex 72121 chart 10 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 4.3e-01; vertex 39109 chart 128 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 6.4e-03; vertex 106733 chart 54 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 64 smallest gap 3.1e-01; vertex 16197 chart 35 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 31 smallest gap 2.6e-01; vertex 39109 chart 128 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 6.4e-03; vertex 15509 chart 56 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 60 smallest gap 3.1e-01; vertex 104509 chart 134 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 51 smallest gap 2.7e-01; vertex 106555 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 3.5e-01; vertex 107278 chart 150 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 76 smallest gap 7.0e-02; vertex 675 chart 57 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 251 smallest gap 7.3e-02.

## Places

Sheets 5. Punctures: drop 27, collision 6, w_meets 45, total 78. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = -3.48226+0i: [2, 1, 1, 1]; y = -1.60425+0i: [2, 1, 1, 1]; y = 0.502837+0i: [2, 1, 1, 1]; y = 0.576098+0i: [2, 1, 1, 1]; y = 1.11399+0i: [2, 1, 1, 1]; y = 1.11738+0i: [2, 1, 1, 1]; y = 2.25808+0i: [2, 1, 1, 1]; y = -0.871771+0.0113386i: [2, 1, 1, 1]; y = -0.871771-0.0113386i: [2, 1, 1, 1]; y = 1.55021+0.0761589i: [2, 1, 1, 1]; y = 1.55021-0.0761589i: [2, 1, 1, 1]; y = -1.36728+0.0946953i: [2, 1, 1, 1]; y = -1.36728-0.0946953i: [2, 1, 1, 1]; y = 0.45508+0.268003i: [2, 1, 1, 1]; y = 0.45508-0.268003i: [2, 1, 1, 1]; y = 0.467464+0.298516i: [2, 1, 1, 1]; y = 0.467464-0.298516i: [2, 1, 1, 1]; y = -1.64584+1.25049i: [2, 1, 1, 1]; y = -1.64584-1.25049i: [2, 1, 1, 1]; y = 0.546205+1.3715i: [2, 1, 1, 1]; y = 0.546205-1.3715i: [2, 1, 1, 1]; y = inf: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.74044, 3.87488, 3.97431, 4.01465, 4.01501, 4.59884, 4.61979, 4.67305, 4.95515, 4.98034, 5.06070, 5.08354, 5.14811, 5.24734, 5.26410, 5.27880, 5.33027, 5.39669, 5.40708, 5.46869.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1880064 | ab1d222d26e6b43c |
| data/chart_map.png | 79766 | 5423479efb27d242 |
| data/chart_meta.json | 64396 | 7770065cf00fcd06 |
| data/conformal_data.js | 66056 | 796bc1725f3cda4e |
| data/curve_data.js | 11283 | d570dec92cb351fc |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 54, mono 5, metric 55, group 353, charts 36, page 1, browser 1090, gate 103, gate31 107, gate35 105, gate41 102, gate42 98, gate43 97, gate-dyn 58. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier verified, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8836, disc off centre 0.9047, dynamical plane start 1.0000, off centre 0.9813; before: agreement: disc start 0.8836, disc off centre 0.9047, dynamical plane start 1.0000, off centre 0.9813.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ab1d222d26e6b43c, data/chart_map.png 5423479efb27d242, data/chart_meta.json 7770065cf00fcd06, data/conformal_data.js 796bc1725f3cda4e, data/curve_data.js d570dec92cb351fc. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
