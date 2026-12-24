# A1-p0151: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0151 of A1-p0151, stratum A1, tau [0, 3, 4, 1, 5, 3]. x: position of vertex 3 (frame of A1-p0151: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0151.json --h 0.06`; builder commit cd1fbf836; spec sha256 bca2396bc8874ff3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 55980, E 167964, F 111976, chi -8, bad edges 0, components 1, links ok True; final mesh: V 81324, E 243996, F 162664, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 70 of 70 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 7, 'w_meets': 36, 'total': 64}; spec {'drop': 21, 'collision': 7, 'w_meets': 36, 'total': 64} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 5.20e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.28e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.65e-37; 17 vertex cycles, error 2.25e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference 1.10e-10; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.5035 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8175, median 4.1e-06, max 1.3e-04, over 1e-3: 0; x: n 8175, median 4.2e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 222374, median 4.1e-06, max 1.4e-04; x: n 222374, median 4.1e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.0e-05, 3.7e-05, 7.1e-05; max x 7.2e-05, 1.8e-04, 2.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8738; holes 0; 103 charts | yes |
| P1 | < 1e-30 | closing errors 2.73e-80, 3.84e-81, 2.74e-81, 4.99e-80, 4.84e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9861, disc off centre 0.9911, dynamical plane start 1.0000, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1690 of 1690 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1742 of 1744 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.6e-04, over 1e-4: 0.33 %, over 1e-3: 0.00 %; cycle used for captures: max 3.8e-04, over 1e-4: 0.28 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1388152 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1875 conditioned points differ, 125 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1874 conditioned points differ, 126 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 3 of 1880 conditioned points differ, 120 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1858 settled points differ (in double: 0); conditioned (G1) points left out: 22; G1 on this seed: 1 of 1880 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1866 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 0 of 1885 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1876 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 0 of 1897 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1849; G1s: 0 of 1849; left out: 26; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1856; G1s: 0 of 1856; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1851; G1s: 0 of 1851; left out: 29; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2007, 0 of 1989, 0 of 1963; conditioned 0 of 2012, 0 of 1993, 2 of 1980 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26731 | 7.1e-06 | 5.6e-03 | 1.0e+00 | 220 |
| 0.02 to 0.05 | 15167 | 7.1e-06 | 7.4e-03 | 8.4e-01 | 137 |
| 0.05 to 0.1 | 14661 | 8.7e-06 | 2.8e-04 | 8.2e-04 | 0 |
| 0.1 to 0.3 | 67453 | 6.9e-06 | 2.2e-04 | 6.8e-04 | 0 |
| 0.3 to 99 | 98148 | 6.8e-06 | 6.0e-05 | 3.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.6e-07, 8.8e-01, 1.0e+00; after the root step 2.0e-17, 8.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 8899 chart 12 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 102 smallest gap 4.8e-01; vertex 80144 chart 71 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 346 smallest gap 3.6e-01; vertex 80264 chart 84 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 23 smallest gap 2.6e-01; vertex 31568 chart 72 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 66 smallest gap 3.9e-01; vertex 44890 chart 49 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 46 smallest gap 6.3e-01; vertex 61351 chart 6 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 154 smallest gap 6.6e-01; vertex 80144 chart 71 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 346 smallest gap 3.6e-01.

## Places

Sheets 5. Punctures: drop 21, collision 7, w_meets 36, total 64. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -8.68187+0i: [2, 1, 1, 1]; y = -0.178595+0i: [2, 1, 1, 1]; y = 0.101303+0i: [2, 1, 1, 1]; y = 0.139661+0i: [2, 1, 1, 1]; y = 0.591466+0i: [2, 1, 1, 1]; y = 1.52408+0.0711538i: [2, 1, 1, 1]; y = 1.52408-0.0711538i: [2, 1, 1, 1]; y = 0.269671+0.073161i: [2, 1, 1, 1]; y = 0.269671-0.073161i: [2, 1, 1, 1]; y = 0.868583+0.19886i: [2, 1, 1, 1]; y = 0.868583-0.19886i: [2, 1, 1, 1]; y = 0.694877+0.489998i: [2, 1, 1, 1]; y = 0.694877-0.489998i: [2, 1, 1, 1]; y = -1.54319+1.14558i: [2, 1, 1, 1]; y = -1.54319-1.14558i: [2, 1, 1, 1]; y = 1+0i: [2, 2, 1].

Shortest distinct translation lengths: 3.04399, 3.87639, 4.01504, 4.16270, 4.27949, 4.29212, 4.33301, 4.40458, 4.50826, 4.52255, 4.69961, 4.83168, 4.97756, 5.17477, 5.19294, 5.22667, 5.22885, 5.30781, 5.36162, 5.50962.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1265664 | 22a0d999cbc599a2 |
| data/chart_map.png | 28499 | 269b848957a2f440 |
| data/chart_meta.json | 41784 | 740b5200dbd42c81 |
| data/conformal_data.js | 50227 | 587255cf9dbb32a7 |
| data/curve_data.js | 21394 | 7cace0c4a06cb97d |

Total 1.4 MB (limit 10 MB). Seconds per stage: spec 0, cover 46, mono 5, metric 85, group 435, charts 21, page 1, browser 236, gate 91, gate31 87, gate35 101, gate41 105, gate42 104, gate43 100, gate-dyn 57. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 11 of 97 candidates admissible.

Puncture kinds: 21 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9861, disc off centre 0.9911, dynamical plane start 1.0000, off centre 0.9996; before: agreement: disc start 0.9861, disc off centre 0.9911, dynamical plane start 1.0000, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 22a0d999cbc599a2, data/chart_map.png 269b848957a2f440, data/chart_meta.json 740b5200dbd42c81, data/conformal_data.js 587255cf9dbb32a7, data/curve_data.js 7cace0c4a06cb97d. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
