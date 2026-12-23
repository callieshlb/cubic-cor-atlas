# A1-t033: page for the genus 5 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0100 of A1-p0077, A1-p0099, A1-p0100, stratum A1, tau [3, 4, 5, 0, 0, 0]. x: x = x5 = position of vertex 5 (frame of A1-p0077: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder2/build.py specs/A1-t033.json --h 0.06` (builder a85a00be with `charts.py` version 2 of atlas-hyp-pages e7e19f932); builder commit aee833d9; spec sha256 096b3de65add7daa. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 42096, E 126312, F 84208, chi -8, bad edges 0, components 1, links ok True; final mesh: V 70589, E 211791, F 141194, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 62 of 62 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 0, 'w_meets': 18, 'total': 40}; spec {'drop': 22, 'collision': 0, 'w_meets': 18, 'total': 40} | yes |
| U1 | < 1e-9 | 1.07e-14 (double), 1.90e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.56e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.45e-34; 19 vertex cycles, error 1.07e-32 | yes |
| U4 | < 1e-8; 0; -8 | area difference -3.84e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7075 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8446, median 3.8e-06, max 5.2e-05, over 1e-3: 0; x: n 8446, median 4.0e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 199234, median 3.8e-06, max 6.5e-05; x: n 199234, median 4.0e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 3.4e-05; max x 4.6e-05, 6.8e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8495; holes 0; 133 charts | yes |
| P1 | < 1e-30 | closing errors 2.72e-79, 2.35e-79, 1.12e-79, 1.05e-80, 1.39e-78; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9845, disc off centre 0.9512, dynamical plane start 0.9991, off centre 0.9983 | yes |
| V2s start view | raw, no level | 1622 of 1622 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1529 of 1533 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.7e-02, over 1e-4: 0.44 %, over 1e-3: 0.11 %; cycle used for captures: max 1.0e-01, over 1e-4: 0.50 %, over 1e-3: 0.11 % | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1769944 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1698 conditioned points differ, 302 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1688 conditioned points differ, 312 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 7 of 1722 conditioned points differ, 278 unconditioned; page data read in double: 8 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1696 settled points differ (in double: 0); conditioned (G1) points left out: 31; G1 on this seed: 6 of 1727 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1671 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 6 of 1701 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1663 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 6 of 1703 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1671; G1s: 1 of 1678; left out: 27; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1665; G1s: 0 of 1670; left out: 23; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1693; G1s: 0 of 1698; left out: 29; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2010, 0 of 1942, 0 of 2005; conditioned 0 of 2011, 0 of 1948, 0 of 2008 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 21457 | 9.8e-06 | 1.7e-04 | 3.3e-04 | 0 |
| 0.02 to 0.05 | 11650 | 8.7e-06 | 2.4e-04 | 3.8e-04 | 0 |
| 0.05 to 0.1 | 11066 | 8.7e-06 | 1.9e-04 | 3.6e-04 | 0 |
| 0.1 to 0.3 | 47197 | 9.2e-06 | 1.8e-04 | 5.9e-04 | 0 |
| 0.3 to 99 | 107663 | 6.1e-06 | 5.4e-05 | 2.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.5e-07, 4.0e-05, 9.7e-02; after the root step 1.6e-17, 9.5e-17, 1.5e-16.

G1, conditioned points that differ (all seeds): vertex 26433 chart 12 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 227 smallest gap 9.2e-01; vertex 17627 chart 9 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 1.0e+00; vertex 13021 chart 45 settled 1 fails () exact 32 GPU 33 CPU 32 time 24 smallest gap 7.6e-01; vertex 59205 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 3.0e-01; vertex 16989 chart 45 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.8e-01; vertex 17124 chart 93 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 27 smallest gap 4.5e-01; vertex 61735 chart 45 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 8.8e-01; vertex 9405 chart 75 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 8.2e-02; vertex 68849 chart 68 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 87 smallest gap 5.6e-01; vertex 60306 chart 117 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 9.0e-01; vertex 45450 chart 73 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 7.6e-01; vertex 24258 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 44 smallest gap 3.2e-01; vertex 44120 chart 57 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 35 smallest gap 9.7e-01; vertex 63782 chart 2 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 7.6e-01; vertex 2194 chart 92 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 9.4e-01; vertex 64253 chart 99 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 6.3e-01; vertex 36011 chart 9 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 9.9e-01; vertex 68090 chart 20 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.4e-01; vertex 63604 chart 107 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 43 smallest gap 7.6e-01; vertex 22660 chart 53 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 1.4e-01; vertex 62850 chart 74 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 91 smallest gap 8.6e-01; vertex 49112 chart 61 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 8.7e-01; vertex 9576 chart 67 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 63 smallest gap 1.7e-01; vertex 60306 chart 117 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 9.0e-01; vertex 3110 chart 57 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 154 smallest gap 8.8e-01; vertex 12266 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 9.1e-01; vertex 10027 chart 74 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 37 smallest gap 8.6e-01; vertex 65443 chart 80 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 90 smallest gap 8.9e-01; vertex 27737 chart 98 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 6.9e-01; vertex 27300 chart 107 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 230 smallest gap 7.2e-01; vertex 61846 chart 80 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 75 smallest gap 8.9e-01; vertex 13396 chart 64 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 8.9e-01; vertex 61693 chart 50 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 61 smallest gap 8.9e-01.

