/* Precision notes of curve.html, per class (df64 registration, Amendments 17 and 18 (cubic)). Each note has its own text; all notes of a class are
 * shown, in this order, below the pictures.
 * To remove a note, delete its line; a class without notes, or an empty list, shows nothing.
 * Note "deep-zoom" (Amendment 19): a deep view of this class failed gate P-2X; shown in both arithmetics.
 * Note "f32-start-view": cycle closure error above 1e-4 at more than 1 % of the 48 x 48 start-view grid; share = that percentage. */
(function () {
  var F32 = "In single precision, rounding can draw some captured points grey in parts of the starting view.";
  var DEEP = "At deep zoom, some colours on this map can be wrong.";
  var SCAN = "runs/2026-12-13-df64/item2/scan_c22917aa.txt";
  window.PRECISION_NOTES = [
    { "class": "c15", notes: [
      { id: "f32-start-view", text: F32, share: 4.2, source: SCAN },
      { id: "deep-zoom", text: DEEP, source: "runs/2026-12-13-df64/item2/P2X.log" },
      { id: "disc", text: "The grey spot around t = \u22122 is wrong: rounding spoils the formula there; the exact map gives green.", source: "runs/2026-12-22-c15-disc/result.md" }
    ] },
    { "class": "p5-A2-p0044", notes: [
      { id: "f32-start-view", text: F32, share: 3.4, source: SCAN },
      { id: "deep-zoom", text: DEEP, source: "runs/2026-12-13-df64/item2/P2X.log" }
    ] },
    { "class": "c19", notes: [
      { id: "f32-start-view", text: F32, share: 2.8, source: SCAN }
    ] },
    { "class": "m4-B1-p0017", notes: [
      { id: "f32-start-view", text: F32, share: 2.4, source: SCAN }
    ] },
    { "class": "p5-A2-p0041", notes: [
      { id: "f32-start-view", text: F32, share: 1.2, source: SCAN }
    ] },
    { "class": "p5-A1-p0122", notes: [
      { id: "sharpened-count", text: "After sharpening, counted by the page builder against exact arithmetic (orbits of 3000 steps, attracting cycles of period up to 24), RAW: map #5019: 0 of 1059 points with a clear exact answer wrong in the parameter picture, 0 of 1094 in the dynamical picture. Points without an exact answer are not counted. The page opens with t inside the largest shaded region, as far as possible from its border and from the punctures. An attracting cycle is found by a numerical estimate, tested, not proved. Before sharpening more colours are wrong.", source: "runs/2026-12-21-genus0-new/round2/refine/result.md" },
      { id: "second-count", text: "Counted independently of the page builder after sharpening (RAW): 2 of 5400 points with an exact answer wrong in the parameter picture (0.4 per 1000; our limit is 1). Two samples: 0 of 1030, then 2 of 4370. Both wrong points are left undecided although a very slowly attracting fixed point exists. About two thirds of the points drawn have no exact answer and are not counted. Dynamical pictures: 0 of 3000 and 0 of 1400 wrong.", source: "runs/2026-12-23-orch-a1t043-count/RESULT.md; runs/2026-12-22-false-captures/RESULT.md (atlas-false-captures ecce43f19)" },
      { id: "near-punctures", text: "Warning: very close to punctures 144 of 883 points are wrong: 97 are left undecided although a cycle attracts (within 0.012 of t = \u22122), 47 have the colour \"too close to a puncture\" (within 0.00031 of t = \u22121 or \u22122).", source: "runs/2026-12-22-false-captures/RESULT.md (atlas-false-captures ecce43f19)" }
    ] },
    { "class": "p5-A1-p0116-k1", notes: [
      { id: "raw-count", text: "What can be wrong: a point can be shown black (undecided) although a cycle attracts it, because the cycle attracts very slowly. At such a t the whole dynamical picture can stay black. Counted by the page builder in the finished (sharpened) pictures against exact arithmetic, orbits of 3000 steps, cycles of period up to 24; points without an exact answer are not counted. RAW, not yet counted by a second session. Map #5020: 5 of 9668 points wrong in the parameter picture (0.5 per 1000), 17 of 9446 in the dynamical one (1.8 per 1000; our limit is 1). Map #5021 has only a small sample: 0 of 471 and 0 of 437. Close to punctures it is worse: 10 of 180 test points wrong on #5020 (black although a cycle attracts), 0 of 175 on #5021. The finished pictures took 17 / 30 (#5020), 24 / 38 (#5021) seconds (parameter / dynamical) on our test machine at 1280 pixels. Before the pictures sharpen, and with df64 on, more colours are wrong.", source: "runs/2026-12-24-genus0-release/A1-t038/RELEASE.md" }
    ] },
    { "class": "p5-A1-p0116-k2", notes: [
      { id: "raw-count", text: "What can be wrong: a point can be shown black (undecided) although a cycle attracts it, because the cycle attracts very slowly. At such a t the whole dynamical picture can stay black. Counted by the page builder in the finished (sharpened) pictures against exact arithmetic, orbits of 3000 steps, cycles of period up to 24; points without an exact answer are not counted. RAW, not yet counted by a second session. These two maps have only small samples: #5022 1 of 902 points wrong in the parameter picture and 1 of 925 in the dynamical one, #5023 0 of 157 and 0 of 155. Close to punctures it is worse: 20 of 132 test points wrong on #5022 (black although a cycle attracts), 1 of 124 on #5023. The finished pictures took 22 / 15 (#5022), 32 / 46 (#5023) seconds (parameter / dynamical) on our test machine at 1280 pixels. Before the pictures sharpen, and with df64 on, more colours are wrong.", source: "runs/2026-12-24-genus0-release/A1-t038/RELEASE.md" }
    ] },
    { "class": "p5-A1-p0118", notes: [
      { id: "raw-count", text: "What can be wrong: a point can be shown black (undecided) although a cycle attracts it, because the cycle attracts very slowly. At such a t the whole dynamical picture can stay black. Counted by the page builder in the finished (sharpened) pictures against exact arithmetic, orbits of 3000 steps, cycles of period up to 24; points without an exact answer are not counted. RAW, not yet counted by a second session. 0 of 1126 points wrong in the parameter picture, 3 of 1106 in the dynamical one (2.7 per 1000; our limit is 1). Close to punctures it is worse: 7 of 362 test points wrong (black although a cycle attracts). The finished pictures took 27 / 10 seconds (parameter / dynamical) on our test machine at 1280 pixels. Before the pictures sharpen, and with df64 on, more colours are wrong.", source: "runs/2026-12-24-genus0-release/A1-t040/RELEASE.md" }
    ] },
    { "class": "p5-A2-p0059", notes: [
      { id: "raw-count", text: "What can be wrong: a point that the marked cycle catches only late can have the wrong one of the two shades of this cycle, probably because the computer has lost all digits by then; a few points get a colour without an exact reason, and a point that is attracted very slowly can stay black. Counted by the page builder in the finished (sharpened) pictures against exact arithmetic, orbits of 3000 steps, cycles of period up to 24; points without an exact answer are not counted. RAW, not yet counted by a second session. 25 of 3276 points wrong in the parameter picture (7.6 per 1000), 25 of 3464 in the dynamical one (7.2 per 1000); our limit is 1. Close to punctures it is worse: 64 of 485 test points wrong, of these 48 near t = 1 and t = ∞ in the colour \"too close to a puncture\". The finished pictures took 6 / 5 seconds (parameter / dynamical) on our test machine at 1280 pixels. Before the pictures sharpen, and with df64 on, more colours are wrong.", source: "runs/2026-12-24-genus0-release/A2-t028/RELEASE.md" }
    ] },
    { "class": "p5-B1-p0042", notes: [
      { id: "raw-count", text: "What can be wrong: a point that the marked cycle catches only late can have the wrong one of the two shades of this cycle, probably because the computer has lost all digits by then; a few points get a colour without an exact reason, and points that are attracted very slowly can stay black. Counted by the page builder in the finished (sharpened) pictures against exact arithmetic, orbits of 3000 steps, cycles of period up to 24; points without an exact answer are not counted. RAW, not yet counted by a second session. 26 of 4141 points wrong in the parameter picture (6.3 per 1000), 35 of 4074 in the dynamical one (8.6 per 1000); our limit is 1. Close to punctures it is worse: 61 of 495 test points wrong, most of them black near t = −1/2. The finished pictures took 13 / 12 seconds (parameter / dynamical) on our test machine at 1280 pixels. Before the pictures sharpen, and with df64 on, more colours are wrong.", source: "runs/2026-12-24-genus0-release/B1-t024/RELEASE.md" }
    ] }
  ];
  /* Orchestrator's decision, 2026-12-22 (HANDOVER.md, "Decision for the orchestrator"): every other class shows the deep-zoom note too, because the
   * verifier found wrong colours at deep zoom on classes without a failed gate (m4-B1-p0017: 46 % of all sampled points with df64, c10: 8 %). */
  var ALL = "At deep zoom, some colours can be wrong.", GEN = "runs/2026-12-13-df64/verify_item2/REPORT.md";
  var PERIOD = "The pictures sharpen to double precision when you stop moving. Before that, and with df64 on, the period of an attracting cycle can be shown wrong, mostly as a multiple of the true one, and a slowly attracted point can be shown as undecided.", PER = "runs/2026-12-21-genus0-new/round2/live/result.md";
  var P39 = PERIOD + " On the first map of this curve, about 7 of 100 clear-cut points of the left picture and 5 of 100 of the right one are wrong before sharpening; with df64 on, 2 and 9 of 1000; after sharpening 0 of 917 points with an exact answer in the left picture and 0 of 923 in the right one (RAW).";
  var cls = (window.CUBIC_CURVES && window.CUBIC_CURVES.classes) || [];
  cls.forEach(function (c) {
    var e = window.PRECISION_NOTES.filter(function (x) { return x["class"] === c.id; })[0];
    if (!e) { e = { "class": c.id, notes: [] }; window.PRECISION_NOTES.push(e); }
    if (!e.notes.some(function (n) { return n.id === "deep-zoom"; })) e.notes.push({ id: "deep-zoom", text: ALL, source: GEN });
    /* Orchestrator, 2026-12-22: count of two live classes (branch atlas-genus0-new 73c455a98, RAW); on load 123 of 1789 and 55 of 1199 clear-cut points of p5-A2-p0039 are wrong */
    e.notes.push(c.id === "p5-A2-p0039" ? { id: "period", text: P39, source: PER } : { id: "period", text: PERIOD, source: PER });
  });
})();
