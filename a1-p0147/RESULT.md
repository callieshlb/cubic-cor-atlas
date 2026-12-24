# A1-p0147: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 41, G1t seed 42, G1t seed 43**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0147 of A1-p0147, stratum A1, tau [0, 3, 4, 0, 5, 1]. x: position of vertex 3 (frame of A1-p0147: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0147.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 3c4d68fdd1c9d570. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 78341, E 235083, F 156722, chi -20, bad edges 0, components 1, links ok True; final mesh: V 155447, E 466401, F 310934, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 93 of 93 candidates equal | yes |
| M4 | equal where given | computed {'drop': 29, 'collision': 0, 'w_meets': 49, 'total': 78}; spec gives none | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 4.15e-39 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 125.663706143592 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.28e-33; 41 vertex cycles, error 2.79e-31 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 5.4161 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8047, median 3.7e-06, max 3.0e-05, over 1e-3: 0; x: n 8047, median 3.8e-06, max 9.1e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 416809, median 3.7e-06, max 4.3e-05; x: n 416809, median 3.9e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 3.0e-05; max x 6.8e-05, 9.4e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8814; holes 0; 229 charts | yes |
| P1 | < 1e-30 | closing errors 1.34e-81, 1.42e-79, 1.26e-81, 1.81e-80, 5.01e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1780 of 1783 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3087469 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 8 of 1976 conditioned points differ, 24 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1965 settled points differ (in double: 1); conditioned (G1) points left out: 18; G1 on this seed: 7 of 1983 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1945 settled points differ (in double: 1); conditioned (G1) points left out: 18; G1 on this seed: 1 of 1963 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1946 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 3 of 1965 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1952; G1s: 1 of 1952; left out: 17; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1956; G1s: 1 of 1956; left out: 22; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1951; G1s: 3 of 1952; left out: 25; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 18 of 18 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 5 of 5856, G1: 13 of 5923 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 30975 | 8.0e-06 | 1.5e-04 | 7.1e-01 | 194 |
| 0.02 to 0.05 | 18304 | 7.8e-06 | 7.1e-01 | 8.3e-01 | 608 |
| 0.05 to 0.1 | 17220 | 7.7e-06 | 7.1e-01 | 9.9e-01 | 323 |
| 0.1 to 0.3 | 72418 | 8.0e-06 | 1.7e-04 | 9.8e-01 | 595 |
| 0.3 to 99 | 277621 | 5.9e-06 | 5.2e-05 | 7.7e-01 | 370 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.1e-08, 6.2e-05, 2.1e-02; after the root step 1.5e-17, 1.2e-16, 2.2e-16.

G1, conditioned points that differ (all seeds): vertex 37104 chart 44 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.0e+00; vertex 20672 chart 117 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 244 smallest gap 1.0e+00; vertex 138127 chart 131 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 356 smallest gap 1.0e+00; vertex 2282 chart 139 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 109742 chart 177 settled 1 fails () exact 32 GPU 0 CPU 32 time 35 smallest gap 1.0e+00; vertex 32162 chart 10 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 114 smallest gap 1.0e+00; vertex 12457 chart 174 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 56406 chart 14 settled 0 fails (iii) exact 32 GPU 3 CPU 32 time 151 smallest gap 1.0e+00; vertex 56043 chart 14 settled 0 fails (iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 37106 chart 44 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.0e+00; vertex 102693 chart 124 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 112 smallest gap 1.0e+00; vertex 37115 chart 44 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.0e+00; vertex 56340 chart 14 settled 1 fails () exact 32 GPU 7 CPU 32 time 22 smallest gap 1.0e+00; vertex 126927 chart 117 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 106253 chart 124 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 85564 chart 124 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 265 smallest gap 1.0e+00; vertex 133242 chart 124 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 256 smallest gap 1.0e+00; vertex 37125 chart 44 settled 0 fails (iii) exact 0 GPU 2 CPU 2 time 600 smallest gap 1.0e+00; vertex 13672 chart 97 settled 1 fails () exact 32 GPU 0 CPU 32 time 38 smallest gap 1.0e+00; vertex 43866 chart 117 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 272 smallest gap 1.0e+00; vertex 37118 chart 44 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.0e+00; vertex 56043 chart 14 settled 0 fails (iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 97008 chart 124 settled 1 fails () exact 32 GPU 0 CPU 32 time 112 smallest gap 1.0e+00; vertex 37108 chart 44 settled 1 fails () exact 0 GPU 2 CPU 1 time 600 smallest gap 1.0e+00.

## Places

Sheets 5. Punctures: drop 29, collision 0, w_meets 49, total 78. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -0.169153+0i: [2, 1, 1, 1]; y = 0.572813+0i: [2, 1, 1, 1]; y = 0.900704+0i: [2, 1, 1, 1]; y = 0.673533+0.00509019i: [2, 1, 1, 1]; y = 0.673533-0.00509019i: [2, 1, 1, 1]; y = 0.230086+0.185507i: [2, 1, 1, 1]; y = 0.230086-0.185507i: [2, 1, 1, 1]; y = 0.727122+0.224835i: [2, 1, 1, 1]; y = 0.727122-0.224835i: [2, 1, 1, 1]; y = 0.591934+0.322425i: [2, 1, 1, 1]; y = 0.591934-0.322425i: [2, 1, 1, 1]; y = 1.50262+0.407357i: [2, 1, 1, 1]; y = 1.50262-0.407357i: [2, 1, 1, 1]; y = 0.000775901+0.452216i: [2, 1, 1, 1]; y = 0.000775901-0.452216i: [2, 1, 1, 1]; y = 0.441968+0.85117i: [2, 1, 1, 1]; y = 0.441968-0.85117i: [2, 1, 1, 1]; y = -0.220639+1.04149i: [2, 1, 1, 1]; y = -0.220639-1.04149i: [2, 1, 1, 1]; y = -0.951425+1.13536i: [2, 1, 1, 1]; y = -0.951425-1.13536i: [2, 1, 1, 1]; y = -0.937065+1.17333i: [2, 1, 1, 1]; y = -0.937065-1.17333i: [2, 1, 1, 1]; y = -3.50738+2.11314i: [2, 1, 1, 1]; y = -3.50738-2.11314i: [2, 1, 1, 1]; y = 0.666667+0i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1]; y = inf: [3, 1, 1].

Shortest distinct translation lengths: 3.28216, 3.78377, 4.50497, 4.62371, 4.80989, 4.87153, 4.99037, 5.01941, 5.05685, 5.10279, 5.12978, 5.13185, 5.24014, 5.24428, 5.34155, 5.38576, 5.48390, 5.63413, 5.72565, 5.74746.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2826240 | 334a84c231d8eaaa |
| data/chart_map.png | 92507 | 4fb249e977d56659 |
| data/chart_meta.json | 95996 | 6f10d774129da084 |
| data/conformal_data.js | 82935 | e1baa715de5d99f2 |
| data/curve_data.js | 17487 | 552a96121878a9fc |
| data/display.js | 820 | 914a2b7293474230 |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 0, browser 184. Peak memory of one process 0.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9928, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 334a84c231d8eaaa, data/chart_map.png 4fb249e977d56659, data/chart_meta.json 6f10d774129da084, data/conformal_data.js e1baa715de5d99f2, data/curve_data.js 552a96121878a9fc. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
