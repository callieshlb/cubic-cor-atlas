# A2-t033: page for the genus 14 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The status line below is the builder's record from before the release (line added by the orchestrator at release).

Status: **HELD, STOP: failed G1t seed 42; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0071 of A2-p0071, stratum A2, tau [2, 3, 4, 4, 5, 5]. x: x = v: parameter of the pair (e, w) = (vertex 4, vertex 5) on the conic 2(X^2 + XY + Y^2) = 3(X + Y): e = 3(1+v)/(2(1+v+v^2)), w = v e (frame of A2-p0071: vertex 0 = c0 at infinity (local degree 3), vertex 1 = c1 at 0, free critical point at 1; f(z) = a + 1/(k q(z) + m), q(z) = z^2 (2z - 3)). y: y = u: parameter of the pair (a, b) = (vertex 2, vertex 3) on the same conic: a = 3(1+u)/(2(1+u+u^2)), b = u a (same frame).

Command: `python3 builder/build.py specs/A2-t033.json --h 0.06`; builder commit ; spec sha256 cf014dabffabd230. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -26 | cover: V 112430, E 337368, F 224912, chi -26, bad edges 0, components 1, links ok True; final mesh: V 208540, E 625698, F 417132, chi -26, bad edges 0, components 1, links ok True | yes |
| M2 | = 14; true; true | genus by Riemann-Hurwitz 14.0 (builder), 14.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 56 of 56 candidates equal | yes |
| M4 | equal where given | computed {'drop': 46, 'collision': 0, 'w_meets': 36, 'total': 82}; spec {'drop': 46, 'collision': 0, 'w_meets': 36, 'total': 82} | yes |
| U1 | < 1e-9 | 8.70e-14 (double), 3.41e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 163.362817986669 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.62e-34; 54 vertex cycles, error 2.23e-33 | yes |
| U4 | < 1e-8; 0; -26 | area difference -1.93e-11; 162 faces, 0 without partner; V - E + F = -26; circumradius 5.4148 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7815, median 3.9e-06, max 4.7e-05, over 1e-3: 0; x: n 7815, median 4.0e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 545066, median 3.9e-06, max 5.7e-05; x: n 545066, median 4.0e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.9e-05, 3.6e-05; max x 8.6e-05, 1.3e-04, 1.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8798; holes 0; 316 charts | yes |
| P1 | < 1e-30 | closing errors 5.25e-81, 8.97e-79, 8.36e-80, 4.61e-80, 2.64e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4183541 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1999 conditioned points differ, 1 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1999 conditioned points differ, 1 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1998 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 2 of 1996 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 2 of 1996 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1991; G1s: 1 of 1991; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1996; G1s: 1 of 1996; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1996; G1s: 0 of 1996; left out: 3; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 32756 | 5.6e-06 | 4.1e-05 | 1.1e-04 | 0 |
| 0.02 to 0.05 | 22306 | 6.2e-06 | 1.9e-04 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 21831 | 9.6e-06 | 7.3e-04 | 8.1e-04 | 0 |
| 0.1 to 0.3 | 88603 | 8.0e-06 | 1.4e-03 | 2.8e-03 | 0 |
| 0.3 to 99 | 379282 | 7.5e-06 | 4.9e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.2e-07, 8.0e-01, 9.7e-01; after the root step 1.6e-17, 8.0e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 60042 chart 205 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 59995 chart 11 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 60134 chart 205 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 60079 chart 11 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 60563 chart 11 settled 0 fails (iii) exact 3 GPU 2 CPU 2 time 600 smallest gap nan; vertex 60204 chart 205 settled 0 fails (iv) exact 2 GPU 3 CPU 2 time 600 smallest gap nan.

## Places

