# A1-t012: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0059 of A1-p0033, A1-p0047, A1-p0059, stratum A1, tau [1, 3, 4, 2, 2]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0033: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-t012.json --h 0.06`; builder commit be8da432; spec sha256 4ffeb02d5909b9c8. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 13082, E 39252, F 26168, chi -2, bad edges 0, components 1, links ok True; final mesh: V 31321, E 93969, F 62646, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 34 of 34 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 20, 'total': 34}; spec {'drop': 14, 'collision': 0, 'w_meets': 20, 'total': 34} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 7.02e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.03e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.25e-36; 4 vertex cycles, error 2.18e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -7.31e-11; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1586 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7973, median 3.6e-06, max 7.3e-05, over 1e-3: 0; x: n 7973, median 4.1e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 82847, median 3.7e-06, max 8.3e-05; x: n 82847, median 4.1e-06, max 1.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.2e-05, 2.0e-05; max x 1.2e-05, 2.0e-05, 4.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8453; holes 0; 134 charts | yes |
| P1 | < 1e-30 | closing errors 4.85e-81, 7.58e-81, 1.48e-80, 1.49e-81, 3.05e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9501, disc off centre 0.9424, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1485 of 1488 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1464 of 1471 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e+01, over 1e-4: 0.94 %, over 1e-3: 0.39 %; cycle used for captures: max 1.3e+01, over 1e-4: 0.94 %, over 1e-3: 0.39 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1743849 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1701 conditioned points differ, 299 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 8 of 1667 conditioned points differ, 333 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 35 | 0 (seed 35) | 8 of 1680 conditioned points differ, 320 unconditioned; page data read in double: 8 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1670 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 5 of 1708 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1627 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 2 of 1659 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1642 settled points differ (in double: 0); conditioned (G1) points left out: 46; G1 on this seed: 3 of 1688 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1664; G1s: 0 of 1670; left out: 37; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1622; G1s: 0 of 1627; left out: 45; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1632; G1s: 0 of 1635; left out: 48; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 1959, 0 of 1841; conditioned 0 of 2025, 0 of 1966, 0 of 1858 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 10654 | 8.1e-06 | 6.3e-05 | 1.1e-04 | 0 |
| 0.02 to 0.05 | 8979 | 4.8e-06 | 7.2e-05 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 16688 | 4.0e-06 | 1.1e-04 | 5.0e-04 | 0 |
| 0.1 to 0.3 | 33547 | 5.9e-06 | 1.5e-04 | 6.2e-04 | 0 |
| 0.3 to 99 | 12875 | 9.8e-06 | 9.8e-05 | 3.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.3e-07, 4.3e-05, 3.3e-03; after the root step 1.9e-17, 9.8e-17, 1.7e-16.

G1, conditioned points that differ (all seeds): vertex 5827 chart 40 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 226 smallest gap 2.9e-01; vertex 2852 chart 69 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 54 smallest gap 1.1e-01; vertex 4116 chart 51 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 5.9e-01; vertex 7380 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 4.9e-01; vertex 433 chart 91 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 121 smallest gap 6.5e-01; vertex 27467 chart 15 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 81 smallest gap 2.1e-01; vertex 7380 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 4.9e-01; vertex 433 chart 91 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 121 smallest gap 6.5e-01; vertex 10996 chart 55 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 7.1e-01; vertex 27527 chart 111 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 83 smallest gap 2.0e-01; vertex 17961 chart 128 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 6.6e-01; vertex 5934 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 76 smallest gap 3.2e-01; vertex 15086 chart 69 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 7.9e-02; vertex 12847 chart 51 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 7.9e-01; vertex 19148 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 9.5e-01; vertex 27527 chart 111 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 83 smallest gap 2.0e-01; vertex 3478 chart 55 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 98 smallest gap 8.2e-01; vertex 26721 chart 55 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 83 smallest gap 9.4e-01; vertex 3864 chart 6 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 9.7e-01; vertex 8770 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 6.9e-01; vertex 1986 chart 33 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 2.5e-01; vertex 19415 chart 47 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 22 smallest gap 7.7e-01; vertex 433 chart 91 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 121 smallest gap 6.5e-01; vertex 2964 chart 55 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 67 smallest gap 7.5e-01; vertex 10996 chart 55 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 31 smallest gap 7.1e-01; vertex 25756 chart 68 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 4.5e-01; vertex 19789 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 38 smallest gap 9.3e-01; vertex 433 chart 91 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 121 smallest gap 6.5e-01; vertex 19148 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 9.5e-01; vertex 17961 chart 128 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 6.6e-01; vertex 25931 chart 26 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 84 smallest gap 9.8e-01; vertex 4116 chart 51 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 5.9e-01; vertex 24768 chart 52 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 5.4e-01.

## Places

Sheets 2. Punctures: drop 14, collision 0, w_meets 20, total 34. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0.5+0.271845i: [2]; y = 0.5-0.271845i: [2]; y = -0.0575713+0.385922i: [2]; y = -0.0575713-0.385922i: [2]; y = 1.05757+0.385922i: [2]; y = 1.05757-0.385922i: [2].

