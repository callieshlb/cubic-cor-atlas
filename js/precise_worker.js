/* Background thread of the processor pictures: {fam: {mem, cls}, id} loads a map; {id, gen, job, row0, row1} computes rows (of these only the pixels marked in pick, if given) and answers with them. */
"use strict";
importScripts("cubic_core.js", "cubic_core_strict.js", "precise_core.js");
var F = null, FID = null;
self.onmessage = function (e) {
  var m = e.data;
  if (m.fam) { F = new self.PreciseCore.Family(m.fam.mem, m.fam.cls); FID = m.id; return; }
  if (m.id !== FID) return;
  var r = self.PreciseCore.rows(F, m.job, m.row0, m.row1, m.pick);
  self.postMessage({ gen: m.gen, stage: m.stage, row0: m.row0, row1: m.row1, rgba: r.rgba, code: r.code, k: r.k }, [r.rgba.buffer, r.code.buffer, r.k.buffer]);
};
