# B2-p0014: page for the genus 5 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B2-p0014 of B2-p0014, stratum B2, tau [1, 2, 3, 4, 5, 4]. x: u: position of vertex 2 (normal form f = mu(z^3): vertex 0 at 0, free critical point at infinity, vertex 1 at 1). y: v: position of vertex 3.

Command: `python3 builder/build.py specs/B2-p0014.json --h 0.06`; builder commit 9bae70fc4; spec sha256 4648f6c108fe8660. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 44806, E 134442, F 89628, chi -8, bad edges 0, components 1, links ok True; final mesh: V 75007, E 225045, F 150030, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 47 of 47 candidates equal | yes |
| M4 | equal where given | computed {'drop': 27, 'collision': 11, 'w_meets': 14, 'total': 52}; spec gives none | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 3.00e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.23e-35; 18 vertex cycles, error 2.33e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -3.41e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8158 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7648, median 4.3e-06, max 5.2e-05, over 1e-3: 0; x: n 7648, median 4.3e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 192851, median 4.3e-06, max 1.1e-04; x: n 192851, median 4.4e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.0e-05, 4.8e-05; max x 5.9e-05, 6.1e-05, 2.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8958; holes 0; 126 charts | yes |
| P1 | < 1e-30 | closing errors 3.02e-80, 8.05e-81, 8.1e-82, 2.12e-81, 3.29e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1793 of 1793 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1792 of 1792 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1676859 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1983 conditioned points differ, 17 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 8; G1 on this seed: 0 of 1985 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1983 settled points differ (in double: 0); conditioned (G1) points left out: 5; G1 on this seed: 0 of 1988 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1976 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1985 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1967; G1s: 0 of 1967; left out: 8; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1970; G1s: 0 of 1971; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1973; G1s: 0 of 1974; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 15299 | 5.7e-06 | 2.2e-04 | 8.7e-01 | 53 |
| 0.02 to 0.05 | 12054 | 5.8e-06 | 1.6e-04 | 1.1e-01 | 2 |
| 0.05 to 0.1 | 10371 | 5.9e-06 | 1.6e-04 | 5.2e-04 | 0 |
| 0.1 to 0.3 | 53303 | 7.7e-06 | 1.7e-04 | 8.4e-04 | 0 |
| 0.3 to 99 | 101653 | 6.3e-06 | 5.2e-05 | 2.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.4e-06, 3.5e-01, 9.2e-01; after the root step 2.1e-17, 3.5e-01, 9.2e-01.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 6. Punctures: drop 27, collision 11, w_meets 14, total 52. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = -1.41505+0.024776i: [2, 1, 1, 1, 1]; y = -0.487354+0.152484i: [2, 1, 1, 1, 1]; y = 0.486718+0.155578i: [2, 1, 1, 1, 1]; y = -1.13042+0.222087i: [2, 1, 1, 1, 1]; y = 0.926811+0.354204i: [2, 1, 1, 1, 1]; y = 1.76742-0.47938i: [2, 1, 1, 1, 1]; y = -0.0533863+0.527146i: [2, 1, 1, 1, 1]; y = 0.179656-0.540176i: [2, 1, 1, 1, 1]; y = -1.21364-0.562137i: [2, 1, 1, 1, 1]; y = -0.767439+0.628813i: [2, 1, 1, 1, 1]; y = -0.161158-0.847238i: [2, 1, 1, 1, 1]; y = -0.0750904-1.10734i: [2, 1, 1, 1, 1]; y = -0.940253+1.13505i: [2, 1, 1, 1, 1]; y = -0.256925-1.1604i: [2, 1, 1, 1, 1]; y = -0.138336+1.28352i: [2, 1, 1, 1, 1]; y = -2.7e-07-1.45117i: [2, 1, 1, 1, 1]; y = 0.0641587+1.62295i: [2, 1, 1, 1, 1]; y = -0.5+0.866025i: [2, 2, 1, 1]; y = inf: [2, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.61925, 3.71549, 3.72543, 3.85807, 3.86189, 4.12425, 4.17840, 4.25578, 4.26153, 4.31155, 4.34062, 4.40718, 4.78105, 4.81204, 4.81485, 4.83714, 4.83763, 4.89276, 4.90890, 4.91391.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1548288 | b9286e8a420ee585 |
| data/chart_map.png | 31229 | 08efbbc5d7a7903f |
| data/chart_meta.json | 50199 | 2437581577808715 |
| data/conformal_data.js | 45312 | e63e1729e3a93de6 |
| data/curve_data.js | 55014 | 2c4102fa101c8e76 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 33, mono 2, metric 127, group 451, charts 19, page 1, browser 1390, gate 225, gate31 182, gate35 194, gate41 191, gate42 181, gate43 185, gate-dyn 73. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-24-quad-specs/specs/make_b2_p0014.py (branch atlas-genus-modp-3). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. The other component of B2-p0014 is the complex conjugate of this one (see `component`). Judge for pages over Q(w): quad/b2_judge.py of atlas-verify-pages 09c94051b (orchestrator, 2026-12-24), not count/b2_judge_quad.py.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js 9da13a492c804932, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b9286e8a420ee585, data/chart_map.png 08efbbc5d7a7903f, data/chart_meta.json 2437581577808715, data/conformal_data.js e63e1729e3a93de6, data/curve_data.js 2c4102fa101c8e76. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
