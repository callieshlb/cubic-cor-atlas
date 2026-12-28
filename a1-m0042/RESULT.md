# A1-m0042: page for the genus 6 curve (RAW)

Status: **released RAW under AUTO_RELEASE A (2026-12-24), misses stated in the yellow box; as built: HELD, STOP: failed V2, G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-m0042 of A1-m0042, stratum A1, tau [1, 5, 5, 0, 2]. x: position of vertex 2 (frame of A1-m0042: vertices 4, 5, 1 at 0, 1, infinity; vertex 0 the fourth critical point). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-m0042.json --h 0.06`; builder commit db1596233; spec sha256 64d514e39b526dfb. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 52720, E 158190, F 105460, chi -10, bad edges 0, components 1, links ok True; final mesh: V 86243, E 258759, F 172506, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 67 of 67 candidates equal | yes |
| M4 | equal where given | computed {'drop': 23, 'collision': 2, 'w_meets': 11, 'total': 36}; spec {'drop': 23, 'collision': 2, 'w_meets': 11, 'total': 36} | yes |
| U1 | < 1e-9 | 1.24e-14 (double), 2.41e-40 (160 bits) | yes |
| U2 | < 1e-8 | 7.11e-15; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.17e-35; 23 vertex cycles, error 1.76e-35 | yes |
| U4 | < 1e-8; 0; -10 | area difference -2.45e-10; 66 faces, 0 without partner; V - E + F = -10; circumradius 4.3796 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8172, median 4.1e-06, max 7.1e-05, over 1e-3: 0; x: n 8172, median 4.0e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 235221, median 4.1e-06, max 1.0e-04; x: n 235221, median 4.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.8e-05, 4.7e-05; max x 5.7e-05, 5.1e-05, 6.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8915; holes 0; 159 charts | yes |
| P1 | < 1e-30 | closing errors 4.53e-81, 1.6e-78, 1.27e-79, 1.68e-79, 2.34e-79; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.5942 | **NO** |
| V2s start view | raw, no level | 1772 of 1772 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1759 of 1760 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2100435 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1947 conditioned points differ, 53 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 31 | 0 (seed 31) | 4 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1941 conditioned points differ, 59 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 4 of 1892 settled points differ (in double: 2); conditioned (G1) points left out: 48; G1 on this seed: 4 of 1940 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1886 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 3 of 1933 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 4 of 1890 settled points differ (in double: 3); conditioned (G1) points left out: 47; G1 on this seed: 5 of 1937 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 3 of 1890; G1s: 3 of 1890; left out: 57; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 2 of 1889; G1s: 2 of 1889; left out: 57; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1882; G1s: 3 of 1882; left out: 59; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 0, 0 of 2025; conditioned 0 of 2025, 1 of 2017, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 26092 | 6.8e-06 | 3.4e-04 | 1.0e-01 | 108 |
| 0.02 to 0.05 | 15668 | 6.7e-06 | 3.5e-04 | 1.1e-01 | 46 |
| 0.05 to 0.1 | 12757 | 8.0e-06 | 2.4e-04 | 7.9e-04 | 0 |
| 0.1 to 0.3 | 55741 | 7.7e-06 | 1.6e-04 | 7.7e-04 | 0 |
| 0.3 to 99 | 124736 | 6.1e-06 | 4.8e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-07, 6.5e-01, 1.0e+00; after the root step 1.8e-17, 6.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 58202 chart 145 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 37171 chart 14 settled 1 fails () exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 37166 chart 14 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 61163 chart 26 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 58202 chart 145 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 5949 chart 44 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 37139 chart 14 settled 1 fails () exact 10 GPU 3 CPU 3 time 600 smallest gap nan; vertex 37104 chart 14 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 4829 chart 139 settled 1 fails () exact 0 GPU 25 CPU 0 time 600 smallest gap nan; vertex 66832 chart 89 settled 0 fails (iii) exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 14654 chart 140 settled 0 fails (iii) exact 0 GPU 22 CPU 0 time 600 smallest gap nan; vertex 33594 chart 16 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan; vertex 37230 chart 14 settled 1 fails () exact 2 GPU 3 CPU 3 time 600 smallest gap nan; vertex 76805 chart 88 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 36945 chart 14 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 65112 chart 13 settled 1 fails () exact 0 GPU 24 CPU 24 time 600 smallest gap nan; vertex 37200 chart 14 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 21562 chart 138 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 62547 chart 139 settled 0 fails (iii) exact 0 GPU 20 CPU 20 time 600 smallest gap nan; vertex 5949 chart 44 settled 0 fails (iii) exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 21562 chart 138 settled 0 fails (iii) exact 0 GPU 14 CPU 14 time 600 smallest gap nan; vertex 61163 chart 26 settled 1 fails () exact 0 GPU 25 CPU 25 time 600 smallest gap nan; vertex 37169 chart 14 settled 1 fails () exact 2 GPU 3 CPU 2 time 600 smallest gap nan; vertex 37106 chart 14 settled 1 fails () exact 0 GPU 3 CPU 2 time 600 smallest gap nan; vertex 64262 chart 19 settled 1 fails () exact 0 GPU 22 CPU 22 time 600 smallest gap nan.

## Places

Sheets 5. Punctures: drop 23, collision 2, w_meets 11, total 36. 0/0 places: 39. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1]; y = 1.5+0i: [2, 1, 1, 1]; y = -5.55604+0i: [2, 1, 1, 1]; y = -0.269288+0i: [2, 1, 1, 1]; y = -0.194676+0i: [2, 1, 1, 1]; y = 4.07299+0i: [2, 1, 1, 1]; y = 0.468307+0.0316935i: [2, 1, 1, 1]; y = 0.468307-0.0316935i: [2, 1, 1, 1]; y = 0.52047+0.0501576i: [2, 1, 1, 1]; y = 0.52047-0.0501576i: [2, 1, 1, 1]; y = 0.924741+0.68412i: [2, 1, 1, 1]; y = 0.924741-0.68412i: [2, 1, 1, 1]; y = -2.3537+0.897744i: [2, 1, 1, 1]; y = -2.3537-0.897744i: [2, 1, 1, 1]; y = 1.77281+1.44881i: [2, 1, 1, 1]; y = 1.77281-1.44881i: [2, 1, 1, 1]; y = -1.35912+2.40487i: [2, 1, 1, 1]; y = -1.35912-2.40487i: [2, 1, 1, 1]; y = -2+0i: [2, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1].

Shortest distinct translation lengths: 2.98023, 3.52425, 3.62780, 3.64357, 3.89727, 4.15643, 4.22175, 4.23154, 4.34848, 4.49377, 4.54740, 4.71032, 4.74633, 4.76531, 5.06672, 5.14061, 5.14431, 5.18443, 5.48266, 5.59939.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1953792 | 51c67c2705af73b0 |
| data/chart_map.png | 31875 | 42aaab3a9878668b |
| data/chart_meta.json | 66194 | fec02d86e7f9c052 |
| data/conformal_data.js | 42649 | 293b5086b5fed818 |
| data/curve_data.js | 21919 | 88c0e753f33220a8 |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 3, metric 86, group 394, charts 22, page 1, browser 981, gate 139, gate31 142, gate35 147, gate41 127, gate42 134, gate43 150, gate-dyn 87. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Merge curve in the PCF layout: "free" is the root vertex 0 (named critical point, the start of the dynamics), not a free critical point; every critical point of f is a vertex. marked[k] is vertex vertex_of_marked[k] of the portrait; tau index 5 = the root. w_meets = the root meets a vertex. x = x2, y = x3 of the census variables.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.182184, -0.679921 of the disc, score 0.0000, 1 visible regions; 78 of 97 candidates admissible.

Puncture kinds: 23 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.5942; before: agreement: disc start 0.9994, disc off centre 0.9989, dynamical plane start 1.0000, off centre 0.5942.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 567ecef457d4e487, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 51c67c2705af73b0, data/chart_map.png 42aaab3a9878668b, data/chart_meta.json fec02d86e7f9c052, data/conformal_data.js 293b5086b5fed818, data/curve_data.js 88c0e753f33220a8. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## From surface to page (one.py)

RAW, HELD. Not done here: surface test and count by another session.

| step | seconds | raw |
|---|---|---|
| surface | 538 | {"map size": 1024, "last line": "A1-m0042 rc 0 wall 538 s {'spec': 1, 'cover': 31, 'mono': 3, 'metric': 86, 'group': 394, 'charts': 22, 'page': 1} peak GB 4.3", "hash list": "5 of 5 files equal"} |
| gates_a | 0 | {"passed": "13 of 13", "failed": []} |
| entries | 1 | {"places touching to order 5, e at least 2": [], "model file": true} |
| model | 27 | {"checks": "{'b': True, 'c': True}"} |
| rules | 0 | {"critical marked points on a cycle, local degree": {}, "rule": "H", "last line": "merged H period6 loops"} |
| switches | 0 | {"double": "off", "slow": "off", "floor": "off", "gradient": "off", "alt_first": "on"} |
| closeup | 123 | {"result": "A1-m0042 close-up places 63 largest 1.8e-04 over 1e-3: none pass places with fewer than 90 % of the points (place, points): none; places without a page value: none ", "places": "rc 0 places asked 63, with a result 63, no point kept 0"} |
| whole | 4 | {"step limit of the page": "1e-8", "vertices": 86243, "in no chart": 0, "over 1e-3": 1, "no value": 0, "tool says": "FAILED", "largest, coefficients and marked points": "['1.3e-03', '0.0e+00', '1.8e-04', '8.2e-05', '0.0e+00', '1.6e-16', '7.9e-04']"} |
| opening | 9 | {"passed over (candidate, cycles)": [], "point": [0.0, 0.0], "candidate": 0, "distance": 0.44183423553776363, "nearest": "D23 drop", "level": 0.15, "fits": true, "cycles": [{"period": 1, "multiplier": 1.2658717430500771e-05, "marked": []}]} |
| v2 | 982 | {"V2": [0.9994456762749445, 0.9988913525498891, 1, 0.5941840277777778], "passed": {"V1": true, "V2": false, "V3": true, "V4": true}, "opening point": [0.0, 0.0], "V3 largest": 1.2497496284279283e-16, "V4 largest": 8.743006318923108e-16, "attracting cycles, start view": [{"period": 1, "multiplier": 1.2658717430500771e-05, "marked": []}], "attracting cycles, second view": [{"period": 23, "multiplier": 0.05296960154247387, "marked": []}], "V2 missed views": [3], "V2 gate": "MISSED (stated, M3 ruling 10:40Z)"} |
| build | 927 | {"checks": "31, failed ['V2', 'G1t seed 41', 'G1t seed 43'], failed and shown ['G1', 'G1 seed 31', 'G1 seed 35']", "gates": {"CC": "stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle", "G1": "4 of 1947 conditioned points differ, 53 unconditioned; page data read in double: 4", "G1 seed 31": "4 of 1946 conditioned points differ, 54 unconditioned; page data read in double: 3", "G1 seed 35": "5 of 1941 conditioned points differ, 59 unconditioned; page data read in double: 3", "G1t seed 41": "4 of 1892 settled points differ (in double: 2); conditioned (G1) points left out: 48; G1 on this seed: 4 of 1940", "G1t seed 42": "0 of 1886 settled points differ (in double: 0); conditioned (G1) points left out: 47; G1 on this seed: 3 of 1933", "G1t seed 43": "4 of 1890 settled points differ (in double: 3); conditioned (G1) points left out: 47; G1 on this s |
| points | 282 | {"points that differ": 21, "wrong": 7, "by kind": {"right": 0, "wrong": 7, "mixed": 12, "noanswer_colour": 2, "noanswer_none": 0}, "wrong points": [{"vertex": 37166, "chart": 14, "seeds": [32], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.886287859], "fixed": ["0.886287859", "1.15754176", "26.0567406", "28.7741708"], "cause": null}, {"vertex": 37139, "chart": 14, "seeds": [31], "shown": 3, "exact": 10, "how": "cycle", "multipliers": [1.03505382, 0.33257292], "fixed": ["1.01643306", "1.03505382", "24.4915976", "24.6627395"], "cause": null}, {"vertex": 37104, "chart": 14, "seeds": [31], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.935007231], "fixed": ["0.935007231", "1.12900884", "21.3596414", "22.9776243"], "cause": null}, {"vertex": 37230, "chart": 14, "seeds": [35], "shown": 3, "exact": 2, "how": "cycle", "multipliers": [0.903643514], "fixed": ["0.903643514",  |
| display | 1080 | {"start": [0.18218417625318972, -0.6799206021119863], "score": 0, "kinds": "23 honest, 0 with good reduction (none)", "V1_errors": 0, "V2_new": [0.9994456762749445, 0.9988913525498891, 1, 0.5941840277777778], "pixels that differ from the page before": [0, 0], "V2 exception": "the owner, in the chat of the orchestrator, 28 December 2026: \"Release both pages\", in answer to \"May A2-m0096 and A1-m0042 go out with a first sentence on each page saying that some right-hand cells show undecided for lack of steps, never a wrong cycle, and that more steps on the slider clear all of them on A2-m0096 and most of them on A1-m0042?\" (relayed by the orchestrator 06:02Z; REGISTRATION.md, Addendum 37)"} |
| pictures | 469 | {"1280": {"seconds": 152.621, "ready": 120.348, "still": true, "errors": [], "failed": [], "over": false}, "1920": {"seconds": 316.192, "ready": 283.778, "still": true, "errors": [], "failed": [], "over": false}} |
