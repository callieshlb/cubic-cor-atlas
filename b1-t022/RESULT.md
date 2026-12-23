# B1-t022: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0040 of B1-p0038, B1-p0040, B1-p0043, stratum B1, tau [2, 3, 0, 4, 0]. x: T2 of the B1 record: position of vertex 3 of the representative B1-p0038 (critical points at 0 and 1, free critical point at infinity). y: T1 of the B1 record.

Command: `python3 builder/build.py specs/B1-t022.json --h 0.06`; builder commit 31f67bf3e; spec sha256 71f7ba0b01976e1a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9700, E 29106, F 19404, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26431, E 79299, F 52866, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 23 of 23 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 2, 'w_meets': 5, 'total': 25}; spec gives none | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 3.78e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.39e-13; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.04e-37; 6 vertex cycles, error 3.02e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0745 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8358, median 4.1e-06, max 5.2e-05, over 1e-3: 0; x: n 8358, median 5.4e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 73529, median 4.2e-06, max 7.5e-05; x: n 73529, median 5.4e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.3e-05, 1.6e-05; max x 4.9e-05, 5.8e-05, 8.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8320; holes 0; 38 charts | yes |
| P1 | < 1e-30 | closing errors 9.33e-82, 4.23e-81, 3.7e-81, 3.82e-81, 1.75e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9451, disc off centre 0.9429, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1560 of 1567 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1522 of 1530 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.2e-02, over 1e-4: 1.50 %, over 1e-3: 0.44 %; cycle used for captures: max 4.7e-02, over 1e-4: 1.44 %, over 1e-3: 0.44 % | yes |
| V3 | < 1e-12 | largest relative F 2.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 519527 bytes | yes |
| G1 | 0 (seed 32) | 9 of 1612 conditioned points differ, 388 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1605 conditioned points differ, 395 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 12 of 1594 conditioned points differ, 406 unconditioned; page data read in double: 7 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1566 settled points differ (in double: 0); conditioned (G1) points left out: 53; G1 on this seed: 9 of 1619 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1547 settled points differ (in double: 0); conditioned (G1) points left out: 49; G1 on this seed: 7 of 1596 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1535 settled points differ (in double: 0); conditioned (G1) points left out: 54; G1 on this seed: 6 of 1589 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1559; G1s: 0 of 1571; left out: 53; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1559; G1s: 1 of 1579; left out: 46; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1531; G1s: 0 of 1552; left out: 63; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 573, 0 of 2015, 0 of 1914; conditioned 3 of 586, 0 of 2015, 0 of 1923 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6937 | 5.9e-06 | 4.8e-05 | 7.2e-05 | 0 |
| 0.02 to 0.05 | 4668 | 5.3e-06 | 5.4e-05 | 1.6e-04 | 0 |
| 0.05 to 0.1 | 6903 | 7.3e-06 | 6.2e-05 | 2.4e-04 | 0 |
| 0.1 to 0.3 | 33838 | 8.4e-06 | 9.1e-05 | 4.7e-04 | 0 |
| 0.3 to 99 | 21102 | 8.4e-06 | 6.1e-05 | 3.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.0e-06, 1.5e-03, 2.6e-01; after the root step 2.8e-17, 1.2e-16, 1.9e-14.

