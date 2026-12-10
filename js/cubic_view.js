/* Curve viewer of the cubic PCF COR atlas (curve.html).
 * Needs window.CUBIC_CURVES (data/curves_data.js), window.CubicCore (js/cubic_core.js);
 * optional window.CUBIC_DATA + PortraitLayout + PortraitSVG for the portrait drawing.
 *
 * Left canvas: parameter plane, pixel t coloured by the fate of the free critical point w(t).
 * Right canvas: dynamical plane of the map at the selected t, pixel z coloured by its fate.
 * Colouring rule: REGISTRATION section 3, the same as CubicCore.fate (see that file).
 * The fragment shaders are generated per member (GLSL ES 1.00, used under WebGL2 or WebGL1):
 * the structure (which marked points form the marked attracting cycles, which positions are at
 * infinity) is written into the code as constants; the numbers (polynomial coefficients in t,
 * the coefficients at the selected t, K, eps1, eps2, the view) are uniforms.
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

  var SH = C.SHADER;                       // shader K, eps1, eps2
  var DEG_CAP = 24, KMAX = 1000, CHECK_N = 48, CPU_RES = 160, MAX_BUF = 1400;
  var FAMILY = { A1: "three simple marked", A2: "double + simple marked" };   // fallback without the gallery data
  var HUES = [[0.23, 0.42, 0.95], [0.20, 0.68, 0.30], [0.90, 0.24, 0.20]];   // blue, green, red
  var HUE_NAMES = ["blue", "green", "red"];
  var OTHER = [0.84, 0.64, 0.14], NONE = [0.06, 0.06, 0.07];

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

  /* ---------- state ---------- */
  var st = { cls: null, mem: null, t: [0, 0], pview: null, dview: null };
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

  /* ---------- views ---------- */
  function classView(c) {
    var w = c.window;
    return { cx: (w[0] + w[1]) / 2, cy: (w[2] + w[3]) / 2, r: Math.max(w[1] - w[0], w[3] - w[2]) / 2 };
  }
  function dynView() { return { cx: 0, cy: 0, r: 2.5 }; }
  function defaultT(c) {
    var w = c.window;
    return [w[0] + 0.6 * (w[1] - w[0]), w[2] + 0.62 * (w[3] - w[2])];
  }

  /* ---------- cycles of the current member ---------- */
  function cycleInfo(mem, cls) {
    var mc = C.markedCycles(mem, cls), list = [];
    mc.cycles.forEach(function (cyc, j) {
      cyc.slice().sort(function (a, b) { return a - b; }).forEach(function (i) { list.push({ i: i, cyc: j }); });
    });
    return { cycles: mc.cycles, cycleOf: mc.cycleOf, pts: list };
  }

  /* ---------- shader generation ---------- */
  var VS = "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }";

  function glslFloat(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }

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
  /* Taylor coefficients of a real polynomial about the complex point t0 (double precision). */
  function taylorShift(c, t0) {
    var q = c.map(function (x) { return [x, 0]; }), n = q.length, out = [];
    for (var k = 0; k < n; k++) {
      for (var i = n - 2; i >= k; i--) q[i] = C.cadd(q[i], C.cmul(q[i + 1], t0));
      out.push(q[k]);
    }
    return out;
  }

  /* mode "param" or "dyn". Returns fragment shader source. */
  function fragSource(mode, mem, cls, prec) {
    var ci = cycleInfo(mem, cls), L = [];
    L.push("precision " + prec + " float;");
    L.push("uniform vec4 uView; uniform float uK; uniform float uEps1; uniform float uEps2; uniform float uFlat;");
    L.push("vec2 cm(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }");
    L.push("float chord(vec4 Z, vec4 W) { return length(cm(Z.xy, W.zw) - cm(Z.zw, W.xy)); }");
    L.push("vec4 nrm(vec4 Z, out float ok) { float n = length(Z); ok = n > 1e-30 ? 1.0 : 0.0; return n > 1e-30 ? Z / n : vec4(0.0); }");
    var nPts = ci.pts.length;
    if (mode === "param") {
      // all polynomials in t, re-expanded about the view centre t0 (complex coefficients, double precision in JS),
      // packed two complex coefficients per vec4; the shader evaluates them at d = t - t0
      var lay = paramLayout(mem, cls);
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
      L.push("  " + ratCode(lay.w) + " vec4 Z = P; float okZ = okP;");
      ci.pts.forEach(function (p, j) {
        L.push("  " + ratCode(lay.pts[j]) + " vec4 P" + j + " = P; float ok" + j + " = okP;");
      });
    } else {
      L.push("uniform vec2 uA[4]; uniform vec2 uB[4];");
      L.push("uniform vec4 uP[" + Math.max(nPts, 1) + "]; uniform float uPok[" + Math.max(nPts, 1) + "];");
      L.push("void main() {");
      L.push("  vec2 a0 = uA[0], a1 = uA[1], a2 = uA[2], a3 = uA[3], b0 = uB[0], b1 = uB[1], b2 = uB[2], b3 = uB[3];");
      L.push("  vec2 z = uView.xy + gl_FragCoord.xy * uView.zw; float okZ;");
      L.push("  vec4 Z = nrm(vec4(z, 1.0, 0.0), okZ);");
      ci.pts.forEach(function (p, j) { L.push("  vec4 P" + j + " = uP[" + j + "]; float ok" + j + " = uPok[" + j + "];"); });
    }
    // common iteration
    L.push("  float code = 0.0; float kk = 0.0; float okS = 1.0;");
    L.push("  if (okZ < 0.5) { code = 0.0; } else {");
    L.push("    bool done = false;");
    L.push("    for (int k = 0; k <= " + KMAX + "; k++) {");
    L.push("      if (float(k) > uK) break;");
    ci.pts.forEach(function (p, j) {
      L.push("      if (!done && ok" + j + " > 0.5 && chord(Z, P" + j + ") < uEps1) { done = true; code = " + glslFloat(2 + p.cyc) + "; kk = float(k); }");
    });
    L.push("      if (done) break;");
    L.push("      if (float(k) < uK) { Z = stepf(Z, a0, a1, a2, a3, b0, b1, b2, b3, okS); if (okS < 0.5) { done = true; code = 0.0; } }");
    L.push("      if (done) break;");
    L.push("    }");
    L.push("    if (!done) {");
    L.push("      vec4 W = Z; code = 0.0; kk = uK;");
    L.push("      for (int p = 1; p <= 3; p++) {");
    L.push("        W = stepf(W, a0, a1, a2, a3, b0, b1, b2, b3, okS);");
    L.push("        if (okS < 0.5) break;");
    L.push("        if (chord(Z, W) < uEps2) { code = 1.0; break; }");
    L.push("      }");
    L.push("    }");
    L.push("  }");
    L.push("  if (uFlat > 0.5) { gl_FragColor = vec4(code / 255.0, 0.0, 0.0, 1.0); return; }");
    L.push("  vec3 col = vec3(" + NONE.map(glslFloat).join(", ") + ");");
    L.push("  if (code > 0.5 && code < 1.5) col = vec3(" + OTHER.map(glslFloat).join(", ") + ");");
    HUES.forEach(function (h, j) {
      L.push("  if (code > " + glslFloat(1.5 + j) + " && code < " + glslFloat(2.5 + j) + ") col = vec3(" + h.map(glslFloat).join(", ") + ") * (1.0 - 0.55 * min(kk, 60.0) / 60.0);");
    });
    L.push("  gl_FragColor = vec4(col, 1.0);");
    L.push("}");
    var stepf = [
      "vec4 stepf(vec4 Z, vec2 a0, vec2 a1, vec2 a2, vec2 a3, vec2 b0, vec2 b1, vec2 b2, vec2 b3, out float ok) {",
      "  vec2 z1 = Z.xy, z2 = Z.zw; vec2 z1s = cm(z1, z1), z2s = cm(z2, z2);",
      "  vec2 m0 = cm(z2s, z2), m1 = cm(z1, z2s), m2 = cm(z1s, z2), m3 = cm(z1s, z1);",
      "  vec2 n = cm(a0, m0) + cm(a1, m1) + cm(a2, m2) + cm(a3, m3);",
      "  vec2 d = cm(b0, m0) + cm(b1, m1) + cm(b2, m2) + cm(b3, m3);",
      "  return nrm(vec4(n, d), ok);",
      "}"].join("\n");
    // insert stepf before main
    var mi = L.findIndex(function (s) { return s.indexOf("void main()") === 0; });
    L.splice(mi, 0, stepf);
    return L.join("\n");
  }

  window.CubicView = { fragSource: fragSource };   // exposed for inspection

  /* uniform vec4 count of a fragment shader (for the budget check) */
  function uniformVectors(mode, mem, cls) {
    var n = cycleInfo(mem, cls).pts.length, m = Math.max(n, 1);
    return 5 + (mode === "param" ? Math.max(1, Math.ceil(paramLayout(mem, cls).total / 2)) : 8 + 2 * m);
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
    ["uView", "uK", "uEps1", "uEps2", "uFlat", "uC", "uA", "uB", "uP", "uPok"].forEach(function (n) {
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
  /* t (dyn mode): the coefficients at t (double precision, normalised) and the cycle points */
  Renderer.prototype.uploadDyn = function (t) {
    var gl = this.gl, mem = this.mem, cls = this.cls;
    gl.useProgram(this.prog);
    var c = C.normalizeCoefs(C.coeffsAt(mem, t));
    var A = new Float32Array(8), B = new Float32Array(8);
    for (var k = 0; k < 4; k++) { A[2 * k] = c[k][0]; A[2 * k + 1] = c[k][1]; B[2 * k] = c[4 + k][0]; B[2 * k + 1] = c[4 + k][1]; }
    gl.uniform2fv(this.loc.uA, A); gl.uniform2fv(this.loc.uB, B);
    var ci = cycleInfo(mem, cls), pts = C.markedPoints(cls, t);
    var n = Math.max(ci.pts.length, 1), P = new Float32Array(4 * n), ok = new Float32Array(n);
    ci.pts.forEach(function (p, j) {
      var Z = pts[p.i];
      if (Z) { P[4 * j] = Z[0][0]; P[4 * j + 1] = Z[0][1]; P[4 * j + 2] = Z[1][0]; P[4 * j + 3] = Z[1][1]; ok[j] = 1; }
    });
    gl.uniform4fv(this.loc.uP, P); gl.uniform1fv(this.loc.uPok, ok);
  };
  /* draw into the current framebuffer of size w x h, plane rectangle [x0, x0 + w dx] x [y0, y0 + h dy] */
  Renderer.prototype.draw = function (w, h, x0, y0, dx, dy, flat) {
    var gl = this.gl;
    gl.useProgram(this.prog);
    gl.viewport(0, 0, w, h);
    gl.uniform4f(this.loc.uView, x0, y0, dx, dy);
    gl.uniform1f(this.loc.uK, SH.K); gl.uniform1f(this.loc.uEps1, SH.eps1); gl.uniform1f(this.loc.uEps2, SH.eps2);
    gl.uniform1f(this.loc.uFlat, flat ? 1 : 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  /* flat render to an n x n framebuffer; returns Uint8Array of red values (row 0 = bottom) or null */
  Renderer.prototype.readFlat = function (n, x0, y0, dx, dy) {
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
      this.draw(n, n, x0, y0, dx, dy, true);
      var px = new Uint8Array(4 * n * n);
      gl.readPixels(0, 0, n, n, gl.RGBA, gl.UNSIGNED_BYTE, px);
      out = new Uint8Array(n * n);
      for (var i = 0; i < n * n; i++) out[i] = px[4 * i];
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
    this.cpu = null; this.cpuGen = 0; this.pending = false;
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
  Pane.prototype.render = function () {
    var sz = this.size(), v = this.view();
    this.canvas.style.width = this.over.style.width = sz.css + "px";
    this.canvas.style.height = this.over.style.height = sz.css + "px";
    if (!this.cpu && this.renderer.prog) {
      if (this.canvas.width !== sz.buf) { this.canvas.width = sz.buf; this.canvas.height = sz.buf; }
      var d = 2 * v.r / sz.buf;
      if (this.mode === "dyn") {
        this.renderer.uploadDyn(st.t);
        this.renderer.draw(sz.buf, sz.buf, v.cx - v.r, v.cy - v.r, d, d, false);
      } else {
        this.renderer.uploadParam([v.cx, v.cy]);
        this.renderer.draw(sz.buf, sz.buf, -v.r, -v.r, d, d, false);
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
    var opts = { K: SH.K, eps1: SH.eps1, eps2: SH.eps2 };
    if (this.mode === "dyn") { opts.coefs = C.normalizeCoefs(C.coeffsAt(mem, t)); opts.cyclePts = C.cyclePoints(mem, cls, t); }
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
          } catch (e) { f = { kind: "none", index: -1, k: 0 }; }
          var rgb = colourOf(f), o = 4 * (row * n + col);
          img.data[o] = rgb[0]; img.data[o + 1] = rgb[1]; img.data[o + 2] = rgb[2]; img.data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (row < n) setTimeout(chunk, 0);
    }
    chunk();
  };
  function colourOf(f) {
    var c = f.kind === "cycle" ? HUES[f.index] || NONE : f.kind === "other" ? OTHER : NONE;
    var b = f.kind === "cycle" ? 1 - 0.55 * Math.min(f.k, 60) / 60 : 1;
    return [Math.round(255 * c[0] * b), Math.round(255 * c[1] * b), Math.round(255 * c[2] * b)];
  }
  Pane.prototype.drawOverlay = function () {
    var sz = this.size(), ov = this.over, n = Math.round(sz.css * sz.dpr);
    if (ov.width !== n) { ov.width = n; ov.height = n; }
    var ctx = ov.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, n, n);
    ctx.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    var self = this, inside = function (p) { return p[0] > -20 && p[1] > -20 && p[0] < sz.css + 20 && p[1] < sz.css + 20; };
    ctx.lineWidth = 1.5;
    ctx.font = "12px -apple-system, system-ui, sans-serif";
    if (this.mode === "param") {
      ((st.mem && st.mem.drops || st.cls.drops || {}).roots || []).forEach(function (r) {
        var p = self.toPix(r);
        if (!inside(p)) return;
        ctx.strokeStyle = "rgba(0,0,0,0.7)"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(p[0], p[1], 4.5, 0, 2 * Math.PI); ctx.stroke();
      });
      var q = this.toPix(st.t);
      if (inside(q)) {
        [["rgba(0,0,0,0.75)", 3.5], ["#fff", 1.5]].forEach(function (s) {
          ctx.strokeStyle = s[0]; ctx.lineWidth = s[1];
          ctx.beginPath(); ctx.moveTo(q[0] - 8, q[1]); ctx.lineTo(q[0] + 8, q[1]);
          ctx.moveTo(q[0], q[1] - 8); ctx.lineTo(q[0], q[1] + 8); ctx.stroke();
        });
      }
    } else {
      var pts = C.markedPoints(st.cls, st.t);
      st.cls.marked.forEach(function (m, i) {
        var a = C.affine(pts[i]);
        if (!a) return;
        var p = self.toPix(a);
        if (!inside(p)) return;
        ctx.fillStyle = "#fff"; ctx.strokeStyle = "#000"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(p[0], p[1], m.critical ? 4 : 3, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
        label(ctx, m.name, p[0] + 6, p[1] - 6);
      });
      var w = C.affine(C.freeCritical(st.cls, st.t));
      if (w) {
        var pw = this.toPix(w);
        if (inside(pw)) {
          ctx.strokeStyle = "#000"; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.arc(pw[0], pw[1], 6, 0, 2 * Math.PI); ctx.stroke();
          ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(pw[0], pw[1], 6, 0, 2 * Math.PI); ctx.stroke();
          label(ctx, "w", pw[0] + 8, pw[1] + 12);
        }
      }
    }
  };
  function label(ctx, s, x, y) {
    ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,0.8)"; ctx.strokeText(s, x, y);
    ctx.fillStyle = "#fff"; ctx.fillText(s, x, y);
  }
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
      self.hover(p);
      if (!drag) return;
      if (Math.abs(p[0] - drag.start[0]) + Math.abs(p[1] - drag.start[1]) > 4) drag.moved = true;
      if (drag.moved) {
        var v = self.view(), s = self.size().css, k = 2 * v.r / s;
        self.setView({ cx: v.cx - (p[0] - drag.last[0]) * k, cy: v.cy + (p[1] - drag.last[1]) * k, r: v.r });
        drag.last = p;
        self.request();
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
    el.addEventListener("pointerleave", function () { $(self.key + "-cursor").textContent = " "; });
    el.addEventListener("dblclick", function (e) {
      var p = self.toPlane(off(e)[0], off(e)[1]), v = self.view();
      self.setView({ cx: p[0], cy: p[1], r: v.r });
      self.request(); writeHash();
      e.preventDefault();
    });
    el.addEventListener("wheel", function (e) {
      e.preventDefault();
      var p = off(e), z = self.toPlane(p[0], p[1]), v = self.view();
      var f = Math.pow(1.0015, e.deltaMode === 1 ? 30 * e.deltaY : e.deltaY);
      f = Math.max(0.5, Math.min(2, f));
      var r = Math.max(1e-6, Math.min(1e4, v.r * f));
      var s = r / v.r;
      self.setView({ cx: z[0] + (v.cx - z[0]) * s, cy: z[1] + (v.cy - z[1]) * s, r: r });
      self.request(); writeHash();
      self.hover(p);
    }, { passive: false });
  };
  Pane.prototype.hover = function (p) {
    var z = this.toPlane(p[0], p[1]), f;
    try {
      f = this.mode === "param" ? C.paramFate(st.mem, st.cls, z) : C.fate(st.mem, st.cls, st.t, [z, [1, 0]]);
    } catch (e) { f = null; }
    $(this.key + "-cursor").textContent = (this.mode === "param" ? "t = " : "z = ") + fcx(z, 5) +
      (f ? "   ·   " + fateWords(f) + " (double precision, K = " + C.CPU.K + ")" : "");
  };
  function fateWords(f) {
    if (f.kind === "cycle") {
      var ci = cycleInfo(st.mem, st.cls), cyc = ci.cycles[f.index];
      return HUE_NAMES[f.index] + ": cycle through " + cyc.map(function (i) { return st.cls.marked[i].name; }).join(", ") + " after " + f.k + (f.k === 1 ? " step" : " steps");
    }
    return f.kind === "other" ? "ochre: other attracting behaviour" : "black: none";
  }

  /* ---------- page ---------- */
  var left, right;

  function selectT(t) {
    st.t = t;
    writeHash();
    left.request(); right.request();
    renderTInfo();
  }

  function writeHash() {
    if (!st.cls) return;
    var h = "#" + st.cls.id + "/" + st.mem.n + "/t=" + fnum(st.t[0], 8) + "," + fnum(st.t[1], 8);
    lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { /* file: URLs in some browsers */ }
  }
  var lastHash = null;

  function readHash() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, "")), parts = h ? h.split("/") : [];
    var cls = classById[parts[0]] || DATA.classes[0];
    var mem = null;
    if (parts[1] !== undefined) cls.members.forEach(function (m) { if (String(m.n) === parts[1]) mem = m; });
    if (!mem) mem = cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0];
    var t = null;
    parts.slice(2).forEach(function (p) {
      var m = /^t=([-+0-9.eE]+),([-+0-9.eE]+)$/.exec(p);
      if (m && isFinite(+m[1]) && isFinite(+m[2])) t = [+m[1], +m[2]];
    });
    var newClass = st.cls !== cls;
    st.cls = cls; st.mem = mem;
    if (newClass || !st.pview) { st.pview = classView(cls); st.dview = dynView(); }
    st.t = t || (newClass ? defaultT(cls) : st.t);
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
    renderTInfo();
    left.request(); right.request();
    selfCheck();
    writeHash();
  }

  function setClass(cls, mem) {
    st.cls = cls;
    st.pview = classView(cls); st.dview = dynView(); st.t = defaultT(cls);
    setMember(mem || cls.members.filter(function (m) { return m.rep; })[0] || cls.members[0]);
  }

  function renderSelectors() {
    $("clsel").innerHTML = DATA.classes.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (c === st.cls ? " selected" : "") + ">" + esc(mapName(repOf(c), true)) +
        " · |P| = " + c.Psize + "</option>";
    }).join("");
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
    var c = st.cls, m = st.mem, ci = cycleInfo(m, c);
    var html = '<h2>Curve of ' + esc(mapName(repOf(c), true)) + "</h2>";
    html += '<ul class="facts">';
    html += "<li>family: " + esc(familyName(c.stratum)) + " (cubic rational maps)</li>";
    html += "<li>|P| = " + esc(c.Psize) + "</li>";
    html += "<li>genus " + esc(c.genus) + " (RAW)</li>";
    if (c.normal_form) html += "<li>normal form: " + esc(c.normal_form) + "</li>";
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
    html += '<p class="srcids">source ids: curve ' + esc(c.id) + " · E83 class " + esc(c.cls) + " · E83 #" + esc(m.n) +
      " · reduced portrait " + esc(m.shape) + (m.census ? " · census " + esc(m.census) : "") + "</p>";
    html += '<div class="small">f<sub>t</sub>(z) =</div><div class="formula">' + esc(m.f_str) + "</div>";
    html += '<ul class="facts">';
    html += "<li>free critical point w(t) = " + esc(frat(c.w, "t")) + "</li>";
    html += "<li>marked positions: " + c.marked.map(function (q) { return esc(q.name) + " = " + esc(frat(q.pos, "t")); }).join(", ") + "</li>";
    var dr = m.drops || c.drops;
    html += "<li>degree drops where " + esc(dr.poly) + " = 0" +
      (dr.roots.length ? ": t = " + dr.roots.map(function (r) { return esc(fcx(r, 6)); }).join(", ") + " (white rings)" : "") + "</li>";
    html += "</ul>";
    // legend
    var sw = function (rgb) { return '<span class="sw" style="background:rgb(' + rgb.map(function (x) { return Math.round(255 * x); }).join(",") + ')"></span>'; };
    html += '<h3>Colours</h3><ul class="legend-list">';
    ci.cycles.forEach(function (cyc, j) {
      var names = cyc.map(function (i) { return c.marked[i].name; });
      html += "<li>" + sw(HUES[j]) + "<b>" + HUE_NAMES[j] + "</b>: the orbit falls into the " +
        (cyc.length === 1 ? "fixed point " + esc(names[0]) : "cycle " + esc(names.join(" → ")) + " → " + esc(names[0])) +
        " (darker: more steps)</li>";
    });
    html += "<li>" + sw(OTHER) + "<b>ochre</b>: attracted to something else of period at most 3</li>";
    html += "<li>" + sw(NONE) + "<b>black</b>: none of these within K steps</li>";
    html += '</ul><p class="small">Left: the orbit of the free critical point w(t). Right: the orbit of z. ' +
      "Rule: an orbit is caught when it comes within chordal distance " + SH.eps1 + " of a point of the cycle, within K = " + SH.K +
      " steps; “other” means that after K steps it returns within " + SH.eps2 + " of itself after 1, 2 or 3 steps.</p>";
    $("info").innerHTML = html;
  }

  function renderTInfo() {
    var c = st.cls, t = st.t, pts = C.markedPoints(c, t), atInf = [];
    c.marked.forEach(function (q, i) { if (pts[i] && !C.affine(pts[i])) atInf.push(q.name); });
    var w = C.freeCritical(c, t);
    if (w && !C.affine(w)) atInf.push("w");
    var f = null;
    try { f = C.paramFate(st.mem, c, t); } catch (e) { f = null; }
    $("tsel").innerHTML = "selected t = " + esc(fcx(t, 8)) + " · w(t) = " + esc(fcx(C.affine(w), 6)) +
      (atInf.length ? " · at infinity: " + esc(atInf.join(", ")) : "") +
      (f ? " · w(t): " + esc(fateWords(f)) : "");
  }

  function renderTier() {
    var tiers = DATA.meta && DATA.meta.tiers, txt;
    if (tiers && (tiers.formula || tiers.curve)) {
      txt = [tiers.formula, tiers.curve].filter(Boolean).map(function (x) { x = String(x).trim(); return x.charAt(0).toUpperCase() + x.slice(1) + (/[.!?]$/.test(x) ? "" : "."); }).join(" ") + " Pictures are numerical illustrations in single precision.";
    } else {
      txt = "Each map on this page satisfies its portrait (checked exactly, and numerically by an independent program). " +
        "That this family is the whole curve, its genus, and its punctures are taken from an earlier computation and are " +
        "RAW (not independently checked). Pictures are numerical illustrations in single precision.";
    }
    $("tier-text").textContent = txt;
  }

  /* C4: GPU flat render of the class window at 48 x 48 against CubicCore.paramFate with the shader's K, eps */
  function selfCheck() {
    var el = $("selfcheck"), n = CHECK_N, total = n * n;
    if (left.cpu || !left.renderer.prog) {
      el.textContent = "self-check: not run (no WebGL picture to check; the pictures are computed by the CPU reference code).";
      return;
    }
    var w = st.cls.window, dx = (w[1] - w[0]) / n, dy = (w[3] - w[2]) / n;
    left.renderer.uploadParam([(w[0] + w[1]) / 2, (w[2] + w[3]) / 2]);
    var gpu = left.renderer.readFlat(n, -(w[1] - w[0]) / 2, -(w[3] - w[2]) / 2, dx, dy);
    if (!gpu) { el.textContent = "self-check: could not read back the GPU picture."; return; }
    var agree = 0, opts = { K: SH.K, eps1: SH.eps1, eps2: SH.eps2 }, kinds = {};
    for (var j = 0; j < n; j++) {
      for (var i = 0; i < n; i++) {
        var t = [w[0] + (i + 0.5) * dx, w[2] + (j + 0.5) * dy], code;
        try { code = C.fateCode(C.paramFate(st.mem, st.cls, t, opts)); } catch (e) { code = -1; }
        if (code === gpu[j * n + i]) agree++;
        kinds[code] = (kinds[code] || 0) + 1;
      }
    }
    el.textContent = "self-check: " + agree + " of " + total + " cells agree between GPU and CPU (map " + mapShort(st.mem) +
      ", window [" + w.join(", ") + "], K = " + SH.K + ", eps1 = " + SH.eps1 + ", eps2 = " + SH.eps2 + ", " + left.renderer.prec +
      " float, WebGL" + left.renderer.ver + ").";
    left.request();   // the default framebuffer is redrawn after the off-screen pass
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
    setMember(st.mem);
    renderSelectors();
    $("clsel").onchange = function () { setClass(classById[this.value]); renderSelectors(); };
    $("prevcls").onclick = function () { step(-1); };
    $("nextcls").onclick = function () { step(1); };
    $("reset").onclick = function () { st.pview = classView(st.cls); st.dview = dynView(); left.request(); right.request(); writeHash(); };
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
