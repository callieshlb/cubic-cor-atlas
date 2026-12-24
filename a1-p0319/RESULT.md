# A1-p0319: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0319 of A1-p0319, stratum A1, tau [3, 4, 5, 0, 6, 6, 4]. x: x = x4 = position of vertex 4 (frame of A1-p0319: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0319.json --h 0.06`; builder commit ae8a1e324; spec sha256 9ca0e13d94e44f33. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 67725, E 203211, F 135474, chi -12, bad edges 0, components 1, links ok True; final mesh: V 109345, E 328071, F 218714, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 81 of 81 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 12, 'w_meets': 34, 'total': 66}; spec {'drop': 20, 'collision': 12, 'w_meets': 34, 'total': 66} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 2.54e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.84e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.04e-35; 26 vertex cycles, error 4.14e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference 1.82e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1333 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7898, median 3.9e-06, max 4.4e-05, over 1e-3: 0; x: n 7898, median 4.0e-06, max 3.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 289287, median 3.8e-06, max 6.1e-05; x: n 289287, median 4.1e-06, max 4.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.0e-05, 3.3e-05; max x 4.0e-04, 4.1e-04, 4.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8688; holes 0; 171 charts | yes |
| P1 | < 1e-30 | closing errors 4.53e-81, 5.34e-81, 3.38e-81, 1.12e-80, 5.47e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9418, disc off centre 0.9207, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1487 of 1494 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1492 of 1501 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.1e-03, over 1e-4: 0.50 %, over 1e-3: 0.17 %; cycle used for captures: max 4.5e-03, over 1e-4: 0.50 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2274069 bytes | yes |
| G1 | 0 (seed 32) | 13 of 1590 conditioned points differ, 410 unconditioned; page data read in double: 18 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1578 conditioned points differ, 422 unconditioned; page data read in double: 9 | **NO** |
| G1 seed 35 | 0 (seed 35) | 13 of 1606 conditioned points differ, 394 unconditioned; page data read in double: 20 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1547 settled points differ (in double: 1); conditioned (G1) points left out: 62; G1 on this seed: 11 of 1609 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1513 settled points differ (in double: 1); conditioned (G1) points left out: 63; G1 on this seed: 16 of 1576 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1532 settled points differ (in double: 0); conditioned (G1) points left out: 49; G1 on this seed: 9 of 1581 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1532; G1s: 2 of 1536; left out: 58; conditioned points where a change of 1e-14 changes the reference: 20 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1519; G1s: 1 of 1522; left out: 59; conditioned points where a change of 1e-14 changes the reference: 21 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1547; G1s: 1 of 1549; left out: 59; conditioned points where a change of 1e-14 changes the reference: 19 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1994, 0 of 377, 0 of 1860; conditioned 0 of 2009, 0 of 515, 0 of 1874 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 32159 | 1.1e-05 | 1.5e-02 | 1.0e+00 | 421 |
| 0.02 to 0.05 | 18389 | 8.1e-06 | 1.0e+00 | 1.0e+00 | 639 |
| 0.05 to 0.1 | 20802 | 8.2e-06 | 3.6e-01 | 1.0e+00 | 366 |
| 0.1 to 0.3 | 65019 | 8.2e-06 | 1.9e-04 | 1.6e-03 | 0 |
| 0.3 to 99 | 152669 | 6.6e-06 | 4.6e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.9e-06, 9.7e-01, 1.0e+00; after the root step 3.2e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 15007 chart 38 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 251 smallest gap 9.0e-01; vertex 15101 chart 116 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 4.4e-01; vertex 6466 chart 72 settled 1 fails () exact 32 GPU 33 CPU 33 time 34 smallest gap 1.0e+00; vertex 75808 chart 113 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.8e-01; vertex 73873 chart 134 settled 0 fails (iii) exact 32 GPU 0 CPU 33 time 168 smallest gap 9.7e-01; vertex 68554 chart 142 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.9e-01; vertex 97742 chart 58 settled 0 fails (iii, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 8.2e-01; vertex 109012 chart 2 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 9.1e-01; vertex 86165 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 57 smallest gap 8.9e-01; vertex 14125 chart 24 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 1.6e-01; vertex 12520 chart 121 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 74 smallest gap 9.8e-01; vertex 80295 chart 35 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 8.9e-01; vertex 66620 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 7.4e-01; vertex 22552 chart 130 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 21 smallest gap 9.8e-01; vertex 85174 chart 2 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 249 smallest gap 9.3e-01; vertex 79169 chart 151 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.0e-01; vertex 70571 chart 37 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 7.9e-01; vertex 80953 chart 157 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 132 smallest gap 9.2e-01; vertex 29294 chart 99 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 2.9e-01; vertex 25852 chart 17 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 60 smallest gap 6.7e-01; vertex 93945 chart 50 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 9.9e-01; vertex 69789 chart 10 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 21 smallest gap 9.9e-01; vertex 8822 chart 101 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 8.9e-01; vertex 70999 chart 37 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 242 smallest gap 7.8e-01; vertex 64377 chart 74 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.0e-01; vertex 97025 chart 93 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 6.7e-01; vertex 16269 chart 140 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 93 smallest gap 8.4e-01; vertex 14065 chart 106 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 238 smallest gap 9.0e-01; vertex 6648 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 4.3e-01; vertex 29418 chart 44 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 327 smallest gap 8.3e-01; vertex 60887 chart 2 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 9.2e-01; vertex 74886 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 8.7e-01; vertex 42312 chart 9 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 7.4e-01; vertex 79804 chart 107 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 282 smallest gap 8.3e-01; vertex 90589 chart 66 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 7.4e-01; vertex 81957 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 8.9e-01; vertex 92949 chart 137 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 4.5e-01; vertex 6466 chart 72 settled 1 fails () exact 32 GPU 33 CPU 33 time 34 smallest gap 1.0e+00; vertex 630 chart 99 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.5e-01; vertex 90809 chart 68 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 47 smallest gap 9.5e-01; vertex 77583 chart 37 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 215 smallest gap 8.1e-01; vertex 74886 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 8.7e-01; vertex 8174 chart 113 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.9e-01; vertex 54292 chart 119 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 139 smallest gap 3.0e-01; vertex 32894 chart 39 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 101 smallest gap 9.9e-01; vertex 14404 chart 44 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.9e-01; vertex 92666 chart 61 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 44 smallest gap 7.1e-01; vertex 75002 chart 22 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 9.2e-01; vertex 82720 chart 51 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 108 smallest gap 3.0e-01; vertex 27154 chart 140 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 166 smallest gap 8.0e-01; vertex 78049 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 9.9e-01; vertex 78619 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 54 smallest gap 4.6e-01; vertex 603 chart 94 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 45 smallest gap 6.6e-01; vertex 79804 chart 107 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 282 smallest gap 8.3e-01; vertex 28003 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 22 smallest gap 9.8e-01; vertex 4358 chart 91 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 43 smallest gap 9.4e-01; vertex 63567 chart 44 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 107 smallest gap 8.3e-01; vertex 72913 chart 25 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 5.6e-01; vertex 29023 chart 151 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 7.7e-01; vertex 98727 chart 51 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 4.1e-01; vertex 21377 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 9.8e-01; vertex 69779 chart 53 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 69 smallest gap 9.2e-01; vertex 9876 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 246 smallest gap 5.8e-01; vertex 79804 chart 107 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 282 smallest gap 8.3e-01; vertex 16509 chart 2 settled 0 fails (iii, iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.2e-01; vertex 77583 chart 37 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 32 time 215 smallest gap 8.1e-01; vertex 51811 chart 8 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 3.9e-01; vertex 68922 chart 37 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 168 smallest gap 8.0e-01; vertex 78337 chart 91 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 65 smallest gap 9.8e-01.

## Places

Sheets 5. Punctures: drop 20, collision 12, w_meets 34, total 66. 0/0 places: 19. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -3.26736+0i: [2, 1, 1, 1]; y = -0.163618+0i: [2, 1, 1, 1]; y = 0.926628+0i: [2, 1, 1, 1]; y = 1.74874+0i: [2, 1, 1, 1]; y = 4.63508+0i: [2, 1, 1, 1]; y = -0.768568+0.17028i: [2, 1, 1, 1]; y = -0.768568-0.17028i: [2, 1, 1, 1]; y = 1.86842+0.171737i: [2, 1, 1, 1]; y = 1.86842-0.171737i: [2, 1, 1, 1]; y = 0.186922+0.209655i: [2, 1, 1, 1]; y = 0.186922-0.209655i: [2, 1, 1, 1]; y = 0.902529+0.637768i: [2, 1, 1, 1]; y = 0.902529-0.637768i: [2, 1, 1, 1]; y = -0.570927+2.20407i: [2, 1, 1, 1]; y = -0.570927-2.20407i: [2, 1, 1, 1]; y = -0.509233+2.60204i: [2, 1, 1, 1]; y = -0.509233-2.60204i: [2, 1, 1, 1]; y = -0.29888+3.52059i: [2, 1, 1, 1]; y = -0.29888-3.52059i: [2, 1, 1, 1]; y = 2+0i: [2, 1, 1, 1]; y = inf: [2, 1, 1, 1].

Shortest distinct translation lengths: 2.78068, 3.44473, 3.62431, 4.13623, 4.18249, 4.54503, 4.61661, 4.73214, 4.79337, 4.92871, 5.10204, 5.10603, 5.10946, 5.23958, 5.38788, 5.51570, 5.63705, 5.69686, 5.71375, 5.71849.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2101248 | 41f6d79ff60ed7a8 |
| data/chart_map.png | 33275 | 966b00e3db9794d9 |
| data/chart_meta.json | 72435 | 9e0b3213a7c57aed |
| data/conformal_data.js | 58916 | 1e46d0c8535e28bf |
| data/curve_data.js | 87259 | c21f2595be309113 |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 67, mono 6, metric 148, group 472, charts 47, page 1, browser 631, gate 162, gate31 143, gate35 133, gate41 124, gate42 134, gate43 150, gate-dyn 109. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0319/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0319/). The other variables on the model: t = (x*y - 2*x - 2*y + 3)/(x + y - 2); x5 = (2*x**5*y - 4*x**4*y - 2*x**4 - x**3*y**4 + 3*x**3*y**2 - 8*x**3*y + 4*x**3 + x**2*y**5 - 4*x**2*y**4 + 6*x**2*y**3 - 6*x**2*y**2 + 25*x**2*y + 6*x**2 + 2*x*y**5 - 3*x*y**4 + 6*x*y**3 - 6*x*y**2 - 22*x*y - 12*x - 8*y**3 + 12*y**2 + 8*y)/(4*x**2 - 3*x*y - 4*x - 4*y**2 + 14*y - 8); x6 = (-x - y + 2)/(x*y - 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.781806, 0.000000 of the disc, score 0.2483, 9 visible regions; 5 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9418, disc off centre 0.9207, dynamical plane start 0.9987, off centre 1.0000; before: agreement: disc start 0.9418, disc off centre 0.9207, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 41f6d79ff60ed7a8, data/chart_map.png 966b00e3db9794d9, data/chart_meta.json 9e0b3213a7c57aed, data/conformal_data.js 1e46d0c8535e28bf, data/curve_data.js c21f2595be309113. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
