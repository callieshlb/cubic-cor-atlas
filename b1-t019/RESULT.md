# B1-t019: page for the genus 8 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0052 of B1-p0035, B1-p0039, B1-p0052, stratum B1, tau [2, 3, 4, 4, 0]. x: T1 = position of vertex 2 (frame of B1-p0035: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = parameter T2 of batch_p5/B1: x_3 = (3*T2 + 3)/(2*T2**2 + 2*T2 + 2), x_4 = 3*T2*(T2 + 1)/(2*T2**2 + 2*T2 + 2) (same frame).

Command: `python3 builder/build.py specs/B1-t019.json --h 0.06`; builder commit 17e7ccad; spec sha256 2c89ea51365e8e25. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -14 | cover: V 24978, E 74976, F 49984, chi -14, bad edges 0, components 1, links ok True; final mesh: V 88235, E 264747, F 176498, chi -14, bad edges 0, components 1, links ok True | yes |
| M2 | = 8; true; true | genus by Riemann-Hurwitz 8.0 (builder), 8.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 26 of 26 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 0, 'w_meets': 6, 'total': 28}; spec {'drop': 22, 'collision': 0, 'w_meets': 6, 'total': 28} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.23e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-13; area 87.964594300514 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.73e-34; 30 vertex cycles, error 1.81e-32 | yes |
| U4 | < 1e-8; 0; -14 | area difference -8.38e-13; 90 faces, 0 without partner; V - E + F = -14; circumradius 4.5170 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8050, median 3.7e-06, max 4.7e-05, over 1e-3: 0; x: n 8050, median 3.9e-06, max 7.7e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 237476, median 3.7e-06, max 5.5e-05; x: n 237476, median 3.9e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.1e-05, 1.4e-05; max x 1.2e-05, 2.0e-05, 3.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8630; holes 0; 148 charts | yes |
| P1 | < 1e-30 | closing errors 2.23e-80, 1.24e-80, 2.75e-80, 1.96e-81, 2.39e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9307, disc off centre 0.9135, dynamical plane start 1.0000, off centre 0.8346 | **NO** |
| V2s start view | raw, no level | 1550 of 1552 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1505 of 1507 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.8e-04, over 1e-4: 0.28 %, over 1e-3: 0.00 %; cycle used for captures: max 6.5e-03, over 1e-4: 0.22 %, over 1e-3: 0.06 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1965272 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1566 conditioned points differ, 434 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1553 conditioned points differ, 447 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1567 conditioned points differ, 433 unconditioned; page data read in double: 6 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1524 settled points differ (in double: 0); conditioned (G1) points left out: 53; G1 on this seed: 5 of 1577 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1528 settled points differ (in double: 0); conditioned (G1) points left out: 60; G1 on this seed: 5 of 1588 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1516 settled points differ (in double: 0); conditioned (G1) points left out: 65; G1 on this seed: 8 of 1581 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1528; G1s: 0 of 1545; left out: 38; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1507; G1s: 0 of 1530; left out: 46; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1518; G1s: 0 of 1539; left out: 49; conditioned points where a change of 1e-14 changes the reference: 17 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 892, 0 of 2006, 0 of 281; conditioned 1 of 902, 0 of 2010, 0 of 284 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6998 | 3.9e-06 | 4.5e-05 | 6.9e-05 | 0 |
| 0.02 to 0.05 | 8235 | 4.1e-06 | 5.4e-05 | 9.7e-05 | 0 |
| 0.05 to 0.1 | 8376 | 4.0e-06 | 5.5e-05 | 1.1e-04 | 0 |
| 0.1 to 0.3 | 31483 | 5.5e-06 | 9.3e-05 | 3.7e-04 | 0 |
| 0.3 to 99 | 182280 | 7.2e-06 | 5.3e-05 | 2.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.4e-07, 2.7e-05, 1.2e-03; after the root step 1.4e-17, 1.1e-16, 1.6e-12.

