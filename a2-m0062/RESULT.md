Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0062: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0062 of A2-m0062, stratum A2, tau [2, 3, 5, 4, 5]. x: position of vertex 3 (census frame of A2-m0062: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0062.json --h 0.06`; builder commit 370040ade; spec sha256 e73e236700ab8064. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 24624, E 73884, F 49256, chi -4, bad edges 0, components 1, links ok True; final mesh: V 52508, E 157536, F 105024, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 20 of 20 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 2, 'w_meets': 0, 'total': 24}; spec {'drop': 22, 'collision': 2, 'w_meets': 0, 'total': 24} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 4.27e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.63e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.67e-37; 10 vertex cycles, error 4.04e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.42e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9554 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7220, median 4.6e-06, max 8.0e-05, over 1e-3: 0; x: n 7220, median 4.6e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 127187, median 4.6e-06, max 1.3e-04; x: n 127187, median 4.6e-06, max 2.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 4.9e-05, 1.3e-04; max x 5.0e-05, 2.3e-04, 2.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8749; holes 0; 91 charts | yes |
| P1 | < 1e-30 | closing errors 1.07e-81, 1.07e-80, 6.67e-81, 7.54e-81, 1.02e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1740 of 1740 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1764 of 1764 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.8e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1204540 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1941 conditioned points differ, 59 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 2 of 1941 conditioned points differ, 59 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1939 conditioned points differ, 61 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1877 settled points differ (in double: 1); conditioned (G1) points left out: 70; G1 on this seed: 1 of 1947 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1885 settled points differ (in double: 1); conditioned (G1) points left out: 58; G1 on this seed: 1 of 1943 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1891 settled points differ (in double: 0); conditioned (G1) points left out: 46; G1 on this seed: 0 of 1937 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1893; G1s: 0 of 1893; left out: 48; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1887; G1s: 2 of 1887; left out: 54; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1884; G1s: 1 of 1884; left out: 55; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7844 | 4.6e-06 | 1.3e-02 | 1.4e-01 | 88 |
| 0.02 to 0.05 | 7856 | 5.8e-06 | 2.0e-03 | 8.0e-02 | 26 |
| 0.05 to 0.1 | 8827 | 6.0e-06 | 4.9e-03 | 1.0e-01 | 11 |
| 0.1 to 0.3 | 40092 | 7.1e-06 | 8.4e-05 | 2.6e-04 | 0 |
| 0.3 to 99 | 62494 | 9.7e-06 | 7.9e-05 | 2.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.5e-08, 8.5e-01, 1.0e+00; after the root step 1.9e-17, 8.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 26949 chart 49 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 31763 chart 66 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 51825 chart 37 settled 1 fails () exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 31399 chart 37 settled 1 fails () exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 14769 chart 42 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 22, collision 2, w_meets 0, total 24. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1]; y = -0.379327+0i: [2, 1, 1, 1, 1]; y = -0.137413+0i: [2, 1, 1, 1, 1]; y = 1.66205+0i: [2, 1, 1, 1, 1]; y = -0.0299435+0.121742i: [2, 1, 1, 1, 1]; y = -0.0299435-0.121742i: [2, 1, 1, 1, 1]; y = 0.786999+0.266283i: [2, 1, 1, 1, 1]; y = 0.786999-0.266283i: [2, 1, 1, 1, 1]; y = 1.26912+0.359127i: [2, 1, 1, 1, 1]; y = 1.26912-0.359127i: [2, 1, 1, 1, 1]; y = 1.5+0i: [4, 1, 1]; y = 1+0i: [2, 2, 1, 1].

Shortest distinct translation lengths: 2.75179, 2.94928, 3.03820, 3.23817, 3.26151, 3.46321, 3.95600, 4.30437, 4.40115, 4.50760, 4.59596, 4.60686, 4.71824, 4.74297, 4.82440, 4.84864, 4.85197, 4.85454, 4.89007, 5.41981.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1118208 | 5c65e6a35df8f52e |
| data/chart_map.png | 26278 | 2da02626c22b449d |
| data/chart_meta.json | 34680 | 4a41cefc59c23508 |
| data/conformal_data.js | 23857 | 55d40d6a1ee8c6fe |
| data/curve_data.js | 5178 | 320780897c4f441f |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 21, mono 2, metric 60, group 90, charts 11, page 1, browser 1542, gate 217, gate31 218, gate35 174, gate41 164, gate42 163, gate43 167, gate-dyn 98. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0062.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 16 honest, 6 with good reduction (D17, D18, D19, D20, D21, D22).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 5c65e6a35df8f52e, data/chart_map.png 2da02626c22b449d, data/chart_meta.json 4a41cefc59c23508, data/conformal_data.js 55d40d6a1ee8c6fe, data/curve_data.js 320780897c4f441f. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
