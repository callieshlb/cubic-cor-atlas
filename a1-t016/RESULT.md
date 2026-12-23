# A1-t016: page for the genus 4 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0040 of A1-p0037, A1-p0040, A1-p0051, A1-p0052, stratum A1, tau [0, 3, 4, 1, 1]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0037: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-t016.json --h 0.06`; builder commit 4453b2dfd + uncommitted changes; spec sha256 e2d959c19f9b4745. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 28447, E 85359, F 56906, chi -6, bad edges 0, components 1, links ok True; final mesh: V 62851, E 188571, F 125714, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 54 of 54 candidates equal | yes |
| M4 | equal where given | computed {'drop': 19, 'collision': 0, 'w_meets': 29, 'total': 48}; spec {'drop': 19, 'collision': 0, 'w_meets': 29, 'total': 48} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 3.12e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.84e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.13e-36; 13 vertex cycles, error 3.52e-35 | yes |
| U4 | < 1e-8; 0; -6 | area difference -2.13e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2240 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7985, median 3.7e-06, max 4.8e-05, over 1e-3: 0; x: n 7985, median 4.0e-06, max 8.9e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 166505, median 3.7e-06, max 6.5e-05; x: n 166505, median 4.0e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 2.2e-05, 3.0e-05; max x 1.5e-05, 2.3e-05, 4.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8521; holes 0; 167 charts | yes |
| P1 | < 1e-30 | closing errors 5.57e-81, 9.13e-80, 1.23e-79, 2.55e-79, 4.18e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9884, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1689 of 1689 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1712 of 1715 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.2e-02, over 1e-4: 0.44 %, over 1e-3: 0.11 %; cycle used for captures: max 2.2e-02, over 1e-4: 0.39 %, over 1e-3: 0.11 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2185074 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1906 conditioned points differ, 94 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1905 conditioned points differ, 95 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1901 conditioned points differ, 99 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1873 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1886 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1879 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 1 of 1892 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1882 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 0 of 1902 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1881; G1s: 0 of 1891; left out: 25; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1885; G1s: 0 of 1891; left out: 20; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1887; G1s: 0 of 1889; left out: 14; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2009, 0 of 1680, 0 of 2022; conditioned 0 of 2009, 1 of 1688, 0 of 2022 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 6 of 6 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 5634, G1: 6 of 5712 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 15896 | 9.1e-06 | 3.8e-04 | 1.0e+00 | 4 |
| 0.02 to 0.05 | 11652 | 8.4e-06 | 9.3e-01 | 9.4e-01 | 340 |
| 0.05 to 0.1 | 14861 | 4.4e-06 | 9.0e-01 | 1.0e+00 | 225 |
| 0.1 to 0.3 | 58118 | 5.3e-06 | 2.4e-04 | 9.8e-01 | 346 |
| 0.3 to 99 | 65823 | 6.3e-06 | 5.8e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-07, 9.8e-06, 2.6e-02; after the root step 1.7e-17, 8.6e-17, 2.1e-16.

G1, conditioned points that differ (all seeds): vertex 61757 chart 44 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 40 smallest gap 6.5e-01; vertex 8942 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 22 smallest gap 1.1e-01; vertex 939 chart 165 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 70 smallest gap 6.7e-01; vertex 16409 chart 103 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 6.4e-01; vertex 8942 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 22 smallest gap 1.1e-01; vertex 40248 chart 53 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 38 smallest gap 6.2e-01; vertex 36038 chart 151 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 33 smallest gap 2.9e-01.

## Places

Sheets 3. Punctures: drop 19, collision 0, w_meets 29, total 48. 0/0 places: 5. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -5.5357+0i: [2, 1]; y = -0.784928+0i: [2, 1]; y = 0.634637+0i: [2, 1]; y = -0.110471+0.263557i: [2, 1]; y = -0.110471-0.263557i: [2, 1]; y = 0.815663+0.279934i: [2, 1]; y = 0.815663-0.279934i: [2, 1]; y = 0.600278+0.627002i: [2, 1]; y = 0.600278-0.627002i: [2, 1]; y = 1.03752+0.951178i: [2, 1]; y = 1.03752-0.951178i: [2, 1].

