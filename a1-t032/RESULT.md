# A1-t032: page for the genus 3 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Member A1-p0108 of A1-p0076, A1-p0089, A1-p0095, A1-p0108, stratum A1, tau [3, 4, 5, 1, 3, 1]. x: x = x4 = position of vertex 4 (frame of A1-p0076: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-t032.json --h 0.06`; builder commit 960193e18; spec sha256 35e4a7fa7dff724c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 28618, E 85866, F 57244, chi -4, bad edges 0, components 1, links ok True; final mesh: V 45392, E 136188, F 90792, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 57 of 57 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 7, 'w_meets': 21, 'total': 48}; spec {'drop': 20, 'collision': 7, 'w_meets': 21, 'total': 48} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 3.61e-40 (160 bits) | yes |
| U2 | < 1e-8 | 6.04e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.14e-37; 9 vertex cycles, error 1.69e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.42e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9252 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7696, median 3.8e-06, max 5.1e-05, over 1e-3: 0; x: n 7696, median 4.3e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 116601, median 3.8e-06, max 5.1e-05; x: n 116601, median 4.2e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.1e-05, 2.6e-05; max x 4.0e-05, 1.2e-04, 1.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8747; holes 0; 125 charts | yes |
| P1 | < 1e-30 | closing errors 1.11e-79, 5.95e-78, 1.77e-80, 5.43e-80, 6.72e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8830, disc off centre 0.8936, dynamical plane start 0.9948, off centre 0.8872 | **NO** |
| V2s start view | raw, no level | 1293 of 1298 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1402 of 1405 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.8e+01, over 1e-4: 0.61 %, over 1e-3: 0.28 %; cycle used for captures: max 1.8e+01, over 1e-4: 0.61 %, over 1e-3: 0.22 % | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1655612 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1533 conditioned points differ, 467 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1527 conditioned points differ, 473 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1528 conditioned points differ, 472 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1497 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 5 of 1515 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1493 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 5 of 1518 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1448 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 6 of 1478 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1492; G1s: 1 of 1495; left out: 41; conditioned points where a change of 1e-14 changes the reference: 15 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1500; G1s: 0 of 1500; left out: 27; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1505; G1s: 1 of 1509; left out: 23; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1889, 0 of 572, 0 of 1816; conditioned 0 of 1904, 0 of 588, 0 of 1839 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 15897 | 5.5e-06 | 4.0e-05 | 1.0e+00 | 35 |
| 0.02 to 0.05 | 9330 | 6.0e-06 | 1.9e-04 | 1.0e+00 | 24 |
| 0.05 to 0.1 | 8962 | 6.9e-06 | 6.7e-05 | 1.2e-04 | 0 |
| 0.1 to 0.3 | 44039 | 7.5e-06 | 1.1e-04 | 3.6e-04 | 0 |
| 0.3 to 99 | 38213 | 6.7e-06 | 5.4e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 4.4e-01, 8.5e-01; after the root step 2.0e-17, 4.4e-01, 8.5e-01.

