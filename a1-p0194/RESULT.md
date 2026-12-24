# A1-p0194: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0194 of A1-p0194, stratum A1, tau [1, 3, 4, 5, 1, 0]. x: position of vertex 4 (frame of A1-p0194: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0194.json --h 0.06`; builder commit ae8a1e324; spec sha256 833b9cedc06333b5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 46638, E 139950, F 93300, chi -12, bad edges 0, components 1, links ok True; final mesh: V 101623, E 304905, F 203270, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 88 of 88 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 6, 'w_meets': 44, 'total': 76}; spec {'drop': 26, 'collision': 6, 'w_meets': 44, 'total': 76} | yes |
| U1 | < 1e-9 | 3.91e-14 (double), 2.06e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.99e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.24e-35; 26 vertex cycles, error 7.68e-34 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.25e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.6798 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8170, median 3.6e-06, max 3.3e-05, over 1e-3: 0; x: n 8170, median 3.9e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 275607, median 3.6e-06, max 4.7e-05; x: n 275607, median 3.9e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 3.1e-05; max x 1.8e-05, 4.6e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8858; holes 0; 177 charts | yes |
| P1 | < 1e-30 | closing errors 4.57e-80, 7.56e-81, 1.95e-80, 1.06e-80, 5.41e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8975, disc off centre 0.7794, dynamical plane start 0.9987, off centre 0.3494 | **NO** |
| V2s start view | raw, no level | 1339 of 1341 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1162 of 1166 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.7e-03, over 1e-4: 0.61 %, over 1e-3: 0.17 %; cycle used for captures: max 4.1e-03, over 1e-4: 0.72 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 2.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2350311 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1507 conditioned points differ, 493 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1536 conditioned points differ, 464 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1515 conditioned points differ, 485 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1493 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 2 of 1515 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1518 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 4 of 1535 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1499 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 4 of 1515 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1480; G1s: 0 of 1482; left out: 27; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1509; G1s: 0 of 1510; left out: 27; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1508; G1s: 0 of 1508; left out: 7; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 943, 0 of 1989, 0 of 1086; conditioned 0 of 953, 0 of 1997, 0 of 1108 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26654 | 1.0e-05 | 1.7e-02 | 1.0e+00 | 301 |
| 0.02 to 0.05 | 15540 | 1.0e-05 | 6.9e-03 | 8.5e-01 | 84 |
| 0.05 to 0.1 | 16410 | 1.0e-05 | 1.8e-04 | 9.5e-01 | 19 |
| 0.1 to 0.3 | 68803 | 8.3e-06 | 1.2e-04 | 3.7e-04 | 0 |
| 0.3 to 99 | 147952 | 6.3e-06 | 4.5e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.3e-08, 9.7e-01, 1.0e+00; after the root step 1.6e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 66041 chart 157 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 264 smallest gap 2.8e-02; vertex 2953 chart 59 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.3e-03; vertex 42793 chart 84 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 9.5e-02; vertex 99992 chart 80 settled 0 fails (iii) exact 35 GPU 33 CPU 33 time 41 smallest gap 2.3e-01; vertex 20353 chart 41 settled 0 fails (iii) exact 33 GPU 35 CPU 33 time 27 smallest gap 1.3e-02; vertex 11234 chart 43 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 85 smallest gap 5.4e-02; vertex 60146 chart 48 settled 0 fails (iii, iv) exact 34 GPU 35 CPU 35 time 63 smallest gap 1.7e-01; vertex 15295 chart 38 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.4e-02; vertex 12823 chart 10 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 129 smallest gap 3.6e-01; vertex 31495 chart 13 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.9e-03; vertex 31213 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.0e-02; vertex 39852 chart 84 settled 0 fails (iii) exact 35 GPU 32 CPU 34 time 34 smallest gap 9.7e-02; vertex 31213 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.0e-02; vertex 42991 chart 163 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 9.6e-02; vertex 82058 chart 146 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 149 smallest gap 8.5e-02; vertex 55615 chart 123 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 340 smallest gap 2.0e-02; vertex 14611 chart 59 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 3.5e-04; vertex 66041 chart 157 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 264 smallest gap 2.8e-02.

## Places

Sheets 3. Punctures: drop 26, collision 6, w_meets 44, total 76. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -1.71603+0i: [2, 1]; y = 0.463956+0i: [2, 1]; y = 0.619314+0i: [2, 1]; y = 0.767045+0i: [2, 1]; y = 2.037+0i: [2, 1]; y = 0.863743+0.0976754i: [2, 1]; y = 0.863743-0.0976754i: [2, 1]; y = 0.175363+0.249251i: [2, 1]; y = 0.175363-0.249251i: [2, 1]; y = 0.510228+0.412502i: [2, 1]; y = 0.510228-0.412502i: [2, 1]; y = 0.0857442+1.00804i: [2, 1]; y = 0.0857442-1.00804i: [2, 1]; y = -0.128127+1.75872i: [2, 1]; y = -0.128127-1.75872i: [2, 1]; y = inf: [3].

Shortest distinct translation lengths: 3.14044, 3.27972, 3.29456, 3.65120, 3.98537, 4.02868, 4.15473, 4.32195, 4.47780, 4.76831, 4.88807, 5.03422, 5.22688, 5.32139, 5.32497, 5.38494, 5.47047, 5.47085, 5.48663, 5.58704.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2174976 | 0fe58006cb9042ac |
| data/chart_map.png | 33774 | 13ed771e86909aff |
| data/chart_meta.json | 74538 | 02e850f062f48357 |
| data/conformal_data.js | 64659 | df4092d343578f8b |
| data/curve_data.js | 9716 | ec4dcd9c8b6e482b |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 34, mono 4, metric 36, group 378, charts 31, page 1, browser 344, gate 108, gate31 104, gate35 104, gate41 111, gate42 108, gate43 100, gate-dyn 64. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus: census (RAW), record 2d131385 (F:A=7, F:B=n/f, G:A=7, G:B=n/f (G = F)); one session, not checked independently. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8975, disc off centre 0.7794, dynamical plane start 0.9987, off centre 0.3494; before: agreement: disc start 0.8975, disc off centre 0.7794, dynamical plane start 0.9987, off centre 0.3494.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0fe58006cb9042ac, data/chart_map.png 13ed771e86909aff, data/chart_meta.json 02e850f062f48357, data/conformal_data.js df4092d343578f8b, data/curve_data.js ec4dcd9c8b6e482b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
