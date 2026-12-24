# A1-p0196: page for the genus 2 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0196 of A1-p0196, stratum A1, tau [1, 3, 4, 5, 2, 1]. x: position of vertex 4 (frame of A1-p0196: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0196.json --h 0.06`; builder commit 97e5906f7; spec sha256 1e60c17ec9595c77. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 25062, E 75192, F 50128, chi -2, bad edges 0, components 1, links ok True; final mesh: V 39279, E 117843, F 78562, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 50 of 50 candidates equal | yes |
| M4 | equal where given | computed {'drop': 17, 'collision': 6, 'w_meets': 25, 'total': 48}; spec {'drop': 17, 'collision': 6, 'w_meets': 25, 'total': 48} | yes |
| U1 | < 1e-9 | 6.22e-15 (double), 1.08e-39 (160 bits) | yes |
| U2 | < 1e-8 | -9.95e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 7.66e-37; 6 vertex cycles, error 7.09e-35 | yes |
| U4 | < 1e-8; 0; -2 | area difference 2.13e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1305 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8289, median 3.9e-06, max 1.1e-04, over 1e-3: 0; x: n 8289, median 4.5e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 107296, median 3.9e-06, max 1.4e-04; x: n 107296, median 4.3e-06, max 2.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.7e-05, 3.2e-05, 9.8e-05; max x 4.1e-05, 1.2e-04, 1.9e-04 | yes |
| C5 | <= 0.9; 0 | 0.8679; holes 0; 111 charts | yes |
| P1 | < 1e-30 | closing errors 1.14e-81, 3.21e-81, 3.45e-80, 4.41e-81, 9.23e-82; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9606, disc off centre 0.9501, dynamical plane start 0.9883, off centre 0.9813 | yes |
| V2s start view | raw, no level | 1513 of 1513 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1519 of 1523 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 6.9e+00, over 1e-4: 1.77 %, over 1e-3: 0.72 %; cycle used for captures: max 6.9e+00, over 1e-4: 1.83 %, over 1e-3: 0.67 % | repair list |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.0e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1457677 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1670 conditioned points differ, 330 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1657 conditioned points differ, 343 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 7 of 1663 conditioned points differ, 337 unconditioned; page data read in double: 4 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1611 settled points differ (in double: 0); conditioned (G1) points left out: 32; G1 on this seed: 7 of 1643 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1660 settled points differ (in double: 0); conditioned (G1) points left out: 21; G1 on this seed: 2 of 1681 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1613 settled points differ (in double: 0); conditioned (G1) points left out: 19; G1 on this seed: 1 of 1632 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1648; G1s: 0 of 1649; left out: 22; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1638; G1s: 0 of 1638; left out: 19; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1635; G1s: 0 of 1635; left out: 28; conditioned points where a change of 1e-14 changes the reference: 4 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1972, 0 of 1704, 0 of 551; conditioned 0 of 1974, 0 of 1714, 0 of 554 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 19618 | 7.2e-06 | 8.8e-04 | 7.2e-03 | 0 |
| 0.02 to 0.05 | 12243 | 6.1e-06 | 3.7e-04 | 1.7e-03 | 0 |
| 0.05 to 0.1 | 14499 | 6.6e-06 | 1.7e-04 | 1.7e-03 | 0 |
| 0.1 to 0.3 | 47446 | 7.1e-06 | 1.3e-04 | 4.3e-04 | 0 |
| 0.3 to 99 | 13339 | 5.9e-06 | 6.0e-05 | 2.1e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 8.9e-07, 5.9e-01, 7.8e-01; after the root step 2.1e-17, 5.9e-01, 7.8e-01.

