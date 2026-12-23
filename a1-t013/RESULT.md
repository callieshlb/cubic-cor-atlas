# A1-t013: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1t seed 41**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0034 of A1-p0034, A1-p0044, A1-p0054, stratum A1, tau [0, 2, 3, 4, 0]. x: t, the parameter of g_t(z) = z^2((2t+3) - (t+2)z)/(tz+1), f = mu o g_t. y: x3, the position of vertex 3 (vertices 0, 1, 2 at 0, 1, infinity).

Command: `python3 builder/build.py specs/A1-t013.json --h 0.06 --half`; builder commit caf1ee381; spec sha256 10569bb3affd0ba4. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10198, E 30600, F 20400, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27794, E 83388, F 55592, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 27 of 27 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 13, 'total': 24}; spec gives none | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 4.37e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.55e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.94e-37; 7 vertex cycles, error 3.96e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 3.55e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2837 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8046, median 3.8e-06, max 1.3e-04, over 1e-3: 0; x: n 8046, median 4.0e-06, max 1.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 74995, median 3.8e-06, max 1.5e-04; x: n 74995, median 4.0e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.7e-05, 7.5e-05; max x 1.2e-05, 1.6e-05, 1.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8948; holes 0; 123 charts | yes |
| P1 | < 1e-30 | closing errors 1.28e-81, 1.4e-79, 2.23e-80, 8.97e-81, 5.27e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9967, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1787 of 1789 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1783 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1596258 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1973 conditioned points differ, 27 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1947 settled points differ (in double: 0); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1963 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1962 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 0 of 1968 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1962 settled points differ (in double: 2); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1974 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1959; G1s: 0 of 1963; left out: 14; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1945; G1s: 0 of 1951; left out: 14; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1955; G1s: 0 of 1957; left out: 10; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| SP-half | < 0.02 | length spectrum, page mesh against halved mesh: largest relative difference over the 20 shortest 8.11e-05 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; at most 1 in 1000 together if G1t is not 0 (Amendment 12) | 3 of 3 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1 and G1t together: 3 of 11768 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7002 | 5.9e-06 | 4.1e-05 | 5.5e-05 | 0 |
| 0.02 to 0.05 | 7197 | 4.6e-06 | 3.6e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 13612 | 3.7e-06 | 3.4e-05 | 3.4e-04 | 0 |
| 0.1 to 0.3 | 26993 | 5.5e-06 | 1.6e-04 | 4.1e-04 | 0 |
| 0.3 to 99 | 20116 | 8.8e-06 | 7.4e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.6e-07, 1.7e-05, 2.5e-04; after the root step 1.7e-17, 8.5e-17, 5.0e-14.

G1, conditioned points that differ (all seeds): vertex 14394 chart 67 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 131 smallest gap 1.0e+00; vertex 9772 chart 111 settled 0 fails (iv) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 14394 chart 67 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 131 smallest gap 1.0e+00; vertex 9772 chart 111 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 2. Punctures: drop 11, collision 0, w_meets 13, total 24. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0.75+0.661438i: [2]; y = 0.75-0.661438i: [2]; y = -0.915589+0i: [2]; y = 0.707794+0.212424i: [2]; y = 0.707794-0.212424i: [2]; y = inf: [2].

Shortest distinct translation lengths: 2.42238, 2.48680, 2.78745, 3.16291, 3.30435, 3.84923, 4.00873, 4.21283, 4.25451, 4.26428, 4.68083, 4.84475, 4.94329, 4.97361, 5.13564, 5.16721, 5.36739, 5.42052, 5.57490, 5.69952.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1511424 | ab5843bbad47a609 |
| data/chart_map.png | 25371 | a7f7e4908bfc9c95 |
| data/chart_meta.json | 40467 | a7b154d19e5e21a6 |
| data/conformal_data.js | 17500 | 4735996a7482c606 |
| data/curve_data.js | 1496 | 70c5c6ba3455b741 |

Total 1.6 MB (limit 10 MB). Seconds per stage: spec 0, cover 6, mono 1, metric 20, group 14, half-metric 45, half-group 37, charts 7, page 1, browser 112, gate 76, gate31 72, gate35 70, gate41 80, gate42 80, gate43 86, gate-dyn 43. Peak memory of one process 2.0 GB.

