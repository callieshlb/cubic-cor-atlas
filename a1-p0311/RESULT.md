# A1-p0311: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0311 of A1-p0311, stratum A1, tau [3, 4, 5, 0, 4, 6, 5]. x: x = x4 = position of vertex 4 (frame of A1-p0311: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0311.json --h 0.06`; builder commit 614ee4162; spec sha256 2fc04ec1de5ddae3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 20329, E 60993, F 40662, chi -2, bad edges 0, components 1, links ok True; final mesh: V 33608, E 100830, F 67220, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 40 of 40 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 13, 'w_meets': 17, 'total': 40}; spec {'drop': 10, 'collision': 13, 'w_meets': 17, 'total': 40} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 6.37e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.55e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.39e-37; 6 vertex cycles, error 1.01e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -1.38e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.4143 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8678, median 4.7e-06, max 9.1e-05, over 1e-3: 0; x: n 8678, median 5.2e-06, max 2.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 96493, median 4.7e-06, max 1.6e-04; x: n 96493, median 5.2e-06, max 2.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.2e-05, 6.2e-05; max x 8.7e-05, 1.5e-04, 2.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8164; holes 0; 26 charts | yes |
| P1 | < 1e-30 | closing errors 1.13e-80, 2.2e-79, 2.3e-79, 4.81e-81, 2.13e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9213, disc off centre 0.9196, dynamical plane start 1.0000, off centre 0.9948 | yes |
| V2s start view | raw, no level | 1428 of 1443 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1423 of 1430 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 5.0e+00, over 1e-4: 1.22 %, over 1e-3: 0.33 %; cycle used for captures: max 6.5e+00, over 1e-4: 1.11 %, over 1e-3: 0.28 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 371975 bytes | yes |
| G1 | 0 (seed 32) | 14 of 1623 conditioned points differ, 377 unconditioned; page data read in double: 12 | **NO** |
| G1 seed 31 | 0 (seed 31) | 12 of 1599 conditioned points differ, 401 unconditioned; page data read in double: 12 | **NO** |
| G1 seed 35 | 0 (seed 35) | 16 of 1588 conditioned points differ, 412 unconditioned; page data read in double: 7 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1569 settled points differ (in double: 0); conditioned (G1) points left out: 59; G1 on this seed: 16 of 1628 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1568 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 10 of 1608 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1567 settled points differ (in double: 0); conditioned (G1) points left out: 43; G1 on this seed: 11 of 1610 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1578; G1s: 0 of 1579; left out: 45; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1554; G1s: 0 of 1556; left out: 45; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1549; G1s: 0 of 1549; left out: 39; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 37, 0 of 1915, 0 of 157; conditioned 0 of 38, 0 of 1925, 5 of 171 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 13476 | 6.3e-06 | 6.8e-05 | 3.3e-01 | 30 |
| 0.02 to 0.05 | 6804 | 8.0e-06 | 2.4e-03 | 4.1e-02 | 7 |
| 0.05 to 0.1 | 7435 | 9.7e-06 | 2.0e-04 | 4.2e-03 | 0 |
| 0.1 to 0.3 | 38515 | 9.2e-06 | 1.9e-04 | 6.0e-04 | 0 |
| 0.3 to 99 | 30144 | 8.1e-06 | 9.0e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 9.4e-01, 9.9e-01; after the root step 2.3e-17, 9.4e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 31344 chart 23 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 357 smallest gap 7.2e-01; vertex 2702 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 7.7e-01; vertex 31137 chart 16 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e-01; vertex 23832 chart 15 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-01; vertex 28981 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 4.5e-01; vertex 21538 chart 7 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.9e-01; vertex 4066 chart 0 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 59 smallest gap 9.9e-01; vertex 6442 chart 4 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 127 smallest gap 9.0e-01; vertex 5000 chart 16 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 170 smallest gap 6.4e-01; vertex 22286 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 3.9e-01; vertex 16859 chart 11 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 263 smallest gap 4.5e-01; vertex 1978 chart 16 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 347 smallest gap 3.6e-01; vertex 7836 chart 11 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 165 smallest gap 1.8e-01; vertex 1453 chart 3 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 80 smallest gap 9.3e-01; vertex 1890 chart 17 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 22569 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 9.9e-01; vertex 13517 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-01; vertex 2831 chart 11 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.7e-01; vertex 24436 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 3.6e-01; vertex 3842 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 7.4e-01; vertex 2261 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 6.9e-01; vertex 24912 chart 24 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.8e-01; vertex 2791 chart 15 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 31 smallest gap 8.7e-01; vertex 28651 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 7.5e-01; vertex 28651 chart 2 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 7.5e-01; vertex 31344 chart 23 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 357 smallest gap 7.2e-01; vertex 16220 chart 8 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 4.9e-01; vertex 21998 chart 4 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.3e-01; vertex 2261 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 6.9e-01; vertex 6590 chart 11 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.2e-02; vertex 31561 chart 3 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 121 smallest gap 6.6e-01; vertex 28585 chart 1 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 88 smallest gap 6.6e-01; vertex 28827 chart 12 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 79 smallest gap 4.7e-01; vertex 3842 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 7.4e-01; vertex 27678 chart 24 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 259 smallest gap 5.4e-01; vertex 6650 chart 19 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 100 smallest gap 4.8e-01; vertex 16889 chart 11 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 96 smallest gap 5.0e-01; vertex 23865 chart 3 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 330 smallest gap 6.9e-01; vertex 28981 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 4.5e-01; vertex 32503 chart 15 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.9e-01; vertex 2261 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 6.9e-01; vertex 13528 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.7e-01; vertex 2554 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 1.6e-01; vertex 7039 chart 4 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 310 smallest gap 9.3e-01; vertex 32099 chart 9 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 59 smallest gap 6.6e-01; vertex 13517 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-01; vertex 3529 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 7.1e-01; vertex 2831 chart 11 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.7e-01; vertex 23750 chart 3 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 313 smallest gap 4.2e-01; vertex 4229 chart 16 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 93 smallest gap 7.2e-01; vertex 28981 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 4.5e-01; vertex 2702 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 7.7e-01; vertex 24436 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 3.6e-01; vertex 5507 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 6.0e-01; vertex 31137 chart 16 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e-01; vertex 22286 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 3.9e-01; vertex 21538 chart 7 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.9e-01; vertex 6900 chart 11 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 1.7e-01; vertex 27145 chart 16 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 70 smallest gap 7.5e-01; vertex 24350 chart 16 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 185 smallest gap 8.1e-01; vertex 15476 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 8.4e-01; vertex 21152 chart 21 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 133 smallest gap 3.0e-01; vertex 2791 chart 15 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 31 smallest gap 8.7e-01; vertex 6767 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 5.3e-01; vertex 30692 chart 24 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 134 smallest gap 5.4e-01; vertex 28981 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 4.5e-01; vertex 2175 chart 6 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 106 smallest gap 9.9e-01; vertex 3203 chart 16 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 179 smallest gap 3.6e-01; vertex 6650 chart 19 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 100 smallest gap 4.8e-01; vertex 7546 chart 11 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 1.5e-01; vertex 1456 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 9.4e-01; vertex 4809 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.6e-01; vertex 11635 chart 1 settled 0 fails (v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.1e-01; vertex 26470 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.9e-01; vertex 28585 chart 1 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 88 smallest gap 6.6e-01; vertex 24436 chart 21 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 3.6e-01; vertex 25047 chart 4 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 158 smallest gap 8.6e-01; vertex 6838 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 18 smallest gap 1.6e-01; vertex 24912 chart 24 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.8e-01.

## Places

Sheets 3. Punctures: drop 10, collision 13, w_meets 17, total 40. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 2+0i: [2, 1]; y = 0.167506+0i: [2, 1]; y = 0.897729+0.280212i: [2, 1]; y = 0.897729-0.280212i: [2, 1]; y = 1+0i: [2, 1]; y = inf: [3].

Shortest distinct translation lengths: 2.33969, 2.47563, 2.89092, 2.98945, 3.29689, 3.70389, 3.76387, 3.88323, 4.30146, 4.65937, 4.67939, 4.70419, 4.97462, 5.21954, 5.34030, 5.45977, 5.66073, 5.70992, 5.78184, 5.95930.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 319488 | 23fd36dc76eae2f2 |
| data/chart_map.png | 15575 | 7cc903d4f01617c1 |
| data/chart_meta.json | 11488 | 7bf41b18469f6e39 |
| data/conformal_data.js | 23751 | 23e239e7be2cc3d5 |
| data/curve_data.js | 3139 | 9729eed2893c6b47 |

Total 0.4 MB (limit 10 MB). Seconds per stage: spec 0, cover 12, mono 1, metric 8, group 15, charts 5, page 1, browser 400, gate 102, gate31 117, gate35 115, gate41 114, gate42 97, gate43 109, gate-dyn 68. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0311/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0311/). The other variables on the model: t = (-2*x - 1)/x; x5 = x - y + 2; x6 = x/(2*x + 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 2 from genus on file (census, raw, one session); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 1 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9213, disc off centre 0.9196, dynamical plane start 1.0000, off centre 0.9948; before: agreement: disc start 0.9213, disc off centre 0.9196, dynamical plane start 1.0000, off centre 0.9948.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 23fd36dc76eae2f2, data/chart_map.png 7cc903d4f01617c1, data/chart_meta.json 7bf41b18469f6e39, data/conformal_data.js 23e239e7be2cc3d5, data/curve_data.js 9729eed2893c6b47. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