## Places

Sheets 4. Punctures: drop 22, collision 0, w_meets 18, total 40. 0/0 places: 24. Cycle types over the branch candidates that are not trivial: y = 0.133292+0i: [2, 1, 1]; y = 0.516627+0i: [2, 1, 1]; y = 0.647303+0i: [2, 1, 1]; y = 5.20786+0i: [2, 1, 1]; y = 1.97552+0.168013i: [2, 1, 1]; y = 1.97552-0.168013i: [2, 1, 1]; y = 0.611239+0.203005i: [2, 1, 1]; y = 0.611239-0.203005i: [2, 1, 1]; y = -0.0996224+0.320306i: [2, 1, 1]; y = -0.0996224-0.320306i: [2, 1, 1]; y = -0.104979+0.77339i: [2, 1, 1]; y = -0.104979-0.77339i: [2, 1, 1]; y = 0.846616+0.92297i: [2, 1, 1]; y = 0.846616-0.92297i: [2, 1, 1]; y = 1.24091+1.09097i: [2, 1, 1]; y = 1.24091-1.09097i: [2, 1, 1].

Shortest distinct translation lengths: 3.43291, 3.62522, 3.62545, 3.83618, 4.41212, 4.51215, 4.59743, 4.61843, 4.61891, 4.91069, 4.98549, 4.98582, 5.24790, 5.24811, 5.39174, 5.42130, 5.43744, 5.58390, 5.58415, 5.91796.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1634304 | 4c8ddf5575cd99bb |
| data/chart_map.png | 30464 | cad0bc3dbfec4d1b |
| data/chart_meta.json | 53828 | a6d0c83455ead32d |
| data/conformal_data.js | 38990 | 837e14134d3d23b2 |
| data/curve_data.js | 12358 | 09265b9249069303 |

