# A1-p0159: page for the genus 16 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V4; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0159 of A1-p0159, stratum A1, tau [0, 3, 4, 3, 5, 1]. x: position of vertex 3 (frame of A1-p0159: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0159.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 5510a4757d333d59. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -30 | cover: V 122612, E 367926, F 245284, chi -30, bad edges 0, components 1, links ok True; final mesh: V 227476, E 682518, F 455012, chi -30, bad edges 0, components 1, links ok True | yes |
| M2 | = 16; true; true | genus by Riemann-Hurwitz 16.0 (builder), 16.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 114 of 114 candidates equal | yes |
| M4 | equal where given | computed {'drop': 29, 'collision': 0, 'w_meets': 59, 'total': 88}; spec gives none | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 4.54e-39 (160 bits) | yes |
| U2 | < 1e-8 | -5.68e-14; area 188.495559215388 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.95e-35; 62 vertex cycles, error 1.89e-31 | yes |
| U4 | < 1e-8; 0; -30 | area difference 2.84e-14; 186 faces, 0 without partner; V - E + F = -30; circumradius 5.5472 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7833, median 3.6e-06, max 3.0e-05, over 1e-3: 0; x: n 7833, median 3.9e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 594170, median 3.6e-06, max 5.6e-05; x: n 594170, median 3.8e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.1e-05, 3.2e-05; max x 7.9e-05, 1.6e-04, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8839; holes 0; 319 charts | yes |
| P1 | < 1e-30 | closing errors 4.17e-80, 1.41e-79, 1.56e-81, 1.27e-80, 8.59e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9834, disc off centre 0.9939, dynamical plane start 0.8464, off centre 1.0000 | **NO** |
| V2s start view | raw, no level | 1724 of 1727 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1765 of 1768 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 198 of 200 | **NO** |
| D1 | <= 10e6 | 4270359 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1947 conditioned points differ, 53 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1952 conditioned points differ, 48 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1941 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 0 of 1960 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1922 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 4 of 1947 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1930 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 5 of 1959 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1943; G1s: 0 of 1943; left out: 20; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1928; G1s: 0 of 1928; left out: 19; conditioned points where a change of 1e-14 changes the reference: 12 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1929; G1s: 0 of 1930; left out: 23; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1913, 0 of 34, 0 of 2025; conditioned 0 of 1929, 9 of 68, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 7 of 7 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 5793, G1: 7 of 5862 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 32061 | 1.0e-05 | 9.9e-01 | 1.0e+00 | 1807 |
| 0.02 to 0.05 | 23685 | 7.5e-06 | 9.5e-01 | 1.0e+00 | 2075 |
| 0.05 to 0.1 | 21125 | 8.4e-06 | 7.3e-01 | 9.9e-01 | 1408 |
| 0.1 to 0.3 | 91518 | 6.7e-06 | 1.4e-03 | 1.0e+00 | 659 |
| 0.3 to 99 | 425460 | 5.2e-06 | 3.2e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.9e-08, 3.0e-05, 4.7e-04; after the root step 1.4e-17, 1.1e-16, 4.1e-13.