G1, conditioned points that differ (all seeds): vertex 57583 chart 110 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 232 smallest gap 8.4e-01; vertex 11393 chart 16 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 189 smallest gap 2.0e-01; vertex 35656 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 45 smallest gap 6.9e-01; vertex 50664 chart 83 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 4.3e-01; vertex 42098 chart 61 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.8e-01; vertex 33074 chart 122 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.5e-01; vertex 37844 chart 12 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.8e-01; vertex 57099 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.2e-01; vertex 31298 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 108 smallest gap 3.7e-01; vertex 29017 chart 26 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.5e-01; vertex 9162 chart 55 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 4.2e-01; vertex 84007 chart 39 settled 0 fails (iii) exact 33 GPU 34 CPU 33 time 71 smallest gap 2.6e-01; vertex 22217 chart 61 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.3e-02; vertex 28282 chart 12 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.7e-01; vertex 77794 chart 73 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.3e-01; vertex 81111 chart 59 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 3.2e-01; vertex 35550 chart 5 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.5e-01; vertex 1663 chart 39 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 117 smallest gap 1.3e-01; vertex 3048 chart 59 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.6e-01; vertex 13882 chart 44 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 4.7e-01; vertex 65373 chart 26 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.8e-01; vertex 35656 chart 30 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 45 smallest gap 6.9e-01; vertex 46758 chart 65 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.6e-01; vertex 33074 chart 122 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.5e-01; vertex 53930 chart 14 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 4.1e-01; vertex 60737 chart 30 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 32 time 182 smallest gap 6.9e-01; vertex 61933 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.4e-01; vertex 53093 chart 29 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.1e-01; vertex 37911 chart 22 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 72 smallest gap 3.0e-01; vertex 72611 chart 18 settled 0 fails (iii, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 2.7e-01.

## Places

Sheets 4. Punctures: drop 22, collision 0, w_meets 6, total 28. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -3.65187+0i: [2, 1, 1]; y = -2.55758+0i: [2, 1, 1]; y = -1.48136+0i: [2, 1, 1]; y = -1.32317+0i: [2, 1, 1]; y = -0.767449+0.0187078i: [2, 1, 1]; y = -0.767449-0.0187078i: [2, 1, 1]; y = -0.106039+0.110386i: [2, 1, 1]; y = -0.106039-0.110386i: [2, 1, 1]; y = 1.36131+0.981885i: [2, 1, 1]; y = 1.36131-0.981885i: [2, 1, 1]; y = 0.856126+1.30734i: [2, 1, 1]; y = 0.856126-1.30734i: [2, 1, 1]; y = -0.5+0.866025i: [4]; y = -0.5-0.866025i: [4]; y = -2+0i: [3, 1]; y = -0.5+0i: [2, 1, 1].

Shortest distinct translation lengths: 3.02376, 3.11508, 3.67750, 3.93795, 4.21639, 4.33609, 4.46150, 4.49670, 4.79977, 4.86578, 5.12846, 5.18080, 5.25850, 5.37536, 5.49871, 5.56445, 5.57449, 5.58556, 5.68743, 5.71649.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1818624 | 799056efbd6bbf2e |
| data/chart_map.png | 34315 | c677878984a67537 |
| data/chart_meta.json | 62136 | 231fa787ba4f8462 |
| data/conformal_data.js | 47749 | 4a60e04c6ca733ea |
| data/curve_data.js | 2448 | e960ebe7f1b74bf8 |

Total 2.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 16, mono 1, metric 111, group 507, charts 19, page 1, browser 213, gate 102, gate31 100, gate35 113, gate41 112, gate42 111, gate43 108, gate-dyn 53. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Map = s o f, f the map of the representative B1-p0035, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['6*x*y**4 + 12*x*y**3 + 12*x*y**2 + 6*x*y', '-9*x*y**3 - 18*x*y**2 - 9*x*y', '4*x*y**4 + 8*x*y**3 + 12*x*y**2 + 8*x*y + 4*x + 6*y**4 + 6*y**3 - 6*y - 6', '-6*x*y**4 - 12*x*y**3 - 12*x*y**2 - 6*x*y']; labels representative -> member: {"0": 0, "1": 1, "2": 4, "3": 2, "4": 3}. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.302184, 0.523398 of the disc, score 0.5450, 9 visible regions; 16 of 97 candidates admissible.

Puncture kinds: 20 honest, 2 with good reduction (D4, D5).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9307, disc off centre 0.9135, dynamical plane start 0.9996, off centre 0.8346; before: agreement: disc start 0.9307, disc off centre 0.9135, dynamical plane start 1.0000, off centre 0.8346.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 799056efbd6bbf2e, data/chart_map.png c677878984a67537, data/chart_meta.json 231fa787ba4f8462, data/conformal_data.js 4a60e04c6ca733ea, data/curve_data.js e960ebe7f1b74bf8. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, branch atlas-verify-pages, commit 0e46822d3, `runs/2026-12-22-verify-pages/` (DEFINITION.md, L_result.md, w_b1-t019.log); seeds 219, 217, 218. Whole area, 6700 points, clear-cut under moves of 1e-5: 123 of 5613 wrong (21.9 per 1000). Close to punctures (10^-1.5 to 10^-5 away, moves of 1e-9): 100 of 399. The registered level is 1 per 1000.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 350 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 156 of 5650 | 10 of 5624 | 69 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 69 of 1760 | 21 of 1755 | 18 | 1 |
| near punctures, 500 points, neighbours at 1e-9 | 155 of 454 | 65 of 399 | 60 | 1 |

Level, whole area at most 1 per 1000: **FAILED** (1.78). Log: `runs/2026-12-21-hyp-pages/diag/a57/x_b1-t019.log`. Causes of the two newly wrong points: index 780 of the second sample, rounding of the graphics card (`diag/a53/newly_wrong_780.log`: live shows 3 colours within 1e-8); index 2110 near a puncture, the curve step of the shader stops early (`diag/a53/pass_t019.log`).

Tests on the repaired page: V1 errors 0; V2 0.9335, 0.9180, 0.9996, 0.8346 (level 0.9: **FAILED**, live the same view); V3 largest relative F 1.0e-16; V4 largest difference 8.9e-16; GD settled points that differ 0 of 892, 0 of 2006, 0 of 281. Close-up test at all 28 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 1.6e-04, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 110 s instead of 60 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 66 s, before 49 s; one picture while moving: 152 ms, before 128 ms. Level at most 10 % longer: **FAILED**.

Right-hand picture (Amendment 57, `runs/2026-12-21-hyp-pages/diag/a37/right57_b1-t019.log`): 360 pixels; false captures 29 (live 163), level 0: **FAILED**; wrong period 0 (live 22); undecided with an exact answer 5 (live 15); newly right 171, newly wrong 6 (cause: the page before the repair gave the colour of the marked cycle at the first contact, there rightly, close to punctures often falsely; the repaired page waits for a second sign, which rounding hides at these points).

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.00016 at single points there.", now: "and by up to 0.00037 at single points of the surface (88235 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 88235 over 1e-3, largest 3.7e-04; close-up at the special places 0.00016.
- A stray mark "!--old-->" in the details is gone.
- "the graphics card rounds differently" is now "the picture rounds differently": it was seen in a browser without a graphics card.
