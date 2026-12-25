# A1-p0237: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0237 of A1-p0237, stratum A1, tau [0, 3, 4, 5, 6, 0, 4]. x: x = x3 = position of vertex 3 (frame of A1-p0237: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0237.json --h 0.06`; builder commit 614ee4162f; spec sha256 8d8a43feb4af00ea. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 56264, E 168828, F 112552, chi -12, bad edges 0, components 1, links ok True; final mesh: V 96449, E 289383, F 192922, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 85 of 85 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 16, 'w_meets': 30, 'total': 64}; spec {'drop': 18, 'collision': 16, 'w_meets': 30, 'total': 64} | yes |
| U1 | < 1e-9 | 1.69e-14 (double), 2.88e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.48e-36; 25 vertex cycles, error 1.75e-33 | yes |
| U4 | < 1e-8; 0; -12 | area difference -2.27e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.5303 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8111, median 3.8e-06, max 4.8e-05, over 1e-3: 0; x: n 8111, median 4.0e-06, max 2.0e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 260489, median 3.8e-06, max 5.9e-05; x: n 260489, median 4.0e-06, max 2.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.6e-05, 2.4e-05, 3.5e-05; max x 1.3e-04, 2.1e-04, 2.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8853; holes 0; 154 charts | yes |
| P1 | < 1e-30 | closing errors 6.01e-81, 1.16e-80, 3.55e-81, 1.45e-80, 1.49e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9961, disc off centre 0.9878, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1789 of 1793 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1746 of 1751 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2058130 bytes | yes |
| G1 | 0 (seed 32) | 10 of 1966 conditioned points differ, 34 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 31 | 0 (seed 31) | 17 of 1955 conditioned points differ, 45 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 5 of 1965 conditioned points differ, 35 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 11 of 1942 settled points differ (in double: 0); conditioned (G1) points left out: 25; G1 on this seed: 11 of 1967 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 10 of 1949 settled points differ (in double: 3); conditioned (G1) points left out: 12; G1 on this seed: 12 of 1961 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 9 of 1934 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 12 of 1955 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 7 of 1935; G1s: 7 of 1935; left out: 31; conditioned points where a change of 1e-14 changes the reference: 12 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 15 of 1925; G1s: 15 of 1926; left out: 30; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 5 of 1939; G1s: 5 of 1940; left out: 26; conditioned points where a change of 1e-14 changes the reference: 9 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 1940, 0 of 2025; conditioned 0 of 2025, 0 of 1955, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 25363 | 7.7e-06 | 1.8e-01 | 1.0e+00 | 288 |
| 0.02 to 0.05 | 16466 | 7.6e-06 | 1.0e+00 | 1.0e+00 | 757 |
| 0.05 to 0.1 | 12921 | 7.9e-06 | 1.0e+00 | 1.0e+00 | 593 |
| 0.1 to 0.3 | 52557 | 7.9e-06 | 1.5e-01 | 1.0e+00 | 820 |
| 0.3 to 99 | 152948 | 6.4e-06 | 5.0e-05 | 2.7e-03 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.9e-06, 5.3e-01, 7.5e-01; after the root step 2.2e-17, 5.3e-01, 7.5e-01.

