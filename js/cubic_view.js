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
 */
(function () {
  "use strict";
  var DATA = window.CUBIC_CURVES, C = window.CubicCore;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  if (!C) { fatal("js/cubic_core.js did not load."); return; }
  if (!DATA || !DATA.classes || !DATA.classes.length) { fatal("The data file data/curves_data.js did not load or has no curves."); return; }

  var SH = C.SHADER;                       // shader defaults: Kparam 600, Kdyn 500, delta 1e-3, tolP 1e-5
  var DEG_CAP = 24, KMAX = C.ITER.max, CHECK_N = 48, CPU_RES = 160, MAX_BUF = 1400;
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
  function compWords(c) { return c.e ? "component " + c.e + " of 2" : ""; }
  function partnerOf(c) {
    if (!c.e) return null;
    var cen = repOf(c).census, p = null;
    DATA.classes.forEach(function (d) { if (d !== c && d.e && repOf(d).census === cen) p = d; });
    return p;
  }
  function genusWords(c) { return isM4(c) ? "genus " + c.genus + " (checked by one independent verifier)" : "genus " + c.genus + " (RAW)"; }

  /* ---------- state ---------- */
  var st = {
    cls: null, mem: null, t: [0, 0], pview: null, dview: null,
    set: { param: { K: SH.Kparam, delta: SH.delta }, dyn: { K: SH.Kdyn, delta: SH.delta } },
    show: { markers: true, labels: true, orbit: false, bands: true, perCol: false }, orbitN: 60,
    hoverPane: null
  };
  var notes = [];   // visible warnings (precision, fallback, errors)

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
  function fitView() { return C.fitDyn(st.cls, st.t); }
  function defaultT(c) {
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
   * unless w is at infinity, then (num, den) of each marked cycle point unless at infinity.
   * polys[j] = {off, len, coeffs}: off and len in complex coefficients. */
  function paramLayout(mem, cls) {
    var polys = [], total = 0;
    var add = function (c) { var p = { off: total, len: c.length, coeffs: c }; total += c.length; polys.push(p); return p; };
    mem.N.concat(mem.D).forEach(add);
    var rat = function (r) { return (!r || r.inf) ? null : { num: add(r.num), den: add(r.den) }; };
    var w = rat(cls.w);
    var pts = cycleInfo(mem, cls).pts.map(function (p) { return rat(cls.marked[p.i].pos); });
    return { polys: polys, total: total, w: w, pts: pts };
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

  /* mode "param" or "dyn". Returns fragment shader source. */
  function fragSource(mode, mem, cls, prec) {
    var ci = cycleInfo(mem, cls), L = [], nPts = ci.pts.length;
    L.push("precision " + prec + " float;");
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
      L.push("  vec2 d = uView.xy + gl_FragCoord.xy * uView.zw;   // t - t0");
      L.push("  vec2 a0, a1, a2, a3, b0, b1, b2, b3;");
      L.push("  coefsAt(d, a0, a1, a2, a3, b0, b1, b2, b3);");
      L.push("  float mx = max(max(max(max(abs(a0.x), abs(a0.y)), max(abs(a1.x), abs(a1.y))), max(max(abs(a2.x), abs(a2.y)), max(abs(a3.x), abs(a3.y)))),");
      L.push("               max(max(max(abs(b0.x), abs(b0.y)), max(abs(b1.x), abs(b1.y))), max(max(abs(b2.x), abs(b2.y)), max(abs(b3.x), abs(b3.y)))));");
      L.push("  if (mx > 0.0) { a0 /= mx; a1 /= mx; a2 /= mx; a3 /= mx; b0 /= mx; b1 /= mx; b2 /= mx; b3 /= mx; }");
      L.push("  vec4 P; float okP;");
      L.push("  " + ratCode(lay.w) + " vec4 Z = P; float okZ = mx > 0.0 ? okP : 0.0;");
      ci.pts.forEach(function (p, j) {
        L.push("  " + ratCode(lay.pts[j]) + " vec4 P" + j + " = P; float ok" + j + " = okP;");
      });
      // relative capture radii th_j = delta * min(1, min over the other cycle points of chord)
      ci.pts.forEach(function (p, j) {
        var s = "  float th" + j + " = 0.0; if (ok" + j + " > 0.5) { float m = 1.0;";
        ci.pts.forEach(function (q, h) { if (h !== j) s += " if (ok" + h + " > 0.5) m = min(m, chord(P" + j + ", P" + h + "));"; });
        L.push(s + " th" + j + " = uDelta * m; }");
      });
    } else {
      L.push("uniform vec2 uA[4]; uniform vec2 uB[4];");
      L.push("uniform vec4 uP[" + Math.max(nPts, 1) + "]; uniform float uTh[" + Math.max(nPts, 1) + "];");
      L.push("void main() {");
      L.push("  vec2 a0 = uA[0], a1 = uA[1], a2 = uA[2], a3 = uA[3], b0 = uB[0], b1 = uB[1], b2 = uB[2], b3 = uB[3];");
      L.push("  vec2 z = uView.xy + gl_FragCoord.xy * uView.zw; float okZ;");
      L.push("  vec4 Z = nrm(vec4(z, 1.0, 0.0), okZ);");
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
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - log2(max(1.0, log(max(dj, 1e-30)) / log(th" + j + "))); } }");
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

  window.CubicView = { fragSource: fragSource, paramLayout: paramLayout, taylorShift: taylorShift };   // exposed for inspection / tests

  /* uniform vec4 count of a fragment shader (for the budget check) */
  function uniformVectors(mode, mem, cls) {
    var n = cycleInfo(mem, cls).pts.length, m = Math.max(n, 1);
    return 6 + (mode === "param" ? 1 + Math.max(1, Math.ceil(paramLayout(mem, cls).total / 2)) : 8 + 2 * m);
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
      if (window.console) console.error(this.error, src);
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };
  Renderer.prototype.setMember = function (mem, cls) {
    var gl = this.gl;
    if (!this.ok) return false;
    if (this.prog) { gl.deleteProgram(this.prog); this.prog = null; }
    this.error = null;
    var need = uniformVectors(this.mode, mem, cls);
    if (need > this.maxVec) {
      this.error = "this member needs " + need + " fragment uniform vectors; the device allows " + this.maxVec;
      return false;
    }
    var fs = this.compile(gl.FRAGMENT_SHADER, fragSource(this.mode, mem, cls, this.prec));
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
    this.prog = p; this.mem = mem; this.cls = cls;
    this.loc = {};
    var self = this;
    ["uView", "uK", "uTolP", "uBands", "uPerCol", "uFlat", "uDelta", "uC", "uA", "uB", "uP", "uTh"].forEach(function (n) {
      self.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]");
    });
    if (this.mode === "param") this.layout = paramLayout(mem, cls);
    return true;
  };
  /* parameter plane: upload all polynomials re-expanded about the centre t0 */
  Renderer.prototype.uploadParam = function (t0) {
    var gl = this.gl, lay = this.layout;
    gl.useProgram(this.prog);
    var buf = new Float32Array(4 * Math.max(1, Math.ceil(lay.total / 2)));
    lay.polys.forEach(function (p) {
      taylorShift(p.coeffs, t0).forEach(function (c, k) { buf[2 * (p.off + k)] = c[0]; buf[2 * (p.off + k) + 1] = c[1]; });
    });
    gl.uniform4fv(this.loc.uC, buf);
  };
  /* t (dyn mode): the coefficients at t (double precision, normalised), the cycle points and their radii */
  Renderer.prototype.uploadDyn = function (t, delta) {
    var gl = this.gl, mem = this.mem, cls = this.cls;
    gl.useProgram(this.prog);
    var c = C.normalizeCoefs(C.coeffsAt(mem, t));
    var A = new Float32Array(8), B = new Float32Array(8);
    for (var k = 0; k < 4; k++) { A[2 * k] = c[k][0]; A[2 * k + 1] = c[k][1]; B[2 * k] = c[4 + k][0]; B[2 * k + 1] = c[4 + k][1]; }
    gl.uniform2fv(this.loc.uA, A); gl.uniform2fv(this.loc.uB, B);
    var cp = C.cyclePoints(mem, cls, t), th = C.thresholds(cp, delta);
    var n = Math.max(cp.length, 1), P = new Float32Array(4 * n), T = new Float32Array(n);
    cp.forEach(function (p, j) {
      var Z = p.pt;
      if (Z) { P[4 * j] = Z[0][0]; P[4 * j + 1] = Z[0][1]; P[4 * j + 2] = Z[1][0]; P[4 * j + 3] = Z[1][1]; T[j] = th[j]; }
    });
    gl.uniform4fv(this.loc.uP, P); gl.uniform1fv(this.loc.uTh, T);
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
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  /* flat render to an n x n framebuffer; returns {code, k} Uint8Arrays (row 0 = bottom) or null */
  Renderer.prototype.readFlat = function (n, x0, y0, dx, dy, s) {
    var gl = this.gl;
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    var out = null;
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) {
      this.draw(n, n, x0, y0, dx, dy, { K: s.K, delta: s.delta, tolP: s.tolP, bands: false, perCol: false, flat: true });
      var px = new Uint8Array(4 * n * n);
      gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, px);
      out = { code: new Uint8Array(n * n), k: new Uint8Array(n * n) };
      for (var i = 0; i < n * n; i++) { out.code[i] = px[4 * i]; out.k[i] = px[4 * i + 1]; }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
    return out;
  };

  /* ---------- one pane: canvas + overlay + interaction ---------- */
  function Pane(key, mode) {
    this.key = key; this.mode = mode;
    this.canvas = $(key + "-gl"); this.over = $(key + "-ov"); this.wrap = $(key + "-wrap");
    this.renderer = new Renderer(this.canvas, mode);
    this.cpu = null; this.cpuGen = 0; this.pending = false; this.coarse = false; this.idleT = null;
    var self = this;
    if (!this.renderer.ok) {
      this.useCPU("WebGL is not available in this browser");
    }
    this.bind();
    window.addEventListener("resize", function () { self.request(); });
  }
  Pane.prototype.useCPU = function (why) {
    if (this.cpu) return;
    addNote("Pictures computed on the CPU at " + CPU_RES + " × " + CPU_RES + " (" + why + ").");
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
  Pane.prototype.size = function () {
    var css = Math.max(50, Math.round(this.wrap.clientWidth));
    var dpr = window.devicePixelRatio || 1;
    return { css: css, buf: Math.min(MAX_BUF, Math.round(css * dpr)), dpr: dpr };
  };
  Pane.prototype.toPlane = function (px, py) {   // CSS pixel offsets -> plane point
    var v = this.view(), s = this.size().css;
    return [v.cx - v.r + 2 * v.r * px / s, v.cy + v.r - 2 * v.r * py / s];
  };
  Pane.prototype.toPix = function (z) {
    var v = this.view(), s = this.size().css;
    return [(z[0] - (v.cx - v.r)) / (2 * v.r) * s, (v.cy + v.r - z[1]) / (2 * v.r) * s];
  };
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
             bands: st.show.bands, perCol: st.show.perCol, flat: false };
  };
  Pane.prototype.render = function () {
    var sz = this.size(), v = this.view();
    this.canvas.style.width = this.over.style.width = sz.css + "px";
    this.canvas.style.height = this.over.style.height = sz.css + "px";
    if (!this.cpu && this.renderer.prog) {
      var b = this.coarse ? Math.max(16, Math.round(C.COARSE.scale * sz.buf)) : sz.buf;
      if (this.canvas.width !== b) { this.canvas.width = b; this.canvas.height = b; }
      var d = 2 * v.r / b, s = this.drawSettings();
      if (this.mode === "dyn") {
        this.renderer.uploadDyn(st.t, s.delta);
        this.renderer.draw(b, b, v.cx - v.r, v.cy - v.r, d, d, s);
      } else {
        this.renderer.uploadParam([v.cx, v.cy]);
        this.renderer.draw(b, b, -v.r, -v.r, d, d, s);
      }
    } else if (this.cpu) {
      this.renderCPU();
    }
    this.drawOverlay();
  };
  Pane.prototype.renderCPU = function () {
    var self = this, gen = ++this.cpuGen, n = CPU_RES, v = this.view(), mem = st.mem, cls = st.cls, t = st.t.slice();
    if (this.canvas.width !== n) { this.canvas.width = n; this.canvas.height = n; }
    var ctx = this.canvas.getContext("2d"), img = ctx.createImageData(n, n);
    var s = this.drawSettings(), opts = { K: s.K, delta: s.delta, tolP: s.tolP };
    var copt = { bands: s.bands, perCol: s.perCol, K: s.K };
    if (this.mode === "dyn") {
      opts.coefs = C.normalizeCoefs(C.coeffsAt(mem, t)); opts.cyclePts = C.cyclePoints(mem, cls, t);
      opts.th = C.thresholds(opts.cyclePts, s.delta);
    }
    var d = 2 * v.r / n, row = 0;
    function chunk() {
      if (gen !== self.cpuGen) return;
      var stop = Math.min(n, row + 8);
      for (; row < stop; row++) {
        var y = v.cy + v.r - (row + 0.5) * d;
        for (var col = 0; col < n; col++) {
          var x = v.cx - v.r + (col + 0.5) * d, f;
          try {
            f = self.mode === "param" ? C.paramFate(mem, cls, [x, y], opts) : C.fate(mem, cls, t, [[x, y], [1, 0]], opts);
          } catch (e) { f = { kind: "degenerate", k: 0 }; }
          var rgb = C.colourOf(f, copt), o = 4 * (row * n + col);
          img.data[o] = Math.round(rgb[0]); img.data[o + 1] = Math.round(rgb[1]); img.data[o + 2] = Math.round(rgb[2]); img.data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (row < n) setTimeout(chunk, 0);
    }
    chunk();
  };

  /* marker and label styles: E l.232-233, l.250-254 */
  var MARK = { r: 5, fill: "#ffffff", tail: "#b0b0b0", outline: "#141414", lw: 1.2, w: "#ffe650",
               font: "600 12px system-ui, -apple-system, sans-serif", halo: "rgba(0,0,0,.85)", haloW: 3, dx: 8 };
  function marker(ctx, p, fill) {
    ctx.fillStyle = fill; ctx.strokeStyle = MARK.outline; ctx.lineWidth = MARK.lw;
    ctx.beginPath(); ctx.arc(p[0], p[1], MARK.r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
  }
  function label(ctx, s, x, y, fill) {
    ctx.font = MARK.font; ctx.textBaseline = "middle";
    ctx.lineWidth = MARK.haloW; ctx.strokeStyle = MARK.halo; ctx.lineJoin = "round"; ctx.strokeText(s, x, y);
    ctx.fillStyle = fill; ctx.fillText(s, x, y);
  }
  Pane.prototype.drawOverlay = function () {
    var sz = this.size(), ov = this.over, n = Math.round(sz.css * sz.dpr);
    if (ov.width !== n) { ov.width = n; ov.height = n; }
    var ctx = ov.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, n, n);
    ctx.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    var self = this, inside = function (p) { return p[0] > -20 && p[1] > -20 && p[0] < sz.css + 20 && p[1] < sz.css + 20; };
    if (this.mode === "param") {
      if (st.show.markers) {
        ((st.mem && st.mem.drops || st.cls.drops || {}).roots || []).forEach(function (r) {
          var p = self.toPix(r);
          if (!inside(p)) return;
          ctx.strokeStyle = "rgba(0,0,0,0.7)"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
          ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
        });
      }
      var q = this.toPix(st.t);
      if (inside(q)) {
        [["rgba(0,0,0,0.75)", 3.5], ["#fff", 1.5]].forEach(function (s) {
          ctx.strokeStyle = s[0]; ctx.lineWidth = s[1];
          ctx.beginPath(); ctx.moveTo(q[0] - 8, q[1]); ctx.lineTo(q[0] + 8, q[1]);
          ctx.moveTo(q[0], q[1] - 8); ctx.lineTo(q[0], q[1] + 8); ctx.stroke();
        });
      }
      return;
    }
    // critical orbit (E l.253-254): polyline rgba(255,230,80,.75) 1 px and 3 x 3 squares #ffe650
    if (st.show.orbit) {
      var orb = C.criticalOrbit(st.mem, st.cls, st.t, st.orbitN).map(C.affine), prev = null;
      ctx.strokeStyle = "rgba(255,230,80,.75)"; ctx.lineWidth = 1;
      ctx.beginPath();
      orb.forEach(function (z) {
        if (!z) { prev = null; return; }
        var p = self.toPix(z);
        if (prev) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
        prev = p;
      });
      ctx.stroke();
      ctx.fillStyle = "#ffe650";
      orb.forEach(function (z) { if (z) { var p = self.toPix(z); if (inside(p)) ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); } });
    }
    var pts = C.markedPoints(st.cls, st.t), cyc = C.markedCycles(st.mem, st.cls).cycleOf;
    if (st.show.markers) {
      st.cls.marked.forEach(function (m, i) {
        var a = C.affine(pts[i]);
        if (!a) return;
        var p = self.toPix(a), fill = cyc[i] >= 0 ? MARK.fill : MARK.tail;
        if (!inside(p)) return;
        marker(ctx, p, fill);
        if (st.show.labels) label(ctx, m.name, p[0] + MARK.dx, p[1], fill);
      });
    }
    var w = C.affine(C.freeCritical(st.cls, st.t));     // always drawn, as on the rat2 site (E l.252)
    if (w) {
      var pw = this.toPix(w);
      if (inside(pw)) {
        marker(ctx, pw, MARK.w);
        if (st.show.labels) label(ctx, "w", pw[0] + MARK.dx, pw[1], MARK.w);
      }
    }
  };
  Pane.prototype.bind = function () {
    var self = this, el = this.over, drag = null;
    var off = function (e) { var r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    el.addEventListener("pointerdown", function (e) {
      if (e.button !== 0) return;
      drag = { start: off(e), last: off(e), moved: false, id: e.pointerId };
      try { el.setPointerCapture(e.pointerId); } catch (er) { /* ignore */ }
    });
    el.addEventListener("pointermove", function (e) {
      var p = off(e);
      st.hoverPane = self;
      self.hover(p);
      if (!drag) return;
      if (Math.abs(p[0] - drag.start[0]) + Math.abs(p[1] - drag.start[1]) > 4) drag.moved = true;
      if (drag.moved) {
        var v = self.view(), s = self.size().css, k = 2 * v.r / s;
        self.setView({ cx: v.cx - (p[0] - drag.last[0]) * k, cy: v.cy + (p[1] - drag.last[1]) * k, r: v.r });
        drag.last = p;
        self.moved();
        writeHash();
      }
    });
    var end = function (e) {
      if (!drag) return;
      var d = drag; drag = null;
      if (!d.moved && self.mode === "param" && e.type === "pointerup") selectT(self.toPlane(d.start[0], d.start[1]));
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("pointerleave", function () { $(self.key + "-cursor").textContent = " "; if (st.hoverPane === self) st.hoverPane = null; });
    el.addEventListener("dblclick", function (e) {
      var p = self.toPlane(off(e)[0], off(e)[1]), v = self.view();
      self.setView({ cx: p[0], cy: p[1], r: v.r });
      self.request(); writeHash();
      e.preventDefault();
    });
    // wheel zoom about the cursor: upp *= exp(0.0015 dY), dY in pixels (lines x 33, pages x 400), upp clamped (E l.183-184)
    el.addEventListener("wheel", function (e) {
      e.preventDefault();
      var p = off(e), z = self.toPlane(p[0], p[1]), v = self.view(), css = self.size().css;
      var dY = e.deltaY * (e.deltaMode === 1 ? WHEEL.lines : e.deltaMode === 2 ? WHEEL.pages : 1);
      var lim = UPP[self.mode], upp = 2 * v.r / css;
      var nu = Math.max(lim[0], Math.min(lim[1], upp * Math.exp(WHEEL.k * dY)));
      var s = nu / upp;
      self.setView({ cx: z[0] + (v.cx - z[0]) * s, cy: z[1] + (v.cy - z[1]) * s, r: v.r * s });
      self.moved(); writeHash();
      self.hover(p);
    }, { passive: false });
  };
  Pane.prototype.hover = function (p) {
    var z = this.toPlane(p[0], p[1]), f, s = this.settings(), opts = { K: s.K, delta: s.delta, tolP: C.CPU.tolP };
    try {
      f = this.mode === "param" ? C.paramFate(st.mem, st.cls, z, opts) : C.fate(st.mem, st.cls, st.t, [z, [1, 0]], opts);
    } catch (e) { f = null; }
    $(this.key + "-cursor").textContent = (this.mode === "param" ? "t = " : "z = ") + fcx(z, 5) +
      (f ? "   ·   " + fateWords(f) + " (double precision, K = " + s.K + ")" : "");
  };
  function fateWords(f) {
    if (f.kind === "cycle") {
      var cyc = C.markedCycles(st.mem, st.cls).cycles[f.cyc], nm = st.cls.marked[f.i].name;
      return C.PALETTE_NAMES[f.entry % 9] + ": reaches " + nm + " after " + f.k + (f.k === 1 ? " step" : " steps") +
        (cyc.length > 1 ? " (cycle " + cyc.map(function (i) { return st.cls.marked[i].name; }).join(" → ") + ")" : "");
    }
    if (f.kind === "other") {
      return f.period === 1 ? "dark grey: attracted to a fixed point that is not marked" :
        (st.show.perCol && C.PERPAL[f.period] ? "pastel" : "grey") + ": another attracting cycle, period " + f.period;
    }
    return f.kind === "degenerate" ? "dark red: degenerate (the map has lower degree here)" : "near-black: undecided";
  }

  /* ---------- page ---------- */
  var left, right;

  function selectT(t) {
    st.t = t;
    st.dview = fitView();      // the dynamical plane is re-fitted on every new parameter (E l.195)
    writeHash();
    left.request(); right.request();
    renderTInfo();
  }

  function fview(v) { return fnum(v.cx, 10) + "," + fnum(v.cy, 10) + "," + fnum(v.r, 6); }
  function writeHash() {
    if (!st.cls) return;
    var h = "#" + st.cls.id + "/" + st.mem.n + "/t=" + fnum(st.t[0], 8) + "," + fnum(st.t[1], 8) +
      "/p=" + fview(st.pview) + "/d=" + fview(st.dview);
    lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { /* file: URLs in some browsers */ }
  }
  var lastHash = null;

  /* #<class>/<member>/t=re,im[/p=cx,cy,r][/d=cx,cy,r]; the older form without p=, d= still works */
  function readHash() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, "")), parts = h ? h.split("/") : [];
    var cls = classById[parts[0]] || DATA.classes[0];
    var mem = null;
    if (parts[1] !== undefined) cls.members.forEach(function (m) { if (String(m.n) === parts[1]) mem = m; });
    if (!mem) mem = cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0];
    var t = null, pv = null, dv = null, num = "([-+0-9.eE]+)";
    var reV = new RegExp("^([pd])=" + num + "," + num + "," + num + "$");
    parts.slice(2).forEach(function (p) {
      var m = new RegExp("^t=" + num + "," + num + "$").exec(p);
      if (m && isFinite(+m[1]) && isFinite(+m[2])) t = [+m[1], +m[2]];
      var v = reV.exec(p);
      if (v && isFinite(+v[2]) && isFinite(+v[3]) && +v[4] > 0 && isFinite(+v[4])) {
        if (v[1] === "p") pv = { cx: +v[2], cy: +v[3], r: +v[4] }; else dv = { cx: +v[2], cy: +v[3], r: +v[4] };
      }
    });
    var newClass = st.cls !== cls, oldT = st.t;
    st.cls = cls; st.mem = mem;
    st.t = t || (newClass ? defaultT(cls) : st.t);
    st.pview = pv || (newClass || !st.pview ? classView(cls) : st.pview);
    var tChanged = !oldT || st.t[0] !== oldT[0] || st.t[1] !== oldT[1];
    st.dview = dv || (newClass || tChanged || !st.dview ? fitView() : st.dview);
  }

  function setMember(mem) {
    st.mem = mem;
    [left, right].forEach(function (p) {
      if (p.cpu) return;
      if (!p.renderer.setMember(mem, st.cls)) {
        addNote("WebGL could not draw this member (" + p.renderer.error + ").");
        p.useCPU("the shader failed");
      }
    });
    renderClassInfo();
    renderTier();
    renderTInfo();
    left.request(); right.request();
    selfCheck();
    writeHash();
  }

  function setClass(cls, mem) {
    st.cls = cls;
    st.pview = classView(cls); st.t = defaultT(cls); st.dview = fitView();
    setMember(mem || cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0]);
  }

  function renderSelectors() {
    var opt = function (c) {
      return '<option value="' + esc(c.id) + '"' + (c === st.cls ? " selected" : "") + ">" + esc(mapName(repOf(c), true)) +
        " · |P| = " + c.Psize + (c.e ? " · " + esc(compWords(c)) : "") + "</option>";
    };
    var m4 = DATA.classes.filter(isM4);
    $("clsel").innerHTML = DATA.classes.filter(function (c) { return !isM4(c); }).map(opt).join("") +
      (m4.length ? '<optgroup label="at most 4 marked points, added 2026-12-11 (' + esc(m4[0].tier_short) + ')">' +
        m4.map(opt).join("") + "</optgroup>" : "");
    $("members").innerHTML = st.cls.members.map(function (m) {
      return '<button type="button" class="mbtn' + (m === st.mem ? " on" : "") + '" data-n="' + m.n + '" title="' +
        esc(mapName(m, true)) + '">' + esc(mapShort(m)) + (m.rep ? " (rep)" : "") + "</button>";
    }).join(" ");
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
    if (isM4(c)) html += '<p class="small"><b>Tier:</b> ' + esc(c.tier_short) + ".</p>";
    html += '<ul class="facts">';
    html += "<li>family: " + esc(familyName(c.stratum)) + " (cubic rational maps)</li>";
    html += "<li>|P| = " + esc(c.Psize) + "</li>";
    html += "<li>" + esc(genusWords(c)) + "</li>";
    if (c.normal_form) html += "<li>normal form: " + esc(c.normal_form) + "</li>";
    if (isM4(c)) {
      if (c.param_meaning) html += "<li>parameter: " + esc(c.param_meaning) + "</li>";
      if (c.field && c.field !== "Q") {
        var pc = partnerOf(c);
        html += "<li>coefficients in Q(ω), ω = (−1 + √−3)/2, written w3 in the formula. The curve of this portrait has two " +
          "components, complex conjugate to each other; this is " + esc(compWords(c)) +
          (pc ? ' (the other: <a href="curve.html#' + esc(pc.id) + "/" + repOf(pc).n + '">' + esc(compWords(pc)) + "</a>)" : "") + "</li>";
      }
      if (c.chart_note) html += "<li>chart: " + esc(c.chart_note) + "</li>";
      if (c.aut_order > 1) html += "<li>the portrait has " + esc(c.aut_order) + " symmetries, so each map appears " + esc(c.aut_order) +
        " times on this curve (from the computing session; not verified)</li>";
    }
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
    if (isM4(c)) {
      html += '<p class="srcids">source ids: curve ' + esc(c.id) + " · number " + esc(m.n) + " · reduced portrait " + esc(m.shape) +
        (m.census ? " · census " + esc(m.census) : "") + (c.E83 !== null && c.E83 !== undefined ? " · E83 #" + esc(c.E83) : "") +
        " · family file viewers_m4 (2026-12-11)</p>";
    } else {
      html += '<p class="srcids">source ids: curve ' + esc(c.id) + " · E83 class " + esc(c.cls) + " · E83 #" + esc(m.n) +
        " · reduced portrait " + esc(m.shape) + (m.census ? " · census " + esc(m.census) : "") + "</p>";
    }
    html += '<div class="small">f<sub>t</sub>(z) =</div><div class="formula">' + esc(m.f_str) + "</div>";
    html += '<ul class="facts">';
    html += "<li>free critical point w(t) = " + esc(frat(c.w, "t")) + "</li>";
    html += "<li>marked positions: " + c.marked.map(function (q) { return esc(q.name) + " = " + esc(frat(q.pos, "t")); }).join(", ") + "</li>";
    var dr = m.drops || c.drops;
    html += "<li>degree drops where " + esc(dr.poly) + " = 0" +
      (dr.roots.length ? ": t = " + dr.roots.map(function (r) { return esc(fcx(r, 6)); }).join(", ") + " (white rings)" : "") +
      (isM4(c) ? " (from the computing session; not verified)" : "") + "</li>";
    html += "</ul>";
    if (isM4(c) && c.punctures && c.punctures.length) {
      html += '<details class="small"><summary>punctures and special parameters listed by the computing session (not verified)</summary><ul class="facts">';
      c.punctures.forEach(function (p) {
        var where = p.value === "inf" ? "t = ∞" : p.value !== null ? "t = " + p.value :
          "roots of " + p.factor + (Array.isArray(p.roots) ? " (t ≈ " + p.roots.map(function (r) { return fcx(r, 5); }).join(", ") + ")" : "");
        html += "<li>" + esc(where.replace(/\*\*/g, "^").replace(/\*/g, "")) + ": " +
          esc(p.events.length ? p.events.join("; ") : "no event (the family extends over this point)") + "</li>";
      });
      html += "</ul><p>“w = c1”: the free critical point w meets the marked point c1; “c1 = p1”: two marked points meet; " +
        "“degree drops to k”: the limit map has degree k. Names as in the normal form above.</p></details>";
    }
    html += '<h3>Colours</h3><div id="legend"></div>';
    $("info").innerHTML = html;
    renderLegend();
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
      html += "<li>another attracting cycle, by period: ";
      for (var q = 2; q <= 9; q++) html += '<span class="sw num" style="background:' + rgbCss(C.PERPAL[q]) + '">' + q + "</span>";
      html += sw([C.GREY_OTHER, C.GREY_OTHER, C.GREY_OTHER]) + "period 10 to " + C.PERIOD_MAX + "</li>";
    } else {
      html += "<li>" + sw([C.GREY_OTHER, C.GREY_OTHER, C.GREY_OTHER]) + "another attracting cycle (period 2 to " + C.PERIOD_MAX + ")</li>";
    }
    html += "<li>" + sw(C.UNDECIDED) + "undecided within the iterates (Julia set, or beyond the iteration count)</li>";
    html += "<li>" + sw(C.DEGENERATE) + "degenerate (the degree of the map drops)</li>";
    html += '</ul><p class="small">Left: the orbit of the free critical point w(t). Right: the orbit of z. ' +
      "An orbit is captured by a marked-cycle point a when it comes within chordal distance δ·min(1, distance from a to the nearest " +
      "other marked-cycle point) of a (δ is the slider, default " + SH.delta + "). The colour is the phase: a capture at a at time k " +
      "takes the colour of the point k steps before a on its cycle, so each basin component and its images have consistent colours. " +
      "Colours darken with the (smooth) capture time; escape-time bands (w) are on by default. A non-captured orbit is tested after the " +
      "last iterate for a return within " + SH.tolP + " (" + C.CPU.tolP + " in the double-precision read-out) after 1 to " + C.PERIOD_MAX +
      " steps. Where capture takes many (~100+) steps, single precision cannot follow the orbit and the colour there is noise; the read-out " +
      "under the pictures is computed in double precision.</p>";
    el.innerHTML = html;
  }

  function renderTInfo() {
    var c = st.cls, t = st.t, pts = C.markedPoints(c, t), atInf = [];
    c.marked.forEach(function (q, i) { if (pts[i] && !C.affine(pts[i])) atInf.push(q.name); });
    var w = C.freeCritical(c, t);
    if (w && !C.affine(w)) atInf.push("w");
    var f = null, s = st.set.param;
    try { f = C.paramFate(st.mem, c, t, { K: s.K, delta: s.delta, tolP: C.CPU.tolP }); } catch (e) { f = null; }
    $("tsel").innerHTML = "selected t = " + esc(fcx(t, 8)) + " · w(t) = " + esc(fcx(C.affine(w), 6)) +
      (atInf.length ? " · at infinity: " + esc(atInf.join(", ")) : "") +
      (f ? " · w(t): " + esc(fateWords(f)) : "") +
      " · iterates " + st.set.param.K + " / " + st.set.dyn.K + ", δ " + st.set.param.delta.toExponential(0) + " / " + st.set.dyn.delta.toExponential(0);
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

  /* GPU flat render of the class window at 48 x 48 against CubicCore.paramFate with the shader's settings
   * (the parameter pane's iterates and delta, tolP = SHADER.tolP): compares the code of the new rule
   * (kind, palette entry, period) and, where both capture, the capture time. */
  function selfCheck() {
    var el = $("selfcheck"), n = CHECK_N, total = n * n;
    if (left.cpu || !left.renderer.prog) {
      el.textContent = "self-check: not run (no WebGL picture to check; the pictures are computed by the CPU reference code).";
      return;
    }
    var w = st.cls.window, dx = (w[1] - w[0]) / n, dy = (w[3] - w[2]) / n;
    var s = { K: st.set.param.K, delta: st.set.param.delta, tolP: SH.tolP };
    left.renderer.uploadParam([(w[0] + w[1]) / 2, (w[2] + w[3]) / 2]);
    var gpu = left.renderer.readFlat(n, -(w[1] - w[0]) / 2, -(w[3] - w[2]) / 2, dx, dy, s);
    if (!gpu) { el.textContent = "self-check: could not read back the GPU picture."; return; }
    var agree = 0, bothCap = 0, sameK = 0;
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        var t = [w[0] + (i + 0.5) * dx, w[2] + (j + 0.5) * dy], f = null, code;
        try { f = C.paramFate(st.mem, st.cls, t, s); code = C.fateCode(f); } catch (e) { code = -1; }
        var g = gpu.code[j * n + i];
        if (code === g) agree++;
        if (f && f.kind === "cycle" && g >= 32) { bothCap++; if (Math.min(f.k, 255) === gpu.k[j * n + i]) sameK++; }
      }
    }
    el.textContent = "self-check: " + agree + " of " + total + " cells agree between GPU and CPU (kind, colour, period; map " + mapShort(st.mem) +
      ", window [" + w.join(", ") + "], iterates " + s.K + ", δ " + s.delta + ", period tolerance " + s.tolP + "; capture time equal in " +
      sameK + " of " + bothCap + " cells captured on both; " + left.renderer.prec + " float, WebGL" + left.renderer.ver + ").";
    left.request();   // the default framebuffer is redrawn after the off-screen pass
  }
  var selfCheckT = null;
  function selfCheckLater() { if (selfCheckT) clearTimeout(selfCheckT); selfCheckT = setTimeout(function () { selfCheckT = null; selfCheck(); }, 400); }

  /* ---------- controls: iterates and delta sliders, toggles, keys (E l.141-147, l.202-213) ---------- */
  function syncControls() {
    ["param", "dyn"].forEach(function (m) {
      var k = m === "param" ? "p" : "d", s = st.set[m];
      $(k + "-iter").value = s.K; $(k + "-iter-v").textContent = s.K;
      $(k + "-delta").value = Math.log10(s.delta); $(k + "-delta-v").textContent = s.delta.toExponential(0);
    });
    $("t-markers").checked = st.show.markers; $("t-labels").checked = st.show.labels; $("t-orbit").checked = st.show.orbit;
    $("t-bands").checked = st.show.bands; $("t-percol").checked = st.show.perCol; $("orbit-n").value = st.orbitN;
  }
  function paneOf(m) { return m === "param" ? left : right; }
  function setIter(m, K) {
    K = Math.max(C.ITER.min, Math.min(C.ITER.max, Math.round(K / C.ITER.step) * C.ITER.step));
    if (st.set[m].K === K) return;
    st.set[m].K = K; syncControls(); paneOf(m).request(); renderTInfo();
    if (m === "param") selfCheckLater();
  }
  function setDelta(m, lg) {
    var D = C.DELTA;
    lg = Math.max(D.log10min, Math.min(D.log10max, Math.round(lg / D.log10step) * D.log10step));
    st.set[m].delta = Math.pow(10, lg); syncControls(); paneOf(m).request(); renderTInfo();
    if (m === "param") selfCheckLater();
  }
  function toggle(name) {
    st.show[name] = !st.show[name]; syncControls();
    if (name === "perCol") renderLegend();
    left.request(); right.request();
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
    $("orbit-n").onchange = function () {
      var v = Math.round(+this.value);
      st.orbitN = isFinite(v) ? Math.max(1, Math.min(2000, v)) : 60; syncControls(); right.request();
    };
    $("fit").onclick = function () { st.dview = fitView(); right.request(); writeHash(); };
    document.addEventListener("keydown", function (e) {
      var tg = e.target && e.target.tagName;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (tg === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "range" || tg === "SELECT" || tg === "TEXTAREA") return;
      var keys = { k: "markers", l: "labels", o: "orbit", w: "bands", p: "perCol" };
      if (keys[e.key]) { toggle(keys[e.key]); e.preventDefault(); return; }
      if (e.key === "+" || e.key === "=" || e.key === "-") {
        // the pane under the cursor; both panes if the cursor is over neither
        var d = e.key === "-" ? -C.ITER.key : C.ITER.key, ms = st.hoverPane ? [st.hoverPane.mode] : ["param", "dyn"];
        ms.forEach(function (m) { setIter(m, st.set[m].K + d); });
        e.preventDefault();
      }
    });
    syncControls();
  }

  function init() {
    if (degError) addNote(degError + " Pictures are computed on the CPU.");
    readHash();
    left = new Pane("p", "param");
    right = new Pane("d", "dyn");
    if (degError) { left.useCPU("degree limit"); right.useCPU("degree limit"); }
    [left, right].forEach(function (p) {
      if (!p.cpu && p.renderer.prec !== "highp") addNote("This device has no high-precision floats in fragment shaders; the pictures are rougher than usual.");
    });
    renderTier();
    bindControls();
    setMember(st.mem);
    renderSelectors();
    $("clsel").onchange = function () { setClass(classById[this.value]); renderSelectors(); };
    $("prevcls").onclick = function () { step(-1); };
    $("nextcls").onclick = function () { step(1); };
    $("reset").onclick = function () { st.pview = classView(st.cls); st.dview = fitView(); left.request(); right.request(); writeHash(); };
    function step(d) {
      var i = DATA.classes.indexOf(st.cls), n = DATA.classes.length;
      setClass(DATA.classes[(i + d + n) % n]); renderSelectors();
    }
    window.addEventListener("hashchange", function () {
      if (location.hash === lastHash) return;
      var oldCls = st.cls, oldMem = st.mem;
      readHash();
      if (st.cls !== oldCls || st.mem !== oldMem) { setMember(st.mem); renderSelectors(); }
      else { renderTInfo(); left.request(); right.request(); }
    });
    var b = DATA.build || {};
    $("datainfo").textContent = "Data: " + DATA.classes.length + " curves, " +
      DATA.classes.reduce(function (s, c) { return s + c.members.length; }, 0) + " maps" +
      (b.source === "SAMPLE" ? " (development sample, not the published data)" : "") +
      (DATA.meta && DATA.meta.date ? ", " + DATA.meta.date : "") + ". Degree in t at most " + degs.nd + " (map) and " + degs.pos +
      " (positions); shader uniforms for this map: " + uniformVectors("param", st.mem, st.cls) + " vectors.";
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
