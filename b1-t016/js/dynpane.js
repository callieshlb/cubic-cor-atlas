/* Dynamical-plane pane of the hyperbolic page builder: edited copy of site/x31/js/dynpane.js (itself from the atlas curve viewer site/js/cubic_view.js). Any cubic map, fed as
 * {coefs: 8 complex (N0..N3, D0..D3), pts: homogeneous marked points then the free critical point}; the rule is js/cubic_core.js through CORE. The shading of unmarked cycles by phase, the Julia-set
 * overlay and the escape radius of the original are left out. API: window.HypDyn.init(), .setMap(), .hold(), .state(), .grid(n), .fit(); test hooks window.__x04dyn(), window.__x04dynGrid(n). */
(function () {
  "use strict";
  var C = window.CubicCore, X = window.CORE, FREE = X.M;
  var $ = function (id) { return document.getElementById(id); };
  var MEMBER = X.MEMBER, CLS = X.CLS;
  var KMAX = C.ITER.max, CHECK_N = 48, CPU_RES = 160;
  var KDYN = 500;                               // the atlas VIEW.Kdyn (site/js/cubic_core.js), rat2 l.143
  var TOLP = C.SHADER.tolP, TOLP_CPU = C.CPU.tolP;   // pictures 1e-5 (rat2); click / hover read-out 1e-7 (CubicCore CPU)
  var UPP = [1e-7, 10], WHEEL = { k: 0.0015, lines: 33, pages: 400 }, ZKEY = 1.6;
  var NAMES = X.D.names;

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

  /* ---------- shader generation (cubic_view.js fragSource, dyn branch; structure constants from curve_core.js) ---------- */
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
  /* ---------- second period test: 200 more steps in double-single arithmetic (df64.js), only for points of period 2 and up and for undecided ones that nearly return ---------- */
  var RULE3 = "// one step of the map with its derivative in the unitary charts: V + t (-conj y : conj x) -> W + D t (-conj W2 : conj W1)\nvec4 cj64(vec4 a) { return vec4(a.xy, -a.zw); }\nvec4 sc3(vec4 a, vec2 q) { return vec4(df64_mul(a.xy, q), df64_mul(a.zw, q)); }\nvec4 t3(vec4 a) { return df64_cadd(a, 2.0*a); }\nbool stepD(inout vec4 x, inout vec4 y, inout vec4 D) {          // the operations of the written-out form, in loops: much less code to build\n  vec4 g[3], m[4], f[6], t[2], r[4]; g[0] = df64_cmul(x, x); g[1] = df64_cmul(x, y); g[2] = df64_cmul(y, y); t[0] = -cj64(y); t[1] = cj64(x);\n  for (int j = 0; j < 4; j++) m[j] = df64_cmul(g[j == 0 ? 2 : j == 1 ? 1 : 0], j == 3 ? x : y);\n  f[0] = g[2]; f[1] = 2.0*g[1]; f[2] = t3(g[0]); f[3] = t3(g[2]); f[4] = f[1]; f[5] = g[0];\n  for (int o = 0; o < 2; o++) { vec4 s = vec4(0.0), h = vec4(0.0), q[4];\n    for (int j = 0; j < 4; j++) q[j] = df64_cmul(o == 0 ? C8N(j) : C8D(j), m[j]);\n    r[o] = df64_cadd(df64_cadd(q[0], q[1]), df64_cadd(q[2], q[3]));\n    for (int i = 0; i < 2; i++) { vec4 z = vec4(0.0);\n      for (int j = 0; j < 3; j++) { int c = j + 1 - i; vec4 a = df64_cmul(o == 0 ? C8N(c) : C8D(c), f[3*i + j]); if (j == 0) z = a; else z = df64_cadd(z, a); }\n      z = df64_cmul(z, t[i]); if (i == 0) h = z; else h = df64_cadd(h, z); }\n    r[2 + o] = h; }\n  float l = length(vec4(r[0].xz, r[1].xz)); if (!(l > 1e-15)) return false; vec2 u = vec2(1.0/l, 0.0); for (int j = 0; j < 4; j++) r[j] = sc3(r[j], u);\n  vec2 q = df64_div(vec2(1.0, 0.0), df64_sqrt(df64_add(df64_cabs2(r[0]), df64_cabs2(r[1])))); x = sc3(r[0], q); y = sc3(r[1], q);\n  D = df64_cmul(D, sc3(df64_csub(df64_cmul(x, r[3]), df64_cmul(y, r[2])), q)); return true; }\nbool uni3(inout vec4 x, inout vec4 y) { vec2 q = df64_div(vec2(1.0, 0.0), df64_sqrt(df64_add(df64_cabs2(x), df64_cabs2(y)))); x = sc3(x, q); y = sc3(y, q); return true; }\nbool below1(vec4 D) { vec2 e = df64_sub(df64_cabs2(D), vec2(1.0, 0.0)); return e.x < 0.0 || (e.x == 0.0 && e.y < 0.0); }\nfloat dist5(vec4 x, vec4 y, vec4 v, vec4 w) { return length(df64_csub(df64_cmul(x, w), df64_cmul(y, v)).xz); }\n// period of the attracting cycle that Newton for f^p finds within reach of X : Y, 0 if none; x : y is a point of it\nint core6(vec4 X, vec4 Y, int p, float reach, out vec4 x, out vec4 y) {\n  uni3(X, Y); x = X; y = Y; vec4 v, w, D, bb = vec4(0.0); float far = 0.0, last = 1.0; bool ok = false;\n  for (int k = 0; k <= 13; k++) {          // Newton steps; after success one more round for the smallest divisor (one copy of the map step for both)\n    v = x; w = y; D = vec4(1.0, 0.0, 0.0, 0.0); vec4 f;\n    for (int i = 1; i <= p; i++) { if (!stepD(v, w, D)) return 0; if (i < p && !(ok && p % i == 0 && dist5(x, y, v, w) < 1e-7)) continue;\n      f = df64_cadd(df64_cmul(cj64(x), v), df64_cmul(cj64(y), w)); if (ok) { if (i == p && !(dist5(x, y, v, w) < 1e-7)) return 0; return length(df64_cdiv(D, df64_cmul(f, f)).xz) < 1.0 - 1e-4 ? i : 0; } }\n    if (!(length(f.xz) > 1e-3)) return 0;\n    vec4 a = df64_cdiv(df64_csub(df64_cmul(x, w), df64_cmul(y, v)), f), b = df64_cdiv(D, df64_cmul(f, f));\n    vec4 e = df64_csub(vec4(1.0, 0.0, 0.0, 0.0), b); float L = length(e.xz); if (!(L > 1e-12)) return 0;\n    float bend = k > 0 ? length(df64_csub(b, bb).xz)/max(last, 1e-20) : 0.0, h = length(a.xz)/L; bb = b;          // bend: how fast the multiplier changes; h: distance to the cycle\n    if (length(a.xz) < 1e-9 && last < 1e-8 && bend*h/L < 0.125 && length(b.xz) + 4.0*bend*h < 1.0 - 1e-4) { ok = true; continue; } if (k >= 12) return 0;\n    vec4 s = df64_cdiv(a, e); last = length(s.xz); far += last; if (!(far < reach)) return 0;\n    vec4 x1 = df64_csub(x, df64_cmul(s, cj64(y))); y = df64_cadd(y, df64_cmul(s, cj64(x))); x = x1; uni3(x, y);\n  }\n  return 0; }\n// the same for a return at p of the orbit\nint cycle3(vec4 X, vec4 Y, int p) { vec4 x, y; return core6(X, Y, p, 0.1, x, y); }";
  function second() {
    return DF64.GLSL + [
      "uniform vec2 uAl[4]; uniform vec2 uBl[4];",
      "vec4 cd(vec2 hi, vec2 lo) { return vec4(hi.x, lo.x, hi.y, lo.y); }",
      "#define C8N(i) cd(uA[i], uAl[i])\n#define C8D(i) cd(uB[i], uBl[i])\n" + RULE3,
      "bool stepd(inout vec4 X, inout vec4 Y) {",
      "  vec4 XX = df64_cmul(X, X), YY = df64_cmul(Y, Y), m0 = df64_cmul(YY, Y), m1 = df64_cmul(X, YY), m2 = df64_cmul(XX, Y), m3 = df64_cmul(XX, X);",
      "  vec4 n = df64_cadd(df64_cadd(df64_cmul(cd(uA[0], uAl[0]), m0), df64_cmul(cd(uA[1], uAl[1]), m1)), df64_cadd(df64_cmul(cd(uA[2], uAl[2]), m2), df64_cmul(cd(uA[3], uAl[3]), m3)));",
      "  vec4 d = df64_cadd(df64_cadd(df64_cmul(cd(uB[0], uBl[0]), m0), df64_cmul(cd(uB[1], uBl[1]), m1)), df64_cadd(df64_cmul(cd(uB[2], uBl[2]), m2), df64_cmul(cd(uB[3], uBl[3]), m3)));",
      "  float r = length(vec4(n.x, n.z, d.x, d.z)); if (!(r > 1e-30)) return false; vec2 q = vec2(1.0 / r, 0.0);",
      "  X = vec4(df64_mul(n.xy, q), df64_mul(n.zw, q)); Y = vec4(df64_mul(d.xy, q), df64_mul(d.zw, q)); return true;",
      "}",
      "void second(vec4 Z, inout float kind, inout float per) {",
      "  vec4 X = vec4(Z.x, 0.0, Z.y, 0.0), Y = vec4(Z.z, 0.0, Z.w, 0.0); int n = kind > 1.5 && per < 1.5 ? 0 : 200; kind = 0.0; per = 0.0;",
      "  for (int k = 0; k < n; k++) if (!stepd(X, Y)) { kind = 1.0; return; }",
      "  vec4 V = X, W = Y;",
      "  for (int p = 1; p <= " + C.PERIOD_MAX + "; p++) {",
      "    if (!stepd(V, W)) { kind = 1.0; return; }",
      "    vec4 e = df64_csub(df64_cmul(X, W), df64_cmul(Y, V)); if (length(e.xz) < uTolP) { int pc = cycle3(X, Y, p); if (pc > 0) { kind = 2.0; per = float(pc); return; } }",
      "  }",
      "}"].join("\n");
  }
  /* the pixel once more, unrounded map, two-number arithmetic: captured only inside the capture disc of a cycle point */
  function capture64(pts) {
    var L = ["uniform vec4 uPh[" + Math.max(pts.length, 1) + "]; uniform vec4 uPl[" + Math.max(pts.length, 1) + "];",
      "float far64(vec4 X, vec4 Y, vec4 h, vec4 l) { vec4 e = df64_csub(df64_cmul(X, cd(h.zw, l.zw)), df64_cmul(Y, cd(h.xy, l.xy))); return length(e.xz); }",
      "void capture64(inout vec4 Z, inout float kind, inout float kk, inout float ts, inout float ent) {",
      "  vec4 X = vec4(Z.x, 0.0, Z.y, 0.0), Y = vec4(Z.z, 0.0, Z.w, 0.0); kind = 0.0; kk = uK;",
      "  for (int k = 0; k <= " + KMAX + "; k++) { float kf = float(k), d; if (kf > uK) break;"];
    pts.forEach(function (p, j) {
      var ph = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" + glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    d = far64(X, Y, uPh[" + j + "], uPl[" + j + "]); if (uRa[" + j + "] > 1e-11 && d < uTh[" + j + "] && d < uRa[" + j + "]) { kind = 3.0; kk = kf; ent = " + glslFloat(p.base) + " + " + ph + "; ts = kf - log2(max(1.0, log(max(d, 1e-30)) / log(uTh[" + j + "]))); return; }");
    });
    L.push("    if (kf < uK && !stepd(X, Y)) { kind = 1.0; kk = kf + 1.0; return; }", "  }", "  Z = vec4(X.x, X.z, Y.x, Y.z);", "}");
    L.push("float toW(vec4 Z) { float d = 9.0; for (int j = 0; j < 24; j++) if (float(j) < uWn) d = min(d, chord(Z, uW[j])); return d; }",          // does the pixel end in the cycle of the free critical point?
      "void ends64(vec4 Z, inout float kind, inout float per) {",
      "  if (kind > 0.5 || uWn < 0.5) return; vec4 X = vec4(Z.x, 0.0, Z.y, 0.0), Y = vec4(Z.z, 0.0, Z.w, 0.0); float a = 0.5, d = 0.0; bool in0 = true; int n = int(uWn + 0.5), m = n * ((19 + n) / n);",
      "  for (int k = 0; k <= 400; k++) { if (k >= 200) { d = toW(vec4(X.x, X.z, Y.x, Y.z)); if (!(d < 0.5)) in0 = false; if ((k - 200) % m == 0) { if (!(d < a + 1e-6)) in0 = false; a = d; } if (!in0) return; } if (k < 400 && !stepd(X, Y)) { kind = 1.0; return; } }",
      "  kind = 2.0; per = uWn;", "}");
    return L.join("\n");
  }
  function fragSource(prec, two) {
    var pts = C.cycleStructure(MEMBER, CLS), nPts = pts.length, L = [];
    if (two) L.push("#version 300 es\nprecision highp float; precision highp int; out vec4 oCol;\n#define gl_FragColor oCol");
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
    L.push("uniform vec2 uA[4]; uniform vec2 uB[4]; uniform vec2 uSa; uniform vec2 uSb;");
    L.push("uniform vec4 uP[" + Math.max(nPts, 1) + "]; uniform float uTh[" + Math.max(nPts, 1) + "]; uniform float uRa[" + Math.max(nPts, 1) + "];");
    L.push("uniform float uHard; uniform vec4 uW[24]; uniform float uWn;");
    if (two) { L.push(second()); L.push(capture64(pts)); }
    L.push("void main() {");
    L.push("  vec2 a0 = uA[0], a1 = uA[1], a2 = uA[2], a3 = uA[3], b0 = uB[0], b1 = uB[1], b2 = uB[2], b3 = uB[3];");
    L.push("  vec2 z = uView.xy + gl_FragCoord.xy * uView.zw; float okZ;");
    L.push("  vec4 Z = nrm(vec4(cm(uSa, z) - vec2(uSb.x, -uSb.y), cm(uSb, z) + vec2(uSa.x, -uSa.y)), okZ);");
    pts.forEach(function (p, j) { L.push("  vec4 P" + j + " = uP[" + j + "]; float th" + j + " = uTh[" + j + "];"); });
    L.push("  float kind = 0.0, kk = 0.0, ts = 0.0, ent = 0.0, per = 0.0, tconv = -1.0, okS = 1.0;");
    L.push("  bool done = false;");
    L.push("  if (okZ < 0.5) { kind = 1.0; done = true; }");
    L.push("  bool hard = false;");
    L.push("  vec4 Zp = Z, pP = vec4(0.0); float pk = -1.0, pth = 0.0, pra = 0.0, pn = 1.0;");          // contact waiting to be confirmed (js/cubic_core.js)
    L.push("  if (uHard > 1.5) { hard = true; done = true; kk = uK; } else if (uHard > 0.5 && !done) { hard = true;" + (two ? " capture64(Z, kind, kk, ts, ent); done = kind > 0.5; if (!done) { float pf = uWn; second(Z, kind, per); if (kind > 1.5 && per != pf) { kind = 0.0; per = 0.0; } if (kind < 0.5) ends64(Z, kind, per); done = true; }" : " done = true; kk = uK;") + " }");
    L.push("  for (int k = 0; k <= " + (KMAX + 8 * pts.reduce(function (m, p) { return Math.max(m, p.n); }, 1)) + "; k++) {");
    L.push("    if (done) break;");
    L.push("    float kf = float(k);");
    L.push("    if (kf > uK && (pk < 0.0 || kf > uK + 8.0 * pn + 0.5)) break;");
    L.push("    if (pk >= 0.0 && abs(fract((kf - pk) / pn + 0.5) - 0.5) * pn < 0.25) { float dp = chord(Z, pP);" +
      " if (!(dp < pth)) pk = -1.0; else if (dp < pra) { done = true; kind = 3.0; kk = pk; } }");
    L.push("    bool tst = !done && kf <= uK;");
    pts.forEach(function (p, j) {
      var phase = p.n === 1 ? "0.0" : "(" + glslFloat(p.pos - 1) + " - kf) - " + glslFloat(p.n) + " * floor(((" +
        glslFloat(p.pos - 1) + " - kf) + 0.5) / " + glslFloat(p.n) + ")";
      L.push("    if (tst && pk < 0.0 && th" + j + " > 0.0) { float dj = chord(Z, P" + j + "); if (dj < th" + j + ") { pk = kf; pP = P" + j + "; pth = th" + j + "; pra = uRa[" + j + "]; pn = " + glslFloat(p.n) + "; if (dj < pra) { done = true; kind = 3.0; kk = kf; }" +
        " ent = " + glslFloat(p.base) + " + " + phase + "; ts = kf - log2(max(1.0, log(max(dj, 1e-30)) / log(th" + j + "))); } }");
    });
    L.push("    if (done) break;");
    L.push("    if (k >= 2) { float dc = chord(Z, Zp); if (tconv < 0.0 && dc < " + glslFloat(C.TCONV.inside) + ") tconv = kf - 1.0;" +
      " if (tconv >= 0.0 && dc > " + glslFloat(C.TCONV.outside) + ") tconv = -1.0; }");
    L.push("    if (kf < uK || pk >= 0.0) { Zp = Z; Z = stepf(Z, a0, a1, a2, a3, b0, b1, b2, b3, okS); if (okS < 0.5) { done = true; kind = 1.0; kk = kf + 1.0; } }");
    L.push("  }");
    L.push("  if (!done) kk = uK;");
    L.push("  if (!done && pk < 0.0) {");          // a contact that never left without confirmation: undecided
    L.push("    vec4 W = Z; float dm = 2.0;");
    L.push("    for (int p = 1; p <= " + C.PERIOD_MAX + "; p++) {");
    L.push("      W = stepf(W, a0, a1, a2, a3, b0, b1, b2, b3, okS);");
    L.push("      if (okS < 0.5) { kind = 1.0; break; }");
    L.push("      float dw = chord(Z, W); dm = min(dm, dw); if (dw < uTolP) { kind = 2.0; per = float(p); break; }");
    L.push("    }");
    if (two) L.push("    if (kind > 1.5 || (kind < 0.5 && dm < 0.001)) second(Z, kind, per);");
    L.push("  }");
    L.push("  if (uFlat > 0.5) {");
    L.push("    float code = kind > 2.5 ? 32.0 + ent : kind > 1.5 ? 1.0 + per : kind > 0.5 ? 1.0 : 0.0;");
    L.push("    gl_FragColor = vec4(code / 255.0, min(kk, 255.0) / 255.0, 0.0, 1.0); return;");
    L.push("  }");
    L.push("  vec3 col = " + vec3c(C.UNDECIDED) + " / 255.0;");
    L.push("  if (kind > 0.5 && kind < 1.5) col = " + vec3c(C.DEGENERATE) + " / 255.0;");
    L.push("  if (kind > 1.5 && kind < 2.5) col = per < 1.5 ? greyT(" + glslFloat(C.GREY_FIXED) + ", max(tconv, 0.0)) : greyT(" + glslFloat(C.GREY_OTHER) + ", uK);");
    L.push("  if (kind > 2.5 && kind < 3.5) col = shadeT(pal(ent), max(ts, 0.0));");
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
    var self0 = this, link = function (two) {          // two: with the second period test (WebGL2); without it if the card refuses that
      var vs = self0.compile(gl.VERTEX_SHADER, two ? "#version 300 es\n" + VS.replace("attribute", "in") : VS), fs = vs && self0.compile(gl.FRAGMENT_SHADER, fragSource(self0.prec, two));
      if (!fs) return null;
      var q = gl.createProgram();
      gl.attachShader(q, vs); gl.attachShader(q, fs);
      gl.bindAttribLocation(q, 0, "aPos");
      gl.linkProgram(q); return q;
    };
    var p = ver === 2 ? link(true) : null;
    this.second = !!p && !!gl.getProgramParameter(p, gl.LINK_STATUS);
    if (this.second) this.error = null; else { this.error = null; p = link(false); }
    if (!p) return;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { this.error = "shader link error: " + gl.getProgramInfoLog(p); return; }
    this.prog = p; this.loc = {};
    var self = this;
    ["uView", "uK", "uTolP", "uBands", "uFlat", "uA", "uB", "uP", "uTh", "uRa", "uPh", "uPl", "uHard", "uW", "uWn", "uSa", "uSb", "uAl", "uBl"].forEach(function (n) {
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
    if (this.loc.uAl) { var lo = function (i) { var a = new Float32Array(8); for (var k = 0; k < 4; k++) for (var j = 0; j < 2; j++) a[2 * k + j] = pre.full.coefs[i + k][j] - Math.fround(pre.full.coefs[i + k][j]); return a; }; gl.uniform2fv(this.loc.uAl, lo(0)); gl.uniform2fv(this.loc.uBl, lo(4)); }
    var cp = pre.cyclePts, th = pre.th, n = Math.max(cp.length, 1), P = new Float32Array(4 * n), T = new Float32Array(n);
    cp.forEach(function (p, j) {
      var Z = p.pt;
      if (Z) { P[4 * j] = Z[0][0]; P[4 * j + 1] = Z[0][1]; P[4 * j + 2] = Z[1][0]; P[4 * j + 3] = Z[1][1]; T[j] = th[j]; }
    });
    gl.uniform4fv(this.loc.uP, P); gl.uniform1fv(this.loc.uTh, T);
    if (this.loc.uPh) { var PH = new Float32Array(4 * n), PL = new Float32Array(4 * n); pre.full.cyclePts.forEach(function (p, j) { if (p.pt) [p.pt[0][0], p.pt[0][1], p.pt[1][0], p.pt[1][1]].forEach(function (v, i) { PH[4 * j + i] = v; PL[4 * j + i] = v - Math.fround(v); }); }); gl.uniform4fv(this.loc.uPh, PH); gl.uniform4fv(this.loc.uPl, PL); }
    var ra = pre.full.ra, RA = new Float32Array(n); for (var q = 0; q < cp.length; q++) RA[q] = ra[q] || 0;
    gl.uniform1fv(this.loc.uRa, RA); var WF = new Float32Array(96); pre.full.W.forEach(function (Z, i) { WF.set([Z[0][0], Z[0][1], Z[1][0], Z[1][1]], 4 * i); }); gl.uniform4fv(this.loc.uW, WF); gl.uniform1f(this.loc.uWn, pre.full.W.length); gl.uniform1f(this.loc.uHard, pre.full.low < 1e-13 ? 2 : pre.full.low < 1e-5 ? 1 : 0);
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
             markers: true, orbit: false, orbitN: 200, omode: { on: false, z0: null, k: 20 }, clicked: null };
  var preC = null, pane = null;
  function pre() {
    if (!preC || preC.map !== st.map || preC.delta !== st.delta) {
      var cp = X.cyclePtsOf(st.map);
      var cf = X.cyclePtsOf(st.full), full = { coefs: st.full.coefs, cyclePts: cf, th: C.thresholds(cf, st.delta), ra: C.confirmRadii(st.full.coefs, cf, cf.map(function (p) { return !!X.CLS.marked[p.i].critical; })) };
      preC = { map: st.map, delta: st.delta, coefs: st.map.coefs, cyclePts: cp, th: C.thresholds(cp, st.delta), full: full };
      full.low = full.ra.reduce(function (m, v, q) { return full.th[q] > 0 && full.th[q] > v ? Math.min(m, v) : m; }, 1);
      full.W = freeCycle(st.full, st.delta);
    }
    return preC;
  }
  function freeH() { return st.map.pts[FREE]; }
  function pointH(i) { return st.map.pts[+i]; }
  var dSC = { key: null, S: null };
  function dynS() {
    if (!st.dinf || !st.map) return rotIdentity();
    var key = st.dinf + "|" + JSON.stringify(st.map.pts[+st.dinf]);
    if (dSC.key !== key) { var Q = pointH(st.dinf), n = Q ? C.normalize(Q) : null; dSC = { key: key, S: n ? rotNormalize({ a: n[0].slice(), b: n[1].slice() }) : rotIdentity() }; }
    return dSC.S;
  }
  function zOfV(v) { var S = dynS(); return rotIsIdentity(S) ? [v.slice(), [1, 0]] : rotApplyH(S, [v, [1, 0]]); }
  function vOfZ(Z) { if (!Z) return null; var S = dynS(); return rotIsIdentity(S) ? C.affine(Z) : C.affine(rotInvH(S, Z)); }
  function fitView() { return fitMarked(); }
  function fitMarked() {         // CubicCore.fitDyn's rule on the marked points, -1 and 0 (in v when a point is put at infinity)
    var F = C.FIT, pts = st.map.pts.map(vOfZ);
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
  function freeCycle(m, delta) {          // points of the attracting cycle of the free critical point, [] if there is none or it is not settled
    var f = X.fate(m, 2000, delta, TOLP), c = X.norm8(m.coefs), Z = m.pts[X.M] && C.normalize(m.pts[X.M]), W = [], k;
    if (!f || f.kind !== "other" || !Z) return W;
    for (k = 0; k < 5000 && Z; k++) Z = C.step(c, Z);
    if (!Z) return W;
    var inv = Math.hypot(Z[0][0], Z[0][1]) > Math.hypot(Z[1][0], Z[1][1]), A = Z, sb = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; }, ml = function (a, b) { return [a[0]*b[0] - a[1]*b[1], a[0]*b[1] + a[1]*b[0]]; },
        dv = function (a, b) { var n = b[0]*b[0] + b[1]*b[1]; return [(a[0]*b[0] + a[1]*b[1])/n, (a[1]*b[0] - a[0]*b[1])/n]; }, up = function (w) { return C.normalize(inv ? [[1, 0], w] : [w, [1, 0]]); },
        g = function (w) { var Y = up(w); for (var i = 0; i < f.period && Y; i++) Y = C.step(c, Y); return Y ? inv ? dv(Y[1], Y[0]) : dv(Y[0], Y[1]) : [NaN, NaN]; }, w = inv ? dv(Z[1], Z[0]) : dv(Z[0], Z[1]);
    for (k = 0; k < 15; k++) { var u = g(w), v = g(u), e = sb(u, w), q = sb(sb(v, u), e); if (!(Math.hypot(e[0], e[1]) > 1e-15) || !(Math.hypot(q[0], q[1]) > 0)) break; w = sb(w, dv(ml(e, e), q)); }          // Steffensen: slow convergence near multiplier 1
    if (!(isFinite(w[0]) && isFinite(w[1]))) return W;
    Z = up(w); if (!(C.chordal(Z, A) < 0.5)) return W;
    for (k = 0; k < f.period && Z; k++) { W.push(Z); Z = C.step(c, Z); }
    return Z && C.chordal(Z, W[0]) < 1e-7 ? W : [];
  }
  function dynFate(Z, tolP, K) { var P = pre().full; if (P.low < 1e-13) return { kind: "none", k: K === undefined ? st.K : K, period: 0, entry: -1 }; return C.fate(X.MEMBER, X.CLS, [0, 0], Z, { K: K === undefined ? st.K : K, tolP: tolP, coefs: P.coefs, cyclePts: P.cyclePts, th: P.th, ra: P.ra }); }
  function orbitFrom(Z, k) { var P = pre(), out = []; Z = C.normalize(Z); for (var i = 0; i <= k && Z; i++) { out.push(Z); Z = C.step(P.coefs, Z); } return out; }
  function fnum(x, p) { if (!isFinite(x)) return String(x); var s = Math.abs(x) < 1e-12 ? "0" : x.toPrecision(p || 6); return s; }
  function fcx(z, p) { if (!z) return "∞"; return fnum(z[0], p) + (z[1] < 0 ? " − " : " + ") + fnum(Math.abs(z[1]), p) + "i"; }
  function fateWords(f) {
    if (!f) return "";
    if (f.kind === "cycle") return C.PALETTE_NAMES[f.entry % 9] + ": captured by a marked critical cycle at " + NAMES[f.i] + " after " + f.k + " steps (phase " + f.phase + ")";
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
    if (!this.cpu && this.renderer.ok && this.renderer.prog && !this.renderer.lost) {
      var sc = this.coarse ? C.COARSE.scale : 1;
      var bw = Math.max(8, Math.round(sc * sz.bw)), bh = Math.max(8, Math.round(sc * sz.bh));
      if (this.canvas.width !== bw || this.canvas.height !== bh) { this.canvas.width = bw; this.canvas.height = bh; }
      var u = 2 * v.r / sz.m, s = this.drawSettings();
      this.renderer.uploadDyn(pre(), dynS());
      this.renderer.draw(bw, bh, v.cx - u * sz.w / 2, v.cy - u * sz.h / 2, u * sz.w / bw, u * sz.h / bh, s);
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
          var rgb = C.colourOf(f, { bands: s.bands, K: s.K }), o = 4 * (row * nx + col);
          img.data[o] = Math.round(rgb[0]); img.data[o + 1] = Math.round(rgb[1]); img.data[o + 2] = Math.round(rgb[2]); img.data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      if (row < ny) setTimeout(chunk, 0);
    }
    chunk();
  };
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
    var inside = function (p) { return p && p[0] > -20 && p[1] > -20 && p[0] < sz.w + 20 && p[1] < sz.h + 20; };
    if (st.orbit) {           // free critical orbit: polyline rgba(255,230,80,.75) and 3 x 3 squares (cubic_view E l.253-254)
      var orb = orbitFrom(freeH(), st.orbitN - 1).map(vOfZ), prev = null;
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
      st.map.pts.forEach(function (q, i) { var a = vOfZ(q); if (!a) return; var p = self.toPix(a); if (!inside(p)) return;
        marker(ctx, p, i === FREE ? "#ffe650" : "#ffffff");
        if (i < FREE && X.CLS.marked[i].critical) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 2 * Math.PI); ctx.stroke(); }
        ctx.font = "600 12px system-ui"; ctx.lineWidth = 3; ctx.strokeStyle = "rgba(0,0,0,.85)"; var s = i === FREE ? "free" : NAMES[i]; ctx.strokeText(s, p[0] + 11, p[1] + 4); ctx.fillStyle = "#fff"; ctx.fillText(s, p[0] + 11, p[1] + 4); });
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
    if (!st.map) L.push("Click a point of the disk: its map is drawn here.");
    else {
      L.push("map at " + st.map.label);
      if (st.held) L.push(st.held);
      if (pre().full.low < 1e-13) L.push("This map is so close to a puncture that double precision cannot decide it: the picture stays undecided.");
      if (st.clicked) L.push("clicked z = " + fcx(st.clicked.z, 8) + ": " + fateWords(st.clicked.f) + " (double, K = " + st.K + ")");
    }
    if (note) L.push(note);
    el.textContent = L.join("\n");
  }
  function grid(n, view) {       // GPU flat codes against CubicCore on an n x n grid of cell centres over view (default: the fitted view)
    n = n || CHECK_N;
    if (!st.map) return null;
    var v = view || fitView(), d = 2 * v.r / n, x0 = v.cx - v.r, y0 = v.cy - v.r, s = { K: st.K, tolP: TOLP };
    var out = { n: n, map: st.map, K: st.K, delta: st.delta, tolP: TOLP, x0: x0, y0: y0, d: d, dinf: st.dinf, gpu: null, cpu: [], agree: 0, cells: n * n,
                view: copyView(v) };
    var r = pane.renderer;
    if (pane.cpu || !r.ok || r.lost) { out.error = "no WebGL picture"; return out; }
    r.uploadDyn(pre(), dynS());
    var g = r.readFlat(n, x0, y0, d, d, s);
    pane.request();
    if (!g) { out.error = "readback failed"; return out; }
    out.gpu = Array.prototype.slice.call(g.code); out.gk = Array.prototype.slice.call(g.k);
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var f = dynFate(zOfV([x0 + (i + 0.5) * d, y0 + (j + 0.5) * d]), TOLP), code = C.fateCode(f);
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
  function hold(s) { st.held = s; status(); return false; }
  function setMap(m) {
    if (!m || !m.coefs.every(function (z) { return isFinite(z[0]) && isFinite(z[1]); }) || !m.pts.every(function (p) { return !!p; })) return hold("The map degenerates at this point: the dynamical plane keeps the previous map.");
    st.held = null;
    var c32 = X.norm8(m.coefs).map(function (z) { return z.map(Math.fround); });          // the coefficients the graphics card gets; the cycle is the one of this map
    st.map = X.ownCycle({ coefs: c32, pts: m.pts, label: m.label || "" });
    st.full = X.ownCycle({ coefs: X.norm8(m.coefs), pts: m.pts });          // the unrounded map: near a puncture rounding changes the capture radii by powers of ten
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
    $("d-bands").checked = st.bands; $("d-bands").onchange = function (e) { st.bands = e.target.checked; pane.request(); };
    var inf = $("d-inf");
    inf.innerHTML = [["", "original chart"]].concat(NAMES.map(function (n, i) { return [i, n]; }), [[FREE, "free critical point"]])
      .map(function (q) { return '<option value="' + q[0] + '">' + q[1] + "</option>"; }).join("");
    inf.onchange = function () { pane.pushZoom("inf"); st.dinf = inf.value || null; if (st.map) st.view = fitView(); st.clicked = null; pane.request(); status(); };
    $("d-fit").onclick = function () { if (!st.map) return; pane.pushZoom("fit"); st.view = fitView(); pane.moved(); };
    if ($("dpane").clientWidth < 520) { $("d-panel").classList.add("folded"); $("d-fold").textContent = "+"; }
    $("d-fold").onclick = function () { var p = $("d-panel"), f = p.classList.toggle("folded"); $("d-fold").textContent = f ? "+" : "–"; };
    status(); pane.request();
  }
  window.HypDyn = { init: init, setMap: setMap, hold: hold, fit: function () { if (st.map) { st.view = fitView(); pane.request(); } }, grid: grid, fragSource: fragSource,
                    state: function () { return { map: st.map, held: st.held, K: st.K, delta: st.delta, view: copyView(st.view), dinf: st.dinf,
                      cpu: pane ? pane.cpu : null, ok: pane ? pane.renderer.ok : null, lost: pane ? !!pane.renderer.lost : null, prec: pane ? pane.renderer.prec : null, ver: pane ? pane.renderer.ver : null }; },
                    pane: function () { return pane; }, setView: function (v) { st.view = { cx: v.cx, cy: v.cy, r: v.r }; pane.request(); } };
  window.__x04dyn = function () { return window.HypDyn.state(); };
  window.__x04dynGrid = function (n, view) { return grid(n, view); };
})();
