# A1-p0211: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0211 of A1-p0211, stratum A1, tau [3, 4, 5, 0, 2, 3]. x: x = x3 = position of vertex 3 (frame of A1-p0211: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0211.json --h 0.06`; builder commit 7472c1b0c; spec sha256 b9c3fbc84680273f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 32806, E 98442, F 65628, chi -8, bad edges 0, components 1, links ok True; final mesh: V 64137, E 192435, F 128290, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 63 of 63 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 2, 'w_meets': 32, 'total': 56}; spec {'drop': 22, 'collision': 2, 'w_meets': 32, 'total': 56} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 1.98e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.07e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.42e-36; 16 vertex cycles, error 8.77e-36 | yes |
| U4 | < 1e-8; 0; -8 | area difference 9.95e-14; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.5942 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8575, median 3.9e-06, max 5.4e-05, over 1e-3: 0; x: n 8575, median 4.3e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 182850, median 3.8e-06, max 6.0e-05; x: n 182850, median 4.3e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 2.4e-05; max x 2.3e-05, 4.7e-05, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8530; holes 0; 110 charts | yes |
| P1 | < 1e-30 | closing errors 1.01e-80, 7.57e-80, 5.01e-81, 2.61e-80, 1.55e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9185, disc off centre 0.8636, dynamical plane start 1.0000, off centre 0.7010 | **NO** |
| V2s start view | raw, no level | 1327 of 1332 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1148 of 1159 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.4e+00, over 1e-4: 1.44 %, over 1e-3: 0.83 %; cycle used for captures: max 1.5e+00, over 1e-4: 1.33 %, over 1e-3: 0.83 % | repair list |
| V3 | < 1e-12 | largest relative F 9.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1474725 bytes | yes |
| G1 | 0 (seed 32) | 16 of 1499 conditioned points differ, 501 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 31 | 0 (seed 31) | 14 of 1466 conditioned points differ, 534 unconditioned; page data read in double: 14 | **NO** |
| G1 seed 35 | 0 (seed 35) | 11 of 1493 conditioned points differ, 507 unconditioned; page data read in double: 10 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1414 settled points differ (in double: 0); conditioned (G1) points left out: 59; G1 on this seed: 16 of 1473 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1460 settled points differ (in double: 0); conditioned (G1) points left out: 51; G1 on this seed: 5 of 1511 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1407 settled points differ (in double: 3); conditioned (G1) points left out: 70; G1 on this seed: 19 of 1477 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1443; G1s: 1 of 1444; left out: 56; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1414; G1s: 3 of 1415; left out: 52; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1442; G1s: 2 of 1442; left out: 51; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1918, 0 of 2025, 0 of 1813; conditioned 0 of 1957, 0 of 2025, 0 of 1833 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19234 | 7.0e-06 | 5.7e-03 | 9.1e-03 | 0 |
| 0.02 to 0.05 | 11780 | 6.8e-06 | 1.6e-02 | 3.3e-02 | 376 |
| 0.05 to 0.1 | 11577 | 7.9e-06 | 4.3e-02 | 1.9e-01 | 286 |
| 0.1 to 0.3 | 46640 | 8.2e-06 | 1.7e-04 | 1.8e-01 | 51 |
| 0.3 to 99 | 93421 | 7.4e-06 | 4.9e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 4.1e-01, 7.7e-01; after the root step 1.7e-17, 4.1e-01, 7.7e-01.

