# B1-t017: page for the genus 3 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0033 of B1-p0033, B1-p0049, stratum B1, tau [0, 2, 3, 4, 2]. x: T1 = position of vertex 2 (frame of B1-p0033: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t017.json --h 0.06`; builder commit f27b909a; spec sha256 5a1f61798490af8c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 15404, E 46224, F 30816, chi -4, bad edges 0, components 1, links ok True; final mesh: V 40472, E 121428, F 80952, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 2, 'w_meets': 8, 'total': 20}; spec {'drop': 10, 'collision': 2, 'w_meets': 8, 'total': 20} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 3.11e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.56e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.69e-36; 11 vertex cycles, error 1.80e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 4.26e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7632 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8287, median 4.7e-06, max 5.0e-05, over 1e-3: 0; x: n 8287, median 5.0e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 110825, median 4.7e-06, max 8.1e-05; x: n 110825, median 4.9e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.9e-05, 2.0e-05, 4.5e-05; max x 4.7e-05, 6.1e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8350; holes 0; 53 charts | yes |
| P1 | < 1e-30 | closing errors 2.43e-80, 1.51e-81, 1.22e-81, 1.17e-80, 1.18e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9967, disc off centre 0.9972, dynamical plane start 1.0000, off centre 0.9796 | yes |
| V2s start view | raw, no level | 1780 of 1781 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1778 of 1779 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.5e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 715555 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1924 conditioned points differ, 76 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1909 conditioned points differ, 91 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1922 conditioned points differ, 78 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1868 settled points differ (in double: 1); conditioned (G1) points left out: 44; G1 on this seed: 2 of 1912 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1865 settled points differ (in double: 0); conditioned (G1) points left out: 55; G1 on this seed: 0 of 1920 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1898 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 4 of 1942 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1880; G1s: 0 of 1914; left out: 44; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1851; G1s: 1 of 1888; left out: 58; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1868; G1s: 0 of 1904; left out: 54; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2023, 0 of 2016; conditioned 0 of 2025, 0 of 2023, 0 of 2016 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7221 | 4.2e-06 | 2.0e-05 | 4.7e-05 | 0 |
| 0.02 to 0.05 | 5781 | 4.2e-06 | 2.4e-05 | 6.1e-05 | 0 |
| 0.05 to 0.1 | 6416 | 5.2e-06 | 5.2e-05 | 1.3e-04 | 0 |
| 0.1 to 0.3 | 38597 | 8.0e-06 | 1.1e-04 | 3.1e-04 | 0 |
| 0.3 to 99 | 52735 | 8.7e-06 | 9.5e-05 | 2.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.2e-06, 2.6e-05, 3.6e-04; after the root step 1.9e-17, 8.3e-17, 1.6e-16.

