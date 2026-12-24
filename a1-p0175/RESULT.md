# A1-p0175: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0175 of A1-p0175, stratum A1, tau [1, 3, 4, 0, 5, 3]. x: position of vertex 4 (frame of A1-p0175: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0175.json --h 0.06`; builder commit 614ee4162; spec sha256 34a6202ef840858f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 41792, E 125400, F 83600, chi -8, bad edges 0, components 1, links ok True; final mesh: V 76549, E 229671, F 153114, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 85 of 85 candidates equal | yes |
| M4 | equal where given | computed {'drop': 31, 'collision': 5, 'w_meets': 44, 'total': 80}; spec {'drop': 31, 'collision': 5, 'w_meets': 44, 'total': 80} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.87e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.28e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.60e-36; 18 vertex cycles, error 2.08e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -3.07e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.9476 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8693, median 3.7e-06, max 2.8e-05, over 1e-3: 0; x: n 8693, median 4.1e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 220526, median 3.6e-06, max 4.6e-05; x: n 220526, median 4.2e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.2e-05, 2.0e-05; max x 4.8e-05, 1.3e-04, 1.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8672; holes 0; 132 charts | yes |
| P1 | < 1e-30 | closing errors 1.59e-80, 2.67e-80, 2.96e-78, 2.34e-80, 8.47e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9191, disc off centre 0.9595, dynamical plane start 0.8355, off centre 0.9796 | **NO** |
| V2s start view | raw, no level | 1351 of 1352 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1570 of 1570 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.4e+00, over 1e-4: 1.66 %, over 1e-3: 0.67 %; cycle used for captures: max 5.9e-01, over 1e-4: 1.39 %, over 1e-3: 0.72 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1765117 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1713 conditioned points differ, 287 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1728 conditioned points differ, 272 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1696 conditioned points differ, 304 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1677 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 0 of 1697 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1677 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 3 of 1694 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1680 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 1 of 1696 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1701; G1s: 0 of 1701; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1701; G1s: 0 of 1701; left out: 27; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1668; G1s: 0 of 1668; left out: 28; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2021, 0 of 1959, 0 of 1956; conditioned 0 of 2021, 0 of 1966, 0 of 1960 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 29098 | 8.0e-06 | 5.8e-05 | 8.5e-01 | 57 |
| 0.02 to 0.05 | 16497 | 7.4e-06 | 6.8e-05 | 2.8e-03 | 0 |
| 0.05 to 0.1 | 20108 | 7.3e-06 | 7.4e-05 | 2.6e-04 | 0 |
| 0.1 to 0.3 | 68655 | 7.2e-06 | 9.7e-05 | 3.1e-04 | 0 |
| 0.3 to 99 | 85900 | 6.4e-06 | 4.7e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.3e-07, 5.7e-01, 9.9e-01; after the root step 1.8e-17, 5.7e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 41811 chart 25 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 66 smallest gap 4.5e-01; vertex 5015 chart 67 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 37 smallest gap 1.8e-01; vertex 51115 chart 103 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 134 smallest gap 4.1e-01; vertex 11319 chart 68 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 2.9e-01; vertex 9249 chart 119 settled 0 fails (iii) exact 34 GPU 32 CPU 34 time 61 smallest gap 6.0e-01; vertex 55811 chart 63 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 54 smallest gap 1.7e-01; vertex 33283 chart 61 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 73 smallest gap 5.0e-01; vertex 20260 chart 102 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 59 smallest gap 2.2e-01; vertex 2479 chart 72 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 36 smallest gap 2.9e-01.

## Places

Sheets 3. Punctures: drop 31, collision 5, w_meets 44, total 80. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 1+0i: [2, 1]; y = 0.318144+0i: [2, 1]; y = 2.60874+0i: [2, 1]; y = 0.0725561+0.202311i: [2, 1]; y = 0.0725561-0.202311i: [2, 1]; y = 0.847002+0.226429i: [2, 1]; y = 0.847002-0.226429i: [2, 1]; y = 0.655157+1.00464i: [2, 1]; y = 0.655157-1.00464i: [2, 1]; y = 3.97137+1.83032i: [2, 1]; y = 3.97137-1.83032i: [2, 1]; y = 1.49047+2.76532i: [2, 1]; y = 1.49047-2.76532i: [2, 1].

Shortest distinct translation lengths: 3.09268, 3.25688, 3.49991, 3.72091, 4.11080, 4.27026, 4.30109, 4.34207, 4.35581, 4.39667, 4.77268, 4.92519, 4.96841, 4.99680, 5.00280, 5.08646, 5.10559, 5.34506, 5.50102, 5.66684.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1622016 | 48a5ec53bcd45c92 |
| data/chart_map.png | 29680 | df96b5ef42493c5a |
| data/chart_meta.json | 52893 | 6d290ac41812625b |
| data/conformal_data.js | 57756 | 0b7733e3b468b9a7 |
| data/curve_data.js | 18592 | d243cb295e0e1eea |

Total 1.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 34, mono 5, metric 94, group 388, charts 23, page 1, browser 224, gate 82, gate31 93, gate35 92, gate41 90, gate42 93, gate43 93, gate-dyn 59. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 11 of 97 candidates admissible.

Puncture kinds: 31 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9191, disc off centre 0.9595, dynamical plane start 0.8355, off centre 0.9796; before: agreement: disc start 0.9191, disc off centre 0.9595, dynamical plane start 0.8355, off centre 0.9796.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 48a5ec53bcd45c92, data/chart_map.png df96b5ef42493c5a, data/chart_meta.json 6d290ac41812625b, data/conformal_data.js 0b7733e3b468b9a7, data/curve_data.js d243cb295e0e1eea. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
