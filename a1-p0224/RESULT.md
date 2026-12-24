# A1-p0224: page for the genus 15 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released; FAILED and shown: G1, G1 seed 31, G1 seed 35, G1t seed 43**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0224 of A1-p0224, stratum A1, tau [0, 3, 4, 3, 5, 6, 0]. x: position of vertex 3 (frame of A1-p0224: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: position of vertex 4 (same frame).

Commands: page/surface/A1-p0224.COMMANDS.md (surface), then page.py, common_rules.py, model.py, page_direct.py ... browser, gate.py, gate_dyn.py, report.write, one by one (runs/2026-12-23-high-genus-1, REGISTRATION.md, Addenda 20 to 26); build.py was not used; builder commit 87e037f32; spec sha256 d04b6b8693d2e473. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -28 | cover: V 134332, E 403080, F 268720, chi -28, bad edges 0, components 1, links ok True; final mesh: V 231495, E 694569, F 463046, chi -28, bad edges 0, components 1, links ok True | yes |
| M2 | = 15; true; true | genus by Riemann-Hurwitz 15.0 (builder), 15.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 112 of 112 candidates equal | yes |
| M4 | equal where given | computed {'drop': 32, 'collision': 13, 'w_meets': 47, 'total': 92}; spec gives none | yes |
| U1 | < 1e-9 | 9.77e-15 (double), 1.44e-39 (160 bits) | yes |
| U2 | < 1e-8 | 1.99e-13; area 175.929188601029 | yes |
| U3 | < 1e-8; < 1e-6 | residual 9.89e-34; 58 vertex cycles, error 8.02e-29 | yes |
| U4 | < 1e-8; 0; -28 | area difference 0.00e+00; 174 faces, 0 without partner; V - E + F = -28; circumradius 5.1526 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7937, median 3.6e-06, max 2.3e-05, over 1e-3: 0; x: n 7937, median 3.8e-06, max 1.6e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 611473, median 3.6e-06, max 5.9e-05; x: n 611473, median 3.9e-06, max 2.9e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.4e-05, 1.6e-05, 3.3e-05; max x 6.1e-05, 1.1e-04, 2.0e-04 | yes |
| C5 | <= 0.9; 0 | 0.8911; holes 0; 316 charts | yes |
| P1 | < 1e-30 | closing errors 4.83e-81, 2.85e-78, 2.24e-79, 2.62e-78, 6.78e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 0.9983, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1798 of 1799 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1798 of 1798 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 %; cycle used for captures: max 0.0e+00, over 1e-4: 0.00 %, over 1e-3: 0.00 % | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 7.5e-16; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 4231863 bytes | yes |
| G1 | 0 (seed 32) | 2 of 1975 conditioned points differ, 25 unconditioned; page data read in double: 0 | **NO** |
| G1 seed 31 | 0 (seed 31) | 2 of 1973 conditioned points differ, 27 unconditioned; page data read in double: 3 | **NO** |
| G1 seed 35 | 0 (seed 35) | 3 of 1963 conditioned points differ, 37 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1958 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 0 of 1972 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1954 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 3 of 1968 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 1 of 1953 settled points differ (in double: 0); conditioned (G1) points left out: 14; G1 on this seed: 4 of 1967 | **NO** |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1964; G1s: 0 of 1964; left out: 11; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1952; G1s: 0 of 1952; left out: 21; conditioned points where a change of 1e-14 changes the reference: 10 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1947; G1s: 0 of 1947; left out: 16; conditioned points where a change of 1e-14 changes the reference: 7 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 8 of 8 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 1 of 5865, G1: 7 of 5911 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 33805 | 6.7e-06 | 8.9e-01 | 1.0e+00 | 1806 |
| 0.02 to 0.05 | 27794 | 7.1e-06 | 8.9e-01 | 1.0e+00 | 1897 |
| 0.05 to 0.1 | 22792 | 7.7e-06 | 8.9e-01 | 1.0e+00 | 1340 |
| 0.1 to 0.3 | 113427 | 6.2e-06 | 1.6e-03 | 9.9e-01 | 902 |
| 0.3 to 99 | 413322 | 5.6e-06 | 4.2e-05 | 2.9e-03 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.5e-08, 2.2e-05, 2.9e-04; after the root step 1.3e-17, 1.2e-16, 2.4e-16.

