# A1-t031: page for the genus 7 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0075 of A1-p0075, A1-p0092, A1-p0111, stratum A1, tau [0, 3, 4, 5, 5, 0]. x: x = x5 = position of vertex 5 (frame of A1-p0075: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-t031.json --h 0.06`; builder commit 942b0cfa1; spec sha256 b94ce8b294528a6e. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 57280, E 171876, F 114584, chi -12, bad edges 0, components 1, links ok True; final mesh: V 110046, E 330174, F 220116, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 0, 'w_meets': 28, 'total': 52}; spec {'drop': 24, 'collision': 0, 'w_meets': 28, 'total': 52} | yes |
| U1 | < 1e-9 | 1.89e-12 (double), 1.13e-37 (160 bits) | yes |
| U2 | < 1e-8 | 3.41e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.38e-35; 27 vertex cycles, error 1.65e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.42e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.4509 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8066, median 3.9e-06, max 6.6e-05, over 1e-3: 0; x: n 8066, median 4.1e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 295635, median 3.9e-06, max 8.9e-05; x: n 295635, median 4.1e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.8e-05, 3.8e-05; max x 2.3e-05, 6.7e-05, 8.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8969; holes 0; 148 charts | yes |
| P1 | < 1e-30 | closing errors 2.87e-80, 7.52e-81, 7.96e-82, 4.32e-79, 1.37e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9873, disc off centre 0.9834, dynamical plane start 1.0000, off centre 0.9987 | yes |
| V2s start view | raw, no level | 1750 of 1752 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1727 of 1735 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1970607 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1952 conditioned points differ, 48 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1953 conditioned points differ, 47 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 26; G1 on this seed: 6 of 1966 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1932 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 4 of 1960 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1931 settled points differ (in double: 1); conditioned (G1) points left out: 23; G1 on this seed: 2 of 1954 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1923; G1s: 2 of 1924; left out: 29; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1922; G1s: 1 of 1923; left out: 31; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1941; G1s: 1 of 1941; left out: 25; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19154 | 9.4e-06 | 7.1e-01 | 1.0e+00 | 955 |
| 0.02 to 0.05 | 14073 | 1.1e-05 | 7.1e-01 | 9.9e-01 | 816 |
| 0.05 to 0.1 | 12208 | 1.0e-05 | 7.1e-01 | 1.0e+00 | 402 |
| 0.1 to 0.3 | 53237 | 1.0e-05 | 1.9e-02 | 9.9e-01 | 566 |
| 0.3 to 99 | 196764 | 6.3e-06 | 4.2e-05 | 2.7e-01 | 49 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-07, 9.7e-01, 1.0e+00; after the root step 2.0e-17, 9.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 46007 chart 110 settled 1 fails () exact 32 GPU 0 CPU 32 time 67 smallest gap 1.0e+00; vertex 1862 chart 37 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 44177 chart 26 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 27787 chart 98 settled 1 fails () exact 7 GPU 4 CPU 7 time 600 smallest gap 1.0e+00; vertex 80653 chart 61 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 9221 chart 74 settled 1 fails () exact 32 GPU 0 CPU 32 time 32 smallest gap 1.0e+00; vertex 88580 chart 8 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 270 smallest gap 1.0e+00; vertex 15768 chart 37 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 35 smallest gap 1.0e+00; vertex 102327 chart 146 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 9785 chart 8 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 221 smallest gap 1.0e+00; vertex 66507 chart 24 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 55 smallest gap 1.0e+00; vertex 51124 chart 90 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 242 smallest gap 1.0e+00; vertex 56139 chart 46 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 318 smallest gap 1.0e+00; vertex 64235 chart 38 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 85346 chart 61 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 94928 chart 74 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 168 smallest gap 1.0e+00; vertex 88580 chart 8 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 270 smallest gap 1.0e+00; vertex 52361 chart 91 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 94 smallest gap 1.0e+00.

## Places