G1, conditioned points that differ (all seeds): vertex 184400 chart 160 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 224 smallest gap 1.0e+00; vertex 100203 chart 244 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 358 smallest gap 1.0e+00; vertex 176793 chart 244 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 26248 chart 213 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 213382 chart 3 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 88 smallest gap 1.0e+00; vertex 30526 chart 77 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 51854 chart 0 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 188461 chart 77 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 12617 chart 190 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 57 smallest gap 1.0e+00; vertex 14342 chart 24 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 168 smallest gap 1.0e+00; vertex 55677 chart 112 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 10414 chart 113 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 130 smallest gap 1.0e+00; vertex 126600 chart 197 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 85 smallest gap 1.0e+00; vertex 36795 chart 30 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 179 smallest gap 1.0e+00; vertex 150927 chart 322 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 341 smallest gap 1.0e+00; vertex 16708 chart 112 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 7. Punctures: drop 29, collision 0, w_meets 59, total 88. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 2, 2]; y = -0.602073+0i: [2, 1, 1, 1, 1, 1]; y = -0.0286482+0i: [2, 1, 1, 1, 1, 1]; y = 0.417791+0i: [2, 1, 1, 1, 1, 1]; y = 0.70448+0i: [2, 1, 1, 1, 1, 1]; y = 0.80952+0i: [2, 1, 1, 1, 1, 1]; y = 2.45867+0i: [2, 1, 1, 1, 1, 1]; y = 0.45384+0.16475i: [2, 1, 1, 1, 1, 1]; y = 0.45384-0.16475i: [2, 1, 1, 1, 1, 1]; y = 0.467953+0.317909i: [2, 1, 1, 1, 1, 1]; y = 0.467953-0.317909i: [2, 1, 1, 1, 1, 1]; y = 1.06899+0.41584i: [2, 1, 1, 1, 1, 1]; y = 1.06899-0.41584i: [2, 1, 1, 1, 1, 1]; y = 1.41185+0.459739i: [2, 1, 1, 1, 1, 1]; y = 1.41185-0.459739i: [2, 1, 1, 1, 1, 1]; y = 0.817964+0.557686i: [2, 1, 1, 1, 1, 1]; y = 0.817964-0.557686i: [2, 1, 1, 1, 1, 1]; y = 0.343373+0.666994i: [2, 1, 1, 1, 1, 1]; y = 0.343373-0.666994i: [2, 1, 1, 1, 1, 1]; y = 1.32152+0.747123i: [2, 1, 1, 1, 1, 1]; y = 1.32152-0.747123i: [2, 1, 1, 1, 1, 1]; y = -1.06001+0.756659i: [2, 1, 1, 1, 1, 1]; y = -1.06001-0.756659i: [2, 1, 1, 1, 1, 1]; y = 3.13297+0.994487i: [2, 1, 1, 1, 1, 1]; y = 3.13297-0.994487i: [2, 1, 1, 1, 1, 1]; y = 0.711029+1.02816i: [2, 1, 1, 1, 1, 1]; y = 0.711029-1.02816i: [2, 1, 1, 1, 1, 1]; y = 0.813822+1.23909i: [2, 1, 1, 1, 1, 1]; y = 0.813822-1.23909i: [2, 1, 1, 1, 1, 1]; y = 2.55528+1.46104i: [2, 1, 1, 1, 1, 1]; y = 2.55528-1.46104i: [2, 1, 1, 1, 1, 1]; y = -0.520777+1.72069i: [2, 1, 1, 1, 1, 1]; y = -0.520777-1.72069i: [2, 1, 1, 1, 1, 1]; y = -1.58163+2.55065i: [2, 1, 1, 1, 1, 1]; y = -1.58163-2.55065i: [2, 1, 1, 1, 1, 1]; y = 1.94322+3.41997i: [2, 1, 1, 1, 1, 1]; y = 1.94322-3.41997i: [2, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1, 1]; y = inf: [3, 1, 1, 1, 1].

Shortest distinct translation lengths: 4.17822, 4.46516, 4.79942, 4.92395, 4.93908, 5.24284, 5.32668, 5.45767, 5.46831, 5.51642, 5.61616, 5.78179, 5.80888, 5.81776, 5.82157, 5.84217, 5.95142, 5.99590.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3969024 | 93e58ee2fe10b3ff |
| data/chart_map.png | 105186 | db96035792c91357 |
| data/chart_meta.json | 132985 | ae219aa765cd7fc8 |
| data/conformal_data.js | 110714 | e5d6096bd2523809 |
| data/curve_data.js | 38821 | 12c90e7fc5c27c0e |

Total 4.4 MB (limit 10 MB). Seconds per stage: spec 0, browser 511. Peak memory of one process 0.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9834, disc off centre 0.9939, dynamical plane start 0.8464, off centre 1.0000; before: agreement: disc start 0.9834, disc off centre 0.9939, dynamical plane start 0.8464, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 93e58ee2fe10b3ff, data/chart_map.png db96035792c91357, data/chart_meta.json ae219aa765cd7fc8, data/conformal_data.js e5d6096bd2523809, data/curve_data.js 12c90e7fc5c27c0e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
