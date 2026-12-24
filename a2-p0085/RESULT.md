# A2-p0085: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0085 of A2-p0085, stratum A2, tau [2, 3, 1, 4, 0]. x: u3 = position of vertex 3 (P-frame of A2-p0085: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0085.json --h 0.06`; builder commit c7833d6b7; spec sha256 5cd12d1bc0bd5a18. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 30885, E 92667, F 61778, chi -4, bad edges 0, components 1, links ok True; final mesh: V 48387, E 145173, F 96782, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56}; spec {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 3.80e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.20e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.55e-36; 9 vertex cycles, error 6.10e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 1.21e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.6401 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7725, median 4.1e-06, max 5.5e-05, over 1e-3: 0; x: n 7725, median 4.3e-06, max 2.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 124610, median 4.1e-06, max 7.1e-05; x: n 124610, median 4.3e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.8e-05, 3.6e-05; max x 9.8e-05, 2.3e-04, 2.5e-04 | yes |
| C5 | <= 0.9; 0 | 0.8437; holes 0; 54 charts | yes |
| P1 | < 1e-30 | closing errors 9.82e-81, 1.86e-81, 2.78e-81, 6.49e-81, 3.62e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8858, disc off centre 0.8487, dynamical plane start 0.9844, off centre 0.8477 | **NO** |
| V2s start view | raw, no level | 1287 of 1290 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1248 of 1248 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e+01, over 1e-4: 4.82 %, over 1e-3: 2.22 %; cycle used for captures: max 6.3e+00, over 1e-4: 4.99 %, over 1e-3: 2.16 % | repair list |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 743200 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1414 conditioned points differ, 586 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1417 conditioned points differ, 583 unconditioned; page data read in double: 1 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1439 conditioned points differ, 561 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1417 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 1 of 1440 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1422 settled points differ (in double: 0); conditioned (G1) points left out: 15; G1 on this seed: 0 of 1437 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1400 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 1 of 1418 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1400; G1s: 1 of 1400; left out: 14; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1403; G1s: 0 of 1403; left out: 14; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1428; G1s: 1 of 1428; left out: 11; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 285, 0 of 1331, 0 of 431; conditioned 0 of 286, 0 of 1332, 0 of 443 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19761 | 6.1e-06 | 5.2e-05 | 1.0e-04 | 0 |
| 0.02 to 0.05 | 9165 | 5.9e-06 | 8.4e-05 | 2.6e-04 | 0 |
| 0.05 to 0.1 | 11057 | 7.6e-06 | 1.9e-04 | 3.5e-04 | 0 |
| 0.1 to 0.3 | 47529 | 7.6e-06 | 1.4e-04 | 8.6e-04 | 0 |
| 0.3 to 99 | 36927 | 5.4e-06 | 3.7e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.2e-07, 9.1e-06, 2.6e-05; after the root step 1.6e-17, 7.6e-17, 9.8e-14.

G1, conditioned points that differ (all seeds): vertex 8044 chart 21 settled 0 fails (iii, iv) exact 36 GPU 35 CPU 34 time 106 smallest gap 3.6e-01; vertex 19149 chart 24 settled 1 fails () exact 35 GPU 0 CPU 35 time 12 smallest gap 5.8e-04; vertex 19074 chart 17 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap 1.1e-06; vertex 47544 chart 21 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 50 smallest gap 1.4e-01; vertex 8044 chart 21 settled 0 fails (iii, iv) exact 36 GPU 35 CPU 34 time 106 smallest gap 3.6e-01.

## Places

Sheets 3. Punctures: drop 16, collision 0, w_meets 40, total 56. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.671971+0i: [2, 1]; y = 0.369938+0.0755436i: [2, 1]; y = 0.369938-0.0755436i: [2, 1]; y = 0.242814+0.428056i: [2, 1]; y = 0.242814-0.428056i: [2, 1]; y = 0.621136+0.635045i: [2, 1]; y = 0.621136-0.635045i: [2, 1]; y = 1.96238+1.19792i: [2, 1]; y = 1.96238-1.19792i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 3.00009, 3.63086, 3.63895, 3.84742, 3.91824, 4.08845, 4.10138, 4.11363, 4.14666, 4.14910, 4.49543, 4.75699, 4.79621, 4.99946, 5.13649, 5.14694, 5.16132, 5.22872, 5.23274, 5.49445.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 663552 | f51ecc5b77b523a3 |
| data/chart_map.png | 21205 | 1c769b3c5cec800c |
| data/chart_meta.json | 21373 | 7d88395f1f386ab3 |
| data/conformal_data.js | 35696 | be05a3a67471b38f |
| data/curve_data.js | 1374 | ec06324ecd3116e0 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 0, cover 25, mono 3, metric 10, group 55, charts 9, page 1, browser 544, gate 152, gate31 145, gate35 148, gate41 159, gate42 157, gate43 141, gate-dyn 99. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.122496, -0.122496 of the disc, score 0.2653, 6 visible regions; 16 of 97 candidates admissible.

Puncture kinds: 16 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8858, disc off centre 0.8487, dynamical plane start 1.0000, off centre 0.8477; before: agreement: disc start 0.8858, disc off centre 0.8487, dynamical plane start 0.9844, off centre 0.8477.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 525ef22c63e85581, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin f51ecc5b77b523a3, data/chart_map.png 1c769b3c5cec800c, data/chart_meta.json 7d88395f1f386ab3, data/conformal_data.js be05a3a67471b38f, data/curve_data.js ec06324ecd3116e0. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A2-p0085 close-up places 56 largest 1.2e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 48387 over 1e-3, largest 8.6e-04. Missed: G1 (2 of 1414, 0 of 1417, 1 of 1439); V2 (0.8858, 0.8487, 1.0000, 0.8477). Not had: whole-area count (by nobody yet); right-hand maps near the punctures; surface test by a second session; V2 on clear-cut cells; picture time on a graphics card.
Near punctures, builder's own early sample: 41 of 3011 clear-cut points wrong (13.6 per 1000), at the punctures D2 (27) and D1 (14), at most 0.0077 away in the coordinate of the disc (in hyperbolic distance less than 0.03): 37 left undecided although the exact map has an answer, 3 shown as degenerate, 1 with a wrong answer.
