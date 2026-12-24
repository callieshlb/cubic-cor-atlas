# A1-t027: page for the genus 2 curve (RAW)

Status: **released as RAW with stated misses (rule of 2026-12-24); the table below is as measured**. Everything here is numerical and RAW, not a theorem.

Surface gates, 13 of 13 pass (M: mesh, monodromy, places; U: uniformization; C: charts; P1: periods):

| check | level | raw value |
|---|---|---|
| M1 | closed, chi = -2 | cover: V 27082, E 81252, F 54168, chi -2, bad edges 0, components 1, links ok True; final mesh: V 43187, E 129567, F 86378, chi -2, bad edges 0, components 1, links ok True |
| M2 | = 2; true; true | genus by Riemann-Hurwitz 2.0 (builder), 2.0 (separate code); transitive True; product of loops = loop at infinity True |
| M3 | all | 39 of 39 candidates equal |
| M4 | equal where given | computed {'drop': 17, 'collision': 5, 'w_meets': 16, 'total': 38}; spec {'drop': 17, 'collision': 5, 'w_meets': 16, 'total': 38} |
| U1 | < 1e-9 | 7.11e-15 (double), 1.15e-39 (160 bits) |
| U2 | < 1e-8 | 7.28e-14; area 12.566370614359 |
| U3 | < 1e-8; < 1e-6 | residual 3.18e-36; 6 vertex cycles, error 2.23e-35 |
| U4 | < 1e-8; 0; -2 | area difference -1.60e-12; 18 faces, 0 without partner; V - E + F = -2; circumradius 2.1080 |
| C1 | none; none; medians < 1e-4 | y: n 7465, median 4.3e-06, max 1.3e-04, over 1e-3: 0; x: n 7465, median 4.7e-06, max 3.7e-04, over 2e-3: 0 |
| C2 | max y <= 2e-3, x <= 5e-3 | y: n 109002, median 4.2e-06, max 1.5e-04; x: n 109002, median 4.7e-06, max 3.8e-04 |
| C3 | levels of C2 | rings 0-0.02, 0.02-0.05, 0.05-0.1: max y 2.1e-05, 4.4e-05, 9.2e-05; max x 2.5e-04, 3.8e-04, 3.8e-04 |
| C5 | <= 0.9; 0 | 0.8641; holes 0; 76 charts |
| P1 | < 1e-30 | closing errors 7.21e-81, 1.7e-81, 3.61e-81, 1.21e-80, 8.78e-82; failures none; hyperbolic member: yes |

Display gates: V2 0.8731, 0.8914, 0.7478, 0.6845 (level 0.90: FAILED in all four views). G1 41 of 4434 (level 0: FAILED). G1t 1 of 4298 (0 of 1461, 1 of 1412, 0 of 1425; level 0: FAILED). At this one point the page is right: the test stops at step 600, the exact capture comes at step 908. Dynamical planes, settled points that differ: 0 of 4843.

## Counts of this version (24 December 2026)

Whole area In the count of the left picture 36 of 4715 clear-cut points (7.6 per 1000) have a wrong colour. The level of 1 per 1000 is missed, and the count has fewer than the 5000 clear-cut points the rule asks for. Counted by the session that built the page, not yet by a second one.. Second sample 40 of 1605 wrong, near punctures (1e-5 to 10^-1.5) 79 of 423. V2 0.8731, 0.8914, 0.7478, 0.6845 (level 0.90: FAILED in all four views); on clear-cut cells 0.9881, 0.9939 (left pictures), 0.9608, 0.9402 (dynamical planes); level 0.999: FAILED in all four views. Close-up 1.2e-4 at 38 places. Not had: count by a second session. Source: atlas-hyp-batch-p4-2 07a0ed9ee, runs/2026-12-22-hyp-batch-r/result.md:300-320; lc/c3_A1-t027.log; whole4/logs_A1-t027.*.
