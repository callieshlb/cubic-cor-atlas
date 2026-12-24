# A1-p0261: page for the genus 6 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0261 of A1-p0261, stratum A1, tau [1, 3, 4, 5, 1, 6, 3]. x: position of vertex 4 (frame of A1-p0261: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0261.json --h 0.06`; builder commit 009b74d74; spec sha256 e1d681e6eb2bcb13. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -10 | cover: V 42260, E 126810, F 84540, chi -10, bad edges 0, components 1, links ok True; final mesh: V 92567, E 277731, F 185154, chi -10, bad edges 0, components 1, links ok True | yes |
| M2 | = 6; true; true | genus by Riemann-Hurwitz 6.0 (builder), 6.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 85 of 85 candidates equal | yes |
| M4 | equal where given | computed {'drop': 22, 'collision': 20, 'w_meets': 34, 'total': 76}; spec {'drop': 22, 'collision': 20, 'w_meets': 34, 'total': 76} | yes |
| U1 | < 1e-9 | 5.37e-13 (double), 6.58e-39 (160 bits) | yes |
| U2 | < 1e-8 | 2.13e-13; area 62.831853071796 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.75e-36; 20 vertex cycles, error 1.62e-35 | yes |
| U4 | < 1e-8; 0; -10 | area difference 2.54e-12; 66 faces, 0 without partner; V - E + F = -10; circumradius 3.8149 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7901, median 3.5e-06, max 2.8e-05, over 1e-3: 0; x: n 7901, median 3.8e-06, max 8.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 244227, median 3.6e-06, max 3.8e-05; x: n 244227, median 3.8e-06, max 9.0e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.1e-05, 1.6e-05; max x 1.1e-05, 1.2e-05, 1.7e-05 | yes |
| C5 | <= 0.9; 0 | 0.8994; holes 0; 240 charts | yes |
| P1 | < 1e-30 | closing errors 8.83e-79, 3.07e-80, 1.74e-80, 1.1e-79, 7.43e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3196345 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1997 conditioned points differ, 3 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 1; G1 on this seed: 0 of 1995 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1999 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1999 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1995 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 1 of 1997 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1992; G1s: 0 of 1992; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1996; G1s: 0 of 1997; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1996; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19792 | 8.0e-06 | 9.9e-01 | 1.0e+00 | 594 |
| 0.02 to 0.05 | 14184 | 8.6e-06 | 4.6e-02 | 1.0e+00 | 182 |
| 0.05 to 0.1 | 18046 | 5.6e-06 | 1.1e-03 | 1.0e+00 | 47 |
| 0.1 to 0.3 | 83315 | 5.9e-06 | 9.9e-05 | 4.6e-03 | 0 |
| 0.3 to 99 | 108665 | 7.7e-06 | 5.2e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.3e-08, 9.7e-01, 1.0e+00; after the root step 1.5e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 21488 chart 2 settled 0 fails (iii) exact 5 GPU 0 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 22, collision 20, w_meets 34, total 76. 0/0 places: 10. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = 0.42385+0i: [2, 1]; y = 0.767428+0i: [2, 1]; y = 0.86089+0.105163i: [2, 1]; y = 0.86089-0.105163i: [2, 1]; y = 0.505566+0.394866i: [2, 1]; y = 0.505566-0.394866i: [2, 1]; y = 0.26753+0.763355i: [2, 1]; y = 0.26753-0.763355i: [2, 1]; y = 0.303387+0.901988i: [2, 1]; y = 0.303387-0.901988i: [2, 1]; y = 1.46699+5.11209i: [2, 1]; y = 1.46699-5.11209i: [2, 1]; y = 0.5+0i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 3.13957, 3.30433, 3.55162, 3.79666, 4.04087, 4.43090, 4.77663, 4.89091, 5.00552, 5.04414, 5.04711, 5.16190, 5.33223, 5.38904, 5.40634, 5.44198, 5.46419, 5.67381, 5.69375, 5.74711.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2949120 | 73673b29f3a1aae0 |
| data/chart_map.png | 95875 | 67d19f6f807bb57d |
| data/chart_meta.json | 85980 | a256802237ea3f46 |
| data/conformal_data.js | 61200 | bcc44d7d4b0b716a |
| data/curve_data.js | 15024 | ad85afb8b2ad7cb8 |

Total 3.2 MB (limit 10 MB). Seconds per stage: spec 2, cover 43, mono 6, metric 168, group 527, charts 50, page 1, browser 2234, gate 328, gate31 299, gate35 321, gate41 322, gate42 302, gate43 277, gate-dyn 84. Peak memory of one process 4.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW: census row of the site: tier raw, computed modulo two primes, two random projections each; one session, not checked independently. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.291310, 0.168188 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 22 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 73673b29f3a1aae0, data/chart_map.png 67d19f6f807bb57d, data/chart_meta.json a256802237ea3f46, data/conformal_data.js bcc44d7d4b0b716a, data/curve_data.js ad85afb8b2ad7cb8. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
