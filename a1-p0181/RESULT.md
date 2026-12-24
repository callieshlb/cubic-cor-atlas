# A1-p0181: page for the genus 20 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed HP; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0181 of A1-p0181, stratum A1, tau [1, 3, 4, 2, 5, 2]. x: position of vertex 3 (frame of A1-p0181: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0181.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit 7642fcdcf; spec sha256 dee2fb6d84cc1630. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -38 | cover: V 323266, E 969912, F 646608, chi -38, bad edges 0, components 1, links ok True; final mesh: V 425826, E 1277592, F 851728, chi -38, bad edges 0, components 1, links ok True | yes |
| M2 | = 20; true; true | genus by Riemann-Hurwitz 20.0 (builder), 20.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 187 of 187 candidates equal | yes |
| M4 | equal where given | computed {'drop': 50, 'collision': 4, 'w_meets': 104, 'total': 158}; spec gives none | yes |
| U1 | < 1e-9 | 2.22e-14 (double), 2.12e-38 (160 bits) | yes |
| U2 | < 1e-8 | 3.41e-13; area 238.761041672825 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.00e-33; 79 vertex cycles, error 4.32e-31 | yes |
| U4 | < 1e-8; 0; -38 | area difference 2.84e-14; 234 faces, 0 without partner; V - E + F = -38; circumradius 5.6426 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7899, median 3.6e-06, max 3.2e-05, over 1e-3: 0; x: n 7899, median 3.7e-06, max 8.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 1124532, median 3.6e-06, max 6.9e-05; x: n 1124532, median 3.6e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.4e-05, 3.5e-05; max x 4.8e-05, 9.6e-05, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8974; holes 0; 406 charts | yes |
| P1 | < 1e-30 | closing errors 1.96e-81, 2.01e-80, 4.52e-80, 2.29e-79, 3.04e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9673, disc off centre 0.9080, dynamical plane start 1.0000, off centre 0.9874 | yes |
| V2s start view | raw, no level | 1605 of 1606 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1387 of 1390 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.7e-04, over 1e-4: 0.11 %, over 1e-3: 0.00 %; cycle used for captures: max 3.9e-04, over 1e-4: 0.17 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 5436166 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1301 conditioned points differ, 699 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 31 | 0 (seed 31) | 13 of 1322 conditioned points differ, 678 unconditioned; page data read in double: 10 | **NO** |
| G1 seed 35 | 0 (seed 35) | 4 of 1315 conditioned points differ, 685 unconditioned; page data read in double: 5 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1277 settled points differ (in double: 0); conditioned (G1) points left out: 28; G1 on this seed: 7 of 1305 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1306 settled points differ (in double: 0); conditioned (G1) points left out: 33; G1 on this seed: 9 of 1339 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1264 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 3 of 1284 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1272; G1s: 0 of 1273; left out: 29; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1288; G1s: 0 of 1288; left out: 34; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1284; G1s: 0 of 1285; left out: 31; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1292, 0 of 1300, 0 of 1937; conditioned 0 of 1316, 0 of 1329, 0 of 1949 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 20 of 22 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 3847, G1: 22 of 3938 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 68273 | 8.8e-06 | 7.3e-01 | 1.0e+00 | 1447 |
| 0.02 to 0.05 | 42506 | 9.6e-06 | 9.3e-01 | 1.0e+00 | 1755 |
| 0.05 to 0.1 | 56381 | 7.0e-06 | 9.1e-03 | 1.0e+00 | 545 |
| 0.1 to 0.3 | 188267 | 7.2e-06 | 2.3e-04 | 1.0e+00 | 555 |
| 0.3 to 99 | 768571 | 5.0e-06 | 3.7e-05 | 9.1e-01 | 28 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.3e-08, 1.2e-04, 1.0e+00; after the root step 1.9e-17, 1.1e-16, 1.0e-14.

