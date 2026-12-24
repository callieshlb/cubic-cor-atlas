# A1-p0208: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0208 of A1-p0208, stratum A1, tau [3, 4, 5, 0, 0, 2]. x: x = x3 = position of vertex 3 (frame of A1-p0208: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A1-p0208.json --h 0.06`; builder commit 915a276dd; spec sha256 14984de049ee2ebc. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 44460, E 133392, F 88928, chi -4, bad edges 0, components 1, links ok True; final mesh: V 62611, E 187845, F 125230, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 71 of 71 candidates equal | yes |
| M4 | equal where given | computed {'drop': 25, 'collision': 0, 'w_meets': 35, 'total': 60}; spec {'drop': 25, 'collision': 0, 'w_meets': 35, 'total': 60} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 7.79e-40 (160 bits) | yes |
| U2 | < 1e-8 | 2.42e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.59e-35; 10 vertex cycles, error 1.36e-34 | yes |
| U4 | < 1e-8; 0; -4 | area difference -7.65e-12; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.8741 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7825, median 3.7e-06, max 8.1e-05, over 1e-3: 0; x: n 7825, median 4.0e-06, max 1.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 163004, median 3.7e-06, max 8.6e-05; x: n 163004, median 4.0e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.2e-05, 4.1e-05; max x 1.9e-05, 4.3e-05, 8.3e-05 | yes |
| C5 | <= 0.9; 0 | 0.8901; holes 0; 144 charts | yes |
| P1 | < 1e-30 | closing errors 6.36e-80, 3.56e-80, 7.71e-80, 2.01e-79, 6.36e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9806, disc off centre 0.9645, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1649 of 1649 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1580 of 1581 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 5.1e-04, over 1e-4: 0.28 %, over 1e-3: 0.00 %; cycle used for captures: max 1.9e-03, over 1e-4: 0.33 %, over 1e-3: 0.06 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1943664 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1783 conditioned points differ, 217 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 2 of 1790 conditioned points differ, 210 unconditioned; page data read in double: 2 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1796 conditioned points differ, 204 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1783 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1794 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1747 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 3 of 1756 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1765 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 2 of 1779 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1774; G1s: 0 of 1774; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 1 of 1781; G1s: 1 of 1781; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1786; G1s: 0 of 1786; left out: 10; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 909, 0 of 1388, 0 of 1107; conditioned 0 of 927, 0 of 1404, 0 of 1110 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 27912 | 5.9e-06 | 2.9e-05 | 7.1e-05 | 0 |
| 0.02 to 0.05 | 16428 | 5.5e-06 | 3.6e-05 | 1.0e-04 | 0 |
| 0.05 to 0.1 | 18583 | 5.8e-06 | 6.0e-05 | 2.4e-04 | 0 |
| 0.1 to 0.3 | 70507 | 5.8e-06 | 1.4e-04 | 4.1e-04 | 0 |
| 0.3 to 99 | 29347 | 6.5e-06 | 5.9e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 4.4e-07, 2.9e-05, 9.6e-04; after the root step 1.5e-17, 8.7e-17, 1.6e-16.

G1, conditioned points that differ (all seeds): vertex 29612 chart 2 settled 1 fails () exact 35 GPU 3 CPU 35 time 3 smallest gap 2.3e-05; vertex 34026 chart 40 settled 0 fails (iii) exact 34 GPU 32 CPU 32 time 46 smallest gap 7.0e-02; vertex 40101 chart 124 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 5.3e-01; vertex 7614 chart 12 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 36 smallest gap 2.8e-01; vertex 57778 chart 142 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 62 smallest gap 2.5e-01; vertex 17040 chart 60 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 87 smallest gap 4.3e-01; vertex 56159 chart 123 settled 0 fails (iii) exact 35 GPU 32 CPU 32 time 29 smallest gap 1.4e-01; vertex 58629 chart 72 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 39 smallest gap 2.7e-01; vertex 59568 chart 5 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 29 smallest gap 4.7e-01.

## Places

Sheets 4. Punctures: drop 25, collision 0, w_meets 35, total 60. 0/0 places: 20. Cycle types over the branch candidates that are not trivial: y = 0.548566+0.0397234i: [2, 1, 1]; y = 0.548566-0.0397234i: [2, 1, 1]; y = 0.540274+0.0759002i: [2, 1, 1]; y = 0.540274-0.0759002i: [2, 1, 1]; y = -0.153391+0.251147i: [2, 1, 1]; y = -0.153391-0.251147i: [2, 1, 1]; y = 0.464529+0.915274i: [2, 1, 1]; y = 0.464529-0.915274i: [2, 1, 1]; y = 0.765019+0.997992i: [2, 1, 1]; y = 0.765019-0.997992i: [2, 1, 1]; y = 2.335+1.45202i: [2, 1, 1]; y = 2.335-1.45202i: [2, 1, 1].

Shortest distinct translation lengths: 2.74721, 2.90593, 3.65664, 3.91907, 3.93604, 4.20663, 4.28279, 4.35260, 4.40898, 4.49457, 4.53435, 4.54934, 4.68955, 4.97118, 5.02748, 5.08633, 5.09978, 5.27945, 5.37780, 5.39095.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1769472 | 174e7daa1fcaab7e |
| data/chart_map.png | 74975 | 98fe0d3dc18c83a9 |
| data/chart_meta.json | 50866 | 2c169f39796cd7d8 |
| data/conformal_data.js | 38035 | b74d471776ad51af |
| data/curve_data.js | 10316 | 2052aeeb225b8a35 |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 29, mono 4, metric 69, group 68, charts 26, page 1, browser 248, gate 121, gate31 118, gate35 122, gate41 118, gate42 128, gate43 131, gate-dyn 84. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-p4/scripts/mk_spec.py from models/A1-p0208/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x4) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0208/). The other variables on the model: t = (-8*x**3*y**2 + 8*x**3*y - 2*x**3 + 2*x**2*y**3 + 4*x**2*y**2 - 18*x**2*y + 3*x**2 + 4*x*y**4 - 15*x*y**3 + 22*x*y**2 + 12*x*y - 10*x + 2*y**5 + 3*y**4 + 4*y**3 - 16*y**2 - 6*y + 4)/(5*x**2*y - 8*x*y**2 + 2*x*y - 4*y**4 + 4*y**3 + 8*y**2); x5 = (-2*x*y**2 + x*y - 2*y**3 + 4*y**2 - 2*y)/(x*y**2 - 2*x*y + x - y**3) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from census.json (site) RAW, atlas-p5-a1 genus sweep; route E here; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 24 honest, 1 with good reduction (D25).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9806, disc off centre 0.9645, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9806, disc off centre 0.9645, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 174e7daa1fcaab7e, data/chart_map.png 98fe0d3dc18c83a9, data/chart_meta.json 2c169f39796cd7d8, data/conformal_data.js b74d471776ad51af, data/curve_data.js 2052aeeb225b8a35. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
