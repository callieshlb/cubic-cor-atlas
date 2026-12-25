# A2-p0107: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed V4, G1t seed 42, G1t seed 43, HP; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0107 of A2-p0107, stratum A2, tau [2, 3, 0, 4, 5, 5]. x: u3 = position of vertex 3 (P-frame of A2-p0107: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Commands: page/surface/A2-p0107.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 418de282e2e1b4d5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 116605, E 349875, F 233250, chi -20, bad edges 0, components 1, links ok True; final mesh: V 184346, E 553098, F 368732, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 106 of 106 candidates equal | yes |
| M4 | equal where given | computed {'drop': 24, 'collision': 3, 'w_meets': 63, 'total': 90}; spec {'drop': 24, 'collision': 3, 'w_meets': 63, 'total': 90} | yes |
| U1 | < 1e-9 | 1.51e-14 (double), 8.11e-39 (160 bits) | yes |
| U2 | < 1e-8 | 3.55e-13; area 125.663706143592 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.30e-35; 42 vertex cycles, error 2.83e-34 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 4.7509 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7580, median 3.7e-06, max 4.4e-05, over 1e-3: 0; x: n 7580, median 3.9e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 468816, median 3.7e-06, max 7.5e-05; x: n 468816, median 3.9e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 5.3e-05, 4.1e-05; max x 5.3e-05, 1.6e-04, 2.1e-04 | yes |
| C5 | <= 0.9; 0 | 0.8929; holes 0; 217 charts | yes |
| P1 | < 1e-30 | closing errors 2.69e-81, 1.03e-79, 3.2e-80, 9.75e-79, 1.61e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9922, disc off centre 0.9856, dynamical plane start 0.9996, off centre 0.9996 | yes |
| V2s start view | raw, no level | 1654 of 1654 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1679 of 1682 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e+00; same chart 195 of 200 | **NO** |
| D1 | <= 10e6 | 2936844 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1828 conditioned points differ, 172 unconditioned; page data read in double: 7 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1833 conditioned points differ, 167 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1810 conditioned points differ, 190 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1799 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1817 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1777 settled points differ (in double: 0); conditioned (G1) points left out: 24; G1 on this seed: 7 of 1801 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1809 settled points differ (in double: 1); conditioned (G1) points left out: 23; G1 on this seed: 6 of 1832 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1805; G1s: 1 of 1805; left out: 23; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1812; G1s: 0 of 1812; left out: 21; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1786; G1s: 2 of 1786; left out: 24; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1978, 0 of 1931, 0 of 1989; conditioned 0 of 1984, 0 of 1939, 0 of 1994 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 13 of 14 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 2 of 5385, G1: 12 of 5471 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 34663 | 6.5e-06 | 1.0e+00 | 1.0e+00 | 632 |
| 0.02 to 0.05 | 22884 | 7.0e-06 | 1.0e+00 | 1.0e+00 | 1614 |
| 0.05 to 0.1 | 19423 | 8.5e-06 | 1.0e+00 | 1.0e+00 | 1009 |
| 0.1 to 0.3 | 98368 | 7.1e-06 | 1.0e+00 | 1.0e+00 | 3937 |
| 0.3 to 99 | 293185 | 5.4e-06 | 6.3e-05 | 7.4e-01 | 1520 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.2e-07, 3.1e-05, 1.2e-02; after the root step 2.0e-17, 1.2e-16, 1.4e-03.

G1, conditioned points that differ (all seeds): vertex 179179 chart 107 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 32 smallest gap 1.0e+00; vertex 42093 chart 92 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 37 smallest gap 1.0e+00; vertex 83042 chart 125 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 245 smallest gap 1.0e+00; vertex 69703 chart 182 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 55 smallest gap 1.0e+00; vertex 28969 chart 112 settled 1 fails () exact 32 GPU 33 CPU 33 time 30 smallest gap 1.0e+00; vertex 37905 chart 71 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 55 smallest gap 1.0e+00; vertex 168488 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 1.0e+00; vertex 127656 chart 105 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 41 smallest gap 1.0e+00; vertex 157573 chart 71 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 39 smallest gap 1.0e+00; vertex 10153 chart 112 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 35 smallest gap 1.0e+00; vertex 28969 chart 112 settled 1 fails () exact 32 GPU 33 CPU 33 time 30 smallest gap 1.0e+00; vertex 32280 chart 112 settled 1 fails () exact 32 GPU 33 CPU 32 time 28 smallest gap 1.0e+00; vertex 144914 chart 48 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 24 smallest gap 1.0e+00; vertex 94813 chart 191 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 26 smallest gap 1.0e+00; vertex 153279 chart 133 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 215 smallest gap 1.0e+00; vertex 134413 chart 191 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 40 smallest gap 1.0e+00; vertex 134079 chart 110 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 34 smallest gap 1.0e+00; vertex 132562 chart 110 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 69 smallest gap 1.0e+00; vertex 10153 chart 112 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 35 smallest gap 1.0e+00; vertex 58760 chart 58 settled 1 fails () exact 33 GPU 0 CPU 33 time 0 smallest gap 1.0e+00; vertex 19227 chart 158 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 33 smallest gap 1.0e+00; vertex 49844 chart 178 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 22 smallest gap 1.0e+00; vertex 18727 chart 112 settled 1 fails () exact 32 GPU 33 CPU 33 time 26 smallest gap 1.0e+00; vertex 155969 chart 118 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 234 smallest gap 1.0e+00; vertex 69016 chart 7 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 174 smallest gap 1.0e+00; vertex 13063 chart 147 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 17 smallest gap 1.0e+00; vertex 58315 chart 126 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 1.0e+00.

