# A1-t024: page for the genus 5 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Surface gates, 13 of 13 pass (M: mesh, monodromy, places; U: uniformization; C: charts; P1: periods):

| check | level | raw value |
|---|---|---|
| M1 | closed, chi = -8 | cover: V 31492, E 94500, F 63000, chi -8, bad edges 0, components 1, links ok True; final mesh: V 67059, E 201201, F 134134, chi -8, bad edges 0, components 1, links ok True |
| M2 | = 5; true; true | genus by Riemann-Hurwitz 5.0 (builder), 5.0 (separate code); transitive True; product of loops = loop at infinity True |
| M3 | all | 42 of 42 candidates equal |
| M4 | equal where given | computed {'drop': 17, 'collision': 2, 'w_meets': 19, 'total': 38}; spec {'drop': 17, 'collision': 2, 'w_meets': 19, 'total': 38} |
| U1 | < 1e-9 | 2.22e-14 (double), 1.92e-40 (160 bits) |
| U2 | < 1e-8 | 1.85e-13; area 50.265482457437 |
| U3 | < 1e-8; < 1e-6 | residual 6.77e-36; 16 vertex cycles, error 4.09e-34 |
| U4 | < 1e-8; 0; -8 | area difference -5.26e-13; 54 faces, 0 without partner; V - E + F = -8; circumradius 3.7881 |
| C1 | none; none; medians < 1e-4 | y: n 8408, median 4.0e-06, max 6.6e-05, over 1e-3: 0; x: n 8408, median 4.5e-06, max 1.9e-04, over 2e-3: 0 |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 188251, median 4.0e-06, max 6.9e-05; x: n 188251, median 4.5e-06, max 2.3e-04 |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 1.1e-05, 2.7e-05, 4.6e-05; max x 8.5e-05, 1.1e-04, 1.8e-04 |
| C5 | <= 0.9; 0 | 0.8484; holes 0; 107 charts |
| P1 | < 1e-30 | closing errors 1.11e-80, 3.68e-81, 7.25e-80, 1.24e-80, 2.76e-80; failures none; hyperbolic member: yes |

Display gates: V2 0.9279, 0.8919, 0.9679, 0.8954 (level 0.90: FAILED in two views). G1 35 of 4832 (14 of 1606, 18 of 1616, 3 of 1610; level 0: FAILED). G1t 37 of 4793 (11 of 1568, 10 of 1606, 16 of 1619; level 0: FAILED). Of the 67 differing points of both gates looked up exactly, the page is right at 15, wrong at 50, and 2 are late captures; 11 of the 50 are clear-cut. Dynamical planes, settled points that differ: 0 of 4602.

## Counts of this version (24 December 2026)

Whole area In the count of the left picture 29 of 5214 clear-cut points (5.6 per 1000) have a wrong colour. The level of 1 per 1000 is missed. Counted by the session that built the page, not yet by a second one.. Second sample 31 of 1777 wrong, near punctures (1e-5 to 10^-1.5) 92 of 419. V2 0.9279, 0.8919, 0.9679, 0.8954 (level 0.90: FAILED in two views); not measured on clear-cut cells. Close-up 1.8e-4 at 152 places. Not had: V2 on clear-cut cells; count by a second session. Source: atlas-torus-3 f7957c13a, runs/2026-12-22-pages-t3/REGISTRATION.md, Amendments 7 to 12; tmp/lc_A1-t024_x.log; tmp/c_gates_A1-t024.log.
