# A1-p0315: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0315 of A1-p0315, stratum A1, tau [3, 4, 5, 0, 5, 6, 4]. x: x = x6 = position of vertex 6 (frame of A1-p0315: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0315.json --h 0.06`; builder commit e515b1b01; spec sha256 960256dcd60357b3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 37780, E 113352, F 75568, chi -4, bad edges 0, components 1, links ok True; final mesh: V 57212, E 171648, F 114432, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 12, 'w_meets': 22, 'total': 52}; spec {'drop': 18, 'collision': 12, 'w_meets': 22, 'total': 52} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 6.05e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.07e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.44e-35; 11 vertex cycles, error 6.97e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -9.95e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7270 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7879, median 4.0e-06, max 7.2e-05, over 1e-3: 0; x: n 7879, median 4.3e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 150283, median 3.9e-06, max 1.2e-04; x: n 150283, median 4.2e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 2.2e-05, 5.2e-05; max x 3.2e-05, 8.0e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8743; holes 0; 163 charts | yes |
| P1 | < 1e-30 | closing errors 2.16e-80, 1.51e-78, 5.37e-80, 1.12e-79, 1.1e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8681, disc off centre 0.8714, dynamical plane start 0.6068, off centre 0.9931 | **NO** |
| V2s start view | raw, no level | 1228 of 1242 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1260 of 1280 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.0e-02, over 1e-4: 0.61 %, over 1e-3: 0.22 %; cycle used for captures: max 1.0e-02, over 1e-4: 0.55 %, over 1e-3: 0.22 % | yes |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2176111 bytes | yes |
| G1 | 0 (seed 32) | 12 of 1488 conditioned points differ, 512 unconditioned; page data read in double: 14 | **NO** |
| G1 seed 31 | 0 (seed 31) | 13 of 1503 conditioned points differ, 497 unconditioned; page data read in double: 13 | **NO** |
| G1 seed 35 | 0 (seed 35) | 12 of 1491 conditioned points differ, 509 unconditioned; page data read in double: 14 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1399 settled points differ (in double: 0); conditioned (G1) points left out: 64; G1 on this seed: 21 of 1463 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1408 settled points differ (in double: 0); conditioned (G1) points left out: 60; G1 on this seed: 10 of 1468 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1411 settled points differ (in double: 0); conditioned (G1) points left out: 57; G1 on this seed: 15 of 1468 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1437; G1s: 0 of 1439; left out: 51; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1436; G1s: 0 of 1442; left out: 67; conditioned points where a change of 1e-14 changes the reference: 22 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1429; G1s: 1 of 1433; left out: 62; conditioned points where a change of 1e-14 changes the reference: 20 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1740, 0 of 596, 0 of 1770; conditioned 0 of 1765, 5 of 624, 0 of 1805 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22994 | 9.2e-06 | 1.0e+00 | 1.0e+00 | 288 |
| 0.02 to 0.05 | 12680 | 9.6e-06 | 1.0e+00 | 1.0e+00 | 682 |
| 0.05 to 0.1 | 16516 | 8.8e-06 | 1.0e+00 | 1.0e+00 | 418 |
| 0.1 to 0.3 | 55359 | 7.3e-06 | 1.6e-04 | 1.6e-01 | 1 |
| 0.3 to 99 | 42555 | 6.2e-06 | 6.1e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.3e-07, 7.5e-02, 1.4e-01; after the root step 2.0e-17, 7.5e-02, 1.4e-01.

