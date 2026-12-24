# A1-p0279: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0279 of A1-p0279, stratum A1, tau [1, 3, 4, 5, 6, 1, 4]. x: x = x3 = position of vertex 3 (frame of A1-p0279: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0279.json --h 0.06`; builder commit 2b8a2745c; spec sha256 6a6db48ee1cb627f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 29790, E 89376, F 59584, chi -2, bad edges 0, components 1, links ok True; final mesh: V 40866, E 122604, F 81736, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 15, 'collision': 20, 'w_meets': 25, 'total': 60}; spec {'drop': 15, 'collision': 20, 'w_meets': 25, 'total': 60} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.08e-39 (160 bits) | yes |
| U2 | < 1e-8 | -3.02e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.66e-36; 5 vertex cycles, error 2.94e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.3942 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8119, median 3.7e-06, max 8.6e-05, over 1e-3: 0; x: n 8119, median 3.9e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 111408, median 3.7e-06, max 1.1e-04; x: n 111408, median 4.0e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 3.6e-05; max x 7.0e-05, 7.4e-05, 9.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8897; holes 0; 140 charts | yes |
| P1 | < 1e-30 | closing errors 1.68e-81, 3.17e-81, 1.35e-79, 3.44e-81, 5.21e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8171, disc off centre 0.8204, dynamical plane start 0.7652, off centre 0.9996 | **NO** |
| V2s start view | raw, no level | 1158 of 1166 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1192 of 1201 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.7e+02, over 1e-4: 2.94 %, over 1e-3: 1.11 %; cycle used for captures: max 1.7e+02, over 1e-4: 3.05 %, over 1e-3: 1.11 % | repair list |
| V3 | < 1e-12 | largest relative F 8.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1871715 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1349 conditioned points differ, 651 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 6 of 1396 conditioned points differ, 604 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1397 conditioned points differ, 603 unconditioned; page data read in double: 10 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1312 settled points differ (in double: 1); conditioned (G1) points left out: 47; G1 on this seed: 11 of 1359 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1341 settled points differ (in double: 0); conditioned (G1) points left out: 36; G1 on this seed: 7 of 1377 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1344 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 7 of 1384 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1321; G1s: 1 of 1325; left out: 28; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1365; G1s: 0 of 1367; left out: 31; conditioned points where a change of 1e-14 changes the reference: 15 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1339; G1s: 0 of 1345; left out: 58; conditioned points where a change of 1e-14 changes the reference: 18 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1259, 0 of 1989, 0 of 627; conditioned 1 of 1265, 0 of 1993, 0 of 647 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 23777 | 8.5e-06 | 8.4e-04 | 7.1e-02 | 121 |
| 0.02 to 0.05 | 11998 | 7.7e-06 | 6.2e-04 | 1.3e-03 | 0 |
| 0.05 to 0.1 | 13015 | 7.8e-06 | 2.7e-04 | 7.0e-04 | 0 |
| 0.1 to 0.3 | 49429 | 5.7e-06 | 1.6e-04 | 5.8e-04 | 0 |
| 0.3 to 99 | 13021 | 6.1e-06 | 7.7e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.3e-06, 5.8e-01, 9.8e-01; after the root step 2.5e-17, 5.8e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 8974 chart 32 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.6e-01; vertex 4624 chart 71 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.5e-01; vertex 14518 chart 54 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap 3.8e-06; vertex 12636 chart 57 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.7e-01; vertex 40547 chart 110 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 32 time 149 smallest gap 3.2e-01; vertex 35 chart 117 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 1.3e-01; vertex 7653 chart 66 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 57 smallest gap 1.5e-02; vertex 39192 chart 65 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 147 smallest gap 2.1e-01; vertex 33113 chart 55 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 62 smallest gap 3.2e-01; vertex 14715 chart 130 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 3.3e-01; vertex 6415 chart 126 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 33 time 119 smallest gap 2.5e-01; vertex 34102 chart 96 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.1e-01; vertex 7653 chart 66 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 57 smallest gap 1.5e-02; vertex 36699 chart 65 settled 0 fails (iii) exact 34 GPU 32 CPU 33 time 31 smallest gap 1.1e-01; vertex 31294 chart 52 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 9.9e-02; vertex 33113 chart 55 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 62 smallest gap 3.2e-01; vertex 31836 chart 46 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 47 smallest gap 2.9e-01; vertex 14651 chart 78 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 3.3e-01; vertex 14008 chart 127 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.0e-02; vertex 32082 chart 114 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 50 smallest gap 4.6e-01; vertex 34385 chart 57 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.9e-01; vertex 997 chart 22 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.8e-02; vertex 29920 chart 117 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 140 smallest gap 2.5e-01; vertex 14518 chart 54 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap 3.8e-06; vertex 33604 chart 136 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 32 time 70 smallest gap 3.8e-01; vertex 14912 chart 130 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 3.2e-01; vertex 17509 chart 124 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 2.8e-01; vertex 14816 chart 130 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.2e-01; vertex 52 chart 127 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.5e-02; vertex 30762 chart 47 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 110 smallest gap 3.2e-01; vertex 1619 chart 19 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 29 smallest gap 1.5e-01; vertex 8602 chart 124 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.8e-01; vertex 3484 chart 45 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 147 smallest gap 1.8e-01; vertex 14890 chart 130 settled 0 fails (iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.1e-01; vertex 36289 chart 84 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.6e-01; vertex 7653 chart 66 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 57 smallest gap 1.5e-02; vertex 39460 chart 15 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 218 smallest gap 3.9e-01; vertex 13341 chart 2 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-02; vertex 14897 chart 3 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.1e-01; vertex 3170 chart 57 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 2.0e-01; vertex 29236 chart 0 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 3.2e-01.

## Places

Sheets 3. Punctures: drop 15, collision 20, w_meets 25, total 60. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -1+0i: [2, 1]; y = 1+0i: [2, 1]; y = 1.32891+0.109898i: [2, 1]; y = 1.32891-0.109898i: [2, 1]; y = -1.01641+0.302839i: [2, 1]; y = -1.01641-0.302839i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 2.10384, 2.14145, 2.40472, 3.03340, 3.28880, 3.62284, 4.04029, 4.13841, 4.20767, 4.28290, 4.29155, 4.29495, 4.60792, 4.80943, 4.85941, 4.86977, 4.97927, 5.28246, 5.29650, 5.37795.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1720320 | 5576ad3edba08578 |
| data/chart_map.png | 69174 | 47476adae03acf05 |
| data/chart_meta.json | 48411 | 91da0a9334381de3 |
| data/conformal_data.js | 32107 | 27d508ef71fb5a28 |
| data/curve_data.js | 3846 | 28e09afe0d28f25f |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 26, mono 3, metric 18, group 19, charts 13, page 1, browser 555, gate 304, gate31 657, gate35 162, gate41 170, gate42 515, gate43 160, gate-dyn 88. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0279/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0279/). The other variables on the model: t = (-2*x*y**2 + x*y + x + 2*y**2 - y)/(x*y**2 - x*y - x - y**2 + y); x5 = (x*y**2 + x*y + x - y**2 - y)/(x*y + x - y); x6 = (x*y**2 - x*y - x - y**2 + y)/(2*x*y**2 - x*y - x - 2*y**2 + y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 2 from genus on file (site/data/census.json, raw, modulo two primes); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 15 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8171, disc off centre 0.8204, dynamical plane start 0.7652, off centre 0.9996; before: agreement: disc start 0.8171, disc off centre 0.8204, dynamical plane start 0.7652, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 5576ad3edba08578, data/chart_map.png 47476adae03acf05, data/chart_meta.json 91da0a9334381de3, data/conformal_data.js 27d508ef71fb5a28, data/curve_data.js 28e09afe0d28f25f. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