G1, conditioned points that differ (all seeds): vertex 2147 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 2.6e-01; vertex 1176 chart 34 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 129 smallest gap 2.7e-01; vertex 22589 chart 28 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 254 smallest gap 1.7e-01; vertex 13692 chart 22 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 169 smallest gap 1.1e-01; vertex 4340 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 9.6e-01; vertex 10059 chart 6 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.8e-01; vertex 17584 chart 7 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 308 smallest gap 1.2e-01; vertex 10918 chart 14 settled 0 fails (iii, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 1.7e-01; vertex 14830 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 8.8e-01; vertex 2041 chart 26 settled 0 fails (v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.3e-01; vertex 1542 chart 36 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 142 smallest gap 1.0e-01; vertex 1472 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 388 smallest gap 1.1e-01; vertex 15374 chart 25 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 1.1e-01; vertex 160 chart 26 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.5e-01; vertex 88 chart 9 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 9.6e-01; vertex 3646 chart 26 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 33 time 107 smallest gap 9.5e-01; vertex 2780 chart 5 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 132 smallest gap 1.3e-01; vertex 2147 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 2.6e-01; vertex 25229 chart 1 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 62 smallest gap 9.2e-01; vertex 16091 chart 29 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 9.0e-01; vertex 10918 chart 14 settled 0 fails (iii, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 1.7e-01; vertex 2041 chart 26 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 9.3e-01; vertex 12413 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 44 smallest gap 9.5e-01; vertex 22480 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 78 smallest gap 1.0e+00; vertex 18314 chart 22 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 1.3e-01; vertex 24227 chart 7 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.5e-02; vertex 25147 chart 20 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 97 smallest gap 9.5e-01; vertex 21456 chart 18 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 353 smallest gap 1.0e+00; vertex 18314 chart 22 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 1.3e-01; vertex 15778 chart 22 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 9.5e-02; vertex 2147 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 2.6e-01; vertex 17736 chart 14 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 255 smallest gap 1.3e-01; vertex 3646 chart 26 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 33 time 107 smallest gap 9.5e-01; vertex 2780 chart 5 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 132 smallest gap 1.3e-01; vertex 17726 chart 3 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 85 smallest gap 9.8e-01; vertex 20050 chart 26 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 152 smallest gap 9.5e-01; vertex 23389 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 9.6e-01; vertex 24227 chart 7 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.5e-02; vertex 17548 chart 35 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 3.0e-01; vertex 12196 chart 32 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 144 smallest gap 9.7e-01; vertex 13846 chart 13 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 8.7e-01; vertex 12413 chart 18 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 44 smallest gap 9.5e-01; vertex 25147 chart 20 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 97 smallest gap 9.5e-01; vertex 805 chart 3 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 9.7e-01; vertex 19272 chart 18 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 9.6e-01; vertex 88 chart 9 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 71 smallest gap 9.6e-01; vertex 13846 chart 13 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 8.7e-01; vertex 4327 chart 32 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 82 smallest gap 9.6e-01; vertex 22789 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 77 smallest gap 9.7e-01; vertex 23389 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 51 smallest gap 9.6e-01.

## Places

Sheets 2. Punctures: drop 18, collision 2, w_meets 5, total 25. 0/0 places: 0. Cycle types over the branch candidates that are not trivial: y = -2+0i: [2]; y = -0.335968+0.26765i: [2]; y = -0.335968-0.26765i: [2]; y = 0.773468+0.869873i: [2]; y = 0.773468-0.869873i: [2]; y = inf: [2].

Shortest distinct translation lengths: 2.49921, 2.63618, 2.94669, 2.97140, 3.05970, 3.24294, 3.69617, 3.84365, 4.18176, 4.82864, 4.97104, 4.99842, 5.09249, 5.27235, 5.30159, 5.35181, 5.43691, 5.62205, 5.65682, 5.75063.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 466944 | 0fb85d9a19b2056d |
| data/chart_map.png | 16733 | fd974d669985e4da |
| data/chart_meta.json | 15273 | 3e45c3a07cddde4e |
| data/conformal_data.js | 18158 | 64e07939094d1da5 |
| data/curve_data.js | 2419 | 75aec64e0cdad93c |

Total 0.5 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 22, group 12, charts 5, page 1, browser 191, gate 86, gate31 85, gate35 83, gate41 82, gate42 78, gate43 81, gate-dyn 46. Peak memory of one process 2.0 GB.

Notes from the spec: map = s o f, f the map of B1-p0038, s = double transposition (1, 3, 2, 4) of its image points; new vertex i = old vertex [1, 0, 4, 3, 2]

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.523398, -0.302184 of the disc, score 0.4031, 12 visible regions; 22 of 97 candidates admissible.

Puncture kinds: all 18 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9451, disc off centre 0.9429, dynamical plane start 0.9996, off centre 1.0000; before: agreement: disc start 0.9451, disc off centre 0.9429, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 0fb85d9a19b2056d, data/chart_map.png fd974d669985e4da, data/chart_meta.json 3e45c3a07cddde4e, data/conformal_data.js 64e07939094d1da5, data/curve_data.js 75aec64e0cdad93c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

65 of 4648 settled test points are wrong (13.98 per 1000; seeds 41 to 43; settled as in the release test): 59 show a marked colour without a certified capture by step 600, 1 shows another marked colour, 5 are undecided although attracted (period 1 or 3, multiplier 0.996 to 0.99988). 4 further points are certified later than step 600 with the colour shown and are not counted. The earlier 33 took a capture as real when the orbit stayed inside the radius for the next 20 returns, and left out undecided points. No file of the program is changed. All tests of the picture were made in a test browser that draws in software; a visitor's graphics card may round differently, so single very sensitive points can have another colour there. Data: runs/2026-12-22-hyp-batch-r/ruleH/count_old/diag/.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 221 of 5744 | 22 of 5737 | 27 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 77 of 1817 | 20 of 1816 | 4 | 1 |
| near punctures, 500 points, neighbours at 1e-9 | 128 of 483 | 39 of 448 | 36 | 1 |

Level, whole area at most 1 per 1000: **FAILED** (3.83). Log: `runs/2026-12-21-hyp-pages/diag/a57/x_b1-t022.log`. Causes of the two newly wrong points: index 1971 of the second sample, exact capture only at step 1544; index 2329 near a puncture, the exact orbit loses 89 bits before it stays at the marked cycle at step 192, 53 bits do not suffice, 100 do (`diag/a57/orbit_2329.log`).

Tests on the repaired page: V1 errors 0; V2 0.9451, 0.9435, 0.9996, 1.0000; V3 largest relative F 2.0e-16; V4 largest difference 1.2e-15; GD settled points that differ 0 of 573, 0 of 2015, 0 of 1914. Close-up test at all 25 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 2.4e-04, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 104 s instead of 62 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 65 s, before 51 s; one picture while moving: 118 ms, before 107 ms. Level at most 10 % longer: **FAILED**.

Right-hand picture (Amendment 57, `runs/2026-12-21-hyp-pages/diag/a37/right57_b1-t022.log`): 360 pixels; false captures 187 (live 258), level 0: **FAILED**; wrong period 0 (live 3); undecided with an exact answer 17 (live 20); newly right 54, newly wrong 2 (cause: rounding of the single-precision arithmetic of this picture).

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: the equation check as registered FAILED, all others pass. The equation check failed at 2 of 500 points (3.7e-3, level 1e-3), both where x is nearly zero; the nearest exact curve point is at most 7.7e-6 away. The page before has the same data.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.00024 at single points there.", now: "and by up to 0.00047 at single points of the surface (26431 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 26431 over 1e-3, largest 4.7e-04; close-up at the special places 0.00024.
- A stray mark "!--old-->" in the details is gone.
