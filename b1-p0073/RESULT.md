# B1-p0073: page for the genus 7 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0073 of B1-p0073, stratum B1, tau [2, 3, 0, 4, 1]. x: T1 = position of vertex 2 (frame of B1-p0073: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/B1-p0073.json --h 0.06`; builder commit ae8a1e3249; spec sha256 4b2fd9abda6d653e. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 42428, E 127320, F 84880, chi -12, bad edges 0, components 1, links ok True; final mesh: V 95163, E 285525, F 190350, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 41 of 41 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 0, 'w_meets': 18, 'total': 42}; spec {'drop': 24, 'collision': 0, 'w_meets': 18, 'total': 42} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 2.05e-40 (160 bits) | yes |
| U2 | < 1e-8 | -5.68e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.95e-36; 25 vertex cycles, error 1.74e-34 | yes |
| U4 | < 1e-8; 0; -12 | area difference 1.51e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1616 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8149, median 3.9e-06, max 4.0e-05, over 1e-3: 0; x: n 8149, median 4.1e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 258114, median 3.9e-06, max 4.6e-05; x: n 258114, median 4.1e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.8e-05, 1.7e-05; max x 1.5e-05, 1.9e-05, 3.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8712; holes 0; 146 charts | yes |
| P1 | < 1e-30 | closing errors 1.15e-81, 2.45e-81, 6.72e-79, 1.58e-80, 8.94e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9579, disc off centre 0.9618, dynamical plane start 0.9996, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1579 of 1580 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1592 of 1593 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.7e-01, over 1e-4: 1.05 %, over 1e-3: 0.17 %; cycle used for captures: max 2.7e-01, over 1e-4: 1.00 %, over 1e-3: 0.17 % | repair list |
| V3 | < 1e-12 | largest relative F 9.4e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1939406 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1743 conditioned points differ, 257 unconditioned; page data read in double: 1 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1748 conditioned points differ, 252 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1700 conditioned points differ, 300 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1741 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1751 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1689 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 4 of 1702 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1691 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 1 of 1712 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1731; G1s: 0 of 1731; left out: 12; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1738; G1s: 0 of 1739; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1682; G1s: 0 of 1682; left out: 18; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1890, 0 of 1577, 0 of 1816; conditioned 3 of 1931, 0 of 1590, 0 of 1821 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 13167 | 5.6e-06 | 6.2e-03 | 2.7e-02 | 17 |
| 0.02 to 0.05 | 13281 | 5.2e-06 | 8.4e-04 | 2.1e-01 | 27 |
| 0.05 to 0.1 | 12850 | 6.0e-06 | 3.3e-03 | 5.8e-02 | 12 |
| 0.1 to 0.3 | 60851 | 6.5e-06 | 1.5e-04 | 3.4e-02 | 11 |
| 0.3 to 99 | 157794 | 7.0e-06 | 7.6e-05 | 4.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.9e-07, 5.9e-01, 9.7e-01; after the root step 1.8e-17, 5.9e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 42679 chart 72 settled 0 fails (iii) exact 35 GPU 36 CPU 35 time 56 smallest gap 9.9e-02; vertex 63156 chart 93 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 5.9e-02; vertex 85762 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 40 smallest gap 6.5e-02; vertex 77226 chart 43 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 95 smallest gap 6.8e-02; vertex 11162 chart 96 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 62 smallest gap 1.4e-01; vertex 42940 chart 42 settled 0 fails (iii) exact 34 GPU 36 CPU 36 time 84 smallest gap 1.9e-01; vertex 12451 chart 9 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 5.0e-02; vertex 83725 chart 88 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 38 smallest gap 8.6e-02; vertex 7039 chart 138 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 35 smallest gap 6.3e-02; vertex 74089 chart 49 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 57 smallest gap 9.0e-02; vertex 32448 chart 25 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 108 smallest gap 8.2e-03; vertex 21554 chart 123 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 64 smallest gap 9.0e-02; vertex 59787 chart 7 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 1.8e-01; vertex 77623 chart 87 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.1e-01; vertex 85839 chart 87 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 83 smallest gap 6.1e-02; vertex 14266 chart 112 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 2.9e-01.

## Places

Sheets 6. Punctures: drop 24, collision 0, w_meets 18, total 42. 0/0 places: 15. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1]; y = 1.33028+0i: [2, 1, 1, 1, 1]; y = 1.37585+0i: [2, 1, 1, 1, 1]; y = 1.72346+0.00924521i: [2, 1, 1, 1, 1]; y = 1.72346-0.00924521i: [2, 1, 1, 1, 1]; y = -0.533238+0.0814082i: [2, 1, 1, 1, 1]; y = -0.533238-0.0814082i: [2, 1, 1, 1, 1]; y = 0.667007+0.14004i: [2, 1, 1, 1, 1]; y = 0.667007-0.14004i: [2, 1, 1, 1, 1]; y = -0.17289+0.250559i: [2, 1, 1, 1, 1]; y = -0.17289-0.250559i: [2, 1, 1, 1, 1]; y = -0.208336+0.252995i: [2, 1, 1, 1, 1]; y = -0.208336-0.252995i: [2, 1, 1, 1, 1]; y = 1.06914+0.263317i: [2, 1, 1, 1, 1]; y = 1.06914-0.263317i: [2, 1, 1, 1, 1]; y = 0.194641+0.466957i: [2, 1, 1, 1, 1]; y = 0.194641-0.466957i: [2, 1, 1, 1, 1]; y = 0.58839+0.467075i: [2, 1, 1, 1, 1]; y = 0.58839-0.467075i: [2, 1, 1, 1, 1]; y = 1.5+0i: [3, 2, 1]; y = -0.5+0i: [2, 1, 1, 1, 1].

Shortest distinct translation lengths: 2.25867, 2.85746, 3.04827, 3.08991, 3.19919, 3.42086, 3.75922, 4.24003, 4.51735, 4.90816, 5.07867, 5.12335, 5.30435, 5.60023, 5.61399, 5.71492, 5.71964, 5.72898, 5.81297, 5.84796.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1794048 | 465caba46ecb8e02 |
| data/chart_map.png | 32813 | 530255ac61f82b10 |
| data/chart_meta.json | 60688 | 0e0c6218658bf706 |
| data/conformal_data.js | 50028 | fe2bf5cc951f1522 |
| data/curve_data.js | 7854 | 16fb044640a55bf4 |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 3, metric 120, group 434, charts 25, page 1, browser 498, gate 166, gate31 140, gate35 151, gate41 141, gate42 143, gate43 145, gate-dyn 124. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: ['census'].

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.000000, -0.781806 of the disc, score 0.5817, 10 visible regions; 20 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9579, disc off centre 0.9618, dynamical plane start 1.0000, off centre 0.9996; before: agreement: disc start 0.9579, disc off centre 0.9618, dynamical plane start 0.9996, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 465caba46ecb8e02, data/chart_map.png 530255ac61f82b10, data/chart_meta.json 0e0c6218658bf706, data/conformal_data.js fe2bf5cc951f1522, data/curve_data.js 16fb044640a55bf4. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
