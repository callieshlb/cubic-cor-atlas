/* Curve viewer of the cubic PCF COR atlas (curve.html).
 * Needs window.CUBIC_CURVES (data/curves_data.js), window.CubicCore (js/cubic_core.js);
 * optional window.CUBIC_DATA + PortraitLayout + PortraitSVG for the portrait drawing.
 *
 * Left canvas: parameter plane, pixel t coloured by the fate of the free critical point w(t).
 * Right canvas: dynamical plane of the map at the selected t, pixel z coloured by its fate.
 * Colouring rule: the one of CubicCore.fate / CubicCore.colourOf (see the header of cubic_core.js), ported
 * 2026-12-09 from the rat2 (Per_n(0)) site: capture by phase through its nine-colour palette, smooth
 * capture time, log darkening toward grey 20, escape-time bands, greys / period pastels for other cycles,
 * relative capture radius, period test 1..24 (reading/E_rat2_calibrations.md).
 * The fragment shaders are generated per member (GLSL ES 1.00, used under WebGL2 or WebGL1):
 * the structure (which marked points form the marked attracting cycles, their positions and palette
 * bases, which positions are at infinity) is written into the code as constants; the numbers
 * (polynomial coefficients in t, the coefficients at the selected t, K, delta, tolP, the view) are uniforms.
 * Node tests: site_build/port_test_core.js re-does the shader's arithmetic in float32 (Math.fround after
 * every operation, transcribed from fragSource below) and compares it with CubicCore.fate.
 *
 * 2026-12-11, parity with the rat2 viewers (site_build/parity/PARITY.md): rectangular panes in a resizable split
 * (0.55), floating collapsible panels, zoom history with ⌘/Ctrl-click undo, z / x keys, Shift-drag box zoom,
 * ⌘/Ctrl-Shift-click unzoom, pinch, click in the dynamical pane prints the fate, orbit mode, the rat2 status line,
 * parameter iterates 2000 by default, colour by period in the parameter pane only, the overlay hook
 * CubicView.addOverlay, and the rotation of the genus-0 parameter sphere (chart u, t = R(u); ⌘/Ctrl-drag, keys q, n,
 * Shift-click). Keys: the table KEYS below, which also writes the list on the page. Internally the picked parameter is
 * homogeneous (st.tH, [t, 1] or [1, 0] = infinity); the parameter pane draws the family rotated into u (pfam), the
 * dynamical pane the family at the picked t (dfam, via CubicCore.familyAt).
 */
