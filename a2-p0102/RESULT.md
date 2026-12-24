# A2-p0102: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0102 of A2-p0102, stratum A2, tau [2, 1, 3, 4, 5, 4]. x: x = x4 = position of vertex 4 (P-frame of A2-p0102: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0102.json --h 0.06`; builder commit b18097e98; spec sha256 3e5dbc768abec0bf. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 77586, E 232788, F 155192, chi -10, bad edges 0, components 1, links ok True; final mesh: V 112084, E 336282, F 224188, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 118 of 118 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 14, 'w_meets': 64, 'total': 102}; spec {'drop': 24, 'collision': 14, 'w_meets': 64, 'total': 102} | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 4.86e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.20e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.13e-36; 20 vertex cycles, error 8.86e-35 | yes |
| U4 | < 1e-8; 0; -10 | area difference 4.41e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.9597 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8297, median 3.7e-06, max 3.8e-05, over 1e-3: 0; x: n 8297, median 4.0e-06, max 5.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 305813, median 3.7e-06, max 5.6e-05; x: n 305813, median 4.0e-06, max 6.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 2.0e-05, 4.1e-05; max x 6.0e-04, 5.6e-04, 4.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8755; holes 0; 124 charts | yes |
| P1 | < 1e-30 | closing errors 2.8e-81, 2.33e-80, 1.08e-80, 4.1e-81, 1.39e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9712, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1674 of 1683 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1766 of 1767 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.9e+01, over 1e-4: 2.33 %, over 1e-3: 0.94 %; cycle used for captures: max 1.9e+01, over 1e-4: 2.33 %, over 1e-3: 0.94 % | repair list |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1719391 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1936 conditioned points differ, 64 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1932 conditioned points differ, 68 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1924 conditioned points differ, 76 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1884 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 5 of 1928 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1870 settled points differ (in double: 1); conditioned (G1) points left out: 47; G1 on this seed: 8 of 1917 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1869 settled points differ (in double: 0); conditioned (G1) points left out: 57; G1 on this seed: 6 of 1926 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1896; G1s: 0 of 1898; left out: 40; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1884; G1s: 2 of 1885; left out: 48; conditioned points where a change of 1e-14 changes the reference: 15 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1889; G1s: 1 of 1890; left out: 35; conditioned points where a change of 1e-14 changes the reference: 12 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 6 of 1168, 0 of 2025, 0 of 2025; conditioned 19 of 1400, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 45966 | 6.2e-06 | 3.6e-04 | 8.9e-01 | 78 |
| 0.02 to 0.05 | 21274 | 6.5e-06 | 6.7e-01 | 1.0e+00 | 439 |
| 0.05 to 0.1 | 22684 | 7.1e-06 | 3.9e-02 | 6.2e-01 | 274 |
| 0.1 to 0.3 | 98987 | 7.4e-06 | 1.5e-04 | 2.1e-01 | 126 |
| 0.3 to 99 | 116563 | 5.1e-06 | 4.3e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.2e-07, 5.5e-01, 9.6e-01; after the root step 2.0e-17, 5.5e-01, 9.6e-01.

