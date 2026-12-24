# A1-t042, genus 8: tests of this page (RAW)

Portrait A1-p0121; the same curve as A1-p0128 and A1-p0129. Program: index.html (script parts 09daf5f280806f64), js/cubic_core.js 538b97c38431813a, js/fix_double.js 489da461a9cfd9c6.

| test | result | level | source |
|---|---|---|---|
| surface gates M1 to M4, U1 to U4, C1 to C3, C5, P1 | 13 of 13 | all | atlas-verify-census, runs/2026-12-23-pages-a1t042/logs/gates_A1-t042.txt |
| surface test by a second session | pass; genus 8, chordal error at most 1.2e-5, 40 of 40 marks | pass | atlas-mesh-5 fe5e3859c, runs/2026-12-23-verify-surfaces/result.md |
| close-up at 52 special places | largest 1.0e-4 | 1e-3 | logs/closeup2_A1-t042.txt |
| all 105671 mesh vertices | 0 over 1e-3, largest 1.3e-4 | 1e-3 | logs/whole_step2_A1-t042.txt |
| **count, whole curve (seed 261)** | **46 of 5277 wrong, 8.72 per 1000**; no exact answer 2218, not clear-cut 5 | 1 per 1000: **MISSED** | atlas-merge-pages e333ebdb6, blind_count/A1-t042_count |
| count, second sample (seed 262) | 20 of 1452; no exact answer 548 | none | same |
| **close to the punctures (seed 263)** | **78 of 272**; no exact answer 228 | warning over 1 per 1000 | same |
| G1 seeds 101, 102, 103 | 0 of 1997, 0 of 1997, **1 of 1992** | 0: seed 103 **FAILED** | atlas-verify-census 5a5d98160, logs/gate_double_*.txt |
| G1t seeds 111, 112, 113 | all clear-cut points 0 of 1998, **1 of 1994**, 0 of 1991; settled points 0 of 1998, 0 of 1993, 0 of 1990 | 0: seed 112 **FAILED** at all clear-cut points | same |
| GD, dynamical planes of 3 maps | 0 of 6075 | 0 | logs/gate_dyn_double.txt |
| V1, V3, V4 | pass | | logs/vcheck_double.json |
| V2 (four views) | 1.0000, 0.9994, 1.0000, 0.9983 | 0.90 | same |
| CC | no marked cycle that can capture | | same |
| right-hand picture over many maps | not tested | | |
| real graphics card, picture time on an ordinary computer | not tested; in the test browser the finished picture takes at most 1.256 times as long as without js/fix_double.js | | runs/2026-12-21-hyp-pages/REGISTRATION.md, Amendment 66 |

The wrong points: all 66 of the two whole-curve samples are shown as undecided; the exact answer is an attracting fixed point with multiplier 0.999907 to 0.999999998 in modulus. The page accepts a cycle only below 0.9999. 60 of the 66 lie around D1. Close to the punctures: 44 undecided, 2 degenerate, 31 period 2 instead of a fixed point, 1 a colour without an exact answer.
The two failing mesh points: seed 103, vertex 40062, page period 1, exact undecided; seed 112, vertex 4597, page period 24, exact undecided. Cause not looked up.
Marks: 20 D (18 punctures, 2 with potential good reduction: D1, D2; found modulo two primes), 6 C, 14 W.
A repair of the slow fixed points is being tested on a copy (Amendment 70).
