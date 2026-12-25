Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0063: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0063 of A2-m0063, stratum A2, tau [2, 3, 4, 5, 5]. x: position of vertex 3 (census frame of A2-m0063: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0063.json --h 0.06`; builder commit 761ba26bf; spec sha256 d6a95a4f9a3cec45. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 21144, E 63444, F 42296, chi -4, bad edges 0, components 1, links ok True; final mesh: V 45900, E 137712, F 91808, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 13 of 13 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 0, 'w_meets': 0, 'total': 22}; spec {'drop': 22, 'collision': 0, 'w_meets': 0, 'total': 22} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 7.26e-40 (160 bits) | yes |
| U2 | < 1e-8 | 9.24e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.19e-36; 10 vertex cycles, error 3.49e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 2.13e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8480 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7671, median 4.8e-06, max 9.8e-05, over 1e-3: 0; x: n 7671, median 4.2e-06, max 7.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 117150, median 4.8e-06, max 1.5e-04; x: n 117150, median 4.1e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.3e-05, 4.4e-05; max x 1.2e-05, 2.8e-05, 3.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8718; holes 0; 183 charts | yes |
| P1 | < 1e-30 | closing errors 1.05e-79, 3.08e-79, 6.17e-81, 6.98e-81, 4.53e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1779 of 1779 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1773 of 1773 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2367380 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1948 conditioned points differ, 52 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1934 settled points differ (in double: 1); conditioned (G1) points left out: 39; G1 on this seed: 1 of 1973 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1924 settled points differ (in double: 2); conditioned (G1) points left out: 36; G1 on this seed: 2 of 1960 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1936 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 0 of 1976 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1910; G1s: 0 of 1910; left out: 45; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1914; G1s: 0 of 1914; left out: 34; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1923; G1s: 0 of 1923; left out: 36; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4693 | 5.2e-06 | 6.5e-05 | 8.6e-02 | 1 |
| 0.02 to 0.05 | 6248 | 6.2e-06 | 9.9e-01 | 1.0e+00 | 1566 |
| 0.05 to 0.1 | 9529 | 6.2e-06 | 4.9e-01 | 5.6e-01 | 2491 |
| 0.1 to 0.3 | 41356 | 6.1e-06 | 2.5e-02 | 8.7e-02 | 1439 |
| 0.3 to 99 | 55258 | 7.4e-06 | 7.7e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.1e-08, 9.7e-01, 1.0e+00; after the root step 2.4e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 24656 chart 28 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 44744 chart 41 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 6980 chart 126 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 14767 chart 97 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 44357 chart 97 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 22, collision 0, w_meets 0, total 22. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = -0.785486+0.303874i: [2, 1, 1, 1, 1]; y = -0.785486-0.303874i: [2, 1, 1, 1, 1]; y = -0.0716568+1.09693i: [2, 1, 1, 1, 1]; y = -0.0716568-1.09693i: [2, 1, 1, 1, 1]; y = 1+0i: [3, 1, 1, 1]; y = -0.5+0i: [6]; y = 1.5+0i: [6].

Shortest distinct translation lengths: 2.89081, 3.08451, 3.50057, 3.71540, 3.81632, 3.84905, 4.24872, 4.26816, 4.29857, 5.04688, 5.10050, 5.35639, 5.39383, 5.39932, 5.40099, 5.49595, 5.56137, 5.61194, 5.68020, 5.70484.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2248704 | 52d77424dd77d702 |
| data/chart_map.png | 31890 | 33eb5377ed13e21c |
| data/chart_meta.json | 61268 | 0c98dbf8697747de |
| data/conformal_data.js | 23351 | 18af4c18783af62e |
| data/curve_data.js | 10478 | e0b7bafff73e25ee |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 10, mono 1, metric 49, group 56, charts 10, page 1, browser 1436, gate 216, gate31 205, gate35 196, gate41 200, gate42 222, gate43 236, gate-dyn 157. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0063.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 16 honest, 6 with good reduction (D19, D20, D21, D22, D17, D18).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 52d77424dd77d702, data/chart_map.png 33eb5377ed13e21c, data/chart_meta.json 0c98dbf8697747de, data/conformal_data.js 18af4c18783af62e, data/curve_data.js e0b7bafff73e25ee. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
