# A1-p0347: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0347 of A1-p0347, stratum A1, tau [3, 4, 5, 1, 6, 5, 4]. x: x = x4 = position of vertex 4 (frame of A1-p0347: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0347.json --h 0.06`; builder commit 915a276dd; spec sha256 9db7f46f34c7c353. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 66396, E 199200, F 132800, chi -4, bad edges 0, components 1, links ok True; final mesh: V 85059, E 255189, F 170126, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 103 of 103 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 23, 'w_meets': 32, 'total': 76}; spec {'drop': 21, 'collision': 23, 'w_meets': 32, 'total': 76} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 1.45e-39 (160 bits) | yes |
| U2 | < 1e-8 | -1.71e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.86e-36; 11 vertex cycles, error 5.89e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 8.46e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7281 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7795, median 3.7e-06, max 7.0e-05, over 1e-3: 0; x: n 7795, median 3.8e-06, max 2.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 222574, median 3.7e-06, max 7.8e-05; x: n 222574, median 3.8e-06, max 3.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.0e-05, 4.1e-05; max x 2.5e-04, 3.5e-04, 3.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8992; holes 0; 249 charts | yes |
| P1 | < 1e-30 | closing errors 1.57e-77, 1.21e-75, 5.32e-76, 3.42e-76, 1.2e-72; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1798 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1795 of 1797 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3291197 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1988 conditioned points differ, 12 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 11 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 5 of 1987 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1975 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 5 of 1986 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 4 of 1977 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 7 of 1988 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 7 of 1981; G1s: 7 of 1981; left out: 7; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 7 of 1969; G1s: 7 of 1969; left out: 8; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1973; G1s: 3 of 1973; left out: 6; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 48247 | 8.2e-06 | 9.1e-01 | 1.0e+00 | 917 |
| 0.02 to 0.05 | 22430 | 6.9e-06 | 1.8e-04 | 7.9e-01 | 95 |
| 0.05 to 0.1 | 29798 | 8.1e-06 | 1.7e-04 | 1.2e-02 | 1 |
| 0.1 to 0.3 | 70726 | 8.1e-06 | 1.1e-04 | 4.1e-04 | 0 |
| 0.3 to 99 | 51061 | 5.2e-06 | 3.5e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-07, 5.3e-01, 1.0e+00; after the root step 2.1e-17, 5.3e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 40214 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40314 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40157 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40934 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40186 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40238 chart 1 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40219 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40329 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40252 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 41045 chart 1 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 40299 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 41303 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 41038 chart 1 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 40179 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40324 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40739 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40202 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 32823 chart 46 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 40146 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40225 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40220 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40979 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40040 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40818 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40204 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40987 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40130 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40880 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40853 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40232 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40095 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40218 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40300 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 41012 chart 1 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 32814 chart 46 settled 0 fails (iii) exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 40384 chart 1 settled 0 fails (iii, iv, v) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40180 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40278 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40223 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40286 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 41217 chart 1 settled 0 fails (iii) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 41284 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 40312 chart 1 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 40961 chart 1 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 21, collision 23, w_meets 32, total 76. 0/0 places: 37. Cycle types over the branch candidates that are not trivial: y = -6.26792+0i: [2, 1, 1]; y = -0.498499+0i: [2, 1, 1]; y = 0.388538+0i: [2, 1, 1]; y = 0.471385+0i: [2, 1, 1]; y = 1.87534+0i: [2, 1, 1]; y = -0.10192+1.38598i: [2, 1, 1]; y = -0.10192-1.38598i: [2, 1, 1]; y = -0.882502+1.75526i: [2, 1, 1]; y = -0.882502-1.75526i: [2, 1, 1]; y = 1+0i: [4].

Shortest distinct translation lengths: 2.71631, 2.80341, 2.92513, 3.15245, 3.29838, 3.68191, 4.05452, 4.16169, 4.17930, 4.42220, 4.52037, 4.68710, 4.89714, 4.91313, 5.00086, 5.12552, 5.15161, 5.20988, 5.22079, 5.30500.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3072000 | d94b6b6fcb8fdc56 |
| data/chart_map.png | 86421 | f1d5b69fbba3953c |
| data/chart_meta.json | 83388 | b3bdbf4398a9a9c9 |
| data/conformal_data.js | 43928 | 4d6b4450a01d4750 |
| data/curve_data.js | 123362 | e161a2748e0cde64 |

Total 3.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 56, mono 6, metric 24, group 77, charts 39, page 1, browser 1662, gate 179, gate31 177, gate35 185, gate41 204, gate42 215, gate43 212, gate-dyn 86. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-2/mscripts/mk_spec.py (copy of models-p4 9016e8ac, changes marked MESH2) from models/A1-p0347/model_xy.json (model over Q: elimination modulo the prime 536870909 and rational reconstruction from this one prime, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md of runs/2026-12-22-models-p4, step 2; checks C1-C4 in models/A1-p0347/). The other variables on the model: t = (16*x**4*y**3 - 90*x**4*y**2 + 142*x**4*y - 42*x**4 - 16*x**3*y**4 + 10*x**3*y**3 + 244*x**3*y**2 - 472*x**3*y + 136*x**3 + 8*x**2*y**4 - 5*x**2*y**3 - 262*x**2*y**2 + 508*x**2*y - 122*x**2 + 112*x*y**2 - 212*x*y + 29*x - 18*y**2 + 29*y)/(x**2 + 7*x*y - 2*x + y**2 - 2*y); x5 = (-18*x**4*y**3 + 102*x**4*y**2 - 162*x**4*y + 48*x**4 + 18*x**3*y**4 - 12*x**3*y**3 - 276*x**3*y**2 + 540*x**3*y - 156*x**3 - 9*x**2*y**4 + 6*x**2*y**3 + 296*x**2*y**2 - 582*x**2*y + 137*x**2 - 126*x*y**2 + 239*x*y - 34*x + 17*y**2 - 34*y)/(6*x**4 - 12*x**3 - 12*x**2*y + 10*x**2 + 22*x*y - 9*x - 2*y**2 - 9*y); x6 = (2*x**2*y**2 - 6*x**2*y + 2*x**2 - 2*x*y**3 + 12*x*y - 4*x + y**3 - 4*y)/(6*x**2*y - 2*x**2 - 2*x*y**2 - 12*x*y + 4*x + y**2 + 4*y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from 6f2b6d98:runs/2026-12-09-cubic-cor-atlas/site/data/census.json; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.356431, 0.713456 of the disc, score 0.2878, 7 visible regions; 1 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 0.9989, dynamical plane start 0.5595, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 0.9989, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d94b6b6fcb8fdc56, data/chart_map.png f1d5b69fbba3953c, data/chart_meta.json b3bdbf4398a9a9c9, data/conformal_data.js 4d6b4450a01d4750, data/curve_data.js e161a2748e0cde64. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
