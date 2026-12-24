# B1-t033: page for the genus 25 curve (RAW)

Status: **RAW. Failed: G1t seeds 41, 42, 43; G1 seeds 32, 31, 35 (numbers in the table)**. Everything here is numerical and RAW: the surface and the colours have been tested by a second session (last section).

Member B1-p0061 of B1-p0061, stratum B1, tau [2, 3, 4, 4, 5, 5]. x: T1 = parameter T1 of batch_p5/B1: x_2 = (3*T1 + 3)/(2*T1**2 + 2*T1 + 2), x_3 = 3*T1*(T1 + 1)/(2*T1**2 + 2*T1 + 2) (frame of B1-p0061: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T2 = parameter T2 of batch_p5/B1: x_4 = (3*T2 + 3)/(2*T2**2 + 2*T2 + 2), x_5 = 3*T2*(T2 + 1)/(2*T2**2 + 2*T2 + 2) (same frame).

Command: `python3 builder/build.py specs/B1-t033.json --h 0.06`; builder commit ; spec sha256 31cee170f75d73a9. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -48 | cover: V 88296, E 265032, F 176688, chi -48, bad edges 0, components 1, links ok True; final mesh: V 283008, E 849168, F 566112, chi -48, bad edges 0, components 1, links ok True | yes |
| M2 | = 25; true; true | genus by Riemann-Hurwitz 25.0 (builder), 25.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 44 of 44 candidates equal | yes |
| M4 | equal where given | computed {'drop': 48, 'collision': 0, 'w_meets': 0, 'total': 48}; spec {'drop': 48, 'collision': 0, 'w_meets': 0, 'total': 48} | yes |
| U1 | < 1e-9 | 1.83e-12 (double), 1.83e-37 (160 bits) | yes |
| U2 | < 1e-8 | 2.27e-13; area 301.592894744620 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.20e-34; 97 vertex cycles, error 1.31e-29 | yes |
| U4 | < 1e-8; 0; -48 | area difference -1.98e-11; 294 faces, 0 without partner; V - E + F = -48; circumradius 6.2898 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7834, median 3.5e-06, max 2.5e-05, over 1e-3: 0; x: n 7834, median 3.6e-06, max 7.3e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 736878, median 3.6e-06, max 3.8e-05; x: n 736878, median 3.6e-06, max 1.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.1e-05, 1.3e-05; max x 1.0e-05, 1.1e-05, 1.1e-05 | yes |
| C5 | <= 0.9; 0 | 0.8998; holes 0; 525 charts | yes |
| P1 | < 1e-30 | closing errors 2.97e-81, 9.29e-78, 4.63e-80, 5.56e-79, 5.41e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9900, disc off centre 0.9983, dynamical plane start 0.9935, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1780 of 1792 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.3e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 6951342 bytes | yes |
| G1 | 0 (seed 32) | 5 of 1987 conditioned points differ, 13 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1985 conditioned points differ, 15 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1984 conditioned points differ, 16 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 12; G1 on this seed: 2 of 1987 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 7 of 1975 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 8 of 1986 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 2 of 1979 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 4 of 1993 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1977; G1s: 3 of 1977; left out: 10; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1973; G1s: 2 of 1973; left out: 12; conditioned points where a change of 1e-14 changes the reference: 8 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1974; G1s: 2 of 1974; left out: 10; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 9830 | 5.6e-06 | 3.2e-05 | 3.8e-04 | 0 |
| 0.02 to 0.05 | 20797 | 6.5e-06 | 3.8e-04 | 3.8e-04 | 0 |
| 0.05 to 0.1 | 23749 | 6.6e-06 | 7.1e-04 | 7.3e-04 | 0 |
| 0.1 to 0.3 | 59212 | 6.5e-06 | 1.4e-03 | 2.6e-03 | 0 |
| 0.3 to 99 | 623076 | 7.6e-06 | 4.2e-05 | 1.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.5e-07, 7.8e-01, 9.7e-01; after the root step 1.6e-17, 7.8e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): vertex 88273 chart 463 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 80059 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 80160 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 84421 chart 336 settled 1 fails () exact 0 GPU 4 CPU 4 time 600 smallest gap nan; vertex 81297 chart 2 settled 0 fails (iv, v) exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 81605 chart 343 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 31401 chart 0 settled 0 fails (iv) exact 0 GPU 2 CPU 2 time 600 smallest gap nan; vertex 80048 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 80151 chart 2 settled 0 fails (iii, iv) exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 77439 chart 314 settled 1 fails () exact 4 GPU 0 CPU 4 time 600 smallest gap nan; vertex 87945 chart 463 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 31291 chart 0 settled 0 fails (iv) exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 73570 chart 312 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 73800 chart 70 settled 0 fails (iii, iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 30286 chart 0 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 232012 chart 423 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 79969 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 79987 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 279738 chart 423 settled 1 fails () exact 13 GPU 0 CPU 13 time 600 smallest gap nan; vertex 80434 chart 2 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 80017 chart 2 settled 1 fails () exact 0 GPU 2 CPU 0 time 600 smallest gap nan; vertex 30356 chart 0 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 56937 chart 60 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 279768 chart 423 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 30408 chart 0 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 31348 chart 0 settled 0 fails (iv, v) exact 0 GPU 2 CPU 0 time 600 smallest gap nan.

## Places

Sheets 10. Punctures: drop 48, collision 0, w_meets 0, total 48. 0/0 places: 30. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 2, 1, 1, 1]; y = -0.369712+0.0687437i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.369712-0.0687437i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.163101+0.0774558i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.163101-0.0774558i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.78071+0.155951i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.78071-0.155951i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.579327+0.175972i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.579327-0.175972i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.813789+0.192882i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.813789-0.192882i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.23174+0.246046i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.23174-0.246046i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0797661+0.257611i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.0797661-0.257611i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.16346+0.275761i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.16346-0.275761i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.420845+0.309633i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.420845-0.309633i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.941122+0.338066i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.941122-0.338066i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.463915+0.400642i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.463915-0.400642i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.58033+0.48003i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -1.58033-0.48003i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.61442+0.486123i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -2.61442-0.486123i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.571109+0.820874i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.571109-0.820874i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.2347+1.0663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.2347-1.0663i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.54165+1.13426i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.54165-1.13426i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -5.00289+2.37585i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -5.00289-2.37585i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.0968+3.54221i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.0968-3.54221i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.5+0.866025i: [4, 4, 1, 1]; y = -0.5-0.866025i: [4, 4, 1, 1]; y = -0.5+0i: [5, 2, 1, 1, 1]; y = -2+0i: [5, 2, 1, 1, 1]; y = inf: [5, 2, 1, 1, 1].