G1, conditioned points that differ (all seeds): vertex 355482 chart 257 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 40 smallest gap 2.4e-01; vertex 149660 chart 118 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 44 smallest gap 2.5e-01; vertex 372341 chart 157 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 113 smallest gap 7.3e-01; vertex 391880 chart 273 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 19 smallest gap 7.3e-01; vertex 406889 chart 336 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 32 time 89 smallest gap 5.0e-01; vertex 186270 chart 338 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 56 smallest gap 3.6e-01; vertex 8975 chart 85 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 51 smallest gap 4.8e-01; vertex 42447 chart 8 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 144 smallest gap 3.3e-01; vertex 193348 chart 307 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 59 smallest gap 7.7e-01; vertex 119291 chart 128 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 87 smallest gap 3.6e-01; vertex 93044 chart 205 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.0e-02; vertex 209445 chart 211 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 237 smallest gap 5.7e-01; vertex 79314 chart 199 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 5.6e-01; vertex 290348 chart 181 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 33 time 166 smallest gap 3.6e-01; vertex 415559 chart 242 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 60 smallest gap 5.6e-01; vertex 98266 chart 171 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 2.6e-03; vertex 100407 chart 68 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 82 smallest gap 2.6e-01; vertex 82436 chart 289 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 33 time 83 smallest gap 4.2e-01; vertex 58377 chart 176 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 45 smallest gap 2.7e-01; vertex 418513 chart 108 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 56 smallest gap 7.2e-01; vertex 28464 chart 217 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 33 time 139 smallest gap 2.5e-01; vertex 109736 chart 107 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 44 smallest gap 6.7e-01; vertex 108751 chart 344 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 23 smallest gap 7.6e-01; vertex 380613 chart 361 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 57 smallest gap 5.0e-01; vertex 135299 chart 132 settled 0 fails (iii) exact 34 GPU 32 CPU 34 time 70 smallest gap 6.3e-01; vertex 137688 chart 217 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 44 smallest gap 1.5e-01; vertex 38862 chart 83 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 34 time 352 smallest gap 1.2e-01; vertex 327793 chart 180 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 68 smallest gap 2.0e-01; vertex 301288 chart 8 settled 0 fails (iii) exact 34 GPU 33 CPU 32 time 31 smallest gap 3.7e-01; vertex 93056 chart 122 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 51 smallest gap 4.6e-01; vertex 16868 chart 31 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 88 smallest gap 5.3e-01; vertex 160257 chart 112 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 33 time 92 smallest gap 1.7e-01; vertex 161308 chart 317 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 40 smallest gap 7.4e-01; vertex 422319 chart 315 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 28 smallest gap 3.3e-01; vertex 359151 chart 49 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 48 smallest gap 5.1e-01; vertex 91466 chart 314 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 87 smallest gap 3.5e-01; vertex 15270 chart 153 settled 0 fails (iii) exact 33 GPU 34 CPU 34 time 38 smallest gap 3.7e-01; vertex 40832 chart 243 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 8.4e-02; vertex 122501 chart 306 settled 0 fails (iii) exact 33 GPU 32 CPU 34 time 50 smallest gap 7.8e-02; vertex 305490 chart 93 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 113 smallest gap 7.0e-01; vertex 149212 chart 327 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 15 smallest gap 6.7e-01.

## Places

Sheets 12. Punctures: drop 50, collision 4, w_meets 104, total 158. 0/0 places: 19. Cycle types over the branch candidates that are not trivial: y = -3.33232+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.120446+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0492316+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.264288+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.380601+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.66654+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.963463+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 4.16212+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.388204+0.0161423i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.388204-0.0161423i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.482889+0.0741406i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.482889-0.0741406i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.32792+0.161076i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.32792-0.161076i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 2.57367+0.22701i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 2.57367-0.22701i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.796113+0.248685i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.796113-0.248685i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.17273+0.258705i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.17273-0.258705i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.831455+0.259348i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.831455-0.259348i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.838652+0.26391i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.838652-0.26391i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.374102+0.312018i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.374102-0.312018i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.659866+0.358877i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.659866-0.358877i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.310649+0.368972i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.310649-0.368972i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.563229+0.384155i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.563229-0.384155i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40054+0.404742i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40054-0.404742i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40149+0.444414i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40149-0.444414i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.109352+0.460783i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.109352-0.460783i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.638799+0.523666i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.638799-0.523666i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.495074+0.598236i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.495074-0.598236i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.250371+1.07323i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.250371-1.07323i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.479832+1.10136i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.479832-1.10136i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.5908+1.18317i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.5908-1.18317i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.62085+1.88623i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.62085-1.88623i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.305883+9.79558i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.305883-9.79558i: [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [4, 2, 2, 2, 1, 1]; y = inf: [4, 2, 1, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 4.15768, 4.46012, 4.55956, 5.09594, 5.28886, 5.29143, 5.41493, 5.43712, 5.47307, 5.47600, 5.50410, 5.58746, 5.67610, 5.78689, 5.84545, 5.84566, 5.85523, 5.94817.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4988928 | 14a68444c048c91d |
| data/chart_map.png | 110352 | ca32d662933d60a5 |
| data/chart_meta.json | 173779 | b51cc31e4970b81d |
| data/conformal_data.js | 159512 | f0e26c84d912449d |
| data/curve_data.js | 61323 | 10ca2e846591fe4c |

Total 5.5 MB (limit 10 MB). Seconds per stage: spec 1, browser 308. Peak memory of one process 1.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9673, disc off centre 0.9080, dynamical plane start 1.0000, off centre 0.9874; before: agreement: disc start 0.9673, disc off centre 0.9080, dynamical plane start 1.0000, off centre 0.9874.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 14a68444c048c91d, data/chart_map.png ca32d662933d60a5, data/chart_meta.json b51cc31e4970b81d, data/conformal_data.js f0e26c84d912449d, data/curve_data.js 10ca2e846591fe4c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
