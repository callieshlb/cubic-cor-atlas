# A1-t025: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0069 of A1-p0069, A1-p0091, A1-p0112, stratum A1, tau [0, 3, 4, 3, 5, 0]. x: position of vertex 3 (frame of A1-p0069: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-t025.json --h 0.06`; builder commit 4453b2dfd + uncommitted changes; spec sha256 59efcdb3c66aac52. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 14655, E 43971, F 29314, chi -2, bad edges 0, components 1, links ok True; final mesh: V 29525, E 88581, F 59054, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 26 of 26 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 4, 'w_meets': 9, 'total': 24}; spec {'drop': 11, 'collision': 4, 'w_meets': 9, 'total': 24} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 4.92e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.66e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.90e-36; 6 vertex cycles, error 1.95e-34 | yes |
| U4 | < 1e-8; 0; -2 | area difference 8.88e-11; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1501 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8146, median 4.4e-06, max 1.7e-04, over 1e-3: 0; x: n 8146, median 5.2e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 80613, median 4.4e-06, max 1.8e-04; x: n 80613, median 5.1e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 3.3e-05, 1.3e-04; max x 6.9e-05, 1.3e-04, 2.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8315; holes 0; 45 charts | yes |
| P1 | < 1e-30 | closing errors 1.8e-80, 1.59e-80, 6.2e-82, 3.75e-81, 7.1e-82; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9967, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1786 of 1788 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.2e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 607758 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 1 | yes |
| G1 seed 31 | 0 (seed 31) | 2 of 1964 conditioned points differ, 36 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1942 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 1 of 1963 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1943 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 1 of 1960 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1919 settled points differ (in double: 1); conditioned (G1) points left out: 29; G1 on this seed: 3 of 1948 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1925; G1s: 0 of 1933; left out: 21; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1938; G1s: 0 of 1946; left out: 26; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1937; G1s: 0 of 1946; left out: 29; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 4 of 4 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 5804, G1: 4 of 5876 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 10480 | 6.1e-06 | 8.9e-01 | 9.8e-01 | 241 |
| 0.02 to 0.05 | 5638 | 7.2e-06 | 6.3e-05 | 1.4e-04 | 0 |
| 0.05 to 0.1 | 8484 | 8.0e-06 | 1.5e-04 | 4.6e-04 | 0 |
| 0.1 to 0.3 | 35941 | 6.9e-06 | 1.6e-04 | 5.3e-04 | 0 |
| 0.3 to 99 | 19984 | 8.3e-06 | 6.6e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-06, 2.2e-04, 6.9e-02; after the root step 2.0e-17, 9.5e-17, 2.0e-16.

G1, conditioned points that differ (all seeds): vertex 7405 chart 4 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 124 smallest gap 1.0e+00; vertex 10248 chart 44 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 44 smallest gap 1.0e+00; vertex 1589 chart 6 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 331 smallest gap 1.0e+00; vertex 10248 chart 44 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 44 smallest gap 1.0e+00; vertex 23077 chart 22 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 331 smallest gap 1.0e+00; vertex 15136 chart 8 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 290 smallest gap 1.0e+00; vertex 329 chart 6 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 202 smallest gap 1.0e+00; vertex 28271 chart 31 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 256 smallest gap 1.0e+00; vertex 4775 chart 44 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 300 smallest gap 1.0e+00.

## Places

Sheets 3. Punctures: drop 11, collision 4, w_meets 9, total 24. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -0.739434+0i: [2, 1]; y = 0.714253+0.162588i: [2, 1]; y = 0.714253-0.162588i: [2, 1]; y = 0.741727+1.08529i: [2, 1]; y = 0.741727-1.08529i: [2, 1]; y = 2.5804+2.98312i: [2, 1]; y = 2.5804-2.98312i: [2, 1].

