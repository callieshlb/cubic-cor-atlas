/* X04 dynamical-plane pane (features bundle 1a, 2026-12-12).
 * The dynamical half of the atlas curve viewer site/js/cubic_view.js (atlas-cloud-orchestrator c8f1a5ee), copied, not shared:
 *   fragSource "dyn" branch + colourLib (cv l.238-395), Renderer / uploadDyn / draw / readFlat (cv l.454-596), the Pane interaction
 *   (pan, wheel, pinch, Shift-box, zoom history with Cmd/Ctrl-click undo, Cmd/Ctrl-Shift-click unzoom, double-click recentre;
 *   cv l.722-1135), orbitFrom (l.996), putAtInfDyn / dynS (l.672-699), dynClick / dynFate (l.1138-1172), fitView (l.181), selfCheck.
 * The rule is the X04 page's own js/cubic_core.js (window.CubicCore) through window.X04Core: g(w) = A (w^3 - 3w) + B, marked points
 * 0: +1, 1: c = g(1), 2: g^2(1), 3: g^3(1), 4: infinity; free critical point -1. The pane is fed by X04Core.coefsOf(A, B) and
 * X04Core.cyclePtsOf(A, B) for the (A, c) picked in the disk (B = c + 2A).
 * Rotation helpers (put at infinity) are copied from site/js/cubic_core.js c8f1a5ee (rotNormalize, rotApplyH, rotInvH): the X04
 * page's cubic_core.js predates them.
 * X31 copy (bundle 1a: window.X04Core -> window.X31Core; bundle 1b port: X31Core / X31Rule, escape identified by the infinity point, not cyc 1 / code 36).
 * Bundle 1b (Amendment A, verifier atlas-verify-x04-f1a): capture confirmed by contraction (js/x04_rule.js, the same test in the shader),
 *   the unmarked attracting cycle Q shaded by phase and time, the default view fitted to the filled Julia set, a Highlight J toggle.
 * API: window.X04Dyn.init(), .setMap({A, B, c, label}), .state(), .grid(n), .fit(); test hooks window.__x04dyn(), window.__x04dynGrid(n).
 */
