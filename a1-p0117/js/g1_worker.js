/* Render worker for the torus pages (from the B2-p0007 page): CPU, double precision. One task = a band of rows of one pass of one pane,
 * or (mode 'list') a list of parameter u-values (test hook). Pixel (i, j) of a pass with step s (device pixels) is sampled
 * at the CSS point ((i + 1/2) s / dpr, (j + 1/2) s / dpr), mapped to the plane by the pane's view (cx, cy, upp, W, H). */
importScripts('g1_data.js', 'g1_math.js', 'cubic_core.js', 'core.js', 'g1_fate.js', 'g1_near.js');
importScripts('../../js/torus_slow.js');
self.onmessage = function (e) {
  const t = e.data, CC = self.CubicCore, F = self.G1FATE;
  if (t.mode === 'slow') { self.postMessage(self.TORUS_SLOW.task(t)); return; }
  if (t.mode === 'list') {
    const codes = t.us.map(u => F.paramAtU(u, t.K, t.delta, t.tolP).code);
    self.postMessage({ id: t.id, codes });
    return;
  }
  const w = t.w, rows = t.y1 - t.y0, px = new Uint8ClampedArray(4 * w * rows), codes = new Int16Array(w * rows);
  const S = t.mode === 'dyn' ? F.dynSetup(t.x, t.y, t.K, t.delta, t.tolP) : null;
  const copt = { bands: t.bands, perCol: t.perCol, K: t.K };
  let q = 0;
  for (let j = t.y0; j < t.y1; j++) {
    const cy = (j + 0.5) * t.s / t.dpr, im = t.cy - (cy - t.H / 2) * t.upp;
    for (let i = 0; i < w; i++, q++) {
      const cx = (i + 0.5) * t.s / t.dpr, re = t.cx + (cx - t.W / 2) * t.upp;
      const f = S ? F.dynAt(S, [re, im]) : F.paramAtU([re, im], t.K, t.delta, t.tolP).f;
      const c = CC.colourOf(f, copt);
      px[4 * q] = c[0]; px[4 * q + 1] = c[1]; px[4 * q + 2] = c[2]; px[4 * q + 3] = 255;
      codes[q] = CC.fateCode(f);
    }
  }
  self.postMessage({ id: t.id, px, codes }, [px.buffer, codes.buffer]);
};
