# A1-p0338: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0338 of A1-p0338, stratum A1, tau [3, 4, 5, 1, 6, 3, 4]. x: x = x3 = position of vertex 3 (frame of A1-p0338: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0338.json --h 0.06`; builder commit 97e5906f7; spec sha256 db43387a292de9c0. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 28178, E 84540, F 56360, chi -2, bad edges 0, components 1, links ok True; final mesh: V 41676, E 125034, F 83356, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 58 of 58 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 17, 'w_meets': 24, 'total': 58}; spec {'drop': 17, 'collision': 17, 'w_meets': 24, 'total': 58} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.21e-39 (160 bits) | yes |
| U2 | < 1e-8 | -6.93e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.60e-37; 6 vertex cycles, error 6.72e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.12e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2185 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8277, median 3.8e-06, max 1.2e-04, over 1e-3: 0; x: n 8277, median 4.0e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 114597, median 3.9e-06, max 1.6e-04; x: n 114597, median 4.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 2.6e-05, 6.8e-05; max x 1.3e-05, 3.0e-05, 5.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8513; holes 0; 80 charts | yes |
| P1 | < 1e-30 | closing errors 3.14e-80, 5.34e-79, 2.34e-81, 3.36e-81, 5.67e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9983, disc off centre 0.9978, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1798 of 1800 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1793 of 1797 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.0e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1068596 bytes | yes |
| G1 | 0 (seed 32) | 8 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 6 of 1986 conditioned points differ, 14 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 5 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 5 of 1981 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 5 of 1970 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 10 of 1983 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 8 of 1978 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 11 of 1987 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 2 of 1977; G1s: 2 of 1977; left out: 9; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1975; G1s: 1 of 1975; left out: 7; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 4 of 1976; G1s: 4 of 1976; left out: 10; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 20786 | 7.9e-06 | 5.6e-05 | 8.5e-01 | 152 |
| 0.02 to 0.05 | 12579 | 6.5e-06 | 2.1e-03 | 8.5e-01 | 15 |
| 0.05 to 0.1 | 13176 | 7.3e-06 | 6.8e-05 | 2.9e-04 | 0 |
| 0.1 to 0.3 | 54759 | 7.1e-06 | 1.5e-04 | 6.6e-04 | 0 |
| 0.3 to 99 | 13127 | 8.0e-06 | 6.8e-05 | 4.6e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.7e-07, 5.3e-01, 9.3e-01; after the root step 1.9e-17, 5.3e-01, 9.3e-01.

G1, conditioned points that differ (all seeds): vertex 15484 chart 8 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 0 time 600 smallest gap nan; vertex 16023 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15808 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15770 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15386 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15767 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15814 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 15330 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15886 chart 8 settled 1 fails () exact 3 GPU 0 CPU 0 time 600 smallest gap nan; vertex 15751 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15788 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15433 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15785 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15353 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15445 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 16023 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15379 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15429 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15257 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15353 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15405 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15361 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15363 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15814 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 3 time 600 smallest gap nan; vertex 15737 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15429 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15784 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15439 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15986 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15362 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15993 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15361 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15424 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15349 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15382 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15379 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15980 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15777 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 15443 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15356 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15385 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15262 chart 8 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 15740 chart 8 settled 0 fails (iv) exact 0 GPU 3 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 17, collision 17, w_meets 24, total 58. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = -6.98669+0i: [2, 1]; y = 0.315363+0.100544i: [2, 1]; y = 0.315363-0.100544i: [2, 1]; y = 0.552982+0.144229i: [2, 1]; y = 0.552982-0.144229i: [2, 1]; y = 1+0i: [3]; y = inf: [2, 1].

Shortest distinct translation lengths: 2.16316, 2.70180, 2.87153, 3.46484, 3.58099, 3.96220, 4.29769, 4.32633, 4.37294, 4.41817, 4.50231, 4.61710, 4.67396, 4.69652, 5.31380, 5.40359, 5.44109, 5.55417, 5.74305, 5.76237.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 983040 | eeb6c959316dcd4f |
| data/chart_map.png | 23136 | 55454aeeeb4483c4 |
| data/chart_meta.json | 28343 | 8c6dce619b8c0cd2 |
| data/conformal_data.js | 31572 | f344e882fb91d31f |
| data/curve_data.js | 5606 | da9fb1e403e0531b |

Total 1.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 26, mono 4, metric 32, group 25, charts 14, page 1, browser 1998, gate 211, gate31 233, gate35 241, gate41 312, gate42 524, gate43 520, gate-dyn 640. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0338/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0338/). The other variables on the model: t = (-4*x*y + 2*x + 4*y**2 - 2*y + 1)/(2*x*y - x - 2*y**2); x5 = (2*x*y - x - 2*y**2 + 4*y - 2)/(2*y - 1); x6 = (2*x*y - x - 2*y**2)/(2*y - 1) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 2 from genus on file (census, raw, one session); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9983, disc off centre 0.9978, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9983, disc off centre 0.9978, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin eeb6c959316dcd4f, data/chart_map.png 55454aeeeb4483c4, data/chart_meta.json 8c6dce619b8c0cd2, data/conformal_data.js f344e882fb91d31f, data/curve_data.js da9fb1e403e0531b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A1-p0338 close-up places 58 largest 1.2e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 41676 over 1e-3, largest 6.6e-04. Missed: G1 (8 of 1986, 3 of 1982, 6 of 1986); G1t (5 of 1978, 5 of 1970, 8 of 1978). Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
