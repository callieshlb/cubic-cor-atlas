# A1-p0160: page for the genus 11 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0160 of A1-p0160, stratum A1, tau [0, 3, 4, 3, 5, 2]. x: position of vertex 3 (frame of A1-p0160: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0160.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 f3956f861bde4bbe. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -20 | cover: V 122787, E 368421, F 245614, chi -20, bad edges 0, components 1, links ok True; final mesh: V 190393, E 571239, F 380826, chi -20, bad edges 0, components 1, links ok True | yes |
| M2 | = 11; true; true | genus by Riemann-Hurwitz 11.0 (builder), 11.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 112 of 112 candidates equal | yes |
| M4 | equal where given | computed {'drop': 26, 'collision': 12, 'w_meets': 58, 'total': 96}; spec gives none | yes |
| U1 | < 1e-9 | 3.88e-13 (double), 1.13e-38 (160 bits) | yes |
| U2 | < 1e-8 | -1.42e-14; area 125.663706143592 | yes |
| U3 | < 1e-8; < 1e-6 | residual 1.53e-33; 42 vertex cycles, error 7.80e-30 | yes |
| U4 | < 1e-8; 0; -20 | area difference 0.00e+00; 126 faces, 0 without partner; V - E + F = -20; circumradius 5.0494 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8312, median 3.8e-06, max 4.2e-05, over 1e-3: 0; x: n 8312, median 4.2e-06, max 2.1e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 529040, median 3.8e-06, max 6.7e-05; x: n 529040, median 4.1e-06, max 3.1e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 3.1e-05, 5.7e-05, 4.6e-05; max x 1.8e-04, 2.4e-04, 2.7e-04 | yes |
| C5 | <= 0.9; 0 | 0.8980; holes 0; 244 charts | yes |
| P1 | < 1e-30 | closing errors 2.58e-79, 7.61e-80, 1.46e-78, 1.75e-78, 1.24e-79; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9839, disc off centre 0.9623, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1678 of 1683 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1624 of 1628 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 3.6e-02, over 1e-4: 0.78 %, over 1e-3: 0.28 %; cycle used for captures: max 4.9e-02, over 1e-4: 0.72 %, over 1e-3: 0.28 % | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 9.7e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 3285116 bytes | yes |
| G1 | 0 (seed 32) | 4 of 1895 conditioned points differ, 105 unconditioned; page data read in double: 6 | **NO** |
| G1 seed 31 | 0 (seed 31) | 3 of 1902 conditioned points differ, 98 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1912 conditioned points differ, 88 unconditioned; page data read in double: 3 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1863 settled points differ (in double: 0); conditioned (G1) points left out: 39; G1 on this seed: 5 of 1902 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1869 settled points differ (in double: 1); conditioned (G1) points left out: 41; G1 on this seed: 5 of 1910 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1886 settled points differ (in double: 0); conditioned (G1) points left out: 24; G1 on this seed: 3 of 1910 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1857; G1s: 0 of 1857; left out: 38; conditioned points where a change of 1e-14 changes the reference: 6 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1864; G1s: 0 of 1865; left out: 38; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1881; G1s: 0 of 1881; left out: 31; conditioned points where a change of 1e-14 changes the reference: 3 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2015, 0 of 1986, 0 of 2024; conditioned 0 of 2019, 0 of 1988, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 10 of 10 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 5618, G1: 10 of 5709 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 42854 | 9.3e-06 | 8.9e-01 | 1.0e+00 | 1670 |
| 0.02 to 0.05 | 24258 | 8.0e-06 | 1.0e+00 | 1.0e+00 | 1629 |
| 0.05 to 0.1 | 24508 | 7.2e-06 | 1.0e+00 | 1.0e+00 | 956 |
| 0.1 to 0.3 | 120213 | 5.9e-06 | 2.1e-04 | 1.0e+00 | 816 |
| 0.3 to 99 | 316862 | 5.6e-06 | 4.3e-05 | 9.2e-01 | 532 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 3.9e-08, 1.9e-05, 7.8e-04; after the root step 1.5e-17, 1.0e-16, 7.1e-15.

