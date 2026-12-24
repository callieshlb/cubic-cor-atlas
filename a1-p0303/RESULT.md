# A1-p0303: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0303 of A1-p0303, stratum A1, tau [3, 4, 5, 0, 0, 6, 5]. x: x = x3 = position of vertex 3 (frame of A1-p0303: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0303.json --h 0.06`; builder commit b18097e98; spec sha256 eb9fcfb6aa6e61ec. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 50240, E 150744, F 100496, chi -8, bad edges 0, components 1, links ok True; final mesh: V 77692, E 233100, F 155400, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 79 of 79 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 15, 'w_meets': 35, 'total': 72}; spec {'drop': 22, 'collision': 15, 'w_meets': 35, 'total': 72} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.38e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.82e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.07e-36; 17 vertex cycles, error 1.23e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -4.94e-11; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.4034 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8505, median 3.9e-06, max 6.5e-05, over 1e-3: 0; x: n 8505, median 4.0e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 218888, median 3.9e-06, max 7.3e-05; x: n 218888, median 4.0e-06, max 2.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.0e-05, 3.6e-05; max x 3.3e-05, 7.3e-05, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8683; holes 0; 118 charts | yes |
| P1 | < 1e-30 | closing errors 3.88e-80, 4.76e-79, 4.22e-80, 2.1e-79, 1.11e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9047, disc off centre 0.9313, dynamical plane start 0.9974, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1309 of 1317 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1463 of 1472 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.4e-02, over 1e-4: 0.55 %, over 1e-3: 0.17 %; cycle used for captures: max 2.7e-02, over 1e-4: 0.55 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 8.7e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1627593 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1579 conditioned points differ, 421 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1606 conditioned points differ, 394 unconditioned; page data read in double: 10 | **NO** |
| G1 seed 35 | 0 (seed 35) | 12 of 1625 conditioned points differ, 375 unconditioned; page data read in double: 12 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1564 settled points differ (in double: 0); conditioned (G1) points left out: 49; G1 on this seed: 8 of 1613 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1576 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 10 of 1617 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1610 settled points differ (in double: 0); conditioned (G1) points left out: 43; G1 on this seed: 10 of 1653 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1544; G1s: 0 of 1544; left out: 35; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1563; G1s: 0 of 1564; left out: 43; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1579; G1s: 0 of 1581; left out: 46; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2001, 0 of 803, 0 of 1992; conditioned 0 of 2006, 5 of 832, 0 of 1995 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24508 | 7.8e-06 | 2.0e-04 | 9.8e-01 | 160 |
| 0.02 to 0.05 | 14241 | 7.3e-06 | 1.5e-04 | 3.4e-04 | 0 |
| 0.05 to 0.1 | 14979 | 7.7e-06 | 1.9e-04 | 4.3e-04 | 0 |
| 0.1 to 0.3 | 59225 | 8.7e-06 | 2.0e-04 | 6.8e-04 | 0 |
| 0.3 to 99 | 105690 | 6.3e-06 | 4.2e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.8e-07, 8.4e-01, 9.8e-01; after the root step 2.3e-17, 8.4e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 33060 chart 19 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 14346 chart 92 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.8e-01; vertex 57088 chart 32 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 69 smallest gap 9.4e-01; vertex 72380 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 9.5e-01; vertex 14706 chart 56 settled 0 fails (iii, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 8.8e-01; vertex 12924 chart 40 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 6.3e-01; vertex 59461 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 58 smallest gap 5.6e-01; vertex 8735 chart 75 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 107 smallest gap 3.3e-01; vertex 17518 chart 81 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 8.1e-01; vertex 47204 chart 72 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 8.4e-01; vertex 46930 chart 115 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 35 smallest gap 9.1e-01; vertex 61314 chart 53 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 5.9e-01; vertex 25669 chart 26 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 8.9e-01; vertex 54770 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 7.1e-01; vertex 42363 chart 51 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 248 smallest gap 8.9e-01; vertex 17865 chart 90 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 8.9e-01; vertex 54770 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 7.1e-01; vertex 8876 chart 66 settled 0 fails (iii, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 8.7e-01; vertex 71663 chart 95 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 7.9e-01; vertex 64888 chart 72 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 72 smallest gap 8.8e-01; vertex 73606 chart 88 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 8.9e-01; vertex 60345 chart 56 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 97 smallest gap 6.3e-01; vertex 4317 chart 18 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 72 smallest gap 4.2e-01; vertex 43362 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 56 smallest gap 7.2e-01; vertex 535 chart 60 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 172 smallest gap 9.0e-01; vertex 25658 chart 26 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 54 smallest gap 8.9e-01; vertex 73622 chart 103 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 146 smallest gap 3.3e-01; vertex 45359 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 6.7e-02; vertex 35058 chart 60 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 9.0e-01; vertex 14423 chart 19 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 289 smallest gap 9.7e-01; vertex 8139 chart 39 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 7.6e-01; vertex 57261 chart 32 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 125 smallest gap 9.6e-01; vertex 8371 chart 60 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.1e-01; vertex 71455 chart 84 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 5.2e-01; vertex 56926 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 7.7e-01; vertex 25618 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 6.2e-01; vertex 50303 chart 43 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 6.0e-01; vertex 25134 chart 95 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 32 smallest gap 8.1e-01; vertex 73249 chart 87 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 9.4e-01; vertex 73081 chart 64 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 0 time 95 smallest gap 8.7e-01; vertex 62102 chart 46 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 70 smallest gap 6.9e-01; vertex 8371 chart 60 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.1e-01; vertex 4366 chart 92 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.8e-01; vertex 15681 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 9.4e-01; vertex 29569 chart 108 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 26 smallest gap 8.0e-01; vertex 57261 chart 32 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 125 smallest gap 9.6e-01; vertex 31267 chart 99 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 158 smallest gap 5.3e-01; vertex 69592 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 130 smallest gap 9.8e-01; vertex 10683 chart 77 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.0e+00; vertex 65868 chart 64 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 8.8e-01; vertex 52931 chart 25 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 5.9e-01; vertex 72167 chart 37 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 6.3e-01; vertex 69793 chart 67 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 9.2e-01; vertex 342 chart 45 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 8.7e-01; vertex 55847 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 7.0e-01; vertex 63465 chart 89 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 9.7e-01.

## Places

Sheets 4. Punctures: drop 22, collision 15, w_meets 35, total 72. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 0.199598+0i: [2, 1, 1]; y = 0.647211+0i: [2, 1, 1]; y = 1.25706+0i: [2, 1, 1]; y = 0.779631+0.247594i: [2, 1, 1]; y = 0.779631-0.247594i: [2, 1, 1]; y = 0.603877+0.257916i: [2, 1, 1]; y = 0.603877-0.257916i: [2, 1, 1]; y = -0.0834477+0.319849i: [2, 1, 1]; y = -0.0834477-0.319849i: [2, 1, 1]; y = -0.774281+0.672436i: [2, 1, 1]; y = -0.774281-0.672436i: [2, 1, 1]; y = 1.74548+1.21876i: [2, 1, 1]; y = 1.74548-1.21876i: [2, 1, 1]; y = -0.323198+1.56746i: [2, 1, 1]; y = -0.323198-1.56746i: [2, 1, 1].

Shortest distinct translation lengths: 3.33398, 3.36430, 3.88359, 4.09205, 4.10739, 4.25491, 4.36972, 4.39109, 4.67655, 4.80467, 4.93746, 4.94745, 5.09679, 5.27770, 5.32722, 5.34358, 5.50537, 5.52466, 5.54404, 5.61549.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1462272 | d149f6b93799519b |
| data/chart_map.png | 76562 | f29feaf93ddd4992 |
| data/chart_meta.json | 45481 | ecf26fa39c4604b0 |
| data/conformal_data.js | 51642 | dbf3aae793c6a9fb |
| data/curve_data.js | 12684 | d423e607cab29207 |

Total 1.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 3, metric 78, group 331, charts 25, page 1, browser 646, gate 281, gate31 189, gate35 124, gate41 184, gate42 159, gate43 123, gate-dyn 216. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0303/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0303/). The other variables on the model: t = (-2*x**2*y + 2*x*y**2 + 3*x*y - 3*y**2 + 1)/(x**2*y - x*y**2 - 2*x*y + 2*y**2); x5 = (x - 2)/(x*y - y**2 - 1); x6 = (x**2*y - x*y**2 - 2*x*y + 2*y**2)/(2*x**2*y - 2*x*y**2 - 3*x*y + 3*y**2 - 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 5 from 2d7155c3d:runs/2026-12-22-p5-genus-a1-2; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 21 honest, 1 with good reduction (D22).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9047, disc off centre 0.9313, dynamical plane start 0.9974, off centre 1.0000; before: agreement: disc start 0.9047, disc off centre 0.9313, dynamical plane start 0.9974, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d149f6b93799519b, data/chart_map.png f29feaf93ddd4992, data/chart_meta.json ecf26fa39c4604b0, data/conformal_data.js dbf3aae793c6a9fb, data/curve_data.js d423e607cab29207. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
