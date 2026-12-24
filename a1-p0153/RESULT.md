# A1-p0153: page for the genus 15 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 41**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0153 of A1-p0153, stratum A1, tau [0, 3, 4, 1, 5, 5]. x: position of vertex 3 (frame of A1-p0153: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0153.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit 87e037f32; spec sha256 709b0ebc1414ecce. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -28 | cover: V 189287, E 567945, F 378630, chi -28, bad edges 0, components 1, links ok True; final mesh: V 276089, E 828351, F 552234, chi -28, bad edges 0, components 1, links ok True | yes |
| M2 | = 15; true; true | genus by Riemann-Hurwitz 15.0 (builder), 15.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 141 of 141 candidates equal | yes |
| M4 | equal where given | computed {'drop': 38, 'collision': 3, 'w_meets': 79, 'total': 120}; spec gives none | yes |
| U1 | < 1e-9 | 1.60e-14 (double), 9.11e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.84e-14; area 175.929188601028 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.56e-33; 59 vertex cycles, error 1.04e-31 | yes |
| U4 | < 1e-8; 0; -28 | area difference 0.00e+00; 174 faces, 0 without partner; V - E + F = -28; circumradius 5.7106 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7734, median 3.6e-06, max 5.0e-05, over 1e-3: 0; x: n 7734, median 3.8e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 717688, median 3.7e-06, max 5.9e-05; x: n 717688, median 3.8e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 2.4e-05, 4.0e-05; max x 5.0e-05, 1.2e-04, 2.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8993; holes 0; 328 charts | yes |
| P1 | < 1e-30 | closing errors 1.04e-80, 3.36e-79, 4.62e-81, 1.01e-80, 1.1e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9839, disc off centre 0.9950, dynamical plane start 0.9996, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1703 of 1709 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1717 of 1718 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.1e-02, over 1e-4: 0.72 %, over 1e-3: 0.22 %; cycle used for captures: max 2.9e-02, over 1e-4: 0.67 %, over 1e-3: 0.22 % | yes |
| V3 | < 1e-12 | largest relative F 2.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4399653 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1912 conditioned points differ, 88 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1918 conditioned points differ, 82 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1910 conditioned points differ, 90 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1877 settled points differ (in double: 1); conditioned (G1) points left out: 24; G1 on this seed: 3 of 1901 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1885 settled points differ (in double: 0); conditioned (G1) points left out: 26; G1 on this seed: 2 of 1911 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1887 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1905 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1887; G1s: 1 of 1887; left out: 25; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1893; G1s: 0 of 1893; left out: 25; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1885; G1s: 0 of 1885; left out: 25; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1984, 0 of 2020, 1 of 1999; conditioned 0 of 1987, 0 of 2021, 2 of 2006 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 7 of 7 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 1 of 5649, G1: 6 of 5740 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 51677 | 7.3e-06 | 7.1e-01 | 1.0e+00 | 1578 |
| 0.02 to 0.05 | 31767 | 7.4e-06 | 8.5e-01 | 1.0e+00 | 1631 |
| 0.05 to 0.1 | 31267 | 7.9e-06 | 5.5e-01 | 1.0e+00 | 1457 |
| 0.1 to 0.3 | 126935 | 7.1e-06 | 1.7e-03 | 1.0e+00 | 964 |
| 0.3 to 99 | 475615 | 5.0e-06 | 3.8e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.8e-08, 9.3e-06, 1.4e-03; after the root step 1.3e-17, 8.4e-17, 2.2e-16.

G1, conditioned points that differ (all seeds): vertex 54252 chart 85 settled 1 fails () exact 32 GPU 34 CPU 32 time 54 smallest gap 4.0e-01; vertex 244838 chart 99 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 56 smallest gap 5.6e-01; vertex 249525 chart 150 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 66 smallest gap 3.7e-01; vertex 234917 chart 51 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 34 time 97 smallest gap 7.1e-01; vertex 227534 chart 316 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 35 smallest gap 7.1e-01; vertex 258559 chart 196 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 26 smallest gap 7.1e-01; vertex 64209 chart 131 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 36 smallest gap 3.1e-01; vertex 58868 chart 301 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 43 smallest gap 6.1e-01; vertex 50384 chart 29 settled 1 fails () exact 32 GPU 34 CPU 34 time 35 smallest gap 7.1e-01; vertex 174484 chart 327 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 39 smallest gap 6.0e-01; vertex 83195 chart 159 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 146 smallest gap 6.4e-01; vertex 273991 chart 111 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 40 smallest gap 7.1e-01; vertex 252382 chart 0 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 28 smallest gap 3.1e-01.

## Places

Sheets 9. Punctures: drop 38, collision 3, w_meets 79, total 120. 0/0 places: 14. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 1, 1, 1, 1, 1, 1]; y = -1.7667+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.371143+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.07208+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.15099+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.154521+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.553968+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.647525+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 4.81563+0i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.64671+0.0189074i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.64671-0.0189074i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.60561+0.080041i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.60561-0.080041i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.23476+0.103004i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.23476-0.103004i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.881251+0.150875i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.881251-0.150875i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.858045+0.201253i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.858045-0.201253i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.293831+0.325823i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.293831-0.325823i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.0851417+0.353222i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.0851417-0.353222i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.683449+0.441556i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.683449-0.441556i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.838278+0.517526i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.838278-0.517526i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.796154+0.583292i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.796154-0.583292i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.021669+0.702711i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.021669-0.702711i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.39362+0.725419i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.39362-0.725419i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.876421+0.868785i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.876421-0.868785i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.18476+1.19872i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1.18476-1.19872i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.251331+1.20421i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 0.251331-1.20421i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.269607+1.27749i: [2, 1, 1, 1, 1, 1, 1, 1]; y = -0.269607-1.27749i: [2, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 2, 2, 1].

Shortest distinct translation lengths: 3.88286, 3.97126, 4.11736, 4.51006, 4.65187, 4.68037, 4.81252, 4.82498, 4.86810, 4.88842, 5.05567, 5.17590, 5.23100, 5.27369, 5.29946, 5.35208, 5.38222, 5.46076, 5.54295, 5.59872.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4079616 | c44c14aa816c7451 |
| data/chart_map.png | 104376 | f59bcb985c73dbe3 |
| data/chart_meta.json | 142782 | edb1197b90d57989 |
| data/conformal_data.js | 119336 | 433f831aada429c4 |
| data/curve_data.js | 68062 | 9f6720c40ca39325 |

Total 4.5 MB (limit 10 MB). Seconds per stage: spec 0, browser 285. Peak memory of one process 0.6 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9839, disc off centre 0.9950, dynamical plane start 0.9996, off centre 1.0000; before: agreement: disc start 0.9839, disc off centre 0.9950, dynamical plane start 0.9996, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c44c14aa816c7451, data/chart_map.png f59bcb985c73dbe3, data/chart_meta.json edb1197b90d57989, data/conformal_data.js 433f831aada429c4, data/curve_data.js 9f6720c40ca39325. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
