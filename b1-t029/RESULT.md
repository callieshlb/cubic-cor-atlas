# B1-t029: page for the genus 8 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. (Status of the build, kept.) Released 2026-12-22 by the automatic rule: every failing point explained (list below), checker 4 of 5158. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0055 of B1-p0055, B1-p0058, B1-p0059, stratum B1, tau [2, 3, 2, 4, 5, 5]. x: T1 = position of vertex 3 (frame of B1-p0055: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = parameter T2 of batch_p5/B1: x_4 = (3*T2 + 3)/(2*T2**2 + 2*T2 + 2), x_5 = 3*T2*(T2 + 1)/(2*T2**2 + 2*T2 + 2) (same frame).

Command: `python3 builder/build.py specs/B1-t029.json --h 0.06`; builder commit da4e6752d; spec sha256 fe4b371ed85a7d71. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -14 | cover: V 24882, E 74688, F 49792, chi -14, bad edges 0, components 1, links ok True; final mesh: V 90622, E 271908, F 181272, chi -14, bad edges 0, components 1, links ok True | yes |
| M2 | = 8; true; true | genus by Riemann-Hurwitz 8.0 (builder), 8.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 26 of 26 candidates equal | yes |
| M4 | equal where given | computed {'drop': 19, 'collision': 3, 'w_meets': 6, 'total': 28}; spec {'drop': 19, 'collision': 3, 'w_meets': 6, 'total': 28} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.91e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-14; area 87.964594300514 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.44e-34; 28 vertex cycles, error 7.24e-33 | yes |
| U4 | < 1e-8; 0; -14 | area difference -5.36e-12; 90 faces, 0 without partner; V - E + F = -14; circumradius 4.9209 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7886, median 3.7e-06, max 3.7e-05, over 1e-3: 0; x: n 7886, median 3.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 237200, median 3.6e-06, max 4.5e-05; x: n 237200, median 4.0e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.9e-06, 1.2e-05, 2.0e-05; max x 1.6e-05, 2.3e-05, 3.5e-05 | yes |
| C5 | <= 0.9; 0 | 0.8804; holes 0; 159 charts | yes |
| P1 | < 1e-30 | closing errors 9.75e-81, 2.27e-80, 8.9e-81, 7.19e-81, 9.49e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1795 of 1795 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1796 of 1796 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.6e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2105680 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1992 conditioned points differ, 8 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1989 conditioned points differ, 11 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1984 conditioned points differ, 16 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1984 settled points differ (in double: 2); conditioned (G1) points left out: 6; G1 on this seed: 4 of 1990 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 4 of 1979 settled points differ (in double: 3); conditioned (G1) points left out: 10; G1 on this seed: 4 of 1989 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1987 settled points differ (in double: 1); conditioned (G1) points left out: 4; G1 on this seed: 2 of 1991 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1989; G1s: 3 of 1989; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1985; G1s: 1 of 1985; left out: 4; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1978; G1s: 2 of 1978; left out: 6; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6633 | 4.3e-06 | 1.6e-05 | 2.5e-05 | 0 |
| 0.02 to 0.05 | 8574 | 4.3e-06 | 1.0e-04 | 1.5e-04 | 0 |
| 0.05 to 0.1 | 8746 | 4.1e-06 | 5.1e-04 | 7.8e-04 | 0 |
| 0.1 to 0.3 | 35466 | 5.1e-06 | 7.4e-05 | 1.8e-03 | 0 |
| 0.3 to 99 | 177667 | 6.7e-06 | 4.2e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-07, 1.0e-03, 1.0e+00; after the root step 1.4e-17, 1.4e-16, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 7818 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7789 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7727 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 53275 chart 54 settled 1 fails () exact 0 GPU 21 CPU 0 time 600 smallest gap nan; vertex 7712 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7757 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7735 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7665 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 24610 chart 79 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 22436 chart 0 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 7733 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 22428 chart 0 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 7804 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7782 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 7746 chart 57 settled 1 fails () exact 0 GPU 1 CPU 1 time 600 smallest gap nan; vertex 8133 chart 95 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 19, collision 3, w_meets 6, total 28. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.394692+0.080123i: [2, 1, 1]; y = -0.394692-0.080123i: [2, 1, 1]; y = -0.525586+0.177447i: [2, 1, 1]; y = -0.525586-0.177447i: [2, 1, 1]; y = -1.18149+0.26803i: [2, 1, 1]; y = -1.18149-0.26803i: [2, 1, 1]; y = 0.511277+0.302048i: [2, 1, 1]; y = 0.511277-0.302048i: [2, 1, 1]; y = 0.563764+0.34924i: [2, 1, 1]; y = 0.563764-0.34924i: [2, 1, 1]; y = -1.05948+0.475756i: [2, 1, 1]; y = -1.05948-0.475756i: [2, 1, 1]; y = -0.5+0.866025i: [4]; y = -0.5-0.866025i: [4]; y = -2+0i: [3, 1]; y = -0.5+0i: [2, 1, 1].

