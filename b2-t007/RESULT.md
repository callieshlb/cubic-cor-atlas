# B2-t007: page for the genus 2 curve (RAW)

## Repair of the cycle test, 2026-12-24. RAW

index.html, js/cubic_core.js and js/dynpane.js were changed (limfix2.py, atlas-torus-4, runs/2026-12-12-torus-g1/t33/limit_t007; checks in RESULT.md there). All sections below describe the page BEFORE this repair.

Blind comparison by the page checker (atlas-verify-pages edb9f06b3, runs/2026-12-22-verify-pages/L_result.md, last section; judge3, seeds 283 to 287), the same points on both versions:

| sample | clear-cut points | wrong before | wrong after | newly wrong | no exact answer | not clear-cut |
|---|---|---|---|---|---|---|
| whole area, 7500 | 4605 | 8 | 0 | 0 | 2855 | 40 |
| second sample, 2000 | 1226 | 5 | 1 | 0 | 774 | 0 |
| near punctures, 500 | 474 | 46 | 0 | 0 | 26 | 0 |
| under 0.05 from D1 in the disc, 500 | 500 | 47 | 0 | 0 | 0 | 0 |
| under 0.05 from D1 on the surface, 500 | 500 | 500 | 0 | 0 | 0 | 0 |

Limits: 4605 clear-cut points are under the 5000 of the counting rule, so this compares two versions and is not the count of the repaired page. One point is wrong on both: second sample, index 773, (-0.67343, 0.40944), undecided on the page, exact period 1, absolute multiplier 0.99999943.

Not mended: at 2 of 3 maps looked at near D1 the right-hand picture shows code 1 (no map) everywhere, the exact period is 3.

## Release of 2026-12-24 (AUTO_RELEASE.md, owner's change of 2026-12-24, part A). RAW

This folder is the page with the rule for slowly attracting cycles (slowfix.py 1612c4a95485ba05; frozen on atlas-quadfield 437366774, runs/2026-12-22-quadfield/pages_frozen/B2-t007; only index.html and js/cubic_core.js differ from the page that the tables below describe). At release only the text of the yellow box and this section were changed. Everything below this section is the record of the page before the rule; no gate was run again with it.

| point | value | source (atlas-quadfield, runs/2026-12-22-quadfield/) |
|---|---|---|
| A.1 genus | 2 = census (2, 2: two components over Q(w), this page shows one) | RESULT.md, M2 |
| A.1 punctures | 19 = 10 drop + 2 collision + 7 w_meets; second route 19 of 19 places | M4 below; RESULT.md "Second route", commit 0e1ca6209 |
| A.1 surface | 13 of 13 gates; close-up at the 19 places at most 1.3e-4 (limit 1e-3); surface test by a second session passed, its own count of the places open | below; atlas-verify-census-2 |
| A.2 load | 1280 and 1920: see the orchestrator's log of the release | CLOUD_STATUS.md |
| A.3 whole area, second session (2026-12-24, after the release) | **8 wrong of 5421** points with an exact answer (1.48 per 1000, level 1 MISSED), 3421 of 8900 without; second sample 1 of 1233, 767 of 2000 without; seeds 261, 262; all undecided on the page although a cycle attracts; colour without support 0 | atlas-verify-pages fe7d7afc0, L_result.md, x_b2-t007.log |
| A.3 near punctures, second session | **38 wrong of 465** (81.7 per 1000), 35 of 500 without an exact answer; seed 263; all undecided on the page | same |
| A.3 whole area, builder | seed 463: **6 wrong of 4140** clear-cut points (1.45 per 1000, level 1 missed), no exact answer at most 2549, not clear-cut 11, of 6700; seed 439: 2 of 4138 (14 before the rule). Newly wrong by the rule 0 | REGISTRATION.md, "Rule for slow cycles on the held page", outcome of 2; slow/even463/ |
| A.3 near punctures, builder | seed 561, 100 points at each of 19 marks, distance 1e-5 to 10^-1.5: **227 wrong of 1826** clear-cut (124.3 per 1000; 284 before the rule), all undecided on the page: D1 88, C1 71, C2 68, others 0; newly wrong 0 | REGISTRATION.md line "Rest of step 1"; slow/near561/ |
| A.3 gates | G1 seed 35: 1 of 1979; G1t seed 42: 1 of 1968 (before the rule; table below) | below |
| A.3 V2 | 1.0 in four views, before the rule; not measured with it | below |
| A.4 | latest whole-area count 1.48 per 1000 (second session), under 100 per 1000 | |

