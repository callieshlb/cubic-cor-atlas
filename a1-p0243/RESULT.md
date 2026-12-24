# A1-p0243: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0243 of A1-p0243, stratum A1, tau [0, 3, 4, 5, 6, 4, 3]. x: x = x3 = position of vertex 3 (frame of A1-p0243: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0243.json --h 0.06`; builder commit e515b1b01; spec sha256 2d2d00d9e38246eb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 60614, E 181860, F 121240, chi -6, bad edges 0, components 1, links ok True; final mesh: V 76765, E 230313, F 153542, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 94 of 94 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 16, 'w_meets': 28, 'total': 66}; spec {'drop': 22, 'collision': 16, 'w_meets': 28, 'total': 66} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 4.60e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.58e-36; 12 vertex cycles, error 2.73e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference -5.65e-10; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2857 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8472, median 3.9e-06, max 6.2e-05, over 1e-3: 0; x: n 8472, median 4.1e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 216317, median 3.9e-06, max 8.5e-05; x: n 216317, median 4.1e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.2e-05, 5.3e-05; max x 1.4e-04, 2.5e-04, 2.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8802; holes 0; 167 charts | yes |
| P1 | < 1e-30 | closing errors 1.02e-80, 2.18e-80, 8.17e-81, 9.01e-80, 1.22e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9889, disc off centre 0.9850, dynamical plane start 0.7747, off centre 1.0000 | **NO** |
| V2s start view | raw, no level | 1754 of 1758 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1755 of 1757 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 9.3e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2247747 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1947 conditioned points differ, 53 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1942 conditioned points differ, 58 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1937 conditioned points differ, 63 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1918 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1943 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1911 settled points differ (in double: 1); conditioned (G1) points left out: 23; G1 on this seed: 6 of 1934 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1923 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 4 of 1953 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1919; G1s: 1 of 1920; left out: 28; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1930; G1s: 0 of 1930; left out: 12; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1919; G1s: 2 of 1919; left out: 18; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 422, 0 of 2025; conditioned 0 of 2025, 1 of 1964, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 41315 | 6.0e-06 | 2.3e-04 | 9.2e-01 | 128 |
| 0.02 to 0.05 | 16297 | 7.3e-06 | 3.3e-04 | 8.6e-04 | 0 |
| 0.05 to 0.1 | 15071 | 9.4e-06 | 2.8e-04 | 8.0e-04 | 0 |
| 0.1 to 0.3 | 85513 | 8.6e-06 | 1.8e-04 | 7.5e-04 | 0 |
| 0.3 to 99 | 57818 | 6.9e-06 | 6.2e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-06, 3.4e-01, 5.7e-01; after the root step 2.1e-17, 3.4e-01, 5.7e-01.

G1, conditioned points that differ (all seeds): vertex 31619 chart 71 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 58315 chart 139 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 76315 chart 126 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 25045 chart 71 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 50133 chart 67 settled 1 fails () exact 32 GPU 0 CPU 32 time 108 smallest gap 1.0e+00; vertex 16565 chart 139 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 28204 chart 126 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 60 smallest gap 1.0e+00; vertex 41479 chart 53 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 372 smallest gap 1.0e+00; vertex 62307 chart 154 settled 1 fails () exact 32 GPU 0 CPU 32 time 36 smallest gap 1.0e+00; vertex 9535 chart 114 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 65540 chart 125 settled 1 fails () exact 32 GPU 0 CPU 32 time 399 smallest gap 1.0e+00; vertex 3442 chart 139 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 63164 chart 28 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 51 smallest gap 1.0e+00; vertex 21696 chart 0 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 7928 chart 126 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 168 smallest gap 1.0e+00; vertex 69180 chart 1 settled 0 fails (iv) exact 32 GPU 0 CPU 0 time 187 smallest gap 1.0e+00; vertex 9988 chart 126 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 59 smallest gap 1.0e+00; vertex 8046 chart 161 settled 1 fails () exact 32 GPU 0 CPU 32 time 79 smallest gap 1.0e+00; vertex 65001 chart 84 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 274 smallest gap 1.0e+00; vertex 20895 chart 1 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 49837 chart 60 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 62537 chart 60 settled 1 fails () exact 32 GPU 0 CPU 32 time 236 smallest gap 1.0e+00; vertex 49591 chart 28 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 71005 chart 1 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 32615 chart 139 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 22, collision 16, w_meets 28, total 66. 0/0 places: 32. Cycle types over the branch candidates that are not trivial: y = -7.97149+0i: [2, 1, 1]; y = -0.169417+0i: [2, 1, 1]; y = 0.742662+0i: [2, 1, 1]; y = 1.15419+0i: [2, 1, 1]; y = 1.92872+0.117551i: [2, 1, 1]; y = 1.92872-0.117551i: [2, 1, 1]; y = 0.500292+0.129625i: [2, 1, 1]; y = 0.500292-0.129625i: [2, 1, 1]; y = 0.813256+0.177007i: [2, 1, 1]; y = 0.813256-0.177007i: [2, 1, 1]; y = -0.0214291+0.250232i: [2, 1, 1]; y = -0.0214291-0.250232i: [2, 1, 1]; y = -2.28063+1.4169i: [2, 1, 1]; y = -2.28063-1.4169i: [2, 1, 1].