Shortest distinct translation lengths: 2.69441, 2.80314, 3.34902, 3.36744, 3.85930, 4.04185, 4.71485, 5.11583, 5.38883, 5.41965, 5.43403, 5.60627, 5.63107, 5.95527.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1646592 | 473b4a46f330014a |
| data/chart_map.png | 26950 | 0c9387a52c6fc3a0 |
| data/chart_meta.json | 45872 | 04d62706887fe34c |
| data/conformal_data.js | 22448 | e4b02a106e76472b |
| data/curve_data.js | 1987 | 04e9aaf0ff935dd7 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 13, mono 1, metric 13, group 17, charts 8, page 1, browser 181, gate 97, gate31 94, gate35 85, gate41 93, gate42 104, gate43 108, gate-dyn 58. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Map = s o f, f the map of the representative A1-p0033, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['-x*y**4 + 2*x*y**3 - 2*y**4 + 3*y**3', 'x*y**5 - 2*x*y**4 + 2*y**5 - 3*y**4', '-2*x*y**3 + 4*x*y**2 - x*y - 2*y**3 + 2*y**2 + 2*y - 1', 'x*y**4 - 2*x*y**3 + 2*y**4 - 3*y**3']; labels representative -> member: {"0": 1, "1": 2, "2": 0, "3": 3, "4": 4}.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.523398, 0.302184 of the disc, score 0.3703, 5 visible regions; 20 of 97 candidates admissible.

Puncture kinds: 13 honest, 1 with good reduction (D14).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9501, disc off centre 0.9424, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9501, disc off centre 0.9424, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 473b4a46f330014a, data/chart_map.png 0c9387a52c6fc3a0, data/chart_meta.json 04d62706887fe34c, data/conformal_data.js e4b02a106e76472b, data/curve_data.js 04e9aaf0ff935dd7. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair, 2026-12-22 (capture rule with a hold)

When an orbit comes within the radius of a marked cycle, the capture is accepted only if it stays inside at every round until its distance is below 1/(4c)^(1/(m-1)) (c, m: leading term of one round); if it leaves, the search goes on. The radius is an estimate, not proved. Changed files: index.html, js/cubic_core.js, js/dynpane.js.

After the repair, settled points of seeds 41, 42, 43: 2 of 4913 wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 2. Second count, other code, seeds 61, 62, 63: 2 of 4726; 0, 0, 0, 2. The page before the repair at the same points as the first count: 3 wrong; right now where wrong before 1, the reverse 0. All judged with exact maps in 2000 bits.

Largest error of the picture close to the 34 special places: 1.3e-04 (level 1e-3). Agreement of graphics card and processor in the four views: 0.9501, 0.9424, 1.0000, 0.9991.

G1, G1s and G1t above were measured before the repair; G1t used a reference with the same fault.

## 62 false captures near one puncture (text added 2026-12-22, page program unchanged; RAW)

A search for bad places, not a sample: 6000 points at distance 10^-1.5 to 10^-5 from the punctures (seed 152), colours by a copy of the page's program. At 587 points the marked cycle is not closed under the map the picture uses; the capture radius then has no meaning (on b1-t020 the cause is two very small coefficients of the stored map that are 2 % wrong; on this curve it was not examined). The page shows a capture at 120 of them. Exact map (900 bits), free critical orbit up to 3000 steps: 62 are attracted to a fixed point (|m| from 0.999779 to 0.999994, certified), so the colour is wrong; 57 are captured by the marked cycle; 1 open. One more false capture was found where the cycle is closed (exact: a fixed point with |m| 0.999990). All 63 lie in one patch at (-0.0703, 0.7537). In the samples of the first count (6000 points, seeds 81 to 83) the cycle is closed at every point.
Scripts and numbers: atlas-hyp-pages, `runs/2026-12-21-hyp-pages/diag/a37/` (near_points.js, notcycle.py, nc_truth.py, notcycle.log) and REGISTRATION.md.

## Right-hand picture near punctures (text added 2026-12-22, page program unchanged; RAW)

Count of the page checker (atlas-verify-pages 8095c1668, `runs/2026-12-22-verify-pages/R_result.md`): the page in the test browser against the exact map; start map 0 of 200 pixels wrong; 10 maps at 1e-5 to 2e-2 from a puncture (seed 217), 200 pixels each: 442 of 2000 wrong (426 before the repair), no false capture; repaired 1, newly wrong 17. 200 each at two maps where a fixed point attracts every pixel (309 undecided, 91 another period); the wrong answer there comes from the rounding of the coefficients to single precision. Not clear-cut 455 pixels. This concerns the right-hand picture only. Not checked: a real graphics card.

## Newest count of the left picture, 2026-12-22 (RAW)

Page checker, own code, `runs/2026-12-22-verify-pages/L_result.md` on branch atlas-verify-pages, commit c803ced9b; seed 209, 6700 points on the whole area, clear-cut under moves of 1e-5: 68 of 5598 wrong (12.2 per 1000): 41 shown as undecided although a cycle attracts or captures them, 8 with a wrong period, 19 with another marked colour than the exact one. The registered level is 1 per 1000.

Comparison of the definitions (atlas-hyp-pages 1cf7edf64, `runs/2026-12-21-hyp-pages/diag/a53/`, points of A1-t012, A1-t013, A1-t033): 148 of 157 wrong points were left out by the older count of settled points, 121 of them only because the answer changes between 600 and 6000 steps. At 18 of the 157 points two programs read different colours on the live page; explained: they draw in windows of different size, which rounds differently in single precision (atlas-verify-pages 825fcd7a0, two_readings.log). In the second setting: A1-t012 64, A1-t013 55, A1-t033 40 wrong; A1-t016 and A1-t025 not read there.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 24 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.
