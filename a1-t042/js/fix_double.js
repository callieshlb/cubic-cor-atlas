// The finished picture in double precision where the map is nearly of lower degree. The card's orbit has about 46 bits; if the smallest singular value s of the coefficient matrix
// (numerator; denominator) is small, rounding is enlarged by 1/s near the common zero. Pixels that the card leaves undecided and that have s < BOUND are marked (alpha 254 instead of 255 in the finished picture), decided here by the page's own
// functions (CORE.ownCycle, CORE.fate: same steps, tolerances and cycle test), in workers, and laid into the picture by one more draw. Any change of the view stops the work.
(function (root) {
  'use strict';
  const BOUND = 1e-4, BATCH = 32;
  function decide(core, raw, pit, delta) { const f = core.fate(core.ownCycle(raw), pit, delta, 1e-5); return { code: core.fateCode(f), col: root.CubicCore.colourOf(f, { K: pit }) }; }
  function make(H) {
    const gl = H.gl; let run = 0, st = 'off', tex = null, fence = null, list = null, pos = 0, open = 0, out = null, codes = null, W = null, local = [], shown = 0;
    const info = { marked: 0, workers: 0, ms: 0, t0: 0 };
    function reset() { run++; st = 'wait'; list = null; local = []; if (fence) { gl.deleteSync(fence); fence = null; } }
    function lost() { tex = fence = null; reset(); }
    function workers() {
      if (W) return; W = [];
      try { const src = ['data/curve_data.js', 'js/cubic_core.js', 'js/df64.js', 'js/curve_core.js', 'js/fix_double.js'].map(s => new URL(s, document.baseURI).href);
        const url = URL.createObjectURL(new Blob([`self.window = self; importScripts(${src.map(s => JSON.stringify(s)).join(',')}); onmessage = e => { const m = e.data; postMessage({ run: m.run, px: m.px, res: m.raw.map(r => FixDouble.decide(CORE, r, m.pit, m.delta)) }); };`], { type: 'text/javascript' }));
        const n = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 2) - 1));
        for (let i = 0; i < n; i++) { const w = new Worker(url); w.job = null; w.onmessage = e => { w.job = null; if (e.data.run === run) put(e.data.px, e.data.res); };
          w.onerror = e => { if (e.preventDefault) e.preventDefault(); if (w.job && w.job.run === run) local.push(w.job); w.dead = true; w.job = null; }; W.push(w); }
      } catch (e) { W = []; }
    }
    function put(px, res) { px.forEach((o, i) => { const c = res[i].col; out[4*o] = Math.round(c[0]); out[4*o + 1] = Math.round(c[1]); out[4*o + 2] = Math.round(c[2]); out[4*o + 3] = 255; codes[o] = res[i].code; }); open -= px.length; }
    function job() { const px = [], raw = [], w = H.size()[0]; while (pos < list.length && px.length < BATCH) { const o = list[pos++], r = H.raw(o % w, Math.floor(o/w)); if (r) { px.push(o); raw.push(r); } else open--; } return Object.assign({ run, px, raw }, H.rule()); }
    function step(before) {      // one slice per frame
      const [w, h] = H.size();
      if (st === 'wait') { if (!fence) { fence = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); return; } if (gl.getSyncParameter(fence, gl.SYNC_STATUS) !== gl.SIGNALED) return;
        gl.deleteSync(fence); fence = null; info.t0 = performance.now(); const px = new Uint8Array(4*w*h); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px);
        const L = []; for (let i = 0; i < w*h; i++) if (px[4*i + 3] === 254) L.push(i); info.marked = L.length; if (!L.length) { st = 'done'; info.ms = 0; return; }
        list = L; pos = 0; open = L.length; out = new Uint8Array(4*w*h); codes = {}; shown = performance.now(); workers(); info.workers = W.filter(x => !x.dead).length; st = 'work'; return; }
      if (st !== 'work') return;
      const t0 = performance.now(), live = W.filter(x => !x.dead);
      while (performance.now() - t0 < 8) {
        if (local.length || !live.length) { const m = local.length ? local.pop() : pos < list.length ? job() : null; if (!m) break; put(m.px, m.raw.map(r => decide(H.core, r, m.pit, m.delta))); continue; }
        const f = live.find(x => !x.job); if (!f || pos >= list.length) break; const m = job(); if (m.px.length) { f.job = m; f.postMessage(m); }
      }
      if (open > 0 && performance.now() - shown < 1000) return;          // many pixels: laid in once a second
      shown = performance.now();
      if (!tex) tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, out);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.activeTexture(gl.TEXTURE0);
      before(); gl.uniform1i(H.U('fixOn'), 1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.uniform1i(H.U('fixOn'), 0); if (open > 0) return;
      st = 'done'; info.ms = performance.now() - info.t0; out = null;
    }
    return { reset, lost, step, done: () => st === 'done' || st === 'off', info: () => Object.assign({ st, open }, info), codes: () => codes };
  }
  root.FixDouble = { BOUND, decide, make };
})(typeof self !== 'undefined' ? self : globalThis);
