/* Page logic of the "Degree 4 and up" viewers. One page per family: <body data-family="..">. Desktop only.
 * Test hooks on window.__dge4 run the same core as the workers. */
(function () {
  'use strict';
  const G = window.DGE4, fam = window.DGE4_FAM[document.body.dataset.family], $ = id => document.getElementById(id);
  const T0 = performance.now(), PASSES = [8, 3, 1], STRIP = 24;
  const size = Math.max(300, Math.floor(Math.min((window.innerWidth - 372 - 44) / 2, window.innerHeight - 196)));
  const fmt = (v, n) => (Math.abs(v) < 1e-4 && v !== 0 ? v.toExponential(2) : v.toFixed(n === undefined ? 5 : n));
  const cstr = (z, n) => fmt(z[0], n) + (z[1] < 0 ? ' − ' : ' + ') + fmt(Math.abs(z[1]), n) + 'i';
  const P = fam.param;
  const st = { k: (fam.k0 || [fam.window[0] + 0.31 * fam.window[2], fam.window[1] + 0.17 * fam.window[2]]).slice(), which: fam.maps[0][0],
    par: { cx: fam.window[0], cy: fam.window[1], h: fam.window[2], inv: false }, dyn: { cx: fam.dwindow[0], cy: fam.dwindow[1], h: fam.dwindow[2], inv: false },
    showGood: false, done: { param: 0, dyn: 0 }, firstComplete: null, renders: 0 };
  try { st.showGood = localStorage.getItem('atlas-show-good-reduction') === '1'; } catch (e) { }

  /* ---- workers ---- */
  const NW = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 2) - 1)), idle = [], queue = { param: [], dyn: [] }, gen = { param: 0, dyn: 0 }, left = { param: 0, dyn: 0 };
  const cv = { param: $('cv-param'), dyn: $('cv-dyn') }, ov = { param: $('ov-param'), dyn: $('ov-dyn') }, ctx = {};
  for (const p of ['param', 'dyn']) { for (const c of [cv[p], ov[p]]) { c.width = size; c.height = size; c.style.width = size + 'px'; c.style.height = size + 'px'; }
    cv[p].parentNode.style.width = size + 'px'; cv[p].parentNode.style.height = size + 'px'; cv[p].parentNode.parentNode.style.width = (size + 2) + 'px'; ctx[p] = cv[p].getContext('2d'); }
  for (let i = 0; i < NW; i++) { const w = new Worker('../js/dge4_worker.js?file=' + document.body.dataset.file); w.onmessage = ev => { got(ev.data); idle.push(w); pump(); };
    w.onerror = e => { st.workerError = String(e.message || e); }; idle.push(w); }
  let turn = 0;
  function pump() { while (idle.length) { const a = turn % 2 ? 'dyn' : 'param', b = turn % 2 ? 'param' : 'dyn'; turn++;
    const q = queue[a].length ? queue[a] : queue[b]; if (!q.length) return; idle.pop().postMessage(q.shift()); } }
  function got(m) { if (m.gen !== gen[m.pane]) return;
    ctx[m.pane].putImageData(new ImageData(new Uint8ClampedArray(m.buf), m.W, m.y1 - m.y0), 0, m.y0);
    if (--left[m.pane] === 0) { st.done[m.pane] = gen[m.pane]; $('busy-' + m.pane).textContent = '';
      if (st.firstComplete === null && st.done.param && st.done.dyn) { st.firstComplete = Math.round(performance.now() - T0); } } }
  function render(pane) { const g = ++gen[pane], v = pane === 'param' ? st.par : st.dyn; queue[pane] = []; left[pane] = 0; st.renders++; $('busy-' + pane).textContent = 'drawing…';
    for (const s of PASSES) for (let y0 = 0; y0 < size; y0 += STRIP) { queue[pane].push({ gen: g, pane, fam: fam.id, which: st.which, k: st.k, cx: v.cx, cy: v.cy, h: v.h, inv: v.inv, W: size, y0, y1: Math.min(size, y0 + STRIP), s }); left[pane]++; }
    pump(); overlay(pane); }

  /* ---- coordinates ---- */
  const toScreen = (v, z) => [(((z[0] - v.cx) / v.h + 1) / 2) * size, ((1 - (z[1] - v.cy) / v.h) / 2) * size];
  const fromScreen = (v, x, y) => [v.cx + v.h * (2 * x / size - 1), v.cy - v.h * (2 * y / size - 1)];
  const chartPt = (v, z) => (v.inv ? (G.abs(z) > 0 ? G.div([1, 0], z) : null) : z);          // point of the sphere -> chart coordinate
  const unchart = (v, u) => (v.inv ? G.div([1, 0], u) : u);

  /* ---- overlays ---- */
  function mark(c, xy, kind, label, colour) { const [x, y] = xy; if (!(x > -20 && x < size + 20 && y > -20 && y < size + 20)) return;
    c.lineWidth = 3; c.strokeStyle = '#fff'; draw(); c.lineWidth = 1.5; c.strokeStyle = colour || '#000'; draw();
    function draw() { c.beginPath();
      if (kind === 'ring') c.arc(x, y, 7, 0, 7); else if (kind === 'dash') { c.setLineDash([3, 3]); c.arc(x, y, 7, 0, 7); }
      else if (kind === 'cross') { c.moveTo(x - 5, y - 5); c.lineTo(x + 5, y + 5); c.moveTo(x - 5, y + 5); c.lineTo(x + 5, y - 5); }
      else if (kind === 'plus') { c.moveTo(x - 7, y); c.lineTo(x + 7, y); c.moveTo(x, y - 7); c.lineTo(x, y + 7); }
      else if (kind === 'dot') c.arc(x, y, 2.5, 0, 7); else if (kind === 'square') c.rect(x - 4, y - 4, 8, 8);
      c.stroke(); c.setLineDash([]); }
    if (label) { c.font = '12px system-ui, sans-serif'; c.lineWidth = 3; c.strokeStyle = '#fff'; c.strokeText(label, x + 9, y - 7); c.fillStyle = '#000'; c.fillText(label, x + 9, y - 7); } }
  function overlay(pane) { const c = ov[pane].getContext('2d'); c.clearRect(0, 0, size, size);
    if (pane === 'param') { const v = st.par;
      for (const pc of fam.punctures) { if (pc.kind === 'g' && !st.showGood) continue;
        const u = pc.at === 'inf' ? (v.inv ? [0, 0] : null) : chartPt(v, pc.at); if (u) mark(c, toScreen(v, u), pc.kind === 'h' ? 'ring' : 'dash', String(pc.n), pc.kind === 'h' ? '#c00' : '#555'); }
      for (const sp of fam.special || []) { const u = chartPt(v, sp.at); if (u) mark(c, toScreen(v, u), 'dot', '', '#000'); }
      const u = chartPt(v, st.k); if (u) mark(c, toScreen(v, u), 'plus', '', '#000');
    } else { const v = st.dyn, S = G.setup(fam, st.k); if (!S) return;
      for (const cp of G.criticalPoints(S.B.maps[st.which])) { const u = cp[1][0] === 0 && cp[1][1] === 0 ? (v.inv ? [0, 0] : null) : chartPt(v, cp[0]); if (u) mark(c, toScreen(v, u), 'cross', '', '#000'); }
      for (const F of S.B.forced || []) if (F.map === st.which) { const z = G.abs(F.at[1]) === 0 ? null : G.div(F.at[0], F.at[1]); const u = z ? chartPt(v, z) : (v.inv ? [0, 0] : null); if (u) mark(c, toScreen(v, u), 'square', F.name, '#000'); }
      if (st.which === fam.paramMap) { const z = G.abs(S.B.start[1]) === 0 ? null : G.div(S.B.start[0], S.B.start[1]); const u = z ? chartPt(v, z) : (v.inv ? [0, 0] : null); if (u) mark(c, toScreen(v, u), 'dot', 'start', '#000'); } } }

  /* ---- info about the selected map ---- */
  function cycleMult(R, r) { if (!(r.code > 0) || !r.z || Math.hypot(r.z[2], r.z[3]) < 1e-6) return null; let z = G.div([r.z[0], r.z[1]], [r.z[2], r.z[3]]), m = [1, 0];
    for (let i = 0; i < r.code; i++) { m = G.mul(m, G.derivAt(R, z)); z = G.div(G.peval(R.N, z), G.peval(R.D, z)); if (!isFinite(z[0]) || G.abs(z) > 1e8) return null; } return isFinite(m[0]) ? m : null; }
  function info() { const S = G.setup(fam, st.k), el = $('sel'); let h = '<b>Selected map:</b> ' + P + ' = ' + cstr(st.k) + '<br>';
    if (!S) { el.innerHTML = h + 'The family degenerates at this parameter.'; return; }
    const r = G.paramFate(fam, st.k), raw = G.fate(S.C[fam.paramMap], S.B.start[0], S.B.start[1], G.BLOCKS_PARAM), m = cycleMult(S.B.maps[fam.paramMap], raw);
    h += 'Free critical orbit: ' + (r.code > 0 ? (fam.escape && r.inf ? 'escapes to ∞' : 'attracted to a cycle of period ' + r.code) + (r.how === 'formula' ? ' (by the formula for the forced fixed point)' : ' (found after ' + r.n + ' steps)') : r.code === 0 ? 'undecided after ' + r.n + ' steps' : 'degenerate') + '<br>';
    if (m && raw.p > 0) h += 'Multiplier of the cycle found numerically: ' + cstr(m, 4) + ', modulus ' + fmt(G.abs(m), 4) + '<br>';
    const seen = {}; for (const F of S.B.forced || []) if (F.map === fam.paramMap && F.mult && !fam.escape) { const line = 'Forced fixed point ' + F.name + ': multiplier ' + cstr(F.mult, 4) + ', modulus ' + fmt(G.abs(F.mult), 4) + '<br>'; if (!seen[line]) h += line; seen[line] = 1; }
    el.innerHTML = h; }

  /* ---- interaction ---- */
  function wire(pane) { const el = ov[pane], v = () => (pane === 'param' ? st.par : st.dyn); let drag = null, timer = null;
    const later = () => { clearTimeout(timer); timer = setTimeout(() => render(pane), 60); };
    el.addEventListener('wheel', e => { e.preventDefault(); const V = v(), b = el.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, z = fromScreen(V, x, y), f = Math.exp(Math.max(-1, Math.min(1, e.deltaY / 300)));
      V.h *= f; V.cx = z[0] - V.h * (2 * x / size - 1); V.cy = z[1] + V.h * (2 * y / size - 1); ctx[pane].globalAlpha = 0.5; overlay(pane); later(); ctx[pane].globalAlpha = 1; }, { passive: false });
    el.addEventListener('mousedown', e => { drag = { x: e.clientX, y: e.clientY, cx: v().cx, cy: v().cy, moved: false }; });
    window.addEventListener('mousemove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 3) drag.moved = true;
      if (drag.moved) { const V = v(); V.cx = drag.cx - 2 * V.h * dx / size; V.cy = drag.cy + 2 * V.h * dy / size; overlay(pane); later(); } });
    window.addEventListener('mouseup', e => { if (!drag) return; const d = drag; drag = null; if (d.moved || pane !== 'param') return;
      const b = el.getBoundingClientRect(); select(unchart(st.par, fromScreen(st.par, e.clientX - b.left, e.clientY - b.top))); });
    el.addEventListener('mousemove', e => { const V = v(), b = el.getBoundingClientRect(), u = fromScreen(V, e.clientX - b.left, e.clientY - b.top), z = unchart(V, u);
      let r, t; if (pane === 'param') { r = G.paramFate(fam, z); t = P + ' = ' + cstr(z); } else { const S = G.setup(fam, st.k); r = S ? (V.inv ? G.dynFate(S, st.which, [1, 0], u) : G.dynFate(S, st.which, u)) : { code: -1 }; t = 'z = ' + cstr(z); }
      $('read-' + pane).textContent = t + ' : ' + (r.code > 0 ? (fam.escape && r.inf ? 'to ∞' : 'period ' + r.code + (r.forced >= 0 && !r.inf ? ' (forced fixed point)' : '')) : r.code === 0 ? 'undecided' : 'degenerate'); });
    el.addEventListener('mouseleave', () => { $('read-' + pane).textContent = '\u00a0'; }); }
  function select(k) { if (!(isFinite(k[0]) && isFinite(k[1]))) return; st.k = k; info(); overlay('param'); render('dyn'); }
  function setView(pane, cx, cy, h, inv) { const V = pane === 'param' ? st.par : st.dyn; V.cx = cx; V.cy = cy; V.h = h; V.inv = inv; $('chart-' + pane).textContent = chartLabel(pane); render(pane); }
  const chartLabel = pane => { const V = pane === 'param' ? st.par : st.dyn, n = pane === 'param' ? P : 'z'; return V.inv ? 'coordinate 1/' + n + ' (∞ at the centre): switch to ' + n : 'coordinate ' + n + ': switch to 1/' + n; };

  /* ---- static parts of the page ---- */
  function build() {
    document.title = fam.title; $('title').textContent = fam.title; $('text').innerHTML = fam.text; $('pname').textContent = 'Parameter plane, ' + P;
    $('raw').innerHTML = fam.raw;
    const sel = $('which'); for (const [id, label] of fam.maps) { const o = document.createElement('option'); o.value = id; o.textContent = label; sel.appendChild(o); }
    if (fam.maps.length < 2) sel.parentNode.style.display = 'none';
    sel.onchange = () => { st.which = sel.value; render('dyn'); };
    for (const pane of ['param', 'dyn']) { const b = $('chart-' + pane); b.textContent = chartLabel(pane);
      b.onclick = () => { const V = pane === 'param' ? st.par : st.dyn, w = pane === 'param' ? fam.window : fam.dwindow; if (V.inv) setView(pane, w[0], w[1], w[2], false); else setView(pane, 0, 0, pane === 'param' ? (fam.invh || 1) : 1, true); };
      $('reset-' + pane).onclick = () => { const w = pane === 'param' ? fam.window : fam.dwindow; setView(pane, w[0], w[1], w[2], false); }; wire(pane); }
    const sw = (col, t) => '<span class="sw"><i style="background:rgb(' + col.map(Math.round).join(',') + ')"></i>' + t + '</span>';
    let L = ''; const forcedNames = fam.forcedLegend || 'the forced fixed point';
    if (fam.escape) L += sw([195, 188, 172], 'to ∞ (lighter = faster)'); else if (fam.forcedLegend !== '') L += sw(G.PAL[1], 'period 1: ' + forcedNames);
    L += sw(G.FIX_OTHER, fam.escape || fam.forcedLegend === '' ? 'period 1' : 'period 1, another fixed point');
    for (let p = 2; p <= 12; p++) L += sw(G.PAL[p], String(p)); L += sw(G.PAL_HIGH, '13 to 60') + sw(G.COL_UNDECIDED, 'undecided') + sw(G.COL_DEGENERATE, 'degenerate');
    $('legend').innerHTML = '<b>Colour = period of the cycle that attracts the free critical orbit</b> (right pane: the orbit of the point).<br>' + L +
      '<br><span class="small">Darker shade: more steps were needed. Marks: <b>+</b> selected map; red ring: puncture; dashed ring: potential good reduction (switch below); dot: marked parameter; ✕ critical point; □ forced fixed point.</span>';
    drawPunctures();
    const g = $('good'); g.checked = st.showGood; g.onchange = () => { st.showGood = g.checked; try { localStorage.setItem('atlas-show-good-reduction', g.checked ? '1' : '0'); } catch (e) { } drawPunctures(); overlay('param'); };
    if (!fam.punctures.some(p => p.kind === 'g')) $('goodrow').innerHTML = '<span class="small">This curve has no puncture of potential good reduction on record.</span>';
  }
  function drawPunctures() { const ul = $('punct'); ul.innerHTML = '';
    for (const pc of fam.punctures) { if (pc.kind === 'g' && !st.showGood) continue; const li = document.createElement('li'), b = document.createElement('button');
      b.textContent = 'go'; b.onclick = () => { if (pc.at === 'inf') setView('param', 0, 0, fam.invh || 1, true); else setView('param', pc.at[0], pc.at[1], pc.h || fam.window[2] / 8, false); };
      li.innerHTML = '<b>' + pc.n + '</b> (' + ({ h: 'puncture', g: 'potential good reduction', u: 'kind not decided' })[pc.kind] + ') ' + pc.text + ' '; li.appendChild(b); ul.appendChild(li); }
    const sp = $('special'); sp.innerHTML = ''; for (const s of fam.special || []) { const li = document.createElement('li'), b = document.createElement('button'); b.textContent = 'select'; b.onclick = () => select(s.at.slice()); li.textContent = s.text + ' '; li.appendChild(b); sp.appendChild(li); }
    if (!(fam.special || []).length) $('specialbox').style.display = 'none'; }

  $('left').style.width = (2 * size + 16) + 'px'; build(); info(); render('param'); render('dyn');
  window.__dge4 = { G, fam, st, size, workers: NW, fateAt: k => G.paramFate(fam, k), dynFateAt: (k, which, z) => { const S = G.setup(fam, k); return S ? G.dynFate(S, which, z) : { code: -1 }; }, select, setView,
    complete: () => st.done.param === gen.param && st.done.dyn === gen.dyn && left.param === 0 && left.dyn === 0 };
})();
