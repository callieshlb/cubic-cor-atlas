Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0053: page for the genus 3 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0053 of A2-m0053, stratum A2, tau [4, 2, 3, 1]. x: position of vertex 3 (census frame of A2-m0053: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0053.json --h 0.06`; builder commit 370040ade; spec sha256 59490a16f35925fa. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 11960, E 35892, F 23928, chi -4, bad edges 0, components 1, links ok True; final mesh: V 32921, E 98775, F 65850, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 1, 'w_meets': 0, 'total': 10}; spec {'drop': 9, 'collision': 1, 'w_meets': 0, 'total': 10} | yes |
| U1 | < 1e-9 | 7.99e-15 (double), 2.47e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.85e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.99e-37; 8 vertex cycles, error 1.65e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference -4.97e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.7818 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8740, median 4.8e-06, max 5.1e-05, over 1e-3: 0; x: n 8740, median 4.8e-06, max 5.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 95391, median 4.9e-06, max 7.7e-05; x: n 95391, median 4.8e-06, max 6.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 3.4e-05, 4.7e-05; max x 5.6e-04, 6.5e-04, 5.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8347; holes 0; 44 charts | yes |
| P1 | < 1e-30 | closing errors 1.03e-81, 1.66e-81, 7.02e-82, 6.25e-82, 9.56e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9584, disc off centre 0.9518, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1642 of 1644 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1611 of 1616 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.1e+03, over 1e-4: 0.11 %, over 1e-3: 0.06 %; cycle used for captures: max 4.1e+03, over 1e-4: 0.11 %, over 1e-3: 0.06 % | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 596948 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1805 conditioned points differ, 195 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1809 conditioned points differ, 191 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1793 conditioned points differ, 207 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1761 settled points differ (in double: 0); conditioned (G1) points left out: 34; G1 on this seed: 4 of 1795 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1769 settled points differ (in double: 0); conditioned (G1) points left out: 42; G1 on this seed: 1 of 1811 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1775 settled points differ (in double: 0); conditioned (G1) points left out: 42; G1 on this seed: 5 of 1817 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1761; G1s: 0 of 1765; left out: 44; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1765; G1s: 1 of 1769; left out: 44; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1757; G1s: 1 of 1759; left out: 36; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 58, 0 of 93, 0 of 2011; conditioned 0 of 58, 0 of 2020, 0 of 2012 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 4595 | 1.3e-04 | 4.0e-04 | 5.6e-04 | 0 |
| 0.02 to 0.05 | 5869 | 4.3e-06 | 4.7e-04 | 6.5e-04 | 0 |
| 0.05 to 0.1 | 4882 | 4.0e-06 | 2.7e-04 | 5.3e-04 | 0 |
| 0.1 to 0.3 | 17737 | 8.3e-06 | 9.6e-05 | 2.9e-04 | 0 |
| 0.3 to 99 | 62265 | 6.2e-06 | 4.5e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.1e-06, 2.3e-01, 1.0e+00; after the root step 3.5e-17, 1.6e-13, 9.6e-01.

G1, conditioned points that differ (all seeds): vertex 20035 chart 29 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.2e-01; vertex 17999 chart 43 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 46 smallest gap 2.3e-01; vertex 5244 chart 6 settled 1 fails () exact 0 GPU 17 CPU 17 time 600 smallest gap 2.0e-01; vertex 19617 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 36 smallest gap 5.3e-01; vertex 309 chart 33 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 4.5e-01; vertex 9649 chart 6 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.0e-01; vertex 15436 chart 32 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.0e-01; vertex 23969 chart 21 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.3e-01; vertex 14707 chart 21 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.2e-01; vertex 24559 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 4.2e-01; vertex 15436 chart 32 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 5.0e-01; vertex 19617 chart 14 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 36 smallest gap 5.3e-01; vertex 20414 chart 12 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 2.8e-01; vertex 6773 chart 42 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.6e-01; vertex 2904 chart 13 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 2.7e-01; vertex 30056 chart 2 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 43 smallest gap 3.6e-01.

## Places

Sheets 4. Punctures: drop 9, collision 1, w_meets 0, total 10. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 1.50184+0i: [2, 1, 1]; y = 0.300098+0.135199i: [2, 1, 1]; y = 0.300098-0.135199i: [2, 1, 1]; y = -0.310783+0.255868i: [2, 1, 1]; y = -0.310783-0.255868i: [2, 1, 1]; y = -0.5+0i: [3, 1]; y = inf: [4].

Shortest distinct translation lengths: 2.35764, 3.05724, 3.45885, 3.47548, 3.67557, 3.87779, 3.90433, 4.24055, 4.44513, 4.50382, 4.71528, 4.71576, 4.85022, 4.98109, 4.99072, 5.16323, 5.67308, 5.73185, 5.75297, 5.76419.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 540672 | 233c1e00fb11ea1d |
| data/chart_map.png | 21039 | fde06a39e5d3a38f |
| data/chart_meta.json | 17975 | 7dfb57c685e2d599 |
| data/conformal_data.js | 16340 | 9e65b2cea41e9897 |
| data/curve_data.js | 922 | d69d014de99ac8ca |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 8, mono 1, metric 14, group 44, charts 5, page 1, browser 591, gate 95, gate31 101, gate35 94, gate41 100, gate42 102, gate43 106, gate-dyn 73. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0053.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 8 honest, 1 with good reduction (D9).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9584, disc off centre 0.9518, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9584, disc off centre 0.9518, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 233c1e00fb11ea1d, data/chart_map.png fde06a39e5d3a38f, data/chart_meta.json 7dfb57c685e2d599, data/conformal_data.js 9e65b2cea41e9897, data/curve_data.js d69d014de99ac8ca. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