Shortest distinct translation lengths: 2.26583, 2.54725, 3.15798, 3.22500, 3.54848, 4.16502, 4.27517, 4.29288, 4.31400, 4.36902, 4.53165, 4.86912, 4.91551, 4.95980, 5.09450, 5.19027, 5.54460, 5.61289, 5.65444, 5.74020.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 552960 | ef1d755880741f0b |
| data/chart_map.png | 18536 | 1a82442fca094539 |
| data/chart_meta.json | 16429 | 5e7c929643f46557 |
| data/conformal_data.js | 18600 | 66faba8197fac4be |
| data/curve_data.js | 2353 | 6d3ead4a5ce294d6 |
| data/display.js | 1120 | f81d6496ff140d07 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 14, group 15, charts 7, page 1, browser 112, gate 70, gate31 69, gate35 66, gate41 67, gate42 67, gate43 68, gate-dyn 32. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs-2/scripts/gen_specs.py (copy of the atlas-hyp-specs method). x = x3, y = x4 of the source record. Genus 2 from the genus sweep (2d131385bbfaceafbe85481d016cab474056a206:runs/2026-12-09-cubic-cor-atlas/batch_p5/A1/out/A1-t025.json components[0], routes F:A=2, F:B=2, G:A=2, G:B=2 (G = F)); not in the CONFIRMED row of verify/VERDICT.md; route E of this run recomputes it (Riemann-Hurwitz). Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17); its cycles without a marked critical vertex: [[3]], so no marked cycle is forced to attract.

## Second formula near touching sheets (REGISTRATION.md, Amendments 16, 17)

In 6 of 45 charts the page stores (q, y) instead of (x, y): x = y*(q + 1). Largest error of the map in these charts at all mesh vertices, against 420-bit values: 1.7e-04. Extra seed 44: 0 of 1935 settled points wrong. Seam and close-up tests: diag/seam_A1-t025.log, diag/touch_A1-t025_51.log, _52.log. Values before the change: raw/A1-t025/before*.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.201972, -0.405638 of the disc, score 0.6281, 4 visible regions; 11 of 97 candidates admissible.

Puncture kinds: 11 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9967, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.9996; before: agreement: disc start 0.9967, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 82f49936151a5070, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin ef1d755880741f0b, data/chart_map.png 1a82442fca094539, data/chart_meta.json 5e7c929643f46557, data/conformal_data.js 66faba8197fac4be, data/curve_data.js 6d3ead4a5ce294d6. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Repair, 2026-12-22 (capture rule with a hold)

When an orbit comes within the radius of a marked cycle, the capture is accepted only if it stays inside at every round until its distance is below 1/(4c)^(1/(m-1)) (c, m: leading term of one round); if it leaves, the search goes on. The radius is an estimate, not proved. Changed files: index.html, js/cubic_core.js, js/dynpane.js.

After the repair, settled points of seeds 41, 42, 43: 3 of 5804 wrong; wrong colour 0, wrong period 0, undecided although captured 0, undecided although a cycle of period up to 24 attracts 3. Second count, other code, seeds 61, 62, 63: 3 of 5863; 0, 0, 0, 3. The page before the repair at the same points as the first count: 3 wrong; right now where wrong before 0, the reverse 0. All judged with exact maps in 2000 bits.

Largest error of the picture close to the 24 special places: 8.1e-05 (level 1e-3). Agreement of graphics card and processor in the four views: 0.9967, 0.9989, 1.0000, 0.9996.

G1, G1s and G1t above were measured before the repair; G1t used a reference with the same fault.

At these points the repair changes no colour. The page also said 3 before, but not the same three: the two counted as false captures are captured, only later than step 600, and two undecided points were not counted. All tests of the picture were made in a test browser that draws in software; a visitor's graphics card may round differently, so single very sensitive points can have another colour there. No point is newly wrong. Counts by point: runs/2026-12-22-hyp-batch-r/ruleH/count/diag/old_mask_A1-t025.log.

## Count of the left picture before the repair below, 2026-12-22 (RAW)

Page checker, own code, `runs/2026-12-22-verify-pages/L_result.md` on branch atlas-verify-pages, commit c803ced9b; seed 209, 6700 points on the whole area, clear-cut under moves of 1e-5: 33 of 6637 wrong (5.0 per 1000): 28 shown as undecided although a cycle attracts or captures them, 5 with a wrong period. The registered level is 1 per 1000.