Sheets 6. Punctures: drop 24, collision 0, w_meets 28, total 52. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1, 1]; y = 0.127761+0i: [2, 1, 1, 1, 1]; y = 3.12706+0i: [2, 1, 1, 1, 1]; y = -1.24713+0.085497i: [2, 1, 1, 1, 1]; y = -1.24713-0.085497i: [2, 1, 1, 1, 1]; y = 0.722479+0.170158i: [2, 1, 1, 1, 1]; y = 0.722479-0.170158i: [2, 1, 1, 1, 1]; y = 0.644327+0.188355i: [2, 1, 1, 1, 1]; y = 0.644327-0.188355i: [2, 1, 1, 1, 1]; y = 0.605389+0.217238i: [2, 1, 1, 1, 1]; y = 0.605389-0.217238i: [2, 1, 1, 1, 1]; y = 1.00923+0.252629i: [2, 1, 1, 1, 1]; y = 1.00923-0.252629i: [2, 1, 1, 1, 1]; y = 0.281577+0.954724i: [2, 1, 1, 1, 1]; y = 0.281577-0.954724i: [2, 1, 1, 1, 1]; y = 0.93075+0.967235i: [2, 1, 1, 1, 1]; y = 0.93075-0.967235i: [2, 1, 1, 1, 1]; y = 1.21503+1.12833i: [2, 1, 1, 1, 1]; y = 1.21503-1.12833i: [2, 1, 1, 1, 1]; y = 2.22946+4.30287i: [2, 1, 1, 1, 1]; y = 2.22946-4.30287i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1, 1]; y = inf: [3, 1, 1, 1].

Shortest distinct translation lengths: 3.70602, 4.72238, 4.72271, 4.86097, 4.86148, 4.90549, 4.90764, 5.09346, 5.41871, 5.41924, 5.50297, 5.68840, 5.71286, 5.80225, 5.80254, 5.86927, 5.90622, 5.91268, 5.95838.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1855488 | 0dc2ab884cf389dd |
| data/chart_map.png | 33120 | 38e13ee6ea3abe2c |
| data/chart_meta.json | 63969 | cb9c9dd4c21affd8 |
| data/conformal_data.js | 53288 | 34168f1435ae02ce |
| data/curve_data.js | 25464 | 5c205fede2bf3925 |

Total 2.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 42, mono 5, metric 148, group 389, charts 21, page 1, browser 299, gate 114, gate31 107, gate35 109, gate41 111, gate42 100, gate43 97, gate-dyn 56. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-t031/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x5, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-t031/). The other variables on the model: t = (3 - 2*x)/(x - 2); x3 = (-2*x**2*y**2 + x**2*y + 3*x*y**2 - 2*x*y)/(x**2*y**2 - 2*x**2*y + x**2 - 2*x*y**3 + 3*x*y - 2*x + y**4) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from census (RAW), pair scan of Amendment 41; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9939, disc off centre 0.9928, dynamical plane start 1.0000, off centre 0.9987; before: agreement: disc start 0.9873, disc off centre 0.9834, dynamical plane start 1.0000, off centre 0.9987.

