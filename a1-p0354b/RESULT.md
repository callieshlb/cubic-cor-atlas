# A1-p0354b: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V4, G1t seed 41, G1t seed 42, G1t seed 43, HP; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0354 of A1-p0354, stratum A1, tau [3, 4, 5, 3, 4, 6, 0]. x: t = t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0354: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: x5 = position of vertex 5 (same frame).

Commands: page/surface/A1-p0354b.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 e07edbc4927e9aaf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 137226, E 411738, F 274492, chi -20, bad edges 0, components 1, links ok True; final mesh: V 227139, E 681477, F 454318, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 91 of 91 candidates equal | yes |
| M4 | equal where given | computed {'drop': 30, 'collision': 13, 'w_meets': 37, 'total': 80}; spec gives none | yes |
| U1 | < 1e-9 | 3.73e-14 (double), 6.04e-39 (160 bits) | yes |
| U2 | < 1e-8 | -3.41e-13; area 125.663706143591 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.35e-35; 42 vertex cycles, error 3.44e-33 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 4.7388 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7681, median 3.7e-06, max 4.7e-05, over 1e-3: 0; x: n 7681, median 3.8e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 586789, median 3.6e-06, max 5.6e-05; x: n 586789, median 3.8e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.4e-05, 2.5e-05; max x 7.1e-05, 1.0e-04, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8991; holes 0; 389 charts | yes |
| P1 | < 1e-30 | closing errors 2.62e-74, 2.84e-70, 1.8e-73, 5.18e-74, 1.83e-77; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1804 of 1804 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.0e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 198 of 200 | **NO** |
| D1 | <= 10e6 | 5128572 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1999 conditioned points differ, 1 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1993 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 2 of 1995 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 4 of 1998 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1991; G1s: 1 of 1991; left out: 8; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1990; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1992; G1s: 2 of 1992; left out: 2; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 249, 0 of 2025, 0 of 2025; conditioned 0 of 250, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 1 of 11 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 4 of 5978, G1: 7 of 5985 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 35010 | 6.6e-06 | 8.9e-01 | 1.0e+00 | 1523 |
| 0.02 to 0.05 | 31450 | 8.3e-06 | 3.9e-01 | 1.0e+00 | 1906 |
| 0.05 to 0.1 | 39003 | 6.0e-06 | 3.9e-01 | 1.0e+00 | 1171 |
| 0.1 to 0.3 | 161871 | 5.5e-06 | 1.7e-02 | 1.0e+00 | 1923 |
| 0.3 to 99 | 319155 | 7.3e-06 | 1.3e-02 | 1.0e+00 | 4162 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.6e-10, 1.1e-04, 6.4e-03; after the root step 1.4e-17, 1.0e-16, 2.5e-16.

G1, conditioned points that differ (all seeds): vertex 100700 chart 277 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 100029 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 100728 chart 277 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 100674 chart 277 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 101071 chart 277 settled 0 fails (iii) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 100183 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 100086 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 99975 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 100088 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 100182 chart 277 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 100053 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 99946 chart 277 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 101135 chart 277 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 100712 chart 277 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan.

## Places

Sheets 10. Punctures: drop 30, collision 13, w_meets 37, total 80. 0/0 places: 14. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1, 1, 1, 1, 1]; y = -0.830196+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.124735+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0246854+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.637112+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.953336+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.03752+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.697179+0.0963259i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.697179-0.0963259i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.358227+0.153283i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.358227-0.153283i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.146415+0.177818i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.146415-0.177818i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.441767+0.207011i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.441767-0.207011i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.62955+0.233113i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.62955-0.233113i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.91572+0.313955i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.91572-0.313955i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.51439+0.519828i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.51439-0.519828i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.373+0.521179i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.373-0.521179i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.747926+0.804927i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.747926-0.804927i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.99904+1.00448i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.99904-1.00448i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.159201+1.15592i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.159201-1.15592i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.692073+1.93849i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.692073-1.93849i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.5+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [4, 3, 3].

Shortest distinct translation lengths: 4.57325, 4.61268, 4.76991, 5.02757, 5.13363, 5.21688, 5.28894, 5.37538, 5.40135, 5.40707, 5.42815, 5.47992, 5.49043, 5.53949, 5.58260, 5.78739, 5.80861, 5.83490, 5.90326, 5.91102.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4878336 | 46b4041572ac1138 |
| data/chart_map.png | 111834 | cde6073642cc70be |
| data/chart_meta.json | 148897 | 9e41eb9a50850faa |
| data/conformal_data.js | 84882 | 9cf64cc0263f7567 |
| data/curve_data.js | 78972 | 4dc86420df3a8260 |

Total 5.3 MB (limit 10 MB). Seconds per stage: spec 1, browser 943. Peak memory of one process 0.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-spec-readiness/fill/scripts/spec_a1.py. Coordinates: x3 = (2*x + 3)/(x + 2), x4 = -1/(x + 2), x6 = (6656*x**9*y**18 - 110336*x**9*y**17 + 828608*x**9*y**16 - 3718688*x**9*y**15 + 11080128*x**9*y**14 - 23014704*x**9*y**13 + 33991928*x**9*y**12 - 35636632*x**9*y**11 + 25845736*x**9*y**10 - 12138660*x No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. Same curve, map and points as A1-p0354.json (orchestrator 2026-12-24 02:23Z: shorter map): exact check in Singular over Q, fill/sing/A1-p0354b_same.sing -> fill/logs/exact_same_A1-p0354b.txt (F_new and the new forms of x3, x4, x6 at the old point, all 0 modulo F_old); 200 + 200 random points, fill/logs/same_maps_A1-p0354b.txt. v6 = f(v5) (tau(5) = 6; orchestrator 2026-12-24 02:39Z): exact check, fill/scripts/image_point.py -> fill/logs/image_point_A1-p0354b_v6.txt: equal to the earlier v6 (a form, 3733 chars, up to 11 digits) mod F, and f(v6) = v0 mod F.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 46b4041572ac1138, data/chart_map.png cde6073642cc70be, data/chart_meta.json 9e41eb9a50850faa, data/conformal_data.js 9cf64cc0263f7567, data/curve_data.js 4dc86420df3a8260. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Second route for genus and punctures (added at release)
Route E of a second session (atlas-genus-modp-3, runs/2026-12-23-spec-readiness, exact over finite fields, primes 2305843009213693951 and 2305843009213693921): genus 11, 80 punctures (30 drop, 13 collision, 37 w_meets), equal to this page at both primes. It counts 1410 places, this page 870. The page's 90 finite values of y are the roots of ten of route E's finite factors, each once, and infinity; the two other factors (degree 13, leading coefficient 512, and degree 41) carry no ramification and no puncture: 54 values x 10 sheets = 540 places, exactly the difference.
