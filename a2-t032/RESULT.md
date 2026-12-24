# A2-t032: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 41, G1t seed 43**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0070 of A2-p0070, A2-p0075, A2-p0079, stratum A2, tau [2, 3, 4, 4, 5, 4]. x: u3 = position of vertex 3 (P-frame of A2-p0070: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-t032.json --h 0.06`; builder commit d9669d58b + uncommitted changes; spec sha256 4d084d0f04087616. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 16437, E 49317, F 32878, chi -2, bad edges 0, components 1, links ok True; final mesh: V 28331, E 84999, F 56666, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 30 of 30 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 7, 'w_meets': 12, 'total': 28}; spec {'drop': 9, 'collision': 7, 'w_meets': 12, 'total': 28} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 4.72e-40 (160 bits) | yes |
| U2 | < 1e-8 | 6.93e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.25e-37; 7 vertex cycles, error 8.82e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1705 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7946, median 4.9e-06, max 1.3e-04, over 1e-3: 0; x: n 7946, median 5.1e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 75156, median 5.0e-06, max 1.3e-04; x: n 75156, median 5.1e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.8e-05, 3.2e-05, 6.6e-05; max x 3.2e-05, 4.9e-05, 8.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8358; holes 0; 25 charts | yes |
| P1 | < 1e-30 | closing errors 9.95e-81, 4.96e-81, 1.57e-80, 2.03e-80, 2.94e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987 | yes |
| V2s start view | raw, no level | 1797 of 1797 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.3e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 354102 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1877 conditioned points differ, 123 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1897 conditioned points differ, 103 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1893 conditioned points differ, 107 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1863 settled points differ (in double: 0); conditioned (G1) points left out: 45; G1 on this seed: 1 of 1908 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1865 settled points differ (in double: 0); conditioned (G1) points left out: 36; G1 on this seed: 0 of 1901 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1867 settled points differ (in double: 0); conditioned (G1) points left out: 30; G1 on this seed: 2 of 1897 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1851; G1s: 1 of 1867; left out: 26; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1854; G1s: 1 of 1880; left out: 43; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1858; G1s: 1 of 1883; left out: 35; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2017, 0 of 2024, 0 of 2025; conditioned 0 of 2021, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 6 of 6 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 2 of 5595, G1: 4 of 5667 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 10358 | 6.1e-06 | 1.2e-04 | 2.9e-04 | 0 |
| 0.02 to 0.05 | 6216 | 6.1e-06 | 1.2e-04 | 3.8e-04 | 0 |
| 0.05 to 0.1 | 4977 | 7.7e-06 | 6.3e-04 | 1.3e-03 | 0 |
| 0.1 to 0.3 | 25379 | 1.2e-05 | 3.4e-04 | 1.1e-03 | 0 |
| 0.3 to 99 | 28138 | 7.7e-06 | 6.8e-05 | 3.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 3.7e-04, 8.7e-01; after the root step 2.7e-17, 1.0e-16, 3.2e-05.

G1, conditioned points that differ (all seeds): vertex 16319 chart 1 settled 1 fails () exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 1462 chart 8 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 16319 chart 1 settled 0 fails (iv) exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 16319 chart 1 settled 1 fails () exact 0 GPU 18 CPU 0 time 600 smallest gap nan; vertex 1462 chart 8 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 16346 chart 1 settled 0 fails (iii, iv) exact 0 GPU 6 CPU 0 time 600 smallest gap nan; vertex 23355 chart 13 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 9, collision 7, w_meets 12, total 28. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -3.99375+0i: [2, 1]; y = 0.385779+0i: [2, 1]; y = 2.30463+0.400193i: [2, 1]; y = 2.30463-0.400193i: [2, 1]; y = 0.624354+0.747783i: [2, 1]; y = 0.624354-0.747783i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 2.65227, 2.70210, 2.85813, 2.95400, 3.11684, 3.63476, 3.99311, 4.09743, 4.30589, 4.37124, 4.79380, 4.99363, 5.02116, 5.22219, 5.30453, 5.40420, 5.45761, 5.63687, 5.69409, 5.71625.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 307200 | 8b6b324d89c7c035 |
| data/chart_map.png | 15350 | ab0dd22d61a20af4 |
| data/chart_meta.json | 10634 | 333674c81a8b89db |
| data/conformal_data.js | 19462 | ccd38de80852c505 |
| data/curve_data.js | 1456 | 730eca84ac639f53 |

