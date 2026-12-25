# A1-p0220: page for the genus 12 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 41**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0220 of A1-p0220, stratum A1, tau [0, 3, 4, 0, 5, 6, 3]. x: position of vertex 3 (frame of A1-p0220: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0220.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 80b72f81f437e6e8. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -22 | cover: V 99418, E 298320, F 198880, chi -22, bad edges 0, components 1, links ok True; final mesh: V 183179, E 549603, F 366402, chi -22, bad edges 0, components 1, links ok True | yes |
| M2 | = 12; true; true | genus by Riemann-Hurwitz 12.0 (builder), 12.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 96 of 96 candidates equal | yes |
| M4 | equal where given | computed {'drop': 30, 'collision': 10, 'w_meets': 42, 'total': 82}; spec gives none | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 1.38e-38 (160 bits) | yes |
| U2 | < 1e-8 | 3.69e-13; area 138.230076757951 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.39e-33; 46 vertex cycles, error 2.07e-31 | yes |
| U4 | < 1e-8; 0; -22 | area difference 2.84e-14; 138 faces, 0 without partner; V - E + F = -22; circumradius 5.3442 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7977, median 3.7e-06, max 4.4e-05, over 1e-3: 0; x: n 7977, median 3.9e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 486794, median 3.7e-06, max 5.9e-05; x: n 486794, median 3.9e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.0e-05, 5.9e-05, 5.3e-05; max x 9.2e-05, 1.2e-04, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8868; holes 0; 253 charts | yes |
| P1 | < 1e-30 | closing errors 8.23e-80, 1.73e-80, 4.86e-81, 2.4e-80, 1.02e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9983, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1787 of 1787 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1790 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3400065 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1945 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 4 of 1970 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1941 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1966 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1947 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 3 of 1962 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1942; G1s: 2 of 1942; left out: 27; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1943; G1s: 3 of 1943; left out: 23; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1936; G1s: 2 of 1939; left out: 27; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 13 of 13 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 1 of 5833, G1: 12 of 5898 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 36617 | 1.1e-05 | 9.1e-01 | 1.0e+00 | 1054 |
| 0.02 to 0.05 | 20134 | 1.1e-05 | 9.0e-01 | 1.0e+00 | 1392 |
| 0.05 to 0.1 | 18498 | 1.1e-05 | 5.8e-01 | 1.0e+00 | 422 |
| 0.1 to 0.3 | 89585 | 8.1e-06 | 2.1e-04 | 8.8e-01 | 80 |
| 0.3 to 99 | 321683 | 6.5e-06 | 4.4e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-08, 3.7e-05, 2.5e-04; after the root step 1.4e-17, 1.2e-16, 2.5e-16.

G1, conditioned points that differ (all seeds): vertex 171993 chart 116 settled 1 fails () exact 32 GPU 0 CPU 32 time 400 smallest gap 1.0e+00; vertex 73117 chart 33 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 50457 chart 3 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.0e+00; vertex 99976 chart 62 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 40 smallest gap 1.0e+00; vertex 119533 chart 50 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 152060 chart 138 settled 1 fails () exact 32 GPU 0 CPU 32 time 93 smallest gap 1.0e+00; vertex 50523 chart 3 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.0e+00; vertex 92045 chart 173 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 365 smallest gap 1.0e+00; vertex 176271 chart 81 settled 1 fails () exact 32 GPU 0 CPU 32 time 219 smallest gap 1.0e+00; vertex 148943 chart 150 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 222 smallest gap 1.0e+00; vertex 50536 chart 3 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.0e+00; vertex 151259 chart 111 settled 0 fails (v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 113018 chart 214 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 33 smallest gap 1.0e+00; vertex 116839 chart 116 settled 1 fails () exact 32 GPU 0 CPU 32 time 72 smallest gap 1.0e+00; vertex 108824 chart 203 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 24211 chart 33 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 55 smallest gap 1.0e+00; vertex 11151 chart 252 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 130785 chart 203 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 375 smallest gap 1.0e+00; vertex 121044 chart 138 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 217 smallest gap 1.0e+00; vertex 151259 chart 111 settled 0 fails (v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 6. Punctures: drop 30, collision 10, w_meets 42, total 82. 0/0 places: 15. Cycle types over the branch candidates that are not trivial: y = -8.31637+0i: [2, 1, 1, 1, 1]; y = -0.257449+0i: [2, 1, 1, 1, 1]; y = -0.14098+0i: [2, 1, 1, 1, 1]; y = 0.238807+0i: [2, 1, 1, 1, 1]; y = 0.546548+0i: [2, 1, 1, 1, 1]; y = 0.567261+0i: [2, 1, 1, 1, 1]; y = 0.667792+0i: [2, 1, 1, 1, 1]; y = 1.00052+0.125252i: [2, 1, 1, 1, 1]; y = 1.00052-0.125252i: [2, 1, 1, 1, 1]; y = -0.733463+0.128316i: [2, 1, 1, 1, 1]; y = -0.733463-0.128316i: [2, 1, 1, 1, 1]; y = -0.1739+0.138302i: [2, 1, 1, 1, 1]; y = -0.1739-0.138302i: [2, 1, 1, 1, 1]; y = 0.615261+0.199763i: [2, 1, 1, 1, 1]; y = 0.615261-0.199763i: [2, 1, 1, 1, 1]; y = 0.701467+0.376267i: [2, 1, 1, 1, 1]; y = 0.701467-0.376267i: [2, 1, 1, 1, 1]; y = 0.85131+0.457593i: [2, 1, 1, 1, 1]; y = 0.85131-0.457593i: [2, 1, 1, 1, 1]; y = 0.556622+0.714505i: [2, 1, 1, 1, 1]; y = 0.556622-0.714505i: [2, 1, 1, 1, 1]; y = -0.0466396+1.13489i: [2, 1, 1, 1, 1]; y = -0.0466396-1.13489i: [2, 1, 1, 1, 1]; y = -0.699395+1.18038i: [2, 1, 1, 1, 1]; y = -0.699395-1.18038i: [2, 1, 1, 1, 1]; y = 0.217997+1.30724i: [2, 1, 1, 1, 1]; y = 0.217997-1.30724i: [2, 1, 1, 1, 1]; y = -1.21665+3.05936i: [2, 1, 1, 1, 1]; y = -1.21665-3.05936i: [2, 1, 1, 1, 1]; y = 1+0i: [3, 1, 1, 1]; y = 0.666667+0i: [2, 1, 1, 1, 1]; y = inf: [3, 1, 1, 1].

Shortest distinct translation lengths: 3.17550, 3.71108, 4.09843, 4.65405, 4.71735, 4.74501, 4.76129, 5.05882, 5.08409, 5.10297, 5.21594, 5.25534, 5.25725, 5.48053, 5.48963, 5.51292, 5.56774, 5.66088, 5.67225, 5.81650.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3121152 | 8a767b55c393bf89 |
| data/chart_map.png | 91719 | d6c43421425de8f6 |
| data/chart_meta.json | 105948 | e6a1df190c1fcbdb |
| data/conformal_data.js | 89971 | 7bf8f2b21d679411 |
| data/curve_data.js | 55927 | 6b47e45ec5491cc2 |

Total 3.5 MB (limit 10 MB). Seconds per stage: spec 1, browser 244. Peak memory of one process 0.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9983, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9983, disc off centre 0.9972, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 8a767b55c393bf89, data/chart_map.png d6c43421425de8f6, data/chart_meta.json e6a1df190c1fcbdb, data/conformal_data.js 7bf8f2b21d679411, data/curve_data.js 6b47e45ec5491cc2. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