G1, conditioned points that differ (all seeds): vertex 96104 chart 157 settled 0 fails (iii, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 128209 chart 63 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 268 smallest gap 1.0e+00; vertex 41983 chart 211 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 15367 chart 221 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 296 smallest gap 1.0e+00; vertex 227492 chart 286 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 309 smallest gap 1.0e+00; vertex 22350 chart 221 settled 0 fails (iii, v) exact 0 GPU 32 CPU 32 time 600 smallest gap 1.0e+00; vertex 32909 chart 74 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 109753 chart 10 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15574 chart 315 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 15574 chart 315 settled 0 fails (iii, iv, v) exact 0 GPU 32 CPU 0 time 600 smallest gap 1.0e+00; vertex 30159 chart 74 settled 1 fails () exact 32 GPU 0 CPU 32 time 381 smallest gap 1.0e+00; vertex 26621 chart 156 settled 0 fails (iii) exact 32 GPU 0 CPU 32 time 225 smallest gap 1.0e+00; vertex 26495 chart 211 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 32 time 262 smallest gap 1.0e+00; vertex 20797 chart 185 settled 0 fails (iii, iv) exact 32 GPU 0 CPU 0 time 110 smallest gap 1.0e+00.

## Places

Sheets 8. Punctures: drop 32, collision 13, w_meets 47, total 92. 0/0 places: 17. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3, 2, 2, 1]; y = -0.605425+0i: [2, 1, 1, 1, 1, 1, 1]; y = -0.0296291+0i: [2, 1, 1, 1, 1, 1, 1]; y = 0.585854+0.0328964i: [2, 1, 1, 1, 1, 1, 1]; y = 0.585854-0.0328964i: [2, 1, 1, 1, 1, 1, 1]; y = 0.65357+0.0444696i: [2, 1, 1, 1, 1, 1, 1]; y = 0.65357-0.0444696i: [2, 1, 1, 1, 1, 1, 1]; y = 0.839269+0.0857859i: [2, 1, 1, 1, 1, 1, 1]; y = 0.839269-0.0857859i: [2, 1, 1, 1, 1, 1, 1]; y = -0.882329+0.110877i: [2, 1, 1, 1, 1, 1, 1]; y = -0.882329-0.110877i: [2, 1, 1, 1, 1, 1, 1]; y = 1.21451+0.401015i: [2, 1, 1, 1, 1, 1, 1]; y = 1.21451-0.401015i: [2, 1, 1, 1, 1, 1, 1]; y = 1.18034+0.482581i: [2, 1, 1, 1, 1, 1, 1]; y = 1.18034-0.482581i: [2, 1, 1, 1, 1, 1, 1]; y = -0.974539+0.53906i: [2, 1, 1, 1, 1, 1, 1]; y = -0.974539-0.53906i: [2, 1, 1, 1, 1, 1, 1]; y = 0.88252+0.539891i: [2, 1, 1, 1, 1, 1, 1]; y = 0.88252-0.539891i: [2, 1, 1, 1, 1, 1, 1]; y = 1.2933+0.855589i: [2, 1, 1, 1, 1, 1, 1]; y = 1.2933-0.855589i: [2, 1, 1, 1, 1, 1, 1]; y = 0.689631+1.02583i: [2, 1, 1, 1, 1, 1, 1]; y = 0.689631-1.02583i: [2, 1, 1, 1, 1, 1, 1]; y = 4.04469+1.09099i: [2, 1, 1, 1, 1, 1, 1]; y = 4.04469-1.09099i: [2, 1, 1, 1, 1, 1, 1]; y = 0.605462+1.11014i: [2, 1, 1, 1, 1, 1, 1]; y = 0.605462-1.11014i: [2, 1, 1, 1, 1, 1, 1]; y = -0.400407+1.15838i: [2, 1, 1, 1, 1, 1, 1]; y = -0.400407-1.15838i: [2, 1, 1, 1, 1, 1, 1]; y = 0.858079+1.23927i: [2, 1, 1, 1, 1, 1, 1]; y = 0.858079-1.23927i: [2, 1, 1, 1, 1, 1, 1]; y = 0.115375+1.56278i: [2, 1, 1, 1, 1, 1, 1]; y = 0.115375-1.56278i: [2, 1, 1, 1, 1, 1, 1]; y = -0.0518375+1.62587i: [2, 1, 1, 1, 1, 1, 1]; y = -0.0518375-1.62587i: [2, 1, 1, 1, 1, 1, 1]; y = 1.43256+4.3819i: [2, 1, 1, 1, 1, 1, 1]; y = 1.43256-4.3819i: [2, 1, 1, 1, 1, 1, 1]; y = 1+0i: [2, 2, 1, 1, 1, 1]; y = inf: [3, 1, 1, 1, 1, 1].

Shortest distinct translation lengths: 3.48995, 3.89736, 4.11059, 4.24594, 4.44508, 4.45778, 4.66691, 4.77100, 5.16765, 5.25800, 5.27745, 5.33011, 5.45645, 5.59595, 5.70471, 5.89429.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 3883008 | bae8a92f6d7e4c54 |
| data/chart_map.png | 104243 | 9ca668b285a48330 |
| data/chart_meta.json | 131487 | 61c65c5860111193 |
| data/conformal_data.js | 108499 | c286ffd8731909ac |
| data/curve_data.js | 89941 | 090dafbcd2010d86 |

Total 4.3 MB (limit 10 MB). Seconds per stage: spec 1, browser 361. Peak memory of one process 0.5 GB.

Notes from the spec: RAW. Written by runs/2026-12-23-high-genus-1/specgen/make_spec.py. x = x3, y = x4 of the source record.

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.167332, 0.044837 of the disc, the opening map chosen before V2 (START), display_pick.js not run.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 0.9983, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 0.9983, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin bae8a92f6d7e4c54, data/chart_map.png 9ca668b285a48330, data/chart_meta.json 61c65c5860111193, data/conformal_data.js c286ffd8731909ac, data/curve_data.js 090dafbcd2010d86. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
