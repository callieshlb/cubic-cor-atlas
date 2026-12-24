# B1-t020: page for the genus 2 curve (RAW)

**Correction, 2026-12-24 (RAW): 403 of 4027 test points are wrong by the final rule (100.1 per 1000). The older "0 of 3725" in this file and the "200 of 3725" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 1608 | 4392 | 6000 |
| counted | 245 | 3782 | 4027 |
| wrong | 245 | 158 | 403 |
| - page undecided, a cycle attracts | 148 | 0 | 148 |
| - page shows another period | 40 | 0 | 40 |
| - page shows a marked cycle, another cycle attracts | 0 | 116 | 116 |
| - marked cycle right, point of the cycle wrong | 2 | 1 | 3 |
| - colour without support of the exact map | 55 | 41 | 96 |
| not clear-cut, not counted | 1330 | 610 | 1940 |
| no exact answer, not counted | 33 | 0 | 33 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 358 of 3597 (99.5 per 1000). Of the 403 wrong points 291 had been left out of the older count as not settled, 112 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0036 of B1-p0036, B1-p0050, stratum B1, tau [1, 2, 3, 4, 1]. x: T1 = position of vertex 2 (frame of B1-p0036: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/B1-t020.json --h 0.06`; builder commit dcec4381; spec sha256 b072e5332eff48e5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10410, E 31236, F 20824, chi -2, bad edges 0, components 1, links ok True; final mesh: V 25643, E 76935, F 51290, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16}; spec {'drop': 10, 'collision': 0, 'w_meets': 6, 'total': 16} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 4.38e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.62e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.10e-36; 6 vertex cycles, error 7.67e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.3429 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8415, median 4.7e-06, max 1.1e-04, over 1e-3: 0; x: n 8415, median 4.8e-06, max 2.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 71785, median 4.7e-06, max 1.3e-04; x: n 71785, median 4.8e-06, max 2.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.1e-05, 4.8e-05; max x 3.6e-05, 1.0e-04, 2.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8967; holes 0; 56 charts | yes |
| P1 | < 1e-30 | closing errors 1.98e-81, 8.75e-81, 9.09e-81, 8.34e-81, 3.03e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8021, disc off centre 0.7882, dynamical plane start 0.9991, off centre 1.0000 | **NO** |
| V2s start view | raw, no level | 1205 of 1209 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1205 of 1209 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.8e+00, over 1e-4: 3.60 %, over 1e-3: 1.22 %; cycle used for captures: max 3.8e+00, over 1e-4: 3.38 %, over 1e-3: 1.22 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 742105 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1302 conditioned points differ, 698 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1318 conditioned points differ, 682 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1306 conditioned points differ, 694 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1229 settled points differ (in double: 0); conditioned (G1) points left out: 48; G1 on this seed: 1 of 1277 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1261 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 2 of 1308 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1235 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 2 of 1268 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1254; G1s: 0 of 1283; left out: 48; conditioned points where a change of 1e-14 changes the reference: 11 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1269; G1s: 1 of 1302; left out: 49; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1266; G1s: 1 of 1290; left out: 40; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2021, 0 of 738, 0 of 2021; conditioned 0 of 2021, 0 of 746, 0 of 2021 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 6827 | 4.0e-06 | 6.9e-05 | 4.8e-04 | 0 |
| 0.02 to 0.05 | 5139 | 4.5e-06 | 1.2e-04 | 6.1e-04 | 0 |
| 0.05 to 0.1 | 5732 | 6.0e-06 | 1.8e-04 | 4.4e-04 | 0 |
| 0.1 to 0.3 | 26355 | 7.8e-06 | 1.2e-04 | 9.8e-04 | 0 |
| 0.3 to 99 | 27673 | 8.4e-06 | 5.7e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.8e-06, 8.3e-03, 3.1e-01; after the root step 2.7e-17, 1.5e-16, 4.3e-13.

G1, conditioned points that differ (all seeds): vertex 15552 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 17217 chart 2 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 18032 chart 1 settled 1 fails () exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 20741 chart 49 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.9e-01; vertex 24177 chart 16 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 25150 chart 29 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 196 smallest gap 2.0e-01; vertex 18032 chart 1 settled 1 fails () exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 15552 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 24897 chart 29 settled 0 fails (iii) exact 34 GPU 35 CPU 32 time 70 smallest gap 2.0e-01; vertex 10570 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 72 smallest gap 2.0e-01; vertex 15552 chart 9 settled 0 fails (iii, iv, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 2.0e-01; vertex 19847 chart 3 settled 0 fails (iii, iv) exact 34 GPU 0 CPU 0 time 102 smallest gap 2.0e-01; vertex 21230 chart 49 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.0e-01; vertex 10570 chart 3 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 72 smallest gap 2.0e-01.

## Places

Sheets 3. Punctures: drop 10, collision 0, w_meets 6, total 16. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = -0.5+0i: [2, 1]; y = 1.5+0i: [2, 1]; y = -0.202526+0i: [2, 1]; y = 0.410116+0i: [2, 1]; y = 1.79094+0.0211079i: [2, 1]; y = 1.79094-0.0211079i: [2, 1].

Shortest distinct translation lengths: 1.81304, 2.17122, 2.64341, 3.03890, 3.14845, 3.62608, 3.92230, 3.97247, 4.02936, 4.34245, 4.48227, 4.60715, 4.76944, 4.78064, 4.88723, 4.93394, 5.19674, 5.20553, 5.38890, 5.43912.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 688128 | 51d4480b9c76e05a |
| data/chart_map.png | 18557 | 1500d163fbf14341 |
| data/chart_meta.json | 20198 | 30df87f03f24149b |
| data/conformal_data.js | 13944 | a16bd4cc88563684 |
| data/curve_data.js | 1278 | d2bcca4d8e08da85 |

Total 0.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 9, mono 1, metric 26, group 21, charts 6, page 1, browser 346, gate 108, gate31 112, gate35 126, gate41 115, gate42 107, gate43 106, gate-dyn 74. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.336376, 0.000000 of the disc, score 0.3206, 6 visible regions; 5 of 97 candidates admissible.

Puncture kinds: 10 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8021, disc off centre 0.7882, dynamical plane start 0.9991, off centre 1.0000; before: agreement: disc start 0.8021, disc off centre 0.7882, dynamical plane start 0.9991, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 51d4480b9c76e05a, data/chart_map.png 1500d163fbf14341, data/chart_meta.json 30df87f03f24149b, data/conformal_data.js a16bd4cc88563684, data/curve_data.js d2bcca4d8e08da85. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
