# A1-p0197: page for the genus 12 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed HP; FAILED and shown: V2, G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0197 of A1-p0197, stratum A1, tau [1, 3, 4, 5, 2, 2]. x: position of vertex 3 (frame of A1-p0197: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0197.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 c2a506d6500df086. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -22 | cover: V 196176, E 588594, F 392396, chi -22, bad edges 0, components 1, links ok True; final mesh: V 260199, E 780663, F 520442, chi -22, bad edges 0, components 1, links ok True | yes |
| M2 | = 12; true; true | genus by Riemann-Hurwitz 12.0 (builder), 12.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 129 of 129 candidates equal | yes |
| M4 | equal where given | computed {'drop': 38, 'collision': 2, 'w_meets': 74, 'total': 114}; spec gives none | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 4.23e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.84e-13; area 138.230076757951 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.49e-34; 46 vertex cycles, error 2.53e-31 | yes |
| U4 | < 1e-8; 0; -22 | area difference 2.84e-14; 138 faces, 0 without partner; V - E + F = -22; circumradius 4.6351 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8065, median 3.8e-06, max 3.9e-05, over 1e-3: 0; x: n 8065, median 3.7e-06, max 7.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 697102, median 3.8e-06, max 5.8e-05; x: n 697102, median 3.7e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.9e-05, 3.9e-05; max x 5.6e-05, 1.2e-04, 1.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8974; holes 0; 266 charts | yes |
| P1 | < 1e-30 | closing errors 3.65e-81, 6.24e-80, 1.01e-80, 1.12e-81, 1.45e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9285, disc off centre 0.8930, dynamical plane start 0.9883, off centre 0.7140 | **NO** |
| V2s start view | raw, no level | 1330 of 1334 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1344 of 1356 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.5e-06, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 3.7e-06, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 8.8e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3583501 bytes | yes |
| G1 | 0 (seed 32) | 12 of 1537 conditioned points differ, 463 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 13 of 1572 conditioned points differ, 428 unconditioned; page data read in double: 11 | **NO** |
| G1 seed 35 | 0 (seed 35) | 10 of 1547 conditioned points differ, 453 unconditioned; page data read in double: 11 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1530 settled points differ (in double: 0); conditioned (G1) points left out: 41; G1 on this seed: 8 of 1571 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1500 settled points differ (in double: 0); conditioned (G1) points left out: 50; G1 on this seed: 14 of 1550 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1479 settled points differ (in double: 0); conditioned (G1) points left out: 56; G1 on this seed: 11 of 1535 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1493; G1s: 0 of 1495; left out: 44; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1520; G1s: 0 of 1520; left out: 52; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1496; G1s: 0 of 1496; left out: 51; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 560, 0 of 443, 0 of 965; conditioned 4 of 589, 1 of 474, 3 of 1006 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 34 of 35 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 4509, G1: 35 of 4656 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 58722 | 8.8e-06 | 1.1e-01 | 9.8e-01 | 666 |
| 0.02 to 0.05 | 44589 | 7.9e-06 | 5.5e-02 | 9.9e-01 | 712 |
| 0.05 to 0.1 | 40520 | 9.0e-06 | 2.6e-04 | 5.9e-01 | 161 |
| 0.1 to 0.3 | 157933 | 8.0e-06 | 1.3e-04 | 3.0e-01 | 25 |
| 0.3 to 99 | 394941 | 5.0e-06 | 3.7e-05 | 1.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.8e-08, 4.8e-05, 1.7e-01; after the root step 1.8e-17, 9.1e-17, 1.9e-16.

