# A1-p0415: page for the genus 5 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0415 of A1-p0415, stratum A1, tau [3, 4, 5, 6, 6, 7, 3, 5]. x: x4 = position of vertex 4 (frame of A1-p0415: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0415.json --h 0.06`; builder commit d760e4537; spec sha256 3a1a43a28b7275c2. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 39100, E 117324, F 78216, chi -8, bad edges 0, components 1, links ok True; final mesh: V 70537, E 211635, F 141090, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 57 of 57 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 24, 'w_meets': 27, 'total': 68}; spec gives none | yes |
| U1 | < 1e-9 | 1.83e-12 (double), 1.56e-37 (160 bits) | yes |
| U2 | < 1e-8 | -2.42e-13; area 50.265482457436 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.66e-37; 17 vertex cycles, error 5.24e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference -5.67e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8500 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8598, median 3.9e-06, max 3.4e-05, over 1e-3: 0; x: n 8598, median 4.4e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 201389, median 3.9e-06, max 5.8e-05; x: n 201389, median 4.4e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.3e-05, 2.0e-05; max x 3.2e-05, 6.2e-05, 8.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8733; holes 0; 114 charts | yes |
| P1 | < 1e-30 | closing errors 6.13e-81, 6.6e-81, 1.62e-81, 3.83e-81, 3.4e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1797 of 1797 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1575655 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1986 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1987 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 3 of 1989 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 4 of 1992 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 2 of 1994 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1992; G1s: 1 of 1993; left out: 3; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1990; G1s: 1 of 1990; left out: 1; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1990; G1s: 3 of 1990; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 95, 0 of 1532, 0 of 2025; conditioned 44 of 343, 0 of 1549, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22657 | 6.3e-06 | 2.1e-01 | 1.0e+00 | 983 |
| 0.02 to 0.05 | 13327 | 6.2e-06 | 7.9e-02 | 5.4e-01 | 681 |
| 0.05 to 0.1 | 11837 | 7.1e-06 | 7.0e-02 | 8.9e-01 | 269 |
| 0.1 to 0.3 | 55381 | 8.3e-06 | 2.6e-04 | 8.7e-01 | 277 |
| 0.3 to 99 | 97968 | 7.2e-06 | 5.4e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 6.8e-01, 8.3e-01; after the root step 1.6e-17, 6.8e-01, 8.3e-01.

G1, conditioned points that differ (all seeds): vertex 25163 chart 44 settled 0 fails (iv) exact 2 GPU 0 CPU 0 time 600 smallest gap nan; vertex 16921 chart 8 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 16871 chart 8 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 25170 chart 44 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 24311 chart 6 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 16876 chart 8 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 24360 chart 6 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 24294 chart 6 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 24365 chart 6 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 25207 chart 44 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 16874 chart 8 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 16934 chart 8 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 25242 chart 44 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 24336 chart 6 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 16939 chart 8 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 0 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 17, collision 24, w_meets 27, total 68. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2]; y = -0.178395+0i: [2, 1, 1]; y = 0.622839+0i: [2, 1, 1]; y = -1.32472+0i: [2, 2]; y = 0.662359+0.56228i: [2, 2]; y = 0.662359-0.56228i: [2, 2]; y = -1.61803+0i: [2, 2]; y = 0.618034+0i: [2, 2]; y = 1+0i: [2, 1, 1]; y = -1+0i: [2, 1, 1].

Shortest distinct translation lengths: 2.97112, 4.05227, 4.05991, 4.06359, 4.29690, 4.37218, 4.50119, 4.81044, 5.02125, 5.36380, 5.39949, 5.49101, 5.50679, 5.81084, 5.83663, 5.89951, 5.91386, 5.94224, 5.94247, 5.97355.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1413120 | ae858774e39d1cff |
| data/chart_map.png | 74246 | 195e2481a7e5debb |
| data/chart_meta.json | 47005 | 8f4d94b96297ef65 |
| data/conformal_data.js | 49865 | ea4b7da1cc15ed19 |
| data/curve_data.js | 11253 | fab5399699c4c1a3 |

Total 1.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 23, mono 2, metric 36, group 328, charts 26, page 1, browser 2677, gate 156, gate31 159, gate35 160, gate41 195, gate42 204, gate43 209, gate-dyn 102. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-spec-readiness/fill/scripts/spec_a1.py. Coordinates: t = (-2*x*y**3 - 3*x*y**2 + x + 2*y**4 + 3*y**3 + y)/(x*y**3 + 2*x*y**2 - x*y - y**4 - 2*y**3 - y**2), x5 = -y, x6 = (-x*y**3 - 3*x*y + 2*x + y**4 - 3*y**2 + 2*y)/(x*y**2 - 2*x*y + x - y**3 - 2*y**2 + y), x7 = (x*y**3 + 2*x*y**2 - x*y - y**4 - 2*y**3 - y**2)/(2*x*y**3 + 3*x*y**2 - x - 2*y**4 - 3*y**3 - y) No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 16 honest, 1 with good reduction (D16).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ae858774e39d1cff, data/chart_map.png 195e2481a7e5debb, data/chart_meta.json 8f4d94b96297ef65, data/conformal_data.js ea4b7da1cc15ed19, data/curve_data.js fab5399699c4c1a3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
