# A1-p0186: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V2, G1t seed 41; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0186 of A1-p0186, stratum A1, tau [1, 3, 4, 3, 5, 2]. x: x = x4 = position of vertex 4 (frame of A1-p0186: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0186.json --h 0.06`; builder commit 005e6dfc0; spec sha256 b99a382b2449b474. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 73362, E 220122, F 146748, chi -12, bad edges 0, components 1, links ok True; final mesh: V 112873, E 338655, F 225770, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 81 of 81 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 0, 'w_meets': 40, 'total': 68}; spec {'drop': 28, 'collision': 0, 'w_meets': 40, 'total': 68} | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 5.06e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.26e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.73e-36; 24 vertex cycles, error 6.49e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.14e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1326 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7770, median 3.7e-06, max 8.4e-05, over 1e-3: 0; x: n 7770, median 4.0e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 293038, median 3.7e-06, max 8.4e-05; x: n 293038, median 4.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 1.9e-05, 4.7e-05; max x 1.6e-05, 3.7e-05, 9.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8941; holes 0; 205 charts | yes |
| P1 | < 1e-30 | closing errors 1.79e-81, 1.43e-79, 7.99e-82, 1.38e-79, 1.24e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8653, disc off centre 0.8725, dynamical plane start 0.9701, off centre 0.9957 | **NO** |
| V2s start view | raw, no level | 1252 of 1257 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1369 of 1378 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.6e+01, over 1e-4: 2.72 %, over 1e-3: 1.50 %; cycle used for captures: max 3.6e+01, over 1e-4: 2.99 %, over 1e-3: 1.50 % | repair list |
| V3 | < 1e-12 | largest relative F 9.7e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2709687 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1378 conditioned points differ, 622 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1414 conditioned points differ, 586 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 35 | 0 (seed 35) | 8 of 1379 conditioned points differ, 621 unconditioned; page data read in double: 9 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1326 settled points differ (in double: 2); conditioned (G1) points left out: 45; G1 on this seed: 14 of 1371 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1336 settled points differ (in double: 1); conditioned (G1) points left out: 42; G1 on this seed: 6 of 1378 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1377 settled points differ (in double: 1); conditioned (G1) points left out: 52; G1 on this seed: 13 of 1429 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1327; G1s: 1 of 1329; left out: 51; conditioned points where a change of 1e-14 changes the reference: 23 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1368; G1s: 1 of 1369; left out: 46; conditioned points where a change of 1e-14 changes the reference: 22 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1330; G1s: 0 of 1335; left out: 49; conditioned points where a change of 1e-14 changes the reference: 27 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2023, 0 of 2019, 0 of 109; conditioned 0 of 2024, 0 of 2021, 12 of 180 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24699 | 4.8e-06 | 1.1e-04 | 7.0e-01 | 7 |
| 0.02 to 0.05 | 16821 | 6.0e-06 | 1.0e+00 | 1.0e+00 | 1627 |
| 0.05 to 0.1 | 17152 | 5.9e-06 | 1.0e+00 | 1.0e+00 | 348 |
| 0.1 to 0.3 | 80840 | 6.6e-06 | 1.6e-04 | 7.0e-04 | 0 |
| 0.3 to 99 | 153282 | 6.7e-06 | 5.1e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.1e-07, 8.3e-01, 1.0e+00; after the root step 1.7e-17, 8.3e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 110427 chart 138 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.6e-01; vertex 13061 chart 52 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.9e-01; vertex 102317 chart 198 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.4e-01; vertex 88455 chart 148 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.5e-01; vertex 23700 chart 202 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.3e-01; vertex 102796 chart 143 settled 0 fails (v) exact 0 GPU 33 CPU 32 time 600 smallest gap 2.1e-01; vertex 14300 chart 62 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 98 smallest gap 6.0e-01; vertex 76363 chart 189 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.3e-01; vertex 74106 chart 180 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 37 smallest gap 4.0e-01; vertex 15258 chart 185 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 2.2e-01; vertex 85625 chart 143 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.1e-01; vertex 81641 chart 41 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 33 smallest gap 5.7e-01; vertex 112770 chart 148 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 6.8e-01; vertex 13308 chart 133 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 6.6e-01; vertex 96836 chart 202 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.4e-01; vertex 88136 chart 138 settled 0 fails (iii) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.5e-01; vertex 37344 chart 73 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 60 smallest gap 3.3e-01; vertex 44049 chart 106 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.1e-01; vertex 89228 chart 169 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 3.6e-01; vertex 54199 chart 109 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 115 smallest gap 8.1e-01; vertex 13308 chart 133 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 6.6e-01; vertex 15511 chart 85 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 132 smallest gap 6.8e-01; vertex 74705 chart 169 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.5e-01; vertex 86710 chart 77 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.3e-01; vertex 37912 chart 13 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 380 smallest gap 3.6e-01; vertex 102317 chart 198 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.4e-01; vertex 109549 chart 188 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.0e-01; vertex 27018 chart 50 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 153 smallest gap 3.6e-01; vertex 62124 chart 169 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.1e-01; vertex 108808 chart 91 settled 0 fails (iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 6.0e-01; vertex 76292 chart 187 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 393 smallest gap 5.1e-01; vertex 89143 chart 129 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.3e-01; vertex 48356 chart 156 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 4.7e-01; vertex 108764 chart 20 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.2e-01; vertex 39747 chart 50 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 120 smallest gap 3.6e-01; vertex 80104 chart 27 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 5.0e-01; vertex 59444 chart 163 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 68 smallest gap 5.6e-01; vertex 103077 chart 91 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 5.6e-01; vertex 103704 chart 45 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.7e-01; vertex 15838 chart 110 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 141 smallest gap 4.9e-01; vertex 88071 chart 50 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 128 smallest gap 3.3e-01; vertex 104955 chart 196 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.5e-01; vertex 100974 chart 27 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.8e-01; vertex 17135 chart 45 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.1e-01; vertex 24146 chart 50 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 332 smallest gap 4.5e-01; vertex 58 chart 2 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 71 smallest gap 6.5e-02; vertex 30085 chart 9 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 32 time 600 smallest gap 6.7e-01; vertex 75295 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 6.1e-01; vertex 87359 chart 129 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.7e-01; vertex 24537 chart 152 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.9e-01; vertex 42806 chart 75 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 95 smallest gap 6.1e-01; vertex 106792 chart 20 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 45 smallest gap 6.2e-01; vertex 74106 chart 180 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 37 smallest gap 4.0e-01; vertex 109019 chart 20 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.0e-01; vertex 86710 chart 77 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.3e-01; vertex 77894 chart 143 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.1e-01; vertex 9854 chart 96 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 155 smallest gap 2.0e-01; vertex 105543 chart 103 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.1e-01; vertex 3995 chart 41 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 84 smallest gap 5.1e-01; vertex 37661 chart 173 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 6.9e-01.

## Places

Sheets 6. Punctures: drop 28, collision 0, w_meets 40, total 68. 0/0 places: 26. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 1]; y = 0.333333+0i: [2, 1, 1, 1, 1]; y = 0.360497+0i: [2, 1, 1, 1, 1]; y = 1.04351+0.170188i: [2, 1, 1, 1, 1]; y = 1.04351-0.170188i: [2, 1, 1, 1, 1]; y = 0.604734+0.173258i: [2, 1, 1, 1, 1]; y = 0.604734-0.173258i: [2, 1, 1, 1, 1]; y = 0.88622+0.225274i: [2, 1, 1, 1, 1]; y = 0.88622-0.225274i: [2, 1, 1, 1, 1]; y = 0.670015+0.408537i: [2, 1, 1, 1, 1]; y = 0.670015-0.408537i: [2, 1, 1, 1, 1]; y = 0.954846+0.64268i: [2, 1, 1, 1, 1]; y = 0.954846-0.64268i: [2, 1, 1, 1, 1]; y = -0.624933+0.887708i: [2, 1, 1, 1, 1]; y = -0.624933-0.887708i: [2, 1, 1, 1, 1]; y = 2.23787+1.7222i: [2, 1, 1, 1, 1]; y = 2.23787-1.7222i: [2, 1, 1, 1, 1]; y = 6.51851+2.04447i: [2, 1, 1, 1, 1]; y = 6.51851-2.04447i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1].