Cause at D1, seen points only: the page's test for an attracting cycle (stepD in js/cubic_core.js and js/dynpane.js) gives up when |(N, D)| at a point of the orbit is at most 1e-15; at the 100 near points of D1 this holds at 88, all 88 undecided, and fails at 12, all 12 decided (REGISTRATION.md, outcome of "Second formula at D1").

Two repairs were tried on copies and are NOT in this page: a second formula at D1 (the eight wrong points stay undecided; pages_frozen_d1, not for release) and a relative limit in the cycle test (stopped at its trap level before any page was made; lim/). The trap run (lim/TRAP_MISS.md, commit a8df3816d, read-only, RAW) says about the test that this page uses: on 100 made maps whose cycle of length 2 or 3 passes exactly through a common zero of N and D, the page gave "no answer" at 99 on the card and at 99 on the processor. Map 397: the processor's period 2 is the right period for the exact and for the rounded map (|multiplier| 0.318650 exact, 0.631063 rounded). Map 313: the card's period 4 is wrong for the exact map (period 2, multiplier 0); the card accepted a point 1.76e-10 from the common zero. Rounding the coefficients splits the common zero into two points of period n at 100 of 100 such maps (3.5e-9 to 7.5e-7 away), and one of them attracts at 82 of 100. No single cause, no proposal for the limit.

Status: **checks that decide about release passed; not released; FAILED and shown: G1 seed 35, G1t seed 42**. Everything here is numerical and RAW: no independent verifier has seen it.

Member B2-p0008 of B2-p0008, B2-p0010, stratum B2, tau [1, 2, 3, 4, 2]. x: v: position of vertex 3 (normal form f = mu(z^3): vertex 0 at 0, free critical point at infinity, vertex 1 at 1). y: u: position of vertex 2 (x and y of the record are exchanged: 3 sheets over y).

Command: `python3 builder/build.py specs/B2-t007.json --h 0.06`; builder commit 2bb11c51b; spec sha256 1bf13bbfd321703f. All walks complete. Seeds: base mesh 1, chart sample 3, check C1 11, browser points 21, spec check 5, gate 32, 31, 35 and, for release, 41, 42, 43.

