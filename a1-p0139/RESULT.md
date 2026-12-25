# A1-p0139: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0139 of A1-p0139, stratum A1, tau [0, 1, 3, 4, 5, 3]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0139: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0139.json --h 0.06`; builder commit e515b1b01; repaired copy (REGISTRATION.md, Addendum 19), its stages run again on 24 and 25 December 2026; spec sha256 aa0d81bcd90eb312. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 71038, E 213144, F 142096, chi -10, bad edges 0, components 1, links ok True; final mesh: V 126795, E 380415, F 253610, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 105 of 105 candidates equal | yes |
| M4 | equal where given | computed {'drop': 28, 'collision': 16, 'w_meets': 54, 'total': 98}; spec {'drop': 28, 'collision': 16, 'w_meets': 54, 'total': 98} | yes |
| U1 | < 1e-9 | 2.32e-13 (double), 5.64e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.49e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 2.23e-33; 20 vertex cycles, error 9.14e-32 | yes |
| U4 | < 1e-8; 0; -10 | area difference 2.94e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.6406 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7739, median 3.5e-06, max 3.9e-05, over 1e-3: 0; x: n 7739, median 3.7e-06, max 6.5e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 328179, median 3.6e-06, max 6.7e-05; x: n 328179, median 3.7e-06, max 7.6e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.9e-05, 3.6e-05; max x 1.3e-05, 1.5e-05, 3.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8874; holes 0; 312 charts | yes |
| P1 | < 1e-30 | closing errors 6.41e-78, 8.93e-77, 9.18e-78, 7.39e-78, 5.64e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9983, disc off centre 0.9950, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1774 of 1775 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1768 of 1769 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 9.7e-02, over 1e-4: 1.39 %, over 1e-3: 0.39 %; cycle used for captures: max 9.7e-02, over 1e-4: 1.39 %, over 1e-3: 0.39 % | repair list |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4125908 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 1 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1959 conditioned points differ, 41 unconditioned; page data read in double: 1 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1940 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 0 of 1957 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1954 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 2 of 1967 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1953 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 1 of 1963 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1942; G1s: 0 of 1943; left out: 13; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1946; G1s: 0 of 1946; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1942; G1s: 0 of 1943; left out: 17; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1973, 0 of 2023, 0 of 2025; conditioned 0 of 1996, 0 of 2024, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 41069 | 7.3e-06 | 1.2e-02 | 1.0e+00 | 422 |
| 0.02 to 0.05 | 22998 | 7.6e-06 | 1.0e+00 | 1.0e+00 | 867 |
| 0.05 to 0.1 | 31118 | 5.4e-06 | 7.8e-01 | 1.0e+00 | 489 |
| 0.1 to 0.3 | 114573 | 5.4e-06 | 1.7e-04 | 1.0e+00 | 1041 |
| 0.3 to 99 | 118133 | 6.1e-06 | 9.4e-05 | 1.0e+00 | 418 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.5e-08, 7.8e-01, 9.8e-01; after the root step 1.7e-17, 7.8e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 71427 chart 33 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 138 smallest gap 7.1e-01; vertex 28393 chart 15 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 173 smallest gap 7.1e-01; vertex 79159 chart 112 settled 0 fails (iii) exact 32 GPU 0 CPU 0 time 311 smallest gap 7.1e-01.

## Places

Sheets 4. Punctures: drop 28, collision 16, w_meets 54, total 98. 0/0 places: 15. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.158941+0i: [2, 1, 1]; y = 0.190346+0i: [2, 1, 1]; y = 0.809654+0i: [2, 1, 1]; y = 1.15894+0i: [2, 1, 1]; y = 0.5+0.236386i: [2, 1, 1]; y = 0.5-0.236386i: [2, 1, 1]; y = -0.196546+0.250067i: [2, 1, 1]; y = -0.196546-0.250067i: [2, 1, 1]; y = 1.19655+0.250067i: [2, 1, 1]; y = 1.19655-0.250067i: [2, 1, 1]; y = 0.5+0.296289i: [2, 1, 1]; y = 0.5-0.296289i: [2, 1, 1]; y = -2.00176+2.37163i: [2, 1, 1]; y = -2.00176-2.37163i: [2, 1, 1]; y = 3.00176+2.37163i: [2, 1, 1]; y = 3.00176-2.37163i: [2, 1, 1]; y = 1+0i: [2, 1, 1].

Shortest distinct translation lengths: 4.14921, 4.20984, 4.23323, 4.45709, 4.81315, 4.92361, 4.93079, 5.19162, 5.28445, 5.57773, 5.58596, 5.77249, 5.83910, 5.84881.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3870720 | c5a59c0159fa02f6 |
| data/chart_map.png | 106784 | b374f7e338382cf3 |
| data/chart_meta.json | 110685 | 040335d5b69b9ce8 |
| data/conformal_data.js | 70370 | 758d6cada73ed607 |
| data/curve_data.js | 36998 | 9e0b067009690714 |

Total 4.2 MB (limit 10 MB). Seconds per stage: spec 1, cover 65, mono 10, metric 188, group 491, charts 118, page 1, browser 287, gate 116, gate31 122, gate35 113, gate41 113, gate42 120, gate43 114, gate-dyn 70. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Genus RAW: census row of the site: tier raw, no note. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 28 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9983, disc off centre 0.9950, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9983, disc off centre 0.9950, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c5a59c0159fa02f6, data/chart_map.png b374f7e338382cf3, data/chart_meta.json 040335d5b69b9ce8, data/conformal_data.js 758d6cada73ed607, data/curve_data.js 9e0b067009690714. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
