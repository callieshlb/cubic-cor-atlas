# A1-p0149: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0149 of A1-p0149, stratum A1, tau [0, 3, 4, 1, 5, 0]. x: position of vertex 4 (frame of A1-p0149: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0149.json --h 0.06`; builder commit 7472c1b0c; spec sha256 c95ba9570787b2cd. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 55611, E 166869, F 111246, chi -12, bad edges 0, components 1, links ok True; final mesh: V 100022, E 300102, F 200068, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 64 of 64 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 0, 'w_meets': 34, 'total': 56}; spec {'drop': 22, 'collision': 0, 'w_meets': 34, 'total': 56} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.87e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.56e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.79e-36; 27 vertex cycles, error 2.99e-35 | yes |
| U4 | < 1e-8; 0; -12 | area difference 3.98e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.1607 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8270, median 3.9e-06, max 4.2e-05, over 1e-3: 0; x: n 8270, median 4.1e-06, max 3.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 276263, median 3.9e-06, max 6.4e-05; x: n 276263, median 4.1e-06, max 4.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.2e-05, 3.4e-05; max x 1.6e-04, 4.0e-04, 4.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8963; holes 0; 172 charts | yes |
| P1 | < 1e-30 | closing errors 1.5e-80, 7.58e-81, 6.02e-80, 1.75e-79, 2.13e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9889, disc off centre 0.9828, dynamical plane start 0.9661, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1673 of 1675 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1683 of 1688 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e-01, over 1e-4: 0.55 %, over 1e-3: 0.17 %; cycle used for captures: max 5.3e-02, over 1e-4: 0.55 %, over 1e-3: 0.17 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2275962 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1871 conditioned points differ, 129 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1877 conditioned points differ, 123 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1874 conditioned points differ, 126 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1840 settled points differ (in double: 1); conditioned (G1) points left out: 40; G1 on this seed: 4 of 1880 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1841 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 2 of 1868 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1843 settled points differ (in double: 0); conditioned (G1) points left out: 31; G1 on this seed: 6 of 1874 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1842; G1s: 0 of 1842; left out: 29; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1852; G1s: 0 of 1852; left out: 25; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1844; G1s: 0 of 1844; left out: 30; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2019, 0 of 631, 0 of 1556; conditioned 0 of 2020, 14 of 764, 0 of 1582 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25968 | 7.0e-06 | 7.1e-01 | 1.0e+00 | 799 |
| 0.02 to 0.05 | 16961 | 6.2e-06 | 3.3e-04 | 3.6e-02 | 24 |
| 0.05 to 0.1 | 15391 | 7.1e-06 | 2.8e-04 | 6.1e-04 | 0 |
| 0.1 to 0.3 | 56501 | 7.4e-06 | 1.5e-04 | 5.8e-04 | 0 |
| 0.3 to 99 | 161236 | 6.5e-06 | 4.6e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.1e-07, 9.2e-01, 9.9e-01; after the root step 2.2e-17, 9.2e-01, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 77662 chart 110 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 108 smallest gap 7.1e-01; vertex 23526 chart 78 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 72 smallest gap 5.8e-01; vertex 16417 chart 78 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 30 smallest gap 5.7e-01; vertex 74650 chart 1 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 36 smallest gap 2.4e-01; vertex 6759 chart 20 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 299 smallest gap 5.9e-01; vertex 23364 chart 6 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 27 smallest gap 2.9e-01; vertex 47073 chart 69 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 32 smallest gap 6.3e-01; vertex 5599 chart 1 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 74 smallest gap 2.8e-01; vertex 16380 chart 66 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 87 smallest gap 7.1e-01; vertex 71178 chart 131 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 51 smallest gap 7.1e-01; vertex 13397 chart 64 settled 1 fails () exact 32 GPU 33 CPU 32 time 23 smallest gap 7.1e-01; vertex 46859 chart 114 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 101 smallest gap 2.2e-01; vertex 77778 chart 23 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 25 smallest gap 6.7e-01; vertex 56555 chart 131 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 26 smallest gap 7.1e-01; vertex 13739 chart 20 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 72 smallest gap 5.6e-01; vertex 61685 chart 110 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 50 smallest gap 7.1e-01; vertex 61740 chart 13 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 59 smallest gap 4.0e-01; vertex 13397 chart 64 settled 1 fails () exact 32 GPU 33 CPU 32 time 23 smallest gap 7.1e-01; vertex 89860 chart 6 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 25 smallest gap 2.5e-01; vertex 61893 chart 63 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 5.9e-01; vertex 82024 chart 32 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 24 smallest gap 7.1e-01; vertex 35740 chart 88 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 62 smallest gap 3.1e-01.