Sheets 10. Punctures: drop 46, collision 0, w_meets 36, total 82. 0/0 places: 33. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 2, 1, 1, 1]; y = -1.19556+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.836431+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.676697+0.120797i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.676697-0.120797i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0616345+0.130965i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0616345-0.130965i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.43213+0.25565i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.43213-0.25565i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.357992+0.270338i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.357992-0.270338i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.912047+0.332164i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.912047-0.332164i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.968036+0.352555i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.968036-0.352555i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.445834+0.426151i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.445834-0.426151i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.187991+0.474344i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.187991-0.474344i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0618923+0.540013i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0618923-0.540013i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.1721+1.12035i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.1721-1.12035i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.77892+1.34335i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.77892-1.34335i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.722091+1.822i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.722091-1.822i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.209489+1.8278i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.209489-1.8278i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.9419+6.25112i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.9419-6.25112i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [3, 3, 3, 1]; y = inf: [5, 2, 1, 1, 1].

Shortest distinct translation lengths: 4.94400, 4.94424, 5.77415, 5.88838, 5.88867, 5.93494, 5.95034.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3883008 | b6807eb3ce39c8e7 |
| data/chart_map.png | 46863 | 5948536378cb96b9 |
| data/chart_meta.json | 134851 | ae85e13a2080738b |
| data/conformal_data.js | 112121 | f6799fda04d9d6fe |
| data/curve_data.js | 32441 | 02a10be4c6726524 |

Total 4.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 185, mono 7, metric 487, group 632, charts 124, page 1, browser 1574, gate 263, gate31 276, gate35 297, gate41 289, gate42 281, gate43 295, gate-dyn 110. Peak memory of one process 4.8 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply. x = v, y = u of the orchestrator model (F.txt in u, v). Text fields corrected by fix_spec_t033.py.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.182184, -0.679921 of the disc, score 0.0000, 1 visible regions; 23 of 97 candidates admissible.

Puncture kinds (added 2026-12-24, RAW, at two primes, equal place by place): 26 honest, 20 with potential good reduction; file data/display.js.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js f35ac6ed0ea3f8db, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b6807eb3ce39c8e7, data/chart_map.png 5948536378cb96b9, data/chart_meta.json ae85e13a2080738b, data/conformal_data.js f6799fda04d9d6fe, data/curve_data.js 02a10be4c6726524. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Count by a second session (2026-12-24, RAW)
Blind count by a session that did not build the page (atlas-verify-census 11d8558ba, runs/2026-12-24-count-a2t033/RESULT.md; judge2 of atlas-verify-pages 3fabb24a6, exact orbit to 3000 steps, attracting cycles, four neighbours at 1e-5; FAST=1: centres without an answer and an undecided page colour not judged at their neighbours):
whole area (seed 341; points drawn evenly in the disc of radius 0.97, which holds 99.6 % of the picture but 86 % of the hyperbolic area, 6 of the 82 marked places outside it; atlas-pages-lead runs/2026-12-22-pages-lead/checks/tile_share/share.log) 17900 points: 5423 with an exact answer, 3 wrong (0.55 per 1000; 2 colour without support, 1 undecided although a fixed point attracts); 12468 without an exact answer. Second sample (seed 342): 0 of 453 wrong, 1047 without an exact answer.
Near the punctures (seed 343, 500 points): 103 of 212 wrong (486 per 1000; 86 colour without support, 17 wrong otherwise), 286 without an exact answer, 2 not decided (the attracting fixed point found is a marked point to 1e-154). The text of the box follows this count since this version.
Surface test by a session that did not build the page: passed (atlas-verify-census-2, runs/2026-12-23-verify-surfaces/result.md lines 192-197, on this page's data files: chart_grids.bin b6807eb3ce39c8e7, chart_meta.json ae85e13a2080738b, conformal_data.js f6799fda04d9d6fe, curve_data.js 02a10be4c6726524):
genus 14, 81 pairs to 1e-10, chordal max 1.4e-05, boundary 4e-05, markers 82 = spec, 16 formula charts: to the curve max 4.15e-06, to the ordinary reading max 1.88e-05, 0 over 1e-3.

## Count by a second session, 24 Dec 2026 (RAW)
Wrong of clear-cut points; branch atlas-hyp-batch-p4, runs/2026-12-22-hyp-batch-p4/result.md, Amendment 56; seeds 1233037.

| sample | wrong |
|---|---|
| whole tile, even in hyperbolic area | 1 of 1068, no exact answer 1931 of 3000; inside 0.97 1 of 915, outside 0 of 153; fewer than 1500 answered |
