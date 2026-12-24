# A2-p0096: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The status line below is the builder's record from before the release (line added by the orchestrator at release).

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0096 of A2-p0096, stratum A2, tau [2, 0, 3, 4, 5, 0]. x: u3 = position of vertex 3 (P-frame of A2-p0096: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0096.json --h 0.06`; builder commit 72ef0531d; spec sha256 8083da49259c28bf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 33188, E 99588, F 66392, chi -8, bad edges 0, components 1, links ok True; final mesh: V 63431, E 190317, F 126878, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 10, 'w_meets': 30, 'total': 52}; spec {'drop': 12, 'collision': 10, 'w_meets': 30, 'total': 52} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 1.86e-40 (160 bits) | yes |
| U2 | < 1e-8 | 9.24e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.79e-35; 17 vertex cycles, error 4.11e-32 | yes |
| U4 | < 1e-8; 0; -8 | area difference -2.13e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.6805 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8709, median 4.0e-06, max 5.0e-05, over 1e-3: 0; x: n 8709, median 4.1e-06, max 9.1e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 184304, median 3.9e-06, max 6.0e-05; x: n 184304, median 4.1e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.9e-06, 1.4e-05, 2.9e-05; max x 1.8e-05, 3.2e-05, 7.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8585; holes 0; 91 charts | yes |
| P1 | < 1e-30 | closing errors 4.64e-80, 1.06e-80, 3.41e-81, 1.34e-80, 4.91e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.6790, disc off centre 0.7727, dynamical plane start 0.7899, off centre 0.9991 | **NO** |
| V2s start view | raw, no level | 857 of 864 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1108 of 1108 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.0e+06, over 1e-4: 7.10 %, over 1e-3: 3.27 %; cycle used for captures: max 4.0e+06, over 1e-4: 7.59 %, over 1e-3: 3.60 % | repair list |
| V3 | < 1e-12 | largest relative F 9.5e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1270034 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1196 conditioned points differ, 804 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1160 conditioned points differ, 840 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1165 conditioned points differ, 835 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1143 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 3 of 1166 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1161 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 4 of 1194 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1208 settled points differ (in double: 1); conditioned (G1) points left out: 28; G1 on this seed: 3 of 1236 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1158; G1s: 0 of 1159; left out: 38; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1130; G1s: 0 of 1132; left out: 30; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1142; G1s: 0 of 1142; left out: 23; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 519, 0 of 1462, 0 of 826; conditioned 0 of 525, 0 of 1487, 0 of 837 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 21256 | 5.6e-06 | 9.7e-05 | 1.9e-04 | 0 |
| 0.02 to 0.05 | 12535 | 5.8e-06 | 9.7e-05 | 3.1e-04 | 0 |
| 0.05 to 0.1 | 10765 | 7.4e-06 | 2.6e-04 | 6.1e-04 | 0 |
| 0.1 to 0.3 | 45903 | 8.8e-06 | 1.8e-04 | 7.3e-04 | 0 |
| 0.3 to 99 | 93659 | 6.1e-06 | 6.1e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 1.1e-01, 2.3e-01; after the root step 2.2e-17, 1.1e-01, 2.3e-01.

G1, conditioned points that differ (all seeds): vertex 49247 chart 16 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.8e-02; vertex 50543 chart 66 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.1e-04; vertex 61768 chart 19 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.2e-04; vertex 62690 chart 59 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.6e-01; vertex 7254 chart 54 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.3e-04; vertex 51324 chart 20 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 36 time 600 smallest gap 1.8e-02; vertex 56332 chart 78 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.4e-02; vertex 8602 chart 44 settled 0 fails (iii) exact 36 GPU 33 CPU 33 time 21 smallest gap 6.1e-02; vertex 55547 chart 44 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 94 smallest gap 7.3e-02; vertex 33376 chart 52 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 8.5e-04; vertex 41785 chart 81 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 33 time 600 smallest gap 7.6e-04; vertex 42309 chart 46 settled 0 fails (iii, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 4.0e-02; vertex 37 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 2.7e-04; vertex 49247 chart 16 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.8e-02; vertex 61874 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.1e-02; vertex 41376 chart 25 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.5e-04; vertex 36384 chart 54 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.5e-04; vertex 41293 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.3e-03; vertex 61801 chart 52 settled 0 fails (iii, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.6e-04; vertex 49352 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 1.8e-03; vertex 46790 chart 54 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.0e-05.

## Places

Sheets 3. Punctures: drop 12, collision 10, w_meets 30, total 52. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -1.90549+0i: [2, 1]; y = 0.307143+0i: [2, 1]; y = 0.456846+0i: [2, 1]; y = 0.700019+0.266389i: [2, 1]; y = 0.700019-0.266389i: [2, 1]; y = 0.547599+0.366691i: [2, 1]; y = 0.547599-0.366691i: [2, 1]; y = 0.706626+0.634587i: [2, 1]; y = 0.706626-0.634587i: [2, 1]; y = -0.669649+1.04911i: [2, 1]; y = -0.669649-1.04911i: [2, 1]; y = 0.486154+2.92441i: [2, 1]; y = 0.486154-2.92441i: [2, 1].

Shortest distinct translation lengths: 2.88665, 3.15109, 3.55684, 3.74426, 4.07100, 4.08643, 4.22429, 4.40197, 4.43895, 4.53554, 4.57817, 4.91057, 5.06940, 5.29900, 5.30914, 5.45200, 5.65759, 5.72179, 5.73061, 5.73858.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1118208 | 127b973b12425f89 |
| data/chart_map.png | 68200 | 96e7352e8da24615 |
| data/chart_meta.json | 37891 | 86189003b8571b9a |
| data/conformal_data.js | 44137 | 5ad0d3fe320f995a |
| data/curve_data.js | 2876 | 8c9c658ee1c95c76 |

Total 1.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 4, metric 50, group 446, charts 18, page 0, browser 754, gate 148, gate31 156, gate35 150, gate41 137, gate42 139, gate43 131, gate-dyn 89. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model', 'A:nor', 'B'].

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.6790, disc off centre 0.7727, dynamical plane start 0.7899, off centre 0.9991; before: agreement: disc start 0.6790, disc off centre 0.7727, dynamical plane start 0.7899, off centre 0.9991.

Unchanged byte for byte: RING.txt 0860601bc749c02f, SHA256.txt 9ec5b0c046604854, model.json c15cfc47146c2a99, pre_formula_chart_grids.bin baf6caa1534494cb, spec.json 8083da49259c28bf, js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 960671c3c0f6239a, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 127b973b12425f89, data/chart_map.png 96e7352e8da24615, data/chart_meta.json 86189003b8571b9a, data/conformal_data.js 5ad0d3fe320f995a, data/curve_data.js 8c9c658ee1c95c76. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
