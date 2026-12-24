# M1: page for the genus 4 curve (RAW)

**Correction, 2026-12-24 (RAW): 74 of 5243 test points are wrong by the final rule (14.1 per 1000). The older "0 of 5074" in this file is out of date.**

| points of G1t, seeds 41, 42, 43, drawn again on a rebuilt mesh (page data byte-equal) | decided again | same colour as the older reference | sum |
|---|---|---|---|
| points | 346 | 5654 | 6000 |
| counted | 81 | 5162 | 5243 |
| wrong | 65 | 9 | 74 |
| - page undecided, a cycle attracts | 47 | 0 | 47 |
| - page shows another period | 8 | 0 | 8 |
| - marked cycle right, point of the cycle wrong | 10 | 9 | 19 |
| not clear-cut, not counted | 256 | 492 | 748 |
| no exact answer, not counted | 9 | 0 | 9 |

All 6000 points were judged again: exact orbit to step 3000, attracting cycles by exact multiplier, four neighbours at 1e-5. The three seeds share vertices: by distinct positions 68 of 4928 (13.8 per 1000). Of the 74 wrong points 73 had been left out of the older count as not settled, 1 had counted as agreement and 0 as wrong. Not repeated by a second session; near the punctures nothing is counted apart.

Status at the first release (record): **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW.

Independent check (kinds of the 8 degenerate places: confirmed, 7 honest, 1 good reduction). An independent check in high precision at 200 points found a different colour at 9. Random points: 7 of 160, six of them where colours are finely mixed; the seventh is captured only after more than 600 steps, and the page shows it as captured, in the wrong colour. Points near punctures: 2 of 40, one at distance 0.01 from a puncture (finely mixed), one at distance 0.000001 from the point of good reduction. Further points show that the colour round the point of good reduction is wrong up to a distance of 0.000003 in y = p/q; this spot is too small to see without strong magnification.

Member M1 of M1, stratum merge, tau [1, 2, 1]. x: p^2/q. y: p/q, so q = x/y^2, p = x/y; f(z) = 1 + (pz+q)/(z^2(z-1)).

Command: `python3 builder/build.py specs/M1.json --h 0.06`; builder commit 2a6b9cc0; spec sha256 29dcdb22f055ab06. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 10984, E 32970, F 21980, chi -6, bad edges 0, components 1, links ok True; final mesh: V 42793, E 128397, F 85598, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 15 of 15 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 0, 'w_meets': 1, 'total': 9}; spec {'drop': 8} | yes |
| U1 | < 1e-9 | 3.19e-13 (double), 8.46e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.99e-13; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.40e-37; 13 vertex cycles, error 1.65e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -1.71e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.5358 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8256, median 3.7e-06, max 1.9e-05, over 1e-3: 0; x: n 8256, median 4.0e-06, max 4.7e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 118135, median 3.7e-06, max 2.3e-05; x: n 118135, median 4.0e-06, max 7.0e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 9.4e-06, 9.4e-06, 1.1e-05; max x 1.0e-05, 1.4e-05, 2.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8608; holes 0; 122 charts | yes |
| P1 | < 1e-30 | closing errors 0.0, 0.0, 0.0, 0.0, 0.0; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9817, disc off centre 0.9507, dynamical plane start 0.9965, off centre 0.8650 | **NO** |
| V2s start view | raw, no level | 1617 of 1617 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1541 of 1547 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 2.3e-14, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1596855 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1732 conditioned points differ, 268 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 7 of 1753 conditioned points differ, 247 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1740 conditioned points differ, 260 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1702 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 5 of 1743 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1692 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 6 of 1732 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1680 settled points differ (in double: 0); conditioned (G1) points left out: 29; G1 on this seed: 1 of 1709 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1697; G1s: 0 of 1707; left out: 35; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1717; G1s: 0 of 1724; left out: 36; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1706; G1s: 0 of 1713; left out: 34; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1900, 0 of 1919, 0 of 1659; conditioned 0 of 1918, 0 of 1939, 0 of 1675 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2348 | 5.0e-06 | 2.5e-04 | 3.4e-04 | 0 |
| 0.02 to 0.05 | 4560 | 5.1e-06 | 4.6e-03 | 2.1e-02 | 13 |
| 0.05 to 0.1 | 4280 | 5.2e-06 | 4.6e-03 | 9.2e-03 | 0 |
| 0.1 to 0.3 | 15405 | 4.9e-06 | 3.5e-04 | 1.5e-03 | 0 |
| 0.3 to 99 | 91494 | 4.7e-06 | 5.6e-05 | 3.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.5e-07, 1.8e-04, 1.0e+00; after the root step 2.2e-17, 1.7e-16, 1.0e-03.