(function () {
  "use strict";
  var DATA = window.CUBIC_CURVES, C = window.CubicCore;
  /* 2026-12-11 (p5 fix phase): held maps (flag held in the data, list in site_p5/held_p5.json). The viewer works on a
   * copy of the data without them, and without a class whose maps are all held, so none of their data reaches the
   * shader or the selectors; an address that names a held map or curve shows the held text and another map. */
  var HELD_TEXT = "viewer held: double-precision rendering is not reliable for this map";   // default; a map's own reason in held_reason
  var heldText = function (m) { return "viewer held: " + (m && m.held_reason ? m.held_reason : "double-precision rendering is not reliable for this map"); };
  var heldMember = {}, heldClass = {}, heldOfClass = {};
  if (DATA && DATA.classes) DATA = publishedData(DATA);
  function publishedData(R) {
    var o = {}, k;
    for (k in R) o[k] = R[k];
    o.classes = [];
    R.classes.forEach(function (c) {
      var pub = (c.members || []).filter(function (m) { return !m.held; });
      (c.members || []).forEach(function (m) { if (m.held) { heldMember[c.id + "/" + m.n] = m; (heldOfClass[c.id] = heldOfClass[c.id] || []).push(m); } });
      if (c.held || !pub.length) { heldClass[c.id] = c; return; }
      if (pub.length === c.members.length) { o.classes.push(c); return; }
      var d = {};
      for (k in c) d[k] = c[k];
      d.members = pub;
      o.classes.push(d);
    });
    return o;
  }
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  if (!C) { fatal("js/cubic_core.js did not load."); return; }
  if (!DATA || !DATA.classes || !DATA.classes.length) { fatal("The data file data/curves_data.js did not load or has no curves."); return; }

  var SH = C.SHADER;                       // tolP 1e-5 of the pictures (rat2); SHADER.Kparam etc. are the test settings
  var VIEWDEF = C.VIEW;                    // page defaults: parameter iterates 2000 (owner), dynamical 500, delta 1e-3
  var DEG_CAP = 24, KMAX = C.ITER.max, CHECK_N = 48, CPU_RES = 160;   // GPU buffer: CSS size x devicePixelRatio, uncapped (2026-12-11, owner; rat2)
  // zoom limits (units per CSS pixel). E l.183-184: upp in [1e-7, 10]. The parameter pane keeps the deeper
  // limit of the earlier cubic viewer (r >= 1e-6 at ~600 px, upp ~ 2e-9) because it re-centres the
  // polynomials about the view centre; the dynamical pane has no re-centring and keeps the rat2 limit.
  var UPP = { param: [1e-9, 10], dyn: [1e-7, 10] };
  var WHEEL = { k: 0.0015, lines: 33, pages: 400 };   // E l.183
  var FAMILY = { A1: "three simple marked", A2: "double + simple marked", B1: "two simple marked, free of local degree 3",
                 B2: "BiCrit3" };   // fallback without the gallery data

  var classById = {};
  DATA.classes.forEach(function (c) { classById[c.id] = c; });
  var degs = C.maxDegrees(DATA.classes);
  var degError = (degs.nd > DEG_CAP || degs.pos > DEG_CAP) ?
    "A polynomial in the data has degree " + Math.max(degs.nd, degs.pos) + " in t, above the viewer's limit " + DEG_CAP + "." : null;

  var shapeById = {}, famTypes = {}, PC = window.PortraitCore;
  if (window.CUBIC_DATA && window.CUBIC_DATA.shapes) window.CUBIC_DATA.shapes.forEach(function (s) { shapeById[s.id] = s; });
  if (window.CUBIC_DATA && window.CUBIC_DATA.families) window.CUBIC_DATA.families.forEach(function (f) { famTypes[f.id] = f.types; });
  /* names shown to the reader (internal ids only in the source-ids line and in the URL hash) */
  function familyName(st) { return famTypes[st] && PC ? PC.familyName(famTypes[st]) : (FAMILY[st] || st); }
  function mapName(m, withHandle) {     // "2,2,2 | 2 · no. 5, lengths (1,1,1)"
    var s = shapeById[m.shape];
    return s && PC ? PC.portraitName(s, m.lengths, withHandle) : "lengths (" + m.lengths.join(",") + ")";
  }
  function mapShort(m) {                // "no. 5 (1,1,1)"
    var s = shapeById[m.shape];
    return (s && PC ? PC.shapeName(s) + " " : "") + "(" + m.lengths.join(",") + ")";
  }
  function repOf(c) { return c.members.filter(function (m) { return m.rep; })[0] || c.members[0]; }
  /* classes added 2026-12-11 (batch "m4", site_m4/): their own tier; a portrait with two components over Q(omega)
   * has one class per component (key e), named "component e of 2" */
  function isM4(c) { return c.batch === "m4"; }
  /* classes added 2026-12-11 by batch "p5" (site_p5/, genus 0, |P| <= 5) are shown like the m4 classes (isAdded), with
   * their own source line, and a note (curve_note, partner) where the class is not the whole curve of its portrait */
  function isP5(c) { return c.batch === "p5"; }
  /* batch "raw": any RAW curve with a formula viewer, shown like the p5 classes, in one menu group; a new curve needs data only
   * (per class: tier_short, tiers, source = run folder and origin, field) */
  function isRaw(c) { return !!c && c.batch === "raw"; }
  function isAdded(c) { return isM4(c) || isP5(c) || isRaw(c); }
  function rawGroup(opt) {
    var g = DATA.classes.filter(isRaw);
    return g.length ? '<optgroup label="RAW: computed by one session, not independently checked yet">' + g.map(opt).join("") + "</optgroup>" : "";
  }
  /* ---- p6 block (A1-p0438, RAW; runs/2026-12-17-p0438-page/REGISTRATION.md) ----
   * Classes of batch "p6" (site_p6/curves_p6.json): their own RAW group in the curve menu, a tier line, the field
   * sentence (Q(i)), source ids, the puncture list, and puncture rings with a RAW card (overlay hook). Every function
   * here returns "" or does nothing for a class of any other batch, so other pages are unchanged. */
  function isP6(c) { return !!c && c.batch === "p6"; }
  /* honest punctures and points of good reduction (js/puncture_kinds.js, data/puncture_kinds_data.js); null if not loaded */
  function PK() { return window.PunctureKinds || null; }
  function p6Group(opt) {
    var p6 = DATA.classes.filter(isP6);
    return p6.length ? '<optgroup label="RAW, added 2026-12-17 (' + esc(p6[0].tier_short) + ')">' + p6.map(opt).join("") + "</optgroup>" : "";
  }
  function p6Show(s) { return String(s).replace(/\bI\b/g, "i").replace(/\*\*/g, "^").replace(/\*/g, ""); }
  function p6Head(c) {
    if (!isP6(c)) return "";
    return '<p class="small"><b>Tier:</b> ' + esc(c.tier_short) + ".</p>";   // the curve note is written by the shared code below
  }
  function p6Facts(c) {
    if (!isP6(c)) return "";
    return (c.param_meaning ? "<li>parameter: " + esc(c.param_meaning) + "</li>" : "") +
      "<li>coefficients in Q(i), written I in the formula below. The labelled curve has two components, complex conjugate " +
      "to each other; this page shows C+ (RAW)</li>" +
      "<li>the portrait has " + esc(c.aut_order) + " symmetries (relabellings of the three critical 2-cycles); the 3-cycles map C+ " +
      "to itself, by r(t) = ((1 + i) t − i)/(t − 1) and r², so each map in moduli appears 3 times on this page (from the genus pass; RAW)</li>";
  }
  function p6Src(c, m) {
    return '<p class="srcids">source ids: curve ' + esc(c.id) + " · number " + esc(m.n) + " · reduced portrait " + esc(m.shape) +
      (m.census ? " · census " + esc(m.census) : "") + " · " + esc(c.source) + "</p>";
  }
  function p6Orbit(c, v) {
    var o = (c.r_orbits || []).filter(function (q) { return q.indexOf(v) >= 0; })[0];
    return o ? o.map(function (x) { return x === "inf" ? "∞" : p6Show(x); }).join(", ") : "";
  }
  function p6Punct(c) {
    if (!isP6(c) || !c.punctures || !c.punctures.length) return "";
    var h = '<details class="small"><summary>punctures (12 on C+, 4 orbits of r, so 4 in moduli): computed for the site from ' +
      "this family and equal to the genus pass list (RAW, not verified)</summary><ul class=\"facts\">";
    c.punctures.forEach(function (p) {
      h += "<li>t = " + esc(p.value === "inf" ? "∞" : p6Show(p.value)) + ": " + esc(p.events.length ? p.events.join("; ") : "no event") +
        " (r-orbit " + esc(p6Orbit(c, p.value)) + ")</li>";
    });
    return h + "</ul><p>“w = c1”: the free critical point w meets the marked point c1; “c1 = p1”: two marked points meet; " +
      "“degree drops to k”: the limit map has degree k. Orange rings in the parameter pane; click one for its card.</p></details>";
  }
  var p6Pop = null, p6Last = null;
  function p6Items(api) {
    var c = api && api.cls;
    if (!isP6(c)) return [];
    return (c.punctures || []).map(function (p) {
      return { kind: "p6 puncture", p: p, tH: p.roots === "inf" ? [[1, 0], [0, 0]] : [p.roots[0].slice(), [1, 0]] };
    }).filter(function (it) { return !(PK() && api.mem && PK().hides(c.id, api.mem.n, it.tH)); });   // points of good reduction: js/puncture_kinds.js
  }
  function p6Card(it) {
    var c = st.cls, p = it.p;
    if (!document.body) return;
    if (!p6Pop) {
      p6Pop = document.createElement("div"); p6Pop.id = "p6-pop";
      p6Pop.setAttribute("role", "dialog"); p6Pop.setAttribute("aria-label", "puncture card (RAW)");
      p6Pop.setAttribute("style", "position:fixed;right:12px;bottom:12px;max-width:min(520px,92vw);max-height:60vh;overflow:auto;z-index:50;" +
        "background:rgba(250,250,248,.97);border:1px solid #d9d9d9;border-radius:6px;padding:10px 12px;font:13px/1.45 system-ui;color:#141414;" +
        "box-shadow:0 2px 10px rgba(0,0,0,.25)");
      document.body.appendChild(p6Pop);
    }
    p6Pop.innerHTML = '<button type="button" id="p6-pop-x" style="float:right" aria-label="close">×</button><div id="p6-pop-body">' +
      "<b>Puncture</b> t = " + esc(p.value === "inf" ? "∞" : p6Show(p.value)) + " (RAW)<br>" +
      "<b>At this place:</b> " + esc(p.events.length ? p.events.join("; ") : "no event") + ".<br>" +
      "<b>Same map in moduli (orbit of r):</b> t = " + esc(p6Orbit(c, p.value)) + ".<br>" +
      '<p style="margin:6px 0 0;color:#555">Tier: RAW. ' + esc(c.punctures_source) + ". No limit tree: this curve is not in the verified cards release.</p></div>";
    p6Pop.style.display = "block";
    var x = document.getElementById("p6-pop-x");
    if (x) x.onclick = function () { p6Pop.style.display = "none"; };
  }
  function p6Draw(ctx, api) {
    var id = api && api.cls ? api.cls.id : null;
    if (id !== p6Last) { p6Last = id; if (p6Pop) p6Pop.style.display = "none"; }
    p6Items(api).forEach(function (it) {
      var q = api.toPix(it.tH);
      if (!q || q[0] < -10 || q[1] < -10 || q[0] > api.width + 10 || q[1] > api.height + 10) return;
      ctx.beginPath(); ctx.arc(q[0], q[1], 6, 0, 2 * Math.PI);
      ctx.lineWidth = 2.2; ctx.strokeStyle = "#141414"; ctx.stroke();
      ctx.lineWidth = 1.4; ctx.strokeStyle = "#f59e0b"; ctx.stroke();
    });
  }
  function p6Register() {
    addOverlay(p6Draw, { key: "markers", points: p6Items, onClick: function (it) { p6Card(it); } });
  }
  /* ---- end p6 block ---- */
  function batchLabel(c) {
    var b = DATA.batches && DATA.batches[c.batch];
    return isRaw(c) ? c.source : isP5(c) ? "family file " + ((b && b.family_label) || "p5") : "family file viewers_m4 (2026-12-11)";
  }
  function compWords(c) { return c.e ? "component " + c.e + " of 2" : ""; }
  function partnerOf(c) {
    if (!c.e) return null;
    var cen = repOf(c).census, p = null;
    DATA.classes.forEach(function (d) { if (d !== c && d.e && repOf(d).census === cen) p = d; });
    return p;
  }
  function genusWords(c) { return isAdded(c) && !isRaw(c) ? "genus " + c.genus + " (checked by one independent verifier)" : "genus " + c.genus + " (RAW)"; }

  /* ---------- state ---------- */
  var st = {
    cls: null, mem: null, tH: null, R: C.rotIdentity(), pview: null, dview: null, dinf: null,
    set: { param: { K: VIEWDEF.Kparam, delta: VIEWDEF.delta }, dyn: { K: VIEWDEF.Kdyn, delta: VIEWDEF.delta } },
    show: { markers: true, labels: true, orbit: false, bands: true, perCol: false }, orbitN: 60,
    omode: { on: false, z0: null, k: 20 }, clicked: null, folded: { p: true, d: false }, split: 0.55,
    hoverPane: null,
    dR: C.rotIdentity(), s3: { param: false, dyn: false }, rho: { param: 0, dyn: 0 }   // sphere3d: dynamical rotation D, 3D flags, radii (0 = default)
  };
  var notes = [];   // visible warnings (precision, fallback, errors)
  /* df64 dynamical pane (runs/2026-12-13-df64 REGISTRATION v2 Item 1; js/cubic_df64.js): opt-in, f32 on load. override: a map
   * given directly (test hook only), {mem, cls, struct, pre(delta)}; err: why df64 is unavailable (toggle disabled) */
  var DF = window.CubicDF64, DFS = { on: false, err: null, override: null, tolP: C.CPU.tolP };

  function fatal(msg) {
    var el = document.getElementById("errbox");
    if (el) { el.hidden = false; el.textContent = msg; }
  }
  function addNote(msg) {
    if (notes.indexOf(msg) >= 0) return;
    notes.push(msg);
    var el = $("errbox");
    el.hidden = false;
    el.innerHTML = notes.map(esc).join("<br>");
  }

  /* ---------- number formatting ---------- */
  function fnum(x, p) {
    p = p || 6;
    if (x === 0) return "0";
    var s = Math.abs(x) < 1e-4 || Math.abs(x) >= 1e6 ? x.toExponential(p - 1) : x.toPrecision(p);
    if (s.indexOf("e") < 0 && s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s;
  }
  function fcx(z, p) {
    if (!z) return "∞";
    var im = z[1], re = z[0];
    if (Math.abs(im) < 1e-14 * Math.max(1, Math.abs(re))) return fnum(re, p);
    return fnum(re, p) + (im < 0 ? " − " : " + ") + fnum(Math.abs(im), p) + "i";
  }
  function fpoly(c, v) {
    var terms = [];
    for (var i = c.length - 1; i >= 0; i--) {
      var a = c[i];
      if (typeof a !== "number") {     // a pair [re, im] (classes over Q(omega))
        if (a[1] === 0) a = a[0];
        else {
          terms.push({ neg: false, s: "(" + fcx(a, 8) + ")" + (i === 0 ? "" : " " + (i === 1 ? v : v + "^" + i)) });
          continue;
        }
      }
      if (a === 0) continue;
      var mag = Math.abs(a), mono = i === 0 ? "" : i === 1 ? v : v + "^" + i;
      var coef = (mag === 1 && i > 0) ? "" : fnum(mag, 8);
      terms.push({ neg: a < 0, s: coef + (coef && mono ? " " : "") + mono });
    }
    if (!terms.length) return "0";
    return terms.map(function (q, j) { return (j === 0 ? (q.neg ? "−" : "") : (q.neg ? " − " : " + ")) + q.s; }).join("");
  }
  function frat(r, v) {
    if (!r || r.inf) return "∞";
    var n = fpoly(r.num, v), d = fpoly(r.den, v);
    if (d === "1") return n;
    return "(" + n + ") / (" + d + ")";
  }
  function rgbCss(c) { return "rgb(" + c.map(function (x) { return Math.round(x); }).join(",") + ")"; }

  /* ---------- views ---------- */
  function classView(c) {
    var w = c.window;
    return { cx: (w[0] + w[1]) / 2, cy: (w[2] + w[3]) / 2, r: Math.max(w[1] - w[0], w[3] - w[2]) / 2 };
  }
  function fitView() {
    var f = dfam();
    if (!st.dinf) return C.fitDyn(f.cls, f.t);
    // the same fit as CubicCore.fitDyn, of the marked points and w in the view coordinate v = S^-1(z) (PARITY.md 6.2)
    var F = C.FIT, pts = C.markedPoints(f.cls, f.t).concat([C.freeCritical(f.cls, f.t)]).map(vOfZ), x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.push([0, 0]);
    pts.forEach(function (z) {
      if (!z || !(Math.sqrt(z[0] * z[0] + z[1] * z[1]) < F.maxAbs)) return;
      x0 = Math.min(x0, z[0]); x1 = Math.max(x1, z[0]); y0 = Math.min(y0, z[1]); y1 = Math.max(y1, z[1]);
    });
    var span = Math.max(x1 - x0, y1 - y0, F.minSpan) * F.factor;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, r: span / 2 };
  }
  function defaultT(c) {
    if (c.t_open) return c.t_open.slice();   // centre of the largest coloured region of the opening view
    var w = c.window;
    return [w[0] + 0.6 * (w[1] - w[0]), w[2] + 0.62 * (w[3] - w[2])];
  }

  /* ---------- cycles of the current member ---------- */
  function cycleInfo(mem, cls) {
    var mc = C.markedCycles(mem, cls);
    return { cycles: mc.cycles, cycleOf: mc.cycleOf, pts: C.cycleStructure(mem, cls) };
  }

  /* ---------- shader generation ---------- */
  var VS = "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }";

  function glslFloat(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }
  function vec3c(c) { return "vec3(" + c.map(glslFloat).join(", ") + ")"; }

  /* Layout of the parameter-plane uniforms of a member: the polynomials N0..N3, D0..D3, then w (num, den)
   * unless w is at infinity, then (num, den) of EVERY marked point unless at infinity (since 2026-12-11: the capture
   * radius and the puncture test use all marked points). polys[j] = {off, len, coeffs}: off and len in complex
   * coefficients. marked[i]: the entry of marked point i (null at infinity); pts[j]: that of marked-cycle point j
   * (the same object as marked[ptIndex[j]]). */
  function paramLayout(mem, cls) {
    var polys = [], total = 0;
    var add = function (c) { var p = { off: total, len: c.length, coeffs: c }; total += c.length; polys.push(p); return p; };
    mem.N.concat(mem.D).forEach(add);
    var rat = function (r) { return (!r || r.inf) ? null : { num: add(r.num), den: add(r.den) }; };
    var w = rat(cls.w);
    var marked = cls.marked.map(function (q) { return rat(q.pos); });
    var ptIndex = cycleInfo(mem, cls).pts.map(function (p) { return p.i; });
    return { polys: polys, total: total, w: w, marked: marked, ptIndex: ptIndex, pts: ptIndex.map(function (i) { return marked[i]; }) };
  }
  /* Taylor coefficients of a polynomial about the complex point t0 (double precision); coefficients are numbers
   * or [re, im] pairs. */
  function taylorShift(c, t0) {
    var q = c.map(C.coefPair), n = q.length, out = [];
    for (var k = 0; k < n; k++) {
      for (var i = n - 2; i >= k; i--) q[i] = C.cadd(q[i], C.cmul(q[i + 1], t0));
      out.push(q[k]);
    }
    return out;
  }

  /* palette / colour functions shared by both modes (constants from CubicCore, i.e. from the rat2 site) */
  function colourLib() {
    var L = [], P = C.PALETTE, S = C.SHADE, B = C.BANDS;
    L.push("vec3 pal(float e) {   // PALETTE[e mod 9], 0..255");
    L.push("  float m = e - 9.0 * floor((e + 0.5) / 9.0);");
    for (var i = 0; i < 8; i++) L.push("  if (m < " + glslFloat(i + 0.5) + ") return " + vec3c(P[i]) + ";");
    L.push("  return " + vec3c(P[8]) + ";");
    L.push("}");
    L.push("vec3 perColor(float p) {");
    for (var q = 2; q <= 9; q++) L.push("  if (p > " + glslFloat(q - 0.5) + " && p < " + glslFloat(q + 0.5) + ") return " + vec3c(C.PERPAL[q]) + " / 255.0;");
    L.push("  return vec3(" + glslFloat(C.GREY_OTHER) + ") / 255.0;");
    L.push("}");
    L.push("vec3 shadeT(vec3 c, float t) {");
    L.push("  float s = max(" + glslFloat(S.floor) + ", min(1.0, 1.0 - " + glslFloat(S.a) + " * log(1.0 + t) / log(" + glslFloat(S.logBase) + ")));");
    L.push("  if (uBands > 0.5) s *= " + glslFloat(B.c0) + " + " + glslFloat(B.c1) + " * cos(" + glslFloat(B.w) + " * t);");
    L.push("  return (c * s + " + glslFloat(S.grey) + " * (1.0 - s)) / 255.0;");
    L.push("}");
    L.push("vec3 greyT(float base, float t) {");
    L.push("  float v = base;");
    L.push("  if (uBands > 0.5) v = base * (" + glslFloat(B.g0) + " + " + glslFloat(B.g1) + " * cos(" + glslFloat(B.gw) + " * t)) + " +
      glslFloat(B.g2) + " * (1.0 - exp(-" + glslFloat(B.g3) + " * t));");
    L.push("  return vec3(v) / 255.0;");
    L.push("}");
    return L.join("\n");
  }

  /* ---------- BEGIN 3D sphere pre-map (sphere3d, runs/2026-12-15-sphere3d) ----------
   * Emitted only when the pane is in 3D (fragSource(..., sph = true)); the flat source is unchanged. uSph = (centre x, centre y,
   * radius) in buffer pixels; radius 0 = the flat path (used by the flat read-backs). Pixel q = (frag - centre) / radius, |q| <= 1,
   * Z = sqrt(1 - |q|^2), chart point q / (1 + Z) (front 0, limb |c| = 1, back pole infinity; |c| <= 1 on the visible side, so no
   * overflow from the pre-map). Off the disc: grey 17 (code 255 in the flat-code output). */
  function sphPremap(v, flatExpr) {
    return "  vec2 " + v + "; if (uSph.z > 0.0) { vec2 q = (gl_FragCoord.xy - uSph.xy) / uSph.z; float r2 = dot(q, q);" +
      " if (r2 > 1.0) { gl_FragColor = uFlat > 0.5 ? vec4(1.0, 0.0, 0.0, 1.0) : vec4(vec3(17.0 / 255.0), 1.0); return; }" +
      " " + v + " = uView.xy + q / (1.0 + sqrt(1.0 - r2)); } else " + v + " = " + flatExpr + ";";
  }
  /* ---------- END 3D sphere pre-map ---------- */

  /* mode "param" or "dyn". Returns fragment shader source. sph: the 3D sphere variant (block above). */
  function fragSource(mode, mem, cls, prec, sph) {
    var ci = cycleInfo(mem, cls), L = [], nPts = ci.pts.length;
    L.push("precision " + prec + " float;");
    if (sph) L.push("uniform vec3 uSph;   // 3D sphere (sphere3d)");
    L.push("uniform vec4 uView; uniform float uK; uniform float uTolP; uniform float uBands; uniform float uPerCol; uniform float uFlat;");
    L.push("vec2 cm(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }");
    L.push("float chord(vec4 Z, vec4 W) { return length(cm(Z.xy, W.zw) - cm(Z.zw, W.xy)); }");
    L.push("vec4 nrm(vec4 Z, out float ok) { float n = length(Z); ok = n > 1e-30 ? 1.0 : 0.0; return n > 1e-30 ? Z / n : vec4(0.0); }");
    L.push([
      "vec4 stepf(vec4 Z, vec2 a0, vec2 a1, vec2 a2, vec2 a3, vec2 b0, vec2 b1, vec2 b2, vec2 b3, out float ok) {",
      "  vec2 z1 = Z.xy, z2 = Z.zw; vec2 z1s = cm(z1, z1), z2s = cm(z2, z2);",
      "  vec2 m0 = cm(z2s, z2), m1 = cm(z1, z2s), m2 = cm(z1s, z2), m3 = cm(z1s, z1);",
      "  vec2 n = cm(a0, m0) + cm(a1, m1) + cm(a2, m2) + cm(a3, m3);",
      "  vec2 d = cm(b0, m0) + cm(b1, m1) + cm(b2, m2) + cm(b3, m3);",
      "  return nrm(vec4(n, d), ok);",
      "}"].join("\n"));
    L.push(colourLib());
    if (mode === "param") {
      // all polynomials in t, re-expanded about the view centre t0 (complex coefficients, double precision in JS),
      // packed two complex coefficients per vec4; the shader evaluates them at d = t - t0
      var lay = paramLayout(mem, cls);
      L.push("uniform float uDelta;");
      L.push("uniform vec4 uC[" + Math.max(1, Math.ceil(lay.total / 2)) + "];");
      var cref = function (k) { return "uC[" + Math.floor(k / 2) + "]." + (k % 2 ? "zw" : "xy"); };
      var horner = function (name, poly) {
        var s = ["vec2 " + name + " = vec2(0.0);"];
        for (var k = poly.len - 1; k >= 0; k--) s.push(name + " = cm(" + name + ", d) + " + cref(poly.off + k) + ";");
        return s.join(" ");
      };
      L.push("void coefsAt(vec2 d, out vec2 a0, out vec2 a1, out vec2 a2, out vec2 a3, out vec2 b0, out vec2 b1, out vec2 b2, out vec2 b3) {");
      ["a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3"].forEach(function (nm, j) {
        L.push("  { " + horner("h", lay.polys[j]) + " " + nm + " = h; }");
      });
      L.push("}");
      var ratCode = function (r) {   // code computing a vec4 homogeneous point in variable P
        if (!r) return "P = vec4(1.0, 0.0, 0.0, 0.0); okP = 1.0;";
        return "{ " + horner("hn", r.num) + " " + horner("hd", r.den) + " P = nrm(vec4(hn, hd), okP); }";
      };
      L.push("void main() {");
      L.push(sph ? sphPremap("d", "uView.xy + gl_FragCoord.xy * uView.zw") : "  vec2 d = uView.xy + gl_FragCoord.xy * uView.zw;   // t - t0");
      L.push("  vec2 a0, a1, a2, a3, b0, b1, b2, b3;");
      L.push("  coefsAt(d, a0, a1, a2, a3, b0, b1, b2, b3);");
      L.push("  float mx = max(max(max(max(abs(a0.x), abs(a0.y)), max(abs(a1.x), abs(a1.y))), max(max(abs(a2.x), abs(a2.y)), max(abs(a3.x), abs(a3.y)))),");
      L.push("               max(max(max(abs(b0.x), abs(b0.y)), max(abs(b1.x), abs(b1.y))), max(max(abs(b2.x), abs(b2.y)), max(abs(b3.x), abs(b3.y)))));");
      L.push("  if (mx > 0.0) { a0 /= mx; a1 /= mx; a2 /= mx; a3 /= mx; b0 /= mx; b1 /= mx; b2 /= mx; b3 /= mx; }");
      L.push("  vec4 P; float okP;");
      L.push("  " + ratCode(lay.w) + " vec4 Z = P; float okZ = mx > 0.0 ? okP : 0.0;");
      // every marked point M_i; the marked-cycle points P_j are some of them
      lay.marked.forEach(function (r, i) {
        L.push("  " + ratCode(r) + " vec4 M" + i + " = P; float oM" + i + " = okP;");
      });
      // too close to a puncture: two marked points within PUNCT (chordal) -> degenerate (dark red)
      if (lay.marked.length > 1) {
        var g = "  float gap = 1.0;";
        for (var i1 = 0; i1 < lay.marked.length; i1++) for (var i2 = i1 + 1; i2 < lay.marked.length; i2++)
          g += " if (oM" + i1 + " > 0.5 && oM" + i2 + " > 0.5) gap = min(gap, chord(M" + i1 + ", M" + i2 + "));";
        L.push(g);
        L.push("  if (gap < " + glslFloat(C.PUNCT) + ") okZ = 0.0;");
      }
      ci.pts.forEach(function (p, j) {
        L.push("  vec4 P" + j + " = M" + p.i + "; float ok" + j + " = oM" + p.i + ";");
      });
      // relative capture radii th_j = delta * min(1, min over the OTHER MARKED POINTS of chord) (2026-12-11)
      ci.pts.forEach(function (p, j) {
        var s = "  float th" + j + " = 0.0; if (ok" + j + " > 0.5) { float m = 1.0;";
        lay.marked.forEach(function (q, i) { if (i !== p.i) s += " if (oM" + i + " > 0.5) m = min(m, chord(P" + j + ", M" + i + "));"; });
        L.push(s + " th" + j + " = uDelta * m; }");
      });
    } else {
      L.push("uniform vec2 uA[4]; uniform vec2 uB[4]; uniform vec2 uSa; uniform vec2 uSb;");
      L.push("uniform vec4 uP[" + Math.max(nPts, 1) + "]; uniform float uTh[" + Math.max(nPts, 1) + "];");
      L.push("void main() {");
      L.push("  vec2 a0 = uA[0], a1 = uA[1], a2 = uA[2], a3 = uA[3], b0 = uB[0], b1 = uB[1], b2 = uB[2], b3 = uB[3];");
      L.push(sph ? sphPremap("z", "uView.xy + gl_FragCoord.xy * uView.zw") + " float okZ;" : "  vec2 z = uView.xy + gl_FragCoord.xy * uView.zw; float okZ;");
      // the view transform of the dynamical pane (PARITY.md 6.2): z = S(v) = [a v - conj(b) : b v + conj(a)]; S = identity gives [v : 1]
      L.push("  vec4 Z = nrm(vec4(cm(uSa, z) - vec2(uSb.x, -uSb.y), cm(uSb, z) + vec2(uSa.x, -uSa.y)), okZ);");
      // th_j computed in double in JS (CubicCore.thresholds); 0 for a point that is 0/0
      ci.pts.forEach(function (p, j) { L.push("  vec4 P" + j + " = uP[" + j + "]; float th" + j + " = uTh[" + j + "];"); });
    }
    // common iteration. kind: 0 undecided, 1 degenerate, 2 other (period per), 3 captured (palette entry ent)
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0, okS = 1.0;");
    L.push("  bool done = false;");
    L.push("  if (okZ < 0.5) { kind = 1.0; done = true; }");
    L.push("  vec4 Zp = Z;");
    L.push("  for (int k = 0; k <= " + KMAX + "; k++) {");
    L.push("    if (done) break;");
    L.push("    float kf = float(k);");
    L.push("    if (kf > uK) break;");
    ci.pts.forEach(function (p, j) {
      // phase = (pos - 1 - k) mod n, written as x - n floor((x + 0.5) / n) (exact for integers x)
      var phase = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" +
        glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    if (!done && th" + j + " > 0.0) { float dj = chord(Z, P" + j + "); if (dj < th" + j + ") { done = true; kind = 3.0; kk = kf;" +
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - " + (p.e === 3 ? glslFloat(1 / Math.log(3)) + " * log(" : "log2(") +
        "max(1.0, log(max(dj, 1e-30)) / log(th" + j + "))); } }");   // smooth time in log base e_c (2: log2, as before)
    });
    L.push("    if (done) break;");
    L.push("    if (k >= 2) { float dc = chord(Z, Zp); if (tconv < 0.0 && dc < " + glslFloat(C.TCONV.inside) + ") tconv = kf - 1.0;" +
      " if (tconv >= 0.0 && dc > " + glslFloat(C.TCONV.outside) + ") tconv = -1.0; }");
    L.push("    if (kf < uK) { Zp = Z; Z = stepf(Z, a0, a1, a2, a3, b0, b1, b2, b3, okS); if (okS < 0.5) { done = true; kind = 1.0; kk = kf + 1.0; } }");
    L.push("  }");
    L.push("  if (!done) {");
    L.push("    kk = uK; vec4 W = Z;");
    L.push("    for (int p = 1; p <= " + C.PERIOD_MAX + "; p++) {");
    L.push("      W = stepf(W, a0, a1, a2, a3, b0, b1, b2, b3, okS);");
    L.push("      if (okS < 0.5) { kind = 1.0; break; }");
    L.push("      if (chord(Z, W) < uTolP) { kind = 2.0; per = float(p); break; }");
    L.push("    }");
    L.push("  }");
    // flat output for the self-check: red = CubicCore.fateCode, green = min(k, 255)
    L.push("  if (uFlat > 0.5) {");
    L.push("    float code = kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0;");
    L.push("    gl_FragColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return;");
    L.push("  }");
    L.push("  vec3 col = " + vec3c(C.UNDECIDED) + " / 255.0;");
    L.push("  if (kind > 0.5 && kind < 1.5) col = " + vec3c(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + glslFloat(C.GREY_FIXED) + ", max(tconv, 0.0)) :" +
      " (uPerCol > 0.5 ? perColor(per) : greyT(" + glslFloat(C.GREY_OTHER) + ", uK));");
    L.push("  if (kind > 2.5) col = shadeT(pal(ent), max(ts, 0.0));");
    L.push("  gl_FragColor = vec4(col, 1.0);");
    L.push("}");
    return L.join("\n");
  }


  /* ---------- the overlay hook (site_build/parity/PARITY.md section 0) ---------- */
  var overlays = [], SNAP_PX = 12;
  /* addOverlay(drawFn, {key, points, hitTest, onClick}): drawFn(ctx, api) draws in the parameter pane after the built-in
   * layers while its toggle is on (key "markers" = k, the default; "labels" = l; null = always). points(api) returns
   * [{tH: [[re, im], [re, im]], ...}] in homogeneous t ([[1, 0], [0, 0]] = infinity) for click snapping (12 px);
   * hitTest(px, py, api) may replace that test (return an item with .tH, or null); onClick(item, api) runs after a click
   * snapped to the item (the picked parameter is then the item's exact tH). api.toPix(tH) maps through the inverse
   * rotation R^-1 to CSS pixels (null if not on the chart). Returns {remove(), redraw()}. */
  function addOverlay(drawFn, opts) {
    var o = { draw: drawFn, opts: opts || {} };
    overlays.push(o);
    if (left) left.request();
    return {
      remove: function () { var i = overlays.indexOf(o); if (i >= 0) overlays.splice(i, 1); if (left) left.request(); },
      redraw: function () { if (left) left.request(); }
    };
  }
  function overlayOn(o) { var k = o.opts.key === undefined ? "markers" : o.opts.key; return k === null || !!st.show[k]; }

  /* ---------- keys: one table, which also writes the key list on the page (E l.202-213; PARITY.md 2f) ---------- */
  var KEYS = [
    { keys: ["k"], what: "markers on / off (both panes)", act: function () { toggle("markers"); } },
    { keys: ["l"], what: "labels on / off", act: function () { toggle("labels"); } },
    { keys: ["w"], what: "escape-time bands on / off", act: function () { toggle("bands"); } },
    { keys: ["p"], what: "colour other attracting cycles by period (parameter pane)", act: function () { toggle("perCol"); } },
    { keys: ["o"], what: "critical orbit on / off; with the cursor over the dynamical pane also orbit mode from the point under the cursor",
      act: function () { toggle("orbit"); var v0 = st.hoverPane === right && right.cursorPx ? right.toPlane(right.cursorPx[0], right.cursorPx[1]) : null; if (v0) setOrbitMode(!st.omode.on, C.affine(zOfV(v0))); } },
    { keys: ["+", "="], what: "iterates +100 in the pane under the cursor (both panes if the cursor is over neither)", act: function () { bumpIter(C.ITER.key); } },
    { keys: ["-"], what: "iterates −100", act: function () { bumpIter(-C.ITER.key); } },
    { keys: ["z"], what: "zoom in ×1.6 at the cursor (3D: sphere larger)", act: function () { var p = st.hoverPane; if (p && p.cursorPx) p.zoomBy(p.cursorPx, ZKEY, "key"); } },
    { keys: ["x"], what: "zoom out ×1.6 at the cursor (3D: sphere smaller)", act: function () { var p = st.hoverPane; if (p && p.cursorPx) p.zoomBy(p.cursorPx, 1 / ZKEY, "key"); } },
    { keys: ["q"], what: "reset the rotation of the sphere of the pane under the cursor (the parameter pane if neither)", act: function () { resetRot(keyPane()); } },
    { keys: ["n"], what: "swap 0 and ∞ of that pane's chart (u ↦ 1/u) and centre on the former ∞", act: function () { swapPoles(keyPane()); } },
    { keys: ["s"], what: "3D sphere view on / off in that pane", act: function () { var p = keyPane(); set3D(p, !p.is3()); } },
    { keys: ["?"], what: "show this list of keys", act: function () { var k = $("keys"); if (k && k.scrollIntoView) k.scrollIntoView({ block: "center" }); } }
  ];
  var MOUSE = [
    ["drag", "pan"], ["wheel, or pinch with two fingers", "zoom about the cursor (fingers)"], ["Shift + drag", "zoom to the rectangle"],
    ["⌘/Ctrl + click", "undo the last zoom (history of 200 steps)"], ["⌘/Ctrl + Shift + click", "zoom out ×2 about the point"],
    ["double click", "recentre"], ["click, parameter pane", "choose t (snaps to a marker within 12 px)"],
    ["click, dynamical pane", "print the fate of z on the status line (orbit mode: start the orbit there)"],
    ["⌘/Ctrl + drag", "rotate the sphere of the pane (parameter t or dynamical z)"], ["Shift + click", "rotate the point (or marker) to the centre"],
    ["buttons 3D, ∞ to centre, reset rotation", "in each pane: 3D sphere view; t = ∞ or z = ∞ to the centre; rotation back to the original chart"],
    ["3D view: drag or ⌘/Ctrl + drag", "rotate the sphere (the point under the cursor follows it)"],
    ["3D view: wheel, pinch, z, x", "sphere larger or smaller"], ["3D view: Shift + click or double click", "rotate the point to the front"]
  ];
  var KEYMAP = {};
  KEYS.forEach(function (k) { k.keys.forEach(function (c) { KEYMAP[c] = k; }); });
  var ZKEY = 1.6;

  /* the symmetry lines of a map's page (p5 third fix phase): the order of the map's own portrait automorphism group
   * (member aut_order, site_p5/aut_all_p5.py) where the data has one, else the class's; and, where it is above 1, the
   * other parameters t' at which the same map appears (member aut_tprime, exact) */
  function autLines(m, c) {
    var own = m && m.aut_order !== undefined && m.aut_order !== null, n = own ? m.aut_order : c.aut_order, L = [];
    if (n > 1) L.push("<li>the portrait has " + esc(n) + " symmetries, so each map appears " + esc(n) + " times on this curve (" +
      (own ? "computed for the site from this map's portrait; not verified" : "from the computing session; not verified") + ")</li>");
    if (own && n > 1 && m.aut_tprime && m.aut_tprime.length)
      L.push("<li>the same map appears at t and at t′ = " + m.aut_tprime.map(function (x) { return esc(String(x).replace(/\*\*/g, "^").replace(/\*/g, "")); }).join(", t′ = ") + "</li>");
    return L;
  }
  window.CubicView = { fragSource: fragSource, paramLayout: paramLayout, taylorShift: taylorShift, autLines: autLines,   // exposed for inspection / tests
                       addOverlay: addOverlay, KEYS: KEYS, MOUSE: MOUSE };
  p6Register();   // p6 hook
  if (PK()) PK().attach(window.CubicView);

  /* uniform vec4 count of a fragment shader (for the budget check) */
  function uniformVectors(mode, mem, cls, sph) {
    var n = cycleInfo(mem, cls).pts.length, m = Math.max(n, 1);
    return (sph ? 7 : 6) + (mode === "param" ? 1 + Math.max(1, Math.ceil(paramLayout(mem, cls).total / 2)) : 8 + 2 * m);
  }

  /* ---------- a WebGL renderer for one canvas ---------- */
  function Renderer(canvas, mode) {
    this.canvas = canvas; this.mode = mode; this.prog = null; this.gl = null; this.ok = false;
    var opts = { antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false };
    var gl = null, ver = 0;
    try { gl = canvas.getContext("webgl2", opts); if (gl) ver = 2; } catch (e) { gl = null; }
    if (!gl) {
      try { gl = canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts); if (gl) ver = 1; } catch (e2) { gl = null; }
    }
    if (!gl) return;
    this.gl = gl; this.ver = ver;
    var hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    this.prec = hp && hp.precision > 0 ? "highp" : "mediump";
    this.maxVec = gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS);
    var vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
    this.maxDim = vp && vp[0] > 0 ? Math.min(vp[0], vp[1]) : 4096;   // the device's own limit, not a quality cap
    var vs = this.compile(gl.VERTEX_SHADER, VS);
    if (!vs) return;
    this.vs = vs;
    this.buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    this.ok = true;
  }
  Renderer.prototype.compile = function (type, src) {
    var gl = this.gl, sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      this.error = "shader compile error: " + gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };
  /* (re)build the program for a member; the program is kept when the generated source is the same (a rotation of the
   * parameter sphere changes only the uniforms once the sphere is rotated) */
  Renderer.prototype.setMember = function (mem, cls) {
    var gl = this.gl;
    if (!this.ok) return false;
    var src = fragSource(this.mode, mem, cls, this.prec, this.sph);
    if (this.prog && src === this.src) {
      this.mem = mem; this.cls = cls;
      if (this.mode === "param") this.layout = paramLayout(mem, cls);
      return true;
    }
    if (this.prog) { gl.deleteProgram(this.prog); this.prog = null; this.src = null; }
    this.error = null;
    var need = uniformVectors(this.mode, mem, cls, this.sph);
    if (need > this.maxVec) {
      this.error = "this member needs " + need + " fragment uniform vectors; the device allows " + this.maxVec;
      return false;
    }
    var fs = this.compile(gl.FRAGMENT_SHADER, src);
    if (!fs) return false;
    var p = gl.createProgram();
    gl.attachShader(p, this.vs); gl.attachShader(p, fs);
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      this.error = "shader link error: " + gl.getProgramInfoLog(p);
      gl.deleteProgram(p);
      return false;
    }
    this.prog = p; this.mem = mem; this.cls = cls; this.src = src;
    this.loc = {};
    var self = this;
    ["uView", "uK", "uTolP", "uBands", "uPerCol", "uFlat", "uDelta", "uC", "uA", "uB", "uP", "uTh", "uSa", "uSb", "uSph"].forEach(function (n) {
      self.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]");
    });
    if (this.mode === "param") this.layout = paramLayout(mem, cls);
    return true;
  };
  /* parameter plane: upload all polynomials re-expanded about the centre t0 (in the chart u when rotated) */
  Renderer.prototype.uploadParam = function (t0) {
    var gl = this.gl, lay = this.layout;
    gl.useProgram(this.prog);
    var buf = new Float32Array(4 * Math.max(1, Math.ceil(lay.total / 2)));
    lay.polys.forEach(function (p) {
      taylorShift(p.coeffs, t0).forEach(function (c, k) { buf[2 * (p.off + k)] = c[0]; buf[2 * (p.off + k) + 1] = c[1]; });
    });
    gl.uniform4fv(this.loc.uC, buf);
  };
  /* dyn mode: the coefficients at the picked parameter (double precision, normalised), the cycle points and their radii */
  Renderer.prototype.uploadDyn = function (pre) {
    var gl = this.gl;
    gl.useProgram(this.prog);
    var c = pre.coefs;
    var A = new Float32Array(8), B = new Float32Array(8);
    for (var k = 0; k < 4; k++) { A[2 * k] = c[k][0]; A[2 * k + 1] = c[k][1]; B[2 * k] = c[4 + k][0]; B[2 * k + 1] = c[4 + k][1]; }
    gl.uniform2fv(this.loc.uA, A); gl.uniform2fv(this.loc.uB, B);
    var cp = pre.cyclePts, th = pre.th;
    var n = Math.max(cp.length, 1), P = new Float32Array(4 * n), T = new Float32Array(n);
    cp.forEach(function (p, j) {
      var Z = p.pt;
      if (Z) { P[4 * j] = Z[0][0]; P[4 * j + 1] = Z[0][1]; P[4 * j + 2] = Z[1][0]; P[4 * j + 3] = Z[1][1]; T[j] = th[j]; }
    });
    gl.uniform4fv(this.loc.uP, P); gl.uniform1fv(this.loc.uTh, T);
    var S = dynS();
    gl.uniform2f(this.loc.uSa, S.a[0], S.a[1]); gl.uniform2f(this.loc.uSb, S.b[0], S.b[1]);
  };
  /* draw into the current framebuffer of size w x h, plane rectangle [x0, x0 + w dx] x [y0, y0 + h dy].
   * s = {K, delta, tolP, bands, perCol, flat} */
  Renderer.prototype.draw = function (w, h, x0, y0, dx, dy, s) {
    var gl = this.gl;
    gl.useProgram(this.prog);
    gl.viewport(0, 0, w, h);
    gl.uniform4f(this.loc.uView, x0, y0, dx, dy);
    gl.uniform1f(this.loc.uK, s.K); gl.uniform1f(this.loc.uTolP, s.tolP);
    gl.uniform1f(this.loc.uBands, s.bands ? 1 : 0); gl.uniform1f(this.loc.uPerCol, s.perCol ? 1 : 0);
    gl.uniform1f(this.loc.uFlat, s.flat ? 1 : 0);
    if (this.mode === "param") gl.uniform1f(this.loc.uDelta, s.delta);
    if (this.loc.uSph) gl.uniform3f(this.loc.uSph, s.sph ? s.sph[0] : 0, s.sph ? s.sph[1] : 0, s.sph ? s.sph[2] : 0);   // sphere3d; 0 = flat
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  /* flat render to an n x m framebuffer; returns {code, k} Uint8Arrays (row 0 = bottom) or null */
  Renderer.prototype.readFlat = function (n, x0, y0, dx, dy, s, m) {
    var gl = this.gl;
    m = m || n;
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, m, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    var out = null;
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
      this.draw(n, m, x0, y0, dx, dy, { K: s.K, delta: s.delta, tolP: s.tolP, bands: false, perCol: false, flat: true, sph: s.sph });
      var px = new Uint8Array(4 * n * m);
      gl.readPixels(0, 0, n, m, gl.RGBA, gl.UNSIGNED_BYTE, px);
      out = { code: new Uint8Array(n * m), k: new Uint8Array(n * m) };
      for (var i = 0; i < n * m; i++) { out.code[i] = px[4 * i]; out.k[i] = px[4 * i + 1]; }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
    return out;
  };

  /* ---------- the two families: the parameter pane in the chart u (t = R(u)), the dynamical pane at the picked t ---------- */
  var pfC = null, dfC = null;
  /* ---------- refinement of the resting pictures in double precision: js/refine_view.js, rule js/precise_core.js ---------- */
  var prC = null;
  function prFam() {
    if (!prC || prC.mem !== st.mem || prC.cls !== st.cls) {
      var c = {}; for (var k in st.cls) if (k !== "members") c[k] = st.cls[k];
      prC = { mem: st.mem, cls: st.cls, fam: { mem: st.mem, cls: c }, id: st.cls.id + "/" + st.mem.n, F: window.PreciseCore ? new window.PreciseCore.Family(st.mem, st.cls) : null };
    }
    return prC;
  }
  /* CubicCore.familyAt; on a map with the data pord it is re-expanded near the punctures */
  function famAt(T) { var q = st.mem && st.mem.pord ? prFam() : null; return q && q.F ? q.F.at(T) : C.familyAt(st.mem, st.cls, T); }
  /* not with df64 on; the read-outs then use the rule of the refined picture too */
  function refineOn() { return !!st.mem && !!window.RefineView && !window.RefineView.failed() && !DFS.on && !!prFam().F; }
  function refineDraw(pane, sz, v) {
    if (!window.RefineView) return;
    var u = 2 * v.r / sz.m, s = pane.settings(), bw = Math.max(8, Math.round(sz.bw)), bh = Math.max(8, Math.round(sz.bh)), ok = refineOn() && !pane.coarse && !pane.cpu && !pane.lost && sz.w >= 8 && sz.h >= 8 && pane.wrap.offsetParent !== null, q = ok ? prFam() : null;
    window.RefineView.update(pane, ok ? { fam: q.fam, id: q.id, w: sz.w, h: sz.h,
      job: { mode: pane.mode, x0: v.cx - u * sz.w / 2, y1: v.cy + u * sz.h / 2, sph: pane.is3() ? { w: sz.w, h: sz.h, rho: pane.sphRho() } : null, R: pane.mode === "param" ? st.R : dynS(), T: pane.mode === "param" ? null : st.tH,
             K: s.K, delta: s.delta, tolP: SH.tolP, bands: st.show.bands, perCol: pane.mode === "param" && st.show.perCol, nx: bw, ny: bh, dx: u * sz.w / bw, dy: u * sz.h / bh } } : null, dfSync);
  }
  function pfam() {
    if (!pfC || pfC.mem !== st.mem || pfC.cls !== st.cls || pfC.R !== st.R) pfC = { mem: st.mem, cls: st.cls, R: st.R, f: C.rotateFamily(st.mem, st.cls, st.R) };
    return pfC.f;
  }
  function dfam() {
    if (!dfC || dfC.mem !== st.mem || dfC.cls !== st.cls || dfC.tH !== st.tH) dfC = { mem: st.mem, cls: st.cls, tH: st.tH, f: famAt(st.tH), pre: {} };
    return dfC.f;
  }
  /* coefficients, cycle points and radii at the picked parameter, for a delta (cached) */
  function dynPre(delta) {
    var f = dfam(), key = String(delta);
    if (!dfC.pre[key]) {
      var cp = C.cyclePoints(f.mem, f.cls, f.t);
      dfC.pre[key] = { coefs: C.normalizeCoefs(C.coeffsAt(f.mem, f.t)), cyclePts: cp, th: C.thresholds(cp, delta) };
    }
    return dfC.pre[key];
  }
  function rotOK() { return !st.cls || st.cls.genus === 0 || st.cls.genus === undefined; }
  function rotated() { return !C.rotIsIdentity(st.R); }
  /* homogeneous t of the chart point u, and back (null = not on the chart) */
  function tOfU(u) { return rotated() ? C.rotApplyH(st.R, [u, [1, 0]]) : [u.slice(), [1, 0]]; }
  function uOfT(T) {
    if (!rotated()) return T[1][0] === 1 && T[1][1] === 0 ? T[0].slice() : C.affine(T);
    return C.affine(C.rotInvH(st.R, T));
  }
  /* the affine value of a homogeneous t (exact for [t, 1]); null at infinity */
  function tAff(T) { return T[1][0] === 1 && T[1][1] === 0 ? T[0].slice() : C.affine(C.normalize(T)); }
  function ftH(T, p) { if (!T) return "?"; var t = tAff(T); return t ? fcx(t, p) : "inf"; }   // t at infinity: "inf" (PARITY.md 3.5)

  /* ---------- "Put at ∞" (PARITY.md section 6) ---------- */
  /* the labelled points of the parameter pane: [{label, tH}], tH null = the original chart */
  function paramInfList() {
    var L = [{ label: "original chart", tH: null }], c = st.cls;
    if (!c) return L;
    if (c.punctures && c.punctures.length) {
      var own = st.mem && st.mem.punct_events;   // this map's own degree-drop statements (labels only; the points are the class's)
      c.punctures.forEach(function (p, k) {
        var ev = ((own ? own[k] : p.events) || []).join(", ");
        if (p.roots === "inf") { L.push({ label: "t = ∞: " + ev, tH: [[1, 0], [0, 0]] }); return; }
        (p.roots || []).forEach(function (r, k) {
          L.push({ label: "t = " + (p.roots.length > 1 ? fcx(r, 6) + " (root " + (k + 1) + " of " + p.factor + ")" : p.value) + ": " + ev, tH: [r.slice(), [1, 0]] });
        });
      });
    } else {
      dropPoints().forEach(function (d) { L.push({ label: "t = " + fcx(d.tH[0], 6) + ": degree drop", tH: d.tH }); });
      L.push({ label: "t = ∞ (the chart's own ∞)", tH: [[1, 0], [0, 0]] });
    }
    // labelled items of the overlays (the PCF parameters of the cards branch arrive this way)
    if (left) overlays.forEach(function (o) {
      if (!o.opts.points) return;
      try {
        (o.opts.points(overlayApi(left)) || []).forEach(function (q) { var lb = q && (q.label || q.name); if (lb && q.tH) L.push({ label: String(lb), tH: q.tH, overlay: true }); });
      } catch (e) { /* an overlay without points */ }
    });
    return L;
  }
  /* the labelled points of the dynamical pane: the marked points by name and the free critical point w */
  function dynInfList() {
    var L = [{ label: "original chart", name: null }];
    if (!st.cls) return L;
    st.cls.marked.forEach(function (m) { L.push({ label: m.name + (m.critical ? " (critical)" : " (orbit point)"), name: m.name }); });
    L.push({ label: "w (free critical point)", name: "w" });
    return L;
  }
  /* homogeneous position at the picked t of a labelled point of the dynamical pane (null if unknown or 0/0) */
  function dynPointH(name) {
    var df = dfam();
    if (name === "w") return C.freeCritical(df.cls, df.t);
    var i = st.cls.marked.map(function (m) { return m.name; }).indexOf(name);
    return i >= 0 ? C.markedPoints(df.cls, df.t)[i] : null;
  }
  /* the view transform S of the dynamical pane, z = S(v), taking the chosen point to v = infinity (cached per t and choice) */
  var dSC = { key: null, S: null };
  /* sphere3d: z = S(v) with S = S_dinf o D (D = st.dR, the hand rotation of the dynamical sphere; S unchanged while D = id) */
  function dynS() {
    var S0 = dynS0();
    return C.rotIsIdentity(st.dR) ? S0 : C.rotCompose(S0, st.dR);
  }
  function dynS0() {
    if (!st.dinf || !st.cls) return C.rotIdentity();
    var key = st.dinf + "|" + st.mem.n + "|" + JSON.stringify(st.tH);
    if (dSC.key !== key) {
      var Q = dynPointH(st.dinf), n = Q ? C.normalize(Q) : null;
      dSC = { key: key, S: n ? C.rotNormalize({ a: n[0].slice(), b: n[1].slice() }) : C.rotIdentity() };
    }
    return dSC.S;
  }
  function zOfV(v) { var S = dynS(); return C.rotIsIdentity(S) ? [v.slice(), [1, 0]] : C.rotApplyH(S, [v, [1, 0]]); }   // homogeneous z
  function vOfZ(Z) { if (!Z) return null; var S = dynS(); return C.rotIsIdentity(S) ? C.affine(Z) : C.affine(C.rotInvH(S, Z)); }
  /* parameter pane: R taking the point T to u = infinity (T null: the identity); the zoom goes back to the class window */
  function putAtInfParam(T) {
    if (!rotOK()) return;
    left.pushZoom("inf");
    st.pview = classView(st.cls);
    var n = T ? C.normalize(T) : null;
    setR(n ? C.rotNormalize({ a: n[0].slice(), b: n[1].slice() }) : C.rotIdentity());
  }
  /* dynamical pane: the choice by name (null: the original chart); the zoom goes back to a fit of the marked points */
  function putAtInfDyn(name) {
    right.pushZoom("inf");
    st.dinf = name || null;
    st.dview = fitView();
    st.clicked = null;
    writeHash(); right.request(); renderStatus(); syncInf();
  }
  /* the controls show the current choice; "rotated by hand" when R puts none of the listed points at infinity */
  function syncInf() {
    var ps = $("p-inf"), ds = $("d-inf");
    if (ps && ps.options) {
      var L = paramInfList(), cur = -1;
      var atInf = function (q) { if (!q.tH) return !rotated(); var u = uOfT(q.tH); return !u || Math.sqrt(u[0] * u[0] + u[1] * u[1]) >= 1e12; };
      // the last choice wins while it still holds (t = infinity and "original chart" both give the identity)
      L.forEach(function (q, i) { if (cur < 0 && q.label === st.pinfPick && atInf(q)) cur = i; });
      if (cur < 0 && !rotated()) cur = 0;
      L.forEach(function (q, i) { if (cur < 0 && q.tH && atInf(q)) cur = i; });
      ps.innerHTML = L.map(function (q, i) { return '<option value="' + i + '">' + esc(q.label) + "</option>"; }).join("") +
        (cur < 0 ? '<option value="-1">rotated by hand (⌘/Ctrl-drag, Shift-click)</option>' : "");
      ps.value = String(cur);
      ps.disabled = !rotOK();
    }
    if (ds && ds.options) {
      var D = dynInfList();
      ds.innerHTML = D.map(function (q) { return '<option value="' + esc(q.name || "") + '">' + esc(q.label) + "</option>"; }).join("");
      ds.value = st.dinf || "";
    }
  }

  /* ---------- one pane: canvas + overlay + interaction ---------- */
  function Pane(key, mode) {
    this.key = key; this.mode = mode;
    this.canvas = $(key + "-gl"); this.over = $(key + "-ov"); this.wrap = $(key + "-wrap");
    this.renderer = new Renderer(this.canvas, mode);
    if (this.renderer.ok) this.watchLoss();   // df64 Item 2: context loss and restore
    this.cpu = null; this.cpuGen = 0; this.pending = false; this.coarse = false; this.idleT = null;
    this.hist = []; this.zoomKind = null; this.zoomAt = 0; this.box = null; this.ptrs = {}; this.pinch = null; this.cursorPx = null;
    var self = this;
    if (!this.renderer.ok) {
      this.useCPU("WebGL is not available in this browser");
    }
    this.bind();
    window.addEventListener("resize", function () { self.request(); });
  }
  /* df64 Item 2: WEBGL_lose_context / a lost GPU: keep the context restorable; on restore rebuild the f32 renderer (same
   * generator, same source) and the df64 programs, then draw again */
  Pane.prototype.watchLoss = function () {
    var self = this, cv = this.canvas;
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); self.lost = true; });
    cv.addEventListener("webglcontextrestored", function () {
      self.lost = false; self.df = null; self.dfp = null;
      self.renderer = new Renderer(self.canvas, self.mode); self.renderer.sph = self.is3();
      var f = self.mode === "param" ? pfam() : (DFS.override ? DFS.override : { mem: st.mem, cls: st.cls });
      if (!self.renderer.ok || !self.renderer.setMember(f.mem, f.cls)) { addNote("WebGL could not be restored (" + self.renderer.error + ")."); self.useCPU("the WebGL context was lost"); }
      dfSync(); self.request();
    });
  };
  Pane.prototype.useCPU = function (why) {
    if (this.cpu) return;
    addNote("Pictures computed on the CPU at " + CPU_RES + " pixels across (" + why + ").");
    this.cpu = true;
    if (this.renderer.ok) {
      // replace the WebGL canvas: a canvas that has a WebGL context cannot give a 2-D one
      var c2 = document.createElement("canvas");
      c2.id = this.canvas.id; c2.className = this.canvas.className;
      this.canvas.parentNode.replaceChild(c2, this.canvas);
      this.canvas = c2;
    }
  };
  Pane.prototype.view = function () { return this.mode === "param" ? st.pview : st.dview; };
  Pane.prototype.setView = function (v) { if (this.mode === "param") st.pview = v; else st.dview = v; };
  Pane.prototype.settings = function () { return this.mode === "param" ? st.set.param : st.set.dyn; };
  /* CSS size of the pane (a rectangle; rat2 E l.270), the shorter side m, and the device-pixel buffer: round(CSS size x
   * devicePixelRatio) in each direction, as rat2 renders (2026-12-11, the owner: the earlier 1400-pixel cap is gone);
   * only a buffer beyond the device's MAX_VIEWPORT_DIMS is scaled down to fit */
  Pane.prototype.size = function () {
    var w = Math.max(50, Math.round(this.wrap.clientWidth || 0)), h = Math.round(this.wrap.clientHeight || 0);
    if (!(h >= 50)) h = w;
    var dpr = window.devicePixelRatio || 1, lim = this.renderer && this.renderer.maxDim || 4096;
    var sc = Math.max(w, h) * dpr > lim ? lim / Math.max(w, h) : dpr;
    return { w: w, h: h, m: Math.min(w, h), css: Math.min(w, h), dpr: dpr, bw: Math.max(1, Math.round(w * sc)), bh: Math.max(1, Math.round(h * sc)) };
  };

  /* the view {cx, cy, r}: r = half the plane extent along the shorter side, so units per CSS pixel = 2 r / m */
  Pane.prototype.toPlane = function (px, py, clamp) {   // CSS pixel offsets -> plane point (3D: null off the sphere unless clamp)
    if (this.is3()) return sphPick(this, px, py, clamp);
    var v = this.view(), s = this.size(), u = 2 * v.r / s.m;
    return [v.cx + (px - s.w / 2) * u, v.cy - (py - s.h / 2) * u];
  };
  Pane.prototype.toPix = function (z) {   // plane point -> CSS pixel (3D: null unless strictly front-facing)
    if (this.is3()) return sphPix(this, z);
    var v = this.view(), s = this.size(), u = 2 * v.r / s.m;
    return [s.w / 2 + (z[0] - v.cx) / u, s.h / 2 - (z[1] - v.cy) / u];
  };
  /* ---------- BEGIN 3D sphere geometry (sphere3d): the exact pick inverse and its forward map, double precision ----------
   * Orthographic sphere of radius rho CSS px at the pane centre. Pick: q = ((px - W/2) / rho, (H/2 - py) / rho), |q| <= 1,
   * c = q / (1 + sqrt(1 - |q|^2)) (null off the disc; clamp: to the limb). Forward: c -> centre + rho 2c / (1 + |c|^2), only
   * where the sphere normal is strictly front-facing, n_z = (1 - |c|^2) / (1 + |c|^2) >= 1e-6 (the same test for drawing and
   * picking, since both go through toPix). The chart point c is u (parameter pane) or v (dynamical pane). */
  Pane.prototype.is3 = function () { return !!st.s3[this.mode]; };
  Pane.prototype.sphRho = function () { return st.rho[this.mode] || 0.46 * this.size().m; };
  var SPH_NZ = 1e-6, SPH_BG = 17;
  function sphPick(pane, px, py, clamp) {
    var s = pane.size(), R0 = pane.sphRho(), qx = (px - s.w / 2) / R0, qy = (s.h / 2 - py) / R0, r2 = qx * qx + qy * qy;
    if (r2 > 1) { if (!clamp) return null; var r = Math.sqrt(r2); qx /= r; qy /= r; r2 = 1; }
    var Z = Math.sqrt(Math.max(0, 1 - r2));
    return [qx / (1 + Z), qy / (1 + Z)];
  }
  function sphPix(pane, c) {
    if (!c) return null;
    var n = c[0] * c[0] + c[1] * c[1];
    if (!((1 - n) / (1 + n) >= SPH_NZ)) return null;
    var s = pane.size(), R0 = pane.sphRho();
    return [s.w / 2 + R0 * 2 * c[0] / (1 + n), s.h / 2 - R0 * 2 * c[1] / (1 + n)];
  }
  /* the uniform uSph for a buffer of bw x bh pixels */
  function sphUniform(pane, bw, bh) { var s = pane.size(); return [bw / 2, bh / 2, pane.sphRho() * bw / s.w]; }
  /* ---------- END 3D sphere geometry ---------- */
  Pane.prototype.request = function () {
    var self = this;
    if (this.pending) return;
    this.pending = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () { self.pending = false; self.render(); });
  };
  /* E l.113-114: while moving, 0.4 x resolution and at most 150 iterates; full quality 220 ms after the last move */
  Pane.prototype.moved = function () {
    var self = this;
    this.coarse = true;
    if (this.idleT) clearTimeout(this.idleT);
    this.idleT = setTimeout(function () { self.idleT = null; self.coarse = false; self.request(); }, C.COARSE.idleMs);
    this.request();
  };
  Pane.prototype.drawSettings = function () {
    var s = this.settings();
    return { K: this.coarse ? Math.min(s.K, C.COARSE.K) : s.K, delta: s.delta, tolP: SH.tolP,
             bands: st.show.bands, perCol: this.mode === "param" && st.show.perCol, flat: false };
  };
  Pane.prototype.render = function () {
    var sz = this.size(), v = this.view();
    this.canvas.style.width = this.over.style.width = sz.w + "px";
    this.canvas.style.height = this.over.style.height = sz.h + "px";
    refineDraw(this, sz, v);
    if (!this.cpu && this.renderer.prog && !this.lost) {
      var sc = this.coarse ? C.COARSE.scale : 1;
      var bw = Math.max(8, Math.round(sc * sz.bw)), bh = Math.max(8, Math.round(sc * sz.bh));
      if (this.canvas.width !== bw || this.canvas.height !== bh) { this.canvas.width = bw; this.canvas.height = bh; }
      var u = 2 * v.r / sz.m, dx = u * sz.w / bw, dy = u * sz.h / bh, s = this.drawSettings();
      if (this.is3()) {   // sphere3d: chart points from the sphere, Taylor centre 0
        s.sph = sphUniform(this, bw, bh);
        if (this.mode === "dyn") this.renderer.uploadDyn(dynPre(s.delta)); else this.renderer.uploadParam([0, 0]);
        this.renderer.draw(bw, bh, 0, 0, dx, dy, s);
      } else if (this.mode === "dyn" && DFS.on && dfReady(this)) {
        dfDraw(this, bw, bh, v.cx - u * sz.w / 2, v.cy - u * sz.h / 2, dx, dy, s);
      } else if (this.mode === "param" && DFS.on && dfReadyP(this)) {
        dfDrawP(this, bw, bh, -u * sz.w / 2, -u * sz.h / 2, dx, dy, s, [v.cx, v.cy]);
      } else if (this.mode === "dyn") {
        this.renderer.uploadDyn(dynPre(s.delta));
        this.renderer.draw(bw, bh, v.cx - u * sz.w / 2, v.cy - u * sz.h / 2, dx, dy, s);
      } else {
        this.renderer.uploadParam([v.cx, v.cy]);
        this.renderer.draw(bw, bh, -u * sz.w / 2, -u * sz.h / 2, dx, dy, s);
      }
    } else if (this.cpu) {
      this.renderCPU();
    }
    this.drawOverlay();
  };
  Pane.prototype.renderCPU = function () {
    var self = this, gen = ++this.cpuGen, sz = this.size(), v = this.view();
    var nx = CPU_RES, ny = Math.max(8, Math.round(CPU_RES * sz.h / sz.w));
    if (ny > CPU_RES) { ny = CPU_RES; nx = Math.max(8, Math.round(CPU_RES * sz.w / sz.h)); }
    if (this.canvas.width !== nx || this.canvas.height !== ny) { this.canvas.width = nx; this.canvas.height = ny; }
    var ctx = this.canvas.getContext("2d"), img = ctx.createImageData(nx, ny);
    var s = this.drawSettings(), opts = { K: s.K, delta: s.delta, tolP: s.tolP };
    var copt = { bands: s.bands, perCol: s.perCol, K: s.K }, pf = null, df = null;
    if (this.mode === "dyn") {
      df = dfam();
      var pre = dynPre(s.delta);
      opts.coefs = pre.coefs; opts.cyclePts = pre.cyclePts; opts.th = pre.th;
    } else pf = pfam();
    var u = 2 * v.r / sz.m, dx = u * sz.w / nx, dy = u * sz.h / ny, x0 = v.cx - u * sz.w / 2, y1 = v.cy + u * sz.h / 2, row = 0;
    function chunk() {
      if (gen !== self.cpuGen) return;
      var stop = Math.min(ny, row + 8);
      for (; row < stop; row++) {
        var y0r = y1 - (row + 0.5) * dy;
        for (var col = 0; col < nx; col++) {
          var x = x0 + (col + 0.5) * dx, y = y0r, f;
          if (self.is3()) {   // sphere3d
            var c3 = sphPick(self, (col + 0.5) * sz.w / nx, (row + 0.5) * sz.h / ny), o3 = 4 * (row * nx + col);
            if (!c3) { img.data[o3] = img.data[o3 + 1] = img.data[o3 + 2] = SPH_BG; img.data[o3 + 3] = 255; continue; }
            x = c3[0]; y = c3[1];
          }
          try {
            f = self.mode === "param" ? C.paramFate(pf.mem, pf.cls, [x, y], opts) : C.fate(df.mem, df.cls, df.t, zOfV([x, y]), opts);
          } catch (e) { f = { kind: "degenerate", k: 0 }; }
          var rgb = C.colourOf(f, copt), o = 4 * (row * nx + col);
          img.data[o] = Math.round(rgb[0]); img.data[o + 1] = Math.round(rgb[1]); img.data[o + 2] = Math.round(rgb[2]); img.data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (row < ny) setTimeout(chunk, 0);
    }
    chunk();
  };

  /* marker and label styles: E l.232-233, l.250-254; a 3 px dark halo under each dot (brief, 2026-12-11) */
  var MARK = { r: 5, fill: "#ffffff", tail: "#b0b0b0", outline: "#141414", lw: 1.2, w: "#ffe650",
               font: "600 12px system-ui, -apple-system, sans-serif", halo: "rgba(0,0,0,.85)", haloW: 3, dx: 8 };
  function marker(ctx, p, fill) {
    ctx.strokeStyle = MARK.halo; ctx.lineWidth = MARK.haloW;
    ctx.beginPath(); ctx.arc(p[0], p[1], MARK.r + 0.6, 0, 2 * Math.PI); ctx.stroke();
    ctx.fillStyle = fill; ctx.strokeStyle = MARK.outline; ctx.lineWidth = MARK.lw;
    ctx.beginPath(); ctx.arc(p[0], p[1], MARK.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
  }
  function label(ctx, s, x, y, fill) {
    ctx.font = MARK.font; ctx.textBaseline = "middle";
    ctx.lineWidth = MARK.haloW; ctx.strokeStyle = MARK.halo; ctx.lineJoin = "round"; ctx.strokeText(s, x, y);
    ctx.fillStyle = fill; ctx.fillText(s, x, y);
  }
  function overlayApi(pane) {
    var sz = pane.size();
    return {
      toPix: function (T) { var u = uOfT(T); return u ? pane.toPix(u) : null; },
      tOf: function (px, py) { return tOfU(pane.toPlane(px, py)); },
      cls: st.cls, mem: st.mem, show: st.show, style: MARK, marker: marker, label: label, width: sz.w, height: sz.h, R: st.R, tH: st.tH
    };
  }
  /* the degree-drop roots as snap targets (homogeneous t) */
  function dropPoints() {
    return ((st.mem && st.mem.drops || st.cls.drops || {}).roots || []).map(function (r) { return { kind: "degree drop", tH: [r.slice(), [1, 0]] }; });
  }
  /* the rings: the honest punctures of this map (t = ∞ included); without that data, the degree-drop roots */
  function ringPoints() { return (PK() && st.cls && st.mem && PK().honest(st.cls.id, st.mem.n)) || dropPoints(); }
  /* the nearest snap target within 12 px of (px, py): built-in rings and every overlay's points / hitTest */
  function snapParam(pane, px, py) {
    var api = overlayApi(pane), best = null, bd = SNAP_PX;
    var consider = function (item, T, o) {
      if (!T) return;
      var p = api.toPix(T);
      if (!p) return;
      var d = Math.sqrt((p[0] - px) * (p[0] - px) + (p[1] - py) * (p[1] - py));
      if (d <= bd) { bd = d; best = { item: item, tH: T, overlay: o }; }
    };
    if (st.show.markers) ringPoints().forEach(function (d) { consider(d, d.tH, null); });
    overlays.forEach(function (o) {
      if (!overlayOn(o)) return;
      try {
        if (o.opts.hitTest) { var it = o.opts.hitTest(px, py, api); if (it) consider(it, it.tH, o); }
        else if (o.opts.points) (o.opts.points(api) || []).forEach(function (q) { consider(q, q.tH, o); });
      } catch (e) { addNote("An overlay failed its hit test: " + e.message); }
    });
    return best;
  }
  Pane.prototype.drawOverlay = function () {
    var sz = this.size(), ov = this.over, nw = Math.round(sz.w * sz.dpr), nh = Math.round(sz.h * sz.dpr);
    if (ov.width !== nw || ov.height !== nh) { ov.width = nw; ov.height = nh; }
    var ctx = ov.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, nw, nh);
    ctx.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    var self = this, inside = function (p) { return p && p[0] > -20 && p[1] > -20 && p[0] < sz.w + 20 && p[1] < sz.h + 20; };
    if (this.is3()) sphShade(ctx, this);   // sphere3d: depth cue on the overlay only (GL colours untouched)
    if (this.mode === "param") {
      var api = overlayApi(this);
      if (st.show.markers) {
        ringPoints().forEach(function (d) {
          var p = api.toPix(d.tH);
          if (!inside(p)) return;
          ctx.strokeStyle = "rgba(0,0,0,0.7)"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
        });
      }
      var q = api.toPix(st.tH);
      if (inside(q)) {
        [["rgba(0,0,0,0.75)", 3.5], ["#fff", 1.5]].forEach(function (s) {
          ctx.strokeStyle = s[0]; ctx.lineWidth = s[1];
          ctx.beginPath(); ctx.moveTo(q[0] - 8, q[1]); ctx.lineTo(q[0] + 8, q[1]);
          ctx.moveTo(q[0], q[1] - 8); ctx.lineTo(q[0], q[1] + 8); ctx.stroke();
        });
      }
      overlays.forEach(function (o) {
        if (!overlayOn(o)) return;
        ctx.save();
        try { o.draw(ctx, api); } catch (e) { addNote("An overlay failed to draw: " + e.message); }
        ctx.restore();
      });
      this.drawBox(ctx);
      return;
    }
    var df = dfam();
    // critical orbit (E l.253-254): polyline rgba(255,230,80,.75) 1 px and 3 x 3 squares #ffe650
    if (st.show.orbit) {
      var orb = C.criticalOrbit(df.mem, df.cls, df.t, st.orbitN).map(vOfZ), prev = null;
      ctx.strokeStyle = "rgba(255,230,80,.75)"; ctx.lineWidth = 1;
      ctx.beginPath();
      orb.forEach(function (z) {
        if (!z) { prev = null; return; }
        var p = self.toPix(z);
        if (!p) { prev = null; return; }   // 3D: back side
        if (prev) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
        prev = p;
      });
      ctx.stroke();
      ctx.fillStyle = "#ffe650";
      orb.forEach(function (z) { if (z) { var p = self.toPix(z); if (p && inside(p)) ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); } });
    }
    // orbit mode (E l.255-256): segments 1.4 px white over 3.2 px rgba(0,0,0,.6); z0 r 4.5 #ff3b6b, others r 2.6 white;
    // labels z_i (600 11px) at the ends, or all if at most 12 points
    if (st.omode.on && st.omode.z0) {
      var pts = orbitFrom(st.omode.z0, st.omode.k).map(function (Z) { var a = vOfZ(Z); return a ? self.toPix(a) : null; });
      [["rgba(0,0,0,.6)", 3.2], ["#fff", 1.4]].forEach(function (sty) {
        ctx.strokeStyle = sty[0]; ctx.lineWidth = sty[1]; ctx.beginPath();
        var pv = null;
        pts.forEach(function (p) { if (!p) { pv = null; return; } if (pv) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); pv = p; });
        ctx.stroke();
      });
      pts.forEach(function (p, i) {
        if (!p || !inside(p)) return;
        ctx.fillStyle = i === 0 ? "#ff3b6b" : "#fff"; ctx.strokeStyle = "rgba(0,0,0,.7)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(p[0], p[1], i === 0 ? 4.5 : 2.6, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
      });
      ctx.font = "600 11px system-ui, -apple-system, sans-serif"; ctx.textBaseline = "middle";
      pts.forEach(function (p, i) {
        if (!p || !inside(p) || !(pts.length <= 12 || i === 0 || i === pts.length - 1)) return;
        ctx.lineWidth = 3; ctx.strokeStyle = MARK.halo; ctx.strokeText("z" + i, p[0] + 7, p[1]);
        ctx.fillStyle = "#fff"; ctx.fillText("z" + i, p[0] + 7, p[1]);
      });
    }
    var mpts = C.markedPoints(df.cls, df.t), cyc = C.markedCycles(st.mem, st.cls).cycleOf;
    if (st.show.markers) {
      st.cls.marked.forEach(function (m, i) {
        var a = vOfZ(mpts[i]);
        if (!a) return;
        var p = self.toPix(a), fill = cyc[i] >= 0 ? MARK.fill : MARK.tail;
        if (!inside(p)) return;
        marker(ctx, p, fill);
        if (st.show.labels) label(ctx, m.name, p[0] + MARK.dx, p[1], fill);
      });
    }
    var w = vOfZ(C.freeCritical(df.cls, df.t));     // always drawn, as on the rat2 site (E l.252)
    if (w) {
      var pw = this.toPix(w);
      if (inside(pw)) {
        marker(ctx, pw, MARK.w);
        if (st.show.labels) label(ctx, "w", pw[0] + MARK.dx, pw[1], MARK.w);
      }
    }
    this.drawBox(ctx);
  };
  /* sphere3d: limb ring and radial gradient on the overlay (as the rat2 viewer) */
  function sphShade(ctx, pane) {
    var s = pane.size(), R0 = pane.sphRho(), g = ctx.createRadialGradient(s.w / 2 - 0.35 * R0, s.h / 2 - 0.35 * R0, 0.1 * R0, s.w / 2, s.h / 2, R0);
    g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(0.7, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.w / 2, s.h / 2, R0, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke();
  }
  /* the Shift-drag rectangle: dashed white [5, 4] 1.5 px, then dashed black offset 4.5 (E l.186) */
  Pane.prototype.drawBox = function (ctx) {
    if (!this.box || !ctx.setLineDash) return;
    var a = this.box[0], b = this.box[1];
    ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#fff"; ctx.lineDashOffset = 0; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeStyle = "#000"; ctx.lineDashOffset = 4.5; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.setLineDash([]);
  };
  /* the orbit z0, f(z0), ..., f^k(z0) of a point of the dynamical plane (homogeneous) */
  function orbitFrom(z0, k) {
    var pre = dynPre(st.set.dyn.delta), Z = C.normalize([z0, [1, 0]]), out = [];
    for (var i = 0; i <= k && Z; i++) { out.push(Z); Z = C.step(pre.coefs, Z); }
    return out;
  }

  /* ---------- zoom (E l.183-196): history, keys, box, unzoom, pinch ---------- */
  function copyView(v) { return { cx: v.cx, cy: v.cy, r: v.r }; }
  Pane.prototype.pushZoom = function (kind) {
    var now = Date.now(), merge = (kind === "wheel" || kind === "pinch") && this.zoomKind === kind && now - this.zoomAt < 600;
    if (!merge) { this.hist.push(copyView(this.view())); if (this.hist.length > 200) this.hist.shift(); }
    this.zoomKind = kind; this.zoomAt = now;
  };
  Pane.prototype.undoZoom = function () {
    if (this.is3() || !this.hist.length) return false;
    this.setView(this.hist.pop()); this.zoomKind = null;
    this.moved(); writeHash();
    return true;
  };
  /* zoom by the factor f (> 1: in) about the CSS point p; upp clamped */
  Pane.prototype.zoomBy = function (p, f, kind) {
    if (this.is3()) { this.setRho(this.sphRho() * f); return; }   // sphere3d: the sphere radius
    var z = this.toPlane(p[0], p[1]), v = this.view(), sz = this.size(), lim = UPP[this.mode];
    var upp = 2 * v.r / sz.m, nu = Math.max(lim[0], Math.min(lim[1], upp / f)), s = nu / upp;
    if (dfActive(this)) {     // df64 clamp at the new centre (absolute; parameter pane: t0), solved by fixed-point iteration
      var nu0 = Math.min(lim[1], upp / f);
      nu = nu0;
      for (var it = 0; it < 4; it++) { s = nu / upp; nu = Math.max(DF.clampUpp([z[0] + (v.cx - z[0]) * s, z[1] + (v.cy - z[1]) * s]), nu0); }
      s = nu / upp;
    }
    this.pushZoom(kind);
    this.setView({ cx: z[0] + (v.cx - z[0]) * s, cy: z[1] + (v.cy - z[1]) * s, r: v.r * s });
    this.moved(); writeHash();
  };
  /* Shift-drag: centre = rectangle centre, upp *= max(rw / W, rh / H) (E l.186) */
  Pane.prototype.boxZoom = function (a, b) {
    var sz = this.size(), v = this.view(), lim = UPP[this.mode];
    var c = this.toPlane((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), upp = 2 * v.r / sz.m;
    var nu = Math.max(lim[0], Math.min(lim[1], upp * Math.max(Math.abs(b[0] - a[0]) / sz.w, Math.abs(b[1] - a[1]) / sz.h)));
    if (dfActive(this)) nu = Math.max(DF.clampUpp(c), Math.min(lim[1], upp * Math.max(Math.abs(b[0] - a[0]) / sz.w, Math.abs(b[1] - a[1]) / sz.h)));
    this.pushZoom("box");
    this.setView({ cx: c[0], cy: c[1], r: nu * sz.m / 2 });
    this.moved(); writeHash();
  };

  Pane.prototype.bind = function () {
    var self = this, el = this.over, drag = null;
    var off = function (e) { var r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    var nPtr = function () { return Object.keys(self.ptrs).length; };
    var dist = function (a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); };
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      var p = off(e);
      self.ptrs[e.pointerId] = p;
      try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
      if (nPtr() === 2) {     // pinch (E l.191): two pointers
        var ids = Object.keys(self.ptrs), a = self.ptrs[ids[0]], b = self.ptrs[ids[1]], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        self.pinch = { d0: Math.max(1, dist(a, b)), v0: copyView(self.view()), z0: self.toPlane(mid[0], mid[1], true), rho0: self.sphRho() };
        self.pushZoom("pinch");
        drag = null; self.box = null;
        return;
      }
      if (nPtr() > 2) return;
      var meta = !!(e.metaKey || e.ctrlKey);
      var mode = e.shiftKey ? "box" : ((meta || self.is3()) && self.canRot() ? "rotate" : "pan");   // sphere3d: both panes; 3D: any drag rotates
      drag = { start: p, last: p, moved: false, id: e.pointerId, mode: mode, meta: meta };
    });
    el.addEventListener("pointermove", function (e) {
      var p = off(e);
      st.hoverPane = self; self.cursorPx = p;
      if (self.ptrs[e.pointerId]) self.ptrs[e.pointerId] = p;
      if (self.pinch && nPtr() === 2) {
        var ids = Object.keys(self.ptrs), a = self.ptrs[ids[0]], b = self.ptrs[ids[1]], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        var lim = UPP[self.mode], sz = self.size(), pz = self.pinch;
        if (self.is3()) { self.setRho(pz.rho0 * Math.max(1, dist(a, b)) / pz.d0); return; }   // sphere3d
        var upp = Math.max(lim[0], Math.min(lim[1], 2 * pz.v0.r / sz.m * pz.d0 / Math.max(1, dist(a, b))));
        if (dfActive(self)) {
          var up0 = Math.min(lim[1], 2 * pz.v0.r / sz.m * pz.d0 / Math.max(1, dist(a, b)));
          upp = up0;
          for (var it = 0; it < 4; it++) upp = Math.max(DF.clampUpp([pz.z0[0] - (mid[0] - sz.w / 2) * upp, pz.z0[1] + (mid[1] - sz.h / 2) * upp]), up0);
        }
        // the plane point under the first midpoint stays under the current midpoint
        self.setView({ cx: pz.z0[0] - (mid[0] - sz.w / 2) * upp, cy: pz.z0[1] + (mid[1] - sz.h / 2) * upp, r: upp * sz.m / 2 });
        self.pushZoom("pinch");
        self.moved(); writeHash();
        return;
      }
      self.hover(p);
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.abs(p[0] - drag.start[0]) + Math.abs(p[1] - drag.start[1]) > 4) drag.moved = true;
      if (!drag.moved) return;
      if (drag.mode === "pan") {
        var v = self.view(), s = self.size(), k = 2 * v.r / s.m;
        self.setView({ cx: v.cx - (p[0] - drag.last[0]) * k, cy: v.cy + (p[1] - drag.last[1]) * k, r: v.r });
        drag.last = p;
        self.moved();
        writeHash();
      } else if (drag.mode === "rotate") {
        // trackball (PARITY.md 3.2): the sphere point under the cursor follows it along the great circle
        var u0 = self.toPlane(drag.last[0], drag.last[1], true), u1 = self.toPlane(p[0], p[1], true);
        rotatePane(self, C.rotTaking(u1, u0), true);
        drag.last = p;
      } else if (drag.mode === "box" && !self.is3()) {
        self.box = [drag.start, p];
        self.drawOverlay();
      }
    });
    var end = function (e) {
      delete self.ptrs[e.pointerId];
      if (self.pinch) { if (nPtr() < 2) self.pinch = null; drag = null; return; }
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (e.type !== "pointerup") { if (self.box) { self.box = null; self.drawOverlay(); } return; }
      var p = off(e);
      if (d.mode === "box") {
        self.box = null;
        if (Math.abs(p[0] - d.start[0]) > 8 && Math.abs(p[1] - d.start[1]) > 8) { if (!self.is3()) self.boxZoom(d.start, p); }
        else if (d.meta) self.zoomBy(d.start, 0.5, "unzoom");        // ⌘/Ctrl-Shift-click: zoom out by 2 (E l.188)
        else if (self.canRot()) rotateToCentre(self, d.start);       // Shift-click (PARITY.md 3.2; sphere3d: both panes)
        else self.drawOverlay();
        return;
      }
      if (d.moved) { if (d.mode === "rotate") afterRotationOf(self); return; }
      if (d.meta) { self.undoZoom(); return; }
      if (self.is3() && !self.toPlane(d.start[0], d.start[1])) return;   // sphere3d: a click off the sphere picks nothing                        // ⌘/Ctrl-click: undo the last zoom (E l.189)
      if (self.mode === "param") paramClick(self, d.start); else dynClick(self, d.start);
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("pointerleave", function () { $(self.key + "-cursor").textContent = ""; if (st.hoverPane === self) st.hoverPane = null; });
    el.addEventListener("contextmenu", function (e) { if (e.ctrlKey || e.metaKey) e.preventDefault(); });   // Ctrl-click on macOS
    el.addEventListener("dblclick", function (e) {
      if (self.is3()) { if (self.toPlane(off(e)[0], off(e)[1])) rotateToCentre(self, off(e)); e.preventDefault(); return; }   // sphere3d: to the front
      var p = self.toPlane(off(e)[0], off(e)[1]), v = self.view();
      self.setView({ cx: p[0], cy: p[1], r: v.r });
      self.request(); writeHash();
      e.preventDefault();
    });
    // wheel zoom about the cursor: upp *= exp(0.0015 dY), dY in pixels (lines x 33, pages x 400), upp clamped (E l.183-184);
    // a run of wheel events less than 600 ms apart is one step of the zoom history
    el.addEventListener("wheel", function (e) {
      e.preventDefault();
      var p = off(e), dY = e.deltaY * (e.deltaMode === 1 ? WHEEL.lines : e.deltaMode === 2 ? WHEEL.pages : 1);
      self.zoomBy(p, Math.exp(-WHEEL.k * dY), "wheel");
      self.hover(p);
    }, { passive: false });
  };
  Pane.prototype.hover = function (p) {
    var z = this.toPlane(p[0], p[1]), f, s = this.settings(), opts = { K: s.K, delta: s.delta, tolP: C.CPU.tolP }, txt;
    try {
      // the original family at t = R(u) (PARITY.md 6.1), so that the read-out is the core's fate at t itself
      if (this.mode === "param") { var ro = refineOn(), fa = famAt(tOfU(z)); if (ro) opts.tolP = SH.tolP; f = ro ? prFam().F.paramFate(tOfU(z), opts) : C.paramFate(fa.mem, fa.cls, fa.t, opts); }
      else f = dynFate(zOfV(z), s);
    } catch (e) { f = null; }
    if (!z) { $(this.key + "-cursor").textContent = ""; return; }   // sphere3d: off the sphere
    if (this.mode === "param") txt = "t = " + ftH(tOfU(z), 5) + (rotated() ? " (u = " + fcx(z, 5) + ")" : "");
    else txt = "z = " + fcx(C.affine(zOfV(z)), 5) + (st.dinf ? " (v = " + fcx(z, 5) + ")" : "");
    $(this.key + "-cursor").textContent = txt + (f ? "   ·   " + fateWords(f, this.mode) + " (double precision, K = " + s.K + ")" : "");
  };
  function dynFate(Z, s) {   // Z homogeneous
    if (refineOn()) {
      var q = prFam();
      if (!q.D || q.D.tH !== st.tH || q.D.delta !== s.delta) q.D = { tH: st.tH, delta: s.delta, D: q.F.dyn(st.tH, s.delta) };
      return q.F.dynFate(q.D.D, Z, { K: s.K, delta: s.delta, tolP: SH.tolP });
    }
    var df = dfam(), pre = dynPre(s.delta);
    return C.fate(df.mem, df.cls, df.t, Z, { K: s.K, delta: s.delta, tolP: C.CPU.tolP, coefs: pre.coefs, cyclePts: pre.cyclePts, th: pre.th });
  }
  function fateWords(f, mode) {
    if (f.kind === "cycle") {
      var cyc = C.markedCycles(st.mem, st.cls).cycles[f.cyc], nm = st.cls.marked[f.i].name;
      return C.PALETTE_NAMES[f.entry % 9] + ": reaches " + nm + " after " + f.k + (f.k === 1 ? " step" : " steps") +
        (cyc.length > 1 ? " (cycle " + cyc.map(function (i) { return st.cls.marked[i].name; }).join(" → ") + ")" : "");
    }
    if (f.kind === "other") {
      return f.period === 1 ? "dark grey: attracted to a fixed point that is not marked" :
        (mode !== "dyn" && st.show.perCol && C.PERPAL[f.period] ? "pastel" : "grey") + ": another attracting cycle, period " + f.period;
    }
    if (f.kind === "degenerate") return f.puncture ? "dark red: too close to a puncture (two marked points within " + C.PUNCT + ")" :
      "dark red: degenerate (the map has lower degree here)";
    return "near-black: undecided";
  }

  /* ---------- clicks ---------- */
  function paramClick(pane, p) {
    var best = snapParam(pane, p[0], p[1]), u = best ? null : pane.toPlane(p[0], p[1]);
    if (!best && !u) return;   // sphere3d: off the sphere
    selectT(best ? best.tH : tOfU(u));
    if (best && best.overlay && best.overlay.opts.onClick) {
      try { best.overlay.opts.onClick(best.item, overlayApi(pane)); } catch (e) { addNote("An overlay failed on a click: " + e.message); }
    }
  }
  function dynClick(pane, p) {
    var v = pane.toPlane(p[0], p[1]);
    if (!v) return;   // sphere3d: off the sphere
    var Z = zOfV(v), z = C.affine(Z), f = null;   // z = S(v) (PARITY.md 6.2)
    try { f = dynFate(Z, st.set.dyn); } catch (e) { f = null; }
    st.clicked = { z: z, f: f };
    if (st.omode.on && z) st.omode.z0 = z;
    renderStatus(); right.request();
  }

  /* ---------- rotation of the parameter sphere (PARITY.md section 3) ---------- */
  function setR(R, dragging) {
    st.R = C.rotIsIdentity(R) ? C.rotIdentity() : R;
    syncParamRenderer();
    if (dragging) left.moved(); else { left.request(); afterRotation(); }
  }
  function afterRotation() { writeHash(); renderStatus(); selfCheckLater(); syncInf(); }
  function syncParamRenderer() {
    if (left.cpu) return;
    var pf = pfam();
    if (!left.renderer.setMember(pf.mem, pf.cls)) {
      addNote("WebGL could not draw this member (" + left.renderer.error + ").");
      left.useCPU("the shader failed");
    }
    dfSync();
  }
  /* Shift-click: the point (or, parameter pane, the marker within 12 px) to the view centre (3D: the sphere front) */
  function rotateToCentre(pane, p) {
    var best = pane.mode === "param" ? snapParam(pane, p[0], p[1]) : null, u = best ? uOfT(best.tH) : pane.toPlane(p[0], p[1]);
    if (!u) return;
    rotatePane(pane, C.rotTaking(paneCentre(pane), u));
  }
  /* u -> 1/u (rotation by pi about the real axis), and the view centred on the former infinity (u = 0); sphere3d: either pane */
  function swapPoles(pane) {
    pane = pane || left;
    if (!pane.canRot()) return;
    var v = pane.view();
    pane.setView({ cx: 0, cy: 0, r: v.r });
    rotatePane(pane, C.ROT_SWAP);
  }

  /* ---------- BEGIN sphere3d: rotation of either sphere, "∞ to centre", 3D on / off ---------- */
  Pane.prototype.canRot = function () { return this.mode === "dyn" || rotOK(); };
  /* the chart point at the view centre (3D: the sphere front, 0) */
  function paneCentre(pane) { var v = pane.view(); return pane.is3() ? [0, 0] : [v.cx, v.cy]; }
  /* compose the pane's rotation on the right with X: parameter t = R(X(u)), dynamical z = S_dinf(D(X(v))) */
  function rotatePane(pane, X, dragging) {
    if (pane.mode === "param") setR(C.rotCompose(st.R, X), dragging);
    else setD(C.rotCompose(st.dR, X), dragging);
  }
  function setD(D, dragging) {
    st.dR = C.rotIsIdentity(D) ? C.rotIdentity() : D;
    if (dragging) right.moved(); else { right.request(); afterRotationOf(right); }
  }
  function afterRotationOf(pane) { if (pane.mode === "param") afterRotation(); else { writeHash(); renderStatus(); syncSphereBars(); } }
  /* t = infinity (parameter) or z = infinity (dynamical) to the view centre / sphere front */
  function infToCentre(pane) {
    if (!pane.canRot()) return;
    var INF = [[1, 0], [0, 0]], c = pane.mode === "param" ? uOfT(INF) : vOfZ(INF);   // null: the chart's own infinity
    rotatePane(pane, C.rotTaking(paneCentre(pane), c));
  }
  /* reset: R = id (parameter); D = id and no "put at ∞" choice (dynamical) */
  function resetRot(pane) {
    if (!pane.canRot()) return;
    if (pane.mode === "param") { setR(C.rotIdentity()); return; }
    st.dinf = null; syncInf();
    setD(C.rotIdentity());
  }
  Pane.prototype.setRho = function (r) {
    var m = this.size().m;
    st.rho[this.mode] = Math.max(0.1 * m, Math.min(200 * m, r));
    this.moved(); writeHash();
  };
  /* 3D on / off. Entering rotates the flat view centre to the sphere front (the flat view is then centred at 0, with the
   * local sphere scale kept: r / (1 + |c|^2)); leaving keeps the rotation. */
  function set3D(pane, on) {
    on = !!on;
    if (on && !pane.canRot()) return;
    if (on === pane.is3()) return;
    if (on) {
      var v = pane.view(), c = [v.cx, v.cy];
      if (c[0] !== 0 || c[1] !== 0) {
        pane.setView({ cx: 0, cy: 0, r: v.r / (1 + c[0] * c[0] + c[1] * c[1]) });
        var X = C.rotTaking([0, 0], c);
        if (pane.mode === "param") st.R = C.rotCompose(st.R, X); else st.dR = C.rotCompose(st.dR, X);
      }
    }
    st.s3[pane.mode] = on;
    pane.box = null;
    syncPaneRenderer(pane);
    pane.request();
    if (pane.mode === "param") { afterRotation(); } else afterRotationOf(pane);
    syncSphereBars();
  }
  function syncPaneRenderer(pane) {
    if (pane.cpu) return;
    pane.renderer.sph = pane.is3();
    if (pane.mode === "param") { syncParamRenderer(); return; }
    if (!pane.renderer.setMember(st.mem, st.cls)) {
      addNote("WebGL could not draw this member (" + pane.renderer.error + ").");
      pane.useCPU("the shader failed");
    }
  }
  /* the pane the keys q, n, s act on: the one under the cursor, else the parameter pane */
  function keyPane() { return st.hoverPane || left; }
  /* the buttons of each pane: 3D, ∞ to centre, reset rotation (injected, so curve.html and poly3.html need no markup) */
  function buildSphereBars() {
    [left, right].forEach(function (pane) {
      var wrap = pane.wrap;
      if (!wrap || !document.createElement || $(pane.key + "-sph")) return;
      var bar = document.createElement("div");
      bar.className = "sph-bar"; bar.id = pane.key + "-sph";
      bar.innerHTML = '<button type="button" class="sph-3d" aria-pressed="false" title="3D sphere view (key s)">3D</button>' +
        '<button type="button" class="sph-inf" title="rotate ∞ to the centre">∞ to centre</button>' +
        '<button type="button" class="sph-reset" title="reset the rotation (key q)">reset rotation</button>';
      wrap.appendChild(bar);
      var prec = $(pane.key + "-prec");   // the arithmetic label: second row of the bar, so it never lies under the buttons and the cards open below it
      if (prec) { var br = document.createElement("span"); br.className = "sph-br"; bar.appendChild(br); bar.appendChild(prec); }
      bar.querySelector(".sph-3d").onclick = function () { set3D(pane, !pane.is3()); };
      bar.querySelector(".sph-inf").onclick = function () { infToCentre(pane); };
      bar.querySelector(".sph-reset").onclick = function () { resetRot(pane); };
    });
    syncSphereBars();
  }
  function syncSphereBars() {
    [left, right].forEach(function (pane) {
      var bar = pane && $(pane.key + "-sph");
      if (!bar) return;
      var b = bar.querySelector(".sph-3d"), ok = pane.canRot();
      b.setAttribute("aria-pressed", pane.is3() ? "true" : "false");
      b.className = "sph-3d" + (pane.is3() ? " on" : "");
      Array.prototype.forEach.call(bar.querySelectorAll("button"), function (x) { x.disabled = !ok; });
    });
    dfSync();   // df64 Item 2: the arithmetic labels follow the 3D flags
  }
  /* ---------- END sphere3d ---------- */

  /* ---------- page ---------- */
  var left, right;

  function selectT(T) {
    st.tH = T;
    st.dview = fitView();      // the dynamical plane is re-fitted on every new parameter (E l.195)
    st.clicked = null;
    writeHash();
    left.request(); right.request();
    renderStatus();
  }

  function fview(v) { return fnum(v.cx, 10) + "," + fnum(v.cy, 10) + "," + fnum(v.r, 6); }
  function fR(R) { return [R.a[0], R.a[1], R.b[0], R.b[1]].map(function (x) { return x === 0 ? "0" : x.toPrecision(17).replace(/\.?0+(e|$)/, "$1"); }).join(","); }
  function writeHash() {
    if (!st.cls) return;
    var t = tAff(st.tH);
    var h = "#" + st.cls.id + "/" + st.mem.n + "/t=" + (t ? fnum(t[0], 8) + "," + fnum(t[1], 8) : "inf") +
      "/p=" + fview(st.pview) + "/d=" + fview(st.dview) + (rotated() ? "/R=" + fR(st.R) : "") + (st.dinf ? "/dinf=" + st.dinf : "") +
      (!C.rotIsIdentity(st.dR) ? "/D=" + fR(st.dR) : "") + (st.s3.param ? "/p3=" + fnum(st.rho.param, 8) : "") + (st.s3.dyn ? "/d3=" + fnum(st.rho.dyn, 8) : "");
    lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { /* file: URLs in some browsers */ }
  }
  var lastHash = null;

  /* #<class>/<member>/t=re,im|inf[/p=cx,cy,r][/d=cx,cy,r][/R=are,aim,bre,bim]; the older forms still work */
  function readHash() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, "")), parts = h ? h.split("/") : [];
    // the held warning belongs to the current address only: drop an earlier one, then add this address's, if any
    notes = notes.filter(function (x) { return x.indexOf("viewer held: ") < 0; });
    if ($("errbox")) { $("errbox").innerHTML = notes.map(esc).join("<br>"); $("errbox").hidden = !notes.length; }
    if (heldClass[parts[0]]) addNote("The address names a curve whose maps are all held (" + heldClass[parts[0]].members.map(function (m) {
      return "map no. " + m.n + ": " + heldText(m); }).join("; ") + "); another curve is shown.");
    else if (parts[1] !== undefined && heldMember[parts[0] + "/" + parts[1]]) addNote("The address names map no. " + parts[1] + " of this curve: " +
      heldText(heldMember[parts[0] + "/" + parts[1]]) + ". Another map of the same curve is shown.");
    var cls = classById[parts[0]] || DATA.classes[0];
    var mem = null;
    if (parts[1] !== undefined) cls.members.forEach(function (m) { if (String(m.n) === parts[1]) mem = m; });
    if (!mem) mem = cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0];
    var T = null, pv = null, dv = null, R = null, dinf = null, num = "([-+0-9.eE]+)", D = null, s3 = { param: false, dyn: false }, rho = { param: 0, dyn: 0 };
    var reV = new RegExp("^([pd])=" + num + "," + num + "," + num + "$");
    var reR = new RegExp("^R=" + num + "," + num + "," + num + "," + num + "$");
    parts.slice(2).forEach(function (p) {
      var m = new RegExp("^t=" + num + "," + num + "$").exec(p);
      if (m && isFinite(+m[1]) && isFinite(+m[2])) T = [[+m[1], +m[2]], [1, 0]];
      if (p === "t=inf") T = [[1, 0], [0, 0]];
      var v = reV.exec(p);
      if (v && isFinite(+v[2]) && isFinite(+v[3]) && +v[4] > 0 && isFinite(+v[4])) {
        if (v[1] === "p") pv = { cx: +v[2], cy: +v[3], r: +v[4] }; else dv = { cx: +v[2], cy: +v[3], r: +v[4] };
      }
      var di = /^dinf=([A-Za-z0-9_]+)$/.exec(p);
      if (di) dinf = di[1];
      var rd = new RegExp("^D=" + num + "," + num + "," + num + "," + num + "$").exec(p);   // sphere3d: the dynamical rotation, 3D flags
      if (rd && [rd[1], rd[2], rd[3], rd[4]].every(function (x) { return isFinite(+x); }) && Math.abs(+rd[1]) + Math.abs(+rd[2]) + Math.abs(+rd[3]) + Math.abs(+rd[4]) > 0)
        D = C.rotNormalize({ a: [+rd[1], +rd[2]], b: [+rd[3], +rd[4]] });
      var r3 = new RegExp("^([pd])3=" + num + "$").exec(p);
      if (r3 && isFinite(+r3[2]) && +r3[2] >= 0) { var md = r3[1] === "p" ? "param" : "dyn"; s3[md] = true; rho[md] = +r3[2]; }
      var r = reR.exec(p);
      if (r && [r[1], r[2], r[3], r[4]].every(function (x) { return isFinite(+x); }) && Math.abs(+r[1]) + Math.abs(+r[2]) + Math.abs(+r[3]) + Math.abs(+r[4]) > 0)
        R = C.rotNormalize({ a: [+r[1], +r[2]], b: [+r[3], +r[4]] });
    });
    var newClass = st.cls !== cls, oldT = st.tH;
    st.cls = cls; st.mem = mem;
    st.tH = T || (newClass || !st.tH ? [defaultT(cls), [1, 0]] : st.tH);
    st.R = R || C.rotIdentity();
    st.dR = D || C.rotIdentity(); st.s3 = s3; st.rho = rho;
    if (!(cls.genus === 0 || cls.genus === undefined)) st.s3.param = false;
    st.dinf = dinf && (dinf === "w" || cls.marked.some(function (m) { return m.name === dinf; })) ? dinf : null;
    st.pview = pv || (newClass || !st.pview ? classView(cls) : st.pview);
    var tChanged = !oldT || JSON.stringify(st.tH) !== JSON.stringify(oldT);
    st.dview = dv || (newClass || tChanged || !st.dview ? fitView() : st.dview);
    if (tChanged) st.clicked = null;
  }

  /* the precision notes of a class listed in data/precision_notes.js (Amendments 17, 18): the texts are in that file; a note removed there is gone here */
  function renderPrecNote() {
    var el = $("prec-note"), L = window.PRECISION_NOTES, t = [];
    if (!el) return;
    if (Array.isArray(L)) L.forEach(function (e) {
      if (e && e["class"] === st.cls.id && Array.isArray(e.notes)) e.notes.forEach(function (n) { if (n && n.text) t.push(String(n.text)); });
    });
    el.textContent = t.join(" ");
    el.hidden = !t.length;
  }

  function setMember(mem) {
    st.mem = mem;
    [left, right].forEach(function (p) {
      if (p.cpu) return;
      var f = p === left ? pfam() : { mem: mem, cls: st.cls };
      if (!p.renderer.setMember(f.mem, f.cls)) {
        addNote("WebGL could not draw this member (" + p.renderer.error + ").");
        p.useCPU("the shader failed");
      }
    });
    renderClassInfo();
    renderTier();
    renderPrecNote();
    renderStatus();
    left.request(); right.request();
    selfCheck();
    writeHash();
    syncInf();
    if (right) dfSync();
  }

  function setClass(cls, mem) {
    st.cls = cls;
    st.R = C.rotIdentity(); st.dinf = null; st.dR = C.rotIdentity();
    if (!(cls.genus === 0 || cls.genus === undefined)) st.s3.param = false;
    st.pview = classView(cls); st.tH = [defaultT(cls), [1, 0]]; st.dview = fitView(); st.clicked = null;
    left.hist = []; right.hist = [];
    setMember(mem || cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0]);
  }

  function renderSelectors() {
    var opt = function (c) {
      return '<option value="' + esc(c.id) + '"' + (c === st.cls ? " selected" : "") + ">" + esc(mapName(repOf(c), true)) +
        " · |P| = " + c.Psize + (c.e ? " · " + esc(compWords(c)) : "") + "</option>";
    };
    var m4 = DATA.classes.filter(isM4), p5 = DATA.classes.filter(isP5);
    $("clsel").innerHTML = DATA.classes.filter(function (c) { return !isAdded(c) && !isP6(c); }).map(opt).join("") +
      (m4.length ? '<optgroup label="at most 4 marked points, added 2026-12-11 (' + esc(m4[0].tier_short) + ')">' +
        m4.map(opt).join("") + "</optgroup>" : "") +
      (p5.length ? '<optgroup label="genus 0, at most 5 postcritical points, added 2026-12-11 (' + esc(p5[0].tier_short) + ')">' +
        p5.map(opt).join("") + "</optgroup>" : "") + p6Group(opt) + rawGroup(opt);   // p6, raw hooks
    $("members").innerHTML = st.cls.members.map(function (m) {
      return '<button type="button" class="mbtn' + (m === st.mem ? " on" : "") + '" data-n="' + m.n + '" title="' +
        esc(mapName(m, true)) + '">' + esc(mapShort(m)) + (m.rep ? " (rep)" : "") + "</button>";
    }).join(" ") + (heldOfClass[st.cls.id] ? ' <span class="small">' + heldOfClass[st.cls.id].map(function (m) {
      return "map no. " + esc(m.n) + ": " + esc(heldText(m)); }).join("; ") + "</span>" : "");
    Array.prototype.forEach.call($("members").querySelectorAll("button"), function (b) {
      b.onclick = function () {
        var n = b.getAttribute("data-n");
        st.cls.members.forEach(function (m) { if (String(m.n) === n) setMember(m); });
        renderSelectors();
      };
    });
  }

  function renderClassInfo() {
    var c = st.cls, m = st.mem;
    var html = '<h2>Curve of ' + esc(mapName(repOf(c), true)) + (c.e ? ", " + esc(compWords(c)) : "") + "</h2>";
    if (isAdded(c)) html += '<p class="small"><b>Tier:</b> ' + esc(c.tier_short) + ".</p>";
    html += p6Head(c);   // p6 hook
    if (c.curve_note) {
      var pt = c.partner ? DATA.classes.filter(function (d) { return d.id === c.partner; })[0] : null;
      html += '<p class="small"><b>Not the whole curve:</b> ' + esc(c.curve_note) +
        (pt ? ' (the other component: <a href="curve.html#' + esc(pt.id) + "/" + repOf(pt).n + '">' + esc(compWords(pt) || pt.id) + "</a>)" : "") +
        (c.partner && !pt && heldClass[c.partner] ? " (the other component: its viewer is held, " + heldClass[c.partner].members.map(function (q) { return heldText(q); }).join("; ") + ")" : "") +
        ".</p>";
    }
    html += '<ul class="facts">';
    html += "<li>family: " + esc(familyName(c.stratum)) + " (cubic rational maps)</li>";
    html += "<li>|P| = " + esc(c.Psize) + "</li>";
    html += "<li>" + esc(genusWords(c)) + "</li>";
    if (c.normal_form) html += "<li>normal form: " + esc(c.normal_form) + "</li>";
    if (isAdded(c)) {
      if (c.param_meaning) html += "<li>parameter: " + esc(c.param_meaning) + "</li>";
      if (isRaw(c) && c.field && c.field !== "Q") html += "<li>coefficients in " + esc(c.field) + "</li>";
      else if (c.field && c.field !== "Q") {
        var pc = partnerOf(c);
        // p5 second fix phase: say how the formula below writes the field (m4 formulas use w3, p5-A2-p0051 uses sqrt(3)*I)
        var fs = (m && m.f_str) || "", how = /\bw3\b/.test(fs) ? "written w3 in the formula" :
          /sqrt\(3\)\*I/.test(fs) ? "the formula below writes √−3 as sqrt(3)*I" : "";
        html += "<li>coefficients in Q(ω), ω = (−1 + √−3)/2" + (how ? ", " + how : "") + ". The curve of this portrait has two " +
          "components, complex conjugate to each other; this is " + esc(compWords(c)) +
          (pc ? ' (the other: <a href="curve.html#' + esc(pc.id) + "/" + repOf(pc).n + '">' + esc(compWords(pc)) + "</a>)" : "") + "</li>";
      }
      if (c.chart_note) html += "<li>chart: " + esc(c.chart_note) + "</li>";
      html += autLines(m, c).join("");
    }
    html += p6Facts(c);   // p6 hook
    html += "</ul>";
    html += '<h3>Map ' + esc(mapName(m, false)) + (m.rep ? " (representative)" : "") + "</h3>";
    var shape = shapeById[m.shape], pic = "";
    if (shape && window.PortraitSVG && window.PortraitLayout) {
      try { pic = window.PortraitSVG.svgOf(shape, m.lengths, { vertexLabels: true, degrees: "all", aria: "portrait " + mapName(m, true) }); }
      catch (e) { pic = '<span class="small">(drawing failed: ' + esc(e.message) + ")</span>"; }
    } else pic = '<span class="small">(this portrait is not in the gallery data)</span>';
    html += '<div class="pic">' + pic + "</div>";
    html += '<ul class="facts">';
    html += '<li>portrait: <a href="portraits.html#' + esc(m.shape) + "/" + esc(m.lengths.join(",")) + '">' + esc(mapName(m, true)) +
      "</a> in the gallery; numbers on the arrows: local degree where each step starts</li>";
    html += '<li>orbits as recorded in the source: <code>' + esc(m.desc) + "</code></li>";
    html += "<li>twist: " + esc(m.twist) + "</li>";
    html += "<li>marked points: " + c.marked.map(function (q, i) {
      return esc(q.name) + " → " + esc(c.marked[m.map[i]].name);
    }).join(", ") + "</li>";
    html += "</ul>";
    if (isAdded(c)) {
      html += '<p class="srcids">source ids: curve ' + esc(c.id) + " · number " + esc(m.n) + " · reduced portrait " + esc(m.shape) +
        (m.census ? " · census " + esc(m.census) : "") + (c.E83 !== null && c.E83 !== undefined ? " · E83 #" + esc(c.E83) : "") +
        " · " + esc(batchLabel(c)) + "</p>";
    } else if (isP6(c)) html += p6Src(c, m);   // p6 hook
    else {
      html += '<p class="srcids">source ids: curve ' + esc(c.id) + " · E83 class " + esc(c.cls) + " · E83 #" + esc(m.n) +
        " · reduced portrait " + esc(m.shape) + (m.census ? " · census " + esc(m.census) : "") + "</p>";
    }
    html += '<div class="small">f<sub>t</sub>(z) =</div><div class="formula">' + esc(m.f_str) + "</div>";
    html += '<ul class="facts">';
    html += "<li>free critical point w(t) = " + esc(frat(c.w, "t")) + "</li>";
    html += "<li>marked positions: " + c.marked.map(function (q) { return esc(q.name) + " = " + esc(frat(q.pos, "t")); }).join(", ") + "</li>";
    var dr = m.drops || c.drops;
    var kinds = PK() ? PK().factLines(c.id, m.n) : "";
    html += "<li>" + (kinds ? "in this page’s coordinates the degree drops where " : "degree drops where ") + esc(dr.poly) + " = 0" +
      (dr.roots.length ? ": t = " + dr.roots.map(function (r) { return esc(fcx(r, 6)); }).join(", ") + (kinds ? "" : " (white rings)") : "") +
      (isAdded(c) ? " (from the computing session; not verified)" : "") + "</li>" + kinds;
    html += "</ul>";
    if (isAdded(c) && c.punctures && c.punctures.length) {
      html += '<details class="small"><summary>punctures and special parameters ' + (isP5(c) ? "computed for the site from the family (not verified)" :
        "listed by the computing session (not verified)") + '</summary><ul class="facts">';
      var own = m && m.punct_events;   // p5 second fix phase: this map's own degree-drop statements (site_p5/member_drops_p5.py)
      c.punctures.forEach(function (p, k) {
        var events = own ? own[k] : p.events;
        var where = p.value === "inf" ? "t = ∞" : p.value !== null ? "t = " + p.value :
          "roots of " + p.factor + (Array.isArray(p.roots) ? " (t ≈ " + p.roots.map(function (r) { return fcx(r, 5); }).join(", ") + ")" : "");
        html += "<li>" + esc(where.replace(/\*\*/g, "^").replace(/\*/g, "")) + ": " +
          esc(events.length ? events.join("; ") : "no event (the family extends over this point)") +
          esc(PK() ? PK().tag(c.id, m.n, p.roots === "inf" ? [[1, 0], [0, 0]] : [p.roots[0], [1, 0]]) : "") + "</li>";
      });
      html += "</ul><p>“w = c1”: the free critical point w meets the marked point c1; “c1 = p1”: two marked points meet; " +
        "“degree drops to k”: the limit map has degree k. Names as in the normal form above.</p></details>";
    }
    html += p6Punct(c);   // p6 hook
    html += '<h3>Colours</h3><div id="legend"></div>';
    $("info").innerHTML = html;
    renderLegend();
  }
  function renderTier() {
    var tiers = (st.cls && st.cls.tiers) || (DATA.meta && DATA.meta.tiers), txt;
    if (tiers && (tiers.formula || tiers.curve)) {
      txt = [tiers.formula, tiers.curve].filter(Boolean).map(function (x) { x = String(x).trim(); return x.charAt(0).toUpperCase() + x.slice(1) + (/[.!?]$/.test(x) ? "" : "."); }).join(" ") + " Pictures are numerical illustrations in single precision.";
    } else {
      txt = "Each map on this page satisfies its portrait (checked exactly, and numerically by an independent program). " +
        "That this family is the whole curve, its genus, and its punctures are taken from an earlier computation and are " +
        "RAW (not independently checked). Pictures are numerical illustrations in single precision.";
    }
    $("tier-text").textContent = txt;
  }

  /* legend: every marked-cycle point with its colour, then the other colours (E l.244-247) */
  function renderLegend() {
    var el = $("legend");
    if (!el) return;
    var c = st.cls, ci = cycleInfo(st.mem, c);
    var sw = function (rgb) { return '<span class="sw" style="background:' + rgbCss(rgb) + '"></span>'; };
    var html = '<ul class="legend-list">';
    if (!ci.pts.length) html += "<li>This map has no marked attracting cycle (no marked critical point is periodic), so no capture colours.</li>";
    ci.pts.forEach(function (p) {
      var cyc = ci.cycles[p.cyc], names = cyc.map(function (i) { return c.marked[i].name; }), nm = c.marked[p.i].name;
      html += "<li>" + sw(C.paletteColour(p.entry)) + "<b>" + esc(nm) + "</b> (" + C.PALETTE_NAMES[p.entry % 9] + "): " +
        (p.n === 1 ? "orbits captured by the fixed point " + esc(nm) :
          "orbits that are at " + esc(nm) + " at times divisible by " + p.n + " (cycle " + esc(names.join(" → ")) + " → " + esc(names[0]) + ")") + "</li>";
    });
    html += "<li>" + sw([C.GREY_FIXED, C.GREY_FIXED, C.GREY_FIXED]) + "attracted to a fixed point that is not marked</li>";
    if (st.show.perCol) {
      html += "<li>another attracting cycle, by period (parameter pane): ";
      for (var q = 2; q <= 9; q++) html += '<span class="sw num" style="background:' + rgbCss(C.PERPAL[q]) + '">' + q + "</span>";
      html += sw([C.GREY_OTHER, C.GREY_OTHER, C.GREY_OTHER]) + "period 10 to " + C.PERIOD_MAX + "</li>";
    } else {
      html += "<li>" + sw([C.GREY_OTHER, C.GREY_OTHER, C.GREY_OTHER]) + "another attracting cycle (period 2 to " + C.PERIOD_MAX + ")</li>";
    }
    html += "<li>" + sw(C.UNDECIDED) + "undecided within the iterates (Julia set, or beyond the iteration count)</li>";
    html += "<li>" + sw(C.DEGENERATE) + "degenerate (the degree of the map drops), or, in the parameter pane, too close to a puncture " +
      "(two marked points within chordal distance " + C.PUNCT + ")</li>";
    html += '</ul><p class="small">Left: the orbit of the free critical point w(t). Right: the orbit of z. ' +
      "An orbit is captured by a marked-cycle point a when it comes within chordal distance δ·min(1, distance from a to the nearest " +
      "other marked point) of a (δ is the slider, default " + VIEWDEF.delta + "). The colour is the phase: a capture at a at time k " +
      "takes the colour of the point k steps before a on its cycle, so each basin component and its images have consistent colours. " +
      "Colours darken with the smooth capture time (counted in steps of the local degree 2 or 3 of the cycle's critical point); " +
      "escape-time bands (w) are on by default. A non-captured orbit is tested after the " +
      "last iterate for a return within " + SH.tolP + " (" + C.CPU.tolP + " in the double-precision read-outs<span class=\"df64-opt\"> and with df64 on</span>) after 1 to " + C.PERIOD_MAX +
      " steps. Where capture takes many (~100+) steps, single precision cannot follow the orbit and the colour there is noise; the read-outs " +
      "under the cursor and on the status line are computed in double precision. <span class=\"df64-opt\">The df64 toggle (dynamical panel) draws both pictures " +
      "in df64 arithmetic (about 46 bits) instead; the label in each picture names the arithmetic in use.</span></p>";
    el.innerHTML = html;
  }

  /* status line in the rat2 form (E l.215-220): parameter, map, marked points with the closing residual, the fate of w,
   * the settings; after a click in the dynamical pane, that point's fate */
  function renderStatus() {
    var c = st.cls, df = dfam(), pre = dynPre(st.set.param.delta), lines = [];
    var t = tAff(st.tH), sp = st.set.param, sd = st.set.dyn;
    lines.push("selected t = " + (t ? fcx(t, 8) : "inf") + (rotated() ? " (u = " + fcx(uOfT(st.tH), 8) + " in the rotated chart)" : "") +
      " · " + mapName(repOf(c), true) + (c.e ? ", " + compWords(c) : "") + " · map " + mapShort(st.mem));
    var cf = pre.coefs, term = function (a, k) { return "(" + fcx(a, 5) + ")" + (k === 0 ? "" : k === 1 ? " z" : " z" + (k === 2 ? "²" : "³")); };
    lines.push("f(z) = (" + [3, 2, 1, 0].map(function (k) { return term(cf[k], k); }).join(" + ") + ") / (" +
      [3, 2, 1, 0].map(function (k) { return term(cf[4 + k], k); }).join(" + ") + ")   (coefficients at t, the largest scaled to 1)");
    var pts = C.markedPoints(df.cls, df.t), res = 0;
    c.marked.forEach(function (q, i) {
      var a = pts[i], b = pts[st.mem.map[i]], fa = a ? C.step(cf, a) : null;
      if (fa && b) res = Math.max(res, C.chordal(fa, b));
    });
    lines.push("marked: " + c.marked.map(function (q, i) { return q.name + " = " + (pts[i] ? fcx(C.affine(pts[i]), 6) : "0/0"); }).join(", ") +
      "   (portrait closes to " + res.toExponential(1) + ": largest chordal distance from f(a) to its marked image)");
    var w = C.freeCritical(df.cls, df.t), f = null;
    try { f = refineOn() ? prFam().F.paramFate(st.tH, { K: sp.K, delta: sp.delta, tolP: SH.tolP }) : C.paramFate(df.mem, df.cls, df.t, { K: sp.K, delta: sp.delta, tolP: C.CPU.tolP }); } catch (e) { f = null; }
    lines.push("free critical point w(t) = " + (w ? fcx(C.affine(w), 6) : "0/0") + " · w(t): " + (f ? fateWords(f, "param") : "?") +
      " · iterates " + sp.K + " / " + sd.K + ", δ " + sp.delta.toExponential(0) + " / " + sd.delta.toExponential(0));
    if (st.clicked) lines.push("clicked z = " + fcx(st.clicked.z, 8) + ": " + (st.clicked.f ? fateWords(st.clicked.f, "dyn") : "?") +
      " (double precision, iterates " + sd.K + ", δ " + sd.delta.toExponential(0) + ")");
    $("tsel").innerHTML = esc(lines.join("\n"));
  }

  /* GPU flat render of the class window at 48 x 48 against CubicCore.paramFate with the shader's settings
   * (the parameter pane's iterates and delta, tolP = SHADER.tolP): compares the code of the rule (kind, palette entry,
   * period) and, where both capture, the capture time. With the sphere rotated, the same window of the chart u. */
  function selfCheck() {
    var el = $("selfcheck"), n = CHECK_N, total = n * n;
    if (left.cpu || !left.renderer.prog) {
      el.textContent = "self-check: not run (no WebGL picture to check; the pictures are computed by the CPU reference code).";
      return;
    }
    var pf = pfam(), w = st.cls.window, dx = (w[1] - w[0]) / n, dy = (w[3] - w[2]) / n;
    var s = { K: st.set.param.K, delta: st.set.param.delta, tolP: SH.tolP };
    left.renderer.uploadParam([(w[0] + w[1]) / 2, (w[2] + w[3]) / 2]);
    var gpu = left.renderer.readFlat(n, -(w[1] - w[0]) / 2, -(w[3] - w[2]) / 2, dx, dy, s);
    if (!gpu) { el.textContent = "self-check: could not read back the GPU picture."; return; }
    var agree = 0, bothCap = 0, sameK = 0;
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        var t = [w[0] + (i + 0.5) * dx, w[2] + (j + 0.5) * dy], f = null, code;
        try { f = C.paramFate(pf.mem, pf.cls, t, s); code = C.fateCode(f); } catch (e) { code = -1; }
        var g = gpu.code[j * n + i];
        if (code === g) agree++;
        if (f && f.kind === "cycle" && g >= 32) { bothCap++; if (Math.min(f.k, 255) === gpu.k[j * n + i]) sameK++; }
      }
    }
    el.textContent = "self-check: " + agree + " of " + total + " cells agree between GPU and CPU (kind, colour, period; map " + mapShort(st.mem) +
      ", window [" + w.join(", ") + "]" + (rotated() ? " of the rotated chart u" : "") + ", iterates " + s.K + ", δ " + s.delta +
      ", period tolerance " + s.tolP + "; capture time equal in " + sameK + " of " + bothCap + " cells captured on both; " +
      left.renderer.prec + " float, WebGL" + left.renderer.ver + ").";
    left.request();   // the default framebuffer is redrawn after the off-screen pass
  }
  var selfCheckT = null;
  function selfCheckLater() { if (selfCheckT) clearTimeout(selfCheckT); selfCheckT = setTimeout(function () { selfCheckT = null; selfCheck(); }, 400); }
  /* test hook: the GPU's flat code at one point u of the parameter chart (1 x 1 render centred there) */
  function gpuCodeAt(u) {
    if (left.cpu || !left.renderer.prog) return null;
    var s = { K: st.set.param.K, delta: st.set.param.delta, tolP: SH.tolP }, e = 1e-9;
    left.renderer.uploadParam(u);
    var g = left.renderer.readFlat(1, -e / 2, -e / 2, e, e, s);
    left.request();
    return g ? { code: g.code[0], k: g.k[0] } : null;
  }

  /* ---------- controls: iterates and delta sliders, toggles, keys (E l.141-147, l.202-213) ---------- */
  function syncControls() {
    ["param", "dyn"].forEach(function (m) {
      var k = m === "param" ? "p" : "d", s = st.set[m];
      $(k + "-iter").value = s.K; $(k + "-iter-v").textContent = s.K;
      $(k + "-delta").value = Math.log10(s.delta); $(k + "-delta-v").textContent = s.delta.toExponential(0);
    });
    $("t-markers").checked = st.show.markers; $("t-labels").checked = st.show.labels; $("t-orbit").checked = st.show.orbit;
    $("t-bands").checked = st.show.bands; $("t-percol").checked = st.show.perCol; $("orbit-n").value = st.orbitN;
    $("t-omode").checked = st.omode.on; $("orbit-k").value = st.omode.k;
  }
  function paneOf(m) { return m === "param" ? left : right; }
  function setIter(m, K) {
    K = Math.max(C.ITER.min, Math.min(C.ITER.max, Math.round(K / C.ITER.step) * C.ITER.step));
    if (st.set[m].K === K) return;
    st.set[m].K = K; syncControls(); paneOf(m).request(); renderStatus();
    if (m === "param") selfCheckLater();
  }
  function setDelta(m, lg) {
    var D = C.DELTA;
    lg = Math.max(D.log10min, Math.min(D.log10max, Math.round(lg / D.log10step) * D.log10step));
    st.set[m].delta = Math.pow(10, lg); syncControls(); paneOf(m).request(); renderStatus();
    if (m === "param") selfCheckLater();
  }
  function bumpIter(d) {
    // the pane under the cursor; both panes if the cursor is over neither
    var ms = st.hoverPane ? [st.hoverPane.mode] : ["param", "dyn"];
    ms.forEach(function (m) { setIter(m, st.set[m].K + d); });
  }
  function toggle(name) {
    st.show[name] = !st.show[name]; syncControls();
    if (name === "perCol") renderLegend();
    if (name === "perCol") renderStatus();
    left.request(); right.request();
  }
  function setOrbitMode(on, z0) {
    st.omode.on = !!on;
    if (on && z0) st.omode.z0 = z0;
    if (on && !st.omode.z0) { var v = st.dview; st.omode.z0 = C.affine(zOfV([v.cx, v.cy])); }
    syncControls(); right.request();
  }
  function setFold(which, folded) {
    var p = $(which + "-panel"), b = $(which + "-fold");
    if (!p || !b) return;
    st.folded[which] = folded;
    p.className = String(p.className || "").replace(/\s*\bfolded\b/g, "") + (folded ? " folded" : "");
    b.textContent = folded ? "+" : "–";
    if (b.setAttribute) b.setAttribute("aria-expanded", folded ? "false" : "true");
  }
  /* the split between the panes: fraction of the width given to the parameter pane, clamped to [0.15, 0.85] (E l.270) */
  function setSplit(f) {
    st.split = Math.max(0.15, Math.min(0.85, f));
    var el = $("vsplit");
    if (el && el.style) el.style.gridTemplateColumns = "minmax(0, " + st.split + "fr) 7px minmax(0, " + (1 - st.split) + "fr)";
    if (left) { left.request(); right.request(); }
  }
  function renderKeys() {
    var el = $("keys");
    if (!el) return;
    el.innerHTML = '<table class="keys"><tbody>' + KEYS.map(function (k) {
      return "<tr><td>" + k.keys.map(function (c) { return "<kbd>" + esc(c) + "</kbd>"; }).join(" ") + "</td><td>" + esc(k.what) + "</td></tr>";
    }).join("") + MOUSE.map(function (m) { return "<tr><td>" + esc(m[0]) + "</td><td>" + esc(m[1]) + "</td></tr>"; }).join("") +
      '</tbody></table><p class="small">Keys act while the cursor is anywhere on the page, not while typing in a box, and not with ⌘, Ctrl or Alt held. ' +
      "z and x act on the pane under the cursor. q, n and s act on the pane under the cursor (the parameter pane if neither). Both pictures " +
      "are spheres (the parameter curve has genus 0, so t runs over a sphere; z runs over the Riemann sphere): ⌘/Ctrl-drag rotates either one, " +
      "and the 3D button (s) shows it as a globe.</p>";
  }
  function bindControls() {
    ["param", "dyn"].forEach(function (m) {
      var k = m === "param" ? "p" : "d", it = $(k + "-iter"), de = $(k + "-delta");
      it.min = C.ITER.min; it.max = C.ITER.max; it.step = C.ITER.step;
      de.min = C.DELTA.log10min; de.max = C.DELTA.log10max; de.step = C.DELTA.log10step;
      it.oninput = function () { setIter(m, +this.value); };
      de.oninput = function () { setDelta(m, +this.value); };
    });
    $("t-markers").onchange = function () { toggle("markers"); };
    $("t-labels").onchange = function () { toggle("labels"); };
    $("t-orbit").onchange = function () { toggle("orbit"); };
    $("t-bands").onchange = function () { toggle("bands"); };
    $("t-percol").onchange = function () { toggle("perCol"); };
    $("t-omode").onchange = function () { setOrbitMode(this.checked); };
    if ($("t-df64")) $("t-df64").onchange = function () { dfSetOn(this.checked); };
    $("orbit-n").onchange = function () {
      var v = Math.round(+this.value);
      st.orbitN = isFinite(v) ? Math.max(1, Math.min(2000, v)) : 60; syncControls(); right.request();
    };
    $("orbit-k").onchange = function () {
      var v = Math.round(+this.value);
      st.omode.k = isFinite(v) ? Math.max(1, Math.min(200, v)) : 20; syncControls(); right.request();
    };
    $("fit").onclick = function () { right.pushZoom("fit"); st.dview = fitView(); right.request(); writeHash(); };
    $("rot-reset").onclick = function () { resetRot(left); };
    if ($("p-inf")) $("p-inf").onchange = function () { var i = +this.value, L = paramInfList(); if (i >= 0 && L[i]) { st.pinfPick = L[i].label; putAtInfParam(L[i].tH); } };
    if ($("d-inf")) $("d-inf").onchange = function () { putAtInfDyn(this.value || null); };
    $("rot-swap").onclick = function () { swapPoles(); };
    ["p", "d"].forEach(function (w) {
      var b = $(w + "-fold");
      if (b) b.onclick = function () { setFold(w, !st.folded[w]); };
    });
    var sp = $("splitter");
    if (sp && sp.addEventListener) {
      var on = false;
      sp.addEventListener("pointerdown", function (e) { on = true; try { sp.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ } e.preventDefault(); });
      sp.addEventListener("pointermove", function (e) {
        if (!on) return;
        var r = $("vsplit").getBoundingClientRect();
        if (r.width > 0) setSplit((e.clientX - r.left) / r.width);
      });
      var stop = function () { on = false; };
      sp.addEventListener("pointerup", stop); sp.addEventListener("pointercancel", stop);
    }
    document.addEventListener("keydown", function (e) {
      var tg = e.target && e.target.tagName;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (tg === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "range" || tg === "SELECT" || tg === "TEXTAREA") return;
      var k = KEYMAP[e.key];
      if (!k) return;
      k.act(e);
      e.preventDefault();
    });
    syncControls();
    renderKeys();
  }

  /* a snapshot of the state, for the headless checks (site_build/parity_check.js) */
  function snapshot() {
    var sz = function (p) { var s = p.size(); return { w: s.w, h: s.h, bw: p.canvas.width, bh: p.canvas.height, coarse: p.coarse, hist: p.hist.length, cpu: !!p.cpu }; };
    return JSON.parse(JSON.stringify({
      cls: st.cls.id, mem: st.mem.n, tH: st.tH, R: st.R, rotated: rotated(), S: dynS(), dinf: st.dinf, pview: st.pview, dview: st.dview, set: st.set, show: st.show,
      omode: st.omode, orbitN: st.orbitN, clicked: st.clicked ? { z: st.clicked.z, kind: st.clicked.f && st.clicked.f.kind } : null,
      folded: st.folded, split: st.split, p: sz(left), d: sz(right), hover: st.hoverPane ? st.hoverPane.mode : null, overlays: overlays.length,
      dR: st.dR, s3: st.s3, rho: { param: left.sphRho(), dyn: right.sphRho() }
    }));
  }

  /* test hook (site_build/parity_check.js): n full-quality renders of a pane ("p" or "d"), each finished by a one-pixel
   * read-back so that the GPU work is inside the timing; milliseconds per frame and the buffer size */
  function frameTime(which, n) {
    var p = which === "d" ? right : left, gl = p.renderer.gl, px = new Uint8Array(4), ms = [];
    if (p.cpu || !gl || !p.renderer.prog) return null;
    p.coarse = false;
    for (var i = 0; i < (n || 3); i++) {
      var t0 = performance.now();
      p.render();
      gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      ms.push(performance.now() - t0);
    }
    return { ms: ms, bw: p.canvas.width, bh: p.canvas.height };
  }

  function init() {
    if (degError) addNote(degError + " Pictures are computed on the CPU.");
    readHash();
    left = new Pane("p", "param");
    right = new Pane("d", "dyn");
    left.renderer.sph = left.is3(); right.renderer.sph = right.is3();   // sphere3d (from the address)
    if (degError) { left.useCPU("degree limit"); right.useCPU("degree limit"); }
    [left, right].forEach(function (p) {
      if (!p.cpu && p.renderer.prec !== "highp") addNote("This device has no high-precision floats in fragment shaders; the pictures are rougher than usual.");
    });
    var narrow = (window.innerWidth || 1000) <= 700;
    setFold("p", true);            // the parameter panel starts collapsed (rat2 plane.js:472, E l.274)
    setFold("d", narrow);          // the dynamical panel: open, collapsed on narrow windows (E96 A.12)
    setSplit(0.55);
    renderTier();
    bindControls();
    setMember(st.mem);
    renderSelectors();
    buildSphereBars();
    $("clsel").onchange = function () { setClass(classById[this.value]); renderSelectors(); };
    $("prevcls").onclick = function () { step(-1); };
    $("nextcls").onclick = function () { step(1); };
    $("reset").onclick = function () {
      left.pushZoom("reset"); right.pushZoom("reset");
      st.pview = classView(st.cls); st.rho = { param: 0, dyn: 0 };
      if (!C.rotIsIdentity(st.dR)) setD(C.rotIdentity());
      st.dview = fitView();
      if (rotated()) setR(C.rotIdentity());
      left.request(); right.request(); writeHash();
    };
    function step(d) {
      var i = DATA.classes.indexOf(st.cls), n = DATA.classes.length;
      setClass(DATA.classes[(i + d + n) % n]); renderSelectors();
    }
    window.addEventListener("hashchange", function () {
      if (location.hash === lastHash) return;
      var oldCls = st.cls, oldMem = st.mem, oldR = st.R, old3 = JSON.stringify(st.s3);
      readHash();
      if (JSON.stringify(st.s3) !== old3) { left.renderer.sph = left.is3(); right.renderer.sph = right.is3(); syncPaneRenderer(right); oldR = null; syncSphereBars(); }
      if (st.cls !== oldCls || st.mem !== oldMem) { setMember(st.mem); renderSelectors(); }
      else {
        if (JSON.stringify(st.R) !== JSON.stringify(oldR)) { syncParamRenderer(); selfCheckLater(); }
        renderStatus(); left.request(); right.request(); syncInf();
      }
    });
    if (window.ResizeObserver && $("vsplit")) new window.ResizeObserver(function () { left.request(); right.request(); }).observe($("vsplit"));
    var b = DATA.build || {};
    $("datainfo").textContent = "Data: " + DATA.classes.length + " curves, " +
      DATA.classes.reduce(function (s, c) { return s + c.members.length; }, 0) + " maps" +
      (b.source === "SAMPLE" ? " (development sample, not the published data)" : "") +
      (DATA.meta && DATA.meta.date ? ", " + DATA.meta.date : "") + ". Degree in t at most " + degs.nd + " (map) and " + degs.pos +
      " (positions); shader uniforms for this map: " + uniformVectors("param", st.mem, st.cls) + " vectors.";
    window.CubicView.state = snapshot;
    window.CubicView.gpuCodeAt = gpuCodeAt;
    window.CubicView.frameTime = frameTime;
    window.CubicView.refine = function (which, codes) { return window.RefineView ? window.RefineView.info(which === "d" ? right : left, codes) : null; };
    window.CubicView.infList = function (which) { return JSON.parse(JSON.stringify(which === "d" ? dynInfList() : paramInfList())); };
    /* sphere3d test hooks: pick (CSS px -> chart point u / v, or null), toPix (chart point -> CSS px, or null), the
     * family's t / z of a chart point (homogeneous), and the flat-code read-back of a pane (3D, or flat with a given view) */
    window.CubicView.sphere = {
      pick: function (which, px, py) { return (which === "d" ? right : left).toPlane(px, py); },
      toPix: function (which, c) { return (which === "d" ? right : left).toPix(c); },
      chartToH: function (which, c) { return which === "d" ? zOfV(c) : tOfU(c); },
      tPix: function (T) { return overlayApi(left).toPix(T); },                      // where the parameter overlays draw t
      zPix: function (Z) { var v = vOfZ(Z); return v ? right.toPix(v) : null; },   // where the dynamical markers draw z
      codes: function (which, view) {
        var p = which === "d" ? right : left, sz = p.size(), set = p.settings(), bw = sz.bw, bh = sz.bh, out;
        if (p.cpu || !p.renderer.prog) return null;
        var s = { K: set.K, delta: set.delta, tolP: SH.tolP };
        if (p.mode === "dyn") p.renderer.uploadDyn(dynPre(s.delta));
        if (view) {
          var u = 2 * view.r / sz.m, dx = u * sz.w / bw, dy = u * sz.h / bh;
          if (p.mode === "param") { p.renderer.uploadParam([view.cx, view.cy]); out = p.renderer.readFlat(bw, -u * sz.w / 2, -u * sz.h / 2, dx, dy, s, bh); }
          else out = p.renderer.readFlat(bw, view.cx - u * sz.w / 2, view.cy - u * sz.h / 2, dx, dy, s, bh);
        } else {
          if (!p.is3()) return null;
          if (p.mode === "param") p.renderer.uploadParam([0, 0]);
          s.sph = sphUniform(p, bw, bh);
          out = p.renderer.readFlat(bw, 0, 0, 1, 1, s, bh);
        }
        p.request();
        return out ? { w: bw, h: bh, cssW: sz.w, cssH: sz.h, code: Array.prototype.slice.call(out.code) } : null;
      },
      fragSource: function (which, sph) { var p = which === "d" ? right : left, f = p.mode === "param" ? pfam() : { mem: st.mem, cls: st.cls }; return fragSource(p.mode, f.mem, f.cls, p.renderer.prec, sph); }
    };
    dfSync();
    window.__cvDf64 = dfHook();
    window.CubicView.ready = true;
  }

  /* ---------- df64 dynamical pane (Item 1): readiness, drawing, toggle, label, test hook ---------- */
  function dfStruct() { return DFS.override ? DFS.override.struct : cycleInfo(st.mem, st.cls).pts; }
  function dfPreOf(delta) { return DFS.override ? DFS.override.pre(delta) : dynPre(delta); }
  function dfS() { return DFS.override ? C.rotIdentity() : dynS(); }
  /* the df64 renderer of the dynamical pane, built on the pane's own WebGL2 context; false (DFS.err set) if unavailable */
  function dfReady(p) {
    if (!DF) { DFS.err = "js/cubic_df64.js did not load"; return false; }
    if (p.cpu || !p.renderer.ok) { DFS.err = "the pane is drawn on the CPU"; return false; }
    if (p.renderer.ver !== 2) { DFS.err = "df64 needs WebGL2; this browser gave WebGL1"; return false; }
    if (!p.df) p.df = new DF.Renderer(p.renderer.gl);
    if (!p.df.ok) { DFS.err = p.df.error; return false; }
    if (!p.df.setStruct(dfStruct(), C, colourLib())) { DFS.err = p.df.error; return false; }
    DFS.err = null;
    return true;
  }
  function dfDraw(p, bw, bh, x0, y0, dx, dy, s) {
    var u = DF.pack(dfPreOf(s.delta), dfS(), { x0: x0, y0: y0, dx: dx, dy: dy });
    p.renderer.gl.bindFramebuffer(p.renderer.gl.FRAMEBUFFER, null);
    p.df.draw(bw, bh, u, { K: s.K, tolP: DFS.tolP, bands: s.bands, perCol: s.perCol });
  }
  function dfLabels() {
    var g = function (id) { var el = $(id); return el ? { text: el.textContent, hidden: !!el.hidden } : null; };
    return { p: g("p-prec"), d: g("d-prec"), why: g("df64-why"), on: DFS.on, okP: !!DFS.okP, okD: !!DFS.okD, errP: DFS.errP, errD: DFS.err,
             toggle: $("t-df64") ? { checked: $("t-df64").checked, disabled: $("t-df64").disabled } : null };
  }
  /* Item 2 test hook for the parameter pane (as the dynamical one: views set programmatically, flat, debug, echo, f32 rows) */
  function pViewState() {
    var p = left, sz = p.size(), v = p.view(), bw = Math.max(8, Math.round(sz.bw)), bh = Math.max(8, Math.round(sz.bh));
    var u = 2 * v.r / sz.m, dx = u * sz.w / bw, dy = u * sz.h / bh;
    return { w: sz.w, h: sz.h, m: sz.m, dpr: sz.dpr, bw: bw, bh: bh, u: u, t0: [v.cx, v.cy], x0: -u * sz.w / 2, y0: -u * sz.h / 2, dx: dx, dy: dy,
             view: { cx: v.cx, cy: v.cy, r: v.r } };
  }
  function pHook() {
    var arr = function (a) { return Array.prototype.slice.call(a); };
    var packNow = function (o) {
      var vs = pViewState(), lay = pLayout().lay, sh = pShifted(lay, vs.t0);
      return { vs: vs, sh: sh, u: DF.packParam(lay, sh, vs, o.delta !== undefined ? o.delta : st.set.param.delta, { droplo: !!o.droplo }) };
    };
    return {
      info: function () {
        var ok = dfReadyP(left), L = pLayout();
        return { df64ok: ok, err: DFS.errP, need: left.dfp ? left.dfp.need : null, maxVec: left.dfp ? left.dfp.maxVec : null, total: L.lay.total,
                 polys: L.lay.polys.map(function (q) { return [q.off, q.len]; }), struct: L.struct, label: $("p-prec") ? $("p-prec").textContent : null,
                 f32src: left.renderer.src || null, dfsrc: left.dfp ? left.dfp.src : null };
      },
      pin: function (w, h) {
        var el = left.wrap;
        el.style.right = "auto"; el.style.bottom = "auto"; el.style.width = w + "px"; el.style.height = h + "px";
        var s = left.size();
        return { w: s.w, h: s.h, bw: s.bw, bh: s.bh, dpr: s.dpr };
      },
      setView: function (v) { st.pview = { cx: v.cx, cy: v.cy, r: v.r }; left.coarse = false; return pViewState(); },
      viewState: pViewState,
      pack: function (o) {
        var q = packNow(o || {}), u = q.u;
        return { vs: q.vs, VX: arr(u.VX), VY: arr(u.VY), Delta: arr(u.Delta), Cf: arr(u.Cf), total: u.total, droplo: u.droplo, src: u.src,
                 echo: arr(DF.echoArrayParam(u)) };
      },
      echo: function (o) {
        if (!dfReadyP(left)) return { error: DFS.errP };
        var q = packNow(o || {}), r = left.dfp.readEcho(q.u);
        return r.error ? r : { out: arr(r.out), names: r.names, glError: r.glError, expect: arr(DF.echoArrayParam(q.u)), src: q.u.src };
      },
      flat: function (o) {
        if (!dfReadyP(left)) return { error: DFS.errP };
        var q = packNow(o), t0 = performance.now(), vs = q.vs;
        var r = left.dfp[o.full ? "readFull" : "readPixelsAt"](o.pixels, vs.bw, vs.bh, q.u, { K: o.K, tolP: o.tolP, bands: false, perCol: false }, 1, o.chunk);
        if (r.error) return r;
        return { code: r.out.map(function (x) { return x.code; }), k: r.out.map(function (x) { return x.k; }), glError: r.glError,
                 ms: performance.now() - t0, lost: left.renderer.gl.isContextLost(), vs: vs };
      },
      debug: function (o) {
        if (!dfReadyP(left)) return { error: DFS.errP };
        var q = packNow(o), vs = q.vs, r = left.dfp[o.full ? "readFull" : "readPixelsAt"](o.pixels, vs.bw, vs.bh, q.u, { K: 0, tolP: 0 }, 2, o.chunk || 4096);
        return r.error ? r : { z: r.out, glError: r.glError, vs: vs };
      },
      f32rows: function (o) {
        var p = left, gl = p.renderer.gl, vs = pViewState();
        var tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, vs.bw, vs.bh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        var fb = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        p.renderer.uploadParam(vs.t0);
        gl.enable(gl.SCISSOR_TEST);
        var rows = [], px = new Uint8Array(4 * vs.bw);
        o.rows.forEach(function (r) {
          gl.scissor(0, r, vs.bw, 1);
          p.renderer.draw(vs.bw, vs.bh, vs.x0, vs.y0, vs.dx, vs.dy, { K: o.K, delta: o.delta, tolP: o.tolP, bands: false, perCol: false, flat: true });
          gl.readPixels(0, r, vs.bw, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          var c = [], k = [];
          for (var i = 0; i < vs.bw; i++) { c.push(px[4 * i]); k.push(px[4 * i + 1]); }
          rows.push({ row: r, code: c, k: k });
        });
        gl.disable(gl.SCISSOR_TEST);
        var err = gl.getError();
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
        return { rows: rows, glError: err, vs: vs, f32src: p.renderer.src };
      }
    };
  }
  function dfLabel() { return DFS.on ? DF.LABELS.df64 : (DF ? DF.LABELS.f32 : "GPU, single precision (float32)"); }
  /* cheap availability check (no compile): the script, WebGL2, and the uniform budget of the df64 program for this member */
  function dfAvail(p) {
    if (!DF) { DFS.err = "js/cubic_df64.js did not load"; return false; }
    if (p.cpu || !p.renderer.ok) { DFS.err = "the pane is drawn on the CPU"; return false; }
    if (p.renderer.ver !== 2) { DFS.err = "df64 needs WebGL2; this browser gave WebGL1"; return false; }
    var need = DF.uniformVectors(dfStruct().length);
    if (need > p.renderer.maxVec) { DFS.err = "the df64 program needs " + need + " fragment uniform vectors; the device allows " + p.renderer.maxVec; return false; }
    DFS.err = null;
    return true;
  }
  function dfSync() {
    var cb = $("t-df64"), why = $("df64-why");
    var okD = !!right && (DFS.on ? dfReady(right) : dfAvail(right));
    var okP = !!left && (DFS.on ? dfReadyP(left) : dfAvailP(left));
    DFS.okD = okD; DFS.okP = okP;
    if (!okD && !okP && DFS.on) DFS.on = false;
    var rs = [];
    if (!okP) rs.push("parameter pane: " + DFS.errP);
    if (!okD) rs.push("dynamical pane: " + DFS.err);
    if (cb) { cb.checked = DFS.on; cb.disabled = !okD && !okP; cb.title = rs.length ? "df64 unavailable (" + rs.join("; ") + ")" : ""; }
    if (why) { why.textContent = rs.length ? "df64 unavailable (" + rs.join("; ") + ")" : ""; why.hidden = !rs.length; }
    [[left, "p-prec", okP], [right, "d-prec", okD]].forEach(function (q) {
      var el = $(q[1]);
      if (!el) return;
      el.hidden = !q[0] || !!q[0].cpu;
      el.textContent = DFS.on && q[2] && !q[0].is3() ? DF.LABELS.df64 : (q[0] && refineOn() && window.RefineView.label(q[0])) || (DF ? DF.LABELS.f32 : "GPU, single precision (float32)") + (q[0] && !q[0].cpu && refineOn() ? "; sharpens to double precision when you stop moving" : "");
    });
  }
  /* df64 Item 2: is this pane drawing with a df64 program (the clamp applies); a 3D sphere view is always float32 (Amendment 12) */
  function dfActive(p) { return !!DFS.on && !!DF && !p.is3() && (p.mode === "param" ? !!DFS.okP : !!DFS.okD); }
  /* ---------- df64 parameter pane (Item 2) ---------- */
  function pLayout() { var pf = pfam(); return { lay: paramLayout(pf.mem, pf.cls), struct: cycleInfo(pf.mem, pf.cls).pts }; }
  function dfAvailP(p) {
    if (!DF) { DFS.errP = "js/cubic_df64.js did not load"; return false; }
    if (p.cpu || !p.renderer.ok) { DFS.errP = "the pane is drawn on the CPU"; return false; }
    if (p.renderer.ver !== 2) { DFS.errP = "df64 needs WebGL2; this browser gave WebGL1"; return false; }
    var need = DF.pUniformVectors(pLayout().lay);
    if (need > p.renderer.maxVec) { DFS.errP = "the df64 program needs " + need + " fragment uniform vectors; the device allows " + p.renderer.maxVec; return false; }
    DFS.errP = null;
    return true;
  }
  function dfReadyP(p) {
    if (!dfAvailP(p)) return false;
    if (!p.dfp) p.dfp = new DF.Renderer(p.renderer.gl);
    if (!p.dfp.ok) { DFS.errP = p.dfp.error; return false; }
    var L = pLayout();
    if (!p.dfp.setParam(L.lay, L.struct, C, colourLib())) { DFS.errP = p.dfp.error; return false; }
    DFS.errP = null;
    return true;
  }
  /* the Taylor coefficients about t0 of every layout polynomial, in uC order (as Renderer.uploadParam, float64) */
  function pShifted(lay, t0) {
    var out = new Array(lay.total);
    lay.polys.forEach(function (q) { taylorShift(q.coeffs, t0).forEach(function (c, k) { out[q.off + k] = c; }); });
    return out;
  }
  function dfDrawP(p, bw, bh, x0, y0, dx, dy, s, t0) {
    var lay = pLayout().lay, u = DF.packParam(lay, pShifted(lay, t0), { x0: x0, y0: y0, dx: dx, dy: dy }, s.delta);
    p.renderer.gl.bindFramebuffer(p.renderer.gl.FRAMEBUFFER, null);
    p.dfp.draw(bw, bh, u, { K: s.K, tolP: DFS.tolP, bands: s.bands, perCol: s.perCol });
  }
  function dfSetOn(on) {
    DFS.on = !!on;
    dfSync();
    if (right) right.request();
    if (left) left.request();
  }
  /* the view state of the dynamical pane exactly as Pane.render computes it (full quality) */
  function dfViewState() {
    var p = right, sz = p.size(), v = p.view(), bw = Math.max(8, Math.round(sz.bw)), bh = Math.max(8, Math.round(sz.bh));
    var u = 2 * v.r / sz.m, dx = u * sz.w / bw, dy = u * sz.h / bh;
    return { w: sz.w, h: sz.h, m: sz.m, dpr: sz.dpr, bw: bw, bh: bh, u: u, x0: v.cx - u * sz.w / 2, y0: v.cy - u * sz.h / 2, dx: dx, dy: dy,
             view: { cx: v.cx, cy: v.cy, r: v.r } };
  }
  /* test hook (REGISTRATION Item 1): views set programmatically, flat codes, debug buffers, the uniform echo, the f32 control */
  function dfHook() {
    var arr = function (a) { return Array.prototype.slice.call(a); };
    var packNow = function (o) { var vs = dfViewState(); return { vs: vs, u: DF.pack(dfPreOf(o.delta !== undefined ? o.delta : st.set.dyn.delta), dfS(), vs, { droplo: !!o.droplo }) }; };
    return {
      labels: DF ? DF.LABELS : null,
      info: function () {
        var gl = right.renderer.gl, dbg = gl && gl.getExtension("WEBGL_debug_renderer_info");
        var ok = dfReady(right);
        return { webgl: right.renderer.ver, renderer: dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : null, dpr: window.devicePixelRatio,
                 df64ok: ok, err: DFS.err, need: right.df ? right.df.need : null, maxVec: right.df ? right.df.maxVec : null,
                 cbf: !!(right.df && right.df.cbf), df64sha: window.DF64 ? window.DF64.GLSL_SHA256 : null, label: dfLabel(),
                 labelShown: $("d-prec") ? $("d-prec").textContent : null, f32src: right.renderer.src || null, dfsrc: right.df ? right.df.src : null };
      },
      pin: function (w, h) {
        var el = right.wrap;
        el.style.right = "auto"; el.style.bottom = "auto"; el.style.width = w + "px"; el.style.height = h + "px";
        var s = right.size();
        return { w: s.w, h: s.h, bw: s.bw, bh: s.bh, dpr: s.dpr };
      },
      setDf64: function (on) { dfSetOn(on); return { on: DFS.on, label: dfLabel(), err: DFS.err, errP: DFS.errP, labels: dfLabels() }; },
      labels: dfLabels,
      /* Item 2: the parameter t of the dynamical pane (selectT: the dynamical view is re-fitted), and the parameter-pane hook */
      setT: function (t) { selectT([[t[0], t[1]], [1, 0]]); return { tH: st.tH, dview: copyView(st.dview) }; },
      state: snapshot,
      P: pHook(),
      /* map given directly: {tau, marked: [{name, critical, weight}], coefs: 8 complex (as CubicCore.coeffsAt), pts: marked
       * points (homogeneous, by marked index)}; null restores the page's member */
      setOverride: function (o) {
        if (!o) { DFS.override = null; right.renderer.setMember(st.mem, st.cls); dfReady(right); return null; }
        var mem = { map: o.tau.slice(), N: [], D: [], n: "override" }, cls = { marked: o.marked.map(function (m) { return { name: m.name, critical: m.critical, weight: m.weight }; }) };
        var cache = {}, coefs = C.normalizeCoefs(o.coefs);
        DFS.override = { mem: mem, cls: cls, struct: C.cycleStructure(mem, cls), pre: function (delta) {
          var key = String(delta);
          if (!cache[key]) {
            var cp = C.cycleStructure(mem, cls).map(function (s) { return { pt: o.pts[s.i], cyc: s.cyc, i: s.i, pos: s.pos, n: s.n, base: s.base, g: s.g, entry: s.entry, e: s.e }; });
            cp.all = o.pts;
            cache[key] = { coefs: coefs, cyclePts: cp, th: C.thresholds(cp, delta) };
          }
          return cache[key];
        } };
        st.dinf = null;
        var okF = right.renderer.setMember(mem, cls), okD = dfReady(right);
        return { f32: okF, df64: okD, err: DFS.err, struct: DFS.override.struct };
      },
      setView: function (v) { st.dview = { cx: v.cx, cy: v.cy, r: v.r }; right.coarse = false; return dfViewState(); },
      viewState: dfViewState,
      pre: function (delta) { var p = dfPreOf(delta); return JSON.parse(JSON.stringify({ coefs: p.coefs, th: p.th, pts: p.cyclePts.map(function (c) { return c.pt; }) })); },
      /* the packed uniforms (exactly as uploaded) */
      pack: function (o) {
        var q = packNow(o || {}), u = q.u;
        return { vs: q.vs, VX: arr(u.VX), VY: arr(u.VY), Sa: arr(u.Sa), Sb: arr(u.Sb), A: arr(u.A), B: arr(u.B), P1: arr(u.P1), P2: arr(u.P2), Th: arr(u.Th),
                 np: u.np, droplo: u.droplo, src: u.src, echo: arr(DF.echoArray(u)) };
      },
      echo: function (o) {
        if (!dfReady(right)) return { error: DFS.err };
        var q = packNow(o || {}), r = right.df.readEcho(q.u);
        return r.error ? r : { out: arr(r.out), names: r.names, glError: r.glError, expect: arr(DF.echoArray(q.u)), src: q.u.src };
      },
      /* o = {pixels: [[col, row]], K, tolP, delta, droplo, chunk}; mode 1 flat (codes, k) */
      flat: function (o) {
        if (!dfReady(right)) return { error: DFS.err };
        var q = packNow(o), t0 = performance.now(), vs = q.vs;
        var r = right.df[o.full ? "readFull" : "readPixelsAt"](o.pixels, vs.bw, vs.bh, q.u, { K: o.K, tolP: o.tolP, bands: false, perCol: false }, 1, o.chunk);
        if (r.error) return r;
        return { code: r.out.map(function (x) { return x.code; }), k: r.out.map(function (x) { return x.k; }), glError: r.glError,
                 ms: performance.now() - t0, lost: right.renderer.gl.isContextLost(), vs: vs };
      },
      /* mode 2: the point z of each pixel, (re.hi, re.lo, im.hi, im.lo) */
      debug: function (o) {
        if (!dfReady(right)) return { error: DFS.err };
        var q = packNow(o), vs = q.vs, r = right.df[o.full ? "readFull" : "readPixelsAt"](o.pixels, vs.bw, vs.bh, q.u, { K: 0, tolP: 0 }, 2, o.chunk || 4096);
        return r.error ? r : { z: r.out, glError: r.glError, vs: vs };
      },
      /* the unmodified float32 program of the pane, flat output, on whole rows of the buffer (scissor); o = {rows, K, tolP, delta} */
      f32rows: function (o) {
        var p = right, gl = p.renderer.gl, vs = dfViewState(), pre = dfPreOf(o.delta);
        var tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, vs.bw, vs.bh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        var fb = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
        p.renderer.uploadDyn(pre);
        gl.enable(gl.SCISSOR_TEST);
        var rows = [], px = new Uint8Array(4 * vs.bw);
        o.rows.forEach(function (r) {
          gl.scissor(0, r, vs.bw, 1);
          p.renderer.draw(vs.bw, vs.bh, vs.x0, vs.y0, vs.dx, vs.dy, { K: o.K, delta: o.delta, tolP: o.tolP, bands: false, perCol: false, flat: true });
          gl.readPixels(0, r, vs.bw, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
          var c = [], k = [];
          for (var i = 0; i < vs.bw; i++) { c.push(px[4 * i]); k.push(px[4 * i + 1]); }
          rows.push({ row: r, code: c, k: k });
        });
        gl.disable(gl.SCISSOR_TEST);
        var err = gl.getError();
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
        return { rows: rows, glError: err, vs: vs, f32src: p.renderer.src };
      }
    };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