G1, conditioned points that differ (all seeds): vertex 36511 chart 42 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 80 smallest gap 1.0e+00; vertex 8182 chart 98 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 85 smallest gap 1.0e+00; vertex 107439 chart 118 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 160 smallest gap 1.0e+00; vertex 87240 chart 0 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 82161 chart 92 settled 1 fails () exact 32 GPU 0 CPU 32 time 69 smallest gap 1.0e+00; vertex 111112 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 42 smallest gap 1.0e+00; vertex 86106 chart 107 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 122 smallest gap 1.0e+00; vertex 6667 chart 62 settled 1 fails () exact 32 GPU 0 CPU 32 time 181 smallest gap 1.0e+00; vertex 25691 chart 51 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 158 smallest gap 1.0e+00; vertex 20450 chart 17 settled 0 fails (v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 20866 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 53 smallest gap 1.0e+00; vertex 98711 chart 27 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 309 smallest gap 1.0e+00; vertex 84809 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 318 smallest gap 1.0e+00; vertex 69903 chart 86 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 92309 chart 81 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 213 smallest gap 1.0e+00; vertex 18358 chart 6 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 87240 chart 0 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 37559 chart 62 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 138 smallest gap 1.0e+00; vertex 92029 chart 71 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 82640 chart 20 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 45 smallest gap 1.0e+00; vertex 49648 chart 48 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 100 smallest gap 1.0e+00; vertex 49236 chart 16 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 90629 chart 86 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 83624 chart 63 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 113 smallest gap 1.0e+00; vertex 83624 chart 63 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 113 smallest gap 1.0e+00; vertex 20450 chart 17 settled 0 fails (v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 111112 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 42 smallest gap 1.0e+00; vertex 109582 chart 17 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 142 smallest gap 1.0e+00; vertex 87159 chart 63 settled 1 fails () exact 32 GPU 0 CPU 32 time 43 smallest gap 1.0e+00; vertex 86106 chart 107 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 122 smallest gap 1.0e+00; vertex 91675 chart 44 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 204 smallest gap 1.0e+00; vertex 49236 chart 16 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 84809 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 318 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 24, collision 14, w_meets 64, total 102. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.18461+0i: [2, 1, 1]; y = 0.415844+0i: [2, 1, 1]; y = 0.445453+0i: [2, 1, 1]; y = 0.56793+0i: [2, 1, 1]; y = 0.736757+0.012789i: [2, 1, 1]; y = 0.736757-0.012789i: [2, 1, 1]; y = 0.1211+0.689606i: [2, 1, 1]; y = 0.1211-0.689606i: [2, 1, 1]; y = 3.63429+0.77461i: [2, 1, 1]; y = 3.63429-0.77461i: [2, 1, 1]; y = 0.832267+1.08816i: [2, 1, 1]; y = 0.832267-1.08816i: [2, 1, 1]; y = 1.96082+1.35534i: [2, 1, 1]; y = 1.96082-1.35534i: [2, 1, 1]; y = 1.21746+1.42168i: [2, 1, 1]; y = 1.21746-1.42168i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.65745, 3.81613, 3.99769, 4.04516, 4.12576, 4.58076, 4.63035, 4.93171, 5.03453, 5.06900, 5.20395, 5.34767, 5.35600, 5.37896, 5.43506, 5.48275, 5.62061, 5.64484, 5.85640, 5.88167.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1523712 | 85c5dfa2c8ddd735 |
| data/chart_map.png | 76435 | 876bce0d50ae3dd1 |
| data/chart_meta.json | 49206 | 506fa41bf9716601 |
| data/conformal_data.js | 68205 | 90a5305cfb99de8b |
| data/curve_data.js | 6097 | f57a07cea96bebb8 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 58, mono 6, metric 119, group 344, charts 28, page 1, browser 359, gate 109, gate31 103, gate35 105, gate41 102, gate42 105, gate43 102, gate-dyn 66. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A2-p0102/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A2-p0102/). The other variables on the model: c = (x*y**3 - y**4 + 3*y**2 - 5*y + 2)/(3*x*y**3 - 3*y**4 + 6*y**3 - 9*y**2 + 3*y); x5 = (-2*x**2*y**2 + 2*x**2*y + x*y**3 + 2*x*y**2 - 3*x*y + 3*x - 2*y**3 + 3*y**2 - 3*y)/(x**2*y + 2*x**2 + x*y**2 - 4*x*y - y**3 + 2*y**2) f = mu o H, H(z) = (2 - 3*(1 + c)*z + 6*c*z^2)/z^3, free critical point 1/c (scripts/lib/a2pencil.py; P-frame of batch_p5/A2/METHOD.md section 2). Genus 6 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9712, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9712, disc off centre 0.9900, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 85c5dfa2c8ddd735, data/chart_map.png 876bce0d50ae3dd1, data/chart_meta.json 506fa41bf9716601, data/conformal_data.js 90a5305cfb99de8b, data/curve_data.js f57a07cea96bebb8. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
