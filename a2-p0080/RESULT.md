# A2-p0080: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 43, HP; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0080 of A2-p0080, stratum A2, tau [0, 2, 3, 4, 1]. x: u3 = position of vertex 3 (P-frame of A2-p0080: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Commands: page/surface/A2-p0080.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 ed0454acd36d3f85. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 50242, E 150756, F 100504, chi -10, bad edges 0, components 1, links ok True; final mesh: V 84282, E 252876, F 168584, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 71 of 71 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 0, 'w_meets': 48, 'total': 62}; spec {'drop': 14, 'collision': 0, 'w_meets': 48, 'total': 62} | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 2.89e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.41e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.23e-36; 19 vertex cycles, error 4.47e-34 | yes |
| U4 | < 1e-8; 0; -10 | area difference -4.12e-13; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.0221 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8229, median 3.8e-06, max 6.3e-05, over 1e-3: 0; x: n 8229, median 4.1e-06, max 2.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 230448, median 3.9e-06, max 6.4e-05; x: n 230448, median 4.2e-06, max 2.5e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.8e-05, 2.8e-05; max x 1.4e-04, 2.1e-04, 1.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8703; holes 0; 111 charts | yes |
| P1 | < 1e-30 | closing errors 2.11e-80, 1.48e-80, 3.17e-80, 1.05e-81, 1.92e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9989, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1795 of 1796 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.3e+00, over 1e-4: 8.81 %, over 1e-3: 4.66 %; cycle used for captures: max 1.3e+00, over 1e-4: 9.15 %, over 1e-3: 4.32 % | repair list |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1494068 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 1 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 2 of 1983 settled points differ (in double: 0); conditioned (G1) points left out: 6; G1 on this seed: 2 of 1989 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1984 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 0 of 1991 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1978 settled points differ (in double: 1); conditioned (G1) points left out: 10; G1 on this seed: 2 of 1988 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1979; G1s: 0 of 1979; left out: 12; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1977; G1s: 1 of 1977; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1980; G1s: 1 of 1980; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 2 of 6 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 4 of 5945, G1: 2 of 5959 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24526 | 5.9e-06 | 3.4e-04 | 7.5e-04 | 0 |
| 0.02 to 0.05 | 13855 | 6.3e-06 | 5.3e-04 | 3.1e-02 | 18 |
| 0.05 to 0.1 | 11732 | 8.9e-06 | 3.4e-04 | 9.5e-04 | 0 |
| 0.1 to 0.3 | 52711 | 6.8e-06 | 2.0e-04 | 9.4e-04 | 0 |
| 0.3 to 99 | 127423 | 4.8e-06 | 4.5e-05 | 3.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.3e-06, 4.1e-04, 4.9e-01; after the root step 2.0e-17, 9.4e-17, 1.9e-16.

G1, conditioned points that differ (all seeds): vertex 19293 chart 41 settled 1 fails () exact 32 GPU 34 CPU 32 time 47 smallest gap 3.3e-01; vertex 24971 chart 0 settled 1 fails () exact 32 GPU 0 CPU 32 time 1 smallest gap 4.7e-06; vertex 24953 chart 0 settled 1 fails () exact 32 GPU 0 CPU 32 time 1 smallest gap 4.7e-06; vertex 24961 chart 0 settled 1 fails () exact 32 GPU 0 CPU 32 time 1 smallest gap 4.7e-06; vertex 7238 chart 41 settled 1 fails () exact 32 GPU 33 CPU 32 time 42 smallest gap 2.7e-01; vertex 24968 chart 0 settled 1 fails () exact 32 GPU 0 CPU 32 time 1 smallest gap 4.7e-06.

## Places

Sheets 4. Punctures: drop 14, collision 0, w_meets 48, total 62. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1]; y = -5.07482+0i: [2, 1, 1]; y = -0.504144+0i: [2, 1, 1]; y = 0.237766+0i: [2, 1, 1]; y = 0.526861+0i: [2, 1, 1]; y = 0.764725+0i: [2, 1, 1]; y = 7.91705+0i: [2, 1, 1]; y = 0.63745+0.214643i: [2, 1, 1]; y = 0.63745-0.214643i: [2, 1, 1]; y = 0.693304+0.369588i: [2, 1, 1]; y = 0.693304-0.369588i: [2, 1, 1]; y = 0.540608+0.703009i: [2, 1, 1]; y = 0.540608-0.703009i: [2, 1, 1]; y = 1.19492+0.958458i: [2, 1, 1]; y = 1.19492-0.958458i: [2, 1, 1]; y = inf: [3, 1].

Shortest distinct translation lengths: 2.74636, 3.29128, 3.80983, 4.10984, 4.28309, 4.47932, 4.56699, 4.60074, 4.63366, 4.89828, 5.00036, 5.02997, 5.08850, 5.10147, 5.16486, 5.25764, 5.30617, 5.44044, 5.52539, 5.65739.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1363968 | 711940c242ecaaac |
| data/chart_map.png | 30225 | 24fee912340f5b32 |
| data/chart_meta.json | 46212 | 29429aee063640be |
| data/conformal_data.js | 52115 | 7503086067532752 |
| data/curve_data.js | 3268 | 8f1afef3c18a2fb0 |

Total 1.5 MB (limit 10 MB). Seconds per stage: browser 269. Peak memory of one process 0.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: census row of the site: tier verified, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 14 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9989, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9989, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 8be6b77a5c7d17ef, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 711940c242ecaaac, data/chart_map.png 24fee912340f5b32, data/chart_meta.json 29429aee063640be, data/conformal_data.js 7503086067532752, data/curve_data.js 8f1afef3c18a2fb0. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
