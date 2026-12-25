# B1-p0121: page for the genus 5 curve (RAW)

Released RAW on 2026-12-25 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed G1t seed 41, G1t seed 42, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B1-p0121 of B1-p0121, stratum B1, tau [2, 3, 4, 5, 2, 6, 3]. x: position of vertex 3 (normal form B1, f = mu o h). y: position of vertex 2.

Command: `python3 builder/build.py specs/B1-p0121.json --h 0.06`; builder commit ae8a1e3249; spec sha256 c903a9513bc5b7a8. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -8 | cover: V 44620, E 133884, F 89256, chi -8, bad edges 0, components 1, links ok True; final mesh: V 79993, E 240003, F 160002, chi -8, bad edges 0, components 1, links ok True | yes |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 41 of 41 candidates equal | yes |
| M4 | equal where given | computed {'drop': 18, 'collision': 10, 'w_meets': 18, 'total': 46}; spec gives none | yes |
| U1 | < 1e-9 | 1.42e-14 (double), 3.27e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.97e-14; area 50.265482457437 | yes |
| U3 | < 1e-8; < 1e-6 | residual 8.19e-36; 16 vertex cycles, error 2.52e-34 | yes |
| U4 | < 1e-8; 0; -8 | area difference 2.53e-12; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.8312 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8515, median 4.3e-06, max 4.7e-05, over 1e-3: 0; x: n 8515, median 4.5e-06, max 1.3e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 227459, median 4.3e-06, max 7.5e-05; x: n 227459, median 4.4e-06, max 2.0e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.8e-05, 4.2e-05; max x 3.9e-05, 6.4e-05, 1.4e-04 | yes |
| C5 | <= 0.9; 0 | 0.8679; holes 0; 146 charts | yes |
| P1 | < 1e-30 | closing errors 4.22e-81, 4.9e-80, 7.34e-81, 7.02e-81, 2.57e-80; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1797 of 1797 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1795 of 1795 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1924354 bytes | yes |
| G1 | 0 (seed 32) | 7 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 6 of 1985 conditioned points differ, 15 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1988 conditioned points differ, 12 unconditioned; page data read in double: 0 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 3 of 1976 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 3 of 1990 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 5 of 1969 settled points differ (in double: 0); conditioned (G1) points left out: 10; G1 on this seed: 5 of 1979 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 4 of 1976 settled points differ (in double: 0); conditioned (G1) points left out: 7; G1 on this seed: 4 of 1983 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 5 of 1968; G1s: 5 of 1969; left out: 11; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 6 of 1977; G1s: 6 of 1978; left out: 8; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 2 of 1980; G1s: 2 of 1980; left out: 8; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 20431 | 9.9e-06 | 2.2e-01 | 9.9e-01 | 577 |
| 0.02 to 0.05 | 12696 | 7.3e-06 | 2.1e-04 | 5.7e-04 | 0 |
| 0.05 to 0.1 | 13542 | 1.3e-05 | 3.0e-04 | 1.6e-03 | 0 |
| 0.1 to 0.3 | 61360 | 7.4e-06 | 2.8e-04 | 3.1e-03 | 0 |
| 0.3 to 99 | 119260 | 7.8e-06 | 8.5e-05 | 3.8e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.9e-07, 7.0e-01, 9.8e-01; after the root step 2.5e-17, 7.0e-01, 9.8e-01.

G1, conditioned points that differ (all seeds): vertex 21802 chart 51 settled 0 fails (iii, iv) exact 2 GPU 0 CPU 2 time 600 smallest gap nan; vertex 33151 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33123 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32527 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33204 chart 59 settled 0 fails (iii, iv) exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32456 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33084 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33152 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 27945 chart 78 settled 1 fails () exact 0 GPU 19 CPU 19 time 600 smallest gap nan; vertex 33130 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32780 chart 36 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32777 chart 36 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33137 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32440 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33127 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33127 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32523 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33162 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32452 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32648 chart 104 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32523 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33141 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32500 chart 48 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33136 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33193 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 33173 chart 59 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan; vertex 32656 chart 104 settled 1 fails () exact 3 GPU 0 CPU 3 time 600 smallest gap nan.

## Places

Sheets 6. Punctures: drop 18, collision 10, w_meets 18, total 46. 0/0 places: 8. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1, 1, 1]; y = -0.508679+0i: [2, 1, 1, 1, 1]; y = 0.765545+0i: [2, 1, 1, 1, 1]; y = 0.653978+0.167505i: [2, 1, 1, 1, 1]; y = 0.653978-0.167505i: [2, 1, 1, 1, 1]; y = 0.71136+0.229248i: [2, 1, 1, 1, 1]; y = 0.71136-0.229248i: [2, 1, 1, 1, 1]; y = 0.263832+0.247361i: [2, 1, 1, 1, 1]; y = 0.263832-0.247361i: [2, 1, 1, 1, 1]; y = 0.232944+0.250765i: [2, 1, 1, 1, 1]; y = 0.232944-0.250765i: [2, 1, 1, 1, 1]; y = -0.929989+1.51697i: [2, 1, 1, 1, 1]; y = -0.929989-1.51697i: [2, 1, 1, 1, 1]; y = -0.87572+1.62408i: [2, 1, 1, 1, 1]; y = -0.87572-1.62408i: [2, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1]; y = -0.5+0i: [2, 2, 2].

Shortest distinct translation lengths: 3.07870, 3.10525, 3.33256, 3.49818, 3.81285, 3.88508, 4.05383, 4.07502, 4.19726, 4.23115, 4.48619, 4.59063, 5.05974, 5.09866, 5.33824, 5.55298, 5.66066, 5.68850, 5.72330, 5.82213.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1794048 | c0940e838edfa975 |
| data/chart_map.png | 31880 | 1107bdde66aa509e |
| data/chart_meta.json | 56469 | 328344fbc32293a9 |
| data/conformal_data.js | 40295 | 745d8c55a4f51686 |
| data/curve_data.js | 11753 | e5e25e5390faa80b |

Total 1.9 MB (limit 10 MB). Seconds per stage: spec 1, cover 31, mono 2, metric 85, group 441, charts 15, page 1, browser 1123, gate 180, gate31 178, gate35 185, gate41 159, gate42 154, gate43 168, gate-dyn 69. Peak memory of one process 4.1 GB.

Notes from the spec: model from tau alone: all 4x4 minors of the arrow matrix of f = mu o h, collisions and det mu saturated over Q; y = least fibre degree coordinate, x separates its fibre; other coordinates and mu from the lex basis over Q(y) (fglm) own checks: {"F_irreducible_Q": true, "sheets": 6, "points": 15, "worst_chordal": "2.2632e-47", "crit_and_distinct_failures": [], "cycles_have_critical": false} formula B (lead 15:06Z): mu = cofactors of arrow rows [0, 1, 2] (x, y only); marked points ['5'] from forward orbits of x, y; proportional to the earlier formula modulo F exactly (scripts/formulaB.py). No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.497736, -0.497736 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin c0940e838edfa975, data/chart_map.png 1107bdde66aa509e, data/chart_meta.json 328344fbc32293a9, data/conformal_data.js 745d8c55a4f51686, data/curve_data.js e5e25e5390faa80b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
