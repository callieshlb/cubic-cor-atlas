Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0103: page for the genus 4 curve (RAW)

Status: **HELD, STOP: failed G1t seed 43; FAILED and shown: G1**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0103 of A2-m0103, stratum A2, tau [2, 3, 3, 4, 5]. x: position of vertex 4 (census frame of A2-m0103: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A2-m0103.json --h 0.06`; builder commit 370040ade; spec sha256 b620ea49be1fb258. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 12178, E 36552, F 24368, chi -6, bad edges 0, components 1, links ok True; final mesh: V 40151, E 120471, F 80314, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 11 of 11 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 0, 'total': 12}; spec {'drop': 11, 'collision': 1, 'w_meets': 0, 'total': 12} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 2.52e-40 (160 bits) | yes |
| U2 | < 1e-8 | 5.68e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.27e-37; 14 vertex cycles, error 4.91e-36 | yes |
| U4 | < 1e-8; 0; -6 | area difference -5.20e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.2635 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8218, median 4.1e-06, max 5.4e-05, over 1e-3: 0; x: n 8218, median 4.0e-06, max 4.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 110731, median 4.1e-06, max 6.6e-05; x: n 110731, median 4.0e-06, max 4.5e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.6e-05, 2.2e-05; max x 9.6e-06, 1.3e-05, 1.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8354; holes 0; 68 charts | yes |
| P1 | < 1e-30 | closing errors 3.96e-81, 2.32e-81, 4.27e-81, 9.04e-82, 9.63e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1796 of 1796 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1784 of 1784 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 912009 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1988 conditioned points differ, 12 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1969 conditioned points differ, 31 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1980 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 0 of 1992 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1958 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 1 of 1971 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1972 settled points differ (in double: 1); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1983 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1966; G1s: 1 of 1966; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1982; G1s: 0 of 1982; left out: 6; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1949; G1s: 0 of 1949; left out: 20; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 7, 0 of 2025, 0 of 2025; conditioned 0 of 7, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 2054 | 6.2e-06 | 4.6e-05 | 8.6e-05 | 0 |
| 0.02 to 0.05 | 6050 | 4.3e-06 | 2.9e-05 | 7.3e-05 | 0 |
| 0.05 to 0.1 | 5537 | 4.2e-06 | 3.0e-05 | 5.1e-05 | 0 |
| 0.1 to 0.3 | 17186 | 5.2e-06 | 3.3e-05 | 7.7e-05 | 0 |
| 0.3 to 99 | 79852 | 6.3e-06 | 4.4e-05 | 1.9e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.8e-06, 1.6e-01, 1.0e+00; after the root step 1.8e-17, 1.3e-16, 1.0e-12.

G1, conditioned points that differ (all seeds): vertex 23079 chart 22 settled 1 fails () exact 0 GPU 24 CPU 0 time 600 smallest gap nan; vertex 35943 chart 66 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 22282 chart 15 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 11, collision 1, w_meets 0, total 12. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = 0.54505+0.114927i: [2, 1, 1]; y = 0.54505-0.114927i: [2, 1, 1]; y = 1.46619+0.173141i: [2, 1, 1]; y = 1.46619-0.173141i: [2, 1, 1]; y = 1.04736+0.694239i: [2, 1, 1]; y = 1.04736-0.694239i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = 1+0i: [2, 1, 1]; y = inf: [4].

Shortest distinct translation lengths: 3.38310, 3.54533, 3.54642, 3.75214, 3.97574, 4.13589, 4.17304, 4.17350, 4.33450, 4.43355, 4.53193, 4.53686, 4.61226, 4.68973, 4.75585, 4.79358, 5.06334, 5.12207, 5.45961, 5.56387.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 835584 | 727ec113bb3e80a9 |
| data/chart_map.png | 25357 | 6b8f4836c4e13a08 |
| data/chart_meta.json | 28026 | c44ab0759a83f15e |
| data/conformal_data.js | 21875 | 8f27f18963ebfd0c |
| data/curve_data.js | 1167 | ff2669ad8a66cdba |

Total 0.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 36, group 246, charts 8, page 1, browser 1140, gate 105, gate31 110, gate35 224, gate41 120, gate42 122, gate43 109, gate-dyn 178. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0103.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 11 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 727ec113bb3e80a9, data/chart_map.png 6b8f4836c4e13a08, data/chart_meta.json c44ab0759a83f15e, data/conformal_data.js 8f27f18963ebfd0c, data/curve_data.js ff2669ad8a66cdba. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
