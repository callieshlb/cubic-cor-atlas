/* Render worker of the "Degree 4 and up" viewers: one strip of rows per message, same code as the page's test hooks. */
'use strict';
importScripts('dge4_core.js', 'dge4_fam_base.js', 'fam_' + (/[?&]file=([a-z0-9]+)/.exec(self.location.search) || [])[1] + '.js');
onmessage = function (ev) {
  const m = ev.data, G = self.DGE4, fam = self.DGE4_FAM[m.fam], W = m.W, s = m.s, rows = m.y1 - m.y0, out = new Uint8ClampedArray(4 * W * rows);
  const S = m.pane === 'dyn' ? G.setup(fam, m.k) : null;
  for (let y = m.y0; y < m.y1; y += s) for (let x = 0; x < W; x += s) {
    const cxp = Math.min(W - 1, x + (s - 1) / 2) + 0.5, cyp = y + (s - 1) / 2 + 0.5;
    const u = [m.cx + m.h * (2 * cxp / W - 1), m.cy - m.h * (2 * cyp / W - 1)];
    let r;
    if (m.pane === 'param') r = G.paramFate(fam, m.inv ? G.div([1, 0], u) : u, true);
    else if (!S) r = { code: -1, how: 'orbit', n: 0, forced: -1, inf: false };
    else r = m.inv ? G.dynFate(S, m.which, [1, 0], u, true) : G.dynFate(S, m.which, u, [1, 0], true);
    const col = G.colourOf(r, fam.escape);
    for (let yy = y; yy < Math.min(m.y1, y + s); yy++) for (let xx = x; xx < Math.min(W, x + s); xx++) {
      const o = 4 * ((yy - m.y0) * W + xx); out[o] = col[0]; out[o + 1] = col[1]; out[o + 2] = col[2]; out[o + 3] = 255; }
  }
  postMessage({ gen: m.gen, pane: m.pane, y0: m.y0, y1: m.y1, s, W, buf: out.buffer }, [out.buffer]);
};
