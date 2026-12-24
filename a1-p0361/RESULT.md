# A1-p0361: page for the genus 5 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed G1t seed 41**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0361 of A1-p0361, stratum A1, tau [3, 4, 5, 4, 3, 6, 0]. x: position of vertex 3 (P-frame of A1-p0361: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0361.json --h 0.06`; builder commit 005e6dfc0; spec sha256 22bc4189ce1a5ff3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 41368, E 124128, F 82752, chi -8, bad edges 0, components 1, links ok True; final mesh: V 76625, E 229899, F 153266, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 9, 'w_meets': 24, 'total': 54}; spec {'drop': 21, 'collision': 9, 'w_meets': 24, 'total': 54} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 3.12e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.49e-36; 18 vertex cycles, error 1.54e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference -4.83e-11; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7549 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8306, median 3.9e-06, max 1.6e-04, over 1e-3: 0; x: n 8306, median 4.2e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 211107, median 3.9e-06, max 1.8e-04; x: n 211107, median 4.2e-06, max 2.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.2e-05, 4.9e-05, 8.5e-05; max x 4.1e-05, 1.2e-04, 1.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8673; holes 0; 105 charts | yes |
| P1 | < 1e-30 | closing errors 3.16e-81, 1.96e-80, 4.41e-81, 4.22e-81, 2.7e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1408806 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1995 settled points differ (in double: 1); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1996 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1995 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1996 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1997; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1997; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 20614 | 7.6e-06 | 3.8e-05 | 9.3e-05 | 0 |
| 0.02 to 0.05 | 13345 | 7.3e-06 | 4.8e-05 | 2.6e-04 | 0 |
| 0.05 to 0.1 | 13296 | 7.3e-06 | 1.2e-04 | 4.3e-04 | 0 |
| 0.1 to 0.3 | 64154 | 7.2e-06 | 1.9e-04 | 5.7e-04 | 0 |
| 0.3 to 99 | 99518 | 8.6e-06 | 5.2e-05 | 3.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 9.2e-08, 5.5e-05, 8.1e-01; after the root step 1.5e-17, 8.7e-17, 1.8e-16.

G1, conditioned points that differ (all seeds): vertex 48097 chart 26 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 21, collision 9, w_meets 24, total 54. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = -0.548468+0i: [2, 1, 1]; y = 0.104919+0i: [2, 1, 1]; y = 0.641991+0i: [2, 1, 1]; y = 0.868124+0i: [2, 1, 1]; y = 1.12619+0i: [2, 1, 1]; y = 2.30388+0i: [2, 1, 1]; y = 0.444818+0.248991i: [2, 1, 1]; y = 0.444818-0.248991i: [2, 1, 1]; y = 0.251663+0.261961i: [2, 1, 1]; y = 0.251663-0.261961i: [2, 1, 1]; y = 0.691561+0.379479i: [2, 1, 1]; y = 0.691561-0.379479i: [2, 1, 1]; y = 1+0i: [3, 1]; y = 0.5+0i: [3, 1].

Shortest distinct translation lengths: 3.75749, 4.01623, 4.07729, 4.12298, 4.22484, 4.24885, 4.41957, 4.55311, 4.56551, 4.56712, 4.58126, 4.62294, 4.93659, 5.07594, 5.09002, 5.20791, 5.36201, 5.40903, 5.55720, 5.57338.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1290240 | 1a87b8d1337f9bab |
| data/chart_map.png | 27725 | d7e94d3f358e7fbd |
| data/chart_meta.json | 42399 | 5a070c46e6543ad2 |
| data/conformal_data.js | 46866 | 8116f522bc916031 |
| data/curve_data.js | 1575 | 95f46d253dc9d735 |

Total 1.4 MB (limit 10 MB). Seconds per stage: spec 0, cover 24, mono 2, metric 28, group 361, charts 19, page 1, browser 1641, gate 207, gate31 203, gate35 230, gate41 250, gate42 214, gate43 223, gate-dyn 76. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1a87b8d1337f9bab, data/chart_map.png d7e94d3f358e7fbd, data/chart_meta.json 5a070c46e6543ad2, data/conformal_data.js 8116f522bc916031, data/curve_data.js 95f46d253dc9d735. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
