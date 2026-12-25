Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0075: page for the genus 3 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0075 of A2-m0075, stratum A2, tau [5, 2, 3, 4, 2]. x: position of vertex 3 (census frame of A2-m0075: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0075.json --h 0.06`; builder commit 370040ade; spec sha256 c86f313d23595311. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 11124, E 33384, F 22256, chi -4, bad edges 0, components 1, links ok True; final mesh: V 31394, E 94194, F 62796, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 7, 'collision': 3, 'w_meets': 0, 'total': 10}; spec {'drop': 7, 'collision': 3, 'w_meets': 0, 'total': 10} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.07e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.06e-36; 9 vertex cycles, error 3.50e-37 | yes |
| U4 | < 1e-8; 0; -4 | area difference -5.04e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9470 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8702, median 4.8e-06, max 4.4e-05, over 1e-3: 0; x: n 8702, median 4.7e-06, max 2.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 91307, median 4.8e-06, max 5.5e-05; x: n 91307, median 4.7e-06, max 2.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.7e-05, 2.3e-05, 3.7e-05; max x 8.4e-05, 1.0e-04, 2.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8265; holes 0; 45 charts | yes |
| P1 | < 1e-30 | closing errors 9.43e-82, 9.65e-82, 7.74e-82, 2.27e-81, 4.49e-82; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1775 of 1775 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1784 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 610763 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 10 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 35 | 0 (seed 35) | 9 of 1977 conditioned points differ, 23 unconditioned; page data read in double: 9 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 11 of 1950 settled points differ (in double: 11); conditioned (G1) points left out: 23; G1 on this seed: 11 of 1973 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 7 of 1958 settled points differ (in double: 7); conditioned (G1) points left out: 14; G1 on this seed: 7 of 1972 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 9 of 1954 settled points differ (in double: 9); conditioned (G1) points left out: 15; G1 on this seed: 9 of 1969 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 6 of 1945; G1s: 6 of 1946; left out: 24; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 9 of 1961; G1s: 9 of 1962; left out: 18; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 9 of 1953; G1s: 9 of 1955; left out: 24; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2914 | 3.7e-06 | 4.7e-05 | 8.2e-05 | 0 |
| 0.02 to 0.05 | 4912 | 3.7e-06 | 3.8e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 4776 | 3.7e-06 | 8.3e-05 | 2.1e-04 | 0 |
| 0.1 to 0.3 | 14452 | 6.2e-06 | 1.0e-04 | 2.3e-04 | 0 |
| 0.3 to 99 | 64212 | 6.7e-06 | 4.5e-05 | 1.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.0e-06, 3.3e-01, 1.0e+00; after the root step 3.5e-17, 4.8e-16, 9.9e-01.

G1, conditioned points that differ (all seeds): vertex 10834 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10832 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10860 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11107 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10780 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10852 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 977 chart 34 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 11074 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 16636 chart 9 settled 0 fails (iii) exact 0 GPU 19 CPU 0 time 600 smallest gap nan; vertex 10834 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10925 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10915 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10881 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10856 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10950 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 977 chart 34 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 11048 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10963 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10915 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10942 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10837 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11019 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10707 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10856 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10768 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10987 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11102 chart 2 settled 1 fails () exact 0 GPU 5 CPU 5 time 600 smallest gap nan; vertex 10878 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11083 chart 2 settled 1 fails () exact 0 GPU 7 CPU 7 time 600 smallest gap nan; vertex 11004 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10853 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 11008 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10768 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10802 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 11027 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10716 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10868 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 11072 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11091 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11050 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11071 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10820 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 11020 chart 2 settled 1 fails () exact 0 GPU 13 CPU 13 time 600 smallest gap nan; vertex 10950 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10724 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10866 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10973 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10816 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 11053 chart 2 settled 1 fails () exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 10738 chart 2 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 10725 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 10863 chart 2 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 7, collision 3, w_meets 0, total 10. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 1.60846+0i: [2, 1, 1]; y = -0.244823+0.0804703i: [2, 1, 1]; y = -0.244823-0.0804703i: [2, 1, 1]; y = 0.289228+0.403952i: [2, 1, 1]; y = 0.289228-0.403952i: [2, 1, 1]; y = -0.5+0i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = inf: [4].

Shortest distinct translation lengths: 3.30271, 3.31983, 3.34862, 3.66926, 3.73492, 3.73852, 3.74920, 3.75787, 4.17717, 4.22851, 4.80868, 4.83294, 4.84347, 4.88200, 5.01864, 5.05393, 5.07185, 5.20175, 5.21391, 5.45334.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 552960 | 8bffd6b9b5b043c3 |
| data/chart_map.png | 21601 | 0b1ec214c9c50596 |
| data/chart_meta.json | 18956 | a06a3fd6dae550ff |
| data/conformal_data.js | 16267 | b8756af3c9f024d1 |
| data/curve_data.js | 979 | b9353b3b3d67c067 |

Total 0.6 MB (limit 10 MB). Seconds per stage: spec 1, cover 5, mono 1, metric 12, group 47, charts 5, page 1, browser 930, gate 121, gate31 118, gate35 106, gate41 105, gate42 118, gate43 105, gate-dyn 83. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0075.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 6 honest, 1 with good reduction (D7).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 8bffd6b9b5b043c3, data/chart_map.png 0b1ec214c9c50596, data/chart_meta.json a06a3fd6dae550ff, data/conformal_data.js b8756af3c9f024d1, data/curve_data.js b9353b3b3d67c067. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
