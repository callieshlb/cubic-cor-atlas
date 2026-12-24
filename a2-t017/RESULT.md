# A2-t017: page for the genus 3 curve (RAW)

**Correction, 2026-12-24 (RAW): 148 of 5016 test points are wrong by the final rule (29.5 per 1000). The older "0 of 4806" in the table below and the "43 of 4806" of 2026-12-22 are out of date.**

| stored points of G1t, seeds 41, 42, 43 | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 639 | 5361 | 6000 |
| counted | 111 | 4905 | 5016 |
| wrong | 109 | 39 | 148 |
| - page undecided, a cycle attracts | 88 | 0 | 88 |
| - page shows a marked cycle, another cycle attracts | 0 | 36 | 36 |
| - page shows another period | 18 | 0 | 18 |
| - marked cycle right, point of the cycle wrong | 3 | 2 | 5 |
| - colour without support of the exact map | 0 | 1 | 1 |
| not clear-cut, not counted | 525 | 456 | 981 |
| no exact answer, not counted | 3 | 0 | 3 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 138 of 4670 (29.6 per 1000). Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0063 of A2-p0037, A2-p0043, A2-p0063, stratum A2, tau [2, 3, 4, 4, 0]. x: u3 = position of vertex 3 in the P-frame (vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 in the P-frame.

Command: `python3 builder/build.py specs/A2-t017.json --h 0.06 --compare work/X31/develop.npz`; builder commit caf1ee381; spec sha256 136b5f916eb5552e. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 21471, E 64425, F 42950, chi -4, bad edges 0, components 1, links ok True; final mesh: V 37075, E 111237, F 74158, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 38 of 38 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 0, 'w_meets': 23, 'total': 34}; spec gives none | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 1.86e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-15; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.69e-37; 8 vertex cycles, error 5.32e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 8.53e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8143 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8398, median 4.5e-06, max 4.9e-05, over 1e-3: 0; x: n 8398, median 4.8e-06, max 2.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 103827, median 4.5e-06, max 7.4e-05; x: n 103827, median 4.8e-06, max 3.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.4e-05, 4.5e-05; max x 2.3e-04, 2.2e-04, 2.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8637; holes 0; 43 charts | yes |
| P1 | < 1e-30 | closing errors 3.91e-81, 1.04e-80, 2.03e-81, 5.44e-80, 5.15e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9712, disc off centre 0.8786, dynamical plane start 1.0000, off centre 0.9696 | **NO** |
| V2s start view | raw, no level | 1590 of 1591 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1342 of 1344 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 8.4e-01, over 1e-4: 2.05 %, over 1e-3: 0.72 %; cycle used for captures: max 1.3e+00, over 1e-4: 1.61 %, over 1e-3: 0.72 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 596364 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1610 conditioned points differ, 390 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1606 conditioned points differ, 394 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1618 conditioned points differ, 382 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1625 settled points differ (in double: 0); conditioned (G1) points left out: 26; G1 on this seed: 0 of 1651 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1588 settled points differ (in double: 0); conditioned (G1) points left out: 26; G1 on this seed: 1 of 1614 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1593 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 2 of 1631 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1581; G1s: 0 of 1596; left out: 29; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1578; G1s: 0 of 1588; left out: 28; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1595; G1s: 0 of 1605; left out: 23; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| SP-cmp0 | < 0.02 | length spectrum against work/X31/develop.npz: largest relative difference over the 20 shortest 3.27e-04 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2000, 0 of 1400, 0 of 1910; conditioned 0 of 2002, 0 of 1415, 0 of 1914 | yes |
| HP | all; at most 1 in 1000 together if G1t is not 0 (Amendment 12) | 6 of 6 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1 and G1t together: 6 of 9640 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 14947 | 8.9e-06 | 1.7e-04 | 4.1e-04 | 0 |
| 0.02 to 0.05 | 8859 | 6.7e-06 | 2.2e-04 | 6.2e-04 | 0 |
| 0.05 to 0.1 | 7083 | 8.5e-06 | 3.5e-04 | 8.9e-04 | 0 |
| 0.1 to 0.3 | 29082 | 9.0e-06 | 2.7e-04 | 9.1e-04 | 0 |
| 0.3 to 99 | 43734 | 7.1e-06 | 6.4e-05 | 1.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-06, 8.8e-04, 2.0e-01; after the root step 1.8e-17, 8.9e-17, 2.9e-16.

G1, conditioned points that differ (all seeds): vertex 6417 chart 23 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.9e-01; vertex 6417 chart 23 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 5.9e-01; vertex 24766 chart 3 settled 0 fails (iii, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 4.1e-02; vertex 2806 chart 11 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 46 smallest gap 4.5e-01; vertex 20996 chart 30 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 32 time 68 smallest gap 5.6e-01; vertex 3651 chart 1 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 35 smallest gap 3.9e-01; vertex 2806 chart 11 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 46 smallest gap 4.5e-01; vertex 33073 chart 1 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 34 time 158 smallest gap 3.2e-01; vertex 30119 chart 15 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 69 smallest gap 3.1e-01.

## Places

Sheets 3. Punctures: drop 11, collision 0, w_meets 23, total 34. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = 0.742718+0i: [2, 1]; y = 2.22082+0i: [2, 1]; y = 0.594578+0.280141i: [2, 1]; y = 0.594578-0.280141i: [2, 1]; y = 0.690145+0.489571i: [2, 1]; y = 0.690145-0.489571i: [2, 1]; y = 2.23351+2.8709i: [2, 1]; y = 2.23351-2.8709i: [2, 1].

Shortest distinct translation lengths: 3.42303, 3.47859, 3.56578, 3.67121, 3.72079, 3.97420, 4.10950, 4.13664, 4.15760, 4.19575, 4.43698, 4.45350, 4.66263, 4.67026, 4.83567, 4.86070, 4.98311, 5.05670, 5.11573, 5.46211.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 528384 | 431e4456dbbc6c31 |
| data/chart_map.png | 21716 | feb50d2d61c7e64d |
| data/chart_meta.json | 18412 | 3e7b2ce684e3a7dd |
| data/conformal_data.js | 26123 | 8b3b92412895b255 |
| data/curve_data.js | 1729 | 0237628b3da28850 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 12, mono 1, metric 7, group 32, charts 8, page 1, browser 190, gate 82, gate31 84, gate35 84, gate41 82, gate42 80, gate43 86, gate-dyn 50. Peak memory of one process 2.0 GB.

Notes from the spec: map = s o f, f the map of A2-p0037, s = double transposition (0, 3, 2, 4) of its image points; new vertex i = old vertex [0, 1, 3, 4, 2]

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, score 0.5772, 9 visible regions; 36 of 97 candidates admissible.

Puncture kinds: all 11 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9712, disc off centre 0.8786, dynamical plane start 1.0000, off centre 0.9696; before: agreement: disc start 0.9712, disc off centre 0.8786, dynamical plane start 1.0000, off centre 0.9696.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 431e4456dbbc6c31, data/chart_map.png feb50d2d61c7e64d, data/chart_meta.json 3e7b2ce684e3a7dd, data/conformal_data.js 8b3b92412895b255, data/curve_data.js 0237628b3da28850. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
