Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0091: page for the genus 3 curve (RAW)

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0091 of A2-m0091, stratum A2, tau [2, 3, 4, 5, 4]. x: position of vertex 4 (census frame of A2-m0091: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-m0091.json --h 0.06`; builder commit 761ba26bf; spec sha256 0b237052733fc1db. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 21144, E 63444, F 42296, chi -4, bad edges 0, components 1, links ok True; final mesh: V 45900, E 137712, F 91808, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 13 of 13 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 1, 'w_meets': 0, 'total': 22}; spec {'drop': 21, 'collision': 1, 'w_meets': 0, 'total': 22} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 7.26e-40 (160 bits) | yes |
| U2 | < 1e-8 | 9.24e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.19e-36; 10 vertex cycles, error 3.49e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 2.13e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8480 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8002, median 4.7e-06, max 1.0e-04, over 1e-3: 0; x: n 8002, median 4.2e-06, max 7.7e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 122268, median 4.7e-06, max 1.5e-04; x: n 122268, median 4.2e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.7e-05, 3.9e-05; max x 1.0e-05, 1.5e-05, 5.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8894; holes 0; 152 charts | yes |
| P1 | < 1e-30 | closing errors 2.88e-79, 6.91e-79, 1.86e-80, 1.16e-79, 8.08e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1785 of 1785 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1977630 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1987 conditioned points differ, 13 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1969 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1984 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1971 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 0 of 1985 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1968 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1983 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1980; G1s: 0 of 1980; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1965; G1s: 0 of 1965; left out: 13; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1973; G1s: 0 of 1973; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4960 | 4.0e-06 | 1.8e-05 | 5.3e-04 | 0 |
| 0.02 to 0.05 | 5803 | 4.6e-06 | 9.6e-01 | 1.0e+00 | 607 |
| 0.05 to 0.1 | 8740 | 6.7e-06 | 4.4e-01 | 5.6e-01 | 1220 |
| 0.1 to 0.3 | 42672 | 6.5e-06 | 1.8e-02 | 5.7e-02 | 851 |
| 0.3 to 99 | 60023 | 8.7e-06 | 7.4e-05 | 2.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.0e-08, 9.5e-01, 1.0e+00; after the root step 2.4e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 6. Punctures: drop 21, collision 1, w_meets 0, total 22. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = -0.785486+0.303874i: [2, 1, 1, 1, 1]; y = -0.785486-0.303874i: [2, 1, 1, 1, 1]; y = -0.0716568+1.09693i: [2, 1, 1, 1, 1]; y = -0.0716568-1.09693i: [2, 1, 1, 1, 1]; y = 1+0i: [3, 1, 1, 1]; y = -0.5+0i: [6]; y = 1.5+0i: [6].

Shortest distinct translation lengths: 2.89081, 3.08451, 3.50057, 3.71540, 3.81632, 3.84905, 4.24872, 4.26816, 4.29857, 5.04688, 5.10050, 5.35639, 5.39383, 5.39932, 5.40099, 5.49595, 5.56137, 5.61194, 5.68020, 5.70484.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1867776 | ceb19ee3d7ffd4ac |
| data/chart_map.png | 30504 | 1baadc3865567c31 |
| data/chart_meta.json | 53918 | 42cff758cab4d3b4 |
| data/conformal_data.js | 23249 | ecd747b38ee3fd3a |
| data/curve_data.js | 7377 | a773b500fe7346e5 |

Total 2.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 12, mono 1, metric 53, group 78, charts 11, page 1, browser 1441, gate 275, gate31 261, gate35 205, gate41 189, gate42 173, gate43 238, gate-dyn 115. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0091.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 15 honest, 6 with good reduction (D18, D19, D20, D21, D16, D17).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ceb19ee3d7ffd4ac, data/chart_map.png 1baadc3865567c31, data/chart_meta.json 42cff758cab4d3b4, data/conformal_data.js ecd747b38ee3fd3a, data/curve_data.js a773b500fe7346e5. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
