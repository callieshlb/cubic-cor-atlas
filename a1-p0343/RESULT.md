# A1-p0343: page for the genus 8 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0343 of A1-p0343, stratum A1, tau [3, 4, 5, 1, 6, 4, 5]. x: x = x4 = position of vertex 4 (frame of A1-p0343: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0343.json --h 0.06`; builder commit b18097e98; spec sha256 bb0c9e41f7f2fff5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -14 | cover: V 85268, E 255846, F 170564, chi -14, bad edges 0, components 1, links ok True; final mesh: V 137263, E 411831, F 274554, chi -14, bad edges 0, components 1, links ok True | yes |
| M2 | = 8; true; true | genus by Riemann-Hurwitz 8.0 (builder), 8.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 86 of 86 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 15, 'w_meets': 37, 'total': 80}; spec {'drop': 28, 'collision': 15, 'w_meets': 37, 'total': 80} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 3.34e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.27e-13; area 87.964594300514 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.23e-35; 29 vertex cycles, error 4.84e-34 | yes |
| U4 | < 1e-8; 0; -14 | area difference 4.85e-12; 90 faces, 0 without partner; V - E + F = -14; circumradius 4.5831 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7816, median 3.7e-06, max 4.8e-05, over 1e-3: 0; x: n 7816, median 4.1e-06, max 3.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 358216, median 3.7e-06, max 6.4e-05; x: n 358216, median 4.1e-06, max 4.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 3.0e-05; max x 1.5e-04, 3.2e-04, 4.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8986; holes 0; 207 charts | yes |
| P1 | < 1e-30 | closing errors 3.76e-80, 7.29e-78, 2.07e-79, 7.67e-81, 1.29e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1798 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1798 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2794630 bytes | yes |
| G1 | 0 (seed 32) | 9 of 1985 conditioned points differ, 15 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 11 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 9 of 1984 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 9 of 1987 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 10 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 13 of 1986 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 6 of 1990 settled points differ (in double: 1); conditioned (G1) points left out: 2; G1 on this seed: 6 of 1992 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 9 of 1984; G1s: 9 of 1985; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 11 of 1988; G1s: 11 of 1988; left out: 2; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1995; G1s: 3 of 1996; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 34670 | 7.1e-06 | 9.2e-01 | 1.0e+00 | 878 |
| 0.02 to 0.05 | 19173 | 6.3e-06 | 1.0e+00 | 1.0e+00 | 429 |
| 0.05 to 0.1 | 21722 | 5.5e-06 | 1.1e-03 | 1.0e+00 | 152 |
| 0.1 to 0.3 | 83476 | 8.3e-06 | 2.2e-04 | 7.0e-01 | 86 |
| 0.3 to 99 | 198908 | 6.1e-06 | 4.6e-05 | 2.5e-03 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.5e-08, 8.8e-01, 1.0e+00; after the root step 1.5e-17, 8.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 23882 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 45067 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 29430 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 75012 chart 5 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 80036 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45066 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 45375 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 63309 chart 145 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 124376 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 28110 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40917 chart 5 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 29352 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 96165 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 5670 chart 94 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 342 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45477 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 63326 chart 145 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 42288 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 32886 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45086 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 5730 chart 94 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 80010 chart 94 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 63307 chart 145 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 35478 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 27708 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45345 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 95417 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 63312 chart 145 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45146 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 38706 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45337 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 45207 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 40218 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 22284 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 63223 chart 145 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 114077 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 61761 chart 157 settled 1 fails () exact 0 GPU 4 CPU 0 time 600 smallest gap nan; vertex 63413 chart 145 settled 0 fails (iii, iv, v) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 7014 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45017 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 62957 chart 94 settled 0 fails (iii) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 63297 chart 145 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 39447 chart 5 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 38706 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45247 chart 5 settled 1 fails () exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 61556 chart 67 settled 1 fails () exact 0 GPU 4 CPU 0 time 600 smallest gap nan; vertex 9174 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 120941 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 113183 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 38994 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 80040 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 113183 chart 94 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 28, collision 15, w_meets 37, total 80. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = -17.6443+0i: [2, 1, 1, 1, 1]; y = 0.397773+0i: [2, 1, 1, 1, 1]; y = 1.13358+0i: [2, 1, 1, 1, 1]; y = 19.0352+0i: [2, 1, 1, 1, 1]; y = 0.391607+0.0360863i: [2, 1, 1, 1, 1]; y = 0.391607-0.0360863i: [2, 1, 1, 1, 1]; y = 0.337867+0.0469672i: [2, 1, 1, 1, 1]; y = 0.337867-0.0469672i: [2, 1, 1, 1, 1]; y = 1.9187+0.149128i: [2, 1, 1, 1, 1]; y = 1.9187-0.149128i: [2, 1, 1, 1, 1]; y = 0.70657+0.260552i: [2, 1, 1, 1, 1]; y = 0.70657-0.260552i: [2, 1, 1, 1, 1]; y = 0.956212+0.303825i: [2, 1, 1, 1, 1]; y = 0.956212-0.303825i: [2, 1, 1, 1, 1]; y = 0.231103+0.524249i: [2, 1, 1, 1, 1]; y = 0.231103-0.524249i: [2, 1, 1, 1, 1]; y = 0.307728+0.751693i: [2, 1, 1, 1, 1]; y = 0.307728-0.751693i: [2, 1, 1, 1, 1]; y = 1.52191+0.914196i: [2, 1, 1, 1, 1]; y = 1.52191-0.914196i: [2, 1, 1, 1, 1]; y = 0.98241+1.00207i: [2, 1, 1, 1, 1]; y = 0.98241-1.00207i: [2, 1, 1, 1, 1]; y = 2.21813+1.29992i: [2, 1, 1, 1, 1]; y = 2.21813-1.29992i: [2, 1, 1, 1, 1]; y = 0.333333+0i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.89499, 4.25304, 4.33559, 4.38024, 4.40448, 4.52104, 4.99344, 5.01959, 5.03156, 5.23081, 5.30938, 5.44877, 5.45482, 5.46744, 5.49093, 5.49325, 5.52694, 5.57870, 5.58970, 5.61168.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2543616 | e5c0e81353c91e0a |
| data/chart_map.png | 90537 | aa121d178302f4a5 |
| data/chart_meta.json | 83190 | 7f004b2d6a8eb616 |
| data/conformal_data.js | 70387 | 71c5801b9f098be1 |
| data/curve_data.js | 34583 | 3193d9c8f532a31e |

Total 2.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 76, mono 6, metric 178, group 454, charts 77, page 1, browser 1571, gate 552, gate31 598, gate35 577, gate41 520, gate42 516, gate43 538, gate-dyn 401. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0343/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0343/). The other variables on the model: t = (-3*x*y**2 + 6*x*y - 2*x + 3*y**3 - 6*y**2 + 3*y - 1)/(x*y**2 - 3*x*y + x - y**3 + 2*y**2); x5 = (x*y**2 - 3*x*y + x - y**3 + 2*y**2)/(x*y**2 - y**3 + 2*y**2 - 3*y + 1); x6 = (x*y**2 - 3*x*y + x - y**3 + 2*y**2)/(3*x*y**2 - 6*x*y + 2*x - 3*y**3 + 6*y**2 - 3*y + 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 8 from genus on file (census, raw, one session); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 28 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e5c0e81353c91e0a, data/chart_map.png aa121d178302f4a5, data/chart_meta.json 7f004b2d6a8eb616, data/conformal_data.js 71c5801b9f098be1, data/curve_data.js 3193d9c8f532a31e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