G1, conditioned points that differ (all seeds): vertex 150667 chart 136 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 27 smallest gap 3.7e-01; vertex 140134 chart 74 settled 0 fails (iii) exact 32 GPU 35 CPU 33 time 33 smallest gap 2.2e-01; vertex 52229 chart 191 settled 0 fails (iii) exact 32 GPU 33 CPU 35 time 47 smallest gap 3.8e-01; vertex 19772 chart 217 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 206 smallest gap 3.2e-01; vertex 178464 chart 226 settled 0 fails (iii, v) exact 0 GPU 32 CPU 34 time 600 smallest gap 4.9e-01; vertex 134515 chart 173 settled 0 fails (iii) exact 33 GPU 35 CPU 35 time 45 smallest gap 1.5e-01; vertex 126903 chart 142 settled 0 fails (iii) exact 32 GPU 35 CPU 34 time 41 smallest gap 5.7e-01; vertex 26409 chart 35 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 2.0e-01; vertex 143169 chart 136 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 58 smallest gap 5.0e-01; vertex 97853 chart 35 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 31 smallest gap 3.5e-01; vertex 56195 chart 70 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 41 smallest gap 1.9e-01; vertex 133065 chart 28 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 41 smallest gap 3.5e-01; vertex 34578 chart 28 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 2.2e-01; vertex 69929 chart 111 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 72 smallest gap 1.7e-01; vertex 97896 chart 201 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 38 smallest gap 3.5e-01; vertex 19464 chart 85 settled 0 fails (iii, iv) exact 32 GPU 34 CPU 32 time 160 smallest gap 3.0e-01; vertex 26409 chart 35 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 36 smallest gap 2.0e-01; vertex 183514 chart 43 settled 0 fails (iii) exact 32 GPU 35 CPU 32 time 52 smallest gap 5.0e-01; vertex 116365 chart 85 settled 0 fails (iii) exact 32 GPU 33 CPU 32 time 42 smallest gap 3.3e-01; vertex 178187 chart 164 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 33 smallest gap 2.2e-01; vertex 37550 chart 23 settled 0 fails (iii) exact 32 GPU 34 CPU 34 time 42 smallest gap 3.4e-01; vertex 164710 chart 217 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 282 smallest gap 3.4e-01; vertex 11121 chart 196 settled 0 fails (iii, iv) exact 33 GPU 34 CPU 35 time 160 smallest gap 2.4e-01.

## Places

Sheets 7. Punctures: drop 26, collision 12, w_meets 58, total 96. 0/0 places: 9. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 2, 2]; y = -0.580387+0i: [2, 1, 1, 1, 1, 1]; y = -0.0307632+0i: [2, 1, 1, 1, 1, 1]; y = 0.563113+0i: [2, 1, 1, 1, 1, 1]; y = 0.892343+0i: [2, 1, 1, 1, 1, 1]; y = 1.11873+0i: [2, 1, 1, 1, 1, 1]; y = 1.20454+0i: [2, 1, 1, 1, 1, 1]; y = 3.65827+0i: [2, 1, 1, 1, 1, 1]; y = 0.608593+0.0562565i: [2, 1, 1, 1, 1, 1]; y = 0.608593-0.0562565i: [2, 1, 1, 1, 1, 1]; y = 0.943259+0.483195i: [2, 1, 1, 1, 1, 1]; y = 0.943259-0.483195i: [2, 1, 1, 1, 1, 1]; y = -0.561015+0.800185i: [2, 1, 1, 1, 1, 1]; y = -0.561015-0.800185i: [2, 1, 1, 1, 1, 1]; y = 1.44092+0.983988i: [2, 1, 1, 1, 1, 1]; y = 1.44092-0.983988i: [2, 1, 1, 1, 1, 1]; y = 0.62017+0.988159i: [2, 1, 1, 1, 1, 1]; y = 0.62017-0.988159i: [2, 1, 1, 1, 1, 1]; y = 0.8045+1.13818i: [2, 1, 1, 1, 1, 1]; y = 0.8045-1.13818i: [2, 1, 1, 1, 1, 1]; y = 0.201704+1.23222i: [2, 1, 1, 1, 1, 1]; y = 0.201704-1.23222i: [2, 1, 1, 1, 1, 1]; y = 0.744365+2.18183i: [2, 1, 1, 1, 1, 1]; y = 0.744365-2.18183i: [2, 1, 1, 1, 1, 1]; y = 3.69622+4.23403i: [2, 1, 1, 1, 1, 1]; y = 3.69622-4.23403i: [2, 1, 1, 1, 1, 1]; y = -0.969611+4.53007i: [2, 1, 1, 1, 1, 1]; y = -0.969611-4.53007i: [2, 1, 1, 1, 1, 1]; y = 1+0i: [3, 1, 1, 1, 1]; y = inf: [2, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.23090, 4.29784, 4.44851, 4.51134, 4.59961, 4.90662, 4.90684, 4.93675, 4.96512, 5.06216, 5.14346, 5.19162, 5.23123, 5.24103, 5.30614, 5.31829, 5.63183, 5.73959, 5.76816, 5.78585.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3010560 | d8aaaadc938823d9 |
| data/chart_map.png | 96668 | 4dc82ceccc2ba41c |
| data/chart_meta.json | 98585 | 824fdb820731b047 |
| data/conformal_data.js | 89788 | 170e93466d0b6d03 |
| data/curve_data.js | 32301 | e739ecb82c6534c6 |

Total 3.3 MB (limit 10 MB). Seconds per stage: spec 1, browser 328. Peak memory of one process 0.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9839, disc off centre 0.9623, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9839, disc off centre 0.9623, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin d8aaaadc938823d9, data/chart_map.png 4dc82ceccc2ba41c, data/chart_meta.json 824fdb820731b047, data/conformal_data.js 170e93466d0b6d03, data/curve_data.js e739ecb82c6534c6. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
