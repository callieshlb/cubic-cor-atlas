Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0048: page for the genus 2 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0048 of A2-m0048, stratum A2, tau [2, 3, 1, 4]. x: position of vertex 3 (census frame of A2-m0048: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0048.json --h 0.06`; builder commit 713c9c744; spec sha256 c25fda2100908e9c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 7237, E 21717, F 14478, chi -2, bad edges 0, components 1, links ok True; final mesh: V 19554, E 58668, F 39112, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 10 of 10 candidates equal | yes |
| M4 | equal where given | computed {'drop': 9, 'collision': 1, 'w_meets': 0, 'total': 10}; spec {'drop': 9, 'collision': 1, 'w_meets': 0, 'total': 10} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 2.00e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.62e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.69e-37; 5 vertex cycles, error 9.75e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference -1.14e-13; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2047 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7790, median 5.4e-06, max 1.1e-04, over 1e-3: 0; x: n 7790, median 5.5e-06, max 8.0e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 50409, median 5.4e-06, max 1.1e-04; x: n 50409, median 5.4e-06, max 9.5e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.4e-05, 2.6e-05; max x 1.2e-05, 1.7e-05, 2.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8411; holes 0; 26 charts | yes |
| P1 | < 1e-30 | closing errors 2.27e-81, 1.96e-80, 2.91e-81, 4.5e-81, 3.76e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1732 of 1733 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1728 of 1729 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.3e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 359664 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1904 conditioned points differ, 96 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1911 conditioned points differ, 89 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1910 conditioned points differ, 90 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1836 settled points differ (in double: 0); conditioned (G1) points left out: 76; G1 on this seed: 1 of 1912 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1843 settled points differ (in double: 0); conditioned (G1) points left out: 66; G1 on this seed: 4 of 1909 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1840 settled points differ (in double: 0); conditioned (G1) points left out: 65; G1 on this seed: 2 of 1905 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1826; G1s: 1 of 1826; left out: 78; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1851; G1s: 2 of 1851; left out: 60; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1845; G1s: 1 of 1845; left out: 65; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 1417 | 5.5e-06 | 1.5e-05 | 2.0e-05 | 0 |
| 0.02 to 0.05 | 3065 | 4.6e-06 | 1.5e-05 | 2.1e-05 | 0 |
| 0.05 to 0.1 | 3206 | 4.9e-06 | 1.8e-05 | 2.9e-05 | 0 |
| 0.1 to 0.3 | 18274 | 7.5e-06 | 8.2e-05 | 4.3e-04 | 0 |
| 0.3 to 99 | 24418 | 1.2e-05 | 1.0e-04 | 2.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-06, 2.8e-05, 1.7e-04; after the root step 1.7e-17, 9.1e-17, 1.5e-16.

G1, conditioned points that differ (all seeds): vertex 11628 chart 20 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 11243 chart 20 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 4497 chart 0 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 11243 chart 20 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 15792 chart 7 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 3055 chart 16 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 7769 chart 19 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 2459 chart 15 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 19138 chart 21 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 14900 chart 24 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 11243 chart 20 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 2459 chart 15 settled 0 fails (iii) exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 14183 chart 16 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 3701 chart 17 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 4497 chart 0 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 11243 chart 20 settled 0 fails (iii) exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 3047 chart 16 settled 0 fails (iii) exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 15782 chart 1 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 9, collision 1, w_meets 0, total 10. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -1.14315+0.439555i: [2, 1]; y = -1.14315-0.439555i: [2, 1]; y = 0.309816+1.18491i: [2, 1]; y = 0.309816-1.18491i: [2, 1]; y = 1.5+0i: [3]; y = 1+0i: [3].

Shortest distinct translation lengths: 1.95416, 2.71332, 3.37173, 3.76553, 3.78843, 3.78865, 3.90832, 4.61199, 4.61224, 4.62459, 5.09657, 5.09694, 5.17028, 5.41198, 5.41224, 5.42665, 5.48529, 5.72158, 5.77609, 5.78171.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 319488 | d1c63f42189a337e |
| data/chart_map.png | 15922 | cadb2448b8c66ab3 |
| data/chart_meta.json | 10776 | 4ffda84efadee6af |
| data/conformal_data.js | 11734 | bca8b3682fe79b3e |
| data/curve_data.js | 1744 | 14d37ba663b456a3 |

Total 0.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 4, mono 1, metric 15, group 17, charts 5, page 1, browser 1114, gate 134, gate31 125, gate35 116, gate41 116, gate42 115, gate43 115, gate-dyn 74. Peak memory of one process 1.8 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0048.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 7 honest, 2 with good reduction (D8, D9).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9994, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d1c63f42189a337e, data/chart_map.png cadb2448b8c66ab3, data/chart_meta.json 4ffda84efadee6af, data/conformal_data.js bca8b3682fe79b3e, data/curve_data.js 14d37ba663b456a3. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