Shortest distinct translation lengths: 3.32063, 3.44443, 3.64723, 4.14159, 4.26022, 4.69477, 4.77568, 4.86556, 5.12177, 5.12202, 5.17165, 5.23290, 5.29200, 5.40220, 5.44350, 5.62233, 5.73918, 5.80225, 5.84907, 5.89558.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2052096 | 0be4f521df2341f0 |
| data/chart_map.png | 83290 | c9e2236ede513f67 |
| data/chart_meta.json | 59945 | 69f74278ec960adf |
| data/conformal_data.js | 45106 | e33fdb34c5b6f61e |
| data/curve_data.js | 17529 | 31e6162de67ee4d3 |

Total 2.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 46, mono 6, metric 21, group 132, charts 27, page 1, browser 615, gate 219, gate31 175, gate35 164, gate41 206, gate42 299, gate43 210, gate-dyn 112. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0243/model_xy.json (model over Q: elimination modulo 10 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0243/). The other variables on the model: t = (4*x**4*y**2 - 10*x**4*y + 6*x**4 - 4*x**3*y**3 - 6*x**3*y**2 + 18*x**3*y - 10*x**3 + 12*x**2*y**2 - 2*x**2*y - 13*x**2 + 4*x*y**3 - 14*x*y**2 - 4*x*y + 14*x + 2*y**3 - 7*y**2 + 2*y + 8)/(3*x**3 + 10*x**2*y - 4*x**2 + 5*x*y**2 - 10*x*y - 4*x - 2*y**3 + 6*y**2 - 4*y); x5 = (-2*x**4*y**2 + 2*x**4*y + 2*x**3*y**3 + 6*x**3*y**2 - 2*x**3*y + x**3 - 4*x**2*y**2 - 6*x**2*y - 4*x**2 - 2*x*y**3 + 3*x*y**2 + 2*x*y + 4*x + 2*y**3 - 6*y**2 + 4*y)/(6*x**3 + 2*x**2*y - 11*x**2 + 6*x*y**2 - 4*x*y - 2*x + 2*y**3 - 9*y**2 + 2*y + 8); x6 = (10*x**4*y**2 - 10*x**4*y - 10*x**3*y**3 - 38*x**3*y**2 + 48*x**3*y - 5*x**3 + 8*x**2*y**3 + 8*x**2*y**2 - 26*x**2*y + 24*x**2 + 16*x*y**3 - 11*x*y**2 - 42*x*y - 28*x - 14*y**3 + 42*y**2 - 28*y)/(15*x**2 + 28*x*y + 50*x - 11*y**2 + 30*y - 56) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 4 from 2d7155c3d:runs/2026-12-22-p5-genus-a1-2; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. The curve of this portrait has two components over Q, of genus 0 and 4 on file; this spec is the component of genus 4 (bidegree (4, 4) in (x3, x4); the other one has (3, 3)).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 22 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9889, disc off centre 0.9850, dynamical plane start 0.7747, off centre 1.0000; before: agreement: disc start 0.9889, disc off centre 0.9850, dynamical plane start 0.7747, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0be4f521df2341f0, data/chart_map.png c9e2236ede513f67, data/chart_meta.json 69f74278ec960adf, data/conformal_data.js e33fdb34c5b6f61e, data/curve_data.js 31e6162de67ee4d3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
