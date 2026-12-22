/* Cubic PCF COR atlas: df64 ("double-float", about 46 bits) programs for the dynamical pane (Item 1) and the
 * parameter pane (Item 2, second half of this file), and their JS emulations.
 * REGISTRATION: runs/2026-12-13-df64/REGISTRATION.md v2, Item 1. Browser: window.CubicDF64. Node: module.exports.
 *
 * What is here (one op program, two emitters):
 *   KERNELS  the arithmetic of the pane as an op program (statements [dst, type, op, args...]; types c = complex df64,
 *            r = real df64, f = float32). glslKernels() emits it as GLSL ES 3.00 on df64.glsl (df64_*), emuKernels(E)
 *            as JS on df64_emu.js (E.*, Math.fround after every float32 operation). The control flow around the kernels
 *            (main loop, capture test, period test, outputs) is written twice, GLSL in fragSource and JS in
 *            makeEmulation, statement for statement in the same order; the static audit (item1/AUDIT_f32_ops.md) lists
 *            every float32 operation of the shader that touches orbit state.
 *   fragSource(struct, C, colourLib)  the fragment shader (#version 300 es) for a cycle structure (CubicCore.cycleStructure
 *            list), with df64.glsl (window.DF64.GLSL) included; VS the vertex shader.
 *   pack(pre, S, view, opts)  the uniforms as uploaded: every hi/lo value split as hi = fround(x), lo = fround(x - hi).
 *   Renderer(gl)  compile / upload / draw (full quad, or single pixels as points for tests) / read back.
 *   makeEmulation(E, struct)  the JS emulation of exactly that shader (flat code and k, and the debug point).
 *
 * Arithmetic of the shader (the float32 program of cubic_view.js fragSource "dyn", re-done in df64):
 *   z = (x0 + fx dx, y0 + fy dy) in df64 (fx, fy = gl_FragCoord, exact in float32; x0, y0, dx, dy uploaded hi/lo);
 *   Z = nrm(S(z)), S(v) = [Sa v - conj(Sb) : Sb v + conj(Sa)] (Sa, Sb hi/lo); the orbit, nrm (division by the df64 norm),
 *   stepf (the cubic forms with the 8 hi/lo coefficients uA, uB) and the chordal distances |z1 w2 - z2 w1| in df64;
 *   the comparisons against th (float32 uniform uTh, CubicCore.thresholds rounded to float32) and tolP (uTolP, 1e-7 on this
 *   path), the norm test (> 1e-30), colours and smoothing use the hi part of the df64 values, in float32.
 * Modes (uniform int uMode): 0 colour (the page), 1 flat (red = CubicCore.fateCode, green = min(k, 255); RGBA8),
 *   2 debug: the nominal point z as (re.hi, re.lo, im.hi, im.lo) (RGBA32F), 3 echo: pixel i (gl_FragCoord.x - 0.5) writes the
 *   i-th hi/lo uniform vec4 in ECHO order (RGBA32F).
 * Labels (REGISTRATION Item 2, exact strings): LABELS.f32 / LABELS.df64. df64 is about 46 bits, less than float64, and is labelled as such.
 * Domain of df64.glsl: [1e-24, 1e34) (see its header); the orbit is normalised (|Z| = 1) and the coefficients are divided
 *   by their largest modulus on the host (CubicCore.normalizeCoefs), so orbit values stay <= 1 in modulus.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CubicDF64 = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var LABELS = { f32: "GPU, single precision (float32)", df64: "GPU, df64 (about 46 bits)" };
  var CLAMP_REL = 1.338e-11;        // REGISTRATION section 1 "Clamp": df64 minimum units per CSS pixel at DPR 1 = CLAMP_REL x max(1, |c|)
  function clampUpp(c) { return CLAMP_REL * Math.max(1, Math.sqrt(c[0] * c[0] + c[1] * c[1])); }

  /* ---------- the op program ---------- */
  // statement: [dst, type, op, arg...]; a kernel: {name, ret: [type, expr-name or ['hi', name]], params: [[name, type]], body}
  var KERNELS = [
    { name: "cdf_chord", params: [["z1", "c"], ["z2", "c"], ["w1", "c"], ["w2", "c"]], ret: ["f", "hi", "r"], body: [
      ["p", "c", "cmul", "z1", "w2"], ["q", "c", "cmul", "z2", "w1"], ["d", "c", "csub", "p", "q"],
      ["s", "r", "cabs2", "d"], ["r", "r", "sqrt", "s"]] },
    { name: "cdf_len", params: [["z1", "c"], ["z2", "c"]], ret: ["r", "n"], body: [
      ["s1", "r", "cabs2", "z1"], ["s2", "r", "cabs2", "z2"], ["s", "r", "add", "s1", "s2"], ["n", "r", "sqrt", "s"]] },
    { name: "cdf_scale", params: [["c", "c"], ["n", "r"]], ret: ["c", "o"], body: [
      ["x", "r", "re", "c"], ["y", "r", "im", "c"], ["a", "r", "div", "x", "n"], ["b", "r", "div", "y", "n"], ["o", "c", "C", "a", "b"]] },
    { name: "cdf_formN", params: [["z1", "c"], ["z2", "c"], ["a0", "c"], ["a1", "c"], ["a2", "c"], ["a3", "c"]], ret: ["c", "n"], body: [
      ["z1s", "c", "cmul", "z1", "z1"], ["z2s", "c", "cmul", "z2", "z2"],
      ["m0", "c", "cmul", "z2s", "z2"], ["m1", "c", "cmul", "z1", "z2s"], ["m2", "c", "cmul", "z1s", "z2"], ["m3", "c", "cmul", "z1s", "z1"],
      ["t0", "c", "cmul", "a0", "m0"], ["t1", "c", "cmul", "a1", "m1"], ["t2", "c", "cmul", "a2", "m2"], ["t3", "c", "cmul", "a3", "m3"],
      ["u0", "c", "cadd", "t0", "t1"], ["u1", "c", "cadd", "u0", "t2"], ["n", "c", "cadd", "u1", "t3"]] },
    { name: "cdf_coord", params: [["c0", "r"], ["fc", "f"], ["st", "r"]], ret: ["r", "z"], body: [
      ["fr", "r", "f2r", "fc"], ["p", "r", "mul", "fr", "st"], ["z", "r", "add", "c0", "p"]] },
    { name: "cdf_view1", params: [["sa", "c"], ["sb", "c"], ["z", "c"]], ret: ["c", "o"], body: [
      ["p", "c", "cmul", "sa", "z"], ["q", "c", "conj", "sb"], ["o", "c", "csub", "p", "q"]] },
    { name: "cdf_view2", params: [["sa", "c"], ["sb", "c"], ["z", "c"]], ret: ["c", "o"], body: [
      ["p", "c", "cmul", "sb", "z"], ["q", "c", "conj", "sa"], ["o", "c", "cadd", "p", "q"]] }
  ];
  var GTYPE = { c: "vec4", r: "vec2", f: "float" };
  var GOP = {
    cmul: function (a) { return "df64_cmul(" + a[0] + ", " + a[1] + ")"; }, cadd: function (a) { return "df64_cadd(" + a[0] + ", " + a[1] + ")"; },
    csub: function (a) { return "df64_csub(" + a[0] + ", " + a[1] + ")"; }, cabs2: function (a) { return "df64_cabs2(" + a[0] + ")"; },
    add: function (a) { return "df64_add(" + a[0] + ", " + a[1] + ")"; }, mul: function (a) { return "df64_mul(" + a[0] + ", " + a[1] + ")"; },
    div: function (a) { return "df64_div(" + a[0] + ", " + a[1] + ")"; }, sqrt: function (a) { return "df64_sqrt(" + a[0] + ")"; },
    re: function (a) { return a[0] + ".xy"; }, im: function (a) { return a[0] + ".zw"; }, C: function (a) { return "vec4(" + a[0] + ", " + a[1] + ")"; },
    conj: function (a) { return "vec4(" + a[0] + ".xy, -" + a[0] + ".zw)"; }, f2r: function (a) { return "vec2(" + a[0] + ", 0.0)"; }
  };
  var JOP = {
    cmul: function (a) { return "E.cmul(" + a[0] + ", " + a[1] + ")"; }, cadd: function (a) { return "E.cadd(" + a[0] + ", " + a[1] + ")"; },
    csub: function (a) { return "E.csub(" + a[0] + ", " + a[1] + ")"; }, cabs2: function (a) { return "E.cabs2(" + a[0] + ")"; },
    add: function (a) { return "E.add(" + a[0] + ", " + a[1] + ")"; }, mul: function (a) { return "E.mul(" + a[0] + ", " + a[1] + ")"; },
    div: function (a) { return "E.div(" + a[0] + ", " + a[1] + ")"; }, sqrt: function (a) { return "E.sqrt(" + a[0] + ")"; },
    re: function (a) { return "[" + a[0] + "[0], " + a[0] + "[1]]"; }, im: function (a) { return "[" + a[0] + "[2], " + a[0] + "[3]]"; },
    C: function (a) { return "[" + a[0] + "[0], " + a[0] + "[1], " + a[1] + "[0], " + a[1] + "[1]]"; },
    conj: function (a) { return "[" + a[0] + "[0], " + a[0] + "[1], -" + a[0] + "[2], -" + a[0] + "[3]]"; },
    f2r: function (a) { return "[" + a[0] + ", 0]"; }
  };
  function glslKernels(list) {
    return (list || KERNELS).map(function (k) {
      var L = [GTYPE[k.ret[0]] + " " + k.name + "(" + k.params.map(function (p) { return GTYPE[p[1]] + " " + p[0]; }).join(", ") + ") {"];
      k.body.forEach(function (s) { L.push("  " + GTYPE[s[1]] + " " + s[0] + " = " + GOP[s[2]](s.slice(3)) + ";"); });
      L.push("  return " + (k.ret[1] === "hi" ? k.ret[2] + ".x" : k.ret[1]) + ";");
      L.push("}");
      return L.join("\n");
    }).join("\n");
  }
  function emuKernelSource(list) {
    list = list || KERNELS;
    return list.map(function (k) {
      var L = ["function " + k.name + "(" + k.params.map(function (p) { return p[0]; }).join(", ") + ") {"];
      k.body.forEach(function (s) { L.push("  const " + s[0] + " = " + JOP[s[2]](s.slice(3)) + ";"); });
      L.push("  return " + (k.ret[1] === "hi" ? k.ret[2] + "[0]" : k.ret[1]) + ";");
      L.push("}");
      return L.join("\n");
    }).join("\n") + "\nreturn {" + list.map(function (k) { return k.name + ": " + k.name; }).join(", ") + "};";
  }
  function emuKernels(E, list) { return new Function("E", emuKernelSource(list))(E); }   // eslint-disable-line no-new-func

  /* hand-mirrored helpers around the kernels (GLSL here; JS in makeEmulation) */
  var GLSL_HELPERS = [
    "float cdf_nrm(inout vec4 z1, inout vec4 z2) {",
    "  vec2 n = cdf_len(z1, z2);",
    "  if (!(n.x > 1e-30)) { z1 = vec4(0.0); z2 = vec4(0.0); return 0.0; }",
    "  z1 = cdf_scale(z1, n); z2 = cdf_scale(z2, n); return 1.0;",
    "}",
    "float cdf_step(inout vec4 z1, inout vec4 z2) {",
    "  vec4 n = cdf_formN(z1, z2, uA[0], uA[1], uA[2], uA[3]);",
    "  vec4 d = cdf_formN(z1, z2, uB[0], uB[1], uB[2], uB[3]);",
    "  z1 = n; z2 = d;",
    "  return cdf_nrm(z1, z2);",
    "}"].join("\n");

  var VS = "#version 300 es\nin vec2 aPos;\nvoid main() { gl_Position = vec4(aPos, 0.0, 1.0); gl_PointSize = 1.0; }\n";

  function glslFloat(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }
  function vec3c(c) { return "vec3(" + c.map(glslFloat).join(", ") + ")"; }

  /* ECHO order of the hi/lo uniform vec4s (mode 3, U-1) */
  function echoNames(np) {
    var n = ["uVX", "uVY", "uSa", "uSb"], j;
    for (j = 0; j < 4; j++) n.push("uA[" + j + "]");
    for (j = 0; j < 4; j++) n.push("uB[" + j + "]");
    for (j = 0; j < np; j++) n.push("uP1[" + j + "]");
    for (j = 0; j < np; j++) n.push("uP2[" + j + "]");
    return n;
  }
  /* uniform vec4 slots of the program (budget check; float uniforms and arrays counted one slot per element) */
  function uniformVectors(np) { var m = Math.max(np, 1); return 4 + 8 + 2 * m + m + 4 + 1 + 1; }

  /* the fragment shader for a cycle structure (CubicCore.cycleStructure list: pos, n, base, e per marked-cycle point);
   * C = CubicCore (constants), colourLib = cubic_view.js's colourLib() text (pal, perColor, shadeT, greyT; uses uBands) */
  function fragSource(struct, C, colourLib, GLSLdf64) {
    var np = struct.length, m = Math.max(np, 1), KMAX = C.ITER.max, L = [];
    L.push("#version 300 es");
    L.push("precision highp float;");
    L.push("precision highp int;");
    L.push("// cubic_df64.js: dynamical pane in df64 (about 46 bits). " + LABELS.df64 + ".");
    L.push(GLSLdf64);
    L.push("uniform vec4 uVX; uniform vec4 uVY;   // (x0.hi, x0.lo, dx.hi, dx.lo), (y0.hi, y0.lo, dy.hi, dy.lo)");
    L.push("uniform vec4 uSa; uniform vec4 uSb;   // view transform S, complex df64");
    L.push("uniform vec4 uA[4]; uniform vec4 uB[4];   // the 8 normalised map coefficients, complex df64");
    L.push("uniform vec4 uP1[" + m + "]; uniform vec4 uP2[" + m + "];   // marked-cycle points (z1, z2), complex df64");
    L.push("uniform float uTh[" + m + "];   // capture radii (float32)");
    L.push("uniform float uK; uniform float uTolP; uniform float uBands; uniform float uPerCol; uniform int uMode;");
    L.push("out vec4 oColor;");
    L.push(glslKernels());
    L.push(GLSL_HELPERS);
    L.push(colourLib);
    L.push("void main() {");
    L.push("  if (uMode == 3) {");
    var names = echoNames(np);
    L.push("    int i = int(gl_FragCoord.x);");
    names.forEach(function (nm, i) { L.push("    " + (i ? "else " : "") + "if (i == " + i + ") oColor = " + nm + ";"); });
    L.push("    else oColor = vec4(0.0);");
    L.push("    return;");
    L.push("  }");
    L.push("  vec2 zx = cdf_coord(uVX.xy, gl_FragCoord.x, uVX.zw);");
    L.push("  vec2 zy = cdf_coord(uVY.xy, gl_FragCoord.y, uVY.zw);");
    L.push("  if (uMode == 2) { oColor = vec4(zx, zy); return; }");
    L.push("  vec4 z = vec4(zx, zy);");
    L.push("  vec4 Z1 = cdf_view1(uSa, uSb, z), Z2 = cdf_view2(uSa, uSb, z);");
    L.push("  float okZ = cdf_nrm(Z1, Z2);");
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0, okS = 1.0;");
    L.push("  bool done = false;");
    L.push("  if (okZ < 0.5) { kind = 1.0; done = true; }");
    L.push("  vec4 Zp1 = Z1, Zp2 = Z2;");
    L.push("  for (int k = 0; k <= " + KMAX + "; k++) {");
    L.push("    if (done) break;");
    L.push("    float kf = float(k);");
    L.push("    if (kf > uK) break;");
    struct.forEach(function (p, j) {
      var phase = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" +
        glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    if (!done && uTh[" + j + "] > 0.0) { float dj = cdf_chord(Z1, Z2, uP1[" + j + "], uP2[" + j + "]); if (dj < uTh[" + j + "]) { done = true; kind = 3.0; kk = kf;" +
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - " + (p.e === 3 ? glslFloat(1 / Math.log(3)) + " * log(" : "log2(") +
        "max(1.0, log(max(dj, 1e-30)) / log(uTh[" + j + "]))); } }");
    });
    L.push("    if (done) break;");
    L.push("    if (uMode == 0 && k >= 2) { float dc = cdf_chord(Z1, Z2, Zp1, Zp2); if (tconv < 0.0 && dc < " + glslFloat(C.TCONV.inside) + ") tconv = kf - 1.0;" +
      " if (tconv >= 0.0 && dc > " + glslFloat(C.TCONV.outside) + ") tconv = -1.0; }");
    L.push("    if (kf < uK) { Zp1 = Z1; Zp2 = Z2; okS = cdf_step(Z1, Z2); if (okS < 0.5) { done = true; kind = 1.0; kk = kf + 1.0; } }");
    L.push("  }");
    L.push("  if (!done) {");
    L.push("    kk = uK; vec4 W1 = Z1, W2 = Z2;");
    L.push("    for (int p = 1; p <= " + C.PERIOD_MAX + "; p++) {");
    L.push("      okS = cdf_step(W1, W2);");
    L.push("      if (okS < 0.5) { kind = 1.0; break; }");
    L.push("      if (cdf_chord(Z1, Z2, W1, W2) < uTolP) { kind = 2.0; per = float(p); break; }");
    L.push("    }");
    L.push("  }");
    L.push("  if (uMode == 1) {");
    L.push("    float code = kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0;");
    L.push("    oColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return;");
    L.push("  }");
    L.push("  vec3 col = " + vec3c(C.UNDECIDED) + " / 255.0;");
    L.push("  if (kind > 0.5 && kind < 1.5) col = " + vec3c(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + glslFloat(C.GREY_FIXED) + ", max(tconv, 0.0)) :" +
      " (uPerCol > 0.5 ? perColor(per) : greyT(" + glslFloat(C.GREY_OTHER) + ", uK));");
    L.push("  if (kind > 2.5) col = shadeT(pal(ent), max(ts, 0.0));");
    L.push("  oColor = vec4(col, 1.0);");
    L.push("}");
    return L.join("\n");
  }

  /* ---------- uniforms ---------- */
  var fr = Math.fround;
  function split64(x) { var hi = fr(x); return [hi, fr(x - hi)]; }
  /* pre = {coefs (8 complex, normalised), cyclePts (CubicCore list, .pt homogeneous or null), th}; S = {a, b} (view
   * transform); view = {x0, y0, dx, dy} (float64). opts.droplo: lo parts of the corner (x0, y0) and of the 8
   * coefficients zeroed (REGISTRATION section 2 negative control). Returns Float32Arrays exactly as uploaded. */
  function pack(pre, S, view, opts) {
    opts = opts || {};
    var dl = !!opts.droplo, np = pre.cyclePts.length, m = Math.max(np, 1);
    var sp = function (x, drop) { var s = split64(x); return drop ? [s[0], 0] : s; };
    var cpx = function (z, drop) { var a = sp(z[0], drop), b = sp(z[1], drop); return [a[0], a[1], b[0], b[1]]; };
    var X0 = sp(view.x0, dl), DX = sp(view.dx, false), Y0 = sp(view.y0, dl), DY = sp(view.dy, false);
    var o = { VX: new Float32Array([X0[0], X0[1], DX[0], DX[1]]), VY: new Float32Array([Y0[0], Y0[1], DY[0], DY[1]]),
              Sa: new Float32Array(cpx(S.a, false)), Sb: new Float32Array(cpx(S.b, false)),
              A: new Float32Array(16), B: new Float32Array(16), P1: new Float32Array(4 * m), P2: new Float32Array(4 * m),
              Th: new Float32Array(m), np: np, droplo: dl };
    for (var k = 0; k < 4; k++) { o.A.set(cpx(pre.coefs[k], dl), 4 * k); o.B.set(cpx(pre.coefs[4 + k], dl), 4 * k); }
    pre.cyclePts.forEach(function (p, j) {
      if (p.pt) { o.P1.set(cpx(p.pt[0], false), 4 * j); o.P2.set(cpx(p.pt[1], false), 4 * j); o.Th[j] = pre.th[j]; }
    });
    // the float64 values behind each hi/lo vec4, in ECHO order (for U-1): [re, im] or [corner, step]
    o.src = [[view.x0, view.dx], [view.y0, view.dy], S.a.slice(), S.b.slice()];
    for (k = 0; k < 8; k++) o.src.push(pre.coefs[k].slice());
    pre.cyclePts.forEach(function (p) { o.src.push(p.pt ? p.pt[0].slice() : [0, 0]); });
    pre.cyclePts.forEach(function (p) { o.src.push(p.pt ? p.pt[1].slice() : [0, 0]); });
    return o;
  }
  /* the packed uniforms in ECHO order, as one Float32Array (4 per vec4) */
  function echoArray(u) {
    var parts = [u.VX, u.VY, u.Sa, u.Sb], j;
    for (j = 0; j < 4; j++) parts.push(u.A.subarray(4 * j, 4 * j + 4));
    for (j = 0; j < 4; j++) parts.push(u.B.subarray(4 * j, 4 * j + 4));
    for (j = 0; j < u.np; j++) parts.push(u.P1.subarray(4 * j, 4 * j + 4));
    for (j = 0; j < u.np; j++) parts.push(u.P2.subarray(4 * j, 4 * j + 4));
    var out = new Float32Array(4 * parts.length);
    parts.forEach(function (p, i) { out.set(p, 4 * i); });
    return out;
  }

  /* ---------- WebGL2 renderer of the df64 program (shares the pane's WebGL2 context) ---------- */
  function Renderer(gl) {
    this.gl = gl; this.ok = false; this.error = null;
    var isGL2 = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext;
    if (!isGL2) { this.error = "the df64 program needs WebGL2 (this context is WebGL1)"; return; }
    if (typeof window === "undefined" || !window.DF64 || !window.DF64.GLSL) { this.error = "df64.js did not load"; return; }
    this.maxVec = gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS);
    this.cbf = gl.getExtension("EXT_color_buffer_float");
    this.buf = gl.createBuffer();
    this.ok = true;
  }
  Renderer.prototype.compile = function (type, src) {
    var gl = this.gl, sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { this.error = "df64 shader compile error: " + gl.getShaderInfoLog(sh); gl.deleteShader(sh); return null; }
    return sh;
  };
  /* (re)build for a cycle structure; false with this.error set (budget, compile, link) */
  Renderer.prototype.setStruct = function (struct, C, colourLib) {
    var gl = this.gl;
    if (!this.ok) return false;
    var src = fragSource(struct, C, colourLib, window.DF64.GLSL);
    if (this.prog && src === this.src) return true;
    if (this.prog) { gl.deleteProgram(this.prog); this.prog = null; this.src = null; }
    this.error = null;
    var need = uniformVectors(struct.length);
    this.need = need;
    if (need > this.maxVec) { this.error = "the df64 program needs " + need + " fragment uniform vectors; the device allows " + this.maxVec; return false; }
    var vs = this.compile(gl.VERTEX_SHADER, VS); if (!vs) return false;
    var fs = this.compile(gl.FRAGMENT_SHADER, src); if (!fs) { gl.deleteShader(vs); return false; }
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = "df64 shader link error: " + gl.getProgramInfoLog(p); gl.deleteProgram(p); return false; }
    this.prog = p; this.src = src; this.np = struct.length; this.loc = {};
    var self = this;
    ["uVX", "uVY", "uSa", "uSb", "uA", "uB", "uP1", "uP2", "uTh", "uK", "uTolP", "uBands", "uPerCol", "uMode", "uZero"].forEach(function (n) {
      self.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]");
    });
    return true;
  };
  /* upload packed uniforms (pack()) and the settings s = {K, tolP, bands, perCol}; mode 0..3 */
  Renderer.prototype.upload = function (u, s, mode) {
    if (this.kind === "param") return this.uploadP(u, s, mode);   // the parameter program (Item 2)
    var gl = this.gl, L = this.loc;
    gl.useProgram(this.prog);
    gl.uniform1ui(L.uZero, 0);
    gl.uniform4fv(L.uVX, u.VX); gl.uniform4fv(L.uVY, u.VY); gl.uniform4fv(L.uSa, u.Sa); gl.uniform4fv(L.uSb, u.Sb);
    gl.uniform4fv(L.uA, u.A); gl.uniform4fv(L.uB, u.B); gl.uniform4fv(L.uP1, u.P1); gl.uniform4fv(L.uP2, u.P2);
    gl.uniform1fv(L.uTh, u.Th);
    gl.uniform1f(L.uK, s.K); gl.uniform1f(L.uTolP, s.tolP);
    gl.uniform1f(L.uBands, s.bands ? 1 : 0); gl.uniform1f(L.uPerCol, s.perCol ? 1 : 0);
    gl.uniform1i(L.uMode, mode);
  };
  Renderer.prototype.bindQuad = function (verts) {
    var gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STREAM_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  };
  var QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]);
  /* draw the page picture (mode 0) into the current framebuffer, w x h */
  Renderer.prototype.draw = function (w, h, u, s) {
    var gl = this.gl;
    this.upload(u, s, 0);
    gl.viewport(0, 0, w, h);
    this.bindQuad(QUAD);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  /* offscreen target w x h: RGBA8 (flat) or RGBA32F (debug / echo) */
  Renderer.prototype.target = function (w, h, f32) {
    var gl = this.gl, tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    if (f32) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    var st = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    return { tex: tex, fb: fb, ok: st === gl.FRAMEBUFFER_COMPLETE, status: st, w: w, h: h, f32: f32 };
  };
  Renderer.prototype.release = function (t) {
    var gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(t.fb); gl.deleteTexture(t.tex);
  };
  /* render single pixels (col, row; row 0 = bottom) of a w x h buffer as points; mode 1 (flat, RGBA8) or 2 (debug,
   * RGBA32F); chunk points per draw (each draw is followed by a 1-pixel readPixels, which waits for it). Returns per pixel
   * mode 1: {code, k}; mode 2: [re.hi, re.lo, im.hi, im.lo]. */
  Renderer.prototype.readPixelsAt = function (pixels, w, h, u, s, mode, chunk) {
    var gl = this.gl, f32 = mode !== 1, t = this.target(w, h, f32);
    if (!t.ok) { this.release(t); return { error: "framebuffer status " + t.status }; }
    this.upload(u, s, mode);
    gl.viewport(0, 0, w, h);
    chunk = chunk || 256;
    var out = [], one = f32 ? new Float32Array(4) : new Uint8Array(4);
    for (var i0 = 0; i0 < pixels.length; i0 += chunk) {
      var n = Math.min(chunk, pixels.length - i0), v = new Float32Array(2 * n);
      for (var i = 0; i < n; i++) {
        var p = pixels[i0 + i];
        v[2 * i] = (p[0] + 0.5) / w * 2 - 1; v[2 * i + 1] = (p[1] + 0.5) / h * 2 - 1;
      }
      this.bindQuad(v);
      gl.drawArrays(gl.POINTS, 0, n);
      gl.readPixels(pixels[i0][0], pixels[i0][1], 1, 1, gl.RGBA, f32 ? gl.FLOAT : gl.UNSIGNED_BYTE, one);
    }
    var all = f32 ? new Float32Array(4 * w * h) : new Uint8Array(4 * w * h);
    gl.readPixels(0, 0, w, h, gl.RGBA, f32 ? gl.FLOAT : gl.UNSIGNED_BYTE, all);
    pixels.forEach(function (p) {
      var o = 4 * (p[1] * w + p[0]);
      out.push(f32 ? [all[o], all[o + 1], all[o + 2], all[o + 3]] : { code: all[o], k: all[o + 1] });
    });
    var err = gl.getError();
    this.release(t);
    return { out: out, glError: err };
  };
  /* Item 2: the same outputs from ONE full-buffer draw (a quad over w x h) instead of point draws; the fragment shader and
   * gl_FragCoord of each pixel are the same, so each pixel's output is the same; returns the requested pixels as readPixelsAt */
  Renderer.prototype.readFull = function (pixels, w, h, u, s, mode) {
    var gl = this.gl, f32 = mode !== 1, t = this.target(w, h, f32);
    if (!t.ok) { this.release(t); return { error: "framebuffer status " + t.status }; }
    this.upload(u, s, mode);
    gl.viewport(0, 0, w, h);
    this.bindQuad(QUAD);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    var all = f32 ? new Float32Array(4 * w * h) : new Uint8Array(4 * w * h);
    gl.readPixels(0, 0, w, h, gl.RGBA, f32 ? gl.FLOAT : gl.UNSIGNED_BYTE, all);
    var out = pixels.map(function (p) {
      var o = 4 * (p[1] * w + p[0]);
      return f32 ? [all[o], all[o + 1], all[o + 2], all[o + 3]] : { code: all[o], k: all[o + 1] };
    });
    var err = gl.getError();
    this.release(t);
    return { out: out, glError: err };
  };
  /* mode 3: the hi/lo uniforms as the shader reads them, one vec4 per pixel of an N x 1 RGBA32F target */
  Renderer.prototype.readEcho = function (u) {
    var names = u.echoNames || echoNames(u.np), gl = this.gl, n = names.length, t = this.target(n, 1, true);
    if (!t.ok) { this.release(t); return { error: "framebuffer status " + t.status }; }
    this.upload(u, { K: 0, tolP: 0 }, 3);
    gl.viewport(0, 0, n, 1);
    this.bindQuad(QUAD);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    var px = new Float32Array(4 * n);
    gl.readPixels(0, 0, n, 1, gl.RGBA, gl.FLOAT, px);
    var err = gl.getError();
    this.release(t);
    return { out: px, names: names, glError: err };
  };

  /* ---------- the JS emulation of exactly this shader (df64_emu.js; float32 steps with Math.fround) ---------- */
  function makeEmulation(E, struct, C) {
    var K_ = emuKernels(E), f = E.f, np = struct.length, KMAX = C.ITER.max, PMAX = C.PERIOD_MAX;
    var c30 = f(1e-30);
    var v4 = function (a, i) { return [a[4 * i], a[4 * i + 1], a[4 * i + 2], a[4 * i + 3]]; };
    function nrm(z) {           // z = [z1, z2]; returns ok (0 / 1) and normalises z in place (cdf_nrm)
      var n = K_.cdf_len(z[0], z[1]);
      if (!(n[0] > c30)) { z[0] = [0, 0, 0, 0]; z[1] = [0, 0, 0, 0]; return 0; }
      z[0] = K_.cdf_scale(z[0], n); z[1] = K_.cdf_scale(z[1], n); return 1;
    }
    function step(z, A, B) {    // cdf_step
      var n = K_.cdf_formN(z[0], z[1], A[0], A[1], A[2], A[3]), d = K_.cdf_formN(z[0], z[1], B[0], B[1], B[2], B[3]);
      z[0] = n; z[1] = d;
      return nrm(z);
    }
    function point(u, fx, fy) {
      var zx = K_.cdf_coord([u.VX[0], u.VX[1]], f(fx), [u.VX[2], u.VX[3]]);
      var zy = K_.cdf_coord([u.VY[0], u.VY[1]], f(fy), [u.VY[2], u.VY[3]]);
      return [zx[0], zx[1], zy[0], zy[1]];
    }
    /* flat output (mode 1) at the pixel centre (fx, fy); s = {K, tolP} as uploaded (float32) */
    function run(u, fx, fy, s) {
      var uK = f(s.K), uTolP = f(s.tolP), Sa = Array.from(u.Sa), Sb = Array.from(u.Sb);
      var A = [0, 1, 2, 3].map(function (k) { return v4(u.A, k); }), B = [0, 1, 2, 3].map(function (k) { return v4(u.B, k); });
      var P1 = [], P2 = [], Th = [];
      for (var j = 0; j < np; j++) { P1.push(v4(u.P1, j)); P2.push(v4(u.P2, j)); Th.push(u.Th[j]); }
      var z = point(u, fx, fy);
      var Z = [K_.cdf_view1(Sa, Sb, z), K_.cdf_view2(Sa, Sb, z)];
      var okZ = nrm(Z);
      var kind = 0, kk = 0, ent = 0, per = 0, okS = 1, done = false, cap = -1;
      if (okZ < 0.5) { kind = 1; done = true; }
      for (var k = 0; k <= KMAX; k++) {
        if (done) break;
        var kf = k;
        if (kf > uK) break;
        for (j = 0; j < np; j++) {
          if (!done && Th[j] > 0) {
            var dj = K_.cdf_chord(Z[0], Z[1], P1[j], P2[j]);
            if (dj < Th[j]) {
              done = true; kind = 3; kk = kf; cap = j;
              var p = struct[j], x = f(f(p.pos - 1) - kf);
              var ph = p.n === 1 ? 0 : f(x - f(p.n * Math.floor(f(f(x + 0.5) / p.n))));
              ent = f(p.base + ph);
            }
          }
        }
        if (done) break;
        if (kf < uK) { okS = step(Z, A, B); if (okS < 0.5) { done = true; kind = 1; kk = f(kf + 1); } }
      }
      if (!done) {
        kk = uK;
        var W = [Z[0], Z[1]];
        for (var q = 1; q <= PMAX; q++) {
          okS = step(W, A, B);
          if (okS < 0.5) { kind = 1; break; }
          if (K_.cdf_chord(Z[0], Z[1], W[0], W[1]) < uTolP) { kind = 2; per = q; break; }
        }
      }
      var code = kind > 2.5 ? f(32 + ent) : kind > 1.5 ? f(1 + per) : kind > 0.5 ? 1 : 0;
      return { code: code, k: Math.min(kk, 255), kind: kind, cap: cap };
    }
    return { run: run, point: point, kernels: K_, source: emuKernelSource() };
  }

  /* ======================= Item 2: the PARAMETER pane in df64 (same op-program scheme) =======================
   * Arithmetic (the float32 program of cubic_view.js fragSource "param", re-done in df64):
   *   d = t - t0 = (x0 + fx dx, y0 + fy dy) in df64 (x0, y0 = -u w / 2, -u h / 2 relative to the view centre t0; uploaded hi/lo);
   *   every polynomial of paramLayout (N0..N3, D0..D3, w, the marked points) Taylor-shifted about t0 on the host (float64,
   *   cubic_view.js taylorShift) and uploaded as one complex df64 per vec4 (uC); Horner at d in df64 (h = c_top; h = h d + c_k);
   *   mx = the df64 value of the largest |component| of the 8 coefficients (chosen by hi), the coefficients divided by mx (df64);
   *   w and the marked points normalised (cdf_nrm); the puncture gap (chordal, hi) against PUNCT; the capture radii
   *   th_j = delta (hi/lo uniform uDelta) x min(1, min over the other marked points of chordal) in df64; the orbit, the capture
   *   test (chordal hi < th hi), the period test (chordal hi < tolP) in df64 as in the dynamical program.
   * Modes as the dynamical program: 0 colour, 1 flat, 2 debug (d as (re.hi, re.lo, im.hi, im.lo)), 3 echo (uVX, uVY,
   * (uDelta.hi, uDelta.lo, 0, 0), uC[0..]). */
  var PKERNELS = [
    { name: "cdf_chordr", params: [["z1", "c"], ["z2", "c"], ["w1", "c"], ["w2", "c"]], ret: ["r", "r"], body: [
      ["p", "c", "cmul", "z1", "w2"], ["q", "c", "cmul", "z2", "w1"], ["d", "c", "csub", "p", "q"],
      ["s", "r", "cabs2", "d"], ["r", "r", "sqrt", "s"]] },
    { name: "cdf_hstep", params: [["h", "c"], ["d", "c"], ["c", "c"]], ret: ["c", "o"], body: [
      ["p", "c", "cmul", "h", "d"], ["o", "c", "cadd", "p", "c"]] },
    { name: "cdf_thr", params: [["dl", "r"], ["m", "r"]], ret: ["r", "o"], body: [["o", "r", "mul", "dl", "m"]] }
  ];
  var GLSL_PHELPERS = [
    "float cdf_stepc(inout vec4 z1, inout vec4 z2, vec4 a0, vec4 a1, vec4 a2, vec4 a3, vec4 b0, vec4 b1, vec4 b2, vec4 b3) {",
    "  vec4 n = cdf_formN(z1, z2, a0, a1, a2, a3);",
    "  vec4 d = cdf_formN(z1, z2, b0, b1, b2, b3);",
    "  z1 = n; z2 = d;",
    "  return cdf_nrm(z1, z2);",
    "}",
    "vec2 cdf_absmax(vec2 m, vec2 x) { vec2 a = x.x < 0.0 ? df64_neg(x) : x; return a.x > m.x ? a : m; }"].join("\n");
  function pcount(lay) { return Math.max(1, lay.total); }
  function pUniformVectors(lay) { return 2 + 1 + pcount(lay) + 5 + 1; }   // uVX uVY, uDelta, uC, five scalars, df64.glsl's uZero
  function pEchoNames(lay) { var n = ["uVX", "uVY", "vec4(uDelta, 0.0, 0.0)"]; for (var j = 0; j < lay.total; j++) n.push("uC[" + j + "]"); return n; }
  /* lay = cubic_view.js paramLayout(mem, cls) (polys {off, len}, w, marked, pts); struct = CubicCore.cycleStructure(mem, cls) */
  function fragSourceParam(lay, struct, C, colourLib, GLSLdf64) {
    var KMAX = C.ITER.max, L = [], nM = lay.marked.length;
    var horner = function (nm, poly) {
      var q = ["vec4 " + nm + " = uC[" + (poly.off + poly.len - 1) + "];"];
      for (var k = poly.len - 2; k >= 0; k--) q.push(nm + " = cdf_hstep(" + nm + ", d, uC[" + (poly.off + k) + "]);");
      return q.join(" ");
    };
    var ratCode = function (r) {
      if (!r) return "P1 = vec4(1.0, 0.0, 0.0, 0.0); P2 = vec4(0.0); okP = 1.0;";
      return "{ " + horner("hn", r.num) + " " + horner("hd", r.den) + " P1 = hn; P2 = hd; okP = cdf_nrm(P1, P2); }";
    };
    L.push("#version 300 es");
    L.push("precision highp float;");
    L.push("precision highp int;");
    L.push("// cubic_df64.js: parameter pane in df64 (about 46 bits). " + LABELS.df64 + ".");
    L.push(GLSLdf64);
    L.push("uniform vec4 uVX; uniform vec4 uVY;   // (x0.hi, x0.lo, dx.hi, dx.lo), (y0.hi, y0.lo, dy.hi, dy.lo); x0, y0 relative to t0");
    L.push("uniform vec2 uDelta;   // delta, hi/lo");
    L.push("uniform vec4 uC[" + pcount(lay) + "];   // Taylor coefficients about t0, one complex df64 each");
    L.push("uniform float uK; uniform float uTolP; uniform float uBands; uniform float uPerCol; uniform int uMode;");
    L.push("out vec4 oColor;");
    L.push(glslKernels());
    L.push(glslKernels(PKERNELS));
    L.push(GLSL_HELPERS.split("\n").slice(0, 5).join("\n"));   // cdf_nrm only (cdf_step reads uA / uB, which this program has not)
    L.push(GLSL_PHELPERS);
    L.push(colourLib);
    L.push("void main() {");
    L.push("  if (uMode == 3) {");
    L.push("    int i = int(gl_FragCoord.x);");
    pEchoNames(lay).forEach(function (nm, i) { L.push("    " + (i ? "else " : "") + "if (i == " + i + ") oColor = " + nm + ";"); });
    L.push("    else oColor = vec4(0.0);");
    L.push("    return;");
    L.push("  }");
    L.push("  vec2 dx = cdf_coord(uVX.xy, gl_FragCoord.x, uVX.zw);");
    L.push("  vec2 dy = cdf_coord(uVY.xy, gl_FragCoord.y, uVY.zw);");
    L.push("  if (uMode == 2) { oColor = vec4(dx, dy); return; }");
    L.push("  vec4 d = vec4(dx, dy);");
    ["a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3"].forEach(function (nm, j) { L.push("  " + horner(nm, lay.polys[j])); });
    L.push("  vec2 mx = vec2(0.0);");
    ["a0", "a1", "a2", "a3", "b0", "b1", "b2", "b3"].forEach(function (nm) { L.push("  mx = cdf_absmax(mx, " + nm + ".xy); mx = cdf_absmax(mx, " + nm + ".zw);"); });
    L.push("  if (mx.x > 0.0) { a0 = cdf_scale(a0, mx); a1 = cdf_scale(a1, mx); a2 = cdf_scale(a2, mx); a3 = cdf_scale(a3, mx);" +
      " b0 = cdf_scale(b0, mx); b1 = cdf_scale(b1, mx); b2 = cdf_scale(b2, mx); b3 = cdf_scale(b3, mx); }");
    L.push("  vec4 P1, P2; float okP;");
    L.push("  " + ratCode(lay.w) + " vec4 Z1 = P1, Z2 = P2; float okZ = mx.x > 0.0 ? okP : 0.0;");
    lay.marked.forEach(function (r, i) { L.push("  " + ratCode(r) + " vec4 M" + i + "a = P1, M" + i + "b = P2; float oM" + i + " = okP;"); });
    if (nM > 1) {
      var g = "  float gap = 1.0;";
      for (var i1 = 0; i1 < nM; i1++) for (var i2 = i1 + 1; i2 < nM; i2++)
        g += " if (oM" + i1 + " > 0.5 && oM" + i2 + " > 0.5) gap = min(gap, cdf_chord(M" + i1 + "a, M" + i1 + "b, M" + i2 + "a, M" + i2 + "b));";
      L.push(g);
      L.push("  if (gap < " + glslFloat(C.PUNCT) + ") okZ = 0.0;");
    }
    struct.forEach(function (p, j) {
      var s = "  float th" + j + " = 0.0; if (oM" + p.i + " > 0.5) { vec2 m = vec2(1.0, 0.0);";
      lay.marked.forEach(function (q, i) {
        if (i !== p.i) s += " if (oM" + i + " > 0.5) { vec2 c = cdf_chordr(M" + p.i + "a, M" + p.i + "b, M" + i + "a, M" + i + "b); if (c.x < m.x) m = c; }";
      });
      L.push(s + " th" + j + " = cdf_thr(uDelta, m).x; }");
    });
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0, okS = 1.0;");
    L.push("  bool done = false;");
    L.push("  if (okZ < 0.5) { kind = 1.0; done = true; }");
    L.push("  vec4 Zp1 = Z1, Zp2 = Z2;");
    L.push("  for (int k = 0; k <= " + KMAX + "; k++) {");
    L.push("    if (done) break;");
    L.push("    float kf = float(k);");
    L.push("    if (kf > uK) break;");
    struct.forEach(function (p, j) {
      var phase = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" +
        glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    if (!done && th" + j + " > 0.0) { float dj = cdf_chord(Z1, Z2, M" + p.i + "a, M" + p.i + "b); if (dj < th" + j + ") { done = true; kind = 3.0; kk = kf;" +
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - " + (p.e === 3 ? glslFloat(1 / Math.log(3)) + " * log(" : "log2(") +
        "max(1.0, log(max(dj, 1e-30)) / log(th" + j + "))); } }");
    });
    L.push("    if (done) break;");
    L.push("    if (uMode == 0 && k >= 2) { float dc = cdf_chord(Z1, Z2, Zp1, Zp2); if (tconv < 0.0 && dc < " + glslFloat(C.TCONV.inside) + ") tconv = kf - 1.0;" +
      " if (tconv >= 0.0 && dc > " + glslFloat(C.TCONV.outside) + ") tconv = -1.0; }");
    L.push("    if (kf < uK) { Zp1 = Z1; Zp2 = Z2; okS = cdf_stepc(Z1, Z2, a0, a1, a2, a3, b0, b1, b2, b3); if (okS < 0.5) { done = true; kind = 1.0; kk = kf + 1.0; } }");
    L.push("  }");
    L.push("  if (!done) {");
    L.push("    kk = uK; vec4 W1 = Z1, W2 = Z2;");
    L.push("    for (int p = 1; p <= " + C.PERIOD_MAX + "; p++) {");
    L.push("      okS = cdf_stepc(W1, W2, a0, a1, a2, a3, b0, b1, b2, b3);");
    L.push("      if (okS < 0.5) { kind = 1.0; break; }");
    L.push("      if (cdf_chord(Z1, Z2, W1, W2) < uTolP) { kind = 2.0; per = float(p); break; }");
    L.push("    }");
    L.push("  }");
    L.push("  if (uMode == 1) {");
    L.push("    float code = kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0;");
    L.push("    oColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return;");
    L.push("  }");
    L.push("  vec3 col = " + vec3c(C.UNDECIDED) + " / 255.0;");
    L.push("  if (kind > 0.5 && kind < 1.5) col = " + vec3c(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + glslFloat(C.GREY_FIXED) + ", max(tconv, 0.0)) :" +
      " (uPerCol > 0.5 ? perColor(per) : greyT(" + glslFloat(C.GREY_OTHER) + ", uK));");
    L.push("  if (kind > 2.5) col = shadeT(pal(ent), max(ts, 0.0));");
    L.push("  oColor = vec4(col, 1.0);");
    L.push("}");
    return L.join("\n");
  }
  /* shifted: the Taylor coefficients of every layout polynomial about t0 (complex float64, in uC order, lay.total of them);
   * view = {x0, y0, dx, dy} (x0, y0 relative to t0); delta float64. opts.droplo: lo parts of x0, y0 and of every uC entry zeroed. */
  function packParam(lay, shifted, view, delta, opts) {
    opts = opts || {};
    var dl = !!opts.droplo, n = pcount(lay);
    var sp = function (x, drop) { var s = split64(x); return drop ? [s[0], 0] : s; };
    var X0 = sp(view.x0, dl), DX = sp(view.dx, false), Y0 = sp(view.y0, dl), DY = sp(view.dy, false), D = split64(delta);
    var o = { VX: new Float32Array([X0[0], X0[1], DX[0], DX[1]]), VY: new Float32Array([Y0[0], Y0[1], DY[0], DY[1]]),
              Delta: new Float32Array(D), Cf: new Float32Array(4 * n), droplo: dl, total: lay.total, echoNames: pEchoNames(lay) };
    for (var k = 0; k < lay.total; k++) { var a = sp(shifted[k][0], dl), b = sp(shifted[k][1], dl); o.Cf.set([a[0], a[1], b[0], b[1]], 4 * k); }
    o.src = [[view.x0, view.dx], [view.y0, view.dy], [delta, 0]].concat(shifted.map(function (c) { return c.slice(); }));
    return o;
  }
  function echoArrayParam(u) {
    var out = new Float32Array(4 * (3 + u.total));
    out.set(u.VX, 0); out.set(u.VY, 4); out.set([u.Delta[0], u.Delta[1], 0, 0], 8); out.set(u.Cf.subarray(0, 4 * u.total), 12);
    return out;
  }
  Renderer.prototype.setParam = function (lay, struct, C, colourLib) {
    var gl = this.gl;
    if (!this.ok) return false;
    var src = fragSourceParam(lay, struct, C, colourLib, window.DF64.GLSL);
    if (this.prog && src === this.src) return true;
    if (this.prog) { gl.deleteProgram(this.prog); this.prog = null; this.src = null; }
    this.error = null; this.kind = "param";
    var need = pUniformVectors(lay);
    this.need = need;
    if (need > this.maxVec) { this.error = "the df64 program needs " + need + " fragment uniform vectors; the device allows " + this.maxVec; return false; }
    var vs = this.compile(gl.VERTEX_SHADER, VS); if (!vs) return false;
    var fs = this.compile(gl.FRAGMENT_SHADER, src); if (!fs) { gl.deleteShader(vs); return false; }
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = "df64 shader link error: " + gl.getProgramInfoLog(p); gl.deleteProgram(p); return false; }
    this.prog = p; this.src = src; this.loc = {};
    var self = this;
    ["uVX", "uVY", "uDelta", "uC", "uK", "uTolP", "uBands", "uPerCol", "uMode", "uZero"].forEach(function (n) {
      self.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]");
    });
    return true;
  };
  Renderer.prototype.uploadP = function (u, s, mode) {
    var gl = this.gl, L = this.loc;
    gl.useProgram(this.prog);
    gl.uniform1ui(L.uZero, 0);
    gl.uniform4fv(L.uVX, u.VX); gl.uniform4fv(L.uVY, u.VY); gl.uniform2fv(L.uDelta, u.Delta); gl.uniform4fv(L.uC, u.Cf);
    gl.uniform1f(L.uK, s.K); gl.uniform1f(L.uTolP, s.tolP);
    gl.uniform1f(L.uBands, s.bands ? 1 : 0); gl.uniform1f(L.uPerCol, s.perCol ? 1 : 0);
    gl.uniform1i(L.uMode, mode);
  };
  /* the JS emulation of exactly the parameter program */
  function makeEmulationParam(E, lay, struct, C) {
    var K_ = emuKernels(E), P_ = emuKernels(E, PKERNELS), f = E.f, KMAX = C.ITER.max, PMAX = C.PERIOD_MAX, nM = lay.marked.length;
    var c30 = f(1e-30), PUNCT = f(C.PUNCT);
    var v4 = function (a, i) { return [a[4 * i], a[4 * i + 1], a[4 * i + 2], a[4 * i + 3]]; };
    function nrm(z) {
      var n = K_.cdf_len(z[0], z[1]);
      if (!(n[0] > c30)) { z[0] = [0, 0, 0, 0]; z[1] = [0, 0, 0, 0]; return 0; }
      z[0] = K_.cdf_scale(z[0], n); z[1] = K_.cdf_scale(z[1], n); return 1;
    }
    function step(z, A) {
      var n = K_.cdf_formN(z[0], z[1], A[0], A[1], A[2], A[3]), d = K_.cdf_formN(z[0], z[1], A[4], A[5], A[6], A[7]);
      z[0] = n; z[1] = d;
      return nrm(z);
    }
    function absmax(m, x) { var a = x[0] < 0 ? E.neg(x) : x; return a[0] > m[0] ? a : m; }
    function point(u, fx, fy) {
      var zx = K_.cdf_coord([u.VX[0], u.VX[1]], f(fx), [u.VX[2], u.VX[3]]);
      var zy = K_.cdf_coord([u.VY[0], u.VY[1]], f(fy), [u.VY[2], u.VY[3]]);
      return [zx[0], zx[1], zy[0], zy[1]];
    }
    function run(u, fx, fy, s) {
      var uK = f(s.K), uTolP = f(s.tolP), Cf = [], j, i;
      for (j = 0; j < Math.max(1, lay.total); j++) Cf.push(v4(u.Cf, j));
      var d = point(u, fx, fy);
      var horner = function (poly) { var h = Cf[poly.off + poly.len - 1]; for (var k = poly.len - 2; k >= 0; k--) h = P_.cdf_hstep(h, d, Cf[poly.off + k]); return h; };
      var A = lay.polys.slice(0, 8).map(horner);
      var mx = [0, 0];
      A.forEach(function (c) { mx = absmax(mx, [c[0], c[1]]); mx = absmax(mx, [c[2], c[3]]); });
      if (mx[0] > 0) A = A.map(function (c) { return K_.cdf_scale(c, mx); });
      var rat = function (r) {
        if (!r) return { z: [[1, 0, 0, 0], [0, 0, 0, 0]], ok: 1 };
        var z = [horner(r.num), horner(r.den)], ok = nrm(z);
        return { z: z, ok: ok };
      };
      var Wp = rat(lay.w), Z = Wp.z, okZ = mx[0] > 0 ? Wp.ok : 0;
      var Mk = lay.marked.map(rat);
      if (nM > 1) {
        var gap = 1;
        for (var i1 = 0; i1 < nM; i1++) for (var i2 = i1 + 1; i2 < nM; i2++)
          if (Mk[i1].ok > 0.5 && Mk[i2].ok > 0.5) gap = Math.min(gap, K_.cdf_chord(Mk[i1].z[0], Mk[i1].z[1], Mk[i2].z[0], Mk[i2].z[1]));
        if (gap < PUNCT) okZ = 0;
      }
      var Dl = [u.Delta[0], u.Delta[1]];
      var th = struct.map(function (p) {
        if (!(Mk[p.i].ok > 0.5)) return 0;
        var m = [1, 0];
        for (var q = 0; q < nM; q++) if (q !== p.i && Mk[q].ok > 0.5) {
          var c = P_.cdf_chordr(Mk[p.i].z[0], Mk[p.i].z[1], Mk[q].z[0], Mk[q].z[1]); if (c[0] < m[0]) m = c;
        }
        return P_.cdf_thr(Dl, m)[0];
      });
      var kind = 0, kk = 0, ent = 0, per = 0, okS = 1, done = false, cap = -1;
      if (okZ < 0.5) { kind = 1; done = true; }
      for (var k = 0; k <= KMAX; k++) {
        if (done) break;
        var kf = k;
        if (kf > uK) break;
        for (j = 0; j < struct.length; j++) {
          if (!done && th[j] > 0) {
            var p = struct[j], M = Mk[p.i].z;
            var dj = K_.cdf_chord(Z[0], Z[1], M[0], M[1]);
            if (dj < th[j]) {
              done = true; kind = 3; kk = kf; cap = j;
              var x = f(f(p.pos - 1) - kf);
              var ph = p.n === 1 ? 0 : f(x - f(p.n * Math.floor(f(f(x + 0.5) / p.n))));
              ent = f(p.base + ph);
            }
          }
        }
        if (done) break;
        if (kf < uK) { okS = step(Z, A); if (okS < 0.5) { done = true; kind = 1; kk = f(kf + 1); } }
      }
      if (!done) {
        kk = uK;
        var W = [Z[0], Z[1]];
        for (var qq = 1; qq <= PMAX; qq++) {
          okS = step(W, A);
          if (okS < 0.5) { kind = 1; break; }
          if (K_.cdf_chord(Z[0], Z[1], W[0], W[1]) < uTolP) { kind = 2; per = qq; break; }
        }
      }
      var code = kind > 2.5 ? f(32 + ent) : kind > 1.5 ? f(1 + per) : kind > 0.5 ? 1 : 0;
      return { code: code, k: Math.min(kk, 255), kind: kind, cap: cap, th: th, mx: mx };
    }
    return { run: run, point: point };
  }

  return { LABELS: LABELS, CLAMP_REL: CLAMP_REL, clampUpp: clampUpp, KERNELS: KERNELS, glslKernels: glslKernels,
           emuKernelSource: emuKernelSource, GLSL_HELPERS: GLSL_HELPERS, VS: VS, fragSource: fragSource, echoNames: echoNames,
           uniformVectors: uniformVectors, split64: split64, pack: pack, echoArray: echoArray, Renderer: Renderer,
           makeEmulation: makeEmulation, PKERNELS: PKERNELS, fragSourceParam: fragSourceParam, packParam: packParam,
           echoArrayParam: echoArrayParam, pUniformVectors: pUniformVectors, pEchoNames: pEchoNames, makeEmulationParam: makeEmulationParam };
});
