# A1-p0188: page for the genus 7 curve (RAW)

Put on the site RAW with every missed level stated (rule of 2026-12-24); "HELD" and "STOP" below are the state after the gates, unchanged.

Status: **HELD, STOP: failed V2, G1t seed 41, G1t seed 43; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0188 of A1-p0188, stratum A1, tau [1, 3, 4, 4, 5, 2]. x: position of vertex 3 (P-frame of A1-p0188: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 5 (same frame).

Command: `python3 builder/build.py specs/A1-p0188.json --h 0.06`; builder commit 005e6dfc0; spec sha256 ba4a8dbb7b1600b9. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 77083, E 231285, F 154190, chi -12, bad edges 0, components 1, links ok True; final mesh: V 125003, E 375045, F 250030, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 73 of 73 candidates equal | yes |
| M4 | equal where given | computed {'drop': 23, 'collision': 5, 'w_meets': 40, 'total': 68}; spec {'drop': 23, 'collision': 5, 'w_meets': 40, 'total': 68} | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 4.11e-40 (160 bits) | yes |
| U2 | < 1e-8 | -1.99e-13; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.84e-35; 25 vertex cycles, error 1.61e-32 | yes |
| U4 | < 1e-8; 0; -12 | area difference -1.05e-12; 78 faces, 0 without partner; V - E + F = -12; circumradius 4.2608 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7986, median 3.9e-06, max 7.3e-05, over 1e-3: 0; x: n 7986, median 4.0e-06, max 9.1e-05, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 331896, median 3.9e-06, max 1.7e-04; x: n 331896, median 4.0e-06, max 1.6e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.9e-05, 3.0e-05, 6.9e-05; max x 4.5e-05, 6.7e-05, 1.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8862; holes 0; 174 charts | yes |
| P1 | < 1e-30 | closing errors 5.33e-80, 3.65e-78, 8.55e-78, 8.72e-78, 1.29e-77; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.8337, disc off centre 0.7727, dynamical plane start 1.0000, off centre 0.6454 | **NO** |
| V2s start view | raw, no level | 1211 of 1220 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1035 of 1039 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 2.1e+01, over 1e-4: 11.03 %, over 1e-3: 6.26 %; cycle used for captures: max 2.1e+01, over 1e-4: 11.81 %, over 1e-3: 6.76 % | repair list |
| V3 | < 1e-12 | largest relative F 1.7e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 8.9e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2310558 bytes | yes |
| G1 | 0 (seed 32) | 6 of 1209 conditioned points differ, 791 unconditioned; page data read in double: 5 | **NO** |
| G1 seed 31 | 0 (seed 31) | 9 of 1246 conditioned points differ, 754 unconditioned; page data read in double: 12 | **NO** |
| G1 seed 35 | 0 (seed 35) | 9 of 1259 conditioned points differ, 741 unconditioned; page data read in double: 8 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 1 of 1161 settled points differ (in double: 0); conditioned (G1) points left out: 45; G1 on this seed: 6 of 1206 | **NO** |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1206 settled points differ (in double: 0); conditioned (G1) points left out: 51; G1 on this seed: 6 of 1257 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1153 settled points differ (in double: 1); conditioned (G1) points left out: 63; G1 on this seed: 15 of 1216 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1166; G1s: 0 of 1168; left out: 43; conditioned points where a change of 1e-14 changes the reference: 14 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1196; G1s: 0 of 1197; left out: 50; conditioned points where a change of 1e-14 changes the reference: 19 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1204; G1s: 0 of 1207; left out: 55; conditioned points where a change of 1e-14 changes the reference: 23 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 76, 0 of 535; conditioned 0 of 2025, 0 of 79, 0 of 551 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 24754 | 8.2e-06 | 7.1e-01 | 1.0e+00 | 954 |
| 0.02 to 0.05 | 16900 | 8.8e-06 | 1.0e+00 | 1.0e+00 | 1103 |
| 0.05 to 0.1 | 16818 | 7.3e-06 | 7.1e-01 | 1.0e+00 | 422 |
| 0.1 to 0.3 | 82915 | 6.5e-06 | 1.4e-04 | 6.3e-01 | 86 |
| 0.3 to 99 | 190273 | 5.9e-06 | 4.2e-05 | 2.0e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 2.1e-08, 9.5e-01, 1.0e+00; after the root step 1.7e-17, 9.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 27614 chart 101 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 81 smallest gap 6.1e-01; vertex 20485 chart 23 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 33 time 600 smallest gap 3.9e-01; vertex 24334 chart 125 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 6.9e-01; vertex 23382 chart 93 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.8e-01; vertex 85176 chart 60 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 33 smallest gap 4.8e-01; vertex 64763 chart 44 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 2.1e-01; vertex 100974 chart 170 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 7.8e-01; vertex 3312 chart 100 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 32 time 116 smallest gap 5.6e-01; vertex 98602 chart 88 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 3.6e-01; vertex 117243 chart 154 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 7.8e-01; vertex 8568 chart 88 settled 0 fails (iii, v) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.7e-01; vertex 23382 chart 93 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.8e-01; vertex 100563 chart 64 settled 0 fails (iii) exact 33 GPU 34 CPU 33 time 98 smallest gap 6.2e-01; vertex 124904 chart 88 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.6e-01; vertex 77838 chart 171 settled 0 fails (iii, iv) exact 34 GPU 33 CPU 0 time 289 smallest gap 5.3e-01; vertex 25965 chart 135 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 27 smallest gap 4.5e-01; vertex 29389 chart 120 settled 0 fails (iii, iv, v) exact 0 GPU 33 CPU 32 time 600 smallest gap 3.1e-01; vertex 90684 chart 23 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 32 time 124 smallest gap 6.7e-01; vertex 18678 chart 98 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 36 smallest gap 6.0e-01; vertex 26240 chart 38 settled 0 fails (iii) exact 32 GPU 33 CPU 34 time 28 smallest gap 5.2e-01; vertex 47644 chart 101 settled 0 fails (iii) exact 34 GPU 32 CPU 34 time 61 smallest gap 6.3e-01; vertex 64789 chart 44 settled 0 fails (iii, iv) exact 0 GPU 34 CPU 0 time 600 smallest gap 2.1e-01; vertex 111301 chart 64 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 44 smallest gap 6.2e-01; vertex 86026 chart 111 settled 0 fails (iii, iv) exact 33 GPU 32 CPU 34 time 89 smallest gap 2.6e-01; vertex 22932 chart 88 settled 0 fails (iv) exact 0 GPU 33 CPU 0 time 600 smallest gap 1.1e-01; vertex 42003 chart 83 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 33 time 261 smallest gap 4.6e-02; vertex 13377 chart 170 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.2e-01; vertex 12309 chart 144 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 35 smallest gap 2.0e-01; vertex 57635 chart 163 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.4e-01; vertex 17969 chart 88 settled 1 fails () exact 0 GPU 33 CPU 0 time 600 smallest gap 1.2e-01; vertex 124904 chart 88 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 3.6e-01; vertex 16936 chart 131 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 145 smallest gap 5.7e-01; vertex 34787 chart 5 settled 0 fails (iv) exact 0 GPU 7 CPU 0 time 600 smallest gap 7.1e-01; vertex 9660 chart 96 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 33 time 184 smallest gap 3.5e-01; vertex 29492 chart 74 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 33 time 600 smallest gap 1.5e-01; vertex 41454 chart 94 settled 0 fails (iii, iv) exact 32 GPU 33 CPU 32 time 174 smallest gap 4.4e-01; vertex 34253 chart 66 settled 0 fails (iii, iv, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 7.0e-01; vertex 34948 chart 119 settled 0 fails (iii) exact 33 GPU 34 CPU 32 time 77 smallest gap 4.2e-02; vertex 3705 chart 94 settled 0 fails (v) exact 0 GPU 34 CPU 0 time 600 smallest gap 8.7e-02; vertex 86253 chart 115 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 82 smallest gap 5.2e-01; vertex 107135 chart 94 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 5.6e-01; vertex 69510 chart 131 settled 0 fails (iii) exact 32 GPU 34 CPU 33 time 63 smallest gap 5.2e-01; vertex 57448 chart 102 settled 0 fails (iii) exact 34 GPU 33 CPU 34 time 32 smallest gap 4.7e-01; vertex 27545 chart 88 settled 0 fails (iii, v) exact 0 GPU 34 CPU 0 time 600 smallest gap 1.2e-01; vertex 2620 chart 168 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 111 smallest gap 4.9e-01; vertex 4496 chart 88 settled 1 fails () exact 0 GPU 34 CPU 0 time 600 smallest gap 9.8e-02; vertex 86298 chart 127 settled 0 fails (iii, iv) exact 34 GPU 32 CPU 34 time 271 smallest gap 6.3e-01; vertex 13377 chart 170 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 7.2e-01; vertex 118734 chart 65 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.2e-02; vertex 48649 chart 45 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 78 smallest gap 6.6e-01; vertex 22495 chart 168 settled 0 fails (iii) exact 34 GPU 33 CPU 33 time 49 smallest gap 2.4e-01.

## Places

Sheets 7. Punctures: drop 23, collision 5, w_meets 40, total 68. 0/0 places: 17. Cycle types over the branch candidates that are not trivial: y = 0+0i: [5, 1, 1]; y = -5.26482+0i: [2, 1, 1, 1, 1, 1]; y = -0.601829+0i: [2, 1, 1, 1, 1, 1]; y = 1.23481+0i: [2, 1, 1, 1, 1, 1]; y = 0.448823+0.0175905i: [2, 1, 1, 1, 1, 1]; y = 0.448823-0.0175905i: [2, 1, 1, 1, 1, 1]; y = 0.679181+0.143538i: [2, 1, 1, 1, 1, 1]; y = 0.679181-0.143538i: [2, 1, 1, 1, 1, 1]; y = 0.0789622+0.221378i: [2, 1, 1, 1, 1, 1]; y = 0.0789622-0.221378i: [2, 1, 1, 1, 1, 1]; y = 1.13477+0.231382i: [2, 1, 1, 1, 1, 1]; y = 1.13477-0.231382i: [2, 1, 1, 1, 1, 1]; y = 1.18455+0.377275i: [2, 1, 1, 1, 1, 1]; y = 1.18455-0.377275i: [2, 1, 1, 1, 1, 1]; y = 0.410656+0.609407i: [2, 1, 1, 1, 1, 1]; y = 0.410656-0.609407i: [2, 1, 1, 1, 1, 1]; y = -0.290284+0.775702i: [2, 1, 1, 1, 1, 1]; y = -0.290284-0.775702i: [2, 1, 1, 1, 1, 1]; y = 1.3184+0.988153i: [2, 1, 1, 1, 1, 1]; y = 1.3184-0.988153i: [2, 1, 1, 1, 1, 1]; y = 5.9654+6.44506i: [2, 1, 1, 1, 1, 1]; y = 5.9654-6.44506i: [2, 1, 1, 1, 1, 1]; y = 1+0i: [2, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.30371, 4.15606, 4.43005, 4.44452, 4.49331, 4.52210, 4.53457, 4.59854, 4.60023, 4.83126, 5.11287, 5.11911, 5.25870, 5.59967, 5.70508, 5.76652, 5.80600, 5.81046, 5.82581, 5.84743.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 2150400 | 21ca012b2863af6e |
| data/chart_map.png | 35730 | 7a1253d6b51a93d4 |
| data/chart_meta.json | 71550 | 6defb29bb2591cfb |
| data/conformal_data.js | 61888 | 6d1ae13715c30d42 |
| data/curve_data.js | 46997 | 4a3dc1a49e7b9eaa |

Total 2.4 MB (limit 10 MB). Seconds per stage: spec 1, cover 72, mono 6, metric 150, group 507, charts 32, page 1, browser 720, gate 173, gate31 164, gate35 165, gate41 167, gate42 152, gate43 159, gate-dyn 91. Peak memory of one process 4.4 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = u3, y = u4 of the source record. Genus RAW: STATUS.md R445 of atlas-pages-lead, RAW.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.122496, 0.122496 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.8337, disc off centre 0.7727, dynamical plane start 1.0000, off centre 0.6454; before: agreement: disc start 0.8337, disc off centre 0.7727, dynamical plane start 1.0000, off centre 0.6454.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 21ca012b2863af6e, data/chart_map.png 7a1253d6b51a93d4, data/chart_meta.json 6defb29bb2591cfb, data/conformal_data.js 6d1ae13715c30d42, data/curve_data.js 4a3dc1a49e7b9eaa. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
