# sym-i-land-2: page for the genus 3 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0113 of A1-p0113, stratum A1, tau [3, 4, 5, 1, 4, 5]. x: x = v = f(1), f(z) = (v/2) z ((C-1) z^2 + C + 3)/(C z^2 + 1). y: y = C, the parameter of the family.

Command: `python3 builder/build.py specs/sym-i-land-2.json --h 0.06`; builder commit 005e6dfc0; spec sha256 c2611d6e48308426. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 29084, E 87264, F 58176, chi -4, bad edges 0, components 1, links ok True; final mesh: V 54614, E 163854, F 109236, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 12 of 12 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 8, 'w_meets': 14, 'total': 40}; spec {'drop': 18, 'collision': 8, 'w_meets': 14, 'total': 40} | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 1.84e-39 (160 bits) | yes |
| U2 | < 1e-8 | 1.46e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.50e-35; 10 vertex cycles, error 5.73e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -3.54e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7189 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7483, median 5.8e-06, max 1.3e-04, over 1e-3: 0; x: n 7483, median 4.4e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 135826, median 5.8e-06, max 1.8e-04; x: n 135826, median 4.4e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.8e-05, 3.5e-05, 1.0e-04; max x 2.2e-05, 3.4e-05, 7.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8429; holes 0; 79 charts | yes |
| P1 | < 1e-30 | closing errors 1.24e-80, 1.24e-81, 1.56e-81, 2.75e-81, 8.42e-82; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1055541 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1995 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1996 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1997 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1996; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1997; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1996; G1s: 0 of 1996; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 12598 | 6.6e-06 | 2.5e-05 | 4.0e-05 | 0 |
| 0.02 to 0.05 | 8387 | 5.4e-06 | 3.7e-05 | 9.6e-05 | 0 |
| 0.05 to 0.1 | 13399 | 5.3e-06 | 7.9e-05 | 1.6e-04 | 0 |
| 0.1 to 0.3 | 57338 | 8.2e-06 | 1.5e-04 | 3.9e-04 | 0 |
| 0.3 to 99 | 43989 | 9.6e-06 | 9.3e-05 | 2.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.1e-06, 9.8e-01, 1.0e+00; after the root step 2.8e-17, 9.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 8. Punctures: drop 18, collision 8, w_meets 14, total 40. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = 0.780568+0i: [2, 2, 1, 1, 1, 1]; y = -0.0102841+1.37693i: [2, 2, 1, 1, 1, 1]; y = -0.0102841-1.37693i: [2, 2, 1, 1, 1, 1]; y = -3+0i: [8]; y = 1+0i: [4, 2, 2]; y = inf: [2, 2, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.56234, 3.67826, 3.76755, 4.02861, 4.13306, 4.24926, 4.56063, 4.74765, 4.81553, 5.28865, 5.34727, 5.43715, 5.48723, 5.62397, 5.64516, 5.90692, 5.96295.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 970752 | ce14813e3b15564d |
| data/chart_map.png | 24480 | dd1fe92f3263f6df |
| data/chart_meta.json | 29952 | ba21b8f7652ae5c9 |
| data/conformal_data.js | 28989 | 17149d93d73d8409 |
| data/curve_data.js | 3234 | d992b48310bafffc |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 17, mono 2, metric 21, group 78, charts 12, page 1, browser 1614, gate 143, gate31 146, gate35 140, gate41 141, gate42 141, gate43 138, gate-dyn 74. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. The surface is the curve of the odd map f, not a quotient. The map in this file is g(w), w = z^2, g(z^2) = f(z)^2. Written by runs/2026-12-24-sym-genus3/scripts/mk_spec_land2.py.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ce14813e3b15564d, data/chart_map.png dd1fe92f3263f6df, data/chart_meta.json ba21b8f7652ae5c9, data/conformal_data.js 17149d93d73d8409, data/curve_data.js d992b48310bafffc. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
