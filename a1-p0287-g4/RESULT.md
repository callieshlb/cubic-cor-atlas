# A1-p0287-g4: page for the genus 4 curve (RAW)

Released RAW on 2026-12-24 under AUTO_RELEASE.md part A; the misses are stated on the page. The lines below are the builder's record from before the release.

Status: **checks that decide about release passed; not released**. Everything here is numerical and RAW: no independent verifier has seen it.

Member A1-p0287 of A1-p0287, stratum A1, tau [1, 3, 4, 5, 6, 4, 3]. x: x = x4 = position of vertex 4 (frame of A1-p0287: vertex 0 at 0, vertex 1 at 1, vertex 2 at infinity). y: y = x3 = position of vertex 3 (same frame).

Command: `python3 builder/build.py specs/A1-p0287-g4.json --h 0.06`; builder commit c26c3ace2; spec sha256 616792f023b8a856. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -6 | cover: V 34770, E 104328, F 69552, chi -6, bad edges 0, components 1, links ok True; final mesh: V 58020, E 174078, F 116052, chi -6, bad edges 0, components 1, links ok True | yes |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 67 of 67 candidates equal | yes |
| M4 | equal where given | computed {'drop': 19, 'collision': 10, 'w_meets': 23, 'total': 52}; spec {'drop': 19, 'collision': 10, 'w_meets': 23, 'total': 52} | yes |
| U1 | < 1e-9 | 8.88e-15 (double), 2.82e-40 (160 bits) | yes |
| U2 | < 1e-8 | 3.69e-13; area 37.699111843078 | yes |
| U3 | < 1e-8; < 1e-6 | residual 6.08e-36; 14 vertex cycles, error 2.08e-33 | yes |
| U4 | < 1e-8; 0; -6 | area difference -6.41e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.3921 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7936, median 3.9e-06, max 4.6e-05, over 1e-3: 0; x: n 7936, median 4.3e-06, max 1.5e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 155285, median 3.8e-06, max 6.6e-05; x: n 155285, median 4.3e-06, max 1.8e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.5e-05, 3.7e-05; max x 3.6e-05, 1.0e-04, 1.3e-04 | yes |
| C5 | <= 0.9; 0 | 0.8708; holes 0; 130 charts | yes |
| P1 | < 1e-30 | closing errors 8.89e-81, 1.07e-80, 1.37e-81, 8.4e-81, 3.98e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1804 of 1804 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1801 of 1801 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.0e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 1720347 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1996 conditioned points differ, 4 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1994 conditioned points differ, 6 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 0 of 1998 conditioned points differ, 2 unconditioned; page data read in double: 0 | yes |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1999 settled points differ (in double: 0); conditioned (G1) points left out: 0; G1 on this seed: 0 of 1999 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 0 of 1992 settled points differ (in double: 0); conditioned (G1) points left out: 2; G1 on this seed: 0 of 1994 | yes |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1993 settled points differ (in double: 0); conditioned (G1) points left out: 3; G1 on this seed: 0 of 1996 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1994; G1s: 0 of 1995; left out: 2; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1993; G1s: 0 of 1993; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 0 of 1997; G1s: 0 of 1998; left out: 1; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 2025; conditioned 0 of 2025, 0 of 2025, 0 of 2025 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 23722 | 6.9e-06 | 1.8e-04 | 8.3e-01 | 67 |
| 0.02 to 0.05 | 11611 | 6.6e-06 | 2.8e-04 | 4.7e-04 | 0 |
| 0.05 to 0.1 | 11697 | 6.9e-06 | 2.7e-04 | 6.7e-04 | 0 |
| 0.1 to 0.3 | 49285 | 6.6e-06 | 1.8e-04 | 5.8e-04 | 0 |
| 0.3 to 99 | 58772 | 6.9e-06 | 4.7e-05 | 1.2e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 1.1e-06, 6.7e-01, 1.0e+00; after the root step 1.9e-17, 6.7e-01, 1.0e+00.

G1, conditioned points that differ (all seeds): none.

## Places