G1, conditioned points that differ (all seeds): vertex 74843 chart 262 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 241 smallest gap 7.9e-02; vertex 199615 chart 109 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 5.0e-01; vertex 65262 chart 23 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.4e-01; vertex 66734 chart 71 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 22 smallest gap 6.2e-01; vertex 253577 chart 160 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 71 smallest gap 2.7e-01; vertex 249396 chart 39 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 42 smallest gap 9.8e-01; vertex 211098 chart 96 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 25 smallest gap 9.8e-01; vertex 2862 chart 130 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 60 smallest gap 8.8e-01; vertex 68621 chart 35 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 61 smallest gap 4.6e-01; vertex 24042 chart 81 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 9.1e-01; vertex 79880 chart 35 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 253 smallest gap 4.4e-01; vertex 85546 chart 197 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 64 smallest gap 8.5e-01; vertex 245400 chart 157 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 68 smallest gap 8.9e-01; vertex 58923 chart 107 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 116 smallest gap 2.5e-01; vertex 215640 chart 24 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 71 smallest gap 2.7e-01; vertex 76326 chart 184 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 65 smallest gap 6.1e-01; vertex 50143 chart 211 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 22 smallest gap 6.3e-01; vertex 216864 chart 91 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 8.5e-01; vertex 103988 chart 165 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 8.5e-01; vertex 38696 chart 157 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 68 smallest gap 9.7e-01; vertex 32374 chart 233 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 59 smallest gap 3.2e-01; vertex 206193 chart 218 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 49 smallest gap 9.9e-01; vertex 232301 chart 33 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 8.8e-01; vertex 111887 chart 197 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 8.5e-01; vertex 80309 chart 65 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 48 smallest gap 8.5e-01; vertex 73774 chart 140 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 137 smallest gap 8.6e-01; vertex 207502 chart 95 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 325 smallest gap 9.0e-01; vertex 219299 chart 38 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 162 smallest gap 4.4e-01; vertex 74843 chart 262 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 241 smallest gap 7.9e-02; vertex 15307 chart 187 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 47 smallest gap 7.6e-01; vertex 18034 chart 261 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 46 smallest gap 7.5e-01; vertex 36991 chart 109 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 8.7e-01; vertex 32795 chart 143 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 93 smallest gap 8.5e-01; vertex 259631 chart 124 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 33 time 105 smallest gap 9.7e-02; vertex 251335 chart 26 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 67 smallest gap 7.3e-01; vertex 223917 chart 24 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 194 smallest gap 1.3e-01; vertex 23682 chart 159 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 79 smallest gap 1.8e-01; vertex 197366 chart 16 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 29 smallest gap 7.0e-01; vertex 198914 chart 157 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 131 smallest gap 9.4e-01; vertex 209334 chart 159 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 108 smallest gap 1.4e-01; vertex 208914 chart 147 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 8.2e-01; vertex 216079 chart 226 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 108 smallest gap 2.9e-01; vertex 80982 chart 8 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 73 smallest gap 7.6e-01; vertex 26117 chart 194 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 160 smallest gap 8.2e-01; vertex 234366 chart 56 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 50 smallest gap 9.4e-01; vertex 233414 chart 174 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 32 smallest gap 4.2e-01; vertex 74695 chart 138 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 5.4e-01; vertex 215449 chart 209 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 44 smallest gap 8.5e-01; vertex 31852 chart 161 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 176 smallest gap 4.6e-01; vertex 240054 chart 226 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 72 smallest gap 4.0e-01; vertex 174970 chart 187 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 8.0e-01; vertex 34021 chart 26 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 83 smallest gap 7.4e-01; vertex 72848 chart 49 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 53 smallest gap 7.8e-01; vertex 57457 chart 239 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 46 smallest gap 3.8e-01; vertex 15132 chart 255 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 150 smallest gap 8.0e-01; vertex 198758 chart 215 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 3.2e-01; vertex 246389 chart 112 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 9.9e-01; vertex 4551 chart 263 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 77 smallest gap 6.4e-01; vertex 34815 chart 127 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 35 smallest gap 6.2e-01; vertex 257913 chart 33 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 43 smallest gap 8.2e-01; vertex 71853 chart 208 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 48 smallest gap 3.6e-01; vertex 240700 chart 224 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 4.1e-01; vertex 231137 chart 82 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 77 smallest gap 2.6e-01; vertex 202637 chart 214 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 66 smallest gap 8.7e-01; vertex 160641 chart 79 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 0 time 218 smallest gap 1.0e+00; vertex 119244 chart 189 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 33 time 144 smallest gap 8.5e-01; vertex 104826 chart 79 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 38 smallest gap 9.7e-01; vertex 89857 chart 114 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 4.8e-01.

## Places

Sheets 10. Punctures: drop 38, collision 2, w_meets 74, total 114. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = -2.70663+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0849159+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0436169+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.265044+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.615493+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.628437+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.699018+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.17154+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.23536+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 6.9945+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 10.4603+0i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.629225+0.0259411i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.629225-0.0259411i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.485223+0.383657i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.485223-0.383657i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.308595+0.462071i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.308595-0.462071i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.33825+0.468109i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.33825-0.468109i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.279823+0.638816i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.279823-0.638816i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.90953+0.842659i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.90953-0.842659i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.207637+1.03485i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.207637-1.03485i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.06217+1.06809i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.06217-1.06809i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.307507+1.15751i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.307507-1.15751i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40785+1.38352i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.40785-1.38352i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.35025+1.43429i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.35025-1.43429i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.755128+1.66867i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.755128-1.66867i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.536481+2.49336i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.536481-2.49336i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1, 1, 1, 1, 1]; y = inf: [3, 2, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.57931, 3.66000, 4.05839, 4.53643, 4.57589, 4.68169, 4.68343, 4.71127, 4.83307, 5.08799, 5.08895, 5.19904, 5.47388, 5.50311, 5.50645, 5.63140, 5.70635, 5.83568, 5.90748, 5.93049.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3268608 | 55f3a4d027d6348c |
| data/chart_map.png | 99689 | 5bb8952dd2f4fdd4 |
| data/chart_meta.json | 109331 | a97cb931c1dcca54 |
| data/conformal_data.js | 103008 | 6d12e5e9caa49861 |
| data/curve_data.js | 67200 | 15d79529c9247722 |

Total 3.6 MB (limit 10 MB). Seconds per stage: spec 1, browser 316. Peak memory of one process 0.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9285, disc off centre 0.8930, dynamical plane start 0.9883, off centre 0.7140; before: agreement: disc start 0.9285, disc off centre 0.8930, dynamical plane start 0.9883, off centre 0.7140.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 55f3a4d027d6348c, data/chart_map.png 5bb8952dd2f4fdd4, data/chart_meta.json a97cb931c1dcca54, data/conformal_data.js 6d12e5e9caa49861, data/curve_data.js 15d79529c9247722. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
