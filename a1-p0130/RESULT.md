# A1-p0130: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0130 of A1-p0130, stratum A1, tau [0, 1, 3, 4, 2]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0130: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0130.json --h 0.06`; builder commit ae8a1e324; spec sha256 f1c9bf567e48a64b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 74164, E 222528, F 148352, chi -12, bad edges 0, components 1, links ok True; final mesh: V 136067, E 408237, F 272158, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 111 of 111 candidates equal | yes |
| M4 | equal where given | computed {'drop': 32, 'collision': 0, 'w_meets': 68, 'total': 100}; spec {'drop': 32, 'collision': 0, 'w_meets': 68, 'total': 100} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 4.88e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.68e-34; 24 vertex cycles, error 9.65e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.36e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1718 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7671, median 3.6e-06, max 3.2e-05, over 1e-3: 0; x: n 7671, median 3.8e-06, max 5.8e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 345909, median 3.6e-06, max 7.3e-05; x: n 345909, median 3.8e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.7e-05, 3.5e-05; max x 1.3e-05, 4.8e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8960; holes 0; 275 charts | yes |
| P1 | < 1e-30 | closing errors 1.23e-78, 3.17e-78, 1.28e-78, 6.63e-80, 2.94e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9978, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1767 of 1767 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1741 of 1741 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.8e+01, over 1e-4: 4.77 %, over 1e-3: 2.16 %; cycle used for captures: max 1.8e+01, over 1e-4: 4.77 %, over 1e-3: 2.27 % | repair list |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3601768 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1950 conditioned points differ, 50 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1948 conditioned points differ, 52 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 1 of 1948 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1937 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 2 of 1951 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1939 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1950 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1943; G1s: 0 of 1943; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1937; G1s: 0 of 1937; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1944; G1s: 0 of 1944; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2015, 0 of 2024, 0 of 2024; conditioned 0 of 2016, 0 of 2024, 0 of 2024 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 38149 | 9.5e-06 | 9.0e-05 | 7.1e-01 | 160 |
| 0.02 to 0.05 | 19247 | 7.5e-06 | 7.1e-01 | 7.2e-01 | 645 |
| 0.05 to 0.1 | 27414 | 5.0e-06 | 7.1e-01 | 8.7e-01 | 646 |
| 0.1 to 0.3 | 113893 | 4.7e-06 | 1.3e-04 | 9.9e-01 | 826 |
| 0.3 to 99 | 146908 | 5.6e-06 | 6.4e-05 | 1.0e+00 | 575 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.0e-08, 7.4e-01, 9.9e-01; after the root step 1.4e-17, 7.4e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 85858 chart 148 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 28 smallest gap 2.1e-01; vertex 89743 chart 108 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 80 smallest gap 3.0e-01; vertex 113431 chart 212 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 3.8e-01; vertex 111561 chart 269 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 46 smallest gap 4.3e-01; vertex 982 chart 23 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 22 smallest gap 3.4e-01; vertex 44342 chart 254 settled 0 fails (iii) exact 33 GPU 35 CPU 35 time 49 smallest gap 2.4e-01.

## Places

Sheets 4. Punctures: drop 32, collision 0, w_meets 68, total 100. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.952724+0i: [2, 1, 1]; y = -0.186957+0i: [2, 1, 1]; y = 0.184695+0i: [2, 1, 1]; y = 0.815305+0i: [2, 1, 1]; y = 1.18696+0i: [2, 1, 1]; y = 1.95272+0i: [2, 1, 1]; y = 0.247364+0.265347i: [2, 1, 1]; y = 0.247364-0.265347i: [2, 1, 1]; y = 0.752636+0.265347i: [2, 1, 1]; y = 0.752636-0.265347i: [2, 1, 1]; y = 0.5+0.274315i: [2, 1, 1]; y = 0.5-0.274315i: [2, 1, 1]; y = 0.5+0.394239i: [2, 1, 1]; y = 0.5-0.394239i: [2, 1, 1]; y = -0.516372+0.70849i: [2, 1, 1]; y = -0.516372-0.70849i: [2, 1, 1]; y = 1.51637+0.70849i: [2, 1, 1]; y = 1.51637-0.70849i: [2, 1, 1]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 4.02557, 4.67144, 4.75918, 4.97337, 5.17575, 5.17656, 5.20424, 5.24103, 5.24234, 5.36082, 5.47052, 5.53015, 5.54260, 5.61288, 5.84133, 5.92521, 5.94201, 5.97099, 5.98537, 5.99434.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3416064 | 3d63267b793c7bef |
| data/chart_map.png | 42650 | 8f4c69efedb0321b |
| data/chart_meta.json | 103609 | 0be7e6fd19d5128d |
| data/conformal_data.js | 74282 | edb6c17e11cecda5 |
| data/curve_data.js | 19939 | c33d692fd2f7de08 |
| data/display.js | 926 | 979d34189e54a6bf |

Total 3.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 73, mono 6, metric 175, group 475, charts 34, page 1, browser 295, gate 123, gate31 124, gate35 118, gate41 133, gate42 141, gate43 130, gate-dyn 104. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Genus RAW: census row of the site: tier verified, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9978, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9978, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 3d63267b793c7bef, data/chart_map.png 8f4c69efedb0321b, data/chart_meta.json 0be7e6fd19d5128d, data/conformal_data.js edb6c17e11cecda5, data/curve_data.js c33d692fd2f7de08. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
