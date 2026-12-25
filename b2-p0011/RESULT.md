# B2-p0011: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B2-p0011 of B2-p0011, stratum B2, tau [1, 2, 3, 4, 0]. x: x = u = position of vertex 2 (frame of B2-p0011: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: y = v = position of vertex 3 (same frame).

Commands: page/surface/B2-p0011.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 c583d76fe9371478. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 97000, E 291060, F 194040, chi -20, bad edges 0, components 1, links ok True; final mesh: V 165955, E 497925, F 331950, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 65 of 65 candidates equal | yes |
| M4 | equal where given | computed {'drop': 40, 'collision': 0, 'w_meets': 30, 'total': 70}; spec gives none | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 3.34e-39 (160 bits) | yes |
| U2 | < 1e-8 | -8.53e-14; area 125.663706143592 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.19e-34; 41 vertex cycles, error 1.23e-31 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 4.8176 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7749, median 4.0e-06, max 4.6e-05, over 1e-3: 0; x: n 7749, median 4.0e-06, max 8.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 431189, median 4.0e-06, max 7.2e-05; x: n 431189, median 4.0e-06, max 1.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.4e-05, 2.5e-05; max x 1.3e-05, 2.4e-05, 4.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8939; holes 0; 220 charts | yes |
| P1 | < 1e-30 | closing errors 1.83e-80, 5.27e-80, 3.41e-80, 2.63e-79, 4.68e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.7278, disc off centre 0.7888, dynamical plane start 0.5208, off centre 0.5286 | **NO** |
| V2s start view | raw, no level | 1035 of 1038 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1207 of 1211 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 4.6e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 4.0e-05, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.7e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2971447 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1341 conditioned points differ, 659 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 1 of 1348 conditioned points differ, 652 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1348 conditioned points differ, 652 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1279 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 0 of 1306 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1315 settled points differ (in double: 0); conditioned (G1) points left out: 27; G1 on this seed: 5 of 1342 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1281 settled points differ (in double: 1); conditioned (G1) points left out: 19; G1 on this seed: 1 of 1300 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1298; G1s: 0 of 1301; left out: 43; conditioned points where a change of 1e-14 changes the reference: 16 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1334; G1s: 0 of 1334; left out: 14; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1317; G1s: 1 of 1320; left out: 31; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1994, 0 of 2024, 0 of 227; conditioned 0 of 2006, 0 of 2025, 0 of 229 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 13 of 13 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 3875, G1: 13 of 4037 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 20546 | 9.4e-06 | 8.1e-01 | 9.9e-01 | 726 |
| 0.02 to 0.05 | 19902 | 7.6e-06 | 6.8e-02 | 9.0e-01 | 386 |
| 0.05 to 0.1 | 15915 | 8.4e-06 | 2.3e-04 | 4.9e-02 | 1 |
| 0.1 to 0.3 | 83936 | 8.2e-06 | 1.4e-04 | 6.4e-04 | 0 |
| 0.3 to 99 | 290633 | 6.1e-06 | 5.4e-05 | 2.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.4e-07, 2.8e-05, 5.0e-04; after the root step 1.2e-17, 1.1e-16, 1.9e-16.

G1, conditioned points that differ (all seeds): vertex 155242 chart 199 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.5e-02; vertex 28113 chart 36 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.3e-01; vertex 146977 chart 137 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.0e-01; vertex 130702 chart 175 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 3.4e-02; vertex 85229 chart 211 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 0 time 339 smallest gap 1.6e-01; vertex 19263 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.1e-01; vertex 17552 chart 51 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.3e-01; vertex 20543 chart 118 settled 0 fails (iii, v) exact 0 GPU 35 CPU 34 time 600 smallest gap 6.0e-02; vertex 8271 chart 51 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 2.4e-01; vertex 106504 chart 33 settled 0 fails (iii, v) exact 0 GPU 35 CPU 0 time 600 smallest gap 4.3e-02; vertex 113269 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.1e-01; vertex 10612 chart 44 settled 0 fails (iii) exact 0 GPU 36 CPU 0 time 600 smallest gap 1.9e-01; vertex 18201 chart 107 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 2.8e-01; vertex 103096 chart 177 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 64 smallest gap 2.7e-01; vertex 155241 chart 199 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 32 time 600 smallest gap 1.8e-02; vertex 150447 chart 46 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 5.1e-02; vertex 31152 chart 86 settled 0 fails (iii) exact 0 GPU 35 CPU 0 time 600 smallest gap 1.6e-01; vertex 5246 chart 211 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.8e-01; vertex 88343 chart 118 settled 0 fails (iii) exact 0 GPU 36 CPU 0 time 600 smallest gap 3.5e-02.

## Places

Sheets 10. Punctures: drop 40, collision 0, w_meets 30, total 70. 0/0 places: 18. Cycle types over the branch candidates that are not trivial: y = 0.576887+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.756179+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.71842+0.0805152i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.71842-0.0805152i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.940703+0.283813i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.940703-0.283813i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.780002+0.284428i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.780002-0.284428i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.50685+0.307682i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.50685-0.307682i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.859344+0.408707i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.859344-0.408707i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.632772+0.558956i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.632772-0.558956i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.106103+0.602833i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.106103-0.602833i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.683465+0.672061i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.683465-0.672061i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.407145+0.709484i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.407145-0.709484i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.224812+0.828195i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.224812-0.828195i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.284743+0.876225i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.284743-0.876225i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.773752+1.22592i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.773752-1.22592i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.286393+1.24663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.286393-1.24663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0145252+1.28385i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0145252-1.28385i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.577529+1.34663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.577529-1.34663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.195336+1.54272i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.195336-1.54272i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.5+0.866025i: [2, 2, 2, 1, 1, 1, 1]; y = -0.5-0.866025i: [2, 2, 2, 1, 1, 1, 1].

Shortest distinct translation lengths: 4.86933, 4.95586, 5.07150, 5.09804, 5.24299, 5.27532, 5.28808, 5.32722, 5.41984, 5.57583, 5.58884, 5.66349, 5.71557, 5.81695, 5.91172, 5.93555, 5.94678, 5.96291.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2789376 | 1317340142d6d52c |
| data/chart_map.png | 92097 | 798d4f4d253bb48c |
| data/chart_meta.json | 93533 | d4a23da8b0b71606 |
| data/conformal_data.js | 82013 | 9b2084d9622d75ca |
| data/curve_data.js | 76981 | 1902e47d67412988 |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 0, browser 650. Peak memory of one process 0.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-13/mk_spec_b2.py (branch atlas-p5-a2b2).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.7278, disc off centre 0.7888, dynamical plane start 0.5208, off centre 0.5286; before: agreement: disc start 0.7278, disc off centre 0.7888, dynamical plane start 0.5208, off centre 0.5286.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js b011519b4dc76a23, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 1317340142d6d52c, data/chart_map.png 798d4f4d253bb48c, data/chart_meta.json d4a23da8b0b71606, data/conformal_data.js 9b2084d9622d75ca, data/curve_data.js 1902e47d67412988. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
