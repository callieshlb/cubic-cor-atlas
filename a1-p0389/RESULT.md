# A1-p0389: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0389 of A1-p0389, stratum A1, tau [3, 4, 5, 4, 3, 6, 7, 6]. x: x = x3 = position of vertex 3 (frame of A1-p0389: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x5 = position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0389.json --h 0.06`; builder commit b18097e98; spec sha256 ec8533abcfc2a8d1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 41012, E 123048, F 82032, chi -4, bad edges 0, components 1, links ok True; final mesh: V 61600, E 184812, F 123208, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 60 of 60 candidates equal | yes |
| M4 | equal where given | computed {'drop': 20, 'collision': 18, 'w_meets': 22, 'total': 60}; spec {'drop': 20, 'collision': 18, 'w_meets': 22, 'total': 60} | yes |
| U1 | < 1e-9 | 5.33e-15 (double), 7.97e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.42e-13; area 25.132741228718 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.52e-37; 10 vertex cycles, error 1.50e-35 | yes |
| U4 | < 1e-8; 0; -4 | area difference 7.82e-14; 30 faces, 0 without partner; V - E + F = -4; circumradius 3.0214 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7971, median 3.8e-06, max 7.3e-05, over 1e-3: 0; x: n 7971, median 3.9e-06, max 1.7e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 164876, median 3.8e-06, max 1.4e-04; x: n 164876, median 4.0e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 3.3e-05, 9.4e-05; max x 8.2e-05, 1.8e-04, 1.6e-04 | yes |
| C5 | <= 0.9; 0 | 0.8928; holes 0; 168 charts | yes |
| P1 | < 1e-30 | closing errors 6.28e-80, 8.11e-78, 7.97e-78, 1.99e-77, 6.68e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1797 of 1797 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1800 of 1800 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 9.2e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2244238 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1990 conditioned points differ, 10 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1991 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1991 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1993 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1995 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1990; G1s: 0 of 1990; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1994; G1s: 0 of 1994; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1989; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 23210 | 7.7e-06 | 8.9e-01 | 1.0e+00 | 666 |
| 0.02 to 0.05 | 12470 | 8.6e-06 | 8.4e-04 | 7.2e-03 | 0 |
| 0.05 to 0.1 | 15254 | 8.2e-06 | 1.4e-04 | 2.1e-02 | 18 |
| 0.1 to 0.3 | 73266 | 6.2e-06 | 9.8e-05 | 3.1e-04 | 0 |
| 0.3 to 99 | 40488 | 7.7e-06 | 6.0e-05 | 1.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 5.4e-07, 9.4e-01, 9.7e-01; after the root step 2.0e-17, 9.4e-01, 9.7e-01.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 4. Punctures: drop 20, collision 18, w_meets 22, total 60. 0/0 places: 6. Cycle types over the branch candidates that are not trivial: y = -0.354061+0i: [2, 1, 1]; y = 1.35406+0i: [2, 1, 1]; y = 0.359593+0.187257i: [2, 1, 1]; y = 0.359593-0.187257i: [2, 1, 1]; y = 0.640407+0.187257i: [2, 1, 1]; y = 0.640407-0.187257i: [2, 1, 1]; y = 0.322799+0.349525i: [2, 1, 1]; y = 0.322799-0.349525i: [2, 1, 1]; y = 0.677201+0.349525i: [2, 1, 1]; y = 0.677201-0.349525i: [2, 1, 1]; y = 0.5+1.13574i: [2, 1, 1]; y = 0.5-1.13574i: [2, 1, 1].

Shortest distinct translation lengths: 2.74854, 3.14171, 3.18954, 3.72147, 3.87023, 4.16046, 4.52686, 4.81759, 4.88276, 5.49707, 5.53290, 5.58784, 5.68908, 5.69083, 5.69956, 5.79144, 5.82360, 5.84102, 5.96677, 5.98993.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2064384 | 2566c4b67c50cc71 |
| data/chart_map.png | 80688 | 1c62fbd9d6a20436 |
| data/chart_meta.json | 60064 | 5211b4578a8ad2ce |
| data/conformal_data.js | 37731 | 3d4a32c17cd14940 |
| data/curve_data.js | 18036 | 55baf7d69ee81d1e |

Total 2.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 36, mono 5, metric 18, group 68, charts 23, page 1, browser 2308, gate 230, gate31 224, gate35 207, gate41 203, gate42 190, gate43 188, gate-dyn 83. Peak memory of one process 2.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-mesh-1/models/scripts/mk_spec.py from models/A1-p0389/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x3, x5) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0389/). The other variables on the model: t = (-2*x - 1)/x; x4 = x + 2; x6 = (2*x*y - x + 2*y**2)/(2*y - 1); x7 = -64*x**6*y + 32*x**6 - 192*x**5*y + 80*x**5 - 144*x**4*y + 32*x**4 - 128*x**3*y**4 + 256*x**3*y**3 - 128*x**3*y**2 + 32*x**3*y - 28*x**3 - 64*x**2*y**5 - 32*x**2*y**4 + 256*x**2*y**3 - 160*x**2*y**2 + 64*x**2*y - 10*x**2 - 64*x*y**5 + 112*x*y**4 - 32*x*y**3 - 16*x*y**2 + 16*x*y - x + 8*y**4 - 12*y**3 + 2*y**2 f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 3 from census (RAW), genus of the model by route E at two primes and Singular; route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.000000 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 20 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 2566c4b67c50cc71, data/chart_map.png 1c62fbd9d6a20436, data/chart_meta.json 5211b4578a8ad2ce, data/conformal_data.js 3d4a32c17cd14940, data/curve_data.js 55baf7d69ee81d1e. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
