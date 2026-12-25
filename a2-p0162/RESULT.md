# A2-p0162: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0162 of A2-p0162, stratum A2, tau [2, 3, 4, 5, 6, 3, 5]. x: x = x6 = position of vertex 6 (P-frame of A2-p0162: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0162.json --h 0.06`; builder commit 005e6dfc0; spec sha256 b87e3a2c2229142b. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 47464, E 142428, F 94952, chi -12, bad edges 0, components 1, links ok True; final mesh: V 93899, E 281733, F 187822, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 90 of 90 candidates equal | yes |
| M4 | equal where given | computed {'drop': 19, 'collision': 24, 'w_meets': 41, 'total': 84}; spec {'drop': 19, 'collision': 24, 'w_meets': 41, 'total': 84} | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 2.08e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.99e-35; 23 vertex cycles, error 1.97e-32 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.02e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.5541 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8278, median 3.7e-06, max 7.9e-05, over 1e-3: 0; x: n 8278, median 4.3e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 261057, median 3.6e-06, max 1.1e-04; x: n 261057, median 4.2e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.8e-05, 5.3e-05; max x 5.2e-05, 1.1e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8851; holes 0; 134 charts | yes |
| P1 | < 1e-30 | closing errors 1.27e-80, 2.43e-80, 4.97e-81, 1.0e-80, 1.11e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1799 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.2e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1804689 bytes | yes |
| G1 | 0 (seed 32) | 8 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 7 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 3 of 1995 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 6 of 1992 settled points differ (in double: 1); conditioned (G1) points left out: 0; G1 on this seed: 6 of 1992 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 6 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 6 of 1993 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 8 of 1995; G1s: 8 of 1996; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 7 of 1993; G1s: 7 of 1994; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 7 of 1995; G1s: 7 of 1997; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 27269 | 5.4e-06 | 4.6e-05 | 9.1e-05 | 0 |
| 0.02 to 0.05 | 16743 | 5.9e-06 | 6.1e-05 | 1.1e-04 | 0 |
| 0.05 to 0.1 | 14802 | 7.9e-06 | 9.6e-05 | 2.2e-04 | 0 |
| 0.1 to 0.3 | 67614 | 8.2e-06 | 1.1e-04 | 3.8e-04 | 0 |
| 0.3 to 99 | 134356 | 6.5e-06 | 4.7e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.1e-09, 1.6e-03, 1.0e+00; after the root step 1.9e-17, 1.3e-16, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 20854 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20701 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30505 chart 78 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 21020 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30474 chart 78 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 20973 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20704 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 21034 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30079 chart 90 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 20847 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 21097 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20577 chart 23 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 21109 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20995 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20893 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20933 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20778 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20900 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20719 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30376 chart 93 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 21161 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20794 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20745 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20885 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 21032 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30499 chart 78 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 21104 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 30355 chart 93 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 21007 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 21168 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20800 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 21100 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20808 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20992 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20971 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20866 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan; vertex 20953 chart 23 settled 1 fails () exact 0 GPU 1 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 19, collision 24, w_meets 41, total 84. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = -7.19649+0i: [2, 1]; y = 0.331089+0i: [2, 1]; y = 0.7193+0i: [2, 1]; y = 0.60531+0.0758542i: [2, 1]; y = 0.60531-0.0758542i: [2, 1]; y = 0.471606+0.149142i: [2, 1]; y = 0.471606-0.149142i: [2, 1]; y = 0.573475+0.186702i: [2, 1]; y = 0.573475-0.186702i: [2, 1]; y = 0.658106+0.193564i: [2, 1]; y = 0.658106-0.193564i: [2, 1]; y = 0.664294+0.284024i: [2, 1]; y = 0.664294-0.284024i: [2, 1]; y = 0.136543+1.47553i: [2, 1]; y = 0.136543-1.47553i: [2, 1]; y = 0.5+0i: [2, 1].

Shortest distinct translation lengths: 2.97202, 3.82008, 3.99834, 4.10091, 4.42856, 4.46366, 4.68790, 4.74113, 4.95162, 5.05750, 5.07801, 5.22735, 5.37338, 5.39485, 5.59260, 5.62451, 5.62560, 5.64131, 5.67115, 5.68570.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1646592 | 70fb94a152bd95b0 |
| data/chart_map.png | 32127 | 0bd041615efd26f1 |
| data/chart_meta.json | 58355 | 16ab67d8732f454f |
| data/conformal_data.js | 65258 | 0b37434bd13c8768 |
| data/curve_data.js | 2357 | e47783d484ecd769 |

