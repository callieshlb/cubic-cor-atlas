# A2-p0109: page for the genus 3 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A2-p0109 of A2-p0109, stratum A2, tau [2, 3, 1, 4, 5, 3]. x: u3 = position of vertex 3 (P-frame of A2-p0109: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: u4 = position of vertex 4 (same frame).

Command: `python3 builder/build.py specs/A2-p0109.json --h 0.06`; builder commit c7833d6b7; spec sha256 f3c2c286ddec7116. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -4 | cover: V 27562, E 82698, F 55132, chi -4, bad edges 0, components 1, links ok True; final mesh: V 43576, E 130740, F 87160, chi -4, bad edges 0, components 1, links ok True | yes |
| M2 | = 3; true; true | genus by Riemann-Hurwitz 3.0 (builder), 3.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 54 of 54 candidates equal | yes |
| M4 | equal where given | computed {'drop': 12, 'collision': 13, 'w_meets': 29, 'total': 54}; spec {'drop': 12, 'collision': 13, 'w_meets': 29, 'total': 54} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 3.31e-40 (160 bits) | yes |
| U2 | < 1e-8 | 1.71e-13; area 25.132741228719 | yes |
| U3 | < 1e-8; < 1e-6 | residual 3.90e-37; 10 vertex cycles, error 3.68e-36 | yes |
| U4 | < 1e-8; 0; -4 | area difference 4.33e-13; 30 faces, 0 without partner; V - E + F = -4; circumradius 2.9699 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8219, median 4.1e-06, max 9.3e-05, over 1e-3: 0; x: n 8219, median 4.1e-06, max 7.4e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 119641, median 4.2e-06, max 1.0e-04; x: n 119641, median 4.1e-06, max 9.2e-05 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 3.4e-05, 6.1e-05; max x 2.0e-05, 4.3e-05, 7.4e-05 | yes |
| C5 | <= 0.9; 0 | 0.8240; holes 0; 57 charts | yes |
| P1 | < 1e-30 | closing errors 3.97e-81, 9.51e-82, 1.84e-81, 9.17e-82, 6.92e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9635, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1802 of 1802 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.1e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.8e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 782144 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1995 conditioned points differ, 5 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1993 conditioned points differ, 7 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1989 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 0 of 1993 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1994 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1997 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 4; G1 on this seed: 0 of 1997 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 0; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1995; G1s: 0 of 1995; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1989; G1s: 0 of 1990; left out: 4; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 17543 | 7.0e-06 | 1.8e-04 | 3.7e-04 | 0 |
| 0.02 to 0.05 | 9956 | 6.0e-06 | 2.4e-04 | 9.4e-04 | 0 |
| 0.05 to 0.1 | 9195 | 6.9e-06 | 7.1e-04 | 1.6e-03 | 0 |
| 0.1 to 0.3 | 35859 | 7.7e-06 | 2.6e-04 | 1.9e-03 | 0 |
| 0.3 to 99 | 46919 | 5.9e-06 | 4.8e-05 | 2.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.3e-07, 8.5e-04, 2.8e-01; after the root step 1.1e-17, 8.0e-17, 1.5e-16.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 3. Punctures: drop 12, collision 13, w_meets 29, total 54. 0/0 places: 1. Cycle types over the branch candidates that are not trivial: y = 0.434308+0.257755i: [2, 1]; y = 0.434308-0.257755i: [2, 1]; y = -1.06979+0.392209i: [2, 1]; y = -1.06979-0.392209i: [2, 1]; y = 0.376223+0.440451i: [2, 1]; y = 0.376223-0.440451i: [2, 1]; y = 1+0i: [3]; y = inf: [3].

Shortest distinct translation lengths: 3.00000, 3.63070, 3.63903, 3.84749, 3.91828, 4.08850, 4.10159, 4.11357, 4.14677, 4.14932, 4.49501, 4.75696, 4.79579, 4.99926, 5.13621, 5.14698, 5.16133, 5.22875, 5.23302, 5.49501.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 700416 | 3ad82a63a1affa21 |
| data/chart_map.png | 22045 | bfb8123812171161 |
| data/chart_meta.json | 23061 | 37ed2c62d27f6387 |
| data/conformal_data.js | 35133 | 059398de77fa7b0d |
| data/curve_data.js | 1489 | ab5ac04602741b12 |

Total 0.8 MB (limit 10 MB). Seconds per stage: spec 0, cover 20, mono 2, metric 11, group 68, charts 9, page 1, browser 1624, gate 222, gate31 214, gate35 199, gate41 220, gate42 216, gate43 219, gate-dyn 82. Peak memory of one process 2.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW, not in verify/VERDICT.md: ['A:default', 'A:default, second model', 'A:nor']. No member of this class is hyperbolic (hyperbolic: every cycle of tau contains a marked critical point); by the owner's decision of 2026-12-21 the spec shows the representative. SPEC.md check 4 does not apply.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: the rule found nothing, the centre stays; 0 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9635, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 0.9635, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js c65836d2b3cea01d, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 3ad82a63a1affa21, data/chart_map.png bfb8123812171161, data/chart_meta.json 37ed2c62d27f6387, data/conformal_data.js 059398de77fa7b0d, data/curve_data.js ab5ac04602741b12. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A2-p0109 close-up places 54 largest 3.1e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 34 of 43576 over 1e-3, largest 1.9e-03. Missed: none. Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
