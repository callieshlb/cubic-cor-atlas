# sym-i-mer-2-0: page for the genus 9 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member sym-i-mer-2-0 of sym-i-mer-2-0, stratum A1, tau [3, 4, 5, 6, 4, 5]. x: x = v = f(1), f(z) = (v/2) z ((C-1) z^2 + C + 3)/(C z^2 + 1). y: y = C, the parameter of the family.

Command: `python3 builder/build.py specs/sym-i-mer-2-0.json --h 0.06`; builder commit 44a553ef9; spec sha256 4f3e357bedc2d47b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -16 | cover: V 34552, E 103704, F 69136, chi -16, bad edges 0, components 1, links ok True; final mesh: V 101860, E 305628, F 203752, chi -16, bad edges 0, components 1, links ok True | yes |
| M2 | = 9; true; true | genus by Riemann-Hurwitz 9.0 (builder), 9.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 2, 'w_meets': 6, 'total': 24}; spec {'drop': 16, 'collision': 2, 'w_meets': 6, 'total': 24} | yes |
| U1 | < 1e-9 | 1.53e-13 (double), 8.40e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.41e-13; area 100.530964914874 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.91e-35; 32 vertex cycles, error 5.11e-34 | yes |
| U4 | < 1e-8; 0; -16 | area difference -1.48e-12; 102 faces, 0 without partner; V - E + F = -16; circumradius 4.4392 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8075, median 4.0e-06, max 3.1e-05, over 1e-3: 0; x: n 8075, median 3.7e-06, max 2.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 274715, median 4.0e-06, max 4.0e-05; x: n 274715, median 3.7e-06, max 3.3e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.9e-05, 2.0e-05; max x 9.4e-06, 1.1e-05, 1.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8629; holes 0; 169 charts | yes |
| P1 | < 1e-30 | closing errors 1.73e-81, 1.44e-81, 3.07e-81, 7.78e-81, 1.79e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2238434 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1982 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1987 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1985 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1990 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1987 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 0 of 1994 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1983; G1s: 0 of 1983; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1986; G1s: 0 of 1986; left out: 5; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1982; G1s: 0 of 1982; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3424 | 7.3e-06 | 2.3e-05 | 3.2e-05 | 0 |
| 0.02 to 0.05 | 7334 | 5.0e-06 | 2.4e-05 | 3.0e-04 | 0 |
| 0.05 to 0.1 | 15203 | 4.1e-07 | 2.6e-05 | 5.5e-05 | 0 |
| 0.1 to 0.3 | 35905 | 1.8e-06 | 3.7e-05 | 8.8e-05 | 0 |
| 0.3 to 99 | 212761 | 5.0e-06 | 2.7e-05 | 1.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.6e-06, 9.7e-01, 1.0e+00; after the root step 3.3e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 8. Punctures: drop 16, collision 2, w_meets 6, total 24. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0+0i: [8]; y = 0.964044+0.555558i: [2, 2, 1, 1, 1, 1]; y = 0.964044-0.555558i: [2, 2, 1, 1, 1, 1]; y = 0.535956+7.16994i: [2, 2, 1, 1, 1, 1]; y = 0.535956-7.16994i: [2, 2, 1, 1, 1, 1]; y = -3+0i: [8]; y = 1+0i: [4, 2, 2]; y = inf: [4, 2, 2].

Shortest distinct translation lengths: 4.03710, 4.59554, 4.84729, 5.24154, 5.35945, 5.51128, 5.51996, 5.73638, 5.78606.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2076672 | 4542864e1afad2ea |
| data/chart_map.png | 36009 | 39ece1841b60e8df |
| data/chart_meta.json | 73588 | 7f99788ad1f20b14 |
| data/conformal_data.js | 50866 | d1896d354427f598 |
| data/curve_data.js | 5612 | a0e4e3a0cdf928fb |

Total 2.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 94, group 442, charts 26, page 1, browser 594, gate 106, gate31 106, gate35 106, gate41 108, gate42 110, gate43 114, gate-dyn 64. Peak memory of one process 4.5 GB.

Notes from the spec: RAW. The surface is a two-sheeted cover of the curve of f: i: (v, C) -> (1/v, (C+3)/(C-1)) exchanges its two sheets. Census curve: genus 3. The map in this file is g(w), w = z^2, g(z^2) = f(z)^2. Written by runs/2026-12-24-sym-genus3/scripts/mk_spec_mer20.py.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 4542864e1afad2ea, data/chart_map.png 39ece1841b60e8df, data/chart_meta.json 7f99788ad1f20b14, data/conformal_data.js d1896d354427f598, data/curve_data.js a0e4e3a0cdf928fb. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
