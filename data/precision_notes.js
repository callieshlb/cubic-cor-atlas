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
