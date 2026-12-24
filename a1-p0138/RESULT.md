# A1-p0138: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 42**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0138 of A1-p0138, stratum A1, tau [0, 1, 3, 4, 5, 0]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0138: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Commands: page/surface/A1-p0138.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 3494fcea195fc9e6. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 88605, E 265875, F 177250, chi -20, bad edges 0, components 1, links ok True; final mesh: V 180765, E 542355, F 361570, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 107 of 107 candidates equal | yes |
| M4 | equal where given | computed {'drop': 35, 'collision': 0, 'w_meets': 55, 'total': 90}; spec gives none | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 2.91e-39 (160 bits) | yes |
| U2 | < 1e-8 | 3.55e-13; area 125.663706143592 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.03e-34; 42 vertex cycles, error 9.69e-33 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 4.6359 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7979, median 3.5e-06, max 3.4e-05, over 1e-3: 0; x: n 7979, median 3.8e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 479162, median 3.5e-06, max 6.2e-05; x: n 479162, median 3.8e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.6e-05, 3.3e-05; max x 1.4e-05, 3.1e-05, 6.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8921; holes 0; 361 charts | yes |
| P1 | < 1e-30 | closing errors 2.3e-78, 2.7e-78, 6.27e-79, 1.94e-77, 7.67e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1778 of 1779 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.4e-06, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 1.4e-06, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.4e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4775952 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1956 conditioned points differ, 44 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1974 conditioned points differ, 26 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1956 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1967 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1947 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 3 of 1958 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1959 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1968 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1945; G1s: 2 of 1945; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1967; G1s: 0 of 1967; left out: 7; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1956; G1s: 1 of 1956; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2014, 0 of 2016, 0 of 2021; conditioned 0 of 2016, 0 of 2018, 0 of 2023 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 8 of 8 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 1 of 5862, G1: 7 of 5895 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 35203 | 8.7e-06 | 7.7e-01 | 1.0e+00 | 968 |
| 0.02 to 0.05 | 21939 | 1.0e-05 | 8.9e-01 | 1.0e+00 | 606 |
| 0.05 to 0.1 | 26529 | 5.3e-06 | 8.9e-01 | 1.0e+00 | 561 |
| 0.1 to 0.3 | 122139 | 5.0e-06 | 8.6e-04 | 1.0e+00 | 837 |
| 0.3 to 99 | 273029 | 6.1e-06 | 5.7e-05 | 8.2e-01 | 25 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.1e-09, 1.6e-05, 3.4e-05; after the root step 1.2e-17, 1.0e-16, 2.1e-16.

G1, conditioned points that differ (all seeds): vertex 20718 chart 3 settled 1 fails () exact 33 GPU 32 CPU 33 time 18 smallest gap 7.1e-01; vertex 27504 chart 291 settled 1 fails () exact 32 GPU 33 CPU 32 time 94 smallest gap 7.1e-01; vertex 138747 chart 348 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 86 smallest gap 7.1e-01; vertex 130971 chart 122 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 77 smallest gap 7.1e-01; vertex 170410 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 70 smallest gap 7.1e-01; vertex 80801 chart 257 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 19 smallest gap 7.1e-01; vertex 10156 chart 59 settled 1 fails () exact 33 GPU 32 CPU 33 time 17 smallest gap 7.1e-01; vertex 2849 chart 359 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 50 smallest gap 7.1e-01; vertex 121286 chart 142 settled 1 fails () exact 33 GPU 32 CPU 33 time 279 smallest gap 7.1e-01; vertex 16484 chart 58 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 121 smallest gap 7.1e-01.

## Places

Sheets 5. Punctures: drop 35, collision 0, w_meets 55, total 90. 0/0 places: 18. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = -0.183423+0i: [2, 1, 1, 1]; y = 0.214549+0i: [2, 1, 1, 1]; y = 0.796739+0i: [2, 1, 1, 1]; y = 1.15057+0i: [2, 1, 1, 1]; y = 1.25605+0i: [2, 1, 1, 1]; y = 0.576969+0.0939914i: [2, 1, 1, 1]; y = 0.576969-0.0939914i: [2, 1, 1, 1]; y = 1.80084+0.140947i: [2, 1, 1, 1]; y = 1.80084-0.140947i: [2, 1, 1, 1]; y = 1.18139+0.153706i: [2, 1, 1, 1]; y = 1.18139-0.153706i: [2, 1, 1, 1]; y = 0.551442+0.247608i: [2, 1, 1, 1]; y = 0.551442-0.247608i: [2, 1, 1, 1]; y = 0.499515+0.272579i: [2, 1, 1, 1]; y = 0.499515-0.272579i: [2, 1, 1, 1]; y = -1.57833+0.285966i: [2, 1, 1, 1]; y = -1.57833-0.285966i: [2, 1, 1, 1]; y = 0.272557+0.296195i: [2, 1, 1, 1]; y = 0.272557-0.296195i: [2, 1, 1, 1]; y = 0.605925+0.390895i: [2, 1, 1, 1]; y = 0.605925-0.390895i: [2, 1, 1, 1]; y = 0.431719+0.413224i: [2, 1, 1, 1]; y = 0.431719-0.413224i: [2, 1, 1, 1]; y = -0.328142+0.789148i: [2, 1, 1, 1]; y = -0.328142-0.789148i: [2, 1, 1, 1]; y = 0.717176+0.863822i: [2, 1, 1, 1]; y = 0.717176-0.863822i: [2, 1, 1, 1]; y = -1.06258+1.7577i: [2, 1, 1, 1]; y = -1.06258-1.7577i: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.83590, 4.30355, 4.52539, 4.68539, 5.12465, 5.37070, 5.42899, 5.46351, 5.58119, 5.59134, 5.63516, 5.63564, 5.71791, 5.71842, 5.72955, 5.77857, 5.77999, 5.89185, 5.91926, 5.95429.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4472832 | dca1e42769a2bc69 |
| data/chart_map.png | 107708 | 98d7a4484efc8eec |
| data/chart_meta.json | 138729 | a26f18e44e735c9b |
| data/conformal_data.js | 88988 | e372a6478b051c47 |
| data/curve_data.js | 63540 | ed6d96929e7b85fd |
| data/display.js | 787 | 5341a9520b7ba8a7 |

Total 4.9 MB (limit 10 MB). Seconds per stage: spec 0, browser 430. Peak memory of one process 0.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = t, y = x3 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9967, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin dca1e42769a2bc69, data/chart_map.png 98d7a4484efc8eec, data/chart_meta.json a26f18e44e735c9b, data/conformal_data.js e372a6478b051c47, data/curve_data.js ed6d96929e7b85fd. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
