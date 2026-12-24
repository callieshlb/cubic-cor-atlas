Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0044: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0044 of A2-m0044, stratum A2, tau [0, 2, 3, 4]. x: position of vertex 3 (census frame of A2-m0044: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0044.json --h 0.06`; builder commit 0fb816641; spec sha256 eed5ad59ab3e03a5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10166, E 30504, F 20336, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27806, E 83424, F 55616, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 1, 'w_meets': 2, 'total': 12}; spec {'drop': 9, 'collision': 1, 'w_meets': 2, 'total': 12} | yes |
| U1 | < 1e-9 | 7.02e-13 (double), 6.36e-39 (160 bits) | yes |
| U2 | < 1e-8 | 6.75e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.19e-37; 6 vertex cycles, error 6.58e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 3.11e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2592 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8443, median 4.7e-06, max 1.4e-04, over 1e-3: 0; x: n 8443, median 4.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 77992, median 4.8e-06, max 1.7e-04; x: n 77992, median 4.9e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 3.6e-05, 5.1e-05; max x 1.5e-05, 2.9e-05, 6.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8451; holes 0; 59 charts | yes |
| P1 | < 1e-30 | closing errors 2.19e-82, 8.57e-82, 1.11e-81, 8.08e-82, 2.28e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1793 of 1793 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.9e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 781047 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1982 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 0 of 1986 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1990 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1992 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1989 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 1 of 1996 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1986; G1s: 1 of 1986; left out: 4; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1990; G1s: 1 of 1990; left out: 5; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1989; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2006, 0 of 2024; conditioned 0 of 2025, 0 of 2007, 0 of 2024 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5265 | 4.8e-06 | 6.5e-05 | 9.6e-05 | 0 |
| 0.02 to 0.05 | 4745 | 5.2e-06 | 4.0e-05 | 1.3e-04 | 0 |
| 0.05 to 0.1 | 6028 | 5.0e-06 | 6.5e-05 | 4.9e-04 | 0 |
| 0.1 to 0.3 | 31880 | 8.3e-06 | 1.2e-04 | 4.6e-04 | 0 |
| 0.3 to 99 | 30024 | 9.1e-06 | 5.4e-05 | 3.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.0e-06, 9.7e-04, 9.9e-01; after the root step 2.1e-17, 1.3e-16, 2.9e-01.

G1, conditioned points that differ (all seeds): vertex 16545 chart 32 settled 1 fails () exact 32 GPU 0 CPU 0 time 80 smallest gap 1.0e+00; vertex 26713 chart 42 settled 1 fails () exact 32 GPU 0 CPU 32 time 257 smallest gap 1.0e+00; vertex 14996 chart 29 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 267 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 9, collision 1, w_meets 2, total 12. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = 1.5+0i: [2, 1, 1]; y = -0.200261+0i: [2, 1, 1]; y = 0.290889+0i: [2, 1, 1]; y = 1.41829+0i: [2, 1, 1]; y = 1.63048+0i: [2, 1, 1]; y = -0.110095+0.311901i: [2, 1, 1]; y = -0.110095-0.311901i: [2, 1, 1]; y = 1+0i: [3, 1].

Shortest distinct translation lengths: 2.35459, 2.47648, 2.56202, 2.85485, 3.10199, 3.36259, 3.81681, 4.09861, 4.27289, 4.31301, 4.47934, 4.70918, 4.95296, 4.96841, 5.11316, 5.24336, 5.40788, 5.43751, 5.49625, 5.49792.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 724992 | 9abb83e05b3cadc2 |
| data/chart_map.png | 20346 | 5d9b5c50fe060293 |
| data/chart_meta.json | 22337 | 59b693f9058a1bc4 |
| data/conformal_data.js | 12523 | 78eb09e5218b76cb |
| data/curve_data.js | 849 | 9db16afc12551036 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 22, group 18, charts 5, page 0, browser 343, gate 93, gate31 97, gate35 89, gate41 86, gate42 92, gate43 90, gate-dyn 56. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0044.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.124634, 0.465141 of the disc, score 0.4819, 4 visible regions; 6 of 97 candidates admissible.

Puncture kinds: 4 honest, 5 with good reduction (D6, D7, D8, D9, D5).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 20857d09c3f13a41, js/curve_core.js 393ecd4bd84628df, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 9abb83e05b3cadc2, data/chart_map.png 5d9b5c50fe060293, data/chart_meta.json 59b693f9058a1bc4, data/conformal_data.js 78eb09e5218b76cb, data/curve_data.js 9db16afc12551036. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
