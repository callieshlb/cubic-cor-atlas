# A1-p0187: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0187 of A1-p0187, stratum A1, tau [1, 3, 4, 4, 5, 0]. x: x = x4 = position of vertex 4 (frame of A1-p0187: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0187.json --h 0.06`; builder commit ae8a1e324; spec sha256 14404c8996fc47d1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 71031, E 213129, F 142086, chi -12, bad edges 0, components 1, links ok True; final mesh: V 110774, E 332358, F 221572, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 91 of 91 candidates equal | yes |
| M4 | equal where given | computed {'drop': 23, 'collision': 10, 'w_meets': 45, 'total': 78}; spec {'drop': 23, 'collision': 10, 'w_meets': 45, 'total': 78} | yes |
| U1 | < 1e-9 | 6.25e-13 (double), 7.43e-39 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.91e-34; 25 vertex cycles, error 3.42e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.73e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.2167 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7875, median 3.8e-06, max 4.4e-05, over 1e-3: 0; x: n 7875, median 4.0e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 290379, median 3.8e-06, max 7.3e-05; x: n 290379, median 4.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.5e-05, 3.9e-05; max x 2.9e-05, 5.9e-05, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8756; holes 0; 218 charts | yes |
| P1 | < 1e-30 | closing errors 4.57e-80, 6.44e-80, 8.78e-80, 7.35e-79, 8.09e-74; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7960, disc off centre 0.7422, dynamical plane start 0.9544, off centre 0.8099 | **NO** |
| V2s start view | raw, no level | 1120 of 1121 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1056 of 1058 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.7e-01, over 1e-4: 0.72 %, over 1e-3: 0.22 %; cycle used for captures: max 8.7e-01, over 1e-4: 0.78 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2872599 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1217 conditioned points differ, 783 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1255 conditioned points differ, 745 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 11 of 1208 conditioned points differ, 792 unconditioned; page data read in double: 8 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1200 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 5 of 1227 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1224 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 6 of 1252 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1187 settled points differ (in double: 1); conditioned (G1) points left out: 22; G1 on this seed: 4 of 1209 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1193; G1s: 1 of 1193; left out: 24; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1222; G1s: 0 of 1223; left out: 33; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1166; G1s: 2 of 1169; left out: 42; conditioned points where a change of 1e-14 changes the reference: 19 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2012, 0 of 2010, 0 of 1769; conditioned 0 of 2016, 0 of 2019, 0 of 1796 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 29663 | 6.8e-06 | 4.1e-02 | 1.0e+00 | 324 |
| 0.02 to 0.05 | 16757 | 6.9e-06 | 2.8e-04 | 9.6e-01 | 55 |
| 0.05 to 0.1 | 18588 | 8.1e-06 | 3.0e-04 | 8.6e-04 | 0 |
| 0.1 to 0.3 | 71531 | 7.5e-06 | 1.8e-04 | 9.5e-04 | 0 |
| 0.3 to 99 | 153585 | 5.8e-06 | 4.6e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.0e-07, 5.8e-01, 9.7e-01; after the root step 1.9e-17, 5.8e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 13935 chart 119 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap 8.8e-07; vertex 70617 chart 122 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap 2.6e-06; vertex 33667 chart 64 settled 1 fails () exact 2 GPU 0 CPU 0 time 600 smallest gap 2.7e-08; vertex 48933 chart 136 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.4e-02; vertex 30528 chart 173 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 5.6e-02; vertex 81465 chart 26 settled 0 fails (iii) exact 32 GPU 35 CPU 36 time 71 smallest gap 3.2e-01; vertex 60039 chart 138 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.7e-02; vertex 55610 chart 87 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.5e-02; vertex 29885 chart 139 settled 0 fails (iii, iv) exact 33 GPU 35 CPU 34 time 95 smallest gap 8.3e-02; vertex 54869 chart 31 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-02; vertex 100113 chart 83 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 90 smallest gap 2.5e-01; vertex 33991 chart 64 settled 1 fails () exact 2 GPU 34 CPU 2 time 600 smallest gap 2.2e-10; vertex 33938 chart 64 settled 1 fails () exact 2 GPU 34 CPU 2 time 600 smallest gap 4.4e-10; vertex 13904 chart 2 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.6e-02; vertex 90880 chart 26 settled 0 fails (iii) exact 34 GPU 35 CPU 33 time 54 smallest gap 1.6e-01; vertex 70202 chart 6 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 1.4e-01; vertex 70204 chart 6 settled 0 fails (iii, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.4e-01; vertex 70622 chart 122 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap 2.6e-06; vertex 59990 chart 65 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.7e-02; vertex 30528 chart 173 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 5.6e-02; vertex 95195 chart 136 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.2e-02; vertex 33871 chart 64 settled 1 fails () exact 2 GPU 34 CPU 2 time 600 smallest gap 1.8e-09; vertex 34033 chart 119 settled 0 fails (iii, iv) exact 0 GPU 2 CPU 0 time 600 smallest gap 1.7e-08; vertex 48216 chart 121 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 9.4e-04; vertex 18959 chart 134 settled 0 fails (iii) exact 36 GPU 34 CPU 36 time 27 smallest gap 3.0e-01; vertex 107097 chart 79 settled 0 fails (iii) exact 36 GPU 32 CPU 32 time 32 smallest gap 3.0e-01; vertex 108317 chart 169 settled 0 fails (iii) exact 34 GPU 32 CPU 36 time 44 smallest gap 1.4e-01; vertex 20010 chart 134 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 69 smallest gap 2.8e-01; vertex 34011 chart 64 settled 1 fails () exact 2 GPU 36 CPU 2 time 600 smallest gap 2.2e-10; vertex 104629 chart 15 settled 0 fails (iii, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 4.8e-02; vertex 92554 chart 187 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 33 time 600 smallest gap 8.6e-02; vertex 78660 chart 29 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 6.6e-02; vertex 13935 chart 119 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap 8.8e-07; vertex 39338 chart 209 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 61 smallest gap 1.7e-01; vertex 33709 chart 64 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap 1.3e-08.

## Places

Sheets 5. Punctures: drop 23, collision 10, w_meets 45, total 78. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1]; y = -3.05389+0i: [2, 1, 1, 1]; y = -2.57741+0i: [2, 1, 1, 1]; y = -0.550218+0i: [2, 1, 1, 1]; y = 1.33887+0i: [2, 1, 1, 1]; y = 3.35424+0i: [2, 1, 1, 1]; y = 0.559866+0.0231561i: [2, 1, 1, 1]; y = 0.559866-0.0231561i: [2, 1, 1, 1]; y = 0.661089+0.0634958i: [2, 1, 1, 1]; y = 0.661089-0.0634958i: [2, 1, 1, 1]; y = 0.127977+0.241839i: [2, 1, 1, 1]; y = 0.127977-0.241839i: [2, 1, 1, 1]; y = 2.58017+0.294448i: [2, 1, 1, 1]; y = 2.58017-0.294448i: [2, 1, 1, 1]; y = 0.514807+0.517639i: [2, 1, 1, 1]; y = 0.514807-0.517639i: [2, 1, 1, 1]; y = 1.79348+0.748236i: [2, 1, 1, 1]; y = 1.79348-0.748236i: [2, 1, 1, 1]; y = -0.645959+0.823865i: [2, 1, 1, 1]; y = -0.645959-0.823865i: [2, 1, 1, 1]; y = inf: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.60687, 3.79329, 4.06619, 4.24582, 4.25544, 4.32984, 4.38087, 4.41463, 4.48328, 4.82591, 4.91658, 4.91997, 5.05462, 5.07497, 5.19121, 5.21094, 5.30776, 5.42124, 5.49825, 5.51875.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2678784 | ae03d47b0a5a44ee |
| data/chart_map.png | 37300 | 71de37483967af91 |
| data/chart_meta.json | 86547 | e5cd03b5734738e6 |
| data/conformal_data.js | 63884 | b10fc8c49432bad8 |
| data/curve_data.js | 42393 | 6524620359893590 |

Total 2.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 63, mono 5, metric 120, group 375, charts 36, page 1, browser 471, gate 132, gate31 126, gate35 132, gate41 122, gate42 126, gate43 127, gate-dyn 97. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0187/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x5) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0187/). The other variables on the model: t = (-2*x**3 + 2*x**2*y + x**2 - 2*x*y**3 + 3*x*y**2 - x*y + x - y)/(x**3 - x**2*y - x**2 + x*y**3 - 2*x*y**2 + x*y); x3 = (x**3 - x**2*y - x**2 + x*y**3 - 2*x*y**2 + x*y)/(2*x**3 - 2*x**2*y - x**2 + 2*x*y**3 - 3*x*y**2 + x*y - x + y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from 2a44eeec:runs/2026-12-09-cubic-cor-atlas/site/data/census.json; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7960, disc off centre 0.7422, dynamical plane start 0.9544, off centre 0.8099; before: agreement: disc start 0.7960, disc off centre 0.7422, dynamical plane start 0.9544, off centre 0.8099.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ae03d47b0a5a44ee, data/chart_map.png 71de37483967af91, data/chart_meta.json e5cd03b5734738e6, data/conformal_data.js b10fc8c49432bad8, data/curve_data.js 6524620359893590. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
