# A1-p0327s: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0327 of A1-p0327, stratum A1, tau [3, 4, 5, 1, 4, 6, 5]. x: y = x5 = position of vertex 5 (same frame). y: x = x3 = position of vertex 3 (frame of A1-p0327: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity).

Command: `python3 builder/build.py specs/A1-p0327s.json --h 0.06`; builder commit b18097e98; spec sha256 cfbfc56484b2ed84. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 64176, E 192558, F 128372, chi -10, bad edges 0, components 1, links ok True; final mesh: V 93719, E 281187, F 187458, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 84 of 84 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 15, 'w_meets': 31, 'total': 68}; spec {'drop': 22, 'collision': 15, 'w_meets': 31, 'total': 68} | yes |
| U1 | < 1e-9 | 1.15e-14 (double), 4.45e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.77e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.44e-35; 21 vertex cycles, error 2.02e-34 | yes |
| U4 | < 1e-8; 0; -10 | area difference 3.51e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.0681 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7691, median 3.9e-06, max 5.2e-05, over 1e-3: 0; x: n 7691, median 3.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 240788, median 3.8e-06, max 6.7e-05; x: n 240788, median 3.9e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 3.6e-05; max x 2.4e-05, 6.2e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8996; holes 0; 206 charts | yes |
| P1 | < 1e-30 | closing errors 3.59e-79, 2.97e-78, 5.21e-79, 9.18e-79, 7.85e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1798 of 1798 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2771987 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 2 of 1996 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1994 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1998 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1994; G1s: 0 of 1994; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1991; G1s: 1 of 1992; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1991; G1s: 2 of 1991; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 27683 | 7.1e-06 | 9.9e-01 | 1.0e+00 | 1330 |
| 0.02 to 0.05 | 17052 | 7.9e-06 | 1.0e+00 | 1.0e+00 | 793 |
| 0.05 to 0.1 | 15058 | 8.0e-06 | 1.0e+00 | 1.0e+00 | 568 |
| 0.1 to 0.3 | 55444 | 8.5e-06 | 1.0e+00 | 1.0e+00 | 1304 |
| 0.3 to 99 | 125292 | 6.6e-06 | 1.0e+00 | 1.0e+00 | 3045 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.8e-07, 9.8e-01, 1.0e+00; after the root step 1.7e-17, 9.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 64115 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 64137 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 64133 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 64157 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 64115 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 64157 chart 117 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan.

## Places

Sheets 5. Punctures: drop 22, collision 15, w_meets 31, total 68. 0/0 places: 16. Cycle types over the branch candidates that are not trivial: y = 0.807277+0i: [2, 1, 1, 1]; y = 0.284372+0.163377i: [2, 1, 1, 1]; y = 0.284372-0.163377i: [2, 1, 1, 1]; y = 0.372232+0.234538i: [2, 1, 1, 1]; y = 0.372232-0.234538i: [2, 1, 1, 1]; y = 2.17622+0.245757i: [2, 1, 1, 1]; y = 2.17622-0.245757i: [2, 1, 1, 1]; y = 0.403928+0.267522i: [2, 1, 1, 1]; y = 0.403928-0.267522i: [2, 1, 1, 1]; y = 1.89125+0.569971i: [2, 1, 1, 1]; y = 1.89125-0.569971i: [2, 1, 1, 1]; y = -0.264053+0.953194i: [2, 1, 1, 1]; y = -0.264053-0.953194i: [2, 1, 1, 1]; y = 1.2648+1.15535i: [2, 1, 1, 1]; y = 1.2648-1.15535i: [2, 1, 1, 1]; y = -0.717578+1.51029i: [2, 1, 1, 1]; y = -0.717578-1.51029i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1]; y = inf: [3, 1, 1].

Shortest distinct translation lengths: 3.54507, 3.83787, 4.06606, 4.18047, 4.32205, 4.47885, 4.51782, 4.67056, 4.95424, 5.13480, 5.16534, 5.18448, 5.20657, 5.28286, 5.30633, 5.34513, 5.34980, 5.36476, 5.36541, 5.43243.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2543616 | f2f2ef14cda7c8b0 |
| data/chart_map.png | 91232 | 4ebe5220c0cfe864 |
| data/chart_meta.json | 78563 | 6fb5a604b6de81f9 |
| data/conformal_data.js | 55116 | cbd8e0f9522aa864 |
| data/curve_data.js | 106580 | 34b53937aa04cc14 |

Total 2.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 53, mono 9, metric 134, group 346, charts 48, page 1, browser 1067, gate 167, gate31 170, gate35 174, gate41 167, gate42 168, gate43 166, gate-dyn 71. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0327/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x5) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0327/). The other variables on the model: t = (2*x**8*y - 2*x**8 + 2*x**7*y**2 - 12*x**7*y + 10*x**7 - x**6*y**4 + 2*x**6*y**3 - 11*x**6*y**2 + 32*x**6*y - 20*x**6 + 2*x**5*y**4 - 4*x**5*y**3 + 20*x**5*y**2 - 48*x**5*y + 24*x**5 - x**4*y**4 + 3*x**4*y**3 - 22*x**4*y**2 + 50*x**4*y - 24*x**4 + x**3*y**4 - 3*x**3*y**3 + 20*x**3*y**2 - 44*x**3*y + 20*x**3 - x**2*y**4 + 2*x**2*y**3 - 14*x**2*y**2 + 32*x**2*y - 12*x**2 + 8*x*y**2 - 18*x*y + 5*x - 4*y**2 + 5*y)/(x**2 + 3*x*y - 2*x + y**2 - 2*y); x4 = (x**2*y - x**2 + x*y**2 - 3*x*y + 2*x - y**2 + 2*y)/(x*y - x - y); x6 = (x**2*y - x**2 + x*y**2 - 3*x*y + 2*x - y**2 + 2*y)/(2*x**2*y - 2*x**2 + 2*x*y**2 - 5*x*y + 3*x - 2*y**2 + 3*y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 6 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17). Base and fibre exchanged (runs/2026-12-22-mesh-2, Addendum 46, scripts/swap_spec.py): x and y of A1-p0327.json swapped.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin f2f2ef14cda7c8b0, data/chart_map.png 4ebe5220c0cfe864, data/chart_meta.json 6fb5a604b6de81f9, data/conformal_data.js cbd8e0f9522aa864, data/curve_data.js 34b53937aa04cc14. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
