/* walk_view.js: two-pane viewer of the curves S(k,n) in the canonical coordinate (poly3_walk.html).
 * Needs CubicCore (cubic_core.js), WalkCore (walk_core.js), WALK_STARTS (data/walk_starts.js); POLY3_ATLAS optional (genus line).
 * Left: every pixel is a point t of the plane tangent to the curve at the centre map. The graphics card follows
 * the field from the centre to t along the straight segment (Dormand-Prince, error control, Newton steps back to
 * the curve) and then colours by the fate of the free critical point -a, by the rule of CubicCore.fate.
 * Right: the dynamical plane of the selected map. The centre is kept in double precision; panning walks the centre. */
(function () {
  "use strict";
  var C = window.CubicCore, W = window.WalkCore, ST = window.WALK_STARTS, $ = function (id) { return document.getElementById(id); };
  var SH = C.SHADER, KMAX = C.ITER.max, WALK_MAX = 400, WALK_TOL = 2e-6, CHECK_N = 48, CPU_RES = 120, MAX_BUF = 1400;

  /* ---------- shader text ---------- */
  function fl(x) { var s = String(x); return /[.eE]/.test(s) ? s : s + ".0"; }
  function v3(c) { return "vec3(" + c.map(fl).join(", ") + ")"; }
  function head(prec) {
    return ["precision " + prec + " float;",
      "uniform vec4 uView; uniform float uK; uniform float uTolP; uniform float uBands; uniform float uPerCol; uniform float uFlat; uniform float uDelta;",
      "vec2 cm(vec2 a, vec2 b) { return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }",
      "float mab(vec2 a) { return max(abs(a.x), abs(a.y)); }",
      "vec2 cdv(vec2 a, vec2 b) { float m = max(mab(b), 1e-30); b /= m; return vec2(a.x * b.x + a.y * b.y, a.y * b.x - a.x * b.y) / (dot(b, b) * m); }",
      "float chord(vec4 Z, vec4 W) { return length(cm(Z.xy, W.zw) - cm(Z.zw, W.xy)); }",
      "vec4 nrm(vec4 Z) { return Z / max(length(Z), 1e-30); }",
      "vec2 fz(vec2 z, vec2 a, vec2 v) { vec2 e = z - a; return cm(cm(e, e), z + 2.0 * a) + v; }",
      "vec4 stepf(vec4 Z, vec2 a, vec2 v) { vec2 e = Z.xy - cm(a, Z.zw), w2 = cm(Z.zw, Z.zw), w3 = cm(w2, Z.zw);",
      "  return nrm(vec4(cm(cm(e, e), Z.xy + 2.0 * cm(a, Z.zw)) + cm(v, w3), w3)); }"].join("\n");
  }
  function colourLib() {
    var L = [], P = C.PALETTE, S = C.SHADE, B = C.BANDS, i;
    L.push("vec3 pal(float e) { float m = e - 9.0 * floor((e + 0.5) / 9.0);");
    for (i = 0; i < 8; i++) L.push("  if (m < " + fl(i + 0.5) + ") return " + v3(P[i]) + ";");
    L.push("  return " + v3(P[8]) + "; }", "vec3 perColor(float p) {");
    for (i = 2; i <= 9; i++) L.push("  if (p > " + fl(i - 0.5) + " && p < " + fl(i + 0.5) + ") return " + v3(C.PERPAL[i]) + " / 255.0;");
    L.push("  return vec3(" + fl(C.GREY_OTHER) + ") / 255.0; }");
    L.push("vec3 shadeT(vec3 c, float t) { float s = max(" + fl(S.floor) + ", min(1.0, 1.0 - " + fl(S.a) + " * log(1.0 + t) / log(" + fl(S.logBase) + ")));");
    L.push("  if (uBands > 0.5) s *= " + fl(B.c0) + " + " + fl(B.c1) + " * cos(" + fl(B.w) + " * t);");
    L.push("  return (c * s + " + fl(S.grey) + " * (1.0 - s)) / 255.0; }");
    L.push("vec3 greyT(float base, float t) { float v = base;");
    L.push("  if (uBands > 0.5) v = base * (" + fl(B.g0) + " + " + fl(B.g1) + " * cos(" + fl(B.gw) + " * t)) + " + fl(B.g2) + " * (1.0 - exp(-" + fl(B.g3) + " * t));");
    L.push("  return vec3(v) / 255.0; }");
    return L.join("\n");
  }
  /* the field of WalkCore.field, unrolled for (k, n) */
  function fieldLib(k, n) {
    var L = [], pl = W.plan(k, n), J = k === 0 ? n : k + n - 1, j, q;
    var mulQ = function (x, e) { for (q = 0; q < e; q++) L.push("  Q = cm(Q, " + x + ");"); for (q = 0; q < -e; q++) L.push("  Q = cdv(Q, " + x + ");"); };
    L.push("void eqn(vec4 x, out vec2 P, out vec2 Pa, out vec2 Pv, out vec2 Q) {");
    L.push("  vec2 a = x.xy, v = x.zw, z = a, da = vec2(1.0, 0.0), dv = vec2(0.0), y = z, ya = da, yv = dv, e, m; Q = vec2(1.0, 0.0); P = z; Pa = da; Pv = dv;");
    for (j = 0; j <= J; j++) {
      if (k > 0 && j === k - 1) L.push("  y = z; ya = da; yv = dv;");
      if (k > 0 && j > 0 && j < k && pl.phi[j]) mulQ("(z - a)", pl.phi[j]);
      if (k > 0 && j >= k) {
        var d = j - k + 1, last = j === J;
        if (last || pl.psi[d]) {
          L.push(k === 1 ? "  P = z + 2.0 * a;" : "  P = cm(y, y) + cm(y, z) + cm(z, z) - 3.0 * cm(a, a);");
          if (last) L.push(k === 1 ? "  Pa = da + vec2(2.0, 0.0); Pv = dv;" :
            "  Pa = cm(2.0 * y + z, ya) + cm(2.0 * z + y, da) - 6.0 * a; Pv = cm(2.0 * y + z, yv) + cm(2.0 * z + y, dv);");
          else mulQ("P", pl.psi[d]);
        }
      }
      if (j === J) break;
      L.push("  e = z - a; m = 3.0 * cm(e, z + a); da = cm(m, da) - 6.0 * cm(a, e); dv = cm(m, dv) + vec2(1.0, 0.0); z = cm(cm(e, e), z + 2.0 * a) + v;");
    }
    if (k === 0) L.push("  P = z - a; Pa = da - vec2(1.0, 0.0); Pv = dv;");
    L.push("}");
    L.push("uniform vec4 uX; vec2 gA, gV;");
    // one stage (WalkCore.stage): d is moved onto the curve along N, then the field there; c = largest first correction
    L.push("vec4 F(inout vec4 d, vec4 N, vec2 T, inout float c) { vec2 P, Pa, Pv, Q; float l = 1.0, first = -1.0;",
      "  for (int i = 0; i < 5; i++) { eqn(uX + d, P, Pa, Pv, Q); vec2 q = cdv(P, cm(Pa, N.xy) + cm(Pv, N.zw)); d -= vec4(cm(q, N.xy), cm(q, N.zw));",
      "    l = length(q); if (first < 0.0) first = l; if (l < 1e-6) break; }",
      "  c = max(c, l < 1e-4 ? first : 1.0); gA = Pa; gV = Pv; vec2 s = " + (k > 0 ? "cdv(T, Q)" : "T") + "; return vec4(cm(Pv, s), -cm(Pa, s)); }");
    L.push("vec4 normal(vec4 x) { float wa = 1.0 + length(x.xy), wv = 1.0 + length(x.zw); vec4 g = vec4(gA.x * wa, -gA.y * wa, gV.x * wv, -gV.y * wv);",
      "  g /= max(max(mab(g.xy), mab(g.zw)), 1e-30); g /= length(g); return vec4(g.xy * wa, g.zw * wv); }");
    // Dormand-Prince from d = 0 over the parameter 0..1 along the segment to T, in the chart of WalkCore.walk; ok = 0 if it does not get there
    L.push("vec4 walk(vec2 T, out float ok) { vec4 d = vec4(0.0), k1, k2, k3, k4, k5, k6, k7, y, er, N; float s = 0.0, h, e, c = 0.0; ok = 0.0;",
      "  vec2 P, Q; eqn(uX, P, gA, gV, Q); N = normal(uX); k1 = F(d, N, T, c);",
      "  h = min(1.0, 0.1 / (length(k1.xy) / (1.0 + length(uX.xy)) + length(k1.zw) / (1.0 + length(uX.zw)) + 1e-20));",
      "  for (int i = 0; i < " + WALK_MAX + "; i++) { h = min(h, 1.0 - s); c = 0.0;",
      "    y = d + h * 0.2 * k1; k2 = F(y, N, T, c);",
      "    y = d + h * (0.075 * k1 + 0.225 * k2); k3 = F(y, N, T, c);",
      "    if (c < 0.1) {",
      "    y = d + h * (" + fl(44 / 45) + " * k1 - " + fl(56 / 15) + " * k2 + " + fl(32 / 9) + " * k3); k4 = F(y, N, T, c);",
      "    y = d + h * (" + fl(19372 / 6561) + " * k1 - " + fl(25360 / 2187) + " * k2 + " + fl(64448 / 6561) + " * k3 - " + fl(212 / 729) + " * k4); k5 = F(y, N, T, c);",
      "    y = d + h * (" + fl(9017 / 3168) + " * k1 - " + fl(355 / 33) + " * k2 + " + fl(46732 / 5247) + " * k3 + " + fl(49 / 176) + " * k4 - " + fl(5103 / 18656) + " * k5); k6 = F(y, N, T, c);",
      "    y = d + h * (" + fl(35 / 384) + " * k1 + " + fl(500 / 1113) + " * k3 + " + fl(125 / 192) + " * k4 - " + fl(2187 / 6784) + " * k5 + " + fl(11 / 84) + " * k6); k7 = F(y, N, T, c); }",
      "    if (!(c < 0.1)) { h *= 0.25; if (h < 1e-7) break; continue; }",
      "    er = h * (" + fl(71 / 57600) + " * k1 - " + fl(71 / 16695) + " * k3 + " + fl(71 / 1920) + " * k4 - " + fl(17253 / 339200) + " * k5 + " + fl(22 / 525) + " * k6 - 0.025 * k7);",
      "    vec2 w = 1.0 / vec2(1.0 + length(uX.xy + y.xy), 1.0 + length(uX.zw + y.zw)), w2 = w * w; vec2 Na = vec2(N.x, -N.y), Nv = vec2(N.z, -N.w);",
      "    vec2 p = (cm(er.xy, Na) * w2.x + cm(er.zw, Nv) * w2.y) / (dot(Na, Na) * w2.x + dot(Nv, Nv) * w2.y); er -= vec4(cm(p, N.xy), cm(p, N.zw));",
      "    e = max(length(er.xy) * w.x, length(er.zw) * w.y) / " + fl(WALK_TOL) + ";",
      "    if (e <= 1.0) { s += h; d = y; if (s >= 0.999999) { ok = 1.0; break; } k1 = k7; N = normal(uX + d); }",
      "    h *= (e < 1e10) ? clamp(0.9 * pow(max(e, 1e-8), -0.2), 0.2, 4.0) : 0.1;",
      "    if (h < 1e-7) break; }",
      "  return d; }");
    return L.join("\n");
  }
  function fragSource(mode, k, n, prec) {
    var L = [head(prec), colourLib()], nc = k === 0 ? n : 0, i, j;
    if (mode === "param") L.push(fieldLib(k, n)); else L.push("uniform vec4 uX;");
    L.push("void main() {", "  vec2 p = uView.xy + gl_FragCoord.xy * uView.zw; float okw = 1.0; vec4 x = uX;");
    if (mode === "param") L.push("  if (dot(p, p) > 0.0) x = uX + walk(p, okw);", "  vec2 a = x.xy, v = x.zw; vec4 Z = nrm(vec4(-a, 1.0, 0.0));");
    else L.push("  vec2 a = x.xy, v = x.zw; vec4 Z = nrm(vec4(p, 1.0, 0.0));");
    L.push("  vec4 P0 = vec4(1.0, 0.0, 0.0, 0.0); vec2 c = a;");
    for (i = 1; i <= nc; i++) L.push("  vec4 P" + i + " = nrm(vec4(c, 1.0, 0.0)); c = fz(c, a, v);");
    for (i = 0; i <= nc; i++) { var s = "  float m" + i + " = 1.0;"; for (j = 0; j <= nc; j++) if (j !== i) s += " m" + i + " = min(m" + i + ", chord(P" + i + ", P" + j + "));"; L.push(s + " float th" + i + " = uDelta * m" + i + ";"); }
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0; bool done = false; vec4 Zp = Z;");
    L.push("  if (okw < 0.5) { kind = 1.0; done = true; }");
    L.push("  for (int k = 0; k <= " + KMAX + "; k++) { if (done) break; float kf = float(k); if (kf > uK) break;");
    for (i = 0; i <= nc; i++) {
      var ph = i === 0 ? "0.0" : "1.0 + (" + fl(i - 2) + " - kf) - " + fl(n) + " * floor(((" + fl(i - 2) + " - kf) + 0.5) / " + fl(n) + ")";
      L.push("    if (!done) { float dj = chord(Z, P" + i + "); if (dj < th" + i + ") { done = true; kind = 3.0; kk = kf; ent = " + ph + "; ts = kf - log2(max(1.0, log(max(dj, 1e-30)) / log(th" + i + "))); } }");
    }
    L.push("    if (done) break;");
    L.push("    if (k >= 2) { float dc = chord(Z, Zp); if (tconv < 0.0 && dc < " + fl(C.TCONV.inside) + ") tconv = kf - 1.0; if (tconv >= 0.0 && dc > " + fl(C.TCONV.outside) + ") tconv = -1.0; }");
    L.push("    if (kf < uK) { Zp = Z; Z = stepf(Z, a, v); } }");
    L.push("  if (!done) { kk = uK; vec4 Y = Z; for (int q = 1; q <= " + C.PERIOD_MAX + "; q++) { Y = stepf(Y, a, v); if (chord(Z, Y) < uTolP) { kind = 2.0; per = float(q); break; } } }");
    if (mode === "param") L.push("  if (uFlat > 1.5) { vec2 u = clamp(x.xy / 32.0 + 0.5, 0.0, 0.99999) * 255.0; gl_FragColor = okw < 0.5 ? vec4(0.0) : vec4(floor(u.x) / 255.0, fract(u.x), (floor(u.y) + 0.0) / 255.0, fract(u.y)); return; }");
    L.push("  if (uFlat > 0.5) { float code = kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0; gl_FragColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return; }");
    L.push("  vec3 col = " + v3(C.UNDECIDED) + " / 255.0; if (kind > 0.5 && kind < 1.5) col = " + v3(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + fl(C.GREY_FIXED) + ", max(tconv, 0.0)) : (uPerCol > 0.5 ? perColor(per) : greyT(" + fl(C.GREY_OTHER) + ", uK));");
    L.push("  if (kind > 2.5) col = shadeT(pal(ent), max(ts, 0.0));", "  gl_FragColor = vec4(col, 1.0);", "}");
    return L.join("\n");
  }

  /* ---------- WebGL renderer ---------- */
  function Renderer(canvas, mode) {
    this.canvas = canvas; this.mode = mode; this.progs = {}; this.ok = false;
    var o = { antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false }, gl = null;
    try { gl = canvas.getContext("webgl2", o) || canvas.getContext("webgl", o); } catch (e) { gl = null; }
    if (!gl) return;
    this.gl = gl;
    var hp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!hp || hp.precision < 23) return;                       // single precision is the minimum here
    this.vs = this.compile(gl.VERTEX_SHADER, "attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }");
    this.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    this.ok = !!this.vs;
  }
  Renderer.prototype.compile = function (type, src) {
    var gl = this.gl, sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) { this.error = gl.getShaderInfoLog(sh); if (window.console) console.error("shader: " + this.error); return null; }
    return sh;
  };
  Renderer.prototype.use = function (k, n) {
    var key = this.mode === "param" ? k + "," + n : (k === 0 ? "0," + n : "1,1"), gl = this.gl, P = this.progs[key];
    if (!P) {
      var fs = this.compile(gl.FRAGMENT_SHADER, fragSource(this.mode, k, n, "highp")); if (!fs) return false;
      var p = gl.createProgram(); gl.attachShader(p, this.vs); gl.attachShader(p, fs); gl.bindAttribLocation(p, 0, "aPos"); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = gl.getProgramInfoLog(p); if (window.console) console.error("link: " + this.error); return false; }
      P = this.progs[key] = { p: p, loc: {} };
      ["uView", "uK", "uTolP", "uBands", "uPerCol", "uFlat", "uDelta", "uX"].forEach(function (u) { P.loc[u] = gl.getUniformLocation(p, u); });
    }
    this.P = P; gl.useProgram(P.p); return true;
  };
  Renderer.prototype.draw = function (x, w, h, x0, y0, d, s) {
    var gl = this.gl, l = this.P.loc;
    gl.useProgram(this.P.p); gl.viewport(0, 0, w, h);
    gl.uniform4f(l.uX, x[0], x[1], x[2], x[3]); gl.uniform4f(l.uView, x0, y0, d, d);
    gl.uniform1f(l.uK, s.K); gl.uniform1f(l.uTolP, SH.tolP); gl.uniform1f(l.uDelta, SH.delta);
    gl.uniform1f(l.uBands, s.bands ? 1 : 0); gl.uniform1f(l.uPerCol, s.perCol ? 1 : 0); gl.uniform1f(l.uFlat, s.flat || 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  };
  Renderer.prototype.readFlat = function (x, N, x0, y0, d, K, flat) {
    var gl = this.gl, tex = gl.createTexture(), fb = gl.createFramebuffer(), px = new Uint8Array(4 * N * N);
    gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    this.draw(x, N, N, x0, y0, d, { K: K, flat: flat || 1 }); gl.readPixels(0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(fb); gl.deleteTexture(tex); return px;
  };

  /* ---------- state: c = centre map (double), off = centre's t measured from the start, r = half width ---------- */
  var st = { k: 0, n: 4, c: null, start: 0, off: [0, 0], r: 1, sel: [0, 0], x: null, dv: { cx: 0, cy: 0, r: 2 },
    K: { p: SH.Kparam, d: SH.Kdyn }, show: { markers: true, labels: true, orbit: false, bands: true, perCol: true } };
  var cellOf = function (k, n) { return ST.filter(function (c) { return c.k === k && c.n === n; })[0]; };
  function speed(x) { var o = [0, 0, 0, 0]; W.field(st.k, st.n, x, [1, 0], o); return Math.hypot(o[0], o[1], o[2], o[3]); }
  function cname(k, n) { return k === 0 ? "Per_" + n : "PrePer_{" + k + "," + n + "}"; }
  function num(x, p) { if (x === 0) return "0"; var s = Math.abs(x) < 1e-4 || Math.abs(x) >= 1e6 ? x.toExponential(p - 1) : x.toPrecision(p); return s.indexOf("e") < 0 && s.indexOf(".") >= 0 ? s.replace(/0+$/, "").replace(/\.$/, "") : s; }
  function cx(z, p) { p = p || 6; if (Math.hypot(z[0], z[1]) < 1e-14) return "0"; return Math.abs(z[1]) < 1e-13 * Math.max(1, Math.abs(z[0])) ? num(z[0], p) : num(z[0], p) + (z[1] < 0 ? " − " : " + ") + num(Math.abs(z[1]), p) + "i"; }
  function fitDyn(x) {                                            // radius of a disc holding the filled Julia set
    var a = Math.hypot(x[0], x[1]), b = C.cabs(W.coefs(x)[0]), R = 1; for (var i = 0; i < 60; i++) R = Math.sqrt(1 + 3 * a * a + b / R);
    return { cx: 0, cy: 0, r: 1.02 * R };
  }

  /* ---------- panes ---------- */
  function Pane(key, mode) {
    this.key = key; this.mode = mode; this.canvas = $(key + "-gl"); this.over = $(key + "-ov"); this.wrap = $(key + "-wrap");
    this.ren = new Renderer(this.canvas, mode); this.gen = 0; this.coarse = false; var self = this;
    if (!this.ren.ok) this.useCPU(); this.bind(); window.addEventListener("resize", function () { self.request(); });
  }
  Pane.prototype.useCPU = function () {
    if (this.cpu) return; this.cpu = true; note("No usable WebGL here: the pictures are computed on the processor at " + CPU_RES + " × " + CPU_RES + " points.");
    var c = document.createElement("canvas"); c.id = this.canvas.id; c.className = this.canvas.className; this.canvas.parentNode.replaceChild(c, this.canvas); this.canvas = c;
  };
  Pane.prototype.view = function () { return this.mode === "param" ? { cx: 0, cy: 0, r: st.r } : st.dv; };
  Pane.prototype.size = function () { var css = Math.max(50, Math.round(this.wrap.clientWidth)), dpr = window.devicePixelRatio || 1; return { css: css, buf: Math.min(MAX_BUF, Math.round(css * dpr)), dpr: dpr }; };
  Pane.prototype.toPlane = function (p) { var v = this.view(), s = this.size().css; return [v.cx - v.r + 2 * v.r * p[0] / s, v.cy + v.r - 2 * v.r * p[1] / s]; };
  Pane.prototype.toPix = function (z) { var v = this.view(), s = this.size().css; return [(z[0] - v.cx + v.r) / (2 * v.r) * s, (v.cy + v.r - z[1]) / (2 * v.r) * s]; };
  Pane.prototype.request = function () { var self = this; if (this.pending) return; this.pending = true; requestAnimationFrame(function () { self.pending = false; self.render(); }); };
  Pane.prototype.moved = function () { var self = this; this.coarse = true; clearTimeout(this.idle); this.idle = setTimeout(function () { self.coarse = false; self.request(); }, C.COARSE.idleMs); this.request(); };
  Pane.prototype.base = function () { return this.mode === "param" ? st.c : st.x; };
  Pane.prototype.render = function () {
    var sz = this.size(), v = this.view(), K = st.K[this.key], self = this;
    [this.canvas, this.over].forEach(function (c) { c.style.width = c.style.height = sz.css + "px"; });
    if (!this.cpu && !this.ren.use(st.k, st.n)) { note("The shader for this curve did not compile on this graphics card."); this.useCPU(); this.canvas.style.width = this.canvas.style.height = sz.css + "px"; }
    if (!this.cpu) {
      var b = this.coarse ? Math.max(16, Math.round(C.COARSE.scale * sz.buf)) : sz.buf;
      if (this.canvas.width !== b) this.canvas.width = this.canvas.height = b;
      this.ren.draw(this.base(), b, b, v.cx - v.r, v.cy - v.r, 2 * v.r / b, { K: this.coarse ? Math.min(K, C.COARSE.K) : K, bands: st.show.bands, perCol: st.show.perCol });
    } else {
      var N = CPU_RES, gen = ++this.gen, ctx, img, row = 0, x = this.base().slice(), k = st.k, n = st.n, d = 2 * v.r / N;
      this.canvas.width = this.canvas.height = N; ctx = this.canvas.getContext("2d"); img = ctx.createImageData(N, N);
      (function chunk() {
        if (gen !== self.gen) return;
        for (var stop = Math.min(N, row + 4); row < stop; row++) for (var c = 0; c < N; c++) {
          var f = pixFate(self.mode, k, n, x, [v.cx - v.r + (c + 0.5) * d, v.cy + v.r - (row + 0.5) * d], K), rgb = C.colourOf(f, { bands: st.show.bands, perCol: st.show.perCol, K: K }), o = 4 * (row * N + c);
          img.data[o] = rgb[0]; img.data[o + 1] = rgb[1]; img.data[o + 2] = rgb[2]; img.data[o + 3] = 255;
        }
        ctx.putImageData(img, 0, 0); if (row < N) setTimeout(chunk, 0);
      })();
    }
    this.overlay();
  };
  function pixFate(mode, k, n, x, p, K) {
    var o = { K: K, delta: SH.delta, tolP: C.CPU.tolP };
    if (mode !== "param") return W.fate(C, k, n, x, p, o);
    var w = W.walk(k, n, x, p, { tol: 1e-9, max: 6000 }); if (!w.ok) return { kind: "degenerate", k: 0 };
    return W.fate(C, k, n, w.x, [-w.x[0], -w.x[1]], o);
  }
  function dot(ctx, p, fill) { ctx.fillStyle = fill; ctx.strokeStyle = "#141414"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(p[0], p[1], 5, 0, 7); ctx.fill(); ctx.stroke(); }
  function text(ctx, s, p, fill) { ctx.font = "600 12px system-ui, sans-serif"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(0,0,0,.85)"; ctx.strokeText(s, p[0] + 8, p[1]); ctx.fillStyle = fill; ctx.fillText(s, p[0] + 8, p[1]); }
  Pane.prototype.overlay = function () {
    var sz = this.size(), N = Math.round(sz.css * sz.dpr), ov = this.over, ctx = ov.getContext("2d"), self = this;
    if (ov.width !== N) ov.width = ov.height = N;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, N, N); ctx.setTransform(sz.dpr, 0, 0, sz.dpr, 0, 0);
    if (this.mode === "param") {
      if (!st.sel) return; var q = this.toPix(st.sel);
      [["rgba(0,0,0,.75)", 3.5], ["#fff", 1.5]].forEach(function (s) { ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.beginPath(); ctx.moveTo(q[0] - 8, q[1]); ctx.lineTo(q[0] + 8, q[1]); ctx.moveTo(q[0], q[1] - 8); ctx.lineTo(q[0], q[1] + 8); ctx.stroke(); });
      return;
    }
    var x = st.x, a = [x[0], x[1]];
    if (st.show.orbit) {
      ctx.strokeStyle = "rgba(255,230,80,.75)"; ctx.lineWidth = 1; ctx.beginPath();
      var o = W.orbit(x, [-a[0], -a[1]], 60).filter(function (z) { return C.cabs(z) < 1e3; }).map(function (z) { return self.toPix(z); });
      o.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.fillStyle = "#ffe650"; o.forEach(function (p) { ctx.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3); });
    }
    if (st.show.markers) W.orbit(x, a, st.k + st.n - 1).forEach(function (z, i) {
      var p = self.toPix(z); dot(ctx, p, i >= st.k ? "#fff" : "#b0b0b0"); if (st.show.labels) text(ctx, i === 0 ? "a" : "f" + (i > 1 ? ["", "", "²", "³", "⁴", "⁵"][i] : "") + "(a)", p, "#fff"); });
    var w = this.toPix([-a[0], -a[1]]); dot(ctx, w, "#ffe650"); if (st.show.labels) text(ctx, "−a", w, "#ffe650");
  };
  function walkCentre(d) {                     // move the centre by d in t; the selected map keeps its place in the picture
    var w = W.walk(st.k, st.n, st.c, d, { tol: 1e-12 }); if (!w.ok) return false;
    W.project(st.k, st.n, w.x, 2); st.c = w.x; st.off = [st.off[0] + d[0], st.off[1] + d[1]];
    if (st.sel) { st.sel = [st.sel[0] - d[0], st.sel[1] - d[1]]; } return true;
  }
  function checkSel() {                        // is the selected map still the one the straight segment from the centre gives?
    if (!st.sel) return; var w = W.walk(st.k, st.n, st.c, st.sel, { tol: 1e-9, max: 1500 });
    if (!w.ok || Math.hypot(w.x[0] - st.x[0], w.x[1] - st.x[1], w.x[2] - st.x[2], w.x[3] - st.x[3]) > 1e-4 * (1 + Math.hypot.apply(null, st.x))) st.sel = null;
  }
  function select(d) {
    var w = W.walk(st.k, st.n, st.c, d, { tol: 1e-12 }); if (!w.ok) return; W.project(st.k, st.n, w.x, 2);
    st.sel = d; st.x = w.x; st.dv = fitDyn(w.x); right.request(); left.overlay(); info(); hash();
  }
  function settle() { checkSel(); left.overlay(); info(); hash(); }
  Pane.prototype.bind = function () {
    var self = this, el = this.over, drag = null, off = function (e) { var r = el.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    el.addEventListener("pointerdown", function (e) { if (e.button !== 0) return; drag = { s: off(e), l: off(e) }; try { el.setPointerCapture(e.pointerId); } catch (x) { /* no capture */ } });
    el.addEventListener("pointermove", function (e) {
      var p = off(e); if (!drag) { self.hover(p); return; }
      if (Math.abs(p[0] - drag.s[0]) + Math.abs(p[1] - drag.s[1]) > 4) drag.m = true;
      if (!drag.m) return; var k = 2 * self.view().r / self.size().css, d = [-(p[0] - drag.l[0]) * k, (p[1] - drag.l[1]) * k];
      if (self.mode === "param") { if (walkCentre(d)) drag.l = p; } else { st.dv = { cx: st.dv.cx + d[0], cy: st.dv.cy + d[1], r: st.dv.r }; drag.l = p; } self.moved();
    });
    var end = function (e) { if (!drag) return; var d = drag; drag = null; if (d.m) { if (self.mode === "param") settle(); } else if (self.mode === "param" && e.type === "pointerup") select(self.toPlane(d.s)); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
    el.addEventListener("pointerleave", function () { $(self.key + "-cursor").textContent = " "; });
    el.addEventListener("dblclick", function (e) { e.preventDefault(); var p = self.toPlane(off(e)); if (self.mode === "param") { if (walkCentre(p)) settle(); } else st.dv = { cx: p[0], cy: p[1], r: st.dv.r }; self.request(); });
    el.addEventListener("wheel", function (e) {
      e.preventDefault(); var z = self.toPlane(off(e)), v = self.view(), dY = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1); self.zoom(Math.exp(0.0015 * dY), z);
    }, { passive: false });
  };
  Pane.prototype.zoom = function (s, z) {
    var v = this.view(), self = this;
    if (this.mode === "param") {
      var lo = 2e-4 / speed(st.c), hi = 1e3, r = Math.min(Math.max(st.r * s, Math.min(lo, st.r)), hi); s = r / st.r;
      if (s !== 1 && walkCentre([z[0] * (1 - s), z[1] * (1 - s)])) st.r = r;
      $("p-limit").hidden = !(r <= lo * 1.001); clearTimeout(this.zt); this.zt = setTimeout(function () { settle(); self.hoverLast = null; }, 200);
    } else { var q = Math.min(Math.max(v.r * s, 2e-5), 1e3); s = q / v.r; st.dv = { cx: z[0] + (v.cx - z[0]) * s, cy: z[1] + (v.cy - z[1]) * s, r: q }; }
    this.moved();
  };
  function words(f) {
    if (f.kind === "cycle") return f.cyc === 0 ? "escapes (blue)" : C.PALETTE_NAMES[f.entry % 9] + ": falls into the cycle of a, at step " + f.k;
    if (f.kind === "other") return "attracted to another cycle, period " + f.period;
    return f.kind === "degenerate" ? "not reached from the centre along a straight segment" : "undecided";
  }
  Pane.prototype.hover = function (p) {
    var z = this.toPlane(p); $(this.key + "-cursor").textContent = (this.mode === "param" ? "t = " + cx([z[0] + st.off[0], z[1] + st.off[1]], 5) + " · −a " : "z = " + cx(z, 5) + " · ") + words(pixFate(this.mode, st.k, st.n, this.base(), z, st.K[this.key]));
  };

  /* ---------- page ---------- */
  var left, right;
  function note(s) { var e = $("errbox"); e.hidden = false; if (e.textContent.indexOf(s) < 0) e.textContent += (e.textContent ? " " : "") + s; }
  var KIND = { D: "−a is fixed", J: "f(−a) = a", U: "a = 0: z³ + v" };
  function startName(s) { return s.c === "U" ? "z³ + v, v = " + cx([s.x[2], s.x[3]], 4) : KIND[s.c] + ", a = " + cx([s.x[0], s.x[1]], 4); }
  function fillStarts() {
    var c = cellOf(st.k, st.n), h = "", last = ""; c.starts.forEach(function (s, i) { if (s.c !== last) { h += (last ? "</optgroup>" : "") + '<optgroup label="' + KIND[s.c] + '">'; last = s.c; } h += '<option value="' + i + '">' + startName(s) + "</option>"; });
    $("startsel").innerHTML = h + "</optgroup>";
  }
  function go(k, n, i) {
    st.k = k; st.n = n; var c = cellOf(k, n); i = i === undefined ? c.first || 0 : i; st.start = i; var s = c.starts[i];
    st.c = s.x.slice(); W.project(k, n, st.c, 2); st.off = [0, 0]; st.r = s.r; st.x = st.c.slice(); st.sel = [0, 0]; st.dv = fitDyn(st.x);
    $("clsel").value = k + "," + n; fillStarts(); $("startsel").value = String(i); $("p-limit").hidden = true; refresh(); runCheck();
  }
  function refresh() { left.request(); right.request(); info(); hash(); }
  function hash() {
    var p = function (a) { return a.map(function (u) { return String(+u.toPrecision(16)); }).join(","); };
    var h = "#" + st.k + "," + st.n + "/c=" + p(st.c) + "/r=" + (+st.r.toPrecision(5)) + "/o=" + p(st.off.map(function (u) { return +u.toPrecision(8); })) + (st.sel ? "/s=" + p(st.sel.map(function (u) { return +u.toPrecision(12); })) : "");
    try { history.replaceState(null, "", h); st.myHash = h; } catch (e) { /* file: */ }
  }
  function fromHash() {
    var h = decodeURIComponent((location.hash || "").slice(1)).split("/"), m = /^(\d),(\d)$/.exec(h[0] || ""), g = {}; if (!m || !cellOf(+m[1], +m[2])) return false;
    h.slice(1).forEach(function (s) { var i = s.indexOf("="); g[s.slice(0, i)] = s.slice(i + 1).split(",").map(Number); });
    go(+m[1], +m[2], g.i && cellOf(+m[1], +m[2]).starts[g.i[0]] ? g.i[0] : undefined);
    if (g.c && g.c.length === 4 && g.c.every(isFinite) && g.r && g.r[0] > 0) {
      var x = g.c.slice(), t; if (W.project(st.k, st.n, x, 4)) t = W.orbitType(x, st.k + st.n, 1e-8);
      if (t && t.k === st.k && t.n === st.n) { st.c = x; st.x = x.slice(); st.r = g.r[0]; st.off = g.o && g.o.length === 2 && g.o.every(isFinite) ? g.o : [0, 0]; st.sel = [0, 0]; st.dv = fitDyn(x); if (g.s && g.s.length === 2 && g.s.every(isFinite)) select(g.s); refresh(); }
      else note("The address names a map that is not on this curve; showing the first starting point.");
    }
    return true;
  }
  function info() {
    var x = st.x, a = [x[0], x[1]], v = [x[2], x[3]], A = C.cmul(a, a), o = W.orbit(x, a, st.k + st.n), f = W.fate(C, st.k, st.n, x, [-a[0], -a[1]], C.CPU), h = "";
    var B = C.cabs(a) > 1e-12 ? C.cadd(C.cdiv(v, a), C.cscale(A, 2)) : null;
    h += "<h3>Selected map</h3><p class=\"m wrap\">f(z) = z³ − 3a²z + 2a³ + v</p><table class=\"kv\"><tr><th>a</th><td>" + cx(a, 10) + "</td></tr><tr><th>v = f(a)</th><td>" + cx(v, 10) + "</td></tr>";
    h += "<tr><th>A = a²</th><td>" + cx(A, 8) + "</td></tr><tr><th>B = v/a + 2a²</th><td>" + (B ? cx(B, 8) : "∞ (a = 0: the two finite critical points collide)") + "</td></tr>";
    h += "<tr><th>free critical point −a</th><td>" + words(f) + "</td></tr></table><p class=\"small\">Orbit of a: " + o.slice(0, st.k + st.n).map(function (z) { return cx(z, 4); }).join(" → ") + " → " + (st.k === 0 ? "a" : st.k === 1 ? "f(a)" : "f<sup>" + st.k + "</sup>(a)") + "</p>";
    if (!st.sel) h += '<p class="small">The cross is hidden: after the last move the straight segment from the centre no longer leads to this map.</p>';
    $("info").innerHTML = h;
    var D = window.POLY3_ATLAS, c = D && D.cells.filter(function (q) { return q.k === st.k && q.n === st.n; })[0], gx = c && c.values.genusX;
    $("facts").innerHTML = "<h3>" + cname(st.k, st.n).replace(/_(\{[^}]*\}|\d)/, function (_, s) { return "<sub>" + s.replace(/[{}]/g, "") + "</sub>"; }) + "</h3><p>Marked critical point a: preperiod " + st.k + ", period " + st.n + "." +
      (gx && gx.status === "ok" ? " Genus of X(" + st.k + "," + st.n + "): " + gx.v + " (" + (D.tiers[gx.tier] && (D.tiers[gx.tier].label || D.tiers[gx.tier].name) || "tier " + gx.tier) + ")." : "") + ' <a href="poly3.html#cell-' + st.k + "-" + st.n + '">All numbers for this curve</a></p>';
  }
  /* the graphics card (single precision) against double precision on 48 x 48 cells: fate codes */
  /* the same cells: is the point of the curve the same? (|a| below 16; resolution of the read-out 32/255/255 = 5e-4) */
  function comparePos(k, n, x, r) {
    if (!left.ren.ok || !left.ren.use(k, n)) return null;
    var N = CHECK_N, d = 2 * r / N, px = left.ren.readFlat(x, N, -r, -r, d, 50, 2), o = { same: 0, other: 0, gpuFail: 0, cpuFail: 0, bad: [] };
    for (var i = 0; i < N * N; i++) {
      var p = [-r + (i % N + 0.5) * d, -r + (Math.floor(i / N) + 0.5) * d], w = W.walk(k, n, x, p, { tol: 1e-10, max: 20000 }), g = [0, 2].map(function (j) { return ((px[4 * i + j] + px[4 * i + j + 1] / 255) / 255 - 0.5) * 32; });
      if (px[4 * i] + px[4 * i + 1] + px[4 * i + 2] + px[4 * i + 3] === 0) { o.gpuFail++; if (!w.ok) o.cpuFail++; continue; } if (!w.ok) { o.cpuFail++; continue; }
      var e = Math.hypot(g[0] - w.x[0], g[1] - w.x[1]) / (1 + Math.hypot(w.x[0], w.x[1])); if (e < 4e-3) o.same++; else { o.other++; o.bad.push([+e.toPrecision(2), +w.amax.toFixed(1)]); }
    } return o;
  }
  function compare(k, n, x, r, K) {
    if (!left.ren.ok || !left.ren.use(k, n)) return null;
    var N = CHECK_N, d = 2 * r / N, px = left.ren.readFlat(x, N, -r, -r, d, K), eq = 0, fail = 0, bad = [];
    for (var i = 0; i < N * N; i++) { var p = [-r + (i % N + 0.5) * d, -r + (Math.floor(i / N) + 0.5) * d], c = C.fateCode(pixFate("param", k, n, x, p, K)), g = px[4 * i]; if (g === c) eq++; else bad.push([g, c]); if (c === 1) fail++; }
    return { equal: eq, of: N * N, failed: fail, bad: bad };
  }
  function runCheck() {
    clearTimeout(st.ct); $("selfcheck").textContent = "self-check: running.";
    st.ct = setTimeout(function () { var q = compare(st.k, st.n, st.c, st.r, st.K.p); $("selfcheck").textContent = q ? "self-check of this starting picture: the graphics card and double precision agree on " + q.equal + " of " + q.of + " points." : "self-check: no WebGL."; left.request(); }, 900);
  }
  function init() {
    var h = ""; ST.forEach(function (c) { h += '<option value="' + c.k + "," + c.n + '">' + (c.k === 0 ? "Per " + c.n : "PrePer " + c.k + "," + c.n) + "  (k = " + c.k + ", n = " + c.n + ")</option>"; }); $("clsel").innerHTML = h;
    left = new Pane("p", "param"); right = new Pane("d", "dyn");
    $("clsel").addEventListener("change", function () { var p = this.value.split(",").map(Number); go(p[0], p[1]); });
    $("startsel").addEventListener("change", function () { go(st.k, st.n, +this.value); });
    var step = function (d) { var i = ST.indexOf(cellOf(st.k, st.n)) + d; i = (i + ST.length) % ST.length; go(ST[i].k, ST[i].n); };
    $("prevcls").onclick = function () { step(-1); }; $("nextcls").onclick = function () { step(1); }; $("reset").onclick = function () { go(st.k, st.n, st.start); };
    $("centre").onclick = function () { if (st.sel && walkCentre(st.sel)) { st.sel = [0, 0]; refresh(); } else if (!st.sel) { st.c = st.x.slice(); st.sel = [0, 0]; refresh(); } };
    $("swap").onclick = function () { st.c = st.c.map(function (u) { return -u; }); st.x = st.x.map(function (u) { return -u; }); if (st.sel) { var w = W.walk(st.k, st.n, st.c, st.sel, {}); if (!w.ok || Math.hypot(w.x[0] - st.x[0], w.x[1] - st.x[1]) > 1e-6) st.sel = null; } refresh(); };
    $("fit").onclick = function () { st.dv = fitDyn(st.x); right.request(); };
    [["zin", left, 0.5], ["zout", left, 2], ["dzin", right, 0.5], ["dzout", right, 2]].forEach(function (q) { $(q[0]).onclick = function () { var v = q[1].view(); q[1].zoom(q[2], [v.cx, v.cy]); }; });
    ["markers", "labels", "orbit", "bands", "percol"].forEach(function (id) { var key = id === "percol" ? "perCol" : id, e = $("t-" + id); e.checked = st.show[key]; e.addEventListener("change", function () { st.show[key] = e.checked; left.request(); right.request(); }); });
    ["p", "d"].forEach(function (k) { var e = $(k + "-iter"), v = $(k + "-iter-v"); e.min = C.ITER.min; e.max = C.ITER.max; e.step = C.ITER.step; e.value = st.K[k]; v.textContent = st.K[k]; e.addEventListener("input", function () { st.K[k] = +e.value; v.textContent = e.value; (k === "p" ? left : right).moved(); }); });
    document.addEventListener("keydown", function (e) { if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; var m = { k: "markers", l: "labels", o: "orbit", w: "bands", p: "percol" }[e.key]; if (m) { $("t-" + m).click(); } });
    window.addEventListener("hashchange", function () { if (location.hash !== st.myHash) fromHash(); });
    if (!fromHash()) go(0, 4);
  }
  window.WalkView = { fragSource: fragSource, comparePos: comparePos, compare: function (k, n, x, r, K) { return compare(k, n, x, r, K || SH.Kparam); }, state: st, go: go,
    /* contact sheet (for choosing starting points): draws the starting picture into a 2-D context */
    thumb: function (ctx, X, Y, S, k, n, x, r) { var c = left.canvas; if (!left.ren.use(k, n)) return; c.width = c.height = S; left.ren.draw(x, S, S, -r, -r, 2 * r / S, { K: 600, bands: true, perCol: true }); ctx.drawImage(c, X, Y); } };
  init();
})();
