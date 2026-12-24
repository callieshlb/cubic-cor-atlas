# A1-p0282: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0282 of A1-p0282, stratum A1, tau [1, 3, 4, 5, 6, 3, 1]. x: x = x3 = position of vertex 3 (frame of A1-p0282: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0282.json --h 0.06`; builder commit d9cbff3e5; spec sha256 b66353a6c1b43e56. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 61161, E 183495, F 122330, chi -4, bad edges 0, components 1, links ok True; final mesh: V 76690, E 230082, F 153388, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 79 of 79 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 18, 'w_meets': 26, 'total': 62}; spec {'drop': 18, 'collision': 18, 'w_meets': 26, 'total': 62} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 1.20e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.95e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.30e-35; 10 vertex cycles, error 3.02e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference -2.61e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8134 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8219, median 3.9e-06, max 7.5e-05, over 1e-3: 0; x: n 8219, median 4.0e-06, max 2.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 210054, median 3.9e-06, max 1.1e-04; x: n 210054, median 3.9e-06, max 3.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.3e-05, 4.5e-05; max x 1.3e-04, 3.9e-04, 2.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8912; holes 0; 185 charts | yes |
| P1 | < 1e-30 | closing errors 4.13e-79, 1.37e-79, 1.88e-80, 2.52e-78, 8.94e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2467469 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1988 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1991 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1989 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1990 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1993; G1s: 1 of 1993; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1995; G1s: 1 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1990; G1s: 1 of 1991; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 35575 | 6.3e-06 | 1.5e-02 | 1.0e+00 | 384 |
| 0.02 to 0.05 | 21834 | 6.3e-06 | 1.4e-01 | 1.0e+00 | 529 |
| 0.05 to 0.1 | 22763 | 6.9e-06 | 1.6e-04 | 3.0e-01 | 62 |
| 0.1 to 0.3 | 76051 | 6.4e-06 | 1.2e-04 | 4.0e-04 | 0 |
| 0.3 to 99 | 53598 | 5.4e-06 | 6.2e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.1e-07, 8.2e-01, 1.0e+00; after the root step 3.3e-17, 8.2e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 38580 chart 6 settled 1 fails () exact 2 GPU 4 CPU 0 time 600 smallest gap nan; vertex 38601 chart 6 settled 1 fails () exact 2 GPU 4 CPU 2 time 600 smallest gap nan; vertex 37973 chart 88 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 5. Punctures: drop 18, collision 18, w_meets 26, total 62. 0/0 places: 23. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = 0.653132+0i: [2, 1, 1, 1]; y = 0.933109+0i: [2, 1, 1, 1]; y = 1.48437+0i: [2, 1, 1, 1]; y = 5.32973+0i: [2, 1, 1, 1]; y = -0.435218+0.0284764i: [2, 1, 1, 1]; y = -0.435218-0.0284764i: [2, 1, 1, 1]; y = -0.0613544+0.192436i: [2, 1, 1, 1]; y = -0.0613544-0.192436i: [2, 1, 1, 1]; y = 0.648257+0.273298i: [2, 1, 1, 1]; y = 0.648257-0.273298i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1]; y = inf: [3, 1, 1].

Shortest distinct translation lengths: 2.58047, 2.98873, 3.42620, 3.53514, 3.63430, 3.63995, 3.93553, 4.26348, 4.27084, 4.34746, 4.44303, 4.51991, 4.60619, 4.62564, 4.75172, 4.87656, 4.91873, 5.02858, 5.16095, 5.24285.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2273280 | e499b6052be0a6a2 |
| data/chart_map.png | 81479 | 71d0da53633ff696 |
| data/chart_meta.json | 66861 | f7c52920e40f0526 |
| data/conformal_data.js | 38015 | 82d5f9bb326c7070 |
| data/curve_data.js | 33687 | 57035674775b62e2 |

Total 2.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 54, mono 4, metric 20, group 60, charts 27, page 1, browser 1563, gate 207, gate31 224, gate35 239, gate41 256, gate42 223, gate43 253, gate-dyn 100. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-p0282/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0282/). The other variables on the model: t = (2*x**5*y - 6*x**4*y + 4*x**3*y**2 - 22*x**3*y - 3*x**3 + 4*x**2*y**3 - 4*x**2*y**2 + 77*x**2*y + 12*x*y**3 - 39*x*y**2 - 66*x*y + 8*x - 17*y**3 + 58*y**2 - 8*y)/(x**3 - 3*x**2*y + 2*x**2 - 7*x*y**2 + 18*x*y - 4*x + 5*y**3 - 16*y**2 + 4*y); x5 = (64*x**4*y**3 + 24*x**4*y**2 - 416*x**3*y**3 - 92*x**3*y**2 + 128*x**2*y**4 + 800*x**2*y**3 - 70*x**2*y**2 + 85*x**2*y + 12*x**2 + 128*x*y**5 - 528*x*y**4 - 568*x*y**3 + 424*x*y**2 - 166*x*y + 14*x - 64*y**5 + 304*y**4 + 155*y**3 - 220*y**2 - 14*y)/(41*x**2 - 4*x*y - 120*x - 120*y**3 + 83*y**2 + 120*y); x6 = (64*x**4*y**3 + 24*x**4*y**2 - 416*x**3*y**3 - 92*x**3*y**2 + 128*x**2*y**4 + 800*x**2*y**3 - 70*x**2*y**2 + 85*x**2*y + 94*x**2 + 128*x*y**5 - 528*x*y**4 - 568*x*y**3 + 424*x*y**2 - 174*x*y - 226*x - 64*y**5 + 304*y**4 - 85*y**3 - 54*y**2 + 226*y)/(41*x**2 - 4*x*y - 120*x - 120*y**3 + 83*y**2 + 120*y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from census.json (site) RAW, atlas-p5-a1 genus sweep; route E here; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.122496, 0.122496 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 17 honest, 1 with good reduction (D5).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e499b6052be0a6a2, data/chart_map.png 71d0da53633ff696, data/chart_meta.json f7c52920e40f0526, data/conformal_data.js 82d5f9bb326c7070, data/curve_data.js 57035674775b62e2. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