| check | level | raw value | ok |
|---|---|---|---|
| M1 | closed, chi = -2 | cover: V 10949, E 32853, F 21902, chi -2, bad edges 0, components 1, links ok True; final mesh: V 25079, E 75243, F 50162, chi -2, bad edges 0, components 1, links ok True | yes |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True | yes |
| M3 | all | 17 of 17 candidates equal | yes |
| M4 | equal where given | computed {'drop': 10, 'collision': 2, 'w_meets': 7, 'total': 19}; spec gives none | yes |
| U1 | < 1e-9 | 4.44e-15 (double), 3.12e-40 (160 bits) | yes |
| U2 | < 1e-8 | -3.20e-14; area 12.566370614359 | yes |
| U3 | < 1e-8; < 1e-6 | residual 5.15e-37; 4 vertex cycles, error 9.86e-37 | yes |
| U4 | < 1e-8; 0; -2 | area difference 1.42e-14; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.0555 | yes |
| C1 | none; none; medians < 1e-4 | y: n 7751, median 4.7e-06, max 9.3e-05, over 1e-3: 0; x: n 7751, median 5.4e-06, max 1.8e-04, over 2e-3: 0 | yes |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 64659, median 4.8e-06, max 1.2e-04; x: n 64659, median 5.4e-06, max 2.4e-04 | yes |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.3e-05, 1.8e-05, 3.7e-05; max x 2.5e-05, 5.6e-05, 1.2e-04 | yes |
| C5 | <= 0.9; 0 | 0.8452; holes 0; 33 charts | yes |
| P1 | < 1e-30 | closing errors 4.4e-82, 1.5e-81, 1.04e-81, 1.31e-81, 3.24e-81; failures none; hyperbolic member: not applicable: no member of the class is hyperbolic | yes |
| V1 | 0 | errors: 1280 x 800 0, 1920 x 1080 0; 390 x 844: dropped by the owner | yes |
| V2 | >= 0.9 each | agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000 | yes |
| V2s start view | raw, no level | 1787 of 1787 stable cells agree (1804 cells) | yes |
| V2s off centre | raw, no level | 1789 of 1789 stable cells agree (1804 cells) | yes |
| CC | raw; repair list if over 1e-4 on more than 1 % of the cells | stored marked points: no captured marked cycle; cycle used for captures: no captured marked cycle | yes |
| V3 | < 1e-12 | largest relative F 1.5e-16 over 200 of 200 points; 0 points without a certain root step | yes |
| V4 | <= 1e-9; all | largest difference 1.1e-15; same chart 200 of 200 | yes |
| D1 | <= 10e6 | 451933 bytes | yes |
| G1 | 0 (seed 32) | 0 of 1982 conditioned points differ, 18 unconditioned; page data read in double: 0 | yes |
| G1 seed 31 | 0 (seed 31) | 0 of 1978 conditioned points differ, 22 unconditioned; page data read in double: 0 | yes |
| G1 seed 35 | 0 (seed 35) | 1 of 1979 conditioned points differ, 21 unconditioned; page data read in double: 1 | **NO** |
| G1t seed 41 | 0; decides about release (Amendment 7, post hoc) | 0 of 1979 settled points differ (in double: 0); conditioned (G1) points left out: 9; G1 on this seed: 0 of 1988 | yes |
| G1t seed 42 | 0; decides about release (Amendment 7, post hoc) | 1 of 1968 settled points differ (in double: 1); conditioned (G1) points left out: 12; G1 on this seed: 1 of 1980 | **NO** |
| G1t seed 43 | 0; decides about release (Amendment 7, post hoc) | 0 of 1969 settled points differ (in double: 0); conditioned (G1) points left out: 11; G1 on this seed: 0 of 1980 | yes |
| G1t, G1s seed 32 | raw, no level | G1t: 0 of 1978; G1s: 0 of 1978; left out: 4; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 31 | raw, no level | G1t: 0 of 1963; G1s: 0 of 1963; left out: 15; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| G1t, G1s seed 35 | raw, no level | G1t: 1 of 1970; G1s: 1 of 1972; left out: 9; conditioned points where a change of 1e-14 changes the reference: 0 | yes |
| GD | raw, no level | dynamical pane against the exact map, seeds 41, 42, 43: settled points that differ 0 of 2025, 0 of 2025, 0 of 556; conditioned 0 of 2025, 0 of 2025, 0 of 556 | yes |
| HP | all; G1t at most 1 in 1000 over its three seeds (Amendment 13) | 2 of 2 points that differ in G1 or G1t explained by error growth (hp_bad.py); G1t: 1 of 5916, G1: 1 of 5939 | yes |

## C4 (raw table, no level): map coefficients and marked points at mesh vertices, page arithmetic against exact values

| distance to a special place | n | median | 99 % | max | over 1e-2 |
|---|---|---|---|---|---|
| 0 to 0.02 | 5743 | 4.9e-06 | 3.4e-05 | 7.6e-05 | 0 |
| 0.02 to 0.05 | 4041 | 5.1e-06 | 4.1e-05 | 6.3e-05 | 0 |
| 0.05 to 0.1 | 5669 | 7.0e-06 | 5.9e-05 | 1.4e-04 | 0 |
| 0.1 to 0.3 | 27638 | 7.6e-06 | 1.4e-04 | 3.6e-04 | 0 |
| 0.3 to 99 | 21511 | 7.7e-06 | 7.7e-05 | 2.4e-04 | 0 |

R1, relative residual of F in 420 bits at the point used (median, 99 %, max): stored point 6.0e-06, 1.1e-02, 1.0e+00; after the root step 3.1e-17, 1.7e-16, 8.3e-01.