G1, conditioned points that differ (all seeds): vertex 28666 chart 80 settled 0 fails (iii) exact 35 GPU 36 CPU 36 time 40 smallest gap 3.5e-01; vertex 26682 chart 0 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 40 smallest gap 1.7e-01; vertex 30245 chart 75 settled 0 fails (iii) exact 34 GPU 32 CPU 35 time 61 smallest gap 2.5e-01; vertex 18506 chart 57 settled 0 fails (iii) exact 34 GPU 32 CPU 36 time 43 smallest gap 1.7e-01; vertex 476 chart 73 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 7.2e-03; vertex 11471 chart 37 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 33 smallest gap 1.3e-02; vertex 11346 chart 37 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 29 smallest gap 1.3e-02; vertex 10555 chart 0 settled 0 fails (iii) exact 34 GPU 36 CPU 36 time 19 smallest gap 2.2e-01; vertex 16817 chart 43 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.2e-02; vertex 16839 chart 43 settled 0 fails (iii) exact 0 GPU 35 CPU 0 time 600 smallest gap 7.5e-03; vertex 34217 chart 6 settled 0 fails (iii) exact 36 GPU 35 CPU 36 time 33 smallest gap 9.3e-02; vertex 2535 chart 6 settled 0 fails (iii) exact 35 GPU 36 CPU 36 time 30 smallest gap 9.5e-02; vertex 37206 chart 44 settled 0 fails (iii, iv) exact 34 GPU 35 CPU 34 time 307 smallest gap 2.5e-02; vertex 18044 chart 73 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.3e-02; vertex 29415 chart 53 settled 0 fails (iii) exact 35 GPU 36 CPU 35 time 98 smallest gap 1.3e-01; vertex 11440 chart 37 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 37 smallest gap 1.3e-02; vertex 30245 chart 75 settled 0 fails (iii) exact 34 GPU 32 CPU 35 time 61 smallest gap 2.5e-01; vertex 16801 chart 43 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.8e-02; vertex 27183 chart 26 settled 0 fails (iii) exact 36 GPU 35 CPU 35 time 119 smallest gap 5.1e-02; vertex 15709 chart 73 settled 0 fails (iii, v) exact 0 GPU 35 CPU 36 time 600 smallest gap 3.2e-03.

## Places

Sheets 3. Punctures: drop 17, collision 6, w_meets 25, total 48. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = -0.0718614+0i: [2, 1]; y = 0.977112+0.305501i: [2, 1]; y = 0.977112-0.305501i: [2, 1]; y = 1.69295+0.397628i: [2, 1]; y = 1.69295-0.397628i: [2, 1]; y = -0.300801+2.94792i: [2, 1]; y = -0.300801-2.94792i: [2, 1]; y = 1+0i: [2, 1].

Shortest distinct translation lengths: 2.58441, 2.62807, 3.03285, 3.08131, 3.15179, 3.72718, 4.00902, 4.01082, 4.09299, 4.69992, 4.86756, 4.87954, 5.16882, 5.18057, 5.25614, 5.50577, 5.56249, 5.56323, 5.62888, 5.80698.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1363968 | 5e63a172ba0e0c75 |
| data/chart_map.png | 23125 | 3eeb7376141b99c9 |
| data/chart_meta.json | 39050 | 1155e3c9bb6bbb42 |
| data/conformal_data.js | 29292 | 1796ff1cc8dc3798 |
| data/curve_data.js | 6866 | 118093febaf7e865 |

Total 1.5 MB (limit 10 MB). Seconds per stage: spec 0, cover 22, mono 3, metric 31, group 25, charts 14, page 1, browser 478, gate 491, gate31 534, gate35 128, gate41 128, gate42 101, gate43 116, gate-dyn 81. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x4, y = x3 of the source record. Genus RAW, not in verify/VERDICT.md: Singular in the A1 record (batch_p5/A1/RESULT.md at 2d131385), models F and G, routes A and B, all 2.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.677064, -0.390903 of the disc, score 0.4867, 12 visible regions; 23 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9606, disc off centre 0.9501, dynamical plane start 1.0000, off centre 0.9813; before: agreement: disc start 0.9606, disc off centre 0.9501, dynamical plane start 0.9883, off centre 0.9813.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 5e63a172ba0e0c75, data/chart_map.png 3eeb7376141b99c9, data/chart_meta.json 1155e3c9bb6bbb42, data/conformal_data.js 1796ff1cc8dc3798, data/curve_data.js 118093febaf7e865. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Added for the release (24 December 2026)

Close-up at the step limit of the page: A1-p0196 close-up places 48 largest 1.8e-04 over 1e-3: none pass. All mesh vertices (whole.py, 1e-8): 0 of 39279 over 1e-3, largest 5.2e-04. Missed: G1 (0 of 1670, 3 of 1657, 7 of 1663). Not had: whole-area count (by nobody yet); sample near the punctures; right-hand maps near the punctures; picture time on a graphics card.