G1, conditioned points that differ (all seeds): vertex 31087 chart 58 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 32 time 106 smallest gap 1.2e-01; vertex 40577 chart 124 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 8.7e-02; vertex 41495 chart 115 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 72 smallest gap 2.9e-01; vertex 9181 chart 16 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.6e-02; vertex 14690 chart 6 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 93 smallest gap 6.9e-01; vertex 12362 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.2e-01; vertex 42044 chart 84 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 69 smallest gap 3.7e-01; vertex 13082 chart 106 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 120 smallest gap 1.7e-01; vertex 9750 chart 8 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 26 smallest gap 4.4e-01; vertex 12068 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 2.2e-01; vertex 4416 chart 2 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 31 smallest gap 5.0e-01; vertex 29352 chart 91 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 32 time 241 smallest gap 5.9e-01; vertex 12396 chart 68 settled 0 fails (v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.2e-01; vertex 7037 chart 60 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 32 time 142 smallest gap 6.0e-01; vertex 41495 chart 115 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 72 smallest gap 2.9e-01; vertex 41495 chart 115 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 72 smallest gap 2.9e-01; vertex 28090 chart 44 settled 0 fails (iii, iv) exact 0 GPU 2 CPU 2 time 600 smallest gap 2.5e-10; vertex 1633 chart 88 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 146 smallest gap 4.3e-01; vertex 19421 chart 64 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.0e-01; vertex 28043 chart 44 settled 0 fails (v) exact 0 GPU 2 CPU 0 time 600 smallest gap 3.5e-08; vertex 42044 chart 84 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 69 smallest gap 3.7e-01; vertex 13574 chart 41 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 30 smallest gap 4.1e-01; vertex 12457 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.2e-01; vertex 31087 chart 58 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 32 time 106 smallest gap 1.2e-01; vertex 6105 chart 82 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 37 smallest gap 2.0e-01; vertex 35404 chart 39 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 34 time 216 smallest gap 2.8e-01; vertex 12475 chart 68 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.2e-01; vertex 1633 chart 88 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 146 smallest gap 4.3e-01; vertex 28090 chart 44 settled 0 fails (iii, iv) exact 0 GPU 2 CPU 2 time 600 smallest gap 2.5e-10.

## Places

Sheets 3. Punctures: drop 20, collision 7, w_meets 21, total 48. 0/0 places: 17. Cycle types over the branch candidates that are not trivial: y = 0.232828+0i: [2, 1]; y = 2.13271+0.157182i: [2, 1]; y = 2.13271-0.157182i: [2, 1]; y = 0.495439+0.380151i: [2, 1]; y = 0.495439-0.380151i: [2, 1]; y = 0.416478+1.13911i: [2, 1]; y = 0.416478-1.13911i: [2, 1]; y = 1.08896+1.44517i: [2, 1]; y = 1.08896-1.44517i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 3.23892, 3.41340, 3.42419, 3.68416, 3.88737, 3.95420, 4.17134, 4.26683, 4.45424, 4.47158, 4.48894, 4.60233, 4.72625, 4.85898, 4.94652, 4.98280, 5.09778, 5.13336, 5.20633, 5.56033.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1536000 | 0ea06cec674fb592 |
| data/chart_map.png | 28400 | a1b400cd0d7b83c4 |
| data/chart_meta.json | 45415 | 1e84ee68c5f7afe9 |
| data/conformal_data.js | 32492 | bbbe2d762c7a6d59 |
| data/curve_data.js | 36867 | 3c49d56ccc81d940 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 21, mono 3, metric 13, group 46, charts 16, page 1, browser 1138, gate 183, gate31 253, gate35 251, gate41 127, gate42 126, gate43 134, gate-dyn 80. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-t032/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-t032/). The other variables on the model: t = (16*x**3*y - 14*x**3 + 16*x**2*y**2 - 32*x**2*y + 21*x**2 + 8*x*y**4 - 28*x*y**3 + 32*x*y**2 - 20*x*y + 14*x + 4*y**4 - 16*y**3 + 23*y**2 - 14*y)/(3*x**3 + 8*x**2*y - 8*x**2 + 5*x*y**2 - 10*x*y + 4*x + 2*y**2 - 4*y); x5 = (16*x**4*y - 8*x**4 + 16*x**3*y**2 + 8*x**3*y - x**3 + 8*x**2*y**4 - 28*x**2*y**3 + 66*x**2*y**2 - 64*x**2*y + 26*x**2 + 16*x*y**4 - 64*x*y**3 + 113*x*y**2 - 98*x*y + 16*x + 8*y**2 - 16*y)/(15*x**2 + 4*x*y + 20*x + 13*y**2 - 20*y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from 43f55ea4:runs/2026-12-21-genus-modp/genus_modp.json (row A1-t032; exact places mod 536870909 and 536870879); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Map = s o f, f the map of the representative A1-p0076, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['15*x**3*y + 4*x**2*y**2 + 20*x**2*y + 13*x*y**3 - 20*x*y**2', '-16*x**5*y**2 + 8*x**5*y - 16*x**4*y**3 - 8*x**4*y**2 + x**4*y - 8*x**3*y**5 + 28*x**3*y**4 - 66*x**3*y**3 + 64*x**3*y**2 - 26*x**3*y - 16*x**2*y**5 + 64*x**2*y**4 - 113*x**2*y**3 + 98*x**2*y**2 - 16*x**2*y - 8*x*y**3 + 16*x*y**2', '-16*x**4*y + 8*x**4 - 16*x**3*y**2 - 8*x**3*y + 16*x**3 - 8*x**2*y**4 + 28*x**2*y**3 - 66*x**2*y**2 + 83*x**2*y - 6*x**2 - 16*x*y**4 + 64*x*y**3 - 96*x*y**2 + 98*x*y - 16*x + 13*y**3 - 28*y**2 + 16*y', '-15*x**3*y - 4*x**2*y**2 - 20*x**2*y - 13*x*y**3 + 20*x*y**2']; labels representative -> member: {"0": 1, "1": 0, "2": 2, "3": 5, "4": 3, "5": 4}.

## Counts of this version (24 December 2026)

Whole area In the count of the left picture 8 of 4839 clear-cut points (1.7 per 1000) have a wrong colour. The level of 1 per 1000 is missed, and the count has fewer than the 5000 clear-cut points the rule asks for. Counted by the session that built the page, not yet by a second one.. Second sample 48 of 1639 wrong, near punctures (1e-5 to 10^-1.5) 66 of 406. V2 0.8830, 0.8936, 0.9948, 0.8872 (level 0.90: FAILED in three views); on clear-cut cells 0.9960, 0.9979 (left pictures), 0.9998, 0.9972 (dynamical planes); level 0.999: FAILED in three views. Close-up 8.6e-5 at 58 places. Not had: count by a second session. Source: atlas-p5-a1-3 48e4f6649, runs/2026-12-22-pages-a13/REGISTRATION.md, Addenda 8 to 13, lc/count/A1-t032_count.log; result.md, Amendment 49.
