# A2-p0086: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0086 of A2-p0086, stratum A2, tau [2, 3, 4, 0, 1]. x: u3 = position of vertex 3 (P-frame of A2-p0086: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0086.json --h 0.06`; builder commit c7833d6b7; spec sha256 5bdd8fd6eba66290. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 31272, E 93828, F 62552, chi -4, bad edges 0, components 1, links ok True; final mesh: V 49168, E 147516, F 98344, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56}; spec {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 4.15e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.20e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.81e-35; 10 vertex cycles, error 7.43e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference -7.31e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0755 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8043, median 4.1e-06, max 8.4e-05, over 1e-3: 0; x: n 8043, median 4.7e-06, max 2.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 131441, median 4.1e-06, max 1.5e-04; x: n 131441, median 4.7e-06, max 3.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.0e-05, 4.8e-05, 7.7e-05; max x 1.1e-04, 2.6e-04, 3.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8534; holes 0; 58 charts | yes |
| P1 | < 1e-30 | closing errors 2.81e-81, 9.96e-81, 2.05e-79, 1.58e-80, 1.1e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8520, disc off centre 0.8503, dynamical plane start 0.5386, off centre 0.9614 | **NO** |
| V2s start view | raw, no level | 1232 of 1232 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1296 of 1296 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.1e+01, over 1e-4: 2.00 %, over 1e-3: 0.78 %; cycle used for captures: max 4.1e+01, over 1e-4: 2.05 %, over 1e-3: 0.78 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 797749 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1445 conditioned points differ, 555 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 5 of 1490 conditioned points differ, 510 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1494 conditioned points differ, 506 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1471 settled points differ (in double: 1); conditioned (G1) points left out: 17; G1 on this seed: 2 of 1488 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1437 settled points differ (in double: 1); conditioned (G1) points left out: 16; G1 on this seed: 2 of 1453 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1449 settled points differ (in double: 1); conditioned (G1) points left out: 9; G1 on this seed: 3 of 1458 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1430; G1s: 3 of 1430; left out: 15; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1472; G1s: 2 of 1473; left out: 18; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1476; G1s: 2 of 1476; left out: 18; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1868, 0 of 1793, 0 of 587; conditioned 0 of 1881, 0 of 1804, 0 of 595 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24654 | 6.7e-06 | 9.0e-05 | 2.3e-04 | 0 |
| 0.02 to 0.05 | 11276 | 7.0e-06 | 1.9e-04 | 5.9e-04 | 0 |
| 0.05 to 0.1 | 13819 | 1.0e-05 | 3.1e-04 | 5.7e-04 | 0 |
| 0.1 to 0.3 | 49534 | 8.8e-06 | 1.3e-04 | 8.4e-04 | 0 |
| 0.3 to 99 | 31976 | 6.0e-06 | 3.9e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.4e-07, 2.6e-05, 9.9e-03; after the root step 2.0e-17, 9.1e-17, 4.0e-05.

G1, conditioned points that differ (all seeds): vertex 14279 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 6.2e-07; vertex 14311 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 3.3e-07; vertex 14268 chart 5 settled 1 fails () exact 0 GPU 7 CPU 7 time 600 smallest gap 6.2e-07; vertex 39099 chart 36 settled 0 fails (iii) exact 34 GPU 36 CPU 33 time 28 smallest gap 2.3e-01; vertex 35839 chart 46 settled 0 fails (iii) exact 35 GPU 33 CPU 33 time 167 smallest gap 2.0e-01; vertex 14272 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 6.2e-07; vertex 14270 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 6.2e-07; vertex 47674 chart 31 settled 0 fails (iii, iv) exact 33 GPU 35 CPU 35 time 299 smallest gap 9.5e-02; vertex 37465 chart 15 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.9e-01; vertex 3553 chart 1 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.6e-01; vertex 14249 chart 5 settled 1 fails () exact 0 GPU 7 CPU 7 time 600 smallest gap 1.2e-06; vertex 14229 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 1.2e-06; vertex 14274 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 6.2e-07; vertex 35839 chart 46 settled 0 fails (iii) exact 35 GPU 33 CPU 33 time 167 smallest gap 2.0e-01; vertex 14091 chart 5 settled 1 fails () exact 35 GPU 0 CPU 35 time 10 smallest gap 2.5e-05; vertex 14229 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 1.2e-06; vertex 3098 chart 40 settled 0 fails (iii) exact 33 GPU 35 CPU 36 time 129 smallest gap 1.8e-02; vertex 45267 chart 49 settled 0 fails (iii) exact 0 GPU 33 CPU 33 time 600 smallest gap 5.3e-02; vertex 14279 chart 5 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap 6.2e-07.

## Places

Sheets 3. Punctures: drop 16, collision 0, w_meets 40, total 56. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -0.946241+0i: [2, 1]; y = 0.157665+0i: [2, 1]; y = 2.4375+0i: [2, 1]; y = 2.72308+0i: [2, 1]; y = 4.85144+0i: [2, 1]; y = 0.388276+0.239576i: [2, 1]; y = 0.388276-0.239576i: [2, 1]; y = 1+0i: [3].

Shortest distinct translation lengths: 2.33900, 2.97509, 3.31770, 3.34667, 3.69471, 3.71893, 4.13934, 4.25535, 4.31839, 4.46388, 4.61797, 4.62224, 4.67801, 4.87605, 4.90423, 5.11834, 5.16741, 5.26340, 5.28773, 5.31288.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 712704 | ddbf1ec47e29e4f8 |
| data/chart_map.png | 22931 | dec553c51ac8dc44 |
| data/chart_meta.json | 24723 | 04e18314e5e43e8b |
| data/conformal_data.js | 35715 | e85217691e38bf15 |
| data/curve_data.js | 1676 | 1b88aaf95afc6f4f |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 27, mono 2, metric 10, group 67, charts 8, page 1, browser 558, gate 154, gate31 135, gate35 145, gate41 147, gate42 140, gate43 141, gate-dyn 116. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.124634, -0.465141 of the disc, score 0.2889, 8 visible regions; 18 of 97 candidates admissible.

Puncture kinds: 16 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8520, disc off centre 0.8503, dynamical plane start 0.9965, off centre 0.9614; before: agreement: disc start 0.8520, disc off centre 0.8503, dynamical plane start 0.5386, off centre 0.9614.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 525ef22c63e85581, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin ddbf1ec47e29e4f8, data/chart_map.png dec553c51ac8dc44, data/chart_meta.json 04e18314e5e43e8b, data/conformal_data.js e85217691e38bf15, data/curve_data.js 1b88aaf95afc6f4f. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A2-p0086 close-up places 56 largest 2.1e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 49168 over 1e-3, largest 8.4e-04. Missed: G1 (3 of 1445, 5 of 1490, 4 of 1494); G1t (1 of 1471, 2 of 1437, 1 of 1449); V2 (0.8520, 0.8503, 0.9965, 0.9614). Not had: whole-area count (by nobody yet); right-hand maps near the punctures; surface test by a second session; V2 on clear-cut cells; picture time on a graphics card.
Near punctures, builder's own early sample: 17 of 3031 clear-cut points wrong (5.6 per 1000), all at the puncture D3, at most 0.0018 away, all left undecided although a cycle attracts.