G1, conditioned points that differ (all seeds): vertex 59485 chart 51 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 133 smallest gap 8.1e-01; vertex 37513 chart 23 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 79 smallest gap 7.3e-01; vertex 34719 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 8.7e-01; vertex 34272 chart 88 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 134 smallest gap 3.9e-01; vertex 59264 chart 23 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 46691 chart 42 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.9e-01; vertex 38745 chart 5 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 227 smallest gap 7.4e-01; vertex 23913 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 8.7e-01; vertex 54058 chart 41 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 78 smallest gap 8.1e-01; vertex 34719 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 8.7e-01; vertex 6756 chart 41 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 134 smallest gap 8.1e-01; vertex 39538 chart 4 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 43 smallest gap 9.5e-01; vertex 14021 chart 106 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 6.9e-01; vertex 53371 chart 57 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 73 smallest gap 8.6e-01; vertex 21291 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 18451 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 77 smallest gap 8.4e-01; vertex 3014 chart 90 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 1234 chart 92 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 337 smallest gap 8.1e-01; vertex 59489 chart 51 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 172 smallest gap 8.1e-01; vertex 37195 chart 11 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 113 smallest gap 2.2e-01; vertex 39304 chart 12 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 188 smallest gap 7.9e-01; vertex 34783 chart 0 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 5.4e-01; vertex 53533 chart 40 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.0e+00; vertex 49533 chart 70 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 5.7e-01; vertex 49139 chart 98 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 116 smallest gap 9.7e-01; vertex 51906 chart 55 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 188 smallest gap 9.7e-01; vertex 51528 chart 31 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 4.8e-01; vertex 21300 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 21328 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 21272 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 35624 chart 52 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 5.0e-01; vertex 6851 chart 101 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.9e-01; vertex 35006 chart 45 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 7.4e-01; vertex 46373 chart 68 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 2.9e-01; vertex 47016 chart 0 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 5.6e-01; vertex 10216 chart 59 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 61 smallest gap 8.6e-01; vertex 22147 chart 101 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 9.9e-01; vertex 37195 chart 11 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 113 smallest gap 2.2e-01; vertex 51228 chart 36 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 5.6e-01; vertex 21299 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 21325 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 55667 chart 12 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 66 smallest gap 7.8e-01; vertex 49648 chart 17 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 9.9e-01; vertex 62866 chart 20 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 9.7e-01; vertex 51906 chart 55 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 188 smallest gap 9.7e-01; vertex 45756 chart 77 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.0e+00; vertex 41197 chart 6 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 8.6e-01; vertex 13120 chart 100 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 7.9e-01; vertex 56870 chart 56 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 80 smallest gap 8.5e-01; vertex 45602 chart 74 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 6.1e-01; vertex 21296 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 43556 chart 92 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 84 smallest gap 5.8e-01; vertex 36728 chart 92 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 139 smallest gap 6.3e-01; vertex 1405 chart 71 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 65 smallest gap 8.8e-01; vertex 7396 chart 62 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 147 smallest gap 8.0e-01; vertex 16004 chart 22 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 55 smallest gap 7.9e-01; vertex 38745 chart 5 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 227 smallest gap 7.4e-01; vertex 37513 chart 23 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 79 smallest gap 7.3e-01; vertex 41621 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 74 smallest gap 8.2e-01; vertex 7752 chart 58 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 8.0e-01; vertex 47398 chart 3 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 242 smallest gap 7.7e-01; vertex 21278 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 18588 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 8.8e-01; vertex 46518 chart 4 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 0 time 335 smallest gap 9.9e-01; vertex 47151 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 4.0e-01; vertex 59046 chart 74 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 88 smallest gap 4.6e-01; vertex 40611 chart 46 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 116 smallest gap 9.6e-01; vertex 34719 chart 27 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 8.7e-01; vertex 43526 chart 28 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 27 smallest gap 8.1e-01; vertex 60314 chart 58 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 141 smallest gap 8.0e-01; vertex 21350 chart 23 settled 1 fails () exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 22177 chart 104 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 8.2e-01; vertex 22455 chart 62 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 216 smallest gap 8.2e-01; vertex 52504 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 51 smallest gap 8.2e-01; vertex 39952 chart 101 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 9.9e-01; vertex 25748 chart 47 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 46 smallest gap 5.8e-01; vertex 21351 chart 23 settled 1 fails () exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 60808 chart 108 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 8.4e-01; vertex 46309 chart 11 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 2.1e-01; vertex 7906 chart 0 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 4.3e-01; vertex 21276 chart 23 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01.

## Places

Sheets 3. Punctures: drop 22, collision 2, w_meets 32, total 56. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -1.13338+0i: [2, 1]; y = 0.491121+0i: [2, 1]; y = 0.512843+0i: [2, 1]; y = 0.575991+0.371234i: [2, 1]; y = 0.575991-0.371234i: [2, 1]; y = 0.469852+0.900385i: [2, 1]; y = 0.469852-0.900385i: [2, 1]; y = 1.01355+0.985166i: [2, 1]; y = 1.01355-0.985166i: [2, 1]; y = -3.49468+1.50597i: [2, 1]; y = -3.49468-1.50597i: [2, 1]; y = 1+0i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 3.41489, 3.44033, 3.95183, 3.98275, 3.99338, 4.00885, 4.05223, 4.39951, 4.61405, 4.87084, 4.88514, 5.04268, 5.12811, 5.16244, 5.24878, 5.32658, 5.33341, 5.41991, 5.43802, 5.45009.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1351680 | c4c6816ea39c805b |
| data/chart_map.png | 28210 | 3fd3f44a7d0b7fcb |
| data/chart_meta.json | 45998 | 0590371080a6d812 |
| data/conformal_data.js | 45246 | bd99453cdb6b48d5 |
| data/curve_data.js | 10516 | d2f5d36418c59575 |

Total 1.5 MB (limit 10 MB). Seconds per stage: spec 0, cover 24, mono 2, metric 59, group 346, charts 13, page 1, browser 335, gate 131, gate31 101, gate35 107, gate41 113, gate42 108, gate43 112, gate-dyn 67. Peak memory of one process 4.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-p0211/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0211/). The other variables on the model: t = (-2*x*y**2 + 2*y**3 + 1)/(x*y**2 - y**3 - y); x5 = (x*y**2 - y**3 + 3*y - 2)/(2*y - 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 5 from census.json (site) RAW, atlas-p5-a1 genus sweep; route E here; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.781806, 0.000000 of the disc, score 0.4619, 9 visible regions; 9 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9185, disc off centre 0.8636, dynamical plane start 1.0000, off centre 0.7010; before: agreement: disc start 0.9185, disc off centre 0.8636, dynamical plane start 1.0000, off centre 0.7010.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c4c6816ea39c805b, data/chart_map.png 3fd3f44a7d0b7fcb, data/chart_meta.json 0590371080a6d812, data/conformal_data.js bd99453cdb6b48d5, data/curve_data.js d2f5d36418c59575. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
