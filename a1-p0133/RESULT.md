# A1-p0133: page for the genus 7 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **HELD, STOP: failed HP; FAILED and shown: G1 seed 31, G1 seed 35**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0133 of A1-p0133, stratum A1, tau [0, 3, 4, 2, 1]. x: position of vertex 3 (frame of A1-p0133: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0133.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit a5f557030; spec sha256 c1f67d79dfb972f3. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -12 | cover: V 73632, E 220932, F 147288, chi -12, bad edges 0, components 1, links ok True; final mesh: V 110358, E 331110, F 220740, chi -12, bad edges 0, components 1, links ok True | yes |
| M2 | = 7; true; true | genus by Riemann-Hurwitz 7.0 (builder), 7.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 115 of 115 candidates equal | yes |
| M4 | equal where given | computed {'drop': 34, 'collision': 0, 'w_meets': 70, 'total': 104}; spec {'drop': 34, 'collision': 0, 'w_meets': 70, 'total': 104} | yes |
| U1 | < 1e-9 | 2.37e-13 (double), 3.30e-40 (160 bits) | yes |
| U2 | < 1e-8 | 8.53e-14; area 75.398223686155 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.29e-33; 26 vertex cycles, error 7.03e-30 | yes |
| U4 | < 1e-8; 0; -12 | area difference 2.84e-13; 78 faces, 0 without partner; V - E + F = -12; circumradius 3.9310 | yes |
| C1 | none; none; medians < 1e-4 | y: n 8117, median 3.7e-06, max 4.1e-05, over 1e-3: 0; x: n 8117, median 4.1e-06, max 1.9e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 298887, median 3.8e-06, max 7.5e-05; x: n 298887, median 4.0e-06, max 2.2e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 3.2e-05, 4.2e-05; max x 1.3e-04, 1.8e-04, 1.8e-04 | yes |
| C5 | <= 0.9; 0 | 0.8740; holes 0; 161 charts | yes |
| P1 | < 1e-30 | closing errors 4.92e-81, 4.09e-81, 6.35e-81, 1.82e-81, 9.48e-80; failures none; hyperbolic member: yes | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9767, disc off centre 0.9739, dynamical plane start 0.9978, off centre 0.9523 | yes |
| V2s start view | raw, no level | 1633 of 1634 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1644 of 1647 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 1.7e-03, over 1e-4: 0.33 %, over 1e-3: 0.06 %; cycle used for captures: max 6.4e-04, over 1e-4: 0.39 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.3e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.2e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 2154824 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1857 conditioned points differ, 143 unconditioned; page data read in double: 1 | yes |
| G1 seed 31 | 0 (seed 31) | 3 of 1858 conditioned points differ, 142 unconditioned; page data read in double: 4 | **NO** |
| G1 seed 35 | 0 (seed 35) | 2 of 1865 conditioned points differ, 135 unconditioned; page data read in double: 2 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1851 settled points differ (in double: 1); conditioned (G1) points left out: 25; G1 on this seed: 4 of 1876 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1838 settled points differ (in double: 0); conditioned (G1) points left out: 20; G1 on this seed: 0 of 1858 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1836 settled points differ (in double: 0); conditioned (G1) points left out: 18; G1 on this seed: 2 of 1854 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1841; G1s: 0 of 1841; left out: 16; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1840; G1s: 0 of 1840; left out: 18; conditioned points where a change of 1e-14 changes the reference: 2 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1849; G1s: 0 of 1849; left out: 16; conditioned points where a change of 1e-14 changes the reference: 1 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 1747, 0 of 1958, 0 of 1981; conditioned 0 of 1755, 0 of 1961, 0 of 1989 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 4 of 5 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 0 of 5525, G1: 5 of 5580 | **NO** |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 40547 | 6.4e-06 | 4.9e-05 | 2.1e-02 | 9 |
| 0.02 to 0.05 | 21600 | 6.9e-06 | 9.6e-05 | 1.8e-04 | 0 |
| 0.05 to 0.1 | 21983 | 1.0e-05 | 1.0e-04 | 2.1e-04 | 0 |
| 0.1 to 0.3 | 79382 | 9.7e-06 | 1.0e-04 | 3.2e-04 | 0 |
| 0.3 to 99 | 135045 | 7.0e-06 | 4.1e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.7e-06, 4.5e-05, 4.9e-03; after the root step 2.0e-17, 9.2e-17, 1.6e-16.