G1, conditioned points that differ (all seeds): vertex 12166 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 7.5e-01; vertex 45163 chart 112 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 103 smallest gap 9.6e-01; vertex 6172 chart 9 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 166 smallest gap 1.0e+00; vertex 52512 chart 81 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 4.3e-01; vertex 3812 chart 63 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 118 smallest gap 1.0e+00; vertex 48044 chart 124 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 202 smallest gap 5.2e-01; vertex 16458 chart 90 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 6.6e-01; vertex 49897 chart 8 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 29 smallest gap 8.5e-01; vertex 40975 chart 136 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 118 smallest gap 8.9e-01; vertex 41686 chart 100 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 0 time 81 smallest gap 9.8e-01; vertex 39919 chart 65 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.1e-01; vertex 16309 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 7.6e-01; vertex 44962 chart 92 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 134 smallest gap 4.4e-01; vertex 16309 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 7.6e-01; vertex 46570 chart 124 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 220 smallest gap 4.1e-01; vertex 45851 chart 43 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 3.2e-01; vertex 12166 chart 3 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 7.5e-01; vertex 10669 chart 124 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 93 smallest gap 4.2e-01; vertex 13926 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 7.4e-01; vertex 21244 chart 70 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 7.0e-01; vertex 3964 chart 30 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 70 smallest gap 9.1e-01; vertex 17879 chart 76 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 23 smallest gap 9.7e-01; vertex 31687 chart 155 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.9e-01; vertex 5889 chart 76 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 110 smallest gap 9.7e-01; vertex 42912 chart 108 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 8.7e-01; vertex 51131 chart 10 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 225 smallest gap 3.8e-01; vertex 6494 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 5.8e-01; vertex 53560 chart 76 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 9.8e-01; vertex 16807 chart 122 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 7.9e-02; vertex 54167 chart 92 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 186 smallest gap 3.4e-01; vertex 6196 chart 76 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 83 smallest gap 9.8e-01; vertex 10676 chart 100 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 148 smallest gap 1.0e+00; vertex 39457 chart 36 settled 0 fails (iii) exact 32 GPU 33 CPU 0 time 230 smallest gap 6.0e-01; vertex 56635 chart 154 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 37 smallest gap 8.5e-01; vertex 51572 chart 4 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 60 smallest gap 5.8e-01; vertex 16615 chart 43 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 4.5e-01; vertex 38803 chart 2 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 89 smallest gap 8.6e-01; vertex 50858 chart 81 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 20 smallest gap 5.1e-01; vertex 49897 chart 8 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 29 smallest gap 8.5e-01; vertex 53560 chart 76 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 9.8e-01; vertex 32003 chart 118 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 224 smallest gap 7.9e-01; vertex 1853 chart 13 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 36 smallest gap 5.5e-01; vertex 51140 chart 73 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 119 smallest gap 9.8e-01; vertex 13926 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 7.4e-01; vertex 10244 chart 85 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.6e-01; vertex 2506 chart 65 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 50 smallest gap 7.3e-01; vertex 16595 chart 43 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 78 smallest gap 6.2e-01; vertex 28690 chart 118 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 75 smallest gap 5.2e-01; vertex 4719 chart 129 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 35 smallest gap 4.3e-01; vertex 43490 chart 79 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 9.4e-01; vertex 30279 chart 68 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 123 smallest gap 9.6e-01; vertex 20973 chart 129 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 72 smallest gap 4.8e-01; vertex 5016 chart 52 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 6.7e-01; vertex 42317 chart 30 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 65 smallest gap 9.2e-01; vertex 26217 chart 74 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 105 smallest gap 4.9e-01; vertex 4514 chart 89 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 8.6e-01; vertex 17882 chart 76 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 63 smallest gap 9.7e-01; vertex 51939 chart 18 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 7.8e-01; vertex 9280 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 1.0e+00; vertex 55760 chart 112 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 9.8e-01; vertex 50840 chart 71 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 118 smallest gap 9.9e-01; vertex 5383 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 63 smallest gap 7.7e-01; vertex 9960 chart 91 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 90 smallest gap 9.0e-01; vertex 6641 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 46 smallest gap 8.6e-01; vertex 53560 chart 76 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 9.8e-01; vertex 21027 chart 129 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 95 smallest gap 4.8e-01; vertex 51431 chart 43 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 5.2e-01; vertex 20619 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 70 smallest gap 4.8e-01; vertex 53560 chart 76 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 9.8e-01; vertex 48364 chart 122 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.4e-01; vertex 42973 chart 108 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 165 smallest gap 8.7e-01; vertex 47844 chart 112 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 59 smallest gap 9.9e-01; vertex 56571 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 53 smallest gap 8.3e-01; vertex 11684 chart 49 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 123 smallest gap 5.1e-01; vertex 15997 chart 85 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 4.9e-01; vertex 20396 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 58 smallest gap 4.8e-01; vertex 43134 chart 112 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 74 smallest gap 9.9e-01; vertex 9280 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 1.0e+00; vertex 35030 chart 74 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 94 smallest gap 6.9e-01; vertex 40217 chart 135 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.5e-01; vertex 37826 chart 135 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.5e-01; vertex 30058 chart 100 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.6e-01; vertex 53279 chart 129 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 25 smallest gap 4.7e-01.

## Places

Sheets 4. Punctures: drop 18, collision 12, w_meets 22, total 52. 0/0 places: 15. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -3.95924+0i: [2, 1, 1]; y = 0.914122+0i: [2, 1, 1]; y = 1.78572+0.0927178i: [2, 1, 1]; y = 1.78572-0.0927178i: [2, 1, 1]; y = 0.236836+0.501159i: [2, 1, 1]; y = 0.236836-0.501159i: [2, 1, 1]; y = -1+0i: [2, 2]; y = 1+0i: [2, 1, 1]; y = inf: [3, 1].

Shortest distinct translation lengths: 3.50879, 3.50903, 3.61208, 3.96648, 4.15187, 4.23969, 4.25712, 4.31474, 4.32780, 4.43549, 4.68388, 4.96394, 5.15777, 5.17116, 5.17138, 5.39548, 5.39571, 5.50283, 5.73722.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2002944 | fa8f11dd5621488d |
| data/chart_map.png | 76605 | 083d1abf4dfe96f2 |
| data/chart_meta.json | 55456 | 2ba6043f7f75265c |
| data/conformal_data.js | 34340 | 51bd3c384525f86c |
| data/curve_data.js | 13989 | 83d6c69ced2ed284 |

Total 2.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 26, mono 9, metric 26, group 54, charts 23, page 1, browser 457, gate 253, gate31 177, gate35 215, gate41 241, gate42 208, gate43 258, gate-dyn 135. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-p0315/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x6, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0315/). The other variables on the model: t = (-2*x - 1)/x; x4 = x/(2*x + 1); x5 = (-2*x**4*y + 4*x**4 + 8*x**3*y**2 - 15*x**3*y + 12*x**3 - 12*x**2*y**3 + 33*x**2*y**2 - 24*x**2*y + 13*x**2 + 8*x*y**4 - 33*x*y**3 + 38*x*y**2 - 9*x*y + 2*x - 2*y**5 + 11*y**4 - 20*y**3 + 12*y**2)/(6*x**2 + 5*x - y + 2) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from census.json (site) RAW, atlas-p5-a1 genus sweep; route E here; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 18 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8681, disc off centre 0.8714, dynamical plane start 0.6068, off centre 0.9931; before: agreement: disc start 0.8681, disc off centre 0.8714, dynamical plane start 0.6068, off centre 0.9931.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin fa8f11dd5621488d, data/chart_map.png 083d1abf4dfe96f2, data/chart_meta.json 2ba6043f7f75265c, data/conformal_data.js 51bd3c384525f86c, data/curve_data.js 83d6c69ced2ed284. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