Comparison of the definitions (atlas-hyp-pages 1cf7edf64, `runs/2026-12-21-hyp-pages/diag/a53/`, points of A1-t012, A1-t013, A1-t033): 148 of 157 wrong points were left out by the older count of settled points, 121 of them only because the answer changes between 600 and 6000 steps. At 18 of the 157 points two programs read different colours on the live page; explained: they draw in windows of different size, which rounds differently in single precision (atlas-verify-pages 825fcd7a0, two_readings.log). In the second setting: A1-t012 64, A1-t013 55, A1-t033 40 wrong; A1-t016 and A1-t025 not read there.

Note, 2026-12-22 14:55 UTC: the newest count of the left picture left out 28 of the 6700 points as "no answer". The page checker found that its program works with 2000 bits, too few for the longest orbits of strongly expanding maps; those points are being judged again with 8000 bits. The numbers of wrong and of clear-cut points can only rise.

## Repair, 2026-12-22 (page program only; charts, map and start view unchanged; RAW)

Changed files: index.html, js/cubic_core.js, js/curve_core.js, js/dynpane.js (`builder/common_rules.py PAGEDIR SPEC H`, atlas-hyp-pages 0a78ab5ba: root step limit 1e-4, rule H, merged cycle rule).

- A capture is accepted only inside a radius where one round contracts; the radius is an estimate, tested, not proved. A contact that is never confirmed stays undecided.
- An undecided orbit gets a colour only if Newton's method finds an attracting cycle of period up to 24 with |m| < 0.9999; an estimate as well.

Wrong of clear-cut points, DEFINITION.md of atlas-verify-pages (captures up to step 3000 count):

| sample | before | after | no exact answer | newly wrong |
|---|---|---|---|---|
| whole area, 6700 points, neighbours at 1e-5 | 52 of 6681 | 16 of 6681 | 4 | 0 |
| whole area, 2000 points, neighbours at 1e-9 | 19 of 1996 | 5 of 1996 | 0 | 0 |
| near punctures, 500 points, neighbours at 1e-9 | 11 of 499 | 0 of 499 | 1 | 0 |

Level, whole area at most 1 per 1000: **FAILED** (2.39). Log: `runs/2026-12-21-hyp-pages/diag/a53/count_final/lc_a1-t025.log`.

Tests on the repaired page: V1 errors 0; V2 0.9967, 0.9989, 1.0000, 0.9996; V3 largest relative F 1.5e-16; V4 largest difference 1.2e-15; GD settled points that differ 0 of 2025, 0 of 2025, 0 of 2025. Close-up test at all 24 special places (`diag/touch_sp_PAGE_SEED.log`), 200 points each, seeds 51 and 53: largest error of the map 7.2e-05, limit 1e-3. An earlier run used an incomplete list of places; these values are from the repeat at all of them. The final picture takes about 60 s instead of 73 s in a test browser without a graphics card; not measured on a graphics card. The first, coarse picture: 49 s, before 68 s; one picture while moving: 72 ms, before 69 ms. Level at most 10 % longer: met.

Right-hand picture (Amendment 57, `runs/2026-12-21-hyp-pages/diag/a37/right57_a1-t025.log`): 360 pixels; false captures 0 (live 0), level 0: **met**; wrong period 0 (live 24); undecided with an exact answer 2 (live 0); newly right 24, newly wrong 2 (cause: rounding of the graphics card: the processor finds the fixed point there).

Surface (same data files before and after the repair): checked by a session that did not build it, atlas-verify-census-2 7ca7f3ef, `runs/2026-12-22-verify-surfaces/result.md`: side pairings, equation, boundary, markers, ring test of holomorphy: pass. The charts with the second formula were read as the page reads them.

G1, G1s and G1t above were measured before the repair.

## Text corrections, 2026-12-23 (RAW)

Only the text of index.html changed; program and data are the same.

- Largest error of the stored surface, before: "and by up to 0.000072 at single points there.", now: "and by up to 0.00053 at single points of the surface (29525 points tested).". whole.py with the step limit of the page (STEP2=1e-8), all mesh vertices, coefficients and marked points: 0 of 29525 over 1e-3, largest 5.3e-04; close-up at the special places 0.000072.
- A stray mark "!--old-->" in the details is gone.
