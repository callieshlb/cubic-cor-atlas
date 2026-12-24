# A1-p0258: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V4, G1t seed 42; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0258 of A1-p0258, stratum A1, tau [1, 3, 4, 4, 5, 6, 3]. x: x = x4 = position of vertex 4 (frame of A1-p0258: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0258.json --h 0.06`; builder commit 005e6dfc0; spec sha256 8eb1cf1500f96735. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 79941, E 239859, F 159906, chi -12, bad edges 0, components 1, links ok True; final mesh: V 121087, E 363297, F 242198, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 78 of 78 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 19, 'w_meets': 33, 'total': 72}; spec {'drop': 20, 'collision': 19, 'w_meets': 33, 'total': 72} | yes |
| U1 | < 1e-9 | 2.93e-14 (double), 3.99e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.13e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.56e-34; 25 vertex cycles, error 1.87e-32 | yes |
| U4 | < 1e-8; 0; -12 | area difference -8.53e-14; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.0483 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8139, median 4.0e-06, max 5.5e-05, over 1e-3: 0; x: n 8139, median 3.9e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 332245, median 4.0e-06, max 1.0e-04; x: n 332245, median 3.9e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.1e-05, 7.0e-05; max x 4.8e-05, 5.7e-05, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8842; holes 0; 199 charts | yes |
| P1 | < 1e-30 | closing errors 3.14e-80, 2.88e-79, 1.18e-77, 1.25e-80, 4.92e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 2.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 198 of 200 | **NO** |
| D1 | <= 10e6 | 2628704 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1996 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1989 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 1 of 1995 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1994 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1987; G1s: 0 of 1987; left out: 5; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1992; G1s: 0 of 1992; left out: 3; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1994; left out: 3; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26487 | 8.7e-06 | 1.6e-02 | 1.0e+00 | 321 |
| 0.02 to 0.05 | 17908 | 7.7e-06 | 8.0e-04 | 1.0e+00 | 52 |
| 0.05 to 0.1 | 16010 | 7.8e-06 | 2.6e-04 | 7.2e-03 | 0 |
| 0.1 to 0.3 | 83890 | 6.4e-06 | 1.8e-04 | 1.1e-03 | 0 |
| 0.3 to 99 | 187688 | 5.2e-06 | 4.4e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.1e-07, 9.0e-01, 9.9e-01; after the root step 2.6e-17, 9.0e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 79573 chart 177 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 79519 chart 177 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 79552 chart 177 settled 0 fails (iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 36624 chart 150 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 7. Punctures: drop 20, collision 19, w_meets 33, total 72. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = -4.96543+0i: [2, 1, 1, 1, 1, 1]; y = -3.41914+0i: [2, 1, 1, 1, 1, 1]; y = -0.569984+0i: [2, 1, 1, 1, 1, 1]; y = 1.29112+0i: [2, 1, 1, 1, 1, 1]; y = 0.681229+0.100809i: [2, 1, 1, 1, 1, 1]; y = 0.681229-0.100809i: [2, 1, 1, 1, 1, 1]; y = 0.0864441+0.135811i: [2, 1, 1, 1, 1, 1]; y = 0.0864441-0.135811i: [2, 1, 1, 1, 1, 1]; y = 0.325696+0.188348i: [2, 1, 1, 1, 1, 1]; y = 0.325696-0.188348i: [2, 1, 1, 1, 1, 1]; y = 0.130517+0.277986i: [2, 1, 1, 1, 1, 1]; y = 0.130517-0.277986i: [2, 1, 1, 1, 1, 1]; y = 0.19081+0.341886i: [2, 1, 1, 1, 1, 1]; y = 0.19081-0.341886i: [2, 1, 1, 1, 1, 1]; y = 1.14212+0.419747i: [2, 1, 1, 1, 1, 1]; y = 1.14212-0.419747i: [2, 1, 1, 1, 1, 1]; y = 0.480098+0.580553i: [2, 1, 1, 1, 1, 1]; y = 0.480098-0.580553i: [2, 1, 1, 1, 1, 1]; y = -0.365337+0.871471i: [2, 1, 1, 1, 1, 1]; y = -0.365337-0.871471i: [2, 1, 1, 1, 1, 1]; y = 3.9994+0.893728i: [2, 1, 1, 1, 1, 1]; y = 3.9994-0.893728i: [2, 1, 1, 1, 1, 1]; y = 1.5512+1.27687i: [2, 1, 1, 1, 1, 1]; y = 1.5512-1.27687i: [2, 1, 1, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1, 1, 1]; y = inf: [2, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.59734, 3.71365, 3.85744, 4.28636, 4.57725, 4.65095, 4.67372, 4.77180, 4.85641, 4.95206, 4.96293, 5.10154, 5.17008, 5.18966, 5.43918, 5.52161, 5.55403, 5.56489, 5.60065, 5.68915.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2506752 | 0312d63c1f0093e7 |
| data/chart_map.png | 38778 | 7ce26981be58253a |
| data/chart_meta.json | 77774 | ad90544d593ea7fa |
| data/conformal_data.js | 61468 | 5e643e51a0df78ba |
| data/curve_data.js | 57915 | 9ddf78980b0ebf31 |

Total 2.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 60, mono 8, metric 160, group 461, charts 52, page 1, browser 1692, gate 208, gate31 193, gate35 187, gate41 224, gate42 230, gate43 303, gate-dyn 185. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0258/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x5) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0258/). The other variables on the model: t = (-3*x**2 + 3*x*y + 3*x - 2*y**3 + 3*y**2 - 3*y)/(x**2 - x*y - x + y**3 - 2*y**2 + y); x3 = (x**2 - x*y - x + y**3 - 2*y**2 + y)/(3*x**2 - 3*x*y - 3*x + 2*y**3 - 3*y**2 + 3*y); x6 = (x**2 - x*y - x + y**3 - 2*y**2 + y)/(x**2 - x*y - x + y**2 + y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from 2a44eeec:runs/2026-12-09-cubic-cor-atlas/site/data/census.json; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.291310, 0.168188 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0312d63c1f0093e7, data/chart_map.png 7ce26981be58253a, data/chart_meta.json ad90544d593ea7fa, data/conformal_data.js 5e643e51a0df78ba, data/curve_data.js 9ddf78980b0ebf31. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
