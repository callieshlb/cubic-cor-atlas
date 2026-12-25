# B1-p0123: page for the genus 3 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0123 of B1-p0123, stratum B1, tau [2, 3, 4, 5, 2, 6, 5]. x: position of vertex 3 (normal form B1, f = mu o h). y: position of vertex 2.

Command: `python3 builder/build.py specs/B1-p0123.json --h 0.06`; builder commit ae8a1e3249; spec sha256 cfa305c3612c8daf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 71686, E 215070, F 143380, chi -4, bad edges 0, components 1, links ok True; final mesh: V 92972, E 278928, F 185952, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 63 of 63 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 19, 'w_meets': 13, 'total': 53}; spec gives none | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.97e-39 (160 bits) | yes |
| U2 | < 1e-8 | -2.77e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.17e-36; 9 vertex cycles, error 3.19e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 5.90e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9009 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7704, median 3.8e-06, max 7.1e-05, over 1e-3: 0; x: n 7704, median 4.0e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 239450, median 3.8e-06, max 1.2e-04; x: n 239450, median 4.0e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 3.4e-05, 8.7e-05; max x 2.9e-05, 9.5e-05, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8945; holes 0; 252 charts | yes |
| P1 | < 1e-30 | closing errors 1.77e-80, 3.07e-78, 8.92e-80, 7.84e-80, 1.84e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1788 of 1788 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1785 of 1786 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3284908 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1980 conditioned points differ, 20 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 4 of 1967 settled points differ (in double: 1); conditioned (G1) points left out: 14; G1 on this seed: 4 of 1981 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1960 settled points differ (in double: 1); conditioned (G1) points left out: 15; G1 on this seed: 6 of 1975 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 5 of 1973 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 5 of 1982 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1959; G1s: 3 of 1959; left out: 18; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1966; G1s: 2 of 1966; left out: 14; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1981; G1s: 1 of 1981; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 89787 | 4.9e-06 | 2.8e-03 | 1.0e+00 | 894 |
| 0.02 to 0.05 | 31398 | 5.2e-06 | 5.8e-01 | 1.0e+00 | 536 |
| 0.05 to 0.1 | 33618 | 6.2e-06 | 4.5e-03 | 2.4e-01 | 319 |
| 0.1 to 0.3 | 73332 | 6.9e-06 | 2.6e-04 | 2.4e-02 | 28 |
| 0.3 to 99 | 10749 | 7.9e-06 | 8.9e-05 | 4.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.6e-07, 7.3e-01, 8.7e-01; after the root step 2.4e-17, 7.3e-01, 8.7e-01.

G1, conditioned points that differ (all seeds): vertex 30415 chart 38 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 42687 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42772 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 30439 chart 38 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 42714 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43353 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42730 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 25519 chart 20 settled 0 fails (iii) exact 0 GPU 11 CPU 11 time 600 smallest gap nan; vertex 90149 chart 106 settled 1 fails () exact 0 GPU 16 CPU 16 time 600 smallest gap nan; vertex 42751 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43377 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42715 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 79874 chart 201 settled 1 fails () exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 43049 chart 172 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42714 chart 197 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43413 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42792 chart 197 settled 0 fails (iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 42789 chart 197 settled 0 fails (iii) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43431 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 30428 chart 144 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 43439 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43441 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 43375 chart 7 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 21, collision 19, w_meets 13, total 53. 0/0 places: 169. Cycle types over the branch candidates that are not trivial: y = -3+0i: [2, 1, 1, 1, 1]; y = -0.511375+0i: [2, 1, 1, 1, 1]; y = 0.766269+0i: [2, 1, 1, 1, 1]; y = 0.389959+0.0119486i: [2, 1, 1, 1, 1]; y = 0.389959-0.0119486i: [2, 1, 1, 1, 1]; y = -0.48055+0.022834i: [2, 1, 1, 1, 1]; y = -0.48055-0.022834i: [2, 1, 1, 1, 1]; y = 0.706867+0.227933i: [2, 1, 1, 1, 1]; y = 0.706867-0.227933i: [2, 1, 1, 1, 1]; y = -1.0342+0.400922i: [2, 1, 1, 1, 1]; y = -1.0342-0.400922i: [2, 1, 1, 1, 1]; y = -0.287389+0.965634i: [2, 1, 1, 1, 1]; y = -0.287389-0.965634i: [2, 1, 1, 1, 1]; y = -0.5+0i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1].

Shortest distinct translation lengths: 2.81726, 3.55314, 3.57339, 3.71888, 3.80092, 3.96359, 4.13343, 4.19232, 4.24490, 4.29500, 4.38528, 4.40288, 4.40665, 4.52574, 4.87497, 4.92107, 4.93742, 5.00787, 5.04649, 5.32660.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3121152 | dfeef0dad3c927d3 |
| data/chart_map.png | 37944 | f80d8d53fe4013fe |
| data/chart_meta.json | 88187 | e75dd197defcbe53 |
| data/conformal_data.js | 33886 | d7806a46217d6b30 |
| data/curve_data.js | 120701 | 5adf1d577fb2e47c |
| data/display.js | 783 | 3609e0114b337553 |

Total 3.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 48, mono 3, metric 45, group 61, charts 49, page 1, browser 1156, gate 187, gate31 190, gate35 216, gate41 192, gate42 185, gate43 198, gate-dyn 106. Peak memory of one process 2.3 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 6, "points": 15, "worst_chordal": "1.9846e-47", "crit_and_distinct_failures": [], "cycles_have_critical": false} No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.389980, -0.723013 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin dfeef0dad3c927d3, data/chart_map.png f80d8d53fe4013fe, data/chart_meta.json e75dd197defcbe53, data/conformal_data.js d7806a46217d6b30, data/curve_data.js 5adf1d577fb2e47c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
