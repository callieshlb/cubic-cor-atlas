# B1-p0106: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, HP; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0106 of B1-p0106, stratum B1, tau [2, 3, 4, 5, 1, 3]. x: x = T2 = position of vertex 2 (normal form B1: vertex 0 at 0, vertex 1 at 1, f = mu o h, h = 3z^2 - 2z^3). y: y = T3 = position of vertex 3 (same frame).

Commands: page/surface/B1-p0106.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 5cb9dcbbdb0207c9. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 55505, E 166545, F 111030, chi -10, bad edges 0, components 1, links ok True; final mesh: V 104037, E 312141, F 208094, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 44 of 44 candidates equal | yes |
| M4 | equal where given | computed {'drop': 23, 'collision': 7, 'w_meets': 20, 'total': 50}; spec {'drop': 23, 'collision': 7, 'w_meets': 20, 'total': 50} | yes |
| U1 | < 1e-9 | 2.40e-13 (double), 4.91e-40 (160 bits) | yes |
| U2 | < 1e-8 | -7.11e-14; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.48e-35; 19 vertex cycles, error 2.59e-33 | yes |
| U4 | < 1e-8; 0; -10 | area difference -3.00e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.7625 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7929, median 4.0e-06, max 7.2e-05, over 1e-3: 0; x: n 7929, median 4.3e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 274356, median 3.9e-06, max 9.8e-05; x: n 274356, median 4.3e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.5e-05, 1.9e-05, 1.8e-05; max x 2.5e-05, 5.2e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8905; holes 0; 172 charts | yes |
| P1 | < 1e-30 | closing errors 5.08e-81, 2.67e-81, 4.78e-79, 3.37e-78, 4.23e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1791 of 1791 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2263625 bytes | yes |
| G1 | 0 (seed 32) | 3 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1984 conditioned points differ, 16 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1984 conditioned points differ, 16 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1966 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 1 of 1977 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1976 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 2 of 1985 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1980 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 0 of 1987 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1984; G1s: 3 of 1984; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1981; G1s: 1 of 1981; left out: 3; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1973; G1s: 0 of 1973; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 4 of 9 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 3 of 5922, G1: 6 of 5959 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 22811 | 1.2e-05 | 3.1e-03 | 1.0e+00 | 114 |
| 0.02 to 0.05 | 16156 | 1.2e-05 | 9.5e-04 | 4.8e-01 | 49 |
| 0.05 to 0.1 | 17495 | 7.5e-06 | 3.4e-03 | 9.2e-03 | 0 |
| 0.1 to 0.3 | 79846 | 6.8e-06 | 6.5e-04 | 7.6e-02 | 232 |
| 0.3 to 99 | 137866 | 8.3e-06 | 7.5e-05 | 3.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-08, 4.9e-04, 1.0e+00; after the root step 1.3e-17, 8.8e-17, 1.8e-16.

G1, conditioned points that differ (all seeds): vertex 44598 chart 95 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 44934 chart 158 settled 1 fails () exact 11 GPU 0 CPU 11 time 600 smallest gap nan; vertex 44929 chart 158 settled 1 fails () exact 11 GPU 0 CPU 11 time 600 smallest gap nan; vertex 44924 chart 158 settled 1 fails () exact 11 GPU 0 CPU 11 time 600 smallest gap nan; vertex 90621 chart 72 settled 0 fails (iii) exact 0 GPU 23 CPU 23 time 600 smallest gap nan; vertex 44879 chart 39 settled 0 fails (iii) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 45267 chart 127 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 45432 chart 139 settled 1 fails () exact 11 GPU 0 CPU 11 time 600 smallest gap nan; vertex 45432 chart 139 settled 1 fails () exact 11 GPU 0 CPU 11 time 600 smallest gap nan.

## Places

Sheets 7. Punctures: drop 23, collision 7, w_meets 20, total 50. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1, 1, 1]; y = 0.233938+0i: [2, 1, 1, 1, 1, 1]; y = 1.41461+0i: [2, 1, 1, 1, 1, 1]; y = 1.43794+0i: [2, 1, 1, 1, 1, 1]; y = 1.51366+0i: [2, 1, 1, 1, 1, 1]; y = 1.48892+0.00321174i: [2, 1, 1, 1, 1, 1]; y = 1.48892-0.00321174i: [2, 1, 1, 1, 1, 1]; y = 0.603452+0.00394791i: [2, 1, 1, 1, 1, 1]; y = 0.603452-0.00394791i: [2, 1, 1, 1, 1, 1]; y = 0.601029+0.109024i: [2, 1, 1, 1, 1, 1]; y = 0.601029-0.109024i: [2, 1, 1, 1, 1, 1]; y = 0.293386+0.163896i: [2, 1, 1, 1, 1, 1]; y = 0.293386-0.163896i: [2, 1, 1, 1, 1, 1]; y = 0.268286+0.209155i: [2, 1, 1, 1, 1, 1]; y = 0.268286-0.209155i: [2, 1, 1, 1, 1, 1]; y = 1.51725+0.705151i: [2, 1, 1, 1, 1, 1]; y = 1.51725-0.705151i: [2, 1, 1, 1, 1, 1]; y = 1.68704+1.43375i: [2, 1, 1, 1, 1, 1]; y = 1.68704-1.43375i: [2, 1, 1, 1, 1, 1]; y = 1.68028+1.59348i: [2, 1, 1, 1, 1, 1]; y = 1.68028-1.59348i: [2, 1, 1, 1, 1, 1]; y = 1.5+0i: [4, 1, 1, 1].

Shortest distinct translation lengths: 3.01814, 3.04088, 3.52581, 3.92783, 3.99776, 4.06655, 4.09330, 4.14742, 4.23125, 4.34048, 4.42956, 4.47456, 4.54660, 4.54901, 4.58636, 4.72465, 4.92806, 5.20425, 5.26620, 5.63450.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2113536 | 44db41b30aab3421 |
| data/chart_map.png | 32150 | 888cb0c1eca0f34c |
| data/chart_meta.json | 68599 | 34d635444d9fe194 |
| data/conformal_data.js | 46914 | 72cba4c2d5e9dc1a |
| data/curve_data.js | 11835 | 2ef00d1e12869905 |

Total 2.3 MB (limit 10 MB). Seconds per stage: browser 1135. Peak memory of one process 0.1 GB.

Notes from the spec: model over Q: 4x4 minors of the arrow matrix, saturated, minAssGTZ (one prime of dimension 1), eliminant in (T2, T3); T1 = (-T2^2*T3^2 + 2*T2^2*T3 + 2*T2*T3^2 - 3*T2*T3)/(2*T2^2*T3^2 - 4*T2^2*T3 + 2*T2^2 - 4*T2*T3^2 + 8*T2*T3 - 3*T2 + 2*T3^2 - 3*T3)

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 23 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 44db41b30aab3421, data/chart_map.png 888cb0c1eca0f34c, data/chart_meta.json 34d635444d9fe194, data/conformal_data.js 72cba4c2d5e9dc1a, data/curve_data.js 2ef00d1e12869905. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