Shortest distinct translation lengths: 3.51841, 3.52349, 4.55224, 4.65192, 4.77309, 4.97082, 5.04120, 5.19650, 5.20064, 5.27220, 5.54614, 5.58620, 5.62681, 5.65064, 5.66333, 5.73317, 5.76727, 5.76859, 5.81014, 5.83636.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2519040 | b3bafeb678a19889 |
| data/chart_map.png | 36114 | bbd1bd9b4d2c338b |
| data/chart_meta.json | 80940 | 7cd4e97060bae276 |
| data/conformal_data.js | 60454 | 2fd8dfbcbc7e1db9 |
| data/curve_data.js | 87446 | b64b42b99ce621fe |

Total 2.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 50, mono 5, metric 150, group 369, charts 41, page 1, browser 593, gate 142, gate31 141, gate35 150, gate41 163, gate42 134, gate43 143, gate-dyn 90. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0186/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x5) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0186/). The other variables on the model: t = (-6*x**3*y + 2*x**3 - 3*x**2*y**3 + 15*x**2*y**2 - 7*x**2*y + x**2 + 6*x*y**4 - 18*x*y**3 + 14*x*y**2 - 2*x*y - 3*y**5 + 9*y**4 - 9*y**3 + 3*y**2)/(3*x**3*y - x**3 + x**2*y**3 - 7*x**2*y**2 + 2*x**2*y - 2*x*y**4 + 7*x*y**3 - 5*x*y**2 + y**5 - 3*y**4 + 2*y**3); x3 = (3*x**4*y - x**4 - 3*x**3*y**2 - 5*x**3*y + 2*x**3 + 6*x**2*y**2 - x**2*y - x**2 + 3*x*y**4 - 9*x*y**3 + 5*x*y**2 + x*y - y**4 + 3*y**3 - 2*y**2)/(3*x**3*y - x**3 - 3*x**2*y**2 + x**2*y + 3*x*y**3 - 3*x*y**2 + x*y - x - y**3 + y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from 2a44eeec:runs/2026-12-09-cubic-cor-atlas/site/data/census.json; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 28 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8653, disc off centre 0.8725, dynamical plane start 0.9701, off centre 0.9957; before: agreement: disc start 0.8653, disc off centre 0.8725, dynamical plane start 0.9701, off centre 0.9957.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b3bafeb678a19889, data/chart_map.png bbd1bd9b4d2c338b, data/chart_meta.json 7cd4e97060bae276, data/conformal_data.js 2fd8dfbcbc7e1db9, data/curve_data.js b64b42b99ce621fe. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
