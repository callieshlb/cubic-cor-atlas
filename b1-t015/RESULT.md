# B1-t015: page for the genus 2 curve (RAW)

**Left picture repaired, 2026-12-24 (RAW).** The first contact with a marked cycle counts only when it is confirmed one round later. js/cubic_core_right.js is the earlier rule, used by the right picture, which is unchanged. The tables below belong to the page before the repair.

| test points (exact orbits to step 3000, four neighbours at 1e-5, near punctures 1e-9) | counted | wrong before | wrong now | right before, wrong now |
|---|---|---|---|---|
| whole area, seen points (6000 stored points) | 4721 | 139 | 9 | 0 |
| whole area, 1000 fresh points | 792 | 27 | 1 | 0 |
| near punctures, 500 fresh points | 398 (before: 398) | 93 | 50 | 0 |

Fresh points: seeds 503 and 504. 46 of them at the punctures D4 (23 of 49, nearly all in the colour of a marked cycle) and D8 (23 of 51, about half in such a colour, half undecided), nearly all within about 0.1 pixel of the puncture, where another cycle attracts. Round the puncture D7 (at -0.01-0.40i), out to about 7 pixels in the start view, colours are mixed more finely than the page can resolve; single points there say little. At about 3.6 pixels from it 2 test points were right before the repair and are undecided now. 
Card against processor after the repair (V2): 87.7 %, 85.1 %, 99.9 %, 40.8 %. V1 0 errors, V3 and V4 200 of 200.
Seconds in software, first and finished picture, medians of 3: 1280 x 800 65 and 110 (before 53 and 70); 1920 x 1080 71 and 208 (before 52 and 106).
Not yet counted by a second session. Not tested: a real graphics card; the right picture near punctures.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0031 of B1-p0031, stratum B1, tau [2, 3, 1, 0]. x: u = position of vertex 2 (frame of B1-p0031: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: v = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t015.json --h 0.06`; builder commit be8da432; spec sha256 6918df858bc6ba38. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10471, E 31419, F 20946, chi -2, bad edges 0, components 1, links ok True; final mesh: V 26348, E 79050, F 52700, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16}; spec {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16} | yes |
| U1 | < 1e-9 | 1.78e-14 (double), 4.21e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.75e-36; 5 vertex cycles, error 7.28e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference -7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2110 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7362, median 5.5e-06, max 7.5e-05, over 1e-3: 0; x: n 7362, median 5.3e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 64533, median 5.5e-06, max 9.5e-05; x: n 64533, median 5.3e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.0e-05, 3.1e-05; max x 2.8e-05, 3.6e-05, 4.8e-05 | yes |
| C5 | <= 0.9; 0 | 0.8265; holes 0; 25 charts | yes |
| P1 | < 1e-30 | closing errors 4.59e-81, 3.65e-80, 4.42e-80, 3.22e-81, 5.46e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8775, disc off centre 0.8503, dynamical plane start 1.0000, off centre 0.4076 | **NO** |
| V2s start view | raw, no level | 1397 of 1400 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1358 of 1360 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.5e-02, over 1e-4: 1.00 %, over 1e-3: 0.33 %; cycle used for captures: max 1.3e-02, over 1e-4: 0.89 %, over 1e-3: 0.33 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 349502 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1503 conditioned points differ, 497 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1526 conditioned points differ, 474 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1511 conditioned points differ, 489 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1536 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 1 of 1561 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1472 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 0 of 1505 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1493 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 0 of 1532 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1480; G1s: 0 of 1497; left out: 23; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1485; G1s: 0 of 1506; left out: 41; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1481; G1s: 0 of 1500; left out: 30; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2023, 0 of 374, 0 of 2007; conditioned 0 of 2023, 0 of 375, 0 of 2009 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3952 | 4.5e-06 | 5.6e-05 | 8.9e-05 | 0 |
| 0.02 to 0.05 | 3227 | 4.3e-06 | 7.4e-05 | 1.7e-04 | 0 |
| 0.05 to 0.1 | 3735 | 5.9e-06 | 8.3e-05 | 2.3e-04 | 0 |
| 0.1 to 0.3 | 23078 | 9.6e-06 | 8.9e-05 | 4.6e-04 | 0 |
| 0.3 to 99 | 30498 | 1.3e-05 | 1.8e-04 | 4.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-06, 2.4e-05, 5.9e-04; after the root step 1.9e-17, 9.1e-17, 1.4e-16.

G1, conditioned points that differ (all seeds): vertex 6829 chart 8 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.2e-01; vertex 17469 chart 14 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 82 smallest gap 3.4e-01; vertex 2700 chart 7 settled 0 fails (iii) exact 35 GPU 32 CPU 32 time 57 smallest gap 2.1e-01.

## Places

Sheets 3. Punctures: drop 10, collision 0, w_meets 6, total 16. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = -0.559137+0i: [2, 1]; y = 0.452792+0i: [2, 1]; y = 0.547208+0i: [2, 1]; y = 1.55914+0i: [2, 1]; y = -0.5+0i: [3]; y = 1.5+0i: [3].

Shortest distinct translation lengths: 1.52809, 1.52851, 2.57066, 3.05617, 3.05702, 3.74404, 3.74465, 4.00391, 4.00437, 4.55441, 4.55462, 4.58426, 4.58554, 4.65241, 4.72652, 5.08386, 5.12471, 5.14132, 5.19482, 5.19509.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 307200 | 1c6d3f956c277fb1 |
| data/chart_map.png | 16305 | 5293920a6b28ab03 |
| data/chart_meta.json | 10125 | e114382f2b9f7d51 |
| data/conformal_data.js | 14162 | 31c1949ff8f10c62 |
| data/curve_data.js | 1710 | 2d95d471ababd8df |

Total 0.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 6, mono 1, metric 22, group 17, charts 5, page 1, browser 302, gate 108, gate31 132, gate35 131, gate41 130, gate42 141, gate43 140, gate-dyn 95. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u, y = v of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.101933, -0.074980 of the disc, score 0.3781, 7 visible regions; 27 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8775, disc off centre 0.8503, dynamical plane start 0.9991, off centre 0.4076; before: agreement: disc start 0.8775, disc off centre 0.8503, dynamical plane start 1.0000, off centre 0.4076.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 1c6d3f956c277fb1, data/chart_map.png 5293920a6b28ab03, data/chart_meta.json e114382f2b9f7d51, data/conformal_data.js 31c1949ff8f10c62, data/curve_data.js 2d95d471ababd8df. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