Total 0.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 8, group 15, charts 5, page 1, browser 191, gate 76, gate31 79, gate35 82, gate41 77, gate42 71, gate43 135, gate-dyn 57. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs-2/scripts/gen_specs.py (copy of the atlas-hyp-specs method). x = u3, y = u4 of the source record. Genus 2 from the genus sweep (2d131385bbfaceafbe85481d016cab474056a206:runs/2026-12-09-cubic-cor-atlas/batch_p5/A2/components.json curve A2-t032 components[0], routes {"A:default": 2, "A:default, second model": 2, "A:nor": 2}); not in the CONFIRMED row of verify/VERDICT.md; route E of this run recomputes it (Riemann-Hurwitz). Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17); its cycles without a marked critical vertex: [[4, 5]], so no marked cycle is forced to attract.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: 9 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 8b6b324d89c7c035, data/chart_map.png ab0dd22d61a20af4, data/chart_meta.json 333674c81a8b89db, data/conformal_data.js ccd38de80852c505, data/curve_data.js 730eca84ac639f53. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Version of 2026-12-24: search for slow attracting cycles (RAW)
Change: period5.py of the builder (sha256 9c5f3e7fccdfc861; with period3.py b04d5f52a33b2c37): cycle rule version 3 (200 more steps in double-single for points of period 2 and more and undecided points that nearly return) and version 5 (search for the attracting cycle of the free critical point). No confirmed-capture rule (no marked cycle of A2-t032 can capture).
Files changed: js/cubic_core.js 9fa5c1b2 -> f6429f07, js/curve_core.js 5739b921 -> 7f7fc687, js/dynpane.js 49e896ba -> 759bb18d, index.html (cycle rule and text). Surface files unchanged.
Test on the 6000 stored points of the previous version (P2's live reading, atlas-hyp-batch-p4-2 07a0ed9ee, 8d94d8b1a; atlas-verify-census runs/2026-12-24-repair-a2t032): 232 codes changed; of 229 wrong, 214 now right; 0 newly wrong; the 3526 points without an exact answer: 0 changed;
15 changed points of the kept list judged (three steps): 14 wrong before, right now; 1 colour without support before, undecided now. Left: 15 (12 undecided with |multiplier| above 0.9999, 3 colour without support).
V1 0 errors (1280, 1920); V2 1, 1, 1, 1; V3 200 of 200, largest relative F 1.4e-16; V4 200 of 200, 1.1e-15 (points drawn where chart_map.png names a placement; no work folder). G1, G1t, GD: not run (they need the work folder). Count by a second session: not yet.
Picture time (tools/trial_frames.js 1280 800, logs/frames.txt, SwiftShader, two runs each, beside other jobs): previous version first picture 41.0 s, 38.7 s; this version 264.7 s, 206.6 s; frames while dragging median 16.7 ms both.
The file table above is of the previous version; the hashes of this version are in FILES.md of its bundle (atlas-verify-census runs/2026-12-24-repair-a2t032/bundle).

## Drawing in two stages and the count by a second session (2026-12-24, RAW)
Drawing: after every change of view, first the rule of the previous version (program A), then the df64 strips again with versions 3 + 5 (program B), line "refining colours ..." meanwhile; movement breaks stage 2 off; the page's test functions draw with B. Patch: atlas-verify-census runs/2026-12-24-repair-a2t032/tools/two_stage.py (with the one repair of Amendment 4). Levels (result.md there, Amendment 4): finished picture byte-equal to the one-stage version in 4 views; page codes equal at 6000 of 6000 points; stage 1 / previous version 0.979 (median of 5 pairs, level 1.3); stage 2 complete median 236.7 s; dragging median 16.7 ms; 0 page errors, no overflow at 1280 and 1920.
Count by a session that did not build the page (atlas-merge-pages e78c34f59, amendment 32; judge2, exact orbit to 3000 steps; one draw through both versions):
| sample | previous version: answered, wrong | this version: answered, wrong | newly wrong |
|---|---|---|---|
| whole area, 7500 | 2834, 223 (78.69 per 1000) | 2831, 2 (0.71 per 1000; 2 colour without support) | 0 |
| second sample, 2000 | 772, 59 | 771, 0 | 0 |
| near punctures, 500 | 340, 139 | 327, 59 (180.43 per 1000; 46 colour without support, 11 wrong colour, 2 undecided) | 0 |
Near punctures, the 11 wrong colours: period 3 for an exact attracting fixed point with 1 - |multiplier| under 3e-7, all within about 3e-4 of p = (0.4207, -0.0899).
Whole area: 2831 points with an answer is fewer than the 5000 the rule asks for; 4657 of the 7500 points drawn have no exact answer (amendment 32 table, "no exact answer, undecided", this version).
Displayed map against a second chart (pages lead, 2026-12-24 11:00Z, a quarter of the pixels): over 1e-3 at 2 of 98421 points, at most 1.2e-3, all 0.11 to 0.17 from D5. zeros_kit (pages lead): no 0/0 point where the map changes by over 1e-3.