Unchanged byte for byte: model.json 30f13fb3992e0466, spec.json b94ce8b294528a6e, js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0dc2ab884cf389dd, data/chart_map.png 38e13ee6ea3abe2c, data/chart_meta.json cb9c9dd4c21affd8, data/conformal_data.js 34168f1435ae02ce, data/curve_data.js 5c205fede2bf3925. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## 3000 steps (2026-12-24; owner's yes 03:16Z; RAW)
Program: index.html of the counted folder (pit = 600 -> 3000, slider and label; nothing else in js/ or data/ changed). Gates on that page: G1 seeds 81, 82, 83: 0, 1, 1 differing points; G1t seeds 91, 92, 93: 0, 1, 0; GD 0.
Failing points, each looked up with the exact map: seed 82 (vertex 820142): exact capture only at step 9163; seed 83 (831910): beside place 111, fixed point of |multiplier| 0.983, page undecided at every step number;
seed 92 (921460): fixed point of |multiplier| 0.99565, the card flips (undecided at 2000, the cycle at 3000, undecided at 6000).
Old page beside new at 106 differing points (final rule): clear-cut old right / new wrong 0; old wrong / new right 35; both right 29; both wrong 3. Not clear-cut, old right / new wrong 8 (the registered words "0 newly wrong" missed there):
undecided before, the marked colour now, exact orbit open at 3000; 7 of the 8 captured at 3041 to 7977, one open to 20000. Undecided at 600 -> unmarked period at 3000: 810924 (|multiplier| 0.99971), 921460.
The gates G1 and G1t compare with the exact map, but follow the orbit in double precision; right beside punctures they can miss errors, see the sample near the punctures.
Count (HG-2, a session that did not build the page; atlas-high-genus-2 240c0b836, runs/2026-12-24-count-a1t031-3000/RESULT.md): whole area 5 of 6621 with an exact answer wrong (0.76 per 1000; 3 undecided although captured,
2 with a colour although nothing attracts); at most 21 of 6700 without an exact answer, 58 not clear-cut. Second sample 1 of 1980. Near the punctures (warning): 20 of 445 (45 per 1000; 14 undecided, 5 period 2 in place of
a fixed point, 1 colour without support). Surface test by a second session: passed (atlas-high-genus-2 26092b8c). Picture time at 3000 against 600: 1.22 (level 1.3).
Display at the opening map (0, 0) (START, chosen before the first V2): V1 0 errors; V2 0.9939, 0.9928, 1, 0.9987; V3 200 of 200 exact; V4 200 of 200; CC stored and own max 0; D1 2229073 bytes;
1280 x 800 and 1920 x 1080: 0 page errors, 0 failed requests, 0 responses >= 400, no overflow. Kinds of the punctures: not yet decided (the exact x over y = 0 is needed).

## Spot (24 December 2026, text only; picture and data unchanged)
Pages lead's reading (atlas-pages-lead checks/as_drawn/spot_read_t024_t030_t031.txt; finder base_points.py of atlas-verify-census-2 4088e6fe3): chart 99 (second formula; charts 12 and 49 have the same fault) is wrong in a tiny disc around the point -0.0063693 - 0.8696060i of the disk, where its formula is 0/0. As drawn, the value lies up to 0.35 off the curve within 0.001 (chordal distance to the exact fibre, a lower bound of the error); right (6.7e-14 off the curve, 6.0e-06 against chart 12) from 0.01 on. Text: in a disc of radius 0.01 on the surface the map is wrong; the picture there means nothing. Its radius in the disk at the start view is 1.2e-3 (hyperbolic radius 0.01, |s| 0.870), that is 0.21 pixel at 1280 x 800 and 0.41 pixel at 1920 x 1080 (disk radius 170.88 and 339.84 pixels, logs/rpx.txt of runs/2026-12-24-text-spots).

## Spot repair (2026-12-24)
Chart 99 shows the first formula in an alt disc of radius 0.02 (u 0.117622+0.066424i), copy chart 151 (runs/2026-12-24-spot-repairs, atlas-verify-census). At the spot (-0.0063693-0.8696060i): within 4.3e-6 of a Cauchy value from two rings (0.02, 0.03), within 7.6e-6 of charts 12 and 49 with the first formula; the pages lead: 4.2e-6 (rings 0.01, 0.02; live 1.0). On the curve to 1.2e-11 out to 0.05. Outside the spot 1000 of 1000 colour codes unchanged. base_points.py: no 0/0 point displayed over 1e-3. Remaining: within 3e-5 of D22 and D23 the numbers cancel. Displayed map against a second chart (pages lead, a quarter of the pixels): up to 0.0017 at a few pixels. Colour counts above: made before the repair.