Shortest distinct translation lengths: 3.01289, 3.84546, 4.36336, 4.50651, 4.52314, 4.63632, 4.75190, 5.14848, 5.18874, 5.22501, 5.36436, 5.43622, 5.50548, 5.53465, 5.56307, 5.56492, 5.61291, 5.63608, 5.63958, 5.73092.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1953792 | 711fd6a1ede80b67 |
| data/chart_map.png | 33456 | 76a997d5c38230ea |
| data/chart_meta.json | 67803 | d942d08325606fd1 |
| data/conformal_data.js | 47589 | 8b9738c641b92953 |
| data/curve_data.js | 3040 | d55f061ea6837c3a |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 105, group 386, charts 20, page 1, browser 706, gate 234, gate31 125, gate35 123, gate41 124, gate42 135, gate43 143, gate-dyn 69. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: one route only (Singular genus); route 2: not finished under the cap. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Added by mesh-4 (pages-g4), RAW
## B1-t029: every gate with the version it ran on (lead 20:55, item 2)
Builder whole/builder = atlas-hyp-batch-p4 9747124ff whole/builder (base atlas-hyp-pages 0a78ab5ba, model.py and local.py version 7); "builder commit da4e6752d" in RESULT.md is this repo's HEAD at the run, not the builder.
Page program: common_rules.py of that builder (steplimit.py, repair A; rules of atlas-hyp-batch-p4 7b55be23d, rule H).
M1-M4, U1-U4, C1-C3, C5, P1 (after the census link, Amendment 3): yes (logs/B1-t029_RESULT_build.md). Close-up: closeup.sh / diag/touch.py of 9747124ff with STEP2=1e-8: 28 places, max 1.5e-4.
V1-V4: upto_v2.py + opening.py of atlas-hyp-batch-p4 67f79694e: V1 0 errors; V2 1, 1, 1, 1 (opening (0, 0), 0.271 from D16); V3 9.6e-17; V4 9.4e-16. D1 2105680 bytes.
G1 (build.py, gate.py of the builder, reference to step 600): seed 32 3 of 1992, 31 1 of 1989, 35 2 of 1984: FAILED, shown. G1t: 41 3 of 1984, 42 4 of 1979, 43 2 of 1987: FAILED.
G1s: 3 of 1989, 1 of 1985, 2 of 1978 (raw). GD (gate_dyn): 0 of 6075. CC: no captured marked cycle.
G1/G1t points by the final rule (g1final/, checker 99416f3d4 + redo.py 3ce8ce6b4): right 1, no exact answer 12, wrong 3 (card, 0.009 to 0.014 from drop punctures).
Deciding count (checker 99416f3d4 lc_run.sh + redo.py 3ce8ce6b4, S1=219 S2=217 S3=218, pushed copy d36f9ba50): 2 of 5238 (0.38 per 1000), no exact answer 1447 of 6700 (21.6 %).

## B1-t029: G1 and G1t failing points by the final rule (lead 20:55, AUTO_RELEASE.md), g1final/
points.py (from gate_<seed>.json 'bad'; G1 32, 31, 35 and G1t 41, 42, 43): 16 entries, 16 vertices (32: 3, 31: 1, 35: 2, 41: 4, 42: 4, 43: 2).
b2_page.js POINTS, MOVE=1e-5 and b4_page.js (checker 99416f3d4) on pagefolders/B1-t029; judge() of checker/redo.py (3ce8ce6b4), all points and four neighbours (g1final/judge.py, adapted
from atlas-hyp-pages d959d607d diag/g1_final/judge.py without a 'before' page): 3 m 51 s. SUM: right 1, wrong 3, mixed 0, no exact answer 12 (page shows no colour: 'noanswer_none').
No exact answer (12): the vertices at (-0.786, 0.608) (7665 ... 7804) and 53275: exact orbit open at step 3000 at the point and all four neighbours; the page shows code 0 or 1 (no colour).
Wrong (3): vertices 24610 (seed 41), 22436 (41, not settled), 22428 (42): exact = attracting cycle 'other' period 1 found by step 600, neighbours the same; card 0 (undecided), the page's double code
'other' period 1 (right). x = 0.66665 to 0.66668 (near 2/3); disc distance to the nearest puncture 0.0094 (D19, drop), 0.0143 and 0.0094 (D16, drop) by opening.py. Same kind as the count's 2 wrong points
(whole area, near (0.105, 0.084) and (-0.687, 0.599): truth 'other' 1, page 'other' 2 or none) and the near sample (48 of 410).
Right (1): vertex 8133 (page now 2, the gate's card value 0 was not reproduced).

Per point: g1final/b1t029/judge.log and result.json on atlas-verify-census (runs/2026-12-22-pages-g4).
Surface sentence: typical value 6.3e-7 from closeup.log of work/B1-t029 (STEP2=1e-8, 28 places, median of the place medians); largest over the whole surface 1.7e-4 by whole.py of atlas-pages-lead (surface/patches/whole.py with the STEP2 block of diag/touch.py lines 13-14, STEP2=1e-8 as in js/curve_core.js; all 90622 vertices, none over 1e-3; max each 1.5e-4, 0, 1.6e-16, 0, 1.7e-4, 4.4e-5, 1.5e-4, 0). Without STEP2 (emu step limit 1e-4, not the page): 1.8e-3, 41 vertices over 1e-3 at place 0.
Checker's count (atlas-verify-pages fc91e7af0, seed 229, x_B1-t029.log): 4 of 5158 (0.78/1000), no exact answer at most 1534 of 6700; both PASS. Box filled in, status 'released by the automatic rule of 2026-12-22, RAW' (lead 21:12).
