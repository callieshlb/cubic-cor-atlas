# A1-p0370: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 42**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0370 of A1-p0370, stratum A1, tau [3, 4, 5, 3, 4, 6, 7, 5]. x: x = x3 = position of vertex 3 (frame of A1-p0370: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0370.json --h 0.06`; builder commit 5bf711835; spec sha256 f8942d4149eb1564. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 139680, E 419058, F 279372, chi -6, bad edges 0, components 1, links ok True; final mesh: V 176480, E 529458, F 352972, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 96 of 96 candidates equal | yes |
| M4 | equal where given | computed {'drop': 32, 'collision': 40, 'w_meets': 30, 'total': 102}; spec {'drop': 32, 'collision': 40, 'w_meets': 30, 'total': 102} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 3.26e-39 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-14; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.52e-36; 15 vertex cycles, error 9.59e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.85e-13; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.5469 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7595, median 3.7e-06, max 8.2e-05, over 1e-3: 0; x: n 7595, median 3.8e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 444588, median 3.7e-06, max 1.7e-04; x: n 444588, median 3.7e-06, max 1.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.7e-05, 6.5e-05; max x 1.7e-05, 4.4e-05, 1.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8987; holes 0; 343 charts | yes |
| P1 | < 1e-30 | closing errors 4.81e-81, 2.58e-80, 6.1e-78, 1.08e-77, 3.88e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1798 of 1798 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.6e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4445639 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1991 conditioned points differ, 9 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1996 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 2 of 1988 settled points differ (in double: 2); conditioned (G1) points left out: 5; G1 on this seed: 2 of 1993 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1997 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1994; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1989; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1991; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 47117 | 7.0e-06 | 3.1e-01 | 1.0e+00 | 1530 |
| 0.02 to 0.05 | 27553 | 6.2e-06 | 3.9e-02 | 1.0e+00 | 767 |
| 0.05 to 0.1 | 64884 | 5.0e-06 | 1.8e-03 | 9.8e-01 | 149 |
| 0.1 to 0.3 | 208783 | 5.1e-06 | 1.9e-04 | 9.8e-01 | 502 |
| 0.3 to 99 | 95965 | 6.3e-06 | 5.7e-05 | 2.7e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.0e-09, 7.8e-01, 1.0e+00; after the root step 2.9e-17, 7.8e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 167539 chart 73 settled 1 fails () exact 0 GPU 21 CPU 21 time 600 smallest gap nan; vertex 83 chart 159 settled 1 fails () exact 0 GPU 16 CPU 16 time 600 smallest gap nan.

## Places

Sheets 10. Punctures: drop 32, collision 40, w_meets 30, total 102. 0/0 places: 16. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 2, 2, 2, 1, 1]; y = -0.0115882+0.0584105i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.0115882-0.0584105i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.01159+0.0584105i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.01159-0.0584105i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.012866+0.106396i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.012866-0.106396i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.987134+0.106396i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.987134-0.106396i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.582232+0.325976i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.582232-0.325976i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.58223+0.325976i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.58223-0.325976i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.430206+0.545057i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = -0.430206-0.545057i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.43021+0.545057i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1.43021-0.545057i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.5+1.79419i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 0.5-1.79419i: [2, 1, 1, 1, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 2, 2, 1, 1].

Shortest distinct translation lengths: 3.68629, 3.68656, 3.69651, 3.95961, 4.12303, 4.12328, 4.23118, 4.62178, 4.95996, 5.20625, 5.24918, 5.24938, 5.30010, 5.31049, 5.52180, 5.65494, 5.65518, 5.68264, 5.79729.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 4214784 | b37e7046a6d0bd78 |
| data/chart_map.png | 45162 | d72fef201caab171 |
| data/chart_meta.json | 121086 | abb0ea8bde477a21 |
| data/conformal_data.js | 61134 | 2a2da8ca5c52c5a9 |
| data/curve_data.js | 51113 | 8371496a827262a6 |

Total 4.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 166, mono 89, metric 183, group 224, charts 46, page 1, browser 1159, gate 722, gate31 180, gate35 732, gate41 177, gate42 142, gate43 149, gate-dyn 57. Peak memory of one process 2.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0370/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x5) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0370/). The other variables on the model: t = (3 - 2*x)/(x - 2); x4 = x - 2; x6 = (2*x**3*y - x**3 - 2*x**2*y**2 - 6*x**2*y + 4*x**2 + 2*x*y**3 + 3*x*y**2 + 4*x*y - 4*x - 2*y**4)/(2*x**2*y - x**2 - 6*x*y + 4*x - 2*y**3 + 3*y**2 + 4*y - 4); x7 = (x - 2)/(2*x - 3) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 4 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.122496, 0.122496 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 0 of 97 candidates admissible.

Puncture kinds: 32 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin b37e7046a6d0bd78, data/chart_map.png d72fef201caab171, data/chart_meta.json abb0ea8bde477a21, data/conformal_data.js 2a2da8ca5c52c5a9, data/curve_data.js 8371496a827262a6. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