Shortest distinct translation lengths: 4.57783, 4.59702, 4.59722.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 6451200 | e589a93e52d1a5cd |
| data/chart_map.png | 120009 | 3a0290619b96afb9 |
| data/chart_meta.json | 233409 | c5c1e82eaf166dcf |
| data/conformal_data.js | 139921 | ac24db0e9b354450 |
| data/curve_data.js | 63819 | 0193589f4309b29c |

Total 7.0 MB (limit 10 MB). Seconds per stage: spec 5, cover 64, mono 3, metric 733, group 497, charts 506, page 1, browser 1100, gate 293, gate31 259, gate35 257, gate41 279, gate42 268, gate43 267, gate-dyn 166. Peak memory of one process 8.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T1, y = T2 of the source record. Genus RAW, not in verify/VERDICT.md: one route only (Singular genus); route 2: not finished under the cap. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.812462, -0.217699 of the disc, score 0.0000, 1 visible regions; 62 of 97 candidates admissible.

Puncture kinds: 44 honest, 4 with good reduction (D8, D9, D12, D13).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9900, disc off centre 0.9983, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9900, disc off centre 0.9983, dynamical plane start 0.9935, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin e589a93e52d1a5cd, data/chart_map.png 3a0290619b96afb9, data/chart_meta.json c5c1e82eaf166dcf, data/conformal_data.js ac24db0e9b354450, data/curve_data.js 0193589f4309b29c. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Count by a second session, 24 Dec 2026 (RAW)
Wrong of clear-cut points; branch atlas-hyp-batch-p4, runs/2026-12-22-hyp-batch-p4/result.md, Amendments 54 and 55; seeds 1224033, 1224034, 1224035, 1224037.

| sample | wrong |
|---|---|
| whole area, even in the disc of radius 0.97 | 70 of 5676 (12.33 per 1000), no exact answer 1802 of 7500; 61 of the 70 within 0.15 of the centre (61 of 158) |
| second sample | 24 of 1556 (15.42 per 1000), no exact answer 444 of 2000 |
| near punctures | 83 of 257, 22 of them colour without support, no exact answer 240 of 500 (judge corrected 24 Dec, 08:51) |
| whole tile, even in hyperbolic area | 5 of 1894 (2.64 per 1000), no exact answer 1105 of 3000; inside 0.97 3 of 1090, outside 2 of 804 |