G1, conditioned points that differ (all seeds): vertex 36004 chart 15 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 255 chart 51 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 172 smallest gap 1.0e+00; vertex 25789 chart 51 settled 1 fails () exact 32 GPU 0 CPU 32 time 210 smallest gap 1.0e+00; vertex 15446 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 166 smallest gap 1.0e+00; vertex 15865 chart 49 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 94 smallest gap 1.0e+00; vertex 20537 chart 3 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 315 smallest gap 1.0e+00; vertex 19120 chart 45 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 145 smallest gap 1.0e+00; vertex 20537 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 315 smallest gap 1.0e+00; vertex 20537 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 315 smallest gap 1.0e+00; vertex 255 chart 51 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 172 smallest gap 1.0e+00; vertex 15446 chart 3 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 166 smallest gap 1.0e+00; vertex 19120 chart 45 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 145 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 10, collision 2, w_meets 8, total 20. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0.465156+0.0434394i: [2, 1, 1]; y = 0.465156-0.0434394i: [2, 1, 1]; y = 1.47003+0.063757i: [2, 1, 1]; y = 1.47003-0.063757i: [2, 1, 1]; y = -0.506475+0.354205i: [2, 1, 1]; y = -0.506475-0.354205i: [2, 1, 1]; y = -0.454391+0.377124i: [2, 1, 1]; y = -0.454391-0.377124i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = -0.5+0i: [2, 1, 1]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 2.30470, 2.86985, 2.98367, 3.64725, 4.04484, 4.36234, 4.52516, 4.58091, 4.60941, 4.70170, 4.72689, 4.72808, 4.77792, 4.92300, 4.99054, 5.01813, 5.11291, 5.25629, 5.28135, 5.42463.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 651264 | d59b0533ad6c4418 |
| data/chart_map.png | 21700 | 03b32efa3dccb29c |
| data/chart_meta.json | 21111 | a230ff9437a9bf82 |
| data/conformal_data.js | 20180 | 53eec45a92061e8c |
| data/curve_data.js | 1300 | 3ea6573032484f85 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 9, mono 1, metric 10, group 57, charts 7, page 1, browser 493, gate 87, gate31 84, gate35 80, gate41 80, gate42 84, gate43 78, gate-dyn 44. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. In particular tau = [0, 2, 3, 4, 2] has the marked critical fixed point 0 but also the cycle 2, 3, 4 without a critical point, so this member is not hyperbolic, although check_spec.py (1e721c41) accepts it.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.736681, 0.237513 of the disc, score 0.4264, 4 visible regions; 9 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9967, disc off centre 0.9972, dynamical plane start 1.0000, off centre 0.9796; before: agreement: disc start 0.9967, disc off centre 0.9972, dynamical plane start 1.0000, off centre 0.9796.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin d59b0533ad6c4418, data/chart_map.png 03b32efa3dccb29c, data/chart_meta.json a230ff9437a9bf82, data/conformal_data.js 53eec45a92061e8c, data/curve_data.js 3ea6573032484f85. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Second count, 2026-12-22 (text only, the page is unchanged)

Other code, exact maps in 2000 bits, seeds 61, 62, 63, start view and whole area together: 11 of 5694 settled points wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 11. Counted on a copy of this page with the new capture rule; these points are undecided with both rules.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, branch atlas-verify-pages, commit 0e46822d3, `runs/2026-12-22-verify-pages/` (DEFINITION.md, L_result.md, w_b1-t017.log); seeds 219, 217, 218. Whole area, 6700 points, clear-cut under moves of 1e-5: 172 of 6610 wrong (26.0 per 1000). Close to punctures (10^-1.5 to 10^-5 away, moves of 1e-9): 139 of 497. Dynamical plane, eight maps close to punctures where the page finds no attracting cycle (seed 221, R_result.md): 537 false captures at 1600 points. The registered level is 1 per 1000.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 40 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H right`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule, repair of the right-hand picture near punctures).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 185 of 6655 | 16 of 6655 | 10 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 75 of 1994 | 6 of 1994 | 5 | 0 |
| near punctures, 500 points, neighbours at 1e-9 | 140 of 498 | 18 of 497 | 2 | 0 |

Level, whole area at most 1 per 1000: **FAILED** (2.40). Log: `runs/2026-12-21-hyp-pages/diag/a57/x_b1-t017.log`.

Tests on the repaired page: V1 errors 0; V2 0.9967, 0.9972, 1.0000, 1.0000; V3 largest relative F 8.5e-17; V4 largest difference 7.8e-16; GD settled points that differ 0 of 2025, 0 of 2023, 0 of 2016. Close-up test at all 20 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 9.1e-05, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 77 s instead of 41 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 59 s, before 36 s; one picture while moving: 74 ms, before 68 ms. Level at most 10 % longer: **FAILED**.

Right-hand picture (repair for maps near punctures, `builder/right_pane.py`): 12 near maps, 288 pixels: false captures 0 (live 27), right 248 (live 0), undecided 40; 2 main maps 48 of 48. Level 0 false captures: met.

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.000091 at single points there.", now: "and by up to 0.00031 at single points of the surface (40472 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 40472 over 1e-3, largest 3.1e-04; close-up at the special places 0.000091.
- A stray mark "!--old-->" in the details is gone.
