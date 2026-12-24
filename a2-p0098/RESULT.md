# A2-p0098: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0098 of A2-p0098, stratum A2, tau [2, 0, 3, 4, 5, 4]. x: position of vertex 3 (normal form A2, f = mu o h). y: position of vertex 2.

Command: `python3 builder/build.py specs/A2-p0098.json --h 0.06`; builder commit b33df9b29; spec sha256 44eca4162b751713. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 145512, E 436560, F 291040, chi -8, bad edges 0, components 1, links ok True; final mesh: V 191931, E 575817, F 383878, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 64 of 64 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 12, 'w_meets': 36, 'total': 76}; spec gives none | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 2.48e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.84e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.55e-34; 18 vertex cycles, error 1.15e-33 | yes |
| U4 | < 1e-8; 0; -8 | area difference -1.42e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7724 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7725, median 4.0e-06, max 8.4e-05, over 1e-3: 0; x: n 7725, median 4.1e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 496103, median 4.0e-06, max 2.3e-04; x: n 496103, median 4.1e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.9e-04, 2.3e-04, 1.9e-04; max x 1.9e-04, 2.2e-04, 2.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8957; holes 0; 271 charts | yes |
| P1 | < 1e-30 | closing errors 5.04e-78, 2.67e-79, 3.7e-78, 4.28e-77, 2.52e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9826 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3527237 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1994 settled points differ (in double: 1); conditioned (G1) points left out: 1; G1 on this seed: 2 of 1995 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1991 settled points differ (in double: 1); conditioned (G1) points left out: 3; G1 on this seed: 1 of 1994 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1995 settled points differ (in double: 1); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1996 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1994; G1s: 2 of 1994; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1992; G1s: 4 of 1992; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 5 of 1995; G1s: 5 of 1995; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 1903, 0 of 2025; conditioned 0 of 2025, 0 of 1903, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 48440 | 1.2e-05 | 8.3e-01 | 1.0e+00 | 2263 |
| 0.02 to 0.05 | 20844 | 1.3e-05 | 8.4e-01 | 1.0e+00 | 727 |
| 0.05 to 0.1 | 21088 | 8.0e-06 | 8.3e-01 | 1.0e+00 | 513 |
| 0.1 to 0.3 | 131161 | 6.2e-06 | 1.5e-04 | 9.8e-01 | 405 |
| 0.3 to 99 | 274322 | 6.1e-06 | 4.0e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.4e-07, 9.7e-01, 1.0e+00; after the root step 2.0e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 90415 chart 187 settled 1 fails () exact 0 GPU 20 CPU 0 time 600 smallest gap nan; vertex 89884 chart 186 settled 1 fails () exact 0 GPU 23 CPU 0 time 600 smallest gap nan; vertex 60098 chart 85 settled 0 fails (iii) exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 35157 chart 242 settled 1 fails () exact 0 GPU 9 CPU 0 time 600 smallest gap nan; vertex 401 chart 128 settled 1 fails () exact 0 GPU 13 CPU 0 time 600 smallest gap nan; vertex 144647 chart 242 settled 1 fails () exact 5 GPU 3 CPU 0 time 600 smallest gap nan; vertex 144611 chart 242 settled 1 fails () exact 5 GPU 2 CPU 5 time 600 smallest gap nan; vertex 189449 chart 105 settled 1 fails () exact 0 GPU 11 CPU 0 time 600 smallest gap nan; vertex 144736 chart 242 settled 1 fails () exact 5 GPU 3 CPU 0 time 600 smallest gap nan; vertex 144724 chart 242 settled 1 fails () exact 5 GPU 3 CPU 4 time 600 smallest gap nan; vertex 144875 chart 242 settled 1 fails () exact 5 GPU 3 CPU 3 time 600 smallest gap nan; vertex 144622 chart 242 settled 1 fails () exact 5 GPU 2 CPU 5 time 600 smallest gap nan; vertex 144809 chart 242 settled 1 fails () exact 5 GPU 3 CPU 3 time 600 smallest gap nan; vertex 145503 chart 221 settled 1 fails () exact 4 GPU 0 CPU 4 time 600 smallest gap nan; vertex 144725 chart 242 settled 1 fails () exact 5 GPU 3 CPU 2 time 600 smallest gap nan; vertex 144846 chart 242 settled 1 fails () exact 5 GPU 3 CPU 3 time 600 smallest gap nan.

## Places

Sheets 12. Punctures: drop 28, collision 12, w_meets 36, total 76. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = -10.553+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -3.79638+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.19822+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.42778+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.08167+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 6.51076+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.634615+0.151856i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.634615-0.151856i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.674755+0.186138i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.674755-0.186138i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.797273+0.18915i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.797273-0.18915i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.582081+0.228527i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.582081-0.228527i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.483606+0.253068i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.483606-0.253068i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.51798+0.349578i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.51798-0.349578i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.766991+0.418395i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.766991-0.418395i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.88624+0.608955i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.88624-0.608955i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.87683+1.37527i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.87683-1.37527i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.666667+0i: [2, 2, 2, 2, 1, 1, 1, 1]; y = inf: [2, 2, 2, 2, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.35761, 3.53449, 3.77132, 3.82305, 4.07628, 4.11730, 4.22124, 4.28242, 4.48563, 4.83203, 5.01995, 5.05911, 5.20827, 5.21578, 5.34576, 5.49320, 5.52854, 5.65501, 5.66859, 5.73101.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3330048 | eed5b6488f43910b |
| data/chart_map.png | 41454 | 99430bdfb17e5a27 |
| data/chart_meta.json | 98860 | 866adfcb8d3468b9 |
| data/conformal_data.js | 53716 | 2523c379623a6d3c |
| data/curve_data.js | 138404 | 26956e8d77e9b9ad |

Total 3.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 156, mono 11, metric 270, group 402, charts 45, page 1, browser 1811, gate 224, gate31 239, gate35 237, gate41 264, gate42 269, gate43 233, gate-dyn 67. Peak memory of one process 4.3 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 12, "points": 15, "worst_chordal": "1.1069e-43", "crit_and_distinct_failures": [], "cycles_have_critical": false} formula B (lead 15:06Z): mu = cofactors of arrow rows [0, 1, 2] (x, y only); marked points ['4', '5'] from forward orbits of x, y; proportional to the earlier formula modulo F exactly (scripts/formulaB.py). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9826; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9826.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin eed5b6488f43910b, data/chart_map.png 6ebfe45beaa69ed4, data/chart_meta.json 866adfcb8d3468b9, data/conformal_data.js 2523c379623a6d3c, data/curve_data.js 26956e8d77e9b9ad. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
