# B1-t016: page for the genus 2 curve (RAW)

Status: **released by decision of the owner with the count stated: G1t 1 of 5650 (seed 42); against the exact cycle, period included, one more undecided point (seed 42, fixed point, multiplier 0.99937), together 2 of 5650; FAILED and shown: G1t seed 42, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0032 of B1-p0032, B1-p0051, stratum B1, tau [0, 2, 3, 4, 0]. x: T1 = position of vertex 2 (frame of B1-p0032: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t016.json --h 0.06`; builder commit be8da432; spec sha256 de4bc4e004f43995. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 11350, E 34056, F 22704, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27930, E 83796, F 55864, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 0, 'w_meets': 7, 'total': 19}; spec {'drop': 12, 'collision': 0, 'w_meets': 7, 'total': 19} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 4.84e-40 (160 bits) | yes |
| U2 | < 1e-8 | 7.11e-15; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.52e-37; 7 vertex cycles, error 2.51e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -4.97e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.3636 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8226, median 4.5e-06, max 1.0e-04, over 1e-3: 0; x: n 8226, median 5.4e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 76587, median 4.5e-06, max 1.2e-04; x: n 76587, median 5.2e-06, max 2.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.5e-05, 5.9e-05; max x 8.0e-05, 2.4e-04, 2.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8458; holes 0; 65 charts | yes |
| P1 | < 1e-30 | closing errors 1.05e-81, 1.09e-80, 1.14e-80, 5.7e-81, 1.65e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9950, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1755 of 1759 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1778 of 1782 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 2.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 859915 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1931 conditioned points differ, 69 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1933 conditioned points differ, 67 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1933 conditioned points differ, 67 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1879 settled points differ (in double: 0); conditioned (G1) points left out: 54; G1 on this seed: 4 of 1933 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1877 settled points differ (in double: 0); conditioned (G1) points left out: 53; G1 on this seed: 3 of 1930 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1894 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 0 of 1941 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1887; G1s: 0 of 1902; left out: 44; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1886; G1s: 1 of 1904; left out: 47; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1891; G1s: 1 of 1907; left out: 42; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7547 | 3.8e-06 | 6.2e-04 | 1.1e-03 | 0 |
| 0.02 to 0.05 | 4817 | 4.9e-06 | 2.4e-04 | 5.4e-04 | 0 |
| 0.05 to 0.1 | 6701 | 6.7e-06 | 1.3e-04 | 2.5e-04 | 0 |
| 0.1 to 0.3 | 29620 | 7.3e-06 | 1.2e-04 | 3.0e-04 | 0 |
| 0.3 to 99 | 27843 | 7.9e-06 | 8.7e-05 | 2.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.4e-06, 5.7e-05, 5.1e-04; after the root step 2.3e-17, 1.3e-16, 3.3e-14.

G1, conditioned points that differ (all seeds): vertex 17431 chart 7 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 23157 chart 13 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 166 smallest gap 1.0e+00; vertex 25451 chart 1 settled 1 fails () exact 32 GPU 0 CPU 32 time 125 smallest gap 1.0e+00; vertex 5223 chart 1 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 21974 chart 41 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 101 smallest gap 1.0e+00; vertex 23840 chart 14 settled 1 fails () exact 32 GPU 0 CPU 32 time 91 smallest gap 1.0e+00; vertex 17431 chart 7 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 24463 chart 8 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 175 smallest gap 1.0e+00; vertex 21860 chart 52 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 28 smallest gap 1.0e+00; vertex 2401 chart 14 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 77 smallest gap 1.0e+00; vertex 27898 chart 11 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 13968 chart 35 settled 1 fails () exact 32 GPU 0 CPU 32 time 44 smallest gap 1.0e+00; vertex 24463 chart 8 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 175 smallest gap 1.0e+00; vertex 21974 chart 41 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 101 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 12, collision 0, w_meets 7, total 19. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 1.5+0i: [2, 1]; y = -0.5+0i: [2, 1]; y = -0.374164+0i: [2, 1]; y = 1.97931+0.10879i: [2, 1]; y = 1.97931-0.10879i: [2, 1]; y = 0.707776+0.690481i: [2, 1]; y = 0.707776-0.690481i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.49916, 2.55863, 2.94237, 3.08242, 3.46919, 3.47669, 3.75725, 3.92552, 4.28739, 4.54210, 4.59454, 4.99832, 5.11725, 5.12578, 5.26473, 5.56197, 5.57419, 5.67832, 5.68582, 5.75457.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 798720 | 5eb19c52d7a2dd2d |
| data/chart_map.png | 21023 | 963dd5b60683ab3e |
| data/chart_meta.json | 23703 | 86f6fc15e433c1f3 |
| data/conformal_data.js | 15291 | 412c67574e336d44 |
| data/curve_data.js | 1178 | 6d9c4fc668ed475d |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 12, mono 1, metric 12, group 29, charts 8, page 1, browser 203, gate 107, gate31 106, gate35 104, gate41 106, gate42 102, gate43 94, gate-dyn 42. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.124634, -0.465141 of the disc, score 0.2258, 5 visible regions; 11 of 97 candidates admissible.

Puncture kinds: 12 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9950, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9950, disc off centre 0.9956, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 5eb19c52d7a2dd2d, data/chart_map.png 963dd5b60683ab3e, data/chart_meta.json 86f6fc15e433c1f3, data/conformal_data.js 412c67574e336d44, data/curve_data.js 6d9c4fc668ed475d. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Second count, 2026-12-22 (text only, the page is unchanged)

Other code, exact maps in 2000 bits, seeds 61, 62, 63, start view and whole area together: 6 of 5649 settled points wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 6. Counted on a copy of this page with the new capture rule; these points are undecided with both rules.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, branch atlas-verify-pages, commit 0e46822d3, `runs/2026-12-22-verify-pages/` (DEFINITION.md, L_result.md, w_b1-t016.log); seeds 219, 217, 218. Whole area, 6700 points, clear-cut under moves of 1e-5: 104 of 6553 wrong (15.9 per 1000). Close to punctures (10^-1.5 to 10^-5 away, moves of 1e-9): 122 of 479. Dynamical plane, eight maps close to punctures where the page finds no attracting cycle (seed 221, R_result.md): 444 false captures at 1600 points. The registered level is 1 per 1000.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 66 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H right`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule, repair of the right-hand picture near punctures).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 128 of 6640 | 30 of 6640 | 11 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 44 of 1985 | 9 of 1985 | 11 | 0 |
| near punctures, 500 points, neighbours at 1e-9 | 125 of 487 | 31 of 487 | 7 | 1 |