## Places

Sheets 7. Punctures: drop 24, collision 3, w_meets 63, total 90. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 1, 1, 1]; y = -1.32619+0i: [2, 1, 1, 1, 1, 1]; y = -0.704267+0i: [2, 1, 1, 1, 1, 1]; y = -0.128992+0i: [2, 1, 1, 1, 1, 1]; y = 0.488487+0i: [2, 1, 1, 1, 1, 1]; y = 0.795099+0i: [2, 1, 1, 1, 1, 1]; y = 0.720426+0.0424108i: [2, 1, 1, 1, 1, 1]; y = 0.720426-0.0424108i: [2, 1, 1, 1, 1, 1]; y = -1.28891+0.0591647i: [2, 1, 1, 1, 1, 1]; y = -1.28891-0.0591647i: [2, 1, 1, 1, 1, 1]; y = 0.525103+0.174377i: [2, 1, 1, 1, 1, 1]; y = 0.525103-0.174377i: [2, 1, 1, 1, 1, 1]; y = 0.398951+0.185051i: [2, 1, 1, 1, 1, 1]; y = 0.398951-0.185051i: [2, 1, 1, 1, 1, 1]; y = 0.44637+0.302056i: [2, 1, 1, 1, 1, 1]; y = 0.44637-0.302056i: [2, 1, 1, 1, 1, 1]; y = 0.617894+0.314965i: [2, 1, 1, 1, 1, 1]; y = 0.617894-0.314965i: [2, 1, 1, 1, 1, 1]; y = 0.270826+0.423124i: [2, 1, 1, 1, 1, 1]; y = 0.270826-0.423124i: [2, 1, 1, 1, 1, 1]; y = 0.378687+0.430724i: [2, 1, 1, 1, 1, 1]; y = 0.378687-0.430724i: [2, 1, 1, 1, 1, 1]; y = 2.06954+0.693114i: [2, 1, 1, 1, 1, 1]; y = 2.06954-0.693114i: [2, 1, 1, 1, 1, 1]; y = 0.364177+0.727982i: [2, 1, 1, 1, 1, 1]; y = 0.364177-0.727982i: [2, 1, 1, 1, 1, 1]; y = -1.24453+2.15952i: [2, 1, 1, 1, 1, 1]; y = -1.24453-2.15952i: [2, 1, 1, 1, 1, 1]; y = -2.43903+2.46852i: [2, 1, 1, 1, 1, 1]; y = -2.43903-2.46852i: [2, 1, 1, 1, 1, 1]; y = inf: [4, 1, 1, 1].

Shortest distinct translation lengths: 3.79801, 4.17388, 4.26557, 4.44434, 4.60150, 4.80154, 4.98776, 5.11116, 5.18348, 5.40539, 5.48542, 5.52027, 5.54615, 5.54786, 5.55773, 5.59471, 5.63262, 5.68710, 5.75231, 5.77873.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2752512 | 03c25bfa52001a85 |
| data/chart_map.png | 88681 | d99ab7c1eceee089 |
| data/chart_meta.json | 91812 | 6c17999af21dbb11 |
| data/conformal_data.js | 89100 | 09097752fc9a2545 |
| data/curve_data.js | 30760 | cacfe8c03d99baee |

Total 3.1 MB (limit 10 MB). Seconds per stage: spec 0, browser 293. Peak memory of one process 0.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: census row of the site: tier raw, no note. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9922, disc off centre 0.9856, dynamical plane start 0.9996, off centre 0.9996; before: agreement: disc start 0.9922, disc off centre 0.9856, dynamical plane start 0.9996, off centre 0.9996.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 960671c3c0f6239a, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 03c25bfa52001a85, data/chart_map.png d99ab7c1eceee089, data/chart_meta.json 6c17999af21dbb11, data/conformal_data.js 09097752fc9a2545, data/curve_data.js cacfe8c03d99baee. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
