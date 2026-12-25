Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0055: page for the genus 3 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0055 of A2-m0055, stratum A2, tau [2, 1, 3, 4]. x: position of vertex 3 (census frame of A2-m0055: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0055.json --h 0.06`; builder commit 370040ade; spec sha256 b0d5dba8e8563ba7. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 9776, E 29340, F 19560, chi -4, bad edges 0, components 1, links ok True; final mesh: V 32592, E 97788, F 65192, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10}; spec {'drop': 8, 'collision': 1, 'w_meets': 1, 'total': 10} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 1.44e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-15; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.78e-37; 11 vertex cycles, error 1.22e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 7.11e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.6240 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8302, median 4.2e-06, max 4.5e-05, over 1e-3: 0; x: n 8302, median 4.3e-06, max 5.1e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 88960, median 4.2e-06, max 6.6e-05; x: n 88960, median 4.3e-06, max 7.2e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.6e-05, 5.5e-05; max x 1.1e-05, 2.1e-05, 3.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8495; holes 0; 63 charts | yes |
| P1 | < 1e-30 | closing errors 3.27e-81, 3.09e-80, 1.78e-81, 6.47e-81, 8.99e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9861, disc off centre 0.9911, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1728 of 1730 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1728 of 1729 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 839682 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1913 conditioned points differ, 87 unconditioned; page data read in double: 8 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1943 conditioned points differ, 57 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1919 conditioned points differ, 81 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1880 settled points differ (in double: 0); conditioned (G1) points left out: 40; G1 on this seed: 3 of 1920 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1874 settled points differ (in double: 0); conditioned (G1) points left out: 45; G1 on this seed: 5 of 1919 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1883 settled points differ (in double: 0); conditioned (G1) points left out: 38; G1 on this seed: 3 of 1921 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1877; G1s: 1 of 1877; left out: 36; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1909; G1s: 0 of 1909; left out: 34; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1877; G1s: 1 of 1877; left out: 42; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2024, 0 of 2023, 0 of 2025; conditioned 0 of 2024, 0 of 2024, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 1832 | 4.3e-06 | 1.2e-05 | 1.5e-05 | 0 |
| 0.02 to 0.05 | 4284 | 5.0e-06 | 9.8e-01 | 1.0e+00 | 433 |
| 0.05 to 0.1 | 5302 | 4.4e-06 | 1.5e-02 | 1.0e+00 | 57 |
| 0.1 to 0.3 | 20644 | 5.0e-06 | 3.5e-05 | 1.4e-04 | 0 |
| 0.3 to 99 | 56858 | 5.7e-06 | 6.1e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.3e-06, 2.4e-01, 3.2e-01; after the root step 2.2e-17, 2.4e-01, 3.2e-01.

G1, conditioned points that differ (all seeds): vertex 1059 chart 21 settled 1 fails () exact 32 GPU 20 CPU 20 time 183 smallest gap 1.0e+00; vertex 31568 chart 0 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 359 smallest gap 1.0e+00; vertex 28838 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 15509 chart 36 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 261 smallest gap 1.0e+00; vertex 28881 chart 20 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 230 smallest gap 1.0e+00; vertex 26774 chart 12 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 94 smallest gap 1.0e+00; vertex 6215 chart 5 settled 0 fails (iii) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15804 chart 9 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 89 smallest gap 1.0e+00; vertex 12952 chart 53 settled 1 fails () exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 31568 chart 0 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 359 smallest gap 1.0e+00; vertex 17981 chart 27 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 93 smallest gap 1.0e+00; vertex 19180 chart 9 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 112 smallest gap 1.0e+00; vertex 3455 chart 12 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 17981 chart 27 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 93 smallest gap 1.0e+00; vertex 23400 chart 6 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 240 smallest gap 1.0e+00; vertex 15509 chart 36 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 261 smallest gap 1.0e+00; vertex 10088 chart 36 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 3588 chart 12 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 177 smallest gap 1.0e+00; vertex 23432 chart 37 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 172 smallest gap 1.0e+00; vertex 3455 chart 12 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 15510 chart 36 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 3564 chart 12 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 34 smallest gap 1.0e+00; vertex 3588 chart 12 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 177 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 8, collision 1, w_meets 1, total 10. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 1.48646+0.491185i: [2, 1, 1]; y = 1.48646-0.491185i: [2, 1, 1]; y = -0.953979+0.724946i: [2, 1, 1]; y = -0.953979-0.724946i: [2, 1, 1]; y = -0.106555+1.10196i: [2, 1, 1]; y = -0.106555-1.10196i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = 1+0i: [3, 1]; y = inf: [3, 1].

Shortest distinct translation lengths: 2.35777, 3.05723, 3.45862, 3.47580, 3.67581, 3.87770, 3.90405, 4.24036, 4.44514, 4.50367, 4.71527, 4.71554, 4.85024, 4.98060, 4.99085, 5.16334, 5.67292, 5.73212, 5.75306, 5.76421.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 774144 | 1f5178f09e0caf2f |
| data/chart_map.png | 21927 | 051a6c2328713dfd |
| data/chart_meta.json | 25602 | 13ed6dc356343833 |
| data/conformal_data.js | 16370 | f79b2ca84cbc612b |
| data/curve_data.js | 3005 | 88084e0a18f000ae |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 1, cover 4, mono 1, metric 15, group 68, charts 6, page 0, browser 749, gate 178, gate31 174, gate35 187, gate41 174, gate42 175, gate43 168, gate-dyn 154. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0055.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 8 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9861, disc off centre 0.9911, dynamical plane start 0.9996, off centre 1.0000; before: agreement: disc start 0.9861, disc off centre 0.9911, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 1f5178f09e0caf2f, data/chart_map.png 051a6c2328713dfd, data/chart_meta.json 13ed6dc356343833, data/conformal_data.js f79b2ca84cbc612b, data/curve_data.js 88084e0a18f000ae. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
