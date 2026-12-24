# A1-p0382-g2: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42; FAILED and shown: G1, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0382 of A1-p0382, stratum A1, tau [3, 4, 5, 3, 6, 7, 5, 4]. x: x = x3 = position of vertex 3 (frame of A1-p0382: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0382-g2.json --h 0.06`; builder commit 97e5906f7; spec sha256 cf994c052c3c10a5. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 22218, E 66660, F 44440, chi -2, bad edges 0, components 1, links ok True; final mesh: V 40116, E 120354, F 80236, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 32 of 32 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 12, 'w_meets': 10, 'total': 34}; spec {'drop': 12, 'collision': 12, 'w_meets': 10, 'total': 34} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.19e-39 (160 bits) | yes |
| U2 | < 1e-8 | -4.80e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.99e-37; 7 vertex cycles, error 3.26e-36 | yes |
| U4 | < 1e-8; 0; -2 | area difference 7.11e-15; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1419 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8387, median 4.1e-06, max 9.2e-05, over 1e-3: 0; x: n 8387, median 4.2e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 111853, median 4.2e-06, max 1.5e-04; x: n 111853, median 4.2e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.7e-05, 8.2e-05; max x 1.6e-05, 3.7e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8845; holes 0; 105 charts | yes |
| P1 | < 1e-30 | closing errors 9.01e-80, 1.31e-79, 4.07e-80, 8.68e-81, 5.96e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1799 of 1799 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.9e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1374220 bytes | yes |
| G1 | 0 (seed 32) | 1 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 3 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 3 of 1994 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1992 settled points differ (in double: 1); conditioned (G1) points left out: 1; G1 on this seed: 1 of 1993 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1993 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 1 of 1988; G1s: 1 of 1988; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1993; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 3 of 1987; G1s: 3 of 1987; left out: 3; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 16625 | 6.7e-06 | 1.1e-02 | 3.0e-02 | 169 |
| 0.02 to 0.05 | 9813 | 8.3e-06 | 8.4e-05 | 2.1e-04 | 0 |
| 0.05 to 0.1 | 14318 | 7.3e-06 | 1.6e-04 | 4.6e-04 | 0 |
| 0.1 to 0.3 | 51020 | 7.1e-06 | 1.9e-04 | 4.4e-04 | 0 |
| 0.3 to 99 | 19965 | 6.4e-06 | 7.7e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.6e-07, 9.5e-01, 1.0e+00; after the root step 1.8e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 9768 chart 51 settled 1 fails () exact 0 GPU 4 CPU 3 time 600 smallest gap nan; vertex 9761 chart 51 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 9758 chart 51 settled 1 fails () exact 5 GPU 3 CPU 3 time 600 smallest gap nan; vertex 9647 chart 27 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 9643 chart 27 settled 1 fails () exact 0 GPU 3 CPU 0 time 600 smallest gap nan; vertex 9761 chart 51 settled 1 fails () exact 0 GPU 5 CPU 0 time 600 smallest gap nan; vertex 9743 chart 51 settled 1 fails () exact 5 GPU 0 CPU 5 time 600 smallest gap nan; vertex 9726 chart 51 settled 1 fails () exact 5 GPU 3 CPU 5 time 600 smallest gap nan.

## Places

Sheets 4. Punctures: drop 12, collision 12, w_meets 10, total 34. 0/0 places: 7. Cycle types over the branch candidates that are not trivial: y = 1+1i: [2, 1, 1]; y = 1-1i: [2, 1, 1]; y = -11.2425+0i: [2, 1, 1]; y = -0.46574+0i: [2, 1, 1]; y = 0.854102+0.185585i: [2, 1, 1]; y = 0.854102-0.185585i: [2, 1, 1]; y = 0.25+0i: [2, 2]; y = inf: [2, 2].

Shortest distinct translation lengths: 2.28492, 3.11421, 3.13887, 3.35477, 3.56547, 3.56569, 4.49356, 4.56984, 4.77906, 4.77932, 4.95761, 5.04651, 5.04689, 5.55732, 5.55761, 5.65223, 5.75641, 5.94057, 5.95044, 5.97476.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1290240 | 028f679a9a089163 |
| data/chart_map.png | 23571 | f4e822d2ddbbc5e4 |
| data/chart_meta.json | 36128 | 3993bc15ade28787 |
| data/conformal_data.js | 22071 | b1b0fc9f8ff29586 |
| data/curve_data.js | 6851 | 3b8db3c05fba50c9 |

Total 1.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 15, mono 2, metric 11, group 22, charts 14, page 1, browser 1256, gate 153, gate31 169, gate35 177, gate41 174, gate42 176, gate43 195, gate-dyn 67. Peak memory of one process 2.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0382-g2/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0382-g2/). The other variables on the model: t = (3 - 2*x)/(x - 2); x5 = (x**2 + x*y - 4*x - 2*y + 4)/(2*x*y - x - 3*y + 2); x6 = (x - 2)/(2*x - 3); x7 = x - 2 f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 2 from genus on file (census, raw, one session; component of genus 2 of a curve that splits); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 028f679a9a089163, data/chart_map.png f4e822d2ddbbc5e4, data/chart_meta.json 3993bc15ade28787, data/conformal_data.js b1b0fc9f8ff29586, data/curve_data.js 3b8db3c05fba50c9. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A1-p0382-g2 close-up places 34 largest 6.4e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 40116 over 1e-3, largest 5.2e-04. Missed: G1 (1 of 1990, 0 of 1994, 3 of 1990); G1t (3 of 1991, 1 of 1992, 0 of 1991). Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