(function () {
  "use strict";
  var C = window.CubicCore, X = window.X31Core, XR = window.X31Rule, QMAX = XR.QMAX;   /* X31 bundle 1b: the X31 cell core and rule (same API as X04Core / X04Rule) */
  var INF_S = X.STRUCT.filter(function (s) { return s.i === 4; })[0], ESC_CODE = 32 + INF_S.entry;   /* X31 1b (A-esc): escape = capture by the infinity point (i = 4); code 32 on X31, 36 on X04 */
  var $ = function (id) { return document.getElementById(id); };
  var MEMBER = X.MEMBER, CLS = X.CLS;
  var KMAX = C.ITER.max, CHECK_N = 48, CPU_RES = 160;
  var KDYN = 500;                               // the atlas VIEW.Kdyn (site/js/cubic_core.js), rat2 l.143
  var TOLP = C.SHADER.tolP, TOLP_CPU = C.CPU.tolP;   // pictures 1e-5 (rat2); click / hover read-out 1e-7 (CubicCore CPU)
  var UPP = [1e-7, 10], WHEEL = { k: 0.0015, lines: 33, pages: 400 }, ZKEY = 1.6;
  var NAMES = ["+1", "c = g(1)", "g²(1)", "g³(1)", "∞"];

  /* ---------- rotations of the sphere (copied from site/js/cubic_core.js c8f1a5ee) ---------- */
  function conj(a) { return [a[0], -a[1]]; }
  function rotIdentity() { return { a: [1, 0], b: [0, 0] }; }
  function rotIsIdentity(R) { return !R || (R.b[0] === 0 && R.b[1] === 0 && R.a[0] === 1 && R.a[1] === 0); }
  function rotNormalize(R) {
    var n = Math.sqrt(R.a[0] * R.a[0] + R.a[1] * R.a[1] + R.b[0] * R.b[0] + R.b[1] * R.b[1]);
    return { a: [R.a[0] / n, R.a[1] / n], b: [R.b[0] / n, R.b[1] / n] };
  }
  function rotApplyH(R, U) {
    return [C.csub(C.cmul(R.a, U[0]), C.cmul(conj(R.b), U[1])), C.cadd(C.cmul(R.b, U[0]), C.cmul(conj(R.a), U[1]))];
  }
  function rotInvH(R, T) {
    return [C.cadd(C.cmul(conj(R.a), T[0]), C.cmul(conj(R.b), T[1])), C.csub(C.cmul(R.a, T[1]), C.cmul(R.b, T[0]))];
  }

  /* ---------- shader generation (cubic_view.js fragSource, dyn branch; structure constants from X04Core) ---------- */
  var VS = "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }";
  function glslFloat(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }
  function vec3c(c) { return "vec3(" + c.map(glslFloat).join(", ") + ")"; }
  function colourLib() {
    var L = [], P = C.PALETTE, S = C.SHADE, B = C.BANDS;
    L.push("vec3 pal(float e) {   // PALETTE[e mod 9], 0..255");
    L.push("  float m = e - 9.0 * floor((e + 0.5) / 9.0);");
    for (var i = 0; i < 8; i++) L.push("  if (m < " + glslFloat(i + 0.5) + ") return " + vec3c(P[i]) + ";");
    L.push("  return " + vec3c(P[8]) + ";");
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
  function fragSource(prec) {
    var pts = C.cycleStructure(MEMBER, CLS), nPts = pts.length, L = [];
    L.push("precision " + prec + " float;");
    L.push("uniform vec4 uView; uniform float uK; uniform float uTolP; uniform float uBands; uniform float uFlat;");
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
    // bundle 1b (Amendment A): a hit is accepted only if the orbit returns closer after one and two turns of the cycle (js/x04_rule.js confirm)
    L.push("bool confirmC(vec4 Z, vec4 X, float th, float d0, int n, vec2 a0, vec2 a1, vec2 a2, vec2 a3, vec2 b0, vec2 b1, vec2 b2, vec2 b3) {");
    L.push("  vec4 W = Z; float prev = d0; float ok = 1.0;");
    L.push("  for (int m = 0; m < 2; m++) {");
    L.push("    for (int s = 0; s < " + QMAX + "; s++) { if (s >= n) break; W = stepf(W, a0, a1, a2, a3, b0, b1, b2, b3, ok); if (ok < 0.5) return false; }");
    L.push("    float d = chord(W, X); if (!(d < th && (d < prev || d < max(1e-5 * th, 1e-6)))) return false; prev = d;");   // X31 Amendment X31-A: floor max(1e-5 th, 1e-6) (float32 chord floor ~3e-8)
    L.push("  }");
    L.push("  return true;");
    L.push("}");
    L.push("uniform vec2 uA[4]; uniform vec2 uB[4]; uniform vec2 uSa; uniform vec2 uSb;");
    L.push("uniform vec4 uP[" + Math.max(nPts, 1) + "]; uniform float uTh[" + Math.max(nPts, 1) + "];");
    L.push("uniform vec4 uQ[" + QMAX + "]; uniform float uThQ[" + QMAX + "]; uniform float uPQ; uniform float uR;");
    L.push("void main() {");
    L.push("  vec2 a0 = uA[0], a1 = uA[1], a2 = uA[2], a3 = uA[3], b0 = uB[0], b1 = uB[1], b2 = uB[2], b3 = uB[3];");
    L.push("  vec2 z = uView.xy + gl_FragCoord.xy * uView.zw; float okZ;");
    L.push("  vec4 Z = nrm(vec4(cm(uSa, z) - vec2(uSb.x, -uSb.y), cm(uSb, z) + vec2(uSa.x, -uSa.y)), okZ);");
    pts.forEach(function (p, j) { L.push("  vec4 P" + j + " = uP[" + j + "]; float th" + j + " = uTh[" + j + "];"); });
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0, okS = 1.0;");
    L.push("  bool done = false;");
    L.push("  if (okZ < 0.5) { kind = 1.0; done = true; }");
    L.push("  vec4 Zp = Z;");
    L.push("  for (int k = 0; k <= " + KMAX + "; k++) {");
    L.push("    if (done) break;");
    L.push("    float kf = float(k);");
    L.push("    if (kf > uK) break;");
    var pInf = pts.filter(function (p) { return p.i === 4; })[0];   // Amendment B: escape (|z| > R) before capture
    if (pInf) L.push("    if (uR > 0.0 && length(Z.xy) > uR * length(Z.zw)) { done = true; kind = 3.0; kk = kf; ent = " + glslFloat(pInf.base) + "; ts = kf; break; }");
    pts.forEach(function (p, j) {
      var phase = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" +
        glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    if (!done && th" + j + " > 0.0) { float dj = chord(Z, P" + j + "); if (dj < th" + j + " && confirmC(Z, P" + j + ", th" + j + ", dj, " + p.n + ", a0, a1, a2, a3, b0, b1, b2, b3)) { done = true; kind = 3.0; kk = kf;" +
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - log2(max(1.0, log(max(dj, 1e-30)) / log(th" + j + "))); } }");
    });
    L.push("    if (!done && uPQ > 0.5) { int np = int(uPQ + 0.5); for (int j = 0; j < " + QMAX + "; j++) { if (j >= np) break; float dq = chord(Z, uQ[j]);" +
      " if (dq < uThQ[j] && confirmC(Z, uQ[j], uThQ[j], dq, np, a0, a1, a2, a3, b0, b1, b2, b3)) { done = true; kind = 4.0; kk = kf;" +
      " float xq = float(j) - kf; ent = xq - uPQ * floor((xq + 0.5) / uPQ); ts = kf - log2(max(1.0, log(max(dq, 1e-30)) / log(uThQ[j]))); break; } } }");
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
    L.push("  if (uFlat > 0.5) {");
    L.push("    float code = kind > 3.5 ? 100.0 + ent : kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0;");
    L.push("    gl_FragColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return;");
    L.push("  }");
    L.push("  vec3 col = " + vec3c(C.UNDECIDED) + " / 255.0;");
    L.push("  if (kind > 0.5 && kind < 1.5) col = " + vec3c(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + glslFloat(C.GREY_FIXED) + ", max(tconv, 0.0)) : greyT(" + glslFloat(C.GREY_OTHER) + ", uK);");
    L.push("  if (kind > 2.5 && kind < 3.5) col = shadeT(pal(ent), max(ts, 0.0));");
    L.push("  if (kind > 3.5) col = shadeT(pal(5.0 + ent - 4.0 * floor((ent + 0.5) / 4.0)), max(ts, 0.0));   // unmarked cycle: palette 5..8 by phase mod 4");
    L.push("  gl_FragColor = vec4(col, 1.0);");
    L.push("}");
    return L.join("\n");
  }

  /* ---------- a WebGL renderer for one canvas (cubic_view.js Renderer, dyn mode; re-initialisable after a context loss) ---------- */
  function Renderer(canvas) { this.canvas = canvas; this.init(); }
  Renderer.prototype.init = function () {
    this.ok = false; this.prog = null; this.gl = null; this.error = null;
    var canvas = this.canvas, opts = { antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false };
    var gl = null, ver = 0;
    try { gl = canvas.getContext("webgl2", opts); if (gl) ver = 2; } catch (e) { gl = null; }
    if (!gl) { try { gl = canvas.getContext("webgl", opts) || canvas.getContext("experimental-webgl", opts); if (gl) ver = 1; } catch (e2) { gl = null; } }
    if (!gl) return;
    if (gl.isContextLost && gl.isContextLost()) { this.gl = gl; this.ver = ver; this.lost = true; return; }
    this.gl = gl; this.ver = ver; this.lost = false;
    var hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    this.prec = hp && hp.precision > 0 ? "highp" : "mediump";
    var vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS);
    this.maxDim = vp && vp[0] > 0 ? Math.min(vp[0], vp[1]) : 4096;
    var vs = this.compile(gl.VERTEX_SHADER, VS);
    if (!vs) return;
    var fs = this.compile(gl.FRAGMENT_SHADER, fragSource(this.prec));
    if (!fs) return;
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs);
    gl.bindAttribLocation(p, 0, "aPos");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = "shader link error: " + gl.getProgramInfoLog(p); return; }
    this.prog = p; this.loc = {};
    var self = this;
    ["uView", "uK", "uTolP", "uBands", "uFlat", "uA", "uB", "uP", "uTh", "uSa", "uSb", "uQ", "uThQ", "uPQ", "uR"].forEach(function (n) {
      self.loc[n] = gl.getUniformLocation(p, n) || gl.getUniformLocation(p, n + "[0]");
    });
    this.buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    this.ok = true;
  };
  Renderer.prototype.compile = function (type, src) {
    var gl = this.gl, sh = gl.createShader(type);
    gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { this.error = "shader compile error: " + gl.getShaderInfoLog(sh); gl.deleteShader(sh); return null; }
    return sh;
  };
  Renderer.prototype.uploadDyn = function (pre, S) {
    var gl = this.gl;
    gl.useProgram(this.prog);
    var c = pre.coefs, A = new Float32Array(8), B = new Float32Array(8);
    for (var k = 0; k < 4; k++) { A[2 * k] = c[k][0]; A[2 * k + 1] = c[k][1]; B[2 * k] = c[4 + k][0]; B[2 * k + 1] = c[4 + k][1]; }
    gl.uniform2fv(this.loc.uA, A); gl.uniform2fv(this.loc.uB, B);
    var cp = pre.cyclePts, th = pre.th, n = Math.max(cp.length, 1), P = new Float32Array(4 * n), T = new Float32Array(n);
    cp.forEach(function (p, j) {
      var Z = p.pt;
      if (Z) { P[4 * j] = Z[0][0]; P[4 * j + 1] = Z[0][1]; P[4 * j + 2] = Z[1][0]; P[4 * j + 3] = Z[1][1]; T[j] = th[j]; }
    });
    gl.uniform4fv(this.loc.uP, P); gl.uniform1fv(this.loc.uTh, T);
    var Qp = new Float32Array(4 * QMAX), Qt = new Float32Array(QMAX), np = pre.Q ? pre.Q.p : 0;
    for (var q = 0; q < np; q++) { var Zq = pre.Q.pts[q]; Qp[4 * q] = Zq[0][0]; Qp[4 * q + 1] = Zq[0][1]; Qp[4 * q + 2] = Zq[1][0]; Qp[4 * q + 3] = Zq[1][1]; Qt[q] = pre.thQ[q]; }
    gl.uniform4fv(this.loc.uQ, Qp); gl.uniform1fv(this.loc.uThQ, Qt); gl.uniform1f(this.loc.uPQ, np); gl.uniform1f(this.loc.uR, isFinite(pre.R) ? pre.R : 0);
    gl.uniform2f(this.loc.uSa, S.a[0], S.a[1]); gl.uniform2f(this.loc.uSb, S.b[0], S.b[1]);
  };
  Renderer.prototype.draw = function (w, h, x0, y0, dx, dy, s) {
    var gl = this.gl;
    gl.useProgram(this.prog);
    gl.viewport(0, 0, w, h);
    gl.uniform4f(this.loc.uView, x0, y0, dx, dy);
    gl.uniform1f(this.loc.uK, s.K); gl.uniform1f(this.loc.uTolP, s.tolP);
    gl.uniform1f(this.loc.uBands, s.bands ? 1 : 0); gl.uniform1f(this.loc.uFlat, s.flat ? 1 : 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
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
      this.draw(n, m, x0, y0, dx, dy, { K: s.K, tolP: s.tolP, bands: false, flat: true });
      var px = new Uint8Array(4 * n * m);
      gl.readPixels(0, 0, n, m, gl.RGBA, gl.UNSIGNED_BYTE, px);
      out = { code: new Uint8Array(n * m), k: new Uint8Array(n * m) };
      for (var i = 0; i < n * m; i++) { out.code[i] = px[4 * i]; out.k[i] = px[4 * i + 1]; }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb); gl.deleteTexture(tex);
    return out;
  };

  /* ---------- state ---------- */
  var st = { map: null, held: null, K: KDYN, delta: C.DELTA.def, bands: true, view: { cx: 0, cy: 0, r: 2 }, dinf: null,
             markers: true, hlJ: false, orbit: false, orbitN: 200, omode: { on: false, z0: null, k: 20 }, clicked: null };
  var preC = null, pane = null;
  function pre() {
    if (!preC || preC.map !== st.map || preC.delta !== st.delta) {
      var P = XR.pre(st.map.A, st.map.B, st.delta, true);
      preC = { map: st.map, delta: st.delta, coefs: P.coefs, cyclePts: P.cyclePts, th: P.th, Q: P.Q, thQ: P.thQ, R: P.R };
    }
    return preC;
  }
  var HOM_M1 = C.normalize([[-1, 0], [1, 0]]);
  function pointH(name) {        // homogeneous position of a labelled point at the current map
    if (name === "-1") return HOM_M1;
    var i = ["+1", "c", "g2", "g3"].indexOf(name);
    return i >= 0 ? pre().cyclePts[i].pt : null;
  }
  var dSC = { key: null, S: null };
  function dynS() {
    if (!st.dinf || !st.map) return rotIdentity();
    var key = st.dinf + "|" + st.map.A[0] + "," + st.map.A[1] + "|" + st.map.B[0] + "," + st.map.B[1];
    if (dSC.key !== key) { var Q = pointH(st.dinf), n = Q ? C.normalize(Q) : null; dSC = { key: key, S: n ? rotNormalize({ a: n[0].slice(), b: n[1].slice() }) : rotIdentity() }; }
    return dSC.S;
  }
  function zOfV(v) { var S = dynS(); return rotIsIdentity(S) ? [v.slice(), [1, 0]] : rotApplyH(S, [v, [1, 0]]); }
  function vOfZ(Z) { if (!Z) return null; var S = dynS(); return rotIsIdentity(S) ? C.affine(Z) : C.affine(rotInvH(S, Z)); }
  function fitK() {              // bundle 1b (Amendment A (b)): the default view fitted to the filled Julia set (a 96 x 96 sample of [-R, R]^2, K 200)
    var R = XR.escapeRadius(st.map.A, st.map.B), n = 192, h = 2 * R / n, inK = [], esc = [];   // Amendment B: 192 x 192, K 300
    if (!isFinite(R)) return null;
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var z = [-R + (i + 0.5) * h, -R + (j + 0.5) * h], f = dynFate(C.normalize([z, [1, 0]]), TOLP, 300);
      if (f.kind === "cycle" && f.i === 4) esc.push([z, f.k]); else inK.push(z);
    }
    var use = inK;
    if (use.length < 4) { var ks = esc.map(function (e) { return e[1]; }).sort(function (a, b) { return a - b; }), thr = ks[Math.floor(0.99 * (ks.length - 1))];
      use = esc.filter(function (e) { return e[1] >= thr; }).map(function (e) { return e[0]; }); }
    var extra = [];      // Amendment B: the finite marked cycle points and, if -1 does not escape, its first 8 iterates
    pre().cyclePts.forEach(function (p) { var a = C.affine(p.pt); if (a) extra.push(a); });
    var fm = dynFate(HOM_M1, TOLP, 300);
    if (!(fm.kind === "cycle" && fm.i === 4)) { var Zm = HOM_M1; for (var t8 = 0; t8 < 8 && Zm; t8++) { var am = C.affine(Zm); if (am) extra.push(am); Zm = C.step(pre().coefs, Zm); } }
    if (inK.length >= 4) use = use.concat(extra);
    if (!use.length) return null;
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    use.forEach(function (z) { x0 = Math.min(x0, z[0] - h); x1 = Math.max(x1, z[0] + h); y0 = Math.min(y0, z[1] - h); y1 = Math.max(y1, z[1] + h); });
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, r: 1.15 * Math.max(x1 - x0, y1 - y0) / 2, R: R, nK: inK.length };
  }
  function fitView() {
    if (!st.dinf && st.map) { var v = fitK(); if (v) return { cx: v.cx, cy: v.cy, r: v.r }; }
    return fitMarked();
  }
  function fitMarked() {         // CubicCore.fitDyn's rule on the marked points, -1 and 0 (in v when a point is put at infinity)
    var F = C.FIT, P = pre(), pts = P.cyclePts.map(function (p) { return vOfZ(p.pt); }).concat([vOfZ(HOM_M1)]);
    pts.push(st.dinf ? vOfZ([[0, 0], [1, 0]]) : [0, 0]);
    var x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    pts.forEach(function (z) {
      if (!z || !(Math.sqrt(z[0] * z[0] + z[1] * z[1]) < F.maxAbs)) return;
      x0 = Math.min(x0, z[0]); x1 = Math.max(x1, z[0]); y0 = Math.min(y0, z[1]); y1 = Math.max(y1, z[1]);
    });
    if (!(x1 >= x0)) return { cx: 0, cy: 0, r: 2 };
    var span = Math.max(x1 - x0, y1 - y0, F.minSpan) * F.factor;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, r: span / 2 };
  }
  function dynFate(Z, tolP, K) { return XR.fate(pre(), Z, { K: K === undefined ? st.K : K, tolP: tolP }); }
  function orbitFrom(Z, k) { var P = pre(), out = []; Z = C.normalize(Z); for (var i = 0; i <= k && Z; i++) { out.push(Z); Z = C.step(P.coefs, Z); } return out; }
  function fnum(x, p) { if (!isFinite(x)) return String(x); var s = Math.abs(x) < 1e-12 ? "0" : x.toPrecision(p || 6); return s; }
  function fcx(z, p) { if (!z) return "∞"; return fnum(z[0], p) + (z[1] < 0 ? " − " : " + ") + fnum(Math.abs(z[1]), p) + "i"; }
  function fateWords(f) {
    if (!f) return "";
    if (f.kind === "cycle") return f.i === 4 ? "escapes: captured by the fixed point ∞ after " + f.k + " steps" :
      C.PALETTE_NAMES[f.entry % 9] + ": captured by the cycle of +1 at " + NAMES[f.i] + " after " + f.k + " steps (phase " + f.phase + ")";
    if (f.kind === "qcycle") return C.PALETTE_NAMES[5 + f.phase % 4] + ": captured by the attracting cycle of \u22121 (period " + f.period + "), phase " + f.phase + ", after " + f.k + " steps";
    if (f.kind === "other") return f.period === 1 ? "dark grey: attracted to a fixed point that is not marked" : "grey: another attracting cycle, period " + f.period;
    if (f.kind === "degenerate") return "dark red: degenerate";
    return "near-black: undecided";
  }

  /* ---------- the pane ---------- */
  function Pane() {
    this.canvas = $("d-gl"); this.over = $("d-ov"); this.wrap = $("dpane");
    this.renderer = new Renderer(this.canvas);
    this.cpu = false; this.cpuGen = 0; this.pending = false; this.coarse = false; this.idleT = null;
    this.hist = []; this.zoomKind = null; this.zoomAt = 0; this.box = null; this.ptrs = {}; this.pinch = null; this.cursorPx = null;
    if (!this.renderer.ok) this.useCPU(this.renderer.error || "WebGL is not available in this browser");
    var self = this;
    this.canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); self.renderer.lost = true; self.renderer.ok = false; setNote("WebGL context lost; waiting for the browser to restore it."); });
    this.canvas.addEventListener("webglcontextrestored", function () { self.renderer.init(); setNote(self.renderer.ok ? "" : "WebGL context restored but the shader failed: " + self.renderer.error); self.request(); selfCheckLater(); });
    this.bind();
    if (window.ResizeObserver) new window.ResizeObserver(function () { self.request(); }).observe(this.wrap);
    window.addEventListener("resize", function () { self.request(); });
  }
  Pane.prototype.useCPU = function (why) {
    if (this.cpu) return;
    setNote("Dynamical plane computed on the CPU at " + CPU_RES + " pixels across (" + why + ").");
    this.cpu = true;
    if (this.renderer.gl) { var c2 = document.createElement("canvas"); c2.id = this.canvas.id; c2.className = this.canvas.className; this.canvas.parentNode.replaceChild(c2, this.canvas); this.canvas = c2; }
  };
  Pane.prototype.size = function () {
    var w = Math.max(50, Math.round(this.wrap.clientWidth || 0)), h = Math.max(50, Math.round(this.wrap.clientHeight || 0));
    var dpr = window.devicePixelRatio || 1, lim = this.renderer && this.renderer.maxDim || 4096;
    var sc = Math.max(w, h) * dpr > lim ? lim / Math.max(w, h) : dpr;
    return { w: w, h: h, m: Math.min(w, h), dpr: dpr, bw: Math.max(1, Math.round(w * sc)), bh: Math.max(1, Math.round(h * sc)) };
  };
  Pane.prototype.toPlane = function (px, py) { var v = st.view, s = this.size(), u = 2 * v.r / s.m; return [v.cx + (px - s.w / 2) * u, v.cy - (py - s.h / 2) * u]; };
  Pane.prototype.toPix = function (z) { var v = st.view, s = this.size(), u = 2 * v.r / s.m; return [s.w / 2 + (z[0] - v.cx) / u, s.h / 2 - (z[1] - v.cy) / u]; };
  Pane.prototype.request = function () {
    var self = this;
    if (this.pending) return;
    this.pending = true;
    (window.requestAnimationFrame || function (f) { setTimeout(f, 16); })(function () { self.pending = false; self.render(); });
  };
  Pane.prototype.moved = function () {
    var self = this;
    this.coarse = true;
    if (this.idleT) clearTimeout(this.idleT);
    this.idleT = setTimeout(function () { self.idleT = null; self.coarse = false; self.request(); }, C.COARSE.idleMs);
    this.request();
  };
  Pane.prototype.drawSettings = function () { return { K: this.coarse ? Math.min(st.K, C.COARSE.K) : st.K, tolP: TOLP, bands: st.bands, flat: false }; };
  Pane.prototype.render = function () {
    var sz = this.size(), v = st.view;
    this.canvas.style.width = this.over.style.width = sz.w + "px";
    this.canvas.style.height = this.over.style.height = sz.h + "px";
    if (!st.map) { this.drawOverlay(); return; }
    this.jmask = null;
    if (!this.cpu && this.renderer.ok && this.renderer.prog && !this.renderer.lost) {
      var sc = this.coarse ? C.COARSE.scale : 1;
      var bw = Math.max(8, Math.round(sc * sz.bw)), bh = Math.max(8, Math.round(sc * sz.bh));
      if (this.canvas.width !== bw || this.canvas.height !== bh) { this.canvas.width = bw; this.canvas.height = bh; }
      var u = 2 * v.r / sz.m, s = this.drawSettings();
      this.renderer.uploadDyn(pre(), dynS());
      this.renderer.draw(bw, bh, v.cx - u * sz.w / 2, v.cy - u * sz.h / 2, u * sz.w / bw, u * sz.h / bh, s);
      if (st.hlJ && !this.coarse) this.jmask = jMask(this.renderer.readFlat(bw, v.cx - u * sz.w / 2, v.cy - u * sz.h / 2, u * sz.w / bw, u * sz.h / bh, s, bh), bw, bh);
    } else if (this.cpu) this.renderCPU();
    this.drawOverlay();
  };
  Pane.prototype.renderCPU = function () {
    var self = this, gen = ++this.cpuGen, sz = this.size(), v = st.view;
    var nx = CPU_RES, ny = Math.max(8, Math.round(CPU_RES * sz.h / sz.w));
    if (ny > CPU_RES) { ny = CPU_RES; nx = Math.max(8, Math.round(CPU_RES * sz.w / sz.h)); }
    if (this.canvas.width !== nx || this.canvas.height !== ny) { this.canvas.width = nx; this.canvas.height = ny; }
    var ctx = this.canvas.getContext("2d"), img = ctx.createImageData(nx, ny), s = this.drawSettings();
    var u = 2 * v.r / sz.m, dx = u * sz.w / nx, dy = u * sz.h / ny, x0 = v.cx - u * sz.w / 2, y1 = v.cy + u * sz.h / 2, row = 0, P = pre();
    var opts = { K: s.K, delta: st.delta, tolP: s.tolP, coefs: P.coefs, cyclePts: P.cyclePts, th: P.th };
    function chunk() {
      if (gen !== self.cpuGen) return;
      var stop = Math.min(ny, row + 8);
      for (; row < stop; row++) {
        var y = y1 - (row + 0.5) * dy;
        for (var col = 0; col < nx; col++) {
          var f; try { f = dynFate(zOfV([x0 + (col + 0.5) * dx, y]), s.tolP, s.K); } catch (e) { f = { kind: "degenerate", k: 0 }; }
          var rgb = f.kind === "qcycle" ? C.shadeT(C.PALETTE[5 + f.phase % 4], f.ts, s.bands) : C.colourOf(f, { bands: s.bands, K: s.K }), o = 4 * (row * nx + col);
          img.data[o] = Math.round(rgb[0]); img.data[o + 1] = Math.round(rgb[1]); img.data[o + 2] = Math.round(rgb[2]); img.data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (row < ny) setTimeout(chunk, 0);
    }
    chunk();
  };
  /* Highlight J (Amendment A (d)): class change escape / not between 4-neighbours, plus escaping pixels with escape time >= the 99.5th
   * percentile of the escape times in the view and >= the largest escape time in the view minus 1 (J is dust at the ends). g = readFlat output (row 0 = bottom). */
  function jMask(g, w, h) {
    if (!g) return null;
    var N = w * h, escT = [], mask = new Uint8Array(N), cnt = 0;
    var isEsc = function (i) { return g.code[i] === ESC_CODE; };
    for (var i = 0; i < N; i++) if (isEsc(i)) escT.push(g.k[i]);
    escT.sort(function (a, b) { return a - b; });
    var thr = escT.length ? Math.max(2, escT[Math.floor(0.995 * (escT.length - 1))], escT[escT.length >> 1] + 1, escT[escT.length - 1] - 1) : Infinity;   // Amendment C: at least 2
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var o = y * w + x, e = isEsc(o), on = false;
      if (x > 0 && isEsc(o - 1) !== e) on = true; else if (x < w - 1 && isEsc(o + 1) !== e) on = true;
      else if (y > 0 && isEsc(o - w) !== e) on = true; else if (y < h - 1 && isEsc(o + w) !== e) on = true;
      else if (e && g.k[o] >= thr) on = true;
      if (on) { mask[(h - 1 - y) * w + x] = 1; cnt++; }
    }
    return { mask: mask, w: w, h: h, count: cnt, thr: thr };
  }
  function marker(ctx, p, fill, r) {
    r = r || 5;
    ctx.strokeStyle = "rgba(0,0,0,.85)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p[0], p[1], r + 0.6, 0, 2 * Math.PI); ctx.stroke();
    ctx.fillStyle = fill; ctx.strokeStyle = "#141414"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
  }
  Pane.prototype.drawOverlay = function () {
    var sz = this.size(), ov = this.over, nw = Math.round(sz.w * sz.dpr), nh = Math.round(sz.h * sz.dpr), self = this;
    if (ov.width !== nw || ov.height !== nh) { ov.width = nw; ov.height = nh; }
    var ctx = ov.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, nw, nh); ctx.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    if (!st.map) { this.drawBox(ctx); return; }
    if (this.jmask) {
      var J = this.jmask, cvs = document.createElement("canvas"); cvs.width = J.w; cvs.height = J.h;
      var jc = cvs.getContext("2d"), im = jc.createImageData(J.w, J.h);
      for (var q = 0; q < J.w * J.h; q++) if (J.mask[q]) { im.data[4 * q] = 0; im.data[4 * q + 1] = 229; im.data[4 * q + 2] = 255; im.data[4 * q + 3] = 255; }
      jc.putImageData(im, 0, 0); ctx.imageSmoothingEnabled = false; ctx.drawImage(cvs, 0, 0, sz.w, sz.h);
    }
    var inside = function (p) { return p && p[0] > -20 && p[1] > -20 && p[0] < sz.w + 20 && p[1] < sz.h + 20; };
    if (st.orbit) {           // critical orbit of -1: polyline rgba(255,230,80,.75) and 3 x 3 squares (cubic_view E l.253-254)
      var orb = orbitFrom(HOM_M1, st.orbitN - 1).map(vOfZ), prev = null;
      ctx.strokeStyle = "rgba(255,230,80,.75)"; ctx.lineWidth = 1; ctx.beginPath();
      orb.forEach(function (z) { if (!z) { prev = null; return; } var p = self.toPix(z); if (prev) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); prev = p; });
      ctx.stroke(); ctx.fillStyle = "#ffe650";
      orb.forEach(function (z) { if (z) { var p = self.toPix(z); if (inside(p)) ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); } });
    }
    if (st.omode.on && st.omode.z0) {
      var pts = orbitFrom([st.omode.z0, [1, 0]], st.omode.k).map(function (Z) { var a = vOfZ(Z); return a ? self.toPix(a) : null; });
      [["rgba(0,0,0,.6)", 3.2], ["#fff", 1.4]].forEach(function (sty) {
        ctx.strokeStyle = sty[0]; ctx.lineWidth = sty[1]; ctx.beginPath(); var pv = null;
        pts.forEach(function (p) { if (!p) { pv = null; return; } if (pv) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); pv = p; });
        ctx.stroke();
      });
      pts.forEach(function (p, i) { if (!p || !inside(p)) return; ctx.fillStyle = i === 0 ? "#ff3b6b" : "#fff"; ctx.strokeStyle = "rgba(0,0,0,.7)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(p[0], p[1], i === 0 ? 4.5 : 2.6, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); });
    }
    if (st.markers) {
      pre().cyclePts.forEach(function (cp) { var a = vOfZ(cp.pt); if (!a) return; var p = self.toPix(a); if (inside(p)) marker(ctx, p, "#ffffff"); });
      var w = vOfZ(HOM_M1); if (w) { var pw = this.toPix(w); if (inside(pw)) marker(ctx, pw, "#ffe650"); }
    }
    if (st.clicked && st.clicked.z && !st.omode.on) {
      var a = vOfZ([st.clicked.z, [1, 0]]); if (a) { var q = this.toPix(a);
        [["rgba(0,0,0,0.75)", 3.5], ["#fff", 1.5]].forEach(function (s) { ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.beginPath();
          ctx.moveTo(q[0] - 7, q[1]); ctx.lineTo(q[0] + 7, q[1]); ctx.moveTo(q[0], q[1] - 7); ctx.lineTo(q[0], q[1] + 7); ctx.stroke(); }); }
    }
    this.drawBox(ctx);
  };
  Pane.prototype.drawBox = function (ctx) {
    if (!this.box || !ctx.setLineDash) return;
    var a = this.box[0], b = this.box[1];
    ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#fff"; ctx.lineDashOffset = 0; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.strokeStyle = "#000"; ctx.lineDashOffset = 4.5; ctx.strokeRect(a[0], a[1], b[0] - a[0], b[1] - a[1]);
    ctx.setLineDash([]);
  };
  function copyView(v) { return { cx: v.cx, cy: v.cy, r: v.r }; }
  Pane.prototype.pushZoom = function (kind) {
    var now = Date.now(), merge = (kind === "wheel" || kind === "pinch") && this.zoomKind === kind && now - this.zoomAt < 600;
    if (!merge) { this.hist.push(copyView(st.view)); if (this.hist.length > 200) this.hist.shift(); }
    this.zoomKind = kind; this.zoomAt = now;
  };
  Pane.prototype.undoZoom = function () { if (!this.hist.length) return false; st.view = this.hist.pop(); this.zoomKind = null; this.moved(); return true; };
  Pane.prototype.zoomBy = function (p, f, kind) {
    var z = this.toPlane(p[0], p[1]), v = st.view, sz = this.size();
    var upp = 2 * v.r / sz.m, nu = Math.max(UPP[0], Math.min(UPP[1], upp / f)), s = nu / upp;
    this.pushZoom(kind);
    st.view = { cx: z[0] + (v.cx - z[0]) * s, cy: z[1] + (v.cy - z[1]) * s, r: v.r * s };
    this.moved();
  };
  Pane.prototype.boxZoom = function (a, b) {
    var sz = this.size(), v = st.view, c = this.toPlane((a[0] + b[0]) / 2, (a[1] + b[1]) / 2), upp = 2 * v.r / sz.m;
    var nu = Math.max(UPP[0], Math.min(UPP[1], upp * Math.max(Math.abs(b[0] - a[0]) / sz.w, Math.abs(b[1] - a[1]) / sz.h)));
    this.pushZoom("box");
    st.view = { cx: c[0], cy: c[1], r: nu * sz.m / 2 };
    this.moved();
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
      if (nPtr() === 2) {
        var ids = Object.keys(self.ptrs), a = self.ptrs[ids[0]], b = self.ptrs[ids[1]], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        self.pinch = { d0: Math.max(1, dist(a, b)), v0: copyView(st.view), z0: self.toPlane(mid[0], mid[1]) };
        self.pushZoom("pinch"); drag = null; self.box = null;
        return;
      }
      if (nPtr() > 2) return;
      var meta = !!(e.metaKey || e.ctrlKey);
      drag = { start: p, last: p, moved: false, id: e.pointerId, mode: e.shiftKey ? "box" : "pan", meta: meta };
    });
    el.addEventListener("pointermove", function (e) {
      var p = off(e);
      self.cursorPx = p;
      if (self.ptrs[e.pointerId]) self.ptrs[e.pointerId] = p;
      if (self.pinch && nPtr() === 2) {
        var ids = Object.keys(self.ptrs), a = self.ptrs[ids[0]], b = self.ptrs[ids[1]], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        var sz = self.size(), pz = self.pinch;
        var upp = Math.max(UPP[0], Math.min(UPP[1], 2 * pz.v0.r / sz.m * pz.d0 / Math.max(1, dist(a, b))));
        st.view = { cx: pz.z0[0] - (mid[0] - sz.w / 2) * upp, cy: pz.z0[1] + (mid[1] - sz.h / 2) * upp, r: upp * sz.m / 2 };
        self.pushZoom("pinch"); self.moved();
        return;
      }
      self.hover(p);
      if (!drag || e.pointerId !== drag.id) return;
      if (Math.abs(p[0] - drag.start[0]) + Math.abs(p[1] - drag.start[1]) > 4) drag.moved = true;
      if (!drag.moved) return;
      if (drag.mode === "pan") {
        var v = st.view, s = self.size(), k = 2 * v.r / s.m;
        st.view = { cx: v.cx - (p[0] - drag.last[0]) * k, cy: v.cy + (p[1] - drag.last[1]) * k, r: v.r };
        drag.last = p; self.moved();
      } else if (drag.mode === "box") { self.box = [drag.start, p]; self.drawOverlay(); }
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
        if (Math.abs(p[0] - d.start[0]) > 8 && Math.abs(p[1] - d.start[1]) > 8) self.boxZoom(d.start, p);
        else if (d.meta) self.zoomBy(d.start, 0.5, "unzoom");
        else self.drawOverlay();
        return;
      }
      if (d.moved) return;
      if (d.meta) { self.undoZoom(); return; }
      dynClick(self, d.start);
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("lostpointercapture", function (e) { if (self.ptrs[e.pointerId]) end(e); });
    el.addEventListener("pointerleave", function () { $("d-cursor").textContent = ""; });
    el.addEventListener("contextmenu", function (e) { if (e.ctrlKey || e.metaKey) e.preventDefault(); });
    el.addEventListener("dblclick", function (e) { var p = self.toPlane(off(e)[0], off(e)[1]); st.view = { cx: p[0], cy: p[1], r: st.view.r }; self.request(); e.preventDefault(); });
    el.addEventListener("wheel", function (e) {
      e.preventDefault();
      var p = off(e), dY = e.deltaY * (e.deltaMode === 1 ? WHEEL.lines : e.deltaMode === 2 ? WHEEL.pages : 1);
      self.zoomBy(p, Math.exp(-WHEEL.k * dY), "wheel"); self.hover(p);
    }, { passive: false });
  };
  Pane.prototype.hover = function (p) {
    if (!st.map) return;
    var z = this.toPlane(p[0], p[1]), f = null;
    try { f = dynFate(zOfV(z), TOLP_CPU); } catch (e) { f = null; }
    $("d-cursor").textContent = "z = " + fcx(C.affine(zOfV(z)), 5) + (st.dinf ? " (v = " + fcx(z, 5) + ")" : "") +
      (f ? "  ·  " + fateWords(f) + " (double, K = " + st.K + ")" : "");
  };
  function dynClick(p, px) {
    var Z = zOfV(p.toPlane(px[0], px[1])), z = C.affine(Z), f = null;
    try { f = dynFate(Z, TOLP_CPU); } catch (e) { f = null; }
    st.clicked = { z: z, f: f };
    if (st.omode.on && z) st.omode.z0 = z;
    status(); p.request();
  }

  /* ---------- status, self-check ---------- */
  var note = "";
  function setNote(s) { note = s; status(); }
  function status() {
    var el = $("d-status"); if (!el) return;
    var L = [];
    if (!st.map) L.push("Click a point of the disk: its map g(w) = A(w³ − 3w) + B is drawn here.");
    else {
      L.push((st.map.label ? st.map.label + ": " : "") + "A = " + fcx(st.map.A, 10) + ",  c = g(1) = " + fcx(st.map.c, 10) + ",  B = c + 2A = " + fcx(st.map.B, 10));
      if (st.held) L.push(st.held);
      if (st.clicked) L.push("clicked z = " + fcx(st.clicked.z, 8) + ": " + fateWords(st.clicked.f) + " (double, K = " + st.K + ")");
    }
    if (note) L.push(note);
    el.textContent = L.join("\n");
  }
  function grid(n, view) {       // GPU flat codes against CubicCore on an n x n grid of cell centres over view (default: the fitted view)
    n = n || CHECK_N;
    if (!st.map) return null;
    var v = view || fitView(), d = 2 * v.r / n, x0 = v.cx - v.r, y0 = v.cy - v.r, s = { K: st.K, tolP: TOLP };
    var out = { n: n, A: st.map.A, B: st.map.B, c: st.map.c, K: st.K, delta: st.delta, tolP: TOLP, x0: x0, y0: y0, d: d, dinf: st.dinf, gpu: null, cpu: [], agree: 0, cells: n * n,
                Q: pre().Q ? pre().Q.pts : null, view: copyView(v) };
    var r = pane.renderer;
    if (pane.cpu || !r.ok || r.lost) { out.error = "no WebGL picture"; return out; }
    r.uploadDyn(pre(), dynS());
    var g = r.readFlat(n, x0, y0, d, d, s);
    pane.request();
    if (!g) { out.error = "readback failed"; return out; }
    out.gpu = Array.prototype.slice.call(g.code); out.gk = Array.prototype.slice.call(g.k);
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var f = dynFate(zOfV([x0 + (i + 0.5) * d, y0 + (j + 0.5) * d]), TOLP), code = XR.code(f);
      out.cpu.push(code); if (code === g.code[j * n + i]) out.agree++;
    }
    return out;
  }
  var scT = null;
  function selfCheckLater() { if (scT) clearTimeout(scT); scT = setTimeout(function () { scT = null; selfCheck(); }, 400); }
  function selfCheck() {
    var el = $("d-self"); if (!el || !st.map) return;
    if (pane.cpu || !pane.renderer.ok) { el.textContent = "self-check: not run (the picture is computed by the CPU reference code)."; return; }
    var g = grid(CHECK_N);
    el.textContent = g.error ? "self-check: " + g.error : "self-check: " + g.agree + " of " + g.cells + " cells agree between GPU and CPU (fitted view, iterates " +
      st.K + ", δ " + st.delta + ", period tolerance " + TOLP + "; " + pane.renderer.prec + " float, WebGL" + pane.renderer.ver + ")";
  }

  /* ---------- public ---------- */
  function setMap(m) {
    var fin = function (z) { return z && isFinite(z[0]) && isFinite(z[1]); };
    if (!m || !fin(m.A) || !fin(m.B) || !fin(m.c) || (m.A[0] === 0 && m.A[1] === 0)) {
      st.held = "The map degenerates at this point (" + (m && fin(m.A) && m.A[0] === 0 && m.A[1] === 0 ? "A = 0" : "A, B or c not finite") +
        "): the dynamical plane keeps the previous map.";
      status(); return false;
    }
    st.held = null;
    st.map = { A: m.A, B: m.B, c: m.c, label: m.label || "" };
    st.clicked = null; st.omode.z0 = null;
    pane.hist = [];
    st.view = fitView();
    status(); pane.request(); selfCheckLater();
    return true;
  }
  function init() {
    pane = new Pane();
    var it = $("d-iter"), de = $("d-delta");
    it.min = C.ITER.min; it.max = C.ITER.max; it.step = C.ITER.step; it.value = st.K; $("d-iter-v").textContent = st.K;
    it.oninput = function () { st.K = +it.value; $("d-iter-v").textContent = st.K; pane.request(); status(); };
    de.min = C.DELTA.log10min; de.max = C.DELTA.log10max; de.step = C.DELTA.log10step; de.value = Math.log10(st.delta); $("d-delta-v").textContent = st.delta.toExponential(0);
    de.oninput = function () { st.delta = Math.pow(10, +de.value); $("d-delta-v").textContent = st.delta.toExponential(0); pane.request(); };
    $("d-orbit").onchange = function (e) { st.orbit = e.target.checked; pane.request(); };
    $("d-orbitn").value = st.orbitN; $("d-orbitn").oninput = function (e) { st.orbitN = Math.max(1, Math.min(2000, +e.target.value || 1)); pane.request(); };
    $("d-omode").onchange = function (e) { st.omode.on = e.target.checked; if (!st.omode.on) st.omode.z0 = null; pane.request(); };
    $("d-omodek").value = st.omode.k; $("d-omodek").oninput = function (e) { st.omode.k = Math.max(1, Math.min(200, +e.target.value || 1)); pane.request(); };
    $("d-mk").checked = st.markers; $("d-mk").onchange = function (e) { st.markers = e.target.checked; pane.request(); };
    $("d-hlj").checked = false; $("d-hlj").onchange = function (e) { st.hlJ = e.target.checked; pane.request(); };
    $("d-bands").checked = st.bands; $("d-bands").onchange = function (e) { st.bands = e.target.checked; pane.request(); };
    var inf = $("d-inf");
    inf.innerHTML = [["", "original chart"], ["+1", "+1 (critical)"], ["c", "c = g(1)"], ["g2", "g²(1)"], ["g3", "g³(1)"], ["-1", "−1 (free critical point)"]]
      .map(function (q) { return '<option value="' + q[0] + '">' + q[1] + "</option>"; }).join("");
    inf.onchange = function () { pane.pushZoom("inf"); st.dinf = inf.value || null; if (st.map) st.view = fitView(); st.clicked = null; pane.request(); status(); };
    $("d-fit").onclick = function () { if (!st.map) return; pane.pushZoom("fit"); st.view = fitView(); pane.moved(); };
    $("d-fold").onclick = function () { var p = $("d-panel"), f = p.classList.toggle("folded"); $("d-fold").textContent = f ? "+" : "–"; };
    status(); pane.request();
  }
  window.X04Dyn = { init: init, setMap: setMap, fit: function () { if (st.map) { st.view = fitView(); pane.request(); } }, grid: grid, fragSource: fragSource,
                    state: function () { return { hlJ: st.hlJ, jcount: pane && pane.jmask ? pane.jmask.count : null, jthr: pane && pane.jmask ? pane.jmask.thr : null, map: st.map, held: st.held, K: st.K, delta: st.delta, view: copyView(st.view), dinf: st.dinf,
                      cpu: pane ? pane.cpu : null, ok: pane ? pane.renderer.ok : null, lost: pane ? !!pane.renderer.lost : null, prec: pane ? pane.renderer.prec : null, ver: pane ? pane.renderer.ver : null }; },
                    pane: function () { return pane; }, setView: function (v) { st.view = { cx: v.cx, cy: v.cy, r: v.r }; pane.request(); }, fitK: function () { return st.map ? fitK() : null; } };
  window.__x04dyn = function () { return window.X04Dyn.state(); };
  window.__x04dynGrid = function (n, view) { return grid(n, view); };
})();
