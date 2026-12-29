# A2-p0090: page for the genus 11 curve (RAW)

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0090 of A2-p0090, stratum A2, tau [0, 2, 3, 4, 5, 4]. x: u4 = position of vertex 4 (P-frame of A2-p0090: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A2-p0090.json --h 0.06`; builder commit 09b9a7dd2; spec sha256 90f27d862d4978d7. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 109238, E 327774, F 218516, chi -20, bad edges 0, components 1, links ok True; final mesh: V 179029, E 537147, F 358098, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 113 of 113 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 16, 'w_meets': 66, 'total': 96}; spec {'drop': 14, 'collision': 16, 'w_meets': 66, 'total': 96} | yes |
| U1 | < 1e-9 | 1.78e-14 (double), 3.64e-40 (160 bits) | yes |
| U2 | < 1e-8 | -2.84e-13; area 125.663706143591 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.14e-35; 40 vertex cycles, error 3.80e-33 | yes |
| U4 | < 1e-8; 0; -20 | area difference -6.51e-12; 126 faces, 0 without partner; V - E + F = -20; circumradius 4.9005 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7915, median 3.8e-06, max 4.9e-05, over 1e-3: 0; x: n 7915, median 3.9e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 471729, median 3.8e-06, max 7.4e-05; x: n 471729, median 3.9e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 2.9e-05, 5.0e-05; max x 7.7e-05, 1.3e-04, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8990; holes 0; 216 charts | yes |
| P1 | < 1e-30 | closing errors 3.14e-80, 7.28e-79, 1.41e-78, 1.8e-78, 2.22e-78; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1803 of 1803 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.4e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2879170 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 35 | 0 (seed 35) | 1 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1993 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1997 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1993 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1994; G1s: 1 of 1994; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 4 of 1991; G1s: 4 of 1991; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1993; G1s: 1 of 1994; left out: 4; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 42350 | 7.1e-06 | 8.9e-01 | 1.0e+00 | 1883 |
| 0.02 to 0.05 | 22624 | 7.1e-06 | 8.7e-01 | 9.9e-01 | 1827 |
| 0.05 to 0.1 | 29298 | 6.2e-06 | 5.9e-01 | 9.9e-01 | 627 |
| 0.1 to 0.3 | 87131 | 7.2e-06 | 1.7e-04 | 9.3e-01 | 257 |
| 0.3 to 99 | 290001 | 4.7e-06 | 3.6e-05 | 2.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.3e-07, 7.2e-01, 1.0e+00; after the root step 2.2e-17, 7.2e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 154696 chart 197 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00; vertex 138585 chart 197 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00; vertex 14833 chart 197 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00; vertex 13 chart 77 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00; vertex 138386 chart 77 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00; vertex 14833 chart 197 settled 1 fails () exact 32 GPU 0 CPU 32 time 0 smallest gap 1.0e+00.

## Places

Sheets 6. Punctures: drop 14, collision 16, w_meets 66, total 96. 0/0 places: 12. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1, 1]; y = -1.31528+0i: [2, 1, 1, 1, 1]; y = -0.881715+0i: [2, 1, 1, 1, 1]; y = 0.332789+0i: [2, 1, 1, 1, 1]; y = 0.41905+0i: [2, 1, 1, 1, 1]; y = 1.37583+0i: [2, 1, 1, 1, 1]; y = 18.9237+0i: [2, 1, 1, 1, 1]; y = 0.693904+0.046302i: [2, 1, 1, 1, 1]; y = 0.693904-0.046302i: [2, 1, 1, 1, 1]; y = 0.73139+0.100275i: [2, 1, 1, 1, 1]; y = 0.73139-0.100275i: [2, 1, 1, 1, 1]; y = 0.401441+0.175321i: [2, 1, 1, 1, 1]; y = 0.401441-0.175321i: [2, 1, 1, 1, 1]; y = 0.633461+0.315804i: [2, 1, 1, 1, 1]; y = 0.633461-0.315804i: [2, 1, 1, 1, 1]; y = 0.0358522+0.487236i: [2, 1, 1, 1, 1]; y = 0.0358522-0.487236i: [2, 1, 1, 1, 1]; y = 0.796025+0.621486i: [2, 1, 1, 1, 1]; y = 0.796025-0.621486i: [2, 1, 1, 1, 1]; y = 0.129812+0.719687i: [2, 1, 1, 1, 1]; y = 0.129812-0.719687i: [2, 1, 1, 1, 1]; y = -0.0302598+0.765701i: [2, 1, 1, 1, 1]; y = -0.0302598-0.765701i: [2, 1, 1, 1, 1]; y = -0.551036+0.826691i: [2, 1, 1, 1, 1]; y = -0.551036-0.826691i: [2, 1, 1, 1, 1]; y = -0.892778+1.06939i: [2, 1, 1, 1, 1]; y = -0.892778-1.06939i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1]; y = inf: [2, 2, 2].

Shortest distinct translation lengths: 3.52928, 3.90900, 4.21671, 4.45770, 4.65985, 4.68175, 4.87144, 5.02066, 5.10391, 5.19512, 5.29319, 5.36075, 5.39513, 5.48018, 5.53546, 5.66121, 5.66793, 5.71605, 5.73628, 5.83251.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2654208 | 1dcaed02b7a2388e |
| data/chart_map.png | 39145 | 500468e2a39db859 |
| data/chart_meta.json | 92123 | 709615b36fd80730 |
| data/conformal_data.js | 90373 | e4771417ea723276 |
| data/curve_data.js | 73815 | f186426e3adb6743 |

Total 2.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 99, mono 20, metric 272, group 450, charts 53, page 1, browser 227, gate 145, gate31 137, gate35 146, gate41 150, gate42 154, gate43 175, gate-dyn 79. Peak memory of one process 4.6 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u4, y = u3 of the source record. Genus RAW: census row of the site: tier raw, verifier: CONFIRMED-WEAK. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: all 14 drop places honest (kinds.py).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js d054b1bd8d7c5670, js/curve_core.js 960671c3c0f6239a, js/df64.js 269fdfac130140b4, js/dynpane.js 6d2e589a4b922e2e, data/chart_grids.bin 1dcaed02b7a2388e, data/chart_map.png 500468e2a39db859, data/chart_meta.json 709615b36fd80730, data/conformal_data.js e4771417ea723276, data/curve_data.js f186426e3adb6743. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 896 | {"map size": 1024, "last line": "A2-p0090 rc 0 wall 895 s {'spec': 1, 'cover': 99, 'mono': 20, 'metric': 272, 'group': 450, 'charts': 53, 'page': 1} peak GB 4.6", "hash list": "none given"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 1 | {"places touching to order 5, e at least 2": [135], "model file": true} |
| model | 79 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {"0": 3}, "rule": "H5", "last line": "merged H5 period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "carried": "off", "reader32": "off"} |
| closeup | 92 | {"result": "A2-p0090 close-up places 96 largest 1.0e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 96, with a result 96, no point kept 0"} |
| whole | 5 | {"step limit of the page": "1e-8", "vertices": 179029, "in no chart": 0, "over 1e-3": 0, "no value": 0, "tool says": "pass", "largest, coefficients and marked points": "['2.8e-04', '0.0e+00', '1.6e-16', '0.0e+00', '5.8e-05', '1.9e-04', '4.6e-04', '4.4e-04']"} |
| opening | 50 | {"passed over (candidate, cycles)": [], "point": [0.16733231297376125, 0.044836558128951196], "candidate": 1, "distance": 0.36787594860105044, "nearest": "W51 w_meets", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| v2 | 229 | {"V2": [1, 1, 1, 1], "passed": {"V1": true, "V2": true, "V3": true, "V4": true}, "opening point": [0.16733231297376125, 0.044836558128951196], "V3 largest": 1.2452230933540375e-16, "V4 largest": 9.43689570931383e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 0.0, "marked": [0]}], "attracting cycles, second view": [{"period": 1, "multiplier": 0.0, "marked": [0]}]} |
| build | 986 | {"checks": "31, failed [], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %", "G1": "1 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0", "G1 seed 31": "4 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0", "G1 seed 35": "1 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0", "G1t seed 41": "0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1993", "G1t seed 42": "0 of 1997 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1997", "G1t seed 43": "0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 |
| points | 127 | {"points that differ": 5, "wrong": 5, "by kind": {"right": 0, "wrong": 5, "mixed": 0, "noanswer_colour": 0, "noanswer_none": 0, "wrong colour": 0, "no colour though the answer is clear": 5}, "wrong points": [{"vertex": 154696, "chart": 197, "seeds": [32], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "4.80018949", "4.81303432", "2362002.2"], "cause": "cause not looked for (owner's word of 25 December 2026: nothing new is hunted): the page leaves the point undecided, the exact orbit is captured (code 32); the map there has a fixed point of modulus over 1e6; counted in the banner; written by the maker session poly3-preper, not a finding", "cause_by": "person"}, {"vertex": 138585, "chart": 197, "seeds": [31], "shown": 0, "exact": 32, "how": "capture", "multipliers": [], "fixed": ["0", "4.55530656", "6.53098564", "5428437.76"], "cause": "cause not looked for (o |
| agree | 138 | {"candidates": 10071, "points": 200, "gaps": [1, 1], "by kind": {"right": 200, "wrong": 0, "mixed": 0, "noanswer_colour": 0, "noanswer_none": 0, "wrong colour": 0, "no colour though the answer is clear": 0}, "wrong points": []} |
| display | 477 | {"start": [0, 0], "score": null, "kinds": "all 14 drop places honest (kinds.py)", "V1_errors": 0, "V2_new": [1, 1, 1, 1], "pixels that differ from the page before": [0, 0]} |
| pictures | 263 | {"1280": {"seconds": 113.08, "ready": 80.673, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 148.854, "ready": 116.26, "still": true, "errors": [], "failed": [], "over": false}} |

### Beside the raw gate numbers: the points that differ, by the exact map

RAW, no level uses these numbers. Reason: closeness = the gate called an orbit captured that leaves again; steps = the gate stopped too early.

| seed | check | differ (raw) | looked up | page right | wrong colour | no colour though the answer is clear | mixed or no answer | reason where the page is right |
|---|---|---|---|---|---|---|---|---|
| 32 | G1 | 1 | 1 | 0 | 0 | 1 | 0 | - |
| 31 | G1 | 4 | 4 | 0 | 0 | 4 | 0 | - |
| 35 | G1 | 1 | 1 | 0 | 0 | 1 | 0 | - |
| 41 | G1t | 0 | 0 | 0 | 0 | 0 | 0 | - |
| 42 | G1t | 0 | 0 | 0 | 0 | 0 | 0 | - |
| 43 | G1t | 0 | 0 | 0 | 0 | 0 | 0 | - |
