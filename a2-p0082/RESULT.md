# A2-p0082: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0082 of A2-p0082, stratum A2, tau [2, 0, 3, 4, 1]. x: u4 = position of vertex 4 (P-frame of A2-p0082: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0082.json --h 0.06`; builder commit 072f6877c; spec sha256 0433e29f0903f268. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 31554, E 94674, F 63116, chi -4, bad edges 0, components 1, links ok True; final mesh: V 47470, E 142422, F 94948, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 59 of 59 candidates equal | yes |
| M4 | equal where given | computed {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56}; spec {'drop': 16, 'collision': 0, 'w_meets': 40, 'total': 56} | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 7.53e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.78e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.82e-37; 10 vertex cycles, error 3.19e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 4.48e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9905 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8295, median 4.3e-06, max 1.2e-04, over 1e-3: 0; x: n 8295, median 4.9e-06, max 3.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 131873, median 4.3e-06, max 1.4e-04; x: n 131873, median 4.9e-06, max 5.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-04, 1.4e-04, 1.3e-04; max x 4.8e-04, 5.9e-04, 3.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8499; holes 0; 50 charts | yes |
| P1 | < 1e-30 | closing errors 5.52e-82, 5.88e-81, 3.08e-81, 3.08e-81, 1.44e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8703, disc off centre 0.8498, dynamical plane start 0.7483, off centre 0.7656 | **NO** |
| V2s start view | raw, no level | 1266 of 1266 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1276 of 1279 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.5e-02, over 1e-4: 1.77 %, over 1e-3: 0.72 %; cycle used for captures: max 6.5e-02, over 1e-4: 2.00 %, over 1e-3: 0.61 % | repair list |
| V3 | < 1e-12 | largest relative F 9.3e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.6e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 692932 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1475 conditioned points differ, 525 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1436 conditioned points differ, 564 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1456 conditioned points differ, 544 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 5 of 1445 settled points differ (in double: 6); conditioned (G1) points left out: 11; G1 on this seed: 7 of 1456 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 6 of 1435 settled points differ (in double: 7); conditioned (G1) points left out: 10; G1 on this seed: 6 of 1445 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 3 of 1462 settled points differ (in double: 3); conditioned (G1) points left out: 8; G1 on this seed: 4 of 1470 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1457; G1s: 3 of 1457; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 3 of 1418; G1s: 3 of 1418; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1445; G1s: 3 of 1445; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 516, 0 of 1695, 0 of 1202; conditioned 1 of 520, 3 of 1737, 0 of 1219 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24741 | 6.4e-06 | 2.4e-04 | 6.2e-04 | 0 |
| 0.02 to 0.05 | 11105 | 5.4e-06 | 3.9e-04 | 6.5e-04 | 0 |
| 0.05 to 0.1 | 9491 | 7.3e-06 | 3.6e-04 | 8.3e-04 | 0 |
| 0.1 to 0.3 | 47302 | 7.9e-06 | 1.6e-04 | 1.1e-03 | 0 |
| 0.3 to 99 | 39057 | 6.6e-06 | 4.6e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 7.8e-05, 2.7e-02; after the root step 1.7e-17, 8.6e-17, 1.7e-16.

G1, conditioned points that differ (all seeds): vertex 20494 chart 25 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 5.8e-06; vertex 20156 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 1.4e-03; vertex 22504 chart 34 settled 0 fails (iii) exact 32 GPU 36 CPU 34 time 50 smallest gap 1.3e-01; vertex 20132 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.5e-03; vertex 8822 chart 49 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 31 smallest gap 2.9e-01; vertex 20134 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.4e-03; vertex 20128 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.3e-03; vertex 20140 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.1e-03; vertex 8822 chart 49 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 31 smallest gap 2.9e-01; vertex 20123 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 6.9e-03; vertex 20133 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.4e-03; vertex 20145 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 1.5e-03; vertex 35835 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.3e-01; vertex 20139 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.1e-03; vertex 20125 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 6.9e-03; vertex 20354 chart 1 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 2.4e-03; vertex 20353 chart 1 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 2.4e-03; vertex 29291 chart 2 settled 0 fails (iii) exact 36 GPU 34 CPU 35 time 41 smallest gap 9.4e-02; vertex 20367 chart 1 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 2.4e-03; vertex 20118 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 7.9e-03; vertex 20111 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 7.3e-03; vertex 20133 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.4e-03; vertex 20135 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.3e-03; vertex 20141 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 3.1e-03; vertex 20357 chart 1 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 2.4e-03; vertex 45938 chart 18 settled 1 fails () exact 36 GPU 4 CPU 4 time 1 smallest gap 5.3e-03; vertex 20124 chart 18 settled 1 fails () exact 36 GPU 0 CPU 0 time 1 smallest gap 6.8e-03; vertex 2932 chart 23 settled 0 fails (iii, v) exact 0 GPU 33 CPU 36 time 600 smallest gap 5.0e-02; vertex 20486 chart 25 settled 1 fails () exact 36 GPU 2 CPU 2 time 1 smallest gap 5.8e-06.

## Places

Sheets 3. Punctures: drop 16, collision 0, w_meets 40, total 56. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = 0.5+0i: [2, 1]; y = 0.109928+0i: [2, 1]; y = 2.12803+0i: [2, 1]; y = 0.631892+0.306119i: [2, 1]; y = 0.631892-0.306119i: [2, 1]; y = 0.623764+0.794574i: [2, 1]; y = 0.623764-0.794574i: [2, 1]; y = 3.37537+2.36679i: [2, 1]; y = 3.37537-2.36679i: [2, 1].

Shortest distinct translation lengths: 2.98623, 3.18782, 3.41051, 3.41993, 3.68565, 3.89722, 4.01655, 4.18064, 4.27273, 4.48410, 4.53500, 4.56732, 4.75196, 4.96535, 4.97461, 5.15055, 5.18378, 5.30105, 5.36180, 5.44917.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 614400 | 0747d4f6d597b92e |
| data/chart_map.png | 20156 | 3e07f68b5a71e3fd |
| data/chart_meta.json | 21151 | 91de025ce874a95b |
| data/conformal_data.js | 35688 | e0ddd983c9489538 |
| data/curve_data.js | 1537 | b4cdb9283e04dcbe |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 29, mono 4, metric 53, group 62, charts 8, page 1, browser 814, gate 112, gate31 127, gate35 117, gate41 110, gate42 111, gate43 113, gate-dyn 100. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 16 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8703, disc off centre 0.8498, dynamical plane start 1.0000, off centre 0.7656; before: agreement: disc start 0.8703, disc off centre 0.8498, dynamical plane start 0.7483, off centre 0.7656.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0747d4f6d597b92e, data/chart_map.png 3e07f68b5a71e3fd, data/chart_meta.json 91de025ce874a95b, data/conformal_data.js e0ddd983c9489538, data/curve_data.js b4cdb9283e04dcbe. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