G1, conditioned points that differ (all seeds): vertex 4363 chart 1 settled 1 fails () exact 4 GPU 0 CPU 0 time 600 smallest gap nan; vertex 4364 chart 1 settled 1 fails () exact 4 GPU 0 CPU 0 time 600 smallest gap nan.

## Places

Sheets 3. Punctures: drop 10, collision 2, w_meets 7, total 19. 0/0 places: 4. Cycle types over the branch candidates that are not trivial: y = 0+0i: [3]; y = 1.71312+0.0343094i: [2, 1]; y = 1.51567+0.230412i: [2, 1]; y = -0.565335-0.44263i: [2, 1]; y = 0.319158-0.90656i: [2, 1]; y = -0.343075+1.26573i: [2, 1]; y = -0.5+0.866025i: [2, 1].

Shortest distinct translation lengths: 2.68775, 2.80746, 2.83478, 2.90299, 3.00274, 3.02429, 3.06119, 3.12142, 3.20815, 3.40968, 3.61639, 3.83211, 3.93693, 4.14385, 4.46412, 4.66002, 4.87926, 4.91979, 5.14557, 5.15110.

## Data files and cost

| file | bytes | sha256 |
|---|---|---|
| data/chart_grids.bin | 405504 | 85b9841ddbd5fb3a |
| data/chart_map.png | 16390 | 9288e990602cf119 |
| data/chart_meta.json | 13481 | 08a7acf41b6aa2bd |
| data/conformal_data.js | 15383 | ae522bb3ed676597 |
| data/curve_data.js | 1175 | 1081af3c8cdb38f0 |

Total 0.5 MB (limit 10 MB). Seconds per stage: spec 1, cover 11, mono 1, metric 28, group 13, charts 6, page 1, browser 1195, gate 193, gate31 193, gate35 184, gate41 151, gate42 150, gate43 140, gate-dyn 56. Peak memory of one process 2.0 GB.

Notes from the spec: RAW. Written by runs/2026-12-22-quadfield/specs/make_specs.py. No member of the class is hyperbolic (the cycle 2, 3, 4 has no critical point): the representative is shown. The other component of B2-p0008 is the complex conjugate of this one (see `component`).

## Display patch (Amendment 14; map, orbit, charts and gates unchanged)

Starting map: point 0.000000, 0.604368 of the disc, score 0.0000, 1 visible regions; 44 of 97 candidates admissible.

Puncture kinds: no data on kinds: marks left undecided.

Old page against patched page, pixels that differ: parameter picture 0 of 535744, polygon picture 0 of 399424.

V1 on the patched page: 0 errors. V2: with the new starting map: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000; before: agreement: disc start 1.0000, disc off centre 1.0000, dynamical plane start 1.0000, off centre 1.0000.

Unchanged byte for byte: js/LICENSE-fractalstream 428588a90f3cecaf, js/cubic_core.js 538b97c38431813a, js/curve_core.js 6daa87c335af76b6, js/df64.js 269fdfac130140b4, js/dynpane.js a9d55297f4ef3ce4, data/chart_grids.bin 85b9841ddbd5fb3a, data/chart_map.png 9288e990602cf119, data/chart_meta.json 08a7acf41b6aa2bd, data/conformal_data.js ae522bb3ed676597, data/curve_data.js 1081af3c8cdb38f0. index.html: only the listed edits (script tag, start of the page, plain labels, yellow box) differ, shader text identical (checked); new file data/display.js.

## Opening map changed on 2026-12-23
The first opening map (disc point 0.122496 - 0.122496 i) FAILED V2 in the dynamical plane: 1606 of 2304 cells. There every point is attracted to a fixed point of multiplier modulus 0.988 and needs 640 to 992 steps; the picture stops at 500. The graphics card already gave the colour of the fixed point at 698 cells where the processor was undecided.
New rule for a curve without a marked cycle that contains a critical point (REGISTRATION.md, 2026-12-23): one single colour, not undecided, marked points as far apart as possible. V2 with the new map (0, 0.6044): 1, 1, 1, 1.