Level, whole area at most 1 per 1000: **FAILED** (4.52). Log: `runs/2026-12-21-hyp-pages/diag/a57/x_b1-t016.log`. Cause of the newly wrong point 2070: rounding (`diag/a53/newly_wrong.log`).

Tests on the repaired page: V1 errors 0; V2 0.9950, 0.9956, 1.0000, 1.0000; V3 largest relative F 2.0e-16; V4 largest difference 7.8e-16; GD settled points that differ 0 of 2025, 0 of 2025, 0 of 2025. Close-up test at all 19 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 1.1e-03, limit 1e-3: **FAILED** at place 33, live has the same data. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 77 s instead of 38 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 54 s, before 32 s; one picture while moving: 68 ms, before 66 ms. Level at most 10 % longer: **FAILED**.

Right-hand picture (repair for maps near punctures, `builder/right_pane.py`): 12 near maps, 288 pixels: false captures 0 (live 56), right 264 (live 0), undecided 24; 2 main maps 48 of 48. Level 0 false captures: met.

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.0011 at single points there.", now: "and by up to 0.0011 at single points of the surface (over 0.001 at 1 of 27930 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 1 of 27930 over 1e-3, largest 1.1e-03; close-up at the special places 0.0011.
- A stray mark "!--old-->" in the details is gone.
