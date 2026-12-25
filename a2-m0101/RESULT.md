Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0101: page for the genus 4 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0101 of A2-m0101, stratum A2, tau [2, 3, 5, 4, 4]. x: position of vertex 3 (census frame of A2-m0101: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0101.json --h 0.06`; builder commit 761ba26bf; spec sha256 16a35b6e9428c88a. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 25576, E 76746, F 51164, chi -6, bad edges 0, components 1, links ok True; final mesh: V 56143, E 168447, F 112298, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 20 of 20 candidates equal | yes |
| M4 | equal where given | computed {'drop': 27, 'collision': 0, 'w_meets': 0, 'total': 27}; spec {'drop': 27, 'collision': 0, 'w_meets': 0, 'total': 27} | yes |
| U1 | < 1e-9 | 2.84e-14 (double), 4.75e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.56e-13; area 37.699111843077 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.70e-35; 14 vertex cycles, error 2.46e-33 | yes |
| U4 | < 1e-8; 0; -6 | area difference -9.95e-14; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.3343 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7890, median 5.0e-06, max 7.3e-05, over 1e-3: 0; x: n 7890, median 4.4e-06, max 8.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 148245, median 5.0e-06, max 1.1e-04; x: n 148245, median 4.4e-06, max 1.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 3.1e-05, 2.7e-05, 3.8e-05; max x 1.9e-05, 2.9e-05, 2.9e-05 | yes |
| C5 | <= 0.9; 0 | 0.8671; holes 0; 110 charts | yes |
| P1 | < 1e-30 | closing errors 3.91e-81, 2.56e-80, 3.57e-82, 1.18e-81, 8.31e-82; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 0.9909 | yes |
| V2s start view | raw, no level | 1778 of 1779 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1776 of 1778 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.1e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1453073 bytes | yes |
| G1 | 0 (seed 32) | 9 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 3 of 1965 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 5 of 1934 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 6 of 1962 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 9 of 1947 settled points differ (in double: 1); conditioned (G1) points left out: 15; G1 on this seed: 9 of 1962 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 7 of 1950; G1s: 7 of 1950; left out: 19; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 9 of 1942; G1s: 9 of 1942; left out: 24; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 7 of 1947; G1s: 7 of 1947; left out: 18; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5661 | 6.0e-06 | 5.0e-04 | 1.2e-02 | 14 |
| 0.02 to 0.05 | 8033 | 9.2e-06 | 9.2e-01 | 9.9e-01 | 931 |
| 0.05 to 0.1 | 9163 | 1.1e-05 | 8.6e-01 | 1.0e+00 | 1514 |
| 0.1 to 0.3 | 39493 | 9.0e-06 | 5.7e-02 | 1.1e-01 | 1859 |
| 0.3 to 99 | 85807 | 9.2e-06 | 8.0e-05 | 6.6e-02 | 36 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.0e-07, 3.8e-01, 5.5e-01; after the root step 2.0e-17, 3.8e-01, 5.5e-01.

G1, conditioned points that differ (all seeds): vertex 21203 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21136 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21384 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21257 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21131 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21246 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21406 chart 27 settled 0 fails (iii, iv, v) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21141 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 14965 chart 72 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 27695 chart 49 settled 1 fails () exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 21136 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 14948 chart 72 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21116 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21295 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 14800 chart 40 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 21109 chart 74 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21298 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21320 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21364 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 15203 chart 75 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 38519 chart 90 settled 1 fails () exact 0 GPU 17 CPU 17 time 600 smallest gap nan; vertex 21327 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21212 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21394 chart 27 settled 0 fails (iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21162 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21346 chart 27 settled 0 fails (iii) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21195 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 14951 chart 72 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 45977 chart 3 settled 0 fails (iii) exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 21178 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21293 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21378 chart 45 settled 0 fails (iii) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21115 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21206 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21199 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21325 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 15202 chart 75 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21250 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21248 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21182 chart 45 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21014 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 15209 chart 75 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 23842 chart 107 settled 1 fails () exact 0 GPU 18 CPU 18 time 600 smallest gap nan; vertex 21075 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 14948 chart 72 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 21400 chart 27 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 27, collision 0, w_meets 0, total 27. 0/0 places: 13. Cycle types over the branch candidates that are not trivial: y = 0.464641+0i: [2, 1, 1, 1, 1]; y = 1.23697+0i: [2, 1, 1, 1, 1]; y = 1.42469+0i: [2, 1, 1, 1, 1]; y = -0.398499+0.0484202i: [2, 1, 1, 1, 1]; y = -0.398499-0.0484202i: [2, 1, 1, 1, 1]; y = -0.39383+0.196748i: [2, 1, 1, 1, 1]; y = -0.39383-0.196748i: [2, 1, 1, 1, 1]; y = 0.72918+0.43865i: [2, 1, 1, 1, 1]; y = 0.72918-0.43865i: [2, 1, 1, 1, 1]; y = 1.5+0i: [6]; y = -0.5+0i: [4, 2].

Shortest distinct translation lengths: 2.86833, 2.98232, 2.98563, 3.55601, 3.63002, 3.81778, 4.03648, 4.18954, 4.26674, 4.33763, 4.45052, 4.51268, 4.57349, 4.79491, 4.82859, 5.01412, 5.08190, 5.13251, 5.30174, 5.40619.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1351680 | 2e2c36f2e09741cb |
| data/chart_map.png | 27673 | 76ed79cfa33fcbac |
| data/chart_meta.json | 41825 | 97426ca4f566282e |
| data/conformal_data.js | 30099 | 760b9590e30b4643 |
| data/curve_data.js | 13502 | 4682368535246743 |

Total 1.5 MB (limit 10 MB). Seconds per stage: spec 0, cover 18, mono 2, metric 54, group 228, charts 12, page 0, browser 881, gate 137, gate31 127, gate35 135, gate41 128, gate42 131, gate43 138, gate-dyn 90. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0101.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 27 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 0.9909; before: agreement: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 0.9909.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 2e2c36f2e09741cb, data/chart_map.png 76ed79cfa33fcbac, data/chart_meta.json 97426ca4f566282e, data/conformal_data.js 760b9590e30b4643, data/curve_data.js 4682368535246743. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