Total 1.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 29, mono 3, metric 69, group 277, charts 13, page 0, browser 1073, gate 275, gate31 141, gate35 129, gate41 152, gate42 162, gate43 172, gate-dyn 69. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A2-p0162/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x6, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A2-p0162/). The other variables on the model: c = (2048*x**6*y**6 - 10240*x**6*y**5 + 20992*x**6*y**4 - 22528*x**6*y**3 + 13312*x**6*y**2 - 4096*x**6*y + 512*x**6 - 2048*x**5*y**7 + 2048*x**5*y**6 + 14336*x**5*y**5 - 41216*x**5*y**4 + 48640*x**5*y**3 - 30208*x**5*y**2 + 9728*x**5*y - 1280*x**5 + 1280*x**4*y**7 - 7008*x**4*y**6 - 1648*x**4*y**5 + 27832*x**4*y**4 - 39668*x**4*y**3 + 26504*x**4*y**2 - 9124*x**4*y + 1322*x**4 + 5088*x**3*y**7 - 48*x**3*y**6 - 5640*x**3*y**5 - 4308*x**3*y**4 + 12988*x**3*y**3 - 9864*x**3*y**2 + 3668*x**3*y - 598*x**3 - 8396*x**2*y**7 + 8592*x**2*y**6 + 1188*x**2*y**5 - 3460*x**2*y**4 + 724*x**2*y**3 + 46*x**2*y**2 + 19*x**2*y + 6*x**2 + 5244*x*y**7 - 7444*x*y**6 + 2772*x*y**5 + 240*x*y**4 - 124*x*y**3 - 43*x*y**2 + 14*x*y - 16*x - 1240*y**7 + 1948*y**6 - 968*y**5 + 88*y**4 + 32*y**3 + 10*y**2)/(6*x**4 + 6*x**3 + 21*x**2*y - 24*x**2 + 15*x*y**2); x4 = (72*x**3*y**6 - 332*x**3*y**5 + 622*x**3*y**4 - 605*x**3*y**3 + 322*x**3*y**2 - 89*x**3*y + 10*x**3 - 72*x**2*y**7 + 188*x**2*y**6 - 174*x**2*y**5 + 69*x**2*y**4 - 10*x**2*y**3 - 99*x*y**7 + 56*x*y**6 + 6*x*y**5 - 12*x*y**4 - x*y**3 + x*y + 90*y**7 - 73*y**6 + 24*y**5 + 3*y**4 + 2*y**3 + y**2 - 2*y)/(x + y - 2); x5 = (144*x**6*y**6 - 664*x**6*y**5 + 1244*x**6*y**4 - 1210*x**6*y**3 + 644*x**6*y**2 - 178*x**6*y + 20*x**6 - 144*x**5*y**7 + 1040*x**5*y**6 - 3648*x**5*y**5 + 6804*x**5*y**4 - 6987*x**5*y**3 + 3954*x**5*y**2 - 1155*x**5*y + 136*x**5 - 862*x**4*y**7 + 900*x**4*y**6 + 3882*x**4*y**5 - 11205*x**4*y**4 + 12474*x**4*y**3 - 7083*x**4*y**2 + 2034*x**4*y - 234*x**4 + 451*x**3*y**7 - 2414*x**3*y**6 + 1618*x**3*y**5 + 3094*x**3*y**4 - 4724*x**3*y**3 + 2512*x**3*y**2 - 590*x**3*y + 48*x**3 + 2010*x**2*y**7 - 1144*x**2*y**6 - 1446*x**2*y**5 + 858*x**2*y**4 + 292*x**2*y**3 + 519*x**2*y**2 - 474*x**2*y + 61*x**2 - 2096*x*y**7 + 2440*x*y**6 - 387*x*y**5 - 282*x*y**4 - 89*x*y**3 - 348*x*y**2 + 120*x*y - 22*x + 560*y**7 - 732*y**6 + 186*y**5 + 108*y**4 - 44*y**3)/(2*x**4 - 5*x**3 + 255*x**2*y - 198*x**2 + 702*x*y**2 - 474*x*y + 61*x - 27*y**3 - 414*y**2 + 120*y - 22) f = mu o H, H(z) = (2 - 3*(1 + c)*z + 6*c*z^2)/z^3, free critical point 1/c (scripts/lib/a2pencil.py; P-frame of batch_p5/A2/METHOD.md section 2). Genus 7 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17). Map and positions rewritten by runs/2026-12-24-p5-pages-mesh3/shapes/p0162_spec.py (short formulas; plane and F unchanged). RAW.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.167332, -0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 19 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 70fb94a152bd95b0, data/chart_map.png 0bd041615efd26f1, data/chart_meta.json 16ab67d8732f454f, data/conformal_data.js 0b37434bd13c8768, data/curve_data.js e47783d484ecd769. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