Sheets 3. Punctures: drop 19, collision 10, w_meets 23, total 52. 0/0 places: 18. Cycle types over the branch candidates that are not trivial: y = 1+0i: [2, 1]; y = 0.435802+0i: [2, 1]; y = 2.83559+0i: [2, 1]; y = 0.944848+0.204141i: [2, 1]; y = 0.944848-0.204141i: [2, 1]; y = -0.17569+0.305101i: [2, 1]; y = -0.17569-0.305101i: [2, 1]; y = 0.25541+0.795827i: [2, 1]; y = 0.25541-0.795827i: [2, 1]; y = 4.33973+1.08133i: [2, 1]; y = 4.33973-1.08133i: [2, 1]; y = inf: [2, 1].

Shortest distinct translation lengths: 2.54377, 2.93970, 3.45225, 3.69491, 3.95727, 4.13119, 4.35700, 4.53470, 4.56989, 4.71857, 4.75091, 4.84730, 4.87602, 4.89757, 5.08755, 5.29092, 5.29385, 5.36287, 5.45306, 5.55172.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 1597440 | 00324ec8e078fbe7 |
| data/chart_map.png | 30534 | 88523e1e334d5ff9 |
| data/chart_meta.json | 48184 | 98c4b7b85e8bf5d3 |
| data/conformal_data.js | 38983 | 87906351d539f1d5 |
| data/curve_data.js | 9568 | df32c2f4994c1317 |

Total 1.7 MB (limit 10 MB). Seconds per stage: spec 1, cover 30, mono 3, metric 27, group 201, charts 15, page 1, browser 1564, gate 219, gate31 229, gate35 213, gate41 212, gate42 190, gate43 199, gate-dyn 59. Peak memory of one process 2.3 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-models-t3/scripts/mk_spec.py from models/A1-p0287-g4/model_xy.json (model over Q: elimination modulo 10 to 14 primes, CRT and rational reconstruction, then exact check C1 over Q). Plane model: image of the component in the coordinates (x4, x3) of the system; birational (REGISTRATION.md step 2; checks C1-C4 in models/A1-p0287-g4/). The other variables on the model: t = (2*x**3*y**3 - 2*x**3*y**2 + 2*x**3*y - 3*x**3 - 2*x**2*y**4 + 10*x**2*y**3 - 6*x**2*y**2 - 5*x**2*y - x**2 - 4*x*y**3 + 13*x*y**2 - 20*x*y + 20*x + y**3 - 4*y**2 - 12*y + 14)/(x**3 + 4*x**2*y + 4*x*y - 7*x + 2*y**2 - 7*y); x5 = (x*y**2 - 2*x*y + x + y)/(2*x*y**2 - 4*x*y + 2*x + y**2 - 2*y + 2); x6 = (18*x**3*y**3 - 26*x**3*y**2 + 20*x**3*y - 12*x**3 - 18*x**2*y**4 + 98*x**2*y**3 - 124*x**2*y**2 + 55*x**2*y - 18*x**2 - 45*x*y**2 + 76*x*y - 5*x + 9*y**3 - 40*y**2 - 5*y)/(7*x**2 - 8*x*y + 26*x + 2*y - 10) f = mu o g_t, g_t(z) = z^2*((2*t+3) - (t+2)*z)/(t*z + 1) (lemma L1 of batch_p5/A1/METHOD.md). Genus 4 from genus on file (census, raw, one session; component of genus 4 of a curve that splits); route E of this run recomputes it (genus_check.py, Riemann-Hurwitz, two primes, both projections) and Singular genus over Q. Hyperbolic member check: not applicable. No member of the class is hyperbolic, so the page shows the representative (COMMON.md rule 17). map and v6 by the arrow rows without t (formulaB2.py, critical arrows and v5 -> v4), equal to the first formula on the curve (exact)

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point -0.465141, 0.124634 of the disc, given (DISPLAY_START: next opening candidate by the rule of the wave, registered); 0 of 97 candidates admissible.

Puncture kinds: 19 honest, 0 with good reduction (none).

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 0.9994, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js d02ca74c6e358333, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 00324ec8e078fbe7, data/chart_map.png 88523e1e334d5ff9, data/chart_meta.json 98c4b7b85e8bf5d3, data/conformal_data.js 87906351d539f1d5, data/curve_data.js df32c2f4994c1317. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.
