# A1-t030: page for the genus 4 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Surface gates, 13 of 13 pass (M: mesh, monodromy, places; U: uniformization; C: charts; P1: periods):

| check | level | raw value |
|---|---|---|
| M1 | closed, chi = -6 | cover: V 35314, E 105960, F 70640, chi -6, bad edges 0, components 1, links ok True; final mesh: V 69662, E 209004, F 139336, chi -6, bad edges 0, components 1, links ok True |
| M2 | = 4; true; true | genus by Riemann-Hurwitz 4.0 (builder), 4.0 (separate code); transitive True; product of loops = loop at infinity True |
| M3 | all | 50 of 50 candidates equal |
| M4 | equal where given | computed {'drop': 17, 'collision': 6, 'w_meets': 23, 'total': 46}; spec {'drop': 17, 'collision': 6, 'w_meets': 23, 'total': 46} |
| U1 | < 1e-9 | 1.33e-14 (double), 3.69e-40 (160 bits) |
| U2 | < 1e-8 | -1.71e-13; area 37.699111843077 |
| U3 | < 1e-8; < 1e-6 | residual 3.57e-36; 13 vertex cycles, error 5.31e-35 |
| U4 | < 1e-8; 0; -6 | area difference 3.00e-12; 42 faces, 0 without partner; V - E + F = -6; circumradius 3.3534 |
| C1 | none; none; medians < 1e-4 | y: n 7812, median 3.7e-06, max 4.5e-05, over 1e-3: 0; x: n 7812, median 4.2e-06, max 5.4e-04, over 2e-3: 0 |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 180827, median 3.8e-06, max 8.5e-05; x: n 180827, median 4.2e-06, max 7.0e-04 |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.2e-05, 1.6e-05, 3.6e-05; max x 6.0e-04, 7.0e-04, 2.8e-04 |
| C5 | <= 0.9; 0 | 0.8919; holes 0; 146 charts |
| P1 | < 1e-30 | closing errors 2.06e-81, 4.5e-80, 8.69e-81, 7.72e-81, 1.34e-80; failures none; hyperbolic member: yes |

Display gates: V2 0.9185, 0.8725, 0.9978, 0.9761 (level 0.90: FAILED in one view). G1 24 of 4443 (level 0: FAILED). G1t 1 of 4352 (1 of 1419, 0 of 1455, 0 of 1478; level 0: FAILED). The one point is wrong on the page, in double precision too; the cause is not known. Dynamical planes, settled points that differ: 0 of 2617 (only 248, 365 and 2004 of 2025 points per map were settled).

## Counts of this version (24 December 2026)

Second session, blind, new points (judge2 at 466445746, seeds 61240811 to 61240813; 7500, 2000 and 500 points):

| sample | wrong / answered | per 1000 | no exact answer | not clear-cut |
|---|---|---|---|---|
| whole area (level 1 per 1000) | 5 / 5777 | 0.87, met | 43 | 1680 |
| second sample | 23 / 1686 | 13.64 | 6 | 308 |
| near punctures | 46 / 329 | 139.82 | 98 | 73 |

Whole area: 3 wrong phase of the marked 3-cycle, 2 undecided. Second sample: 23 wrong phase; the page's double precision is right at all 23. Near, by nearest puncture: D7 16 (colour, no exact answer), D6 10 (undecided, a fixed point attracts), D1 8 (7 shown as captured, 1 undecided, a fixed point attracts), D5 6 (undecided, a fixed point attracts), D2 5 (shown as captured, a fixed point attracts), D4 1 (wrong phase). Source: atlas-mesh-1 16e97416b, runs/2026-12-22-mesh-1/result.md, section A1-t030.

Session that built the page, earlier, other points: whole area 9 of 5215 (1.7 per 1000; the level is missed). Second sample 36 of 1706 wrong, near punctures (1e-5 to 10^-1.5) 44 of 353. V2 0.9185, 0.8725, 0.9978, 0.9761 (level 0.90: FAILED in one view); on clear-cut cells 0.9973, 0.9992 (left pictures), 1.0000, 0.9998 (dynamical planes); level 0.999: FAILED in one view. Close-up 1.7e-4 at 46 places. Surface read as drawn at one critical point by the pages lead: right; the whole surface as drawn: still to come. Source: atlas-hyp-batch-p4-2 07a0ed9ee, runs/2026-12-22-hyp-batch-r/result.md:261-298; lc/c3_A1-t030.log; whole4/logs_A1-t030.*.
