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

## Spot and count by a second session (24 December 2026, text only; picture and data unchanged)
Spot (pages lead's reading, atlas-pages-lead checks/as_drawn/spot_read_t024_t030_t031.txt; finder base_points.py of atlas-verify-census-2 4088e6fe3): chart 94 (second formula; chart 63 beside it has the same fault) is wrong in a tiny disc around the point 0.0281134 + 0.9267000i of the disk (chart-map pixel 75, 1052), where its formula is 0/0. As drawn, against the ordinary chart 24 that holds the point: up to 0.86 within 0.003; right (8.6e-06) from 0.01 on. Text: in a disc of radius 0.01 on the surface the map is wrong; the picture there means nothing. Its radius in the disk at the start view is 7.0e-4 (hyperbolic radius 0.01, |s| 0.927), that is 0.12 pixel at 1280 x 800 and 0.24 pixel at 1920 x 1080 (disk radius 170.88 and 339.84 pixels, logs/rpx.txt of runs/2026-12-24-text-spots).
Count by a session that did not build the page (atlas-merge-pages, amendment 36, blind_count/A1-t024_count/, e9a8b5e57, 0d6b52164; judge3 of atlas-verify-pages 8792205c4):
| sample | answered | wrong | per 1000 |
|---|---|---|---|
| whole area, 7500 | 5938 | 35 | 5.89 (30 the other point of the marked 2-cycle, 4 undecided, 1 false capture) |
| second sample, 2000 | 1770 | 43 | 24.29 |
| near punctures, 500 | 431 | 91 | 211.14 (36 false capture, 48 undecided although a fixed point attracts, 6 wrong place, 1 other) |

## Spot repair (2026-12-24)
Charts 94 and 63 each have an alt disc of radius 0.02 (u -0.166262+0.014094i and -0.023509+0.174608i), copies 108 and 109 holding chart 24's values at the cell corners read inside (runs/2026-12-24-spot-repairs, atlas-verify-census). At the spot (0.0281134+0.9267000i): within 2.8e-6 of a Cauchy value from two rings (0.02, 0.03), seeds 12401 and 12403; the pages lead: 5.3e-6 (live 1.0). On the curve to 7.5e-13 out to 0.05. Outside the spot 1000 of 1000 colour codes unchanged. base_points.py: no 0/0 point displayed over 1e-3. No first-formula base page for charts 7 and 63 was available, so that witness was not used. whole.py was not run (the change lies inside two discs and 1000 codes are equal). Remaining: within 2e-5 of C2 and D16 the numbers cancel. Colour counts above: made before the repair.