Shortest distinct translation lengths: 3.14474, 3.50802, 3.67525, 3.81209, 4.06019, 4.06250, 4.09886, 4.13500, 4.27129, 4.35639, 4.46012, 4.58539, 4.81364, 4.94655, 5.14420, 5.24656, 5.26604, 5.31062, 5.41972, 5.47276.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2052096 | 3180eda01e2444da |
| data/chart_map.png | 33805 | 5551274de630916c |
| data/chart_meta.json | 59581 | f47c984b91cc0715 |
| data/conformal_data.js | 37783 | c90d1fbb2e3871d0 |
| data/curve_data.js | 6399 | 4a9d143354f3c32c |

Total 2.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 27, mono 2, metric 71, group 173, charts 18, page 1, browser 188, gate 102, gate31 101, gate35 99, gate41 96, gate42 95, gate43 100, gate-dyn 53. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Map = s o f, f the map of the representative A1-p0037, s = (a*z + b)/(c*z + d) with [a, b, c, d] = ['x*y**4 - 2*x*y**3 + x*y**2 + 2*y**4 - 3*y**3 + y', '-x*y**5 + 2*x*y**4 - 2*y**5 + 3*y**4', 'x*y**3 - 2*x*y**2 + x*y + 2*y**3 - 3*y**2 + 1', '-x*y**4 + 2*x*y**3 - x*y**2 - 2*y**4 + 3*y**3 - y']; labels representative -> member: {"0": 1, "1": 2, "2": 0, "3": 4, "4": 3}.

## Second formula near touching sheets (REGISTRATION.md, Amendments 16, 17)

In 21 of 167 charts the page stores (q, y) instead of (x, y): x = 1/(y*(q*y**2 + 2*y - 1)); x = q*(y - 1)**2 + y - 2. Largest error of the map in these charts at all mesh vertices, against 420-bit values: 3.1e-04. Extra seed 44: 0 of 1881 settled points wrong. Seam and close-up tests: diag/seam_A1-t016.log, diag/touch_A1-t016_51.log, _52.log. Values before the change: raw/A1-t016/before*.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.390903, -0.677064 of the disc, score 0.3961, 8 visible regions; 15 of 97 candidates admissible.

Puncture kinds: 18 honest, 1 with good reduction (D19).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9884, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9884, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 82f49936151a5070, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 3180eda01e2444da, data/chart_map.png 5551274de630916c, data/chart_meta.json f47c984b91cc0715, data/conformal_data.js c90d1fbb2e3871d0, data/curve_data.js 4a9d143354f3c32c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair, 2026-12-22 (capture rule with a hold)

When an orbit comes within the radius of a marked cycle, the capture is accepted only if it stays inside at every round until its distance is below 1/(4c)^(1/(m-1)) (c, m: leading term of one round); if it leaves, the search goes on. The radius is an estimate, not proved. Changed files: index.html, js/cubic_core.js, js/dynpane.js.

After the repair, settled points of seeds 41, 42, 43: 1 of 5641 wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 1. Second count, other code, seeds 61, 62, 63: 1 of 5536; 0, 0, 0, 1. The page before the repair at the same points as the first count: 5 wrong; right now where wrong before 4, the reverse 0. All judged with exact maps in 2000 bits.

Largest error of the picture close to the 48 special places: 1.6e-04 (level 1e-3). Agreement of graphics card and processor in the four views: 0.9884, 0.9911, 1.0000, 1.0000.

G1, G1s and G1t above were measured before the repair; G1t used a reference with the same fault.