Total 1.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 3, metric 57, group 448, charts 325, page 1, browser 148, gate 91, gate31 88, gate35 100, gate41 114, gate42 106, gate43 114, gate-dyn 53. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-t033/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x5, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-t033/). The other variables on the model: t = (-8*x**4 + 10*x**3*y**2 - 12*x**3*y + 24*x**3 - 4*x**2*y**3 + 3*x**2*y**2 - 8*x**2*y + 2*x**2 - 6*x*y**4 + 15*x*y**3 - 17*x*y**2 + 15*x*y - 14*x + 2*y**4 - 5*y**3 + 4*y**2 - 7*y)/(4*x**4 - 12*x**3 - 3*x**2*y + 8*x**2 - 2*x*y**2 + 7*x*y); x3 = (-5*x**3*y + 4*x**3 - 8*x**2*y**2 + 15*x**2*y - 6*x**2 - 3*x*y**3 + 8*x*y**2 - 2*x*y - 4*x + y**3 - y**2 - 2*y)/(x**3 + 7*x**2*y - 5*x**2 - 2*x*y - 2*x - y**2 - y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 5 from 43f55ea4:runs/2026-12-21-genus-modp/genus_modp.json (row A1-t033; exact places mod 536870909 and 536870879); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Map = s o f, f the map of the representative A1-p0077, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['-5*x**3*y**2 + 4*x**3*y - 8*x**2*y**3 + 15*x**2*y**2 - 6*x**2*y - 3*x*y**4 + 8*x*y**3 - 2*x*y**2 - 4*x*y + y**4 - y**3 - 2*y**2', '5*x**4*y**2 - 4*x**4*y + 8*x**3*y**3 - 15*x**3*y**2 + 6*x**3*y + 3*x**2*y**4 - 8*x**2*y**3 + 2*x**2*y**2 + 4*x**2*y - x*y**4 + x*y**3 + 2*x*y**2', '-x**4 - 11*x**3*y + 9*x**3 - x**2*y**2 + 12*x**2*y - 4*x**2 - 3*x*y**3 + 7*x*y**2 - 3*x*y - 4*x - 2*y**2 - 2*y', '5*x**3*y**2 - 4*x**3*y + 8*x**2*y**3 - 15*x**2*y**2 + 6*x**2*y + 3*x*y**4 - 8*x*y**3 + 2*x*y**2 + 4*x*y - y**4 + y**3 + 2*y**2']; labels representative -> member: {"0": 0, "1": 1, "2": 2, "3": 5, "4": 4, "5": 3}.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.523398, -0.302184 of the disc, score 0.4731, 11 visible regions; 18 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9845, disc off centre 0.9512, dynamical plane start 1.0000, off centre 0.9983; before: agreement: disc start 0.9845, disc off centre 0.9512, dynamical plane start 0.9991, off centre 0.9983.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 4c8ddf5575cd99bb, data/chart_map.png cad0bc3dbfec4d1b, data/chart_meta.json a6d0c83455ead32d, data/conformal_data.js 837e14134d3d23b2, data/curve_data.js 09265b9249069303. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair, 2026-12-22 (capture rule with a hold)

When an orbit comes within the radius of a marked cycle, the capture is accepted only if it stays inside at every round until its distance is below 1/(4c)^(1/(m-1)) (c, m: leading term of one round); if it leaves, the search goes on. The radius is an estimate, not proved. Changed files: index.html, js/cubic_core.js, js/dynpane.js.

After the repair, settled points of seeds 41, 42, 43: 2 of 5023 wrong; wrong colour 0, wrong period 0, undecided although captured 1, undecided although a cycle of period up to 24 attracts 1. Second count, other code, seeds 61, 62, 63: 2 of 5104; 0, 0, 0, 2. The page before the repair at the same points as the first count: 4 wrong; right now where wrong before 2, the reverse 0. All judged with exact maps in 2000 bits.

Largest error of the picture close to the 58 special places: 4.4e-04 (level 1e-3). Agreement of graphics card and processor in the four views: 0.9845, 0.9496, 1.0000, 0.9983.

G1, G1s and G1t above were measured before the repair; G1t used a reference with the same fault.

## Right-hand picture near punctures (text added 2026-12-22, page program unchanged; RAW)

Count of the page checker (atlas-verify-pages 8095c1668, `runs/2026-12-22-verify-pages/R_result.md`): the page in the test browser against the exact map; start map 0 of 200 pixels wrong; 10 maps at 1e-5 to 2e-2 from a puncture (seed 217), 200 pixels each: 278 of 2000 wrong (464 before the repair), of these 169 false captures by the marked cycle; repaired 197, newly wrong 12. By map: 166 false captures at the map whose smallest exact capture disc is 9e-13; 96 at a map where a fixed point attracts (55 undecided, 41 another answer). Not clear-cut 274 pixels. This concerns the right-hand picture only. Not checked: a real graphics card.

## The 22 places D (text added 2026-12-22; RAW)

Page checker (59bedc67), two tests, for the map drawn here: 19 are punctures in every choice of coordinates; D2, D16 and D21 keep degree 3 in suitable coordinates. The cards of the page still say "not yet decided".

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, `runs/2026-12-22-verify-pages/L_result.md` on branch atlas-verify-pages, commit c803ced9b; seed 209, 6700 points on the whole area, clear-cut under moves of 1e-5: 40 of 5978 wrong (6.7 per 1000): 25 shown as undecided although a cycle attracts or captures them, 7 with a wrong period, 8 with another marked colour than the exact one. The registered level is 1 per 1000.

Comparison of the definitions (atlas-hyp-pages 1cf7edf64, `runs/2026-12-21-hyp-pages/diag/a53/`, points of A1-t012, A1-t013, A1-t033): 148 of 157 wrong points were left out by the older count of settled points, 121 of them only because the answer changes between 600 and 6000 steps. At 18 of the 157 points two programs read different colours on the live page; explained: they draw in windows of different size, which rounds differently in single precision (atlas-verify-pages 825fcd7a0, two_readings.log). In the second setting: A1-t012 64, A1-t013 55, A1-t033 40 wrong; A1-t016 and A1-t025 not read there.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 12 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 43 of 6016 | 8 of 6016 | 3 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 32 of 1929 | 20 of 1929 | 0 | 0 |
| near punctures, 500 points, neighbours at 1e-9 | 45 of 402 | 35 of 402 | 32 | 0 |

Level, whole area at most 1 per 1000: **FAILED** (1.33). Log: `runs/2026-12-21-hyp-pages/diag/a53/count_final/lc_a1-t033.log`.

Tests on the repaired page: V1 errors 0; V2 0.9845, 0.9496, 1.0000, 0.9983; V3 largest relative F 1.7e-16; V4 largest difference 6.7e-16; GD settled points that differ 0 of 2010, 0 of 1942, 0 of 2005. Close-up test at all 40 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 9.8e-05, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 65 s instead of 85 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 56 s, before 81 s; one picture while moving: 190 ms, before 180 ms. Level at most 10 % longer: met.

Right-hand picture (Amendment 57, `runs/2026-12-21-hyp-pages/diag/a37/right57_a1-t033.log`): 360 pixels; false captures 13 (live 13), level 0: **FAILED**; wrong period 0 (live 0); undecided with an exact answer 73 (live 69); newly right 5, newly wrong 0.

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.000098 at single points there.", now: "and by up to 0.00059 at single points of the surface (70589 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 70589 over 1e-3, largest 5.9e-04; close-up at the special places 0.000098.
- A stray mark "!--old-->" in the details is gone.
