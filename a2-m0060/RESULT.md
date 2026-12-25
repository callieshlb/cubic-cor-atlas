Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

# A2-m0060: page for the genus 5 curve (RAW)

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-m0060 of A2-m0060, stratum A2, tau [0, 2, 3, 4]. x: position of vertex 3 (census frame of A2-m0060: vertex 0 at infinity, vertex 1 at 0, vertex 2 at 1). y: position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-m0060.json --h 0.06`; builder commit 370040ade; spec sha256 48e66871cba3404c. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 14552, E 43680, F 29120, chi -8, bad edges 0, components 1, links ok True; final mesh: V 49111, E 147357, F 98238, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 14 of 14 candidates equal | yes |
| M4 | equal where given | computed {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13}; spec {'drop': 11, 'collision': 1, 'w_meets': 1, 'total': 13} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 1.25e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.14e-13; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.34e-36; 16 vertex cycles, error 1.84e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference 2.22e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7905 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8688, median 3.9e-06, max 4.6e-05, over 1e-3: 0; x: n 8688, median 4.0e-06, max 7.9e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 141526, median 4.0e-06, max 7.7e-05; x: n 141526, median 4.0e-06, max 1.3e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.0e-05, 1.7e-05, 3.1e-05; max x 1.2e-05, 1.4e-05, 2.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8480; holes 0; 89 charts | yes |
| P1 | < 1e-30 | closing errors 8.24e-81, 5.4e-81, 4.18e-81, 6.61e-82, 2.46e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9895, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1749 of 1751 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1767 of 1772 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 2.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1185704 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1968 conditioned points differ, 32 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1949 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 2 of 1966 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1925 settled points differ (in double: 0); conditioned (G1) points left out: 23; G1 on this seed: 2 of 1948 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1936 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 3 of 1955 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1942; G1s: 0 of 1942; left out: 26; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1933; G1s: 0 of 1933; left out: 23; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1942; G1s: 0 of 1942; left out: 23; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2021, 0 of 2025; conditioned 0 of 2025, 0 of 2021, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 3470 | 3.6e-06 | 1.9e-05 | 2.9e-05 | 0 |
| 0.02 to 0.05 | 7282 | 3.5e-06 | 1.8e-05 | 4.9e-05 | 0 |
| 0.05 to 0.1 | 6814 | 3.9e-06 | 3.0e-05 | 8.1e-05 | 0 |
| 0.1 to 0.3 | 16854 | 5.0e-06 | 7.4e-05 | 1.7e-04 | 0 |
| 0.3 to 99 | 107038 | 6.4e-06 | 4.6e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.4e-06, 2.5e-02, 1.0e+00; after the root step 2.3e-17, 1.1e-16, 2.0e-16.

G1, conditioned points that differ (all seeds): vertex 11377 chart 51 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 257 smallest gap 1.0e+00; vertex 39800 chart 59 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 187 smallest gap 1.0e+00; vertex 42482 chart 79 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 73 smallest gap 1.0e+00; vertex 27330 chart 29 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 254 smallest gap 1.0e+00; vertex 27802 chart 82 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 86 smallest gap 1.0e+00; vertex 3661 chart 82 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 79 smallest gap 1.0e+00; vertex 39800 chart 59 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 187 smallest gap 1.0e+00; vertex 27330 chart 29 settled 1 fails () exact 32 GPU 0 CPU 32 time 254 smallest gap 1.0e+00; vertex 2807 chart 79 settled 1 fails () exact 32 GPU 0 CPU 32 time 90 smallest gap 1.0e+00; vertex 9042 chart 85 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 205 smallest gap 1.0e+00; vertex 22549 chart 15 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 376 smallest gap 1.0e+00; vertex 3661 chart 82 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 79 smallest gap 1.0e+00; vertex 11377 chart 51 settled 0 fails (iv) exact 32 GPU 0 CPU 32 time 257 smallest gap 1.0e+00; vertex 8790 chart 30 settled 1 fails () exact 32 GPU 0 CPU 32 time 61 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 11, collision 1, w_meets 1, total 13. 0/0 places: 2. Cycle types over the branch candidates that are not trivial: y = -0.5+0i: [2, 1, 1]; y = -0.394419+0i: [2, 1, 1]; y = -0.541406+0.0316499i: [2, 1, 1]; y = -0.541406-0.0316499i: [2, 1, 1]; y = 0.621415+0.107208i: [2, 1, 1]; y = 0.621415-0.107208i: [2, 1, 1]; y = 1.41908+0.21084i: [2, 1, 1]; y = 1.41908-0.21084i: [2, 1, 1]; y = 0.98206+0.482864i: [2, 1, 1]; y = 0.98206-0.482864i: [2, 1, 1]; y = 1.5+0i: [2, 2]; y = 1+0i: [2, 1, 1]; y = inf: [4].

Shortest distinct translation lengths: 2.23174, 3.63647, 3.75829, 4.00348, 4.07098, 4.40864, 4.46348, 4.55824, 4.60801, 4.63661, 4.69758, 4.71354, 4.72461, 4.86308, 4.96786, 5.00673, 5.01487, 5.02495, 5.14572, 5.20514.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1093632 | 0a86a0e0fac2cfe2 |
| data/chart_map.png | 27687 | e6b839e1ec21ab5b |
| data/chart_meta.json | 36319 | 0445e6d23c95e8cc |
| data/conformal_data.js | 26962 | eab975af8d7ac38c |
| data/curve_data.js | 1104 | b7aa9d2317979efa |

Total 1.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 48, group 535, charts 8, page 0, browser 725, gate 88, gate31 100, gate35 99, gate41 103, gate42 109, gate43 108, gate-dyn 80. Peak memory of one process 4.1 GB.

Notes from the spec: RAW. Exact checks E1-E5: specs_log/A2-m0060.json.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 11 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9895, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9895, disc off centre 0.9911, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 0a86a0e0fac2cfe2, data/chart_map.png e6b839e1ec21ab5b, data/chart_meta.json 0445e6d23c95e8cc, data/conformal_data.js eab975af8d7ac38c, data/curve_data.js b7aa9d2317979efa. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