The page said 3 of 5634 here before the repair: an undecided point was not counted, and one more wrong point has a settled colour only under the new rule. All tests of the picture were made in a test browser that draws in software; a visitor's graphics card may round differently, so single very sensitive points can have another colour there. No point is newly wrong. Counts by point: runs/2026-12-22-hyp-batch-r/ruleH/count/diag/old_mask_A1-t016.log.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, `runs/2026-12-22-verify-pages/L_result.md` on branch atlas-verify-pages, commit c803ced9b; seed 209, 6700 points on the whole area, clear-cut under moves of 1e-5: 32 of 6355 wrong (5.0 per 1000): 27 shown as undecided although a cycle attracts or captures them, 3 with a wrong period, 2 with another marked colour than the exact one. The registered level is 1 per 1000.

Comparison of the definitions (atlas-hyp-pages 1cf7edf64, `runs/2026-12-21-hyp-pages/diag/a53/`, points of A1-t012, A1-t013, A1-t033): 148 of 157 wrong points were left out by the older count of settled points, 121 of them only because the answer changes between 600 and 6000 steps. At 18 of the 157 points two programs read different colours on the live page; explained: they draw in windows of different size, which rounds differently in single precision (atlas-verify-pages 825fcd7a0, two_readings.log). In the second setting: A1-t012 64, A1-t013 55, A1-t033 40 wrong; A1-t016 and A1-t025 not read there.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 5 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair of the left picture, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR none H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule). It replaces the program of the repair above ("capture rule with a hold").

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count; level 1 per 1000 for the whole area, none for the others):

| sample | builder, seeds 309, 307, 308: before | after | page checker, seeds 209, 207, 208: before | after |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 46 | 5 of 6349 | 32 | 2 of 6356 |
| whole area, 2000 points, neighbours at 1e-9 (called start view in the logs) | 16 | 6 of 1988 | 21 | 6 of 1983 |
| near punctures, 500 points, neighbours at 1e-9 | 9 | 6 of 500 | 9 | 7 of 500 |

Newly wrong 0 in all six samples. Without an exact answer, whole area: 1 and 2 points, shown as undecided, not counted. Both counts use the counting program of the page checker (atlas-verify-pages 8bddf5a70 and later) with different points; so they are not independent of each other in the judge. Logs: `runs/2026-12-21-hyp-pages/diag/a53/count_final/lc_a1-t016.log`; atlas-verify-pages e76544f4d, `x_a1-t016.log`.

Tests on the repaired page: V1 errors 0; V2 0.9884, 0.9911, 1.0000, 1.0000; V3 largest relative F 1.2e-16; V4 largest difference 6.7e-16; GD settled points that differ 0 of 2009, 0 of 1680, 0 of 2022. Close-up test at all 48 special places, 200 points each, seeds 51 and 53: largest error of the map 6.6e-5, limit 1e-3 (`diag/touch_sp_A1-t016_51.log`, `_53.log`). The final picture takes about 66 s instead of 102 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 56 s, before 98 s; one picture while moving: 111 ms, before 105 ms. Level at most 10 % longer: met.

Right-hand picture (Amendments 55 and 56, `runs/2026-12-21-hyp-pages/diag/a37/a56_reading3*.log`; seeds 261, 262, 264, 271 to 276, 191): 840 pixels at 31 maps near punctures and 4 others; false captures 1, live page 1, the same pixel; level 0: **FAILED**. The first readings (14 of 288, 10 of 480) were wrong: at the maps next to the puncture near (0.131, 0.718) the reference was on the wrong sheet or not on the curve. No repair of the right-hand picture near punctures is in this page.

Near punctures, left picture: at 33 of the 500 points of the builder's sample the marked points of the judge differ from those of the page by more than 1e-6, so that number is less certain; on the whole area at none.
Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass, after the charts with the second formula were read as the page reads them.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.000066 at single points there.", now: "and by up to 0.0011 at single points of the surface (over 0.001 at 2 of 62851 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 2 of 62851 over 1e-3, largest 1.1e-03; close-up at the special places 0.000066.
- A stray mark "!--old-->" in the details is gone.
