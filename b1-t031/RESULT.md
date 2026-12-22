# B1-t031: page for the genus 2 curve (RAW)

Status: **released under the owner's rule of 2026-12-22 (at most 1 in 1000): 1 of 5514 settled points wrong; cause: the page stores this point about 0.00002 off, and the colour there changes within that distance; FAILED and shown: G1t seed 41, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0057 of B1-p0057, B1-p0063, B1-p0064, stratum B1, tau [2, 3, 3, 4, 5, 4]. x: T2 = position of vertex 4 (frame of B1-p0057: vertex 0 at 0, vertex 1 at 1, free critical point at infinity). y: T1 = parameter T1 of batch_p5/B1: x_3 = (3*T1 + 3)/(2*T1**2 + 2*T1 + 2), x_5 = 3*T1*(T1 + 1)/(2*T1**2 + 2*T1 + 2) (same frame).

Command: `python3 builder/build.py specs/B1-t031.json --h 0.06`; builder commit 17e7ccad; spec sha256 24559cf8566362d1. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 9662, E 28992, F 19328, chi -2, bad edges 0, components 1, links ok True; final mesh: V 27298, E 81900, F 54600, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 23 of 23 candidates equal | yes |
| M4 | equal where given | computed {'drop': 14, 'collision': 6, 'w_meets': 5, 'total': 25}; spec {'drop': 14, 'collision': 6, 'w_meets': 5, 'total': 25} | yes |
| U1 | < 1e-9 | 8.02e-13 (double), 2.23e-38 (160 bits) | yes |
| U2 | < 1e-8 | 5.33e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 4.11e-36; 6 vertex cycles, error 2.69e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference -2.84e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.2777 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8216, median 3.8e-06, max 6.3e-05, over 1e-3: 0; x: n 8216, median 4.4e-06, max 1.2e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 74440, median 3.8e-06, max 1.0e-04; x: n 74440, median 4.4e-06, max 1.7e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 9.9e-06, 1.4e-05; max x 4.8e-05, 4.6e-05, 7.6e-05 | yes |
| C5 | <= 0.9; 0 | 0.8349; holes 0; 78 charts | yes |
| P1 | < 1e-30 | closing errors 2.73e-81, 2.94e-81, 2.45e-81, 5.25e-81, 2.42e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987 | yes |
| V2s start view | raw, no level | 1794 of 1794 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 2.2e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.3e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1030568 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1847 conditioned points differ, 153 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1877 conditioned points differ, 123 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1874 conditioned points differ, 126 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1838 settled points differ (in double: 1); conditioned (G1) points left out: 44; G1 on this seed: 1 of 1882 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1834 settled points differ (in double: 0); conditioned (G1) points left out: 46; G1 on this seed: 0 of 1880 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1842 settled points differ (in double: 0); conditioned (G1) points left out: 44; G1 on this seed: 0 of 1886 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1798; G1s: 0 of 1836; left out: 49; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1838; G1s: 0 of 1867; left out: 39; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1820; G1s: 1 of 1865; left out: 54; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 7061 | 4.7e-06 | 3.4e-05 | 4.7e-05 | 0 |
| 0.02 to 0.05 | 5642 | 4.7e-06 | 3.8e-05 | 8.4e-05 | 0 |
| 0.05 to 0.1 | 9001 | 4.7e-06 | 4.4e-05 | 8.8e-05 | 0 |
| 0.1 to 0.3 | 30853 | 5.7e-06 | 1.1e-04 | 3.4e-04 | 0 |
| 0.3 to 99 | 21807 | 8.5e-06 | 7.1e-05 | 2.3e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.4e-06, 7.1e-04, 6.1e-01; after the root step 2.3e-17, 1.0e-16, 6.1e-08.

G1, conditioned points that differ (all seeds): vertex 22105 chart 13 settled 1 fails () exact 0 GPU 15 CPU 15 time 600 smallest gap nan; vertex 22105 chart 13 settled 1 fails () exact 0 GPU 15 CPU 15 time 600 smallest gap nan.

## Places

Sheets 2. Punctures: drop 14, collision 6, w_meets 5, total 25. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = -0.5+0.866025i: [2]; y = -0.5-0.866025i: [2]; y = 0.465571+0i: [2]; y = -1.23279+0.792552i: [2]; y = -1.23279-0.792552i: [2]; y = inf: [2].

Shortest distinct translation lengths: 2.38074, 2.94962, 3.04231, 3.21180, 3.30364, 3.43146, 4.09729, 4.14521, 4.15670, 4.22877, 4.76148, 4.84397, 5.09904, 5.15881, 5.46540, 5.57675, 5.59351, 5.74087, 5.81844, 5.89924.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 958464 | 3578c5c7c826e209 |
| data/chart_map.png | 22386 | 6648eb74cb5a7e4b |
| data/chart_meta.json | 28640 | 523dc38953006c11 |
| data/conformal_data.js | 17659 | a8b1c44ed3c98f92 |
| data/curve_data.js | 3419 | 26ad57ac4b27c6e4 |

Total 1.0 MB (limit 10 MB). Seconds per stage: spec 1, cover 7, mono 1, metric 9, group 18, charts 7, page 1, browser 192, gate 70, gate31 70, gate35 72, gate41 76, gate42 75, gate43 70, gate-dyn 35. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = T2, y = T1 of the source record. Genus RAW, not in verify/VERDICT.md: two routes (Singular genus; RH by numerical monodromy). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: 14 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 0.9987.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 9fa5c1b2713ec989, js/curve_core.js 5739b9216449e05d, js/df64.js 269fdfac130140b4, js/dynpane.js 49e896ba7f99ccf8, data/chart_grids.bin 3578c5c7c826e209, data/chart_map.png 6648eb74cb5a7e4b, data/chart_meta.json 523dc38953006c11, data/conformal_data.js a8b1c44ed3c98f92, data/curve_data.js 26ad57ac4b27c6e4. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