G1, conditioned points that differ (all seeds): vertex 60386 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 92981 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 72554 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 88863 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 81787 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 37186 chart 99 settled 1 fails () exact 2 GPU 0 CPU 2 time 600 smallest gap 1.0e+00; vertex 19362 chart 143 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 254 smallest gap 1.0e+00; vertex 25860 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 67641 chart 135 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 207 smallest gap 1.0e+00; vertex 81321 chart 23 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 72 smallest gap 1.0e+00; vertex 70768 chart 119 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 18738 chart 99 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 92005 chart 109 settled 1 fails () exact 19 GPU 32 CPU 19 time 600 smallest gap 1.0e+00; vertex 79222 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 154 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 62419 chart 95 settled 1 fails () exact 32 GPU 0 CPU 32 time 159 smallest gap 1.0e+00; vertex 74570 chart 137 settled 1 fails () exact 32 GPU 0 CPU 32 time 105 smallest gap 1.0e+00; vertex 15574 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 57082 chart 119 settled 1 fails () exact 32 GPU 0 CPU 32 time 235 smallest gap 1.0e+00; vertex 72558 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 57636 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 69274 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 19706 chart 123 settled 1 fails () exact 32 GPU 1 CPU 32 time 32 smallest gap 1.0e+00; vertex 25811 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 64972 chart 13 settled 1 fails () exact 32 GPU 0 CPU 32 time 135 smallest gap 1.0e+00; vertex 25830 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 61033 chart 35 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 20458 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 49461 chart 136 settled 1 fails () exact 32 GPU 0 CPU 32 time 197 smallest gap 1.0e+00; vertex 92005 chart 109 settled 1 fails () exact 19 GPU 32 CPU 19 time 600 smallest gap 1.0e+00; vertex 82894 chart 109 settled 1 fails () exact 32 GPU 1 CPU 32 time 42 smallest gap 1.0e+00; vertex 25834 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 86518 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 82649 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 65263 chart 123 settled 1 fails () exact 32 GPU 1 CPU 32 time 20 smallest gap 1.0e+00; vertex 72583 chart 35 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 82646 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 88864 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 25850 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 86460 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 23768 chart 136 settled 1 fails () exact 32 GPU 0 CPU 32 time 43 smallest gap 1.0e+00; vertex 59167 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 13263 chart 82 settled 1 fails () exact 32 GPU 0 CPU 32 time 157 smallest gap 1.0e+00; vertex 82560 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 10318 chart 109 settled 1 fails () exact 32 GPU 1 CPU 32 time 14 smallest gap 1.0e+00; vertex 20174 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 83202 chart 78 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 93697 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 62200 chart 118 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 188 smallest gap 1.0e+00; vertex 15694 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 71702 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 94146 chart 35 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 52104 chart 22 settled 1 fails () exact 32 GPU 0 CPU 32 time 25 smallest gap 1.0e+00; vertex 49428 chart 136 settled 1 fails () exact 32 GPU 0 CPU 32 time 281 smallest gap 1.0e+00; vertex 25865 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 58610 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 17512 chart 5 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 270 smallest gap 1.0e+00; vertex 66636 chart 123 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 72559 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 64628 chart 28 settled 1 fails () exact 32 GPU 0 CPU 32 time 32 smallest gap 1.0e+00; vertex 60359 chart 109 settled 1 fails () exact 3 GPU 1 CPU 3 time 600 smallest gap 1.0e+00; vertex 25823 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 89112 chart 109 settled 1 fails () exact 3 GPU 32 CPU 3 time 600 smallest gap 1.0e+00; vertex 25849 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 25860 chart 77 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap 1.0e+00; vertex 36625 chart 22 settled 0 fails (iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 36751 chart 22 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00.

## Places

Sheets 4. Punctures: drop 18, collision 16, w_meets 30, total 64. 0/0 places: 19. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2]; y = -2.33102+0i: [2, 1, 1]; y = 0.214478+0i: [2, 1, 1]; y = 1.53117+0i: [2, 1, 1]; y = 1.3363+0.0129723i: [2, 1, 1]; y = 1.3363-0.0129723i: [2, 1, 1]; y = -1.55128+0.629282i: [2, 1, 1]; y = -1.55128-0.629282i: [2, 1, 1]; y = -0.224338+0.630546i: [2, 1, 1]; y = -0.224338-0.630546i: [2, 1, 1]; y = 0.110662+0.843653i: [2, 1, 1]; y = 0.110662-0.843653i: [2, 1, 1]; y = 0.255407+1.40885i: [2, 1, 1]; y = 0.255407-1.40885i: [2, 1, 1]; y = 1.05344+1.42516i: [2, 1, 1]; y = 1.05344-1.42516i: [2, 1, 1]; y = 2+0i: [2, 1, 1]; y = 1+0i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.91026, 4.05562, 4.23956, 4.26126, 4.46588, 4.48464, 4.49257, 4.72648, 4.85746, 5.02526, 5.03350, 5.21569, 5.23909, 5.28669, 5.47472, 5.48168, 5.49450, 5.57209, 5.61157, 5.62999.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1892352 | 44c3fe4b4f7adf00 |
| data/chart_map.png | 33062 | 591fec1a2424ade5 |
| data/chart_meta.json | 65509 | e93edaee5a911d5a |
| data/conformal_data.js | 57678 | 4b4a967cc964c1de |
| data/curve_data.js | 38452 | 2d23739a1bdafec9 |

Total 2.1 MB (limit 10 MB). Seconds per stage: spec 1, cover 61, mono 5, metric 43, group 418, charts 68, page 1, browser 234, gate 107, gate31 110, gate35 105, gate41 95, gate42 90, gate43 94, gate-dyn 48. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0237/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0237/). The other variables on the model: t = (-5*x**5*y**2 - 5*x**5 + 5*x**4*y**3 + 8*x**4*y**2 + 5*x**4*y + 18*x**4 + 10*x**3*y**5 + 5*x**3*y**4 + 2*x**3*y**3 + 45*x**3*y**2 - 8*x**3*y - 396*x**3 - 21*x**2*y**5 - 8*x**2*y**4 - 41*x**2*y**3 - 52*x**2*y**2 - 20*x**2*y + 558*x**2 + 8*x*y**5 + 100*x*y**4 + 300*x*y**3 - 616*x*y**2 + 92*x*y + 216*x + 150*y**4 - 16*y**3 - 650*y**2 - 216*y)/(200*x**3 - 400*x**2 + 432*x*y**2 + 100*x*y + 200*x - 100*y**4 + 300*y**2 - 200*y); x5 = (x*y**3 + 2*x - 2*y)/(x*y**2 + x - y); x6 = (x*y**3 - 2*x*y**2)/(2*x*y**3 - 3*x*y**2 + x - y) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 7 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 6 of 97 candidates admissible.

Puncture kinds: 18 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9961, disc off centre 0.9878, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9961, disc off centre 0.9878, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 44c3fe4b4f7adf00, data/chart_map.png 591fec1a2424ade5, data/chart_meta.json e93edaee5a911d5a, data/conformal_data.js 4b4a967cc964c1de, data/curve_data.js 2d23739a1bdafec9. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
