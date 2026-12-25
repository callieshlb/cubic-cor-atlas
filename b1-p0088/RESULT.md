# B1-p0088: page for the genus 5 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0088 of B1-p0088, stratum B1, tau [2, 3, 0, 4, 5, 4]. x: position of vertex 3 (normal form B1, f = mu o h). y: position of vertex 2.

Command: `python3 builder/build.py specs/B1-p0088.json --h 0.06`; builder commit ae8a1e3249; spec sha256 ac99f6cb036fbfa3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 45042, E 135150, F 90100, chi -8, bad edges 0, components 1, links ok True; final mesh: V 81209, E 243651, F 162434, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 42 of 42 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 14, 'w_meets': 13, 'total': 49}; spec gives none | yes |
| U1 | < 1e-9 | 7.90e-13 (double), 2.40e-38 (160 bits) | yes |
| U2 | < 1e-8 | 2.13e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.34e-35; 15 vertex cycles, error 1.73e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference 8.53e-14; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.6742 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7682, median 3.8e-06, max 7.8e-05, over 1e-3: 0; x: n 7682, median 4.1e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 207342, median 3.8e-06, max 9.5e-05; x: n 207342, median 4.0e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.7e-05, 4.2e-05; max x 5.3e-05, 8.7e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8985; holes 0; 208 charts | yes |
| P1 | < 1e-30 | closing errors 5.15e-81, 2.98e-80, 4.59e-80, 4.05e-78, 8.74e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9368, disc off centre 0.9584, dynamical plane start 0.0755, off centre 0.8511 | **NO** |
| V2s start view | raw, no level | 1563 of 1570 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1595 of 1599 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.5e+00, over 1e-4: 4.10 %, over 1e-3: 1.16 %; cycle used for captures: max 1.0e+00, over 1e-4: 4.10 %, over 1e-3: 1.27 % | repair list |
| V3 | < 1e-12 | largest relative F 9.2e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2716514 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1769 conditioned points differ, 231 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1777 conditioned points differ, 223 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1781 conditioned points differ, 219 unconditioned; page data read in double: 8 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1729 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 13 of 1768 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1732 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 8 of 1764 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1730 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 7 of 1769 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1734; G1s: 0 of 1736; left out: 35; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1731; G1s: 0 of 1734; left out: 46; conditioned points where a change of 1e-14 changes the reference: 17 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1752; G1s: 0 of 1752; left out: 29; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2012, 0 of 2025, 0 of 1185; conditioned 0 of 2016, 0 of 2025, 1 of 1195 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 18222 | 7.7e-06 | 6.2e-04 | 9.6e-01 | 80 |
| 0.02 to 0.05 | 11357 | 7.7e-06 | 9.2e-01 | 1.0e+00 | 925 |
| 0.05 to 0.1 | 10273 | 9.8e-06 | 8.7e-01 | 9.7e-01 | 1288 |
| 0.1 to 0.3 | 52025 | 6.5e-06 | 5.1e-01 | 9.9e-01 | 1443 |
| 0.3 to 99 | 115306 | 6.4e-06 | 5.3e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.7e-08, 9.7e-01, 1.0e+00; after the root step 1.7e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 13651 chart 193 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 90 smallest gap 7.4e-01; vertex 24366 chart 141 settled 0 fails (iii) exact 33 GPU 0 CPU 32 time 45 smallest gap 3.0e-01; vertex 22438 chart 103 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 98 smallest gap 3.6e-02; vertex 40537 chart 135 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 2.6e-01; vertex 19062 chart 119 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 155 smallest gap 9.0e-01; vertex 18064 chart 134 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 364 smallest gap 4.7e-01; vertex 24941 chart 179 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 161 smallest gap 2.8e-01; vertex 12152 chart 120 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 8.8e-01; vertex 34148 chart 14 settled 0 fails (iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.3e-01; vertex 33938 chart 123 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.3e-01; vertex 72614 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 6.8e-01; vertex 33883 chart 124 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.4e-01; vertex 24895 chart 189 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 2.6e-01; vertex 45537 chart 21 settled 0 fails (iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.6e-01; vertex 55873 chart 22 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 312 smallest gap 4.8e-01; vertex 70161 chart 135 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 0 time 267 smallest gap 3.8e-01; vertex 2057 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 6.6e-01; vertex 9649 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 4.5e-01; vertex 80884 chart 123 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.2e-01; vertex 45799 chart 63 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 178 smallest gap 7.3e-01; vertex 7351 chart 106 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 8.2e-01; vertex 24895 chart 189 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 2.6e-01; vertex 53795 chart 57 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 8.4e-01; vertex 7583 chart 175 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 29 smallest gap 8.9e-01; vertex 45477 chart 192 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.5e-01; vertex 64278 chart 11 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 1.1e-01; vertex 58636 chart 126 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 133 smallest gap 4.3e-01; vertex 45163 chart 131 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 1.5e-01; vertex 4841 chart 203 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 91 smallest gap 5.9e-01; vertex 39789 chart 125 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 8.9e-01; vertex 18064 chart 134 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 364 smallest gap 4.7e-01; vertex 67058 chart 135 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.3e-01; vertex 70197 chart 111 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 134 smallest gap 7.1e-01; vertex 329 chart 64 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 246 smallest gap 3.4e-01; vertex 45161 chart 28 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.0e-01; vertex 383 chart 197 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 0 time 157 smallest gap 2.7e-01; vertex 52525 chart 91 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 293 smallest gap 2.9e-01; vertex 39789 chart 125 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 56 smallest gap 8.9e-01; vertex 15240 chart 125 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 29 smallest gap 9.1e-01; vertex 33883 chart 124 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.4e-01; vertex 50206 chart 79 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 168 smallest gap 7.4e-01; vertex 13455 chart 140 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 67 smallest gap 8.5e-01; vertex 70601 chart 86 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 270 smallest gap 8.8e-01; vertex 34056 chart 136 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 8.3e-01; vertex 60197 chart 63 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.5e-01; vertex 25055 chart 95 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 145 smallest gap 2.9e-01.

## Places

Sheets 6. Punctures: drop 22, collision 14, w_meets 13, total 49. 0/0 places: 20. Cycle types over the branch candidates that are not trivial: y = 0+0i: [4, 1, 1]; y = 2.00288+0.135307i: [2, 1, 1, 1, 1]; y = 2.00288-0.135307i: [2, 1, 1, 1, 1]; y = -0.22442+0.212083i: [2, 1, 1, 1, 1]; y = -0.22442-0.212083i: [2, 1, 1, 1, 1]; y = 0.498793+0.220696i: [2, 1, 1, 1, 1]; y = 0.498793-0.220696i: [2, 1, 1, 1, 1]; y = 1.02112+0.254262i: [2, 1, 1, 1, 1]; y = 1.02112-0.254262i: [2, 1, 1, 1, 1]; y = 0.904127+0.327912i: [2, 1, 1, 1, 1]; y = 0.904127-0.327912i: [2, 1, 1, 1, 1]; y = 2.05942+0.687897i: [2, 1, 1, 1, 1]; y = 2.05942-0.687897i: [2, 1, 1, 1, 1]; y = -0.5+0i: [2, 1, 1, 1, 1]; y = 1.5+0i: [2, 2, 1, 1]; y = 1+0i: [2, 2, 1, 1].

Shortest distinct translation lengths: 2.31611, 3.81352, 3.94237, 3.96893, 3.98410, 4.16553, 4.63222, 4.63604, 4.85034, 4.86613, 4.92125, 4.99622, 5.06056, 5.06461, 5.07107, 5.42236, 5.46357, 5.47719, 5.55910, 5.66927.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2555904 | d92212ee08033b5e |
| data/chart_map.png | 36186 | 6ba0441116e94423 |
| data/chart_meta.json | 77858 | f40c95e2918e77ff |
| data/conformal_data.js | 42163 | db1ec1bee1b693dd |
| data/curve_data.js | 45796 | 048c2850f4363747 |

Total 2.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 33, mono 2, metric 116, group 314, charts 27, page 1, browser 768, gate 170, gate31 181, gate35 176, gate41 172, gate42 168, gate43 164, gate-dyn 104. Peak memory of one process 3.6 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 6, "points": 15, "worst_chordal": "2.3578e-43", "crit_and_distinct_failures": [], "cycles_have_critical": false} formula B (lead 15:06Z): mu = cofactors of arrow rows [0, 1, 2] (x, y only); marked points ['4', '5'] from forward orbits of x, y; proportional to the earlier formula modulo F exactly (scripts/formulaB.py). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.465141, 0.124634 of the disc, score 0.4547, 8 visible regions; 10 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9368, disc off centre 0.9584, dynamical plane start 1.0000, off centre 0.8511; before: agreement: disc start 0.9368, disc off centre 0.9584, dynamical plane start 0.0755, off centre 0.8511.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d92212ee08033b5e, data/chart_map.png 6ba0441116e94423, data/chart_meta.json f40c95e2918e77ff, data/conformal_data.js db1ec1bee1b693dd, data/curve_data.js 048c2850f4363747. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
