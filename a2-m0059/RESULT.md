Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0059: page for the genus 5 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0059 of A2-m0059, stratum A2, tau [4, 2, 3, 1]. x: position of vertex 3 (census frame of A2-m0059: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0059.json --h 0.06`; builder commit 370040ade; spec sha256 19e9092d988ede02. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 13520, E 40584, F 27056, chi -8, bad edges 0, components 1, links ok True; final mesh: V 47520, E 142584, F 95056, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13}; spec {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13} | yes |
| U1 | < 1e-9 | 4.87e-13 (double), 2.68e-39 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.54e-37; 17 vertex cycles, error 2.08e-35 | yes |
| U4 | < 1e-8; 0; -8 | area difference 7.11e-14; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.4940 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8140, median 4.1e-06, max 3.1e-05, over 1e-3: 0; x: n 8140, median 3.9e-06, max 3.2e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 128676, median 4.0e-06, max 4.1e-05; x: n 128676, median 3.9e-06, max 3.8e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 8.3e-06, 1.0e-05, 1.5e-05; max x 8.9e-06, 9.9e-06, 1.2e-05 | yes |
| C5 | <= 0.9; 0 | 0.8496; holes 0; 85 charts | yes |
| P1 | < 1e-30 | closing errors 2.06e-81, 1.66e-81, 3.85e-81, 6.13e-82, 7.48e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9701, disc off centre 0.9490, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1672 of 1673 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1615 of 1618 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.0e-02, over 1e-4: 0.17 %, over 1e-3: 0.11 %; cycle used for captures: max 1.5e-02, over 1e-4: 0.17 %, over 1e-3: 0.11 % | yes |
| V3 | < 1e-12 | largest relative F 2.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1135368 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1813 conditioned points differ, 187 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1829 conditioned points differ, 171 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1825 conditioned points differ, 175 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1773 settled points differ (in double: 1); conditioned (G1) points left out: 32; G1 on this seed: 5 of 1805 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1786 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 2 of 1813 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1754 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 4 of 1786 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1790; G1s: 1 of 1792; left out: 23; conditioned points where a change of 1e-14 changes the reference: 13 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1802; G1s: 0 of 1805; left out: 27; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1805; G1s: 0 of 1806; left out: 20; conditioned points where a change of 1e-14 changes the reference: 5 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2021, 0 of 1865; conditioned 0 of 2025, 0 of 2022, 0 of 1877 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 1549 | 4.2e-06 | 3.9e-05 | 5.8e-05 | 0 |
| 0.02 to 0.05 | 6370 | 3.7e-06 | 3.0e-05 | 6.5e-05 | 0 |
| 0.05 to 0.1 | 5216 | 3.7e-06 | 3.2e-05 | 7.5e-05 | 0 |
| 0.1 to 0.3 | 15170 | 4.9e-06 | 3.9e-05 | 1.0e-04 | 0 |
| 0.3 to 99 | 100315 | 5.7e-06 | 3.4e-05 | 1.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.7e-06, 9.0e-03, 1.0e+00; after the root step 2.5e-17, 1.2e-16, 3.1e-12.

G1, conditioned points that differ (all seeds): vertex 26930 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.2e-01; vertex 24683 chart 11 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 34 time 600 smallest gap 2.7e-01; vertex 20010 chart 44 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 1.4e-01; vertex 36937 chart 77 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.2e-01; vertex 2488 chart 82 settled 0 fails (iii) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.6e-01; vertex 2782 chart 56 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.3e-01; vertex 29479 chart 19 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 47 smallest gap 2.1e-01; vertex 32801 chart 56 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.2e-01; vertex 46161 chart 2 settled 0 fails (iii) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.6e-01; vertex 44954 chart 4 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.4e-01; vertex 25593 chart 33 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 4.5e-01; vertex 31387 chart 18 settled 0 fails (iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 3.8e-01; vertex 36937 chart 77 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.2e-01; vertex 37125 chart 29 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 0 time 260 smallest gap 2.3e-01; vertex 28202 chart 10 settled 0 fails (iii, iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 6.8e-01; vertex 41029 chart 4 settled 1 fails () exact 0 GPU 32 CPU 34 time 600 smallest gap 2.3e-01; vertex 25566 chart 41 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 50 smallest gap 2.9e-01; vertex 4611 chart 14 settled 0 fails (iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.9e-01; vertex 19063 chart 23 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 4.4e-01; vertex 46256 chart 74 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 34 time 600 smallest gap 2.9e-01; vertex 14309 chart 4 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.3e-01; vertex 46161 chart 2 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.6e-01.

## Places

Sheets 4. Punctures: drop 11, collision 1, w_meets 1, total 13. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -0.660613+0i: [2, 1, 1]; y = -0.304407+0.412388i: [2, 1, 1]; y = -0.304407-0.412388i: [2, 1, 1]; y = 1.65372+0.457062i: [2, 1, 1]; y = 1.65372-0.457062i: [2, 1, 1]; y = 0.646302+0.741403i: [2, 1, 1]; y = 0.646302-0.741403i: [2, 1, 1]; y = 1.37636+0.8163i: [2, 1, 1]; y = 1.37636-0.8163i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = -0.5+0i: [3, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 2.23221, 3.63654, 3.75846, 4.00363, 4.07088, 4.40818, 4.46442, 4.55834, 4.60820, 4.63624, 4.69738, 4.71320, 4.72487, 4.86324, 4.96781, 5.00643, 5.01486, 5.02495, 5.14544, 5.20505.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1044480 | 4b50915c98bd1ed3 |
| data/chart_map.png | 27028 | dcd9aa0496ea9c38 |
| data/chart_meta.json | 35662 | 8707a39cc02e0e82 |
| data/conformal_data.js | 26954 | 7de19ee751f71501 |
| data/curve_data.js | 1244 | 8bdfbf6c87fac53e |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 0, cover 5, mono 1, metric 38, group 499, charts 8, page 0, browser 530, gate 101, gate31 107, gate35 96, gate41 103, gate42 111, gate43 213, gate-dyn 81. Peak memory of one process 4.2 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0059.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 10 honest, 1 with good reduction (D11).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9701, disc off centre 0.9490, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9701, disc off centre 0.9490, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 4b50915c98bd1ed3, data/chart_map.png dcd9aa0496ea9c38, data/chart_meta.json 8707a39cc02e0e82, data/conformal_data.js 7de19ee751f71501, data/curve_data.js 8bdfbf6c87fac53e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