G1, conditioned points that differ (all seeds): vertex 29876 chart 25 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 7.1e-01; vertex 11855 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.1e-01; vertex 17042 chart 47 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 7.1e-01; vertex 29353 chart 82 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 7.1e-01; vertex 37730 chart 72 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 45 smallest gap 7.1e-01; vertex 7520 chart 19 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 58 smallest gap 7.1e-01; vertex 35413 chart 91 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 34 smallest gap 7.1e-01; vertex 11855 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.1e-01; vertex 17146 chart 34 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.1e-01; vertex 26527 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 7.1e-01; vertex 7642 chart 19 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 78 smallest gap 7.1e-01; vertex 35444 chart 62 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 7.1e-01; vertex 20391 chart 72 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 7.1e-01; vertex 24718 chart 70 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 116 smallest gap 7.1e-01; vertex 5896 chart 31 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 137 smallest gap 7.1e-01; vertex 23076 chart 70 settled 0 fails (iii, iv) exact 33 GPU 0 CPU 33 time 161 smallest gap 7.1e-01; vertex 6247 chart 85 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 74 smallest gap 7.1e-01; vertex 11785 chart 83 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 93 smallest gap 7.1e-01; vertex 36394 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 7.1e-01; vertex 5769 chart 70 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 151 smallest gap 7.1e-01; vertex 251 chart 4 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 24 smallest gap 7.1e-01; vertex 36394 chart 29 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 30 smallest gap 7.1e-01; vertex 4329 chart 20 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 137 smallest gap 7.1e-01; vertex 198 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 37 smallest gap 7.1e-01; vertex 35611 chart 8 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 7.1e-01; vertex 7292 chart 8 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.1e-01; vertex 7573 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 89 smallest gap 7.1e-01; vertex 42198 chart 111 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 77 smallest gap 7.1e-01; vertex 7292 chart 8 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 27 smallest gap 7.1e-01.

## Places

Sheets 3. Punctures: drop 8, collision 0, w_meets 1, total 9. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1]; y = -1+0i: [2, 1]; y = -9+0i: [2, 1]; y = 8.50308+0i: [2, 1]; y = -0.847731+0.162866i: [2, 1]; y = -0.847731-0.162866i: [2, 1]; y = -0.97617+0.336551i: [2, 1]; y = -0.97617-0.336551i: [2, 1]; y = -4.02818+1.83496i: [2, 1]; y = -4.02818-1.83496i: [2, 1]; y = -11.5661+3.86374i: [2, 1]; y = -11.5661-3.86374i: [2, 1].

Shortest distinct translation lengths: 2.60997, 3.17130, 3.54021, 3.55573, 3.69371, 3.71880, 3.77748, 4.22141, 4.22432, 4.46977, 4.56077, 4.63566, 4.63937, 4.67789, 4.90185, 5.21326, 5.21993, 5.44029, 5.55216, 5.58358.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1499136 | 134b61a2579cfb8a |
| data/chart_map.png | 27454 | b9fefbd0aa6196e4 |
| data/chart_meta.json | 47144 | 8f15f40fd42a69ac |
| data/conformal_data.js | 21084 | 4bef4ac0529c4d4c |
| data/curve_data.js | 2037 | aaf47bfb4e18d8d2 |

Total 1.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 14, group 155, charts 9, page 1, browser 136, gate 63, gate31 71, gate35 70, gate41 65, gate42 70, gate43 70, gate-dyn 49. Peak memory of one process 1.7 GB.

Notes from the spec: x = p^2/q, y = p/q (Amendment 5; x = q is too steep beside one puncture for the charts); free is the point f^2(a) = f^2(b) where the two free critical orbits meet, not a critical point (REGISTRATION.md, Amendment 4)