G1, conditioned points that differ (all seeds): vertex 28754 chart 158 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 52 smallest gap 3.3e-01; vertex 109477 chart 132 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 3.8e-01; vertex 37085 chart 156 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 28 smallest gap 2.8e-01; vertex 64651 chart 29 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 33 smallest gap 2.8e-01; vertex 15724 chart 55 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 48 smallest gap 2.9e-01; vertex 80631 chart 122 settled 0 fails (iii) exact 32 GPU 36 CPU 34 time 24 smallest gap 2.5e-01; vertex 95515 chart 49 settled 0 fails (iii) exact 32 GPU 35 CPU 35 time 37 smallest gap 2.8e-01; vertex 93457 chart 108 settled 0 fails (iii) exact 36 GPU 33 CPU 35 time 75 smallest gap 7.4e-02; vertex 1532 chart 54 settled 0 fails (iii, iv, v) exact 0 GPU 36 CPU 0 time 600 smallest gap 5.8e-03; vertex 100385 chart 64 settled 0 fails (iii) exact 32 GPU 34 CPU 32 time 53 smallest gap 4.2e-01; vertex 101975 chart 70 settled 0 fails (iii) exact 32 GPU 33 CPU 33 time 48 smallest gap 3.8e-01.

## Places

Sheets 4. Punctures: drop 34, collision 0, w_meets 70, total 104. 0/0 places: 3. Cycle types over the branch candidates that are not trivial: y = 0+0i: [2, 1, 1]; y = -0.899375+0i: [2, 1, 1]; y = 0.114248+0i: [2, 1, 1]; y = 0.543056+0.0294169i: [2, 1, 1]; y = 0.543056-0.0294169i: [2, 1, 1]; y = 0.782346+0.0904787i: [2, 1, 1]; y = 0.782346-0.0904787i: [2, 1, 1]; y = 1.24238+0.544877i: [2, 1, 1]; y = 1.24238-0.544877i: [2, 1, 1]; y = 2.37791+0.690209i: [2, 1, 1]; y = 2.37791-0.690209i: [2, 1, 1]; y = -0.171754+0.733002i: [2, 1, 1]; y = -0.171754-0.733002i: [2, 1, 1]; y = 0.473206+1.12949i: [2, 1, 1]; y = 0.473206-1.12949i: [2, 1, 1]; y = 0.372013+1.26601i: [2, 1, 1]; y = 0.372013-1.26601i: [2, 1, 1]; y = 1.60153+2.6392i: [2, 1, 1]; y = 1.60153-2.6392i: [2, 1, 1]; y = inf: [2, 1, 1].

Shortest distinct translation lengths: 3.84694, 4.07927, 4.46417, 4.48478, 4.60620, 4.60660, 4.64188, 4.76696, 4.90990, 5.16307, 5.16331, 5.35322, 5.51671, 5.66112, 5.69868, 5.80192, 5.80218, 5.83453, 5.83485, 5.98244.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1978368 | de4ae033c6e77ddd |
| data/chart_map.png | 32675 | 060643b99cd0920f |
| data/chart_meta.json | 66569 | 39d2218d8c8a1be5 |
| data/conformal_data.js | 75452 | fc0c4f090016ce29 |
| data/curve_data.js | 7789 | f7a68fdcb781371b |

Total 2.2 MB (limit 10 MB). Seconds per stage: browser 455. Peak memory of one process 0.1 GB.

Notes from the spec: RAW. Written by runs/2026-12-21-hyp-specs/scripts/gen_specs.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: 34 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9767, disc off centre 0.9739, dynamical plane start 0.9978, off centre 0.9523; before: agreement: disc start 0.9767, disc off centre 0.9739, dynamical plane start 0.9978, off centre 0.9523.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin de4ae033c6e77ddd, data/chart_map.png 060643b99cd0920f, data/chart_meta.json 39d2218d8c8a1be5, data/conformal_data.js fc0c4f090016ce29, data/curve_data.js f7a68fdcb781371b. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