## Places

Sheets 5. Punctures: drop 22, collision 0, w_meets 34, total 56. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -0.148144+0i: [2, 1, 1, 1]; y = 0.0730574+0i: [2, 1, 1, 1]; y = 0.885878+0i: [2, 1, 1, 1]; y = 1.11211+0i: [2, 1, 1, 1]; y = 5.43043+0i: [2, 1, 1, 1]; y = -3.08496+0.0347582i: [2, 1, 1, 1]; y = -3.08496-0.0347582i: [2, 1, 1, 1]; y = 0.817235+0.145225i: [2, 1, 1, 1]; y = 0.817235-0.145225i: [2, 1, 1, 1]; y = 2.01484+0.156683i: [2, 1, 1, 1]; y = 2.01484-0.156683i: [2, 1, 1, 1]; y = 1.87492+0.386092i: [2, 1, 1, 1]; y = 1.87492-0.386092i: [2, 1, 1, 1]; y = 0.240177+0.656045i: [2, 1, 1, 1]; y = 0.240177-0.656045i: [2, 1, 1, 1]; y = -1.51389+0.7399i: [2, 1, 1, 1]; y = -1.51389-0.7399i: [2, 1, 1, 1]; y = -1.02499+0.869113i: [2, 1, 1, 1]; y = -1.02499-0.869113i: [2, 1, 1, 1]; y = inf: [3, 1, 1].

Shortest distinct translation lengths: 3.53631, 3.79889, 4.02157, 4.38284, 4.48910, 4.49520, 4.71616, 4.77765, 4.81435, 4.92526, 4.93208, 4.96961, 4.99611, 5.00218, 5.03529, 5.12307, 5.23451, 5.33845, 5.37620, 5.53519.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2113536 | b4b7e710c01bef0a |
| data/chart_map.png | 34543 | d31f71b2fb2f09f6 |
| data/chart_meta.json | 69151 | 34ed6d9abca3bd82 |
| data/conformal_data.js | 56785 | c163760a8a12e208 |
| data/curve_data.js | 25467 | fd71df97d1b69d42 |

Total 2.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 50, mono 4, metric 195, group 450, charts 34, page 1, browser 326, gate 181, gate31 146, gate35 162, gate41 132, gate42 132, gate43 161, gate-dyn 90. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus: census (RAW), record 2d131385 (F:A=7, F:B=n/f, G:A=7, G:B=n/f (G = F)); one session, not checked independently. Generated in runs/2026-12-22-mesh-2 (branch atlas-mesh-2) with the scripts named above; punctures: punctures.json of that folder.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.523398, -0.302184 of the disc, score 0.4519, 6 visible regions; 14 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9889, disc off centre 0.9828, dynamical plane start 0.9991, off centre 1.0000; before: agreement: disc start 0.9889, disc off centre 0.9828, dynamical plane start 0.9661, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b4b7e710c01bef0a, data/chart_map.png d31f71b2fb2f09f6, data/chart_meta.json 34ed6d9abca3bd82, data/conformal_data.js c163760a8a12e208, data/curve_data.js fd71df97d1b69d42. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