Notes from the spec: the free critical point has local degree 2

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.283407, 0.236810 of the disc, score 0.4717, 6 visible regions; 24 of 97 candidates admissible.

Puncture kinds: all 11 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9967, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9967, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin ab5843bbad47a609, data/chart_map.png a7f7e4908bfc9c95, data/chart_meta.json a7b154d19e5e21a6, data/conformal_data.js 4735996a7482c606, data/curve_data.js 70c5c6ba3455b741. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair, 2026-12-22 (capture rule with a hold)

When an orbit comes within the radius of a marked cycle, the capture is accepted only if it stays inside at every round until its distance is below 1/(4c)^(1/(m-1)) (c, m: leading term of one round); if it leaves, the search goes on. The radius is an estimate, not proved. Changed files: index.html, js/cubic_core.js, js/dynpane.js.

After the repair, settled points of seeds 41, 42, 43: 1 of 5871 wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 1. Second count, other code, seeds 61, 62, 63: 4 of 5860; 0, 0, 0, 4. The page before the repair at the same points as the first count: 1 wrong; right now where wrong before 0, the reverse 0. All judged with exact maps in 2000 bits.

Largest error of the picture close to the 24 special places: 7.8e-05 (level 1e-3). Agreement of graphics card and processor in the four views: 0.9967, 0.9967, 1.0000, 1.0000.

G1, G1s and G1t above were measured before the repair; G1t used a reference with the same fault.

At these points the repair changes no colour. The page said 3 before the repair: the two counted as false captures are captured, only later than step 600. All tests of the picture were made in a test browser that draws in software; a visitor's graphics card may round differently, so single very sensitive points can have another colour there. No point is newly wrong. Counts by point: runs/2026-12-22-hyp-batch-r/ruleH/count/diag/old_mask_A1-t013.log.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, `runs/2026-12-22-verify-pages/L_result.md` on branch atlas-verify-pages, commit c803ced9b; seed 209, 6700 points on the whole area, clear-cut under moves of 1e-5: 57 of 6613 wrong (8.6 per 1000): 49 shown as undecided although a cycle attracts or captures them, 8 with a wrong period. The registered level is 1 per 1000.

Comparison of the definitions (atlas-hyp-pages 1cf7edf64, `runs/2026-12-21-hyp-pages/diag/a53/`, points of A1-t012, A1-t013, A1-t033): 148 of 157 wrong points were left out by the older count of settled points, 121 of them only because the answer changes between 600 and 6000 steps. At 18 of the 157 points two programs read different colours on the live page; explained: they draw in windows of different size, which rounds differently in single precision (atlas-verify-pages 825fcd7a0, two_readings.log). In the second setting: A1-t012 64, A1-t013 55, A1-t033 40 wrong; A1-t016 and A1-t025 not read there.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 45 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 63 of 6670 | 24 of 6670 | 4 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 20 of 1998 | 7 of 1998 | 0 | 0 |
| near punctures, 500 points, neighbours at 1e-9 | 25 of 481 | 24 of 481 | 1 | 0 |

Level, whole area at most 1 per 1000: **FAILED** (3.60). Log: `runs/2026-12-21-hyp-pages/diag/a53/count_final/lc_a1-t013.log`.

Tests on the repaired page: V1 errors 0; V2 0.9967, 0.9967, 1.0000, 1.0000; V3 largest relative F 1.0e-16; V4 largest difference 9.2e-16; GD settled points that differ 0 of 2025, 0 of 2025, 0 of 2025. Close-up test at all 24 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 4.2e-05, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 54 s instead of 67 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 43 s, before 63 s; one picture while moving: 67 ms, before 65 ms. Level at most 10 % longer: met.

Right-hand picture (Amendment 57, `runs/2026-12-21-hyp-pages/diag/a37/right57_a1-t013_second.log`): 336 pixels; false captures 6 (live 6), level 0: **FAILED**; wrong period 0 (live 0); undecided with an exact answer 21 (live 21); newly right 0, newly wrong 0. One map left out: two sheets of the curve lie so close there that the exact map could not be assigned.

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.000042 at single points there.", now: "and by up to 0.00041 at single points of the surface (27794 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 27794 over 1e-3, largest 4.1e-04; close-up at the special places 0.000042.
- A stray mark "!--old-->" in the details is gone.
