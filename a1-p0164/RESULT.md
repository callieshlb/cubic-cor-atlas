# A1-p0164: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The status line below is the builder's record from before the release (line added by the orchestrator at release).

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0164 of A1-p0164, stratum A1, tau [1, 0, 3, 4, 5, 0]. x: t = parameter of the pencil g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1), f = mu o g_t (frame of A1-p0164: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0164.json --h 0.06`; builder commit d9cbff3e5; spec sha256 4a683452a2b7d4cd. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 44910, E 134748, F 89832, chi -6, bad edges 0, components 1, links ok True; final mesh: V 80836, E 242526, F 161684, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 56 of 56 candidates equal | yes |
| M4 | equal where given | computed {'drop': 21, 'collision': 2, 'w_meets': 29, 'total': 52}; spec {'drop': 21, 'collision': 2, 'w_meets': 29, 'total': 52} | yes |
| U1 | < 1e-9 | 7.11e-15 (double), 8.77e-40 (160 bits) | yes |
| U2 | < 1e-8 | 4.76e-13; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.20e-35; 13 vertex cycles, error 3.97e-34 | yes |
| U4 | < 1e-8; 0; -6 | area difference 1.31e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.3100 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7848, median 3.7e-06, max 6.0e-05, over 1e-3: 0; x: n 7848, median 3.9e-06, max 1.4e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 210633, median 3.7e-06, max 7.6e-05; x: n 210633, median 3.9e-06, max 1.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 1.7e-05, 4.1e-05; max x 3.8e-05, 6.1e-05, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8991; holes 0; 250 charts | yes |
| P1 | < 1e-30 | closing errors 1.69e-79, 3.07e-76, 5.55e-78, 1.37e-79, 3.73e-81; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9917, disc off centre 0.9895, dynamical plane start 1.0000, off centre 0.9987 | yes |
| V2s start view | raw, no level | 1718 of 1718 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1716 of 1718 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 7.4e-04, over 1e-4: 0.22 %, over 1e-3: 0.00 %; cycle used for captures: max 7.4e-04, over 1e-4: 0.22 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 9.5e-17 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 6.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3295131 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1892 conditioned points differ, 108 unconditioned; page data read in double: 1 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1895 conditioned points differ, 105 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 0 of 1901 conditioned points differ, 99 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1904 settled points differ (in double: 0); conditioned (G1) points left out: 13; G1 on this seed: 0 of 1917 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1886 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1897 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1876 settled points differ (in double: 0); conditioned (G1) points left out: 17; G1 on this seed: 1 of 1893 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1881; G1s: 0 of 1881; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1884; G1s: 0 of 1884; left out: 11; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1878; G1s: 0 of 1878; left out: 23; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2021, 0 of 2018, 0 of 1955; conditioned 0 of 2022, 0 of 2018, 0 of 1965 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 20951 | 6.1e-06 | 5.7e-02 | 1.0e+00 | 302 |
| 0.02 to 0.05 | 15102 | 5.9e-06 | 4.3e-05 | 2.0e-04 | 0 |
| 0.05 to 0.1 | 25515 | 4.8e-06 | 6.2e-05 | 2.6e-04 | 0 |
| 0.1 to 0.3 | 80360 | 5.3e-06 | 1.0e-04 | 4.2e-04 | 0 |
| 0.3 to 99 | 68530 | 6.4e-06 | 4.5e-05 | 1.5e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 7.4e-08, 6.5e-01, 1.0e+00; after the root step 2.1e-17, 6.5e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): vertex 3109 chart 200 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 74 smallest gap 7.1e-01; vertex 49121 chart 44 settled 0 fails (iii) exact 33 GPU 32 CPU 33 time 33 smallest gap 7.1e-01; vertex 71112 chart 68 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 7.1e-01; vertex 57412 chart 213 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 30 smallest gap 7.1e-01; vertex 64065 chart 135 settled 0 fails (iii) exact 33 GPU 32 CPU 32 time 49 smallest gap 7.1e-01.

## Places

Sheets 5. Punctures: drop 21, collision 2, w_meets 29, total 52. 0/0 places: 11. Cycle types over the branch candidates that are not trivial: y = 0.131338+0i: [2, 1, 1, 1]; y = 0.855615+0i: [2, 1, 1, 1]; y = 1.86365+0.0739064i: [2, 1, 1, 1]; y = 1.86365-0.0739064i: [2, 1, 1, 1]; y = 0.0584745+0.182446i: [2, 1, 1, 1]; y = 0.0584745-0.182446i: [2, 1, 1, 1]; y = 0.492027+0.264129i: [2, 1, 1, 1]; y = 0.492027-0.264129i: [2, 1, 1, 1]; y = 0.493725+0.276295i: [2, 1, 1, 1]; y = 0.493725-0.276295i: [2, 1, 1, 1]; y = -0.116437+0.434584i: [2, 1, 1, 1]; y = -0.116437-0.434584i: [2, 1, 1, 1]; y = 1.65927+0.46481i: [2, 1, 1, 1]; y = 1.65927-0.46481i: [2, 1, 1, 1]; y = 1.22974+1.04962i: [2, 1, 1, 1]; y = 1.22974-1.04962i: [2, 1, 1, 1].

Shortest distinct translation lengths: 3.63732, 3.80379, 3.88461, 3.89721, 3.92282, 4.02537, 4.44448, 4.47866, 4.59625, 4.70969, 4.76979, 4.90540, 4.99386, 5.01206, 5.01449, 5.02917, 5.05589, 5.07409, 5.12394, 5.21841.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3072000 | ff5a602279f71306 |
| data/chart_map.png | 90872 | d6451401361dab24 |
| data/chart_meta.json | 87618 | d47829bcae153214 |
| data/conformal_data.js | 41454 | 2ccb2892e47f1313 |
| data/curve_data.js | 18516 | fa6ba07cf0b7292a |

Total 3.3 MB (limit 10 MB). Seconds per stage: spec 1, cover 30, mono 3, metric 124, group 158, charts 42, page 1, browser 218, gate 122, gate31 136, gate35 136, gate41 151, gate42 117, gate43 118, gate-dyn 67. Peak memory of one process 2.2 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = t, y = x3 of the source record. Genus RAW: census row of the site: tier raw, no note.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.122496, 0.122496 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 20 honest, 1 with good reduction (D6).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9917, disc off centre 0.9895, dynamical plane start 1.0000, off centre 0.9987; before: agreement: disc start 0.9917, disc off centre 0.9895, dynamical plane start 1.0000, off centre 0.9987.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin ff5a602279f71306, data/chart_map.png d6451401361dab24, data/chart_meta.json d47829bcae153214, data/conformal_data.js 2ccb2892e47f1313, data/curve_data.js fa6ba07cf0b7292a. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
