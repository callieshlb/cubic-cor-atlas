/* Symmetric-curve viewer (S1, S2, S3, E1, E2, V1, V1b, V2, V2b, V3, and the curves of the C2 family, D.c2): genus-0 parameter line | splitter | dynamical plane.
   One shared script; the page sets window.SYM_ID and loads data/<id>_data.js (window.SYM_DATA).
   Maps are iterated in homogeneous coordinates (X : Y), normalised each step, so infinity is an
   ordinary point. The pictures are drawn by js/sym_gl.js (WebGL, or the same rule in double precision on the CPU);
   the functions fate and fateV below give the status lines and are the reference of the tests. Fates: "esc" = converges to the attracting fixed point oo; "cyc p" = the orbit
   closes up to the capture radius with least period p <= 24; "none" = neither within the iterates. */
(function () {
  "use strict";
  var D = window.SYM_DATA, ID = D.id;

  /* ---------- the three families ---------- */
  // step(X, Y, par) on complex numbers stored as [re, im]; par = parameter (A or lambda)
  function cm(a, b) { return [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; }
  function cadd(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
  function csub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
  function cabs(a) { return Math.hypot(a[0], a[1]); }
  function cdiv(a, b) { var d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }
  function ccbrt(a) { var r = Math.cbrt(cabs(a)), t = Math.atan2(a[1], a[0]) / 3; return [r * Math.cos(t), r * Math.sin(t)]; }
  var OM = [-0.5, Math.sqrt(3) / 2];

  // raw-number inner loops (speed): state x0,x1,y0,y1; returns normalised new state in out[]
  var FAM = {
    S1: { // g(w) = A (w^3 - 3 w): X' = A (X^3 - 3 X Y^2), Y' = Y^3
      step: function (s, p) {
        var x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
        var xx0 = x0 * x0 - x1 * x1, xx1 = 2 * x0 * x1, yy0 = y0 * y0 - y1 * y1, yy1 = 2 * y0 * y1;
        var a0 = xx0 - 3 * yy0, a1 = xx1 - 3 * yy1;              // X^2 - 3 Y^2
        var b0 = x0 * a0 - x1 * a1, b1 = x0 * a1 + x1 * a0;      // X (X^2 - 3Y^2)
        var X0 = p[0] * b0 - p[1] * b1, X1 = p[0] * b1 + p[1] * b0;
        var Y0 = yy0 * y0 - yy1 * y1, Y1 = yy0 * y1 + yy1 * y0;
        norm(s, X0, X1, Y0, Y1);
      },
      infAttracting: function () { return true; },
      freeCrit: function () { return [[1, 0], [-1, 0]]; },
      otherCrit: function () { return [{ name: "∞", inf: true }]; },
      critNames: ["+1", "−1"],
      sigma: function (z) { return [-z[0], -z[1]]; },
      sigmaName: "σ(w) = −w",
      formula: "g(w) = A(w³ − 3w)",
      coord: "A"
    },
    S2: { // f(z) = lam z + 1/z^2: X' = lam X^3 + Y^3, Y' = X^2 Y
      step: function (s, p) {
        var x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
        var xx0 = x0 * x0 - x1 * x1, xx1 = 2 * x0 * x1, yy0 = y0 * y0 - y1 * y1, yy1 = 2 * y0 * y1;
        var x30 = xx0 * x0 - xx1 * x1, x31 = xx0 * x1 + xx1 * x0;
        var y30 = yy0 * y0 - yy1 * y1, y31 = yy0 * y1 + yy1 * y0;
        var X0 = p[0] * x30 - p[1] * x31 + y30, X1 = p[0] * x31 + p[1] * x30 + y31;
        var Y0 = xx0 * y0 - xx1 * y1, Y1 = xx0 * y1 + xx1 * y0;
        norm(s, X0, X1, Y0, Y1);
      },
      infAttracting: function (p) { return cabs(p) > 1; },   // multiplier at oo is 1/lam
      freeCrit: function (p) { var c = ccbrt(cdiv([2, 0], p)); return [c, cm(OM, c), cm(cm(OM, OM), c)]; },
      otherCrit: function () { return [{ name: "0", z: [0, 0] }]; },
      critNames: ["c", "ωc", "ω²c"],
      sigma: function (z) { return cm(OM, z); },
      sigmaName: "σ(z) = ωz",
      formula: "f(z) = λz + 1/z²",
      coord: "λ"
    },
    S3: { // f(z) = z^2 + lam/z: X' = X^3 + lam Y^3, Y' = X Y^2
      step: function (s, p) {
        var x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
        var xx0 = x0 * x0 - x1 * x1, xx1 = 2 * x0 * x1, yy0 = y0 * y0 - y1 * y1, yy1 = 2 * y0 * y1;
        var x30 = xx0 * x0 - xx1 * x1, x31 = xx0 * x1 + xx1 * x0;
        var y30 = yy0 * y0 - yy1 * y1, y31 = yy0 * y1 + yy1 * y0;
        var X0 = x30 + p[0] * y30 - p[1] * y31, X1 = x31 + p[0] * y31 + p[1] * y30;
        var Y0 = x0 * yy0 - x1 * yy1, Y1 = x0 * yy1 + x1 * yy0;
        norm(s, X0, X1, Y0, Y1);
      },
      infAttracting: function () { return true; },
      freeCrit: function (p) { var c = ccbrt(cdiv(p, [2, 0])); return [c, cm(OM, c), cm(cm(OM, OM), c)]; },
      otherCrit: function () { return [{ name: "∞", inf: true }]; },
      critNames: ["c", "ωc", "ω²c"],
      sigma: function (z) { return cm(OM, z); },
      sigmaName: "σ(z) = ωz  (σ∘f = f∘σ², so σ commutes with f² only)",
      formula: "f(z) = z² + λ/z",
      coord: "λ"
    }
  };
  // E1, E2 (odd maps, sigma(z) = -z; critical points +-1 fixed, free pair +-q)
  function csqrt(a) { var r = Math.sqrt(cabs(a)), t = Math.atan2(a[1], a[0]) / 2; return [r * Math.cos(t), r * Math.sin(t)]; }
  var cSel = null;   // E2: the c of a selected witness (the two c over one rho are conjugate by z -> 1/z)
  function stepOdd(s, X0, X1, Y0, Y1) { norm(s, X0, X1, Y0, Y1); }
  FAM.E1 = { // f(z) = z((c-1)z^2 + c + 3)/(2(cz^2 + 1)): X' = X((c-1)X^2 + (c+3)Y^2), Y' = 2Y(cX^2 + Y^2)
    cOf: function (p) {
      if (cSel) return cSel;
      // c^2 + (6 - 2 sigma) c + (2 sigma - 3) = 0: the root of smaller modulus (the other is j(c) = (c+3)/(c-1))
      var bq = [6 - 2 * p[0], -2 * p[1]], cc0 = [2 * p[0] - 3, 2 * p[1]];
      var disc = csub(cm(bq, bq), [4 * cc0[0], 4 * cc0[1]]), sq = csqrt(disc);
      var r1 = [(-bq[0] - sq[0]) / 2, (-bq[1] - sq[1]) / 2], r2 = [(-bq[0] + sq[0]) / 2, (-bq[1] + sq[1]) / 2];
      return cabs(r1) <= cabs(r2) ? r1 : r2;
    },
    step: function (s, p) {
      var x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
      var xx = [x0 * x0 - x1 * x1, 2 * x0 * x1], yy = [y0 * y0 - y1 * y1, 2 * y0 * y1];
      var cc = FAM.E1._c;
      var a = cadd(cm([cc[0] - 1, cc[1]], xx), cm([cc[0] + 3, cc[1]], yy));
      var b = cadd(cm(cc, xx), yy);
      var X = cm([x0, x1], a), Y = cm([2 * y0, 2 * y1], b);
      norm(s, X[0], X[1], Y[0], Y[1]);
    },
    infAttracting: function (p) { var c = FAM.E1.cOf(p); return cabs(cdiv([2 * c[0], 2 * c[1]], [c[0] - 1, c[1]])) < 1; },  // multiplier at oo = 2c/(c-1)
    freeCrit: function (p) { var c = FAM.E1.cOf(p), q = csqrt(cdiv([c[0] + 3, c[1]], cm(c, [c[0] - 1, c[1]]))); return [q, [-q[0], -q[1]]]; },
    otherCrit: function () { return [{ name: "+1 (fixed)", z: [1, 0] }, { name: "\u22121 (fixed)", z: [-1, 0] }]; },
    critNames: ["q", "\u2212q"],
    attractors: [[1, 0], [-1, 0]],
    sigma: function (z) { return [-z[0], -z[1]]; },
    sigmaName: "\u03c3(z) = \u2212z",
    formula: "f(z) = z((c\u22121)z\u00b2 + c + 3)/(2(cz\u00b2 + 1))",
    coord: "\u03c3"
  };
  FAM.E2 = { // f(z) = ((3c+1)z^2 + 1 - c)/(2z(cz^2 + 1)); plane coordinate rho = -(3c+1)/(c(c-1)) (2-cycle {0,oo} multiplier)
    cOf: function (p) {
      if (cSel) return cSel;
      // rho c^2 + (3 - rho) c + 1 = 0: the root of smaller modulus
      var bq = [3 - p[0], -p[1]], disc = csub(cm(bq, bq), [4 * p[0], 4 * p[1]]), sq = csqrt(disc);
      var r1 = cdiv(csub([-bq[0], -bq[1]], sq), [2 * p[0], 2 * p[1]]), r2 = cdiv(cadd([-bq[0], -bq[1]], sq), [2 * p[0], 2 * p[1]]);
      return cabs(r1) <= cabs(r2) ? r1 : r2;
    },
    step: function (s, p) {
      var c = FAM.E2._c, x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
      var xx = [x0 * x0 - x1 * x1, 2 * x0 * x1], yy = [y0 * y0 - y1 * y1, 2 * y0 * y1];
      var X = cm([y0, y1], cadd(cm([3 * c[0] + 1, 3 * c[1]], xx), cm([1 - c[0], -c[1]], yy)));
      var Y = cm([2 * x0, 2 * x1], cadd(cm(c, xx), yy));
      norm(s, X[0], X[1], Y[0], Y[1]);
    },
    infAttracting: function () { return false; },
    freeCrit: function (p) { var c = FAM.E2.cOf(p); return (function (q) { return [q, [-q[0], -q[1]]]; })(csqrt(cdiv([1 - c[0], -c[1]], cm(c, [3 * c[0] + 1, 3 * c[1]])))); },
    otherCrit: function () { return [{ name: "+1 (fixed)", z: [1, 0] }, { name: "\u22121 (fixed)", z: [-1, 0] }]; },
    critNames: ["q", "\u2212q"],
    attractors: [[1, 0], [-1, 0]],
    sigma: function (z) { return [-z[0], -z[1]]; },
    sigmaName: "\u03c3(z) = \u2212z",
    formula: "f(z) = ((3c+1)z\u00b2 + 1 \u2212 c)/(2z(cz\u00b2 + 1))",
    coord: "\u03c1"
  };
  /* V1, V2, V3, V1b, V2b: f = u(h_a), h_a = z(z^2 + a)/(a z^2 + 1), u = z, (z+1)/(z-1), i(z+1)/(z-1), -1/z, -(z+1)/(z-1) (u = 0..4 below); symmetries z, -z, 1/z, -1/z; free critical points
   * c, -c, 1/c, -1/c with a(c^4 + 1) = (a^2 - 3)c^2. Plane coordinate j(a), one value per conjugacy class; cOf(j) = one a over j.
   * phi: f(s z) = phi(s) f(z), on the indices 0..3 of z, -z, 1/z, -1/z. */
  var kSel = null;   // the critical point c of a selected witness (fixes the order of the four)
  function vOp(t, s) { return t === 0 ? s : t === 1 ? [-s[0], -s[1], s[2], s[3]] : t === 2 ? [s[2], s[3], s[0], s[1]] : [-s[2], -s[3], s[0], s[1]]; }
  function vFam(u, phiInv, cOf, formula) {
    var G = {
      v4: true, phiInv: phiInv, cOf: function (p) { return cSel || cOf(p); },
      step: function (s, p) {
        var a0 = G._c[0], a1 = G._c[1], x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3];
        var xx0 = x0 * x0 - x1 * x1, xx1 = 2 * x0 * x1, yy0 = y0 * y0 - y1 * y1, yy1 = 2 * y0 * y1;
        var m0 = xx0 + a0 * yy0 - a1 * yy1, m1 = xx1 + a0 * yy1 + a1 * yy0, n0 = a0 * xx0 - a1 * xx1 + yy0, n1 = a0 * xx1 + a1 * xx0 + yy1;
        var X0 = x0 * m0 - x1 * m1, X1 = x0 * m1 + x1 * m0, Y0 = y0 * n0 - y1 * n1, Y1 = y0 * n1 + y1 * n0;
        if (u === 0) norm(s, X0, X1, Y0, Y1);
        else if (u === 1) norm(s, X0 + Y0, X1 + Y1, X0 - Y0, X1 - Y1);
        else if (u === 2) norm(s, -(X1 + Y1), X0 + Y0, X0 - Y0, X1 - Y1);
        else if (u === 3) norm(s, -Y0, -Y1, X0, X1);
        else norm(s, -X0 - Y0, -X1 - Y1, X0 - Y0, X1 - Y1);
      },
      infAttracting: function () { return false; },
      freeCrit: function (p) {
        var c = kSel;
        if (!c) {
          var a = G.cOf(p), b = cdiv(csub(cm(a, a), [3, 0]), [2 * a[0], 2 * a[1]]), q = csqrt(csub(cm(b, b), [1, 0])), x = cadd(b, q), x2 = csub(b, q);
          c = csqrt(cabs(x) >= cabs(x2) ? x : x2);
        }
        var i = cdiv([1, 0], c); return [c, [-c[0], -c[1]], i, [-i[0], -i[1]]];
      },
      otherCrit: function () { return []; },
      critNames: ["c\u2081", "\u2212c\u2081", "1/c\u2081", "\u22121/c\u2081"],
      cols: ["#d55e00", "#56b4e9", "#f0e442", "#cc79a7"], dashes: [[], [7, 4], [2, 3], [9, 3, 2, 3]],
      sigma: function (z) { return [-z[0], -z[1]]; },
      sigmaName: "symmetries z \u21a6 \u2212z, 1/z, \u22121/z",
      formula: formula, coord: "j"
    };
    return G;
  }
  function aV12(j) {   // a^2 - j a + 3 - j = 0
    var q = csqrt(csub(cm(j, j), [12 - 4 * j[0], -4 * j[1]])), r1 = [(j[0] + q[0]) / 2, (j[1] + q[1]) / 2], r2 = [(j[0] - q[0]) / 2, (j[1] - q[1]) / 2];
    return cabs(r1) <= cabs(r2) ? r1 : r2;
  }
  function aV3(j) {   // a^3 - j a^2 - 9 a + j = 0 (Cardano, two Newton steps)
    var j2 = cm(j, j), j3 = cm(j2, j), P0 = [-9 - j2[0] / 3, -j2[1] / 3], h = [j3[0] / 27 + j[0], j3[1] / 27 + j[1]], P3 = cm(cm(P0, P0), P0);
    var q = csqrt(cadd(cm(h, h), [P3[0] / 27, P3[1] / 27])), w = cadd(h, q), w2 = csub(h, q), t = ccbrt(cabs(w) >= cabs(w2) ? w : w2);
    var a = cadd([j[0] / 3, j[1] / 3], cabs(t) > 0 ? csub(t, cdiv(P0, [3 * t[0], 3 * t[1]])) : [0, 0]);
    for (var i = 0; i < 2; i++) {
      var a2 = cm(a, a), v = cadd(csub(cm(a2, csub(a, j)), [9 * a[0], 9 * a[1]]), j), d = csub([3 * a2[0] - 9, 3 * a2[1]], cm([2 * j[0], 2 * j[1]], a));
      if (cabs(d) > 1e-6) a = csub(a, cdiv(v, d));
    }
    return a;
  }
  FAM.V1 = vFam(0, [0, 1, 2, 3], aV12, "f(z) = h = z(z\u00b2 + a)/(az\u00b2 + 1)");
  FAM.V2 = vFam(1, [0, 2, 1, 3], aV12, "f(z) = (h + 1)/(h \u2212 1), h = z(z\u00b2 + a)/(az\u00b2 + 1)");
  FAM.V3 = vFam(2, [0, 2, 3, 1], aV3, "f(z) = i(h + 1)/(h \u2212 1), h = z(z\u00b2 + a)/(az\u00b2 + 1)");
  FAM.V1b = vFam(3, [0, 1, 2, 3], function (j) { return aV3(csqrt(j)); }, "f(z) = \u22121/h, h = z(z\u00b2 + a)/(az\u00b2 + 1)");   // j = the square of the coordinate of V3
  FAM.V2b = vFam(4, [0, 2, 1, 3], aV12, "f(z) = \u2212(h + 1)/(h \u2212 1), h = z(z\u00b2 + a)/(az\u00b2 + 1)");
  /* C2 family (D.c2): a curve in the odd surfaces, type I f = (v/2) z((C-1)z^2 + C + 3)/(Cz^2 + 1) or type II 1/f, with v and C functions of the
   * page's coordinate t (js/sym_gl.js, makeKernel's spec). Critical points +-1 (f(1) = v) and +-q, q^2 = (C+3)/(C(C-1)); sigma(z) = -z.
   * D.c2.free: the pair whose orbit is drawn ("q"; "pm1" when the pair q is fixed by the relation; "dbl" when C = 3: +-1 = +-q double). */
  if (D.c2) FAM[ID] = (function (S) {
    var pm = S.free === "pm1", dbl = S.free === "dbl", G = {
      c2: true, cOf: function (p) { return cSel || KD.auxOf(p); },
      step: function (s, p) {
        if (G._cc !== G._c) { G._co = KD.mapOf(p, G._c).co; G._cc = G._c; }
        var c = G._co, x0 = s[0], x1 = s[1], y0 = s[2], y1 = s[3], X = [x0, x1], Yv = [y0, y1], XX = cm(X, X), YY = cm(Yv, Yv), mo = [cm(YY, Yv), cm(X, YY), cm(XX, Yv), cm(XX, X)], N = [0, 0], Dd = [0, 0];
        for (var k = 0; k < 4; k++) { N = cadd(N, cm([c[2 * k], c[2 * k + 1]], mo[k])); Dd = cadd(Dd, cm([c[8 + 2 * k], c[9 + 2 * k]], mo[k])); }
        norm(s, N[0], N[1], Dd[0], Dd[1]);
      },
      infAttracting: function () { return false; },
      freeCrit: function (p) {
        if (pm || dbl) return [[1, 0], [-1, 0]];
        var C2 = G.cOf(p)[1], q = csqrt(cdiv([C2[0] + 3, C2[1]], cm(C2, [C2[0] - 1, C2[1]]))); return [q, [-q[0], -q[1]]];
      },
      otherCrit: function (p) {
        if (dbl) return [];
        if (!pm) return [{ name: "+1 (marked)", z: [1, 0] }, { name: "\u22121 (marked)", z: [-1, 0] }];
        var C2 = G.cOf(p)[1], q = csqrt(cdiv([C2[0] + 3, C2[1]], cm(C2, [C2[0] - 1, C2[1]])));
        return isFinite(q[0]) && isFinite(q[1]) ? [{ name: "q", z: q }, { name: "\u2212q", z: [-q[0], -q[1]] }] : [{ name: "\u221e (double)", inf: true }];
      },
      critNames: dbl ? ["+1 (double)", "\u22121 (double)"] : pm ? ["+1", "\u22121"] : ["q", "\u2212q"],
      sigma: function (z) { return [-z[0], -z[1]]; },
      sigmaName: "\u03c3(z) = \u2212z",
      formula: S.formula, coord: S.coord || "t"
    };
    return G;
  })(D.c2);
  var F = FAM[ID];
  function norm(s, X0, X1, Y0, Y1) {
    var m = Math.max(Math.abs(X0), Math.abs(X1), Math.abs(Y0), Math.abs(Y1));
    if (!(m > 0) || !isFinite(m)) { s[0] = NaN; return; }
    s[0] = X0 / m; s[1] = X1 / m; s[2] = Y0 / m; s[3] = Y1 / m;
  }
  function chordal(a, b) { // a, b homogeneous states [x0,x1,y0,y1]
    var n0 = a[0] * b[2] - a[1] * b[3] - (b[0] * a[2] - b[1] * a[3]);
    var n1 = a[0] * b[3] + a[1] * b[2] - (b[0] * a[3] + b[1] * a[2]);
    var da = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2] + a[3] * a[3]);
    var db = Math.sqrt(b[0] * b[0] + b[1] * b[1] + b[2] * b[2] + b[3] * b[3]);
    return Math.hypot(n0, n1) / (da * db);
  }
  function hz(z) { return [z[0], z[1], 1, 0]; }
  function toZ(s) { var d = s[2] * s[2] + s[3] * s[3]; if (d < 1e-300) return null; return [(s[0] * s[2] + s[1] * s[3]) / d, (s[1] * s[2] - s[0] * s[3]) / d]; }

  var HIST = 26, ring = new Float64Array(HIST * 4);
  // fate of a start point: {k:"esc", n}, {k:"cyc", p}, {k:"none"}
  /* V1 to V3: no point is special, so only cycles. The orbit of s(z) at time n is phi^n(s) applied to the orbit of z: with least = true the
   * result is the least period among the orbits of z, -z, 1/z, -1/z (the same for every choice of critical point and of a over j). */
  function fateV(start, p, N, delta, least) {
    F._c = F.cOf(p);
    var s = [start[0], start[1], start[2], start[3]], T = [0, 0, 0, 0], stop = N, i, o;
    for (i = 0; i < stop; i++) {
      F.step(s, p);
      if (s[0] !== s[0]) return { k: "none" };
      o = (i % HIST) * 4; ring[o] = s[0]; ring[o + 1] = s[1]; ring[o + 2] = s[2]; ring[o + 3] = s[3];
      if (stop === N) {   // early end: back within 1e-12 of a saved iterate
        var n0 = s[0] * T[2] - s[1] * T[3] - (T[0] * s[2] - T[1] * s[3]), n1 = s[0] * T[3] + s[1] * T[2] - (T[0] * s[3] + T[1] * s[2]);
        if (i > 1 && n0 * n0 + n1 * n1 < 1e-24) stop = Math.min(N - 1, i + 1 + HIST);
        else if ((i & (i - 1)) === 0) { T[0] = s[0]; T[1] = s[1]; T[2] = s[2]; T[3] = s[3]; }
      }
    }
    var last = ((i - 1) % HIST) * 4, A = [ring[last], ring[last + 1], ring[last + 2], ring[last + 3]], back = [0, 1, 2, 3];
    for (var q = 1; q < HIST - 1 && q < i; q++) {
      o = (((i - 1 - q) % HIST) + HIST) % HIST * 4;
      var B = [ring[o], ring[o + 1], ring[o + 2], ring[o + 3]];
      for (var t = 0; t < 4; t++) { back[t] = F.phiInv[back[t]]; if ((least || t === 0) && chordal(vOp(t, A), vOp(back[t], B)) < delta) return { k: "cyc", p: q }; }
    }
    return { k: "none" };
  }
  function fate(start, p, N, delta, infAtt) {
    if (F.v4) return fateV(start, p, N, delta, false);
    if (F.cOf) F._c = F.cOf(p);
    var s = [start[0], start[1], start[2], start[3]];
    var escN = -1;
    for (var i = 0; i < N; i++) {
      F.step(s, p);
      if (s[0] !== s[0]) return { k: "none" };
      if (infAtt) {
        var ax = s[0] * s[0] + s[1] * s[1], ay = s[2] * s[2] + s[3] * s[3];
        if (ay < 1e-14 * ax) { escN = i + 1; return { k: "esc", n: escN }; }
      }
      if (F.attractors) {
        var dd = s[2] * s[2] + s[3] * s[3];
        if (dd > 1e-12) {
          var zr = (s[0] * s[2] + s[1] * s[3]) / dd, zi = (s[1] * s[2] - s[0] * s[3]) / dd;
          for (var a = 0; a < F.attractors.length; a++) {
            var dx = zr - F.attractors[a][0], dy = zi - F.attractors[a][1];
            if (dx * dx + dy * dy < 1e-12) return { k: "att", a: a, n: i + 1 };
          }
        }
      }
      var o = (i % HIST) * 4; ring[o] = s[0]; ring[o + 1] = s[1]; ring[o + 2] = s[2]; ring[o + 3] = s[3];
    }
    var last = ((N - 1) % HIST) * 4, a = [ring[last], ring[last + 1], ring[last + 2], ring[last + 3]];
    for (var q = 1; q < HIST - 1 && q < N; q++) {
      var j = (((N - 1 - q) % HIST) + HIST) % HIST * 4;
      if (chordal(a, [ring[j], ring[j + 1], ring[j + 2], ring[j + 3]]) < delta) {
        var az = a[2] * a[2] + a[3] * a[3];
        if (q === 1 && az < 1e-10 * (a[0] * a[0] + a[1] * a[1])) return { k: "esc", n: N }; // sits at oo
        return { k: "cyc", p: q };
      }
    }
    return { k: "none" };
  }
  /* ---------- state ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var START = { V1b: [-25.8, 0.35], V3: [0.9, 8.6] };   // the start values of the data files have no attracting cycle on these two: a black dynamical plane
  var par = (START[ID] || D.start).slice();                     // current parameter
  var pv = { cx: D.window[0], cy: D.window[1], r: D.window[2] };   // param view: centre, half-height
  /* start window of the parameter plane: [centre re, im, half-width, half-height] of the part that must be visible in the free area */
  var HOME = { S1: [0, 0, 1.06, 0.62], S2: [0, 0, 1.03, 1.03], S3: [-0.12, 0, 0.6, 0.56], E1: [-1, 0, 7.6, 5], E2: [-1, 0, 10.6, 7], V1: [-0.3, 0, 3.9, 3.4], V1b: [-32.5, 0, 8.2, 7],
    V2: [3.6, 0, 9, 8.8], V2b: [3.6, 0, 9, 8.8], V3: [1, 0, 10.5, 9.3] }[ID] || D.home;   // C2 family pages: the data file's home
  function homeView() {   // free area: below the panel header (44 px), above the buttons (40 px)
    var w = po.clientWidth || 700, h = po.clientHeight || 700, top = 44, bot = 40, u = Math.max(HOME[2] / (w / 2 - 6), HOME[3] / (Math.max(60, h - top - bot) / 2));
    pv.r = u * h / 2; pv.cx = HOME[0]; pv.cy = HOME[1] + u * (top - bot) / 2; resize.home = [pv.cx, pv.cy, pv.r].join();
  }
  var dv = { cx: 0, cy: 0, r: 2 };
  var KD = SymGL.makeKernel(ID, function (x) { return x; }, undefined, D.c2);   // the drawing rule in double precision
  var GL = /[?&]cpu\b/.test(window.location.search) ? null : new SymGL.Renderer(ID, D.c2);
  if (GL && !GL.ok) GL = null;
  var P = { N: GL ? 2000 : 300 }, Dn = { N: GL ? 500 : 200 };   // iterates; without WebGL fewer
  var pc = $("pc"), po = $("po"), dc = $("dc"), dov = $("do");
  /* points of good reduction (data/puncture_kinds_data.js): off by default, hollow when the switch is on */
  var KIND = {}, showG = false, GKEY = "atlas-show-good-reduction";
  try { showG = window.localStorage.getItem(GKEY) === "1"; } catch (e) { /* no storage: off */ }
  (function () { var c = ((window.PUNCTURE_KINDS || {}).curves || {})[ID]; if (c) c.maps.page.points.forEach(function (p) { KIND[p.name] = p.kind; }); })();
  function isGood(q) { return KIND[q.name] === "good"; }
  function shownP() { return D.punctures.filter(function (q) { return isGood(q) ? showG : showP; }); }
  var showW = true, showP = true, showOrb = false, selW = -1;
  var dpr = GL ? Math.min(window.devicePixelRatio || 1, GL.maxDim / Math.max(window.innerWidth, window.innerHeight)) : Math.min(window.devicePixelRatio || 1, 1.5);

  function sizeCanvas(cv) { var r = cv.parentNode.getBoundingClientRect(); var w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height)); cv.style.width = w + "px"; cv.style.height = h + "px"; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); return [w, h]; }
  function toPlane(v, cv, x, y) { var w = cv.clientWidth, h = cv.clientHeight, sc = v.r / (h / 2); return [v.cx + (x - w / 2) * sc, v.cy - (y - h / 2) * sc]; }
  function toScreen(v, cv, z) { var w = cv.clientWidth, h = cv.clientHeight, sc = (h / 2) / v.r; return [w / 2 + (z[0] - v.cx) * sc, h / 2 - (z[1] - v.cy) * sc]; }

  /* ---------- BEGIN sphere3d (runs/2026-12-15-sym-sphere3d; duplicated from the cubic viewer, atlas-sphere3d) ----------
   * Each pane: a rotation R in PSU(2), plane point = R(chart point), R = {a, b}: R(u) = (a u - conj b) / (b u + conj a); and a 3D flag.
   * Flat: chart point = the affine view (toPlane). 3D: orthographic sphere of radius rho CSS px at the pane centre, pixel q (|q| <= 1),
   * chart point q / (1 + sqrt(1 - |q|^2)) (front 0, limb |c| = 1, back pole infinity). With R = id and 3D off every function below
   * returns exactly what toPlane / toScreen return (the old path). Drawn and clicked overlay points: front-facing only, n_z >= 1e-6. */
  function conj(a) { return [a[0], -a[1]]; }
  var ROT_ID = function () { return { a: [1, 0], b: [0, 0] }; };
  function rotIsId(R) { return R.b[0] === 0 && R.b[1] === 0 && R.a[0] === 1 && R.a[1] === 0; }
  function rotNorm(R) { var n = Math.hypot(R.a[0], R.a[1], R.b[0], R.b[1]); return { a: [R.a[0] / n, R.a[1] / n], b: [R.b[0] / n, R.b[1] / n] }; }
  function rotApplyH(R, U) { return [csub(cm(R.a, U[0]), cm(conj(R.b), U[1])), cadd(cm(R.b, U[0]), cm(conj(R.a), U[1]))]; }
  function rotInvH(R, T) { return [cadd(cm(conj(R.a), T[0]), cm(conj(R.b), T[1])), csub(cm(R.a, T[1]), cm(R.b, T[0]))]; }
  function rotCompose(R1, R2) { return rotNorm({ a: csub(cm(R1.a, R2.a), cm(conj(R1.b), R2.b)), b: cadd(cm(R1.b, R2.a), cm(conj(R1.a), R2.b)) }); }
  var ROT_SWAP = { a: [0, 0], b: [0, 1] };
  function affH(Z) { var n1 = cabs(Z[1]); if (n1 <= 1e-300 || n1 < 1e-14 * cabs(Z[0])) return null; return cdiv(Z[0], Z[1]); }
  function sphereOf(u) { if (!u) return [0, 0, 1]; var r2 = u[0] * u[0] + u[1] * u[1]; return [2 * u[0] / (r2 + 1), 2 * u[1] / (r2 + 1), (r2 - 1) / (r2 + 1)]; }
  function rotAxisAngle(n, th) { var c = Math.cos(th / 2), s = Math.sin(th / 2); return rotNorm({ a: [c, n[2] * s], b: [n[1] * s, n[0] * s] }); }
  function rotTaking(p, q) {   // the rotation along the great circle taking p to q (null = infinity)
    var P = sphereOf(p), Q = sphereOf(q), ax = [P[1] * Q[2] - P[2] * Q[1], P[2] * Q[0] - P[0] * Q[2], P[0] * Q[1] - P[1] * Q[0]];
    var sn = Math.hypot(ax[0], ax[1], ax[2]), cs = P[0] * Q[0] + P[1] * Q[1] + P[2] * Q[2];
    if (!(sn > 1e-300)) {
      if (cs > 0) return ROT_ID();
      var o = Math.abs(P[2]) < 0.9 ? [P[1], -P[0], 0] : [0, P[2], -P[1]], on = Math.hypot(o[0], o[1], o[2]);
      return rotAxisAngle([o[0] / on, o[1] / on, o[2] / on], Math.PI);
    }
    return rotAxisAngle([ax[0] / sn, ax[1] / sn, ax[2] / sn], Math.atan2(sn, cs));
  }
  var SPH = { p: { R: ROT_ID(), s3: false, rho: 0 }, d: { R: ROT_ID(), s3: false, rho: 0 } }, SPH_NZ = 1e-6, SPH_BG = 17;
  function sphKey(cv) { return cv === pc || cv === po ? "p" : "d"; }
  function sphOld(k) { return !SPH[k].s3 && rotIsId(SPH[k].R); }
  function sphRho(k, cv) { return SPH[k].rho || 0.46 * Math.min(cv.clientWidth, cv.clientHeight); }
  /* the exact pick inverse: CSS pixel -> chart point (null off the sphere unless clamp) */
  function sphChart(k, v, cv, x, y, clamp) {
    if (!SPH[k].s3) return toPlane(v, cv, x, y);
    var R0 = sphRho(k, cv), qx = (x - cv.clientWidth / 2) / R0, qy = (cv.clientHeight / 2 - y) / R0, r2 = qx * qx + qy * qy;
    if (r2 > 1) { if (!clamp) return null; var r = Math.sqrt(r2); qx /= r; qy /= r; r2 = 1; }
    var Z = Math.sqrt(Math.max(0, 1 - r2));
    return [qx / (1 + Z), qy / (1 + Z)];
  }
  /* CSS pixel -> plane point: the old affine point when R = id and 3D off; else {h: homogeneous state} or null (off the sphere) */
  function sphPremap(k, v, cv, x, y) {
    if (sphOld(k)) return toPlane(v, cv, x, y);
    var c = sphChart(k, v, cv, x, y);
    if (!c) return null;
    var T = rotApplyH(SPH[k].R, [c, [1, 0]]), m = Math.max(Math.abs(T[0][0]), Math.abs(T[0][1]), Math.abs(T[1][0]), Math.abs(T[1][1]));
    return { h: [T[0][0] / m, T[0][1] / m, T[1][0] / m, T[1][1] / m] };
  }
  /* plane point (affine) -> CSS pixel: toScreen when R = id and 3D off; else through R^-1, null when hidden (3D back side, or at the
   * chart's infinity) */
  function sphScreen(k, v, cv, z) {
    if (sphOld(k)) return toScreen(v, cv, z);
    var c = rotIsId(SPH[k].R) ? z.slice() : affH(rotInvH(SPH[k].R, [z, [1, 0]]));
    if (!c) return null;
    if (!SPH[k].s3) return toScreen(v, cv, c);
    var n = c[0] * c[0] + c[1] * c[1];
    if (!((1 - n) / (1 + n) >= SPH_NZ)) return null;
    var R0 = sphRho(k, cv);
    return [cv.clientWidth / 2 + R0 * 2 * c[0] / (1 + n), cv.clientHeight / 2 - R0 * 2 * c[1] / (1 + n)];
  }
  /* the affine plane point under a CSS pixel (null: off the sphere or at infinity) */
  function sphPoint(k, v, cv, x, y) { var q = sphPremap(k, v, cv, x, y); if (!q) return null; return q.h ? toZ(q.h) : q; }
  function sphShade(ctx, k, cv) {
    if (!SPH[k].s3) return;
    var w = cv.clientWidth, h = cv.clientHeight, R0 = sphRho(k, cv), g = ctx.createRadialGradient(w / 2 - 0.35 * R0, h / 2 - 0.35 * R0, 0.1 * R0, w / 2, h / 2, R0);
    g.addColorStop(0, "rgba(255,255,255,0.10)"); g.addColorStop(0.7, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,0.35)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(w / 2, h / 2, R0, 0, 2 * Math.PI); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke();
  }
  /* ---------- END sphere3d geometry ---------- */

  /* pictures: WebGL (sym_gl.js) at the full resolution of the device; the CPU, in double precision and in time slices, without WebGL and where
   * the pixels are too small for single precision (pitch below 1.5e-7 of the size of the coordinates) */
  var dynD = null;
  function dynData() { return KD.dyn(par, F.cOf ? F.cOf(par) : null, F.freeCrit(par)[0]); }
  function makeRenderer(k, cv, viewObj, iter) {
    var token = 0, delay = null;
    function pitch() { return viewObj.r / (cv.clientHeight / 2) * cv.clientWidth / cv.width; }
    function deep() { return !SPH[k].s3 && pitch() < 1.5e-7 * Math.max(1, Math.abs(viewObj.cx), Math.abs(viewObj.cy)); }
    function pixel(z, K) {
      if (k === "d") return KD.dynPoint(dynD, z.h ? z.h : [z[0], z[1], 1, 0], K);
      if (z.h) z = toZ(z.h);
      return z ? KD.param(z, K) : { code: 0, ts: 0 };
    }
    function cpu() {
      var my = ++token, ctx = cv.getContext("2d"), W = cv.width, H = cv.height, img = ctx.createImageData(W, H), dat = img.data, passes = [6, Math.ceil(dpr / 1.5)], pi = 0, row = 0;
      function slice() {
        if (my !== token) return;
        var t0 = performance.now(), stp = passes[pi], K = pi ? iter.N : Math.min(iter.N, 150);
        while (row < H && performance.now() - t0 < 24) {
          for (var x = 0; x < W; x += stp) {
            var z = sphPremap(sphKey(cv), viewObj, cv, (x + stp / 2) / dpr, (row + stp / 2) / dpr), col = [SPH_BG, SPH_BG, SPH_BG];   // sphere3d
            if (z) { var f = pixel(z, K); col = SymGL.colourOf(ID, f.code, f.ts); }
            for (var yy = row; yy < Math.min(row + stp, H); yy++) for (var xx = x; xx < Math.min(x + stp, W); xx++) {
              var o = (yy * W + xx) * 4; dat[o] = Math.round(col[0]); dat[o + 1] = Math.round(col[1]); dat[o + 2] = Math.round(col[2]); dat[o + 3] = 255;
            }
          }
          row += stp;
        }
        if (pi || row >= H) ctx.putImageData(img, 0, 0);
        if (row >= H) { if (++pi >= passes.length) { cv.dataset.done = "1"; return; } row = 0; }
        requestAnimationFrame(slice);
      }
      requestAnimationFrame(slice);
    }
    return function (moving) {
      cv.dataset.done = "0"; clearTimeout(delay); token++;
      if (k === "d") dynD = dynData();
      if (!GL || deep()) { cv.dataset.by = "cpu"; if (GL) GL.cancel(k); delay = setTimeout(cpu, moving ? 120 : 0); return; }
      cv.dataset.by = "webgl";
      GL.request(k, cv, k === "p" ? "param" : "dyn", { cx: SPH[k].s3 ? 0 : viewObj.cx, cy: SPH[k].s3 ? 0 : viewObj.cy, pitch: pitch(), rho: SPH[k].s3 ? sphRho(k, cv) * cv.width / cv.clientWidth : 0,
        R: SPH[k].R, id: rotIsId(SPH[k].R) }, dynD, iter.N, moving, function () { cv.dataset.done = "1"; });
    };
  }
  var renderP = makeRenderer("p", pc, pv, P), renderD = makeRenderer("d", dc, dv, Dn);
  if (GL) GL.onlost = function () { GL = null; renderP(); renderD(); };

  /* ---------- overlays ---------- */
  function lenOf(w) { return w.minL; }
  function pScr(z) { return sphScreen("p", pv, po, z); }   // sphere3d: where the overlays draw (and are clicked)
  function dScr(z) { return sphScreen("d", dv, dov, z); }
  var LCOL = { 1: "#ffffff", 2: "#ffd23c", 3: "#ff6ad5", 4: "#3cf0ff" };
  function drawPO() {
    var ctx = po.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, po.width, po.height);
    sphShade(ctx, "p", po);
    shownP().forEach(function (q) {
      var s = pScr(q.at); if (!s) return;
      if (isGood(q)) { ctx.setLineDash([3, 2.3]); [["rgba(0,0,0,.75)", 3.4], ["#7fd4ff", 1.6]].forEach(function (y) { ctx.beginPath(); ctx.arc(s[0], s[1], 5, 0, 7); ctx.strokeStyle = y[0]; ctx.lineWidth = y[1]; ctx.stroke(); }); ctx.setLineDash([]); return; }
      ctx.beginPath(); ctx.arc(s[0], s[1], 5, 0, 7); ctx.fillStyle = q.kind === "special" ? "#ff9f0a" : "#e0262b"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#fff"; ctx.stroke();
    });
    if (showW) D.witnesses.forEach(function (w, i) {
      var s = pScr(w.coord); if (!s) return; ctx.beginPath(); ctx.arc(s[0], s[1], i === selW ? 5.5 : 3.6, 0, 7);
      ctx.fillStyle = LCOL[lenOf(w)] || "#fff"; ctx.fill(); ctx.lineWidth = i === selW ? 2 : 1; ctx.strokeStyle = "#000"; ctx.stroke();
    });
    var s = pScr(par); if (!s) return; ctx.strokeStyle = "#000"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s[0] - 7, s[1]); ctx.lineTo(s[0] + 7, s[1]); ctx.moveTo(s[0], s[1] - 7); ctx.lineTo(s[0], s[1] + 7); ctx.stroke();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();
  }
  var CC = F.cols || ["#ff3b30", "#34c759", "#0a84ff"];
  function orbitPts(z0, n) {
    if (F.cOf) F._c = F.cOf(par);
    var s = hz(z0), out = [z0];
    for (var i = 0; i < n; i++) { F.step(s, par); if (s[0] !== s[0]) break; out.push(toZ(s)); }
    return out;
  }
  function drawDO() {
    var ctx = dov.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, dov.width, dov.height);
    sphShade(ctx, "d", dov);
    var fc = F.freeCrit(par);
    fc.forEach(function (c, i) {
      if (showOrb) {
        var pts = orbitPts(c, 60); ctx.strokeStyle = CC[i]; ctx.globalAlpha = F.dashes ? 0.8 : 0.5; ctx.lineWidth = 1; if (F.dashes) ctx.setLineDash(F.dashes[i]); ctx.beginPath();
        var first = true; pts.forEach(function (z) { if (!z) { first = true; return; } var s = dScr(z); if (!s) { first = true; return; } if (first) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]); first = false; }); ctx.stroke(); ctx.setLineDash([]);
        ctx.globalAlpha = 1; pts.forEach(function (z, k) { if (!z || k === 0) return; var s = dScr(z); if (!s) return; ctx.fillStyle = CC[i]; ctx.fillRect(s[0] - 1.5, s[1] - 1.5, 3, 3); });
      }
      var s = dScr(c); if (!s) return; ctx.beginPath(); ctx.arc(s[0], s[1], 5, 0, 7); ctx.fillStyle = CC[i]; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "12px system-ui, sans-serif"; ctx.fillText(F.critNames[i], s[0] + 7, s[1] - 6);
    });
    F.otherCrit(par).forEach(function (o) {
      if (o.inf) return; var s = dScr(o.z); if (!s) return; ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, 7); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.fillText(o.name + (ID === "S2" ? " (→∞)" : ""), s[0] + 7, s[1] + 14);
    });
  }
  function fmt(x) { return (x >= 0 ? " " : "") + x.toPrecision(10); }
  function fmtc(z) { return fmt(z[0]) + (z[1] < 0 ? " - " : " + ") + Math.abs(z[1]).toPrecision(10) + "i"; }
  function setStatus() {
    var fc = F.freeCrit(par), ia = F.infAttracting(par), lines = [];
    lines.push(F.coord + " = " + fmtc(par));
    if (F.v4) lines.push("a = " + fmtc(F.cOf(par)) + "  (one of the values of a over this j)");
    else if (F.c2) { var vc = F.cOf(par); lines.push("v = " + fmtc(vc[0]) + ",  C = " + fmtc(vc[1]) + (D.c2.type === "I" ? "  (f(1) = v)" : "  (f(1) = 1/v)")); }
    else if (F.cOf) { var cc = F.cOf(par); lines.push("c = " + fmtc(cc) + (ID === "E2" ? "  (\u03c1 = multiplier of the 2-cycle {0,\u221e})" : "  (\u03c3 = f\u2032(0) + multiplier at \u221e)")); }
    fc.forEach(function (c, i) {
      if (selW >= 0) { var tw = D.witnesses[selW].free[i]; lines.push(F.critNames[i] + " = " + fmtc(c) + "  PCF witness: type (" + tw[0] + "," + tw[1] + "), exact (see card); float iteration cannot follow a repelling cycle"); return; }
      var f = fate(hz(c), par, 2000, 1e-9, ia);
      lines.push(F.critNames[i] + " = " + fmtc(c) + "  fate: " + (f.k === "esc" ? "→ ∞ (" + f.n + " steps)" : f.k === "att" ? "→ " + (f.a ? "−1" : "+1") + " (" + f.n + " steps)" : f.k === "cyc" ? "attracting cycle, period " + f.p : "undetermined in 2000 iterates"));
    });
    $("info").textContent = lines.join("\n");
    $("d-cursor").textContent = F.formula + ",  " + F.coord + " = " + fmtc(par);
  }

  /* ---------- cards ---------- */
  function openCard(title, body) { $("cardh").textContent = title; $("cardt").textContent = body; $("card").style.display = "block"; $("card").classList.remove("min"); }
  function cyclesOf(perm) {
    var seen = {}, out = [];
    for (var i = 0; i < perm.length; i++) { if (seen[i] || perm[i] === null) continue; var c = [], j = i; while (!seen[j] && j !== null) { seen[j] = 1; c.push("v" + j); j = perm[j]; } if (c.length > 1) out.push("(" + c.join(" ") + ")"); }
    return out.length ? out.join("") : "identity";
  }
  function witnessCard(i) {
    var w = D.witnesses[i], L = [];
    L.push("tier: " + D.tier);
    L.push(F.coord + " = " + w.coord_str[0] + (w.coord_str[1][0] === "-" ? " - " + w.coord_str[1].slice(1) : " + " + w.coord_str[1]) + "i");
    L.push("orbit types (preperiod, period) of the free critical points:");
    w.free.forEach(function (t, j) { L.push("  " + F.critNames[j] + ": (" + t[0] + "," + t[1] + ")"); });
    if (w.other) L.push((w.other.indexOf("\n") >= 0 ? "other critical points: " : "other critical point: ") + w.other);
    if (w.extra) w.extra.forEach(function (x) { L.push(x); });
    L.push("");
    L.push("portrait (postcritical vertices v_j; f: v -> f(v); " + F.sigmaName.split("  ")[0] + "):");
    w.verts.forEach(function (v, j) {
      var tags = [];
      w.critv.forEach(function (cv) { if (cv.v === j) tags.push(cv.name); });
      L.push("  v" + j + " = " + (v === "oo" ? "∞" : fmtc(v)) + "  -> v" + w.edges[j] + (tags.length ? "   [" + tags.join(", ") + "]" : ""));
    });
    if (w.sym) ["-", "1/", "-1/"].forEach(function (s) { L.push(({ "-": "z \u21a6 \u2212z", "1/": "z \u21a6 1/z", "-1/": "z \u21a6 \u22121/z" })[s] + " on vertices: " + cyclesOf(w.sym[s])); });
    else L.push("sigma on vertices: " + cyclesOf(w.sigma));
    L.push("");
    L.push("source: " + D.source);
    return L.join("\n");
  }
  function selectWitness(i) {
    selW = i; var w = D.witnesses[i]; par = w.coord.slice(); cSel = w.cpar ? w.cpar.slice() : null; kSel = w.cc ? w.cc.slice() : null;
    openCard(D.short + " witness #" + (i + 1) + "  " + w.label, witnessCard(i));
    afterParam();
  }
  function punctureCard(q) {
    var g = isGood(q);
    openCard((q.kind === "special" ? "Special point " : g ? "Point of good reduction " : "Puncture ") + F.coord + " = " + q.name,
      (g ? "Not a puncture: in suitable coordinates the maps converge to a map of degree 3, so nothing degenerates here (RAW, not yet independently verified)." +
        (ID === "S1" ? "\nWith w = z/√A the map is z³ − 3Az, which tends to z³. In the coordinate w itself:" : "") + "\n\n" : "") + q.text);
  }

  /* ---------- interaction ---------- */
  function afterParam() { drawPO(); setStatus(); drawDO(); renderD(); }
  /* sphere3d: plain drag pans (flat) or rotates (3D); ⌘/Ctrl-drag rotates; Shift-click rotates the point to the centre / front;
   * wheel zooms (flat) or changes the sphere radius (3D). Plain flat gestures are the earlier code. */
  function attachPanZoom(cv, viewObj, redraw, onClick) {
    var drag = null, k = sphKey(cv);
    cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); drag = { x: e.offsetX, y: e.offsetY, cx: viewObj.cx, cy: viewObj.cy, moved: false,
      rot: !!(e.metaKey || e.ctrlKey) || SPH[k].s3, shift: e.shiftKey, lx: e.offsetX, ly: e.offsetY }; });
    cv.addEventListener("pointermove", function (e) {
      sphHover = k; sphCursor[k] = [e.offsetX, e.offsetY];
      if (!drag) return; var dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (!drag.moved || drag.shift) return;
      if (drag.rot) {   // trackball: the sphere point under the cursor follows it
        var u0 = sphChart(k, viewObj, cv, drag.lx, drag.ly, true), u1 = sphChart(k, viewObj, cv, e.offsetX, e.offsetY, true);
        drag.lx = e.offsetX; drag.ly = e.offsetY;
        sphRotate(k, rotTaking(u1, u0), true);
        return;
      }
      if (SPH[k].s3) return;
      var sc = viewObj.r / (cv.clientHeight / 2); viewObj.cx = drag.cx - dx * sc; viewObj.cy = drag.cy + dy * sc; redraw(true);
    });
    cv.addEventListener("pointerup", function (e) {
      var d = drag; drag = null;
      if (!d) return;
      if (d.shift) { if (!d.moved) sphToCentre(k, e.offsetX, e.offsetY); return; }
      if (!d.moved) { if (!SPH[k].s3 || sphChart(k, viewObj, cv, e.offsetX, e.offsetY)) onClick(e.offsetX, e.offsetY); }
      else redraw(false);
    });
    cv.addEventListener("pointerleave", function () { if (sphHover === k) sphHover = null; });
    cv.addEventListener("contextmenu", function (e) { if (e.ctrlKey || e.metaKey) e.preventDefault(); });
    cv.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (SPH[k].s3) { var m = Math.min(cv.clientWidth, cv.clientHeight); SPH[k].rho = Math.max(0.1 * m, Math.min(200 * m, sphRho(k, cv) * Math.exp(-e.deltaY * 0.0015))); redraw(true); return; }
      var z = toPlane(viewObj, cv, e.offsetX, e.offsetY), f = Math.exp(e.deltaY * 0.0015);
      viewObj.r *= f; viewObj.cx = z[0] + (viewObj.cx - z[0]) * f; viewObj.cy = z[1] + (viewObj.cy - z[1]) * f; redraw(true);
    }, { passive: false });
  }
  function redrawP(fast) { drawPO(); renderP(fast); }
  function redrawD(fast) { drawDO(); renderD(fast); }
  attachPanZoom(po, pv, redrawP, function (x, y) {
    if (showW) { var best = -1, bd = 9; D.witnesses.forEach(function (w, i) { var s = pScr(w.coord); if (!s) return; var d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = i; } }); if (best >= 0) { selectWitness(best); return; } }
    for (var k = 0, Pk = shownP(); k < Pk.length; k++) { var s = pScr(Pk[k].at); if (s && Math.hypot(s[0] - x, s[1] - y) < 9) { punctureCard(Pk[k]); return; } }
    var np = sphPoint("p", pv, po, x, y); if (!np) return;   // sphere3d: off the sphere, or t = infinity
    par = np; selW = -1; cSel = null; kSel = null; afterParam();
  });
  attachPanZoom(dov, dv, redrawD, function (x, y) {
    var q = sphPremap("d", dv, dov, x, y); if (!q) return;   // sphere3d: off the sphere
    var z = q.h ? toZ(q.h) : q, f = fate(q.h ? q.h : hz(z), par, 2000, 1e-9, F.infAttracting(par));
    $("d-cursor").textContent = "z = " + (z ? fmtc(z) : "∞") + "  fate: " + (f.k === "esc" ? "→ ∞ (" + f.n + ")" : f.k === "att" ? "→ " + (f.a ? "−1" : "+1") + " (" + f.n + ")" : f.k === "cyc" ? "attracting cycle, period " + f.p : "undetermined");
  });
  // the parameter pane's own canvas sits under the overlay; events go to the overlay
  po.style.pointerEvents = "auto";

  $("cardx").onclick = function () { $("card").style.display = "none"; };
  $("cardm").onclick = function () { $("card").classList.toggle("min"); };
  function foldSign() { $("p-fold").innerHTML = $("side").classList.contains("folded") ? "+" : "&ndash;"; }
  $("p-fold").onclick = function () { $("side").classList.toggle("folded"); foldSign(); };
  $("p-close").onclick = function () { $("side").style.display = "none"; $("p-open").style.display = "block"; };
  $("p-open").onclick = function () { $("side").style.display = ""; $("p-open").style.display = "none"; };
  function foldSignD() { $("d-fold").innerHTML = $("d-panel").classList.contains("folded") ? "+" : "&ndash;"; }
  $("d-fold").onclick = function () { $("d-panel").classList.toggle("folded"); foldSignD(); };
  $("wd").onchange = function () { showW = this.checked; drawPO(); };
  $("pu").onchange = function () { showP = this.checked; drawPO(); };
  if ($("t-good")) { $("t-good").checked = showG; $("t-good").onchange = function () { showG = this.checked; try { window.localStorage.setItem(GKEY, showG ? "1" : "0"); } catch (e) { /* no storage */ } drawPO(); }; }
  $("d-orbit").onchange = function () { showOrb = this.checked; drawDO(); };
  $("pit").oninput = function () { P.N = +this.value; $("pitv").textContent = this.value; redrawP(true); };
  $("dit").oninput = function () { Dn.N = +this.value; $("ditv").textContent = this.value; redrawD(true); };
  $("home").onclick = function () { homeView(); redrawP(false); };
  $("d-fit").onclick = function () { dv.cx = 0; dv.cy = 0; dv.r = D.dwindow; redrawD(false); };

  /* ---------- BEGIN sphere3d UI: rotation, ∞ to centre, 3D, keys, buttons ---------- */
  var sphHover = null, sphCursor = { p: null, d: null };
  function sphPane(k) { return k === "p" ? { v: pv, cv: po, redraw: redrawP } : { v: dv, cv: dov, redraw: redrawD }; }
  function sphCentre(k) { var P = sphPane(k); return SPH[k].s3 ? [0, 0] : [P.v.cx, P.v.cy]; }
  function sphRotate(k, X, fast) {
    var R = rotCompose(SPH[k].R, X);
    SPH[k].R = rotIsId(R) ? ROT_ID() : R;
    sphPane(k).redraw(!!fast); sphSync();
  }
  function sphToCentre(k, x, y) {
    var P = sphPane(k), u = null;
    if (k === "p") {   // snap to a witness or puncture within 9 px, as the clicks do
      var best = null, bd = 9;
      (showW ? D.witnesses.map(function (w) { return w.coord; }) : []).concat(shownP().map(function (q) { return q.at; })).forEach(function (z) {
        var s = pScr(z); if (!s) return; var d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = z; } });
      if (best) u = rotIsId(SPH.p.R) ? best.slice() : affH(rotInvH(SPH.p.R, [best, [1, 0]]));
    }
    if (!u) u = sphChart(k, P.v, P.cv, x, y);
    if (!u) return;
    sphRotate(k, rotTaking(sphCentre(k), u));
  }
  function sphInfToCentre(k) { sphRotate(k, rotTaking(sphCentre(k), affH(rotInvH(SPH[k].R, [[1, 0], [0, 0]])))); }
  function sphReset(k) { SPH[k].R = ROT_ID(); sphPane(k).redraw(false); sphSync(); }
  function sphSwap(k) { var P = sphPane(k); P.v.cx = 0; P.v.cy = 0; sphRotate(k, ROT_SWAP); }
  function sphSet3D(k, on) {
    on = !!on; if (on === SPH[k].s3) return;
    var P = sphPane(k);
    if (on && (P.v.cx !== 0 || P.v.cy !== 0)) {   // the flat centre faces the viewer
      var c = [P.v.cx, P.v.cy];
      P.v.r = P.v.r / (1 + c[0] * c[0] + c[1] * c[1]); P.v.cx = 0; P.v.cy = 0;
      SPH[k].R = rotCompose(SPH[k].R, rotTaking([0, 0], c));
    }
    SPH[k].s3 = on;
    P.redraw(false); sphSync();
  }
  var SPH_KEYS = [["q", "reset the rotation of the pane under the cursor (the parameter pane if neither)"],
    ["n", "swap 0 and ∞ of that pane's chart (u ↦ 1/u) and centre on the former ∞"], ["s", "3D sphere view on / off in that pane"],
    ["?", "show / hide this list"], ["drag", "pan (3D view: rotate the sphere)"], ["⌘/Ctrl + drag", "rotate the sphere of the pane (the point under the cursor follows it)"],
    ["Shift + click", "rotate the point (or dot) to the centre (3D view: to the front)"], ["wheel", "zoom (3D view: sphere larger or smaller)"],
    ["buttons", "3D: sphere view; ∞ to centre: the parameter ∞ / z = ∞ to the centre; reset rotation: the original chart"]];
  function sphHelp(show) {
    var box = $("sph-help");
    if (!box) {
      box = document.createElement("div"); box.id = "sph-help";
      box.setAttribute("style", "position:absolute;left:10px;bottom:62px;z-index:8;max-width:min(430px,calc(100% - 20px));background:rgba(250,250,248,.97);border:1px solid #bbb;" +
        "border-radius:6px;padding:6px 10px;font-size:12px;color:#222;box-shadow:0 2px 10px rgba(0,0,0,.25);display:none");
      box.innerHTML = "<b>Keys and mouse</b><table style=\"border-collapse:collapse;margin-top:4px\">" + SPH_KEYS.map(function (r) {
        return "<tr><td style=\"padding:1px 8px 1px 0;white-space:nowrap;vertical-align:top\"><kbd>" + r[0] + "</kbd></td><td>" + r[1] + "</td></tr>"; }).join("") + "</table>";
      $("view").appendChild(box);
    }
    box.style.display = (show === undefined ? box.style.display === "none" : show) ? "block" : "none";
  }
  function sphBars() {
    [["p", $("view")], ["d", $("dpane")]].forEach(function (pr) {
      var k = pr[0], bar = document.createElement("div");
      bar.id = k + "-sph"; bar.className = "sph-bar";
      bar.setAttribute("style", "position:absolute;left:8px;bottom:" + (k === "d" ? "26px" : "8px") + ";z-index:5;display:flex;flex-wrap:wrap;gap:4px;max-width:calc(100% - 16px)");
      var B = function (cls, txt, title) { return '<button type="button" class="' + cls + '" title="' + title + '" style="font-size:11.5px;padding:2px 7px;background:rgba(0,0,0,.55);color:#f2f2f2;border-color:rgba(255,255,255,.45)">' + txt + "</button>"; };
      bar.innerHTML = B("sph-3d", "3D", "3D sphere view (key s)") + B("sph-inf", "∞ to centre", "rotate ∞ to the centre") + B("sph-reset", "reset rotation", "reset the rotation (key q)") + B("sph-q", "?", "keys and mouse (key ?)");
      pr[1].appendChild(bar);
      bar.querySelector(".sph-3d").onclick = function () { sphSet3D(k, !SPH[k].s3); };
      bar.querySelector(".sph-inf").onclick = function () { sphInfToCentre(k); };
      bar.querySelector(".sph-reset").onclick = function () { sphReset(k); };
      bar.querySelector(".sph-q").onclick = function () { sphHelp(); };
    });
    sphSync();
  }
  function sphSync() {
    ["p", "d"].forEach(function (k) {
      var b = $(k + "-sph"); if (!b) return; var t = b.querySelector(".sph-3d");
      t.setAttribute("aria-pressed", SPH[k].s3 ? "true" : "false");
      t.style.background = SPH[k].s3 ? "#f2f2f2" : "rgba(0,0,0,.55)"; t.style.color = SPH[k].s3 ? "#111" : "#f2f2f2";
    });
  }
  document.addEventListener("keydown", function (e) {
    var tg = e.target && e.target.tagName;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (tg === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "range" || tg === "SELECT" || tg === "TEXTAREA") return;
    var k = sphHover || "p";
    if (e.key === "q") sphReset(k); else if (e.key === "n") sphSwap(k); else if (e.key === "s") sphSet3D(k, !SPH[k].s3); else if (e.key === "?") sphHelp(); else return;
    e.preventDefault();
  });
  sphBars();
  /* ---------- END sphere3d UI ---------- */

  // witness list
  (function () {
    var box = $("wlist"), h = [];
    D.witnesses.forEach(function (w, i) { h.push('<div data-i="' + i + '"><span class="dot" style="background:' + (LCOL[w.minL] || "#fff") + '"></span>#' + (i + 1) + " " + w.label + "</div>"); });
    box.innerHTML = h.join("");
    box.onclick = function (e) { var t = e.target.closest("div[data-i]"); if (t) selectWitness(+t.dataset.i); };
    var cnt = {}; D.witnesses.forEach(function (w) { cnt[w.minL] = (cnt[w.minL] || 0) + 1; });
    var lg = [];
    [1, 2, 3, 4].forEach(function (L) { if (cnt[L]) lg.push('<span class="sw" style="background:' + LCOL[L] + ';border:1px solid #000"></span><span>PCF witness, shortest free orbit length ' + L + " (" + cnt[L] + ")</span>"); });
    if (D.punctures.some(function (q) { return !isGood(q) && q.kind !== "special"; })) lg.push('<span class="sw" style="background:#e0262b"></span><span>puncture (the map degenerates)</span>');
    if (D.punctures.some(isGood)) lg.push('<span class="sw" style="border:1.5px dashed #7fd4ff;border-radius:50%;box-sizing:border-box"></span><span>point of good reduction (off by default; click for its card)</span>');
    if (D.punctures.some(function (q) { return q.kind === "special" && !isGood(q); })) lg.push('<span class="sw" style="background:#ff9f0a"></span><span>special point (click for its card)</span>');
    var sw = function (code, txt) { lg.push('<span class="sw" style="background:rgb(' + SymGL.hueOf(ID, code).join(",") + ')"></span><span>' + txt + "</span>"); };
    if (F.attractors) {
      sw(33, "parameter plane: the free pair \u00b1q is captured by the fixed points \u00b11 (one goes to +1, the other to \u22121); dynamical plane: basin of +1");
      sw(34, "dynamical plane only: basin of \u22121");
    }
    if (ID.charAt(0) === "S") sw(32, "free critical orbit \u2192 \u221e");
    for (var pr = 1; pr <= 7; pr++) sw(pr, "free critical orbit \u2192 attracting cycle of period " + pr + (pr === 1 && ID === "E1" ? " (also the fixed point \u221e)" : pr === 2 && ID === "E2" ? " (also the 2-cycle {0, \u221e})" : ""));
    sw(8, "the same, period 8 to 24");
    lg.push("<span></span><span>Brightness and rings: how soon the orbit comes within 0.001 (chordal distance) of its cycle and stays there, counted in iterates; bright = soon, dark = late. " +
      "Between two turns around the cycle the count is interpolated with the factor by which the last turn shrinks the distance; close to the cycle this factor is the absolute value of its multiplier. " +
      "So a component is bright at its centre and dark at its edge, where the multiplier has absolute value 1.</span>");
    lg.push('<span class="sw" style="background:rgb(18,18,18)"></span><span>undetermined within the iterates</span>');
    $("legend").innerHTML = lg.join("");
  })();

  // splitter (row layout: drag horizontally; column layout under 700 px: drag vertically)
  (function () {
    var sp = $("splitter"), view = $("view"), panes = $("panes"), on = false;
    sp.addEventListener("pointerdown", function (e) { on = true; sp.setPointerCapture(e.pointerId); });
    sp.addEventListener("pointermove", function (e) {
      if (!on) return; var r = panes.getBoundingClientRect(), col = getComputedStyle(panes).flexDirection === "column";
      var f = col ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; f = Math.max(0.15, Math.min(0.85, f));
      view.style.flexBasis = (f * 100).toFixed(1) + "%"; resize();
    });
    sp.addEventListener("pointerup", function () { on = false; });
  })();

  function resize() {
    sizeCanvas(pc); sizeCanvas(po); sizeCanvas(dc); sizeCanvas(dov);
    if (!resize.done) { $("side").classList.add("folded"); foldSign(); $("d-panel").classList.add("folded"); foldSignD(); homeView(); }   // both panels start folded
    else if (resize.home === [pv.cx, pv.cy, pv.r].join()) homeView();   // start window not moved yet: fit it to the new size
    resize.done = true;
    drawPO(); drawDO(); renderP(); renderD();
  }
  var rT = null; window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(resize, 150); });
  dv.r = D.dwindow;
  $("pit").value = P.N; $("dit").value = Dn.N; $("pitv").textContent = P.N; $("ditv").textContent = Dn.N;
  resize(); setStatus();
  if (window.ResizeObserver) new ResizeObserver(function () {   // the header can change its height after the first layout
    var r = po.parentNode.getBoundingClientRect(); if (Math.round(r.width) !== po.clientWidth || Math.round(r.height) !== po.clientHeight) { clearTimeout(rT); rT = setTimeout(resize, 50); } }).observe(po.parentNode);
  $("load").style.display = "none";
  window.__sym = { KD: KD, gl: function () { return GL; }, dynData: dynData, render: { p: renderP, d: renderD }, fate: fate, fateV: fateV, vOp: vOp, F: F, D: D, selectWitness: selectWitness, state: function () { return { par: par, selW: selW }; },
    sphere: {   // sphere3d test hooks
      state: function () { return JSON.parse(JSON.stringify({ R: SPH.p.R, D: SPH.d.R, s3: { p: SPH.p.s3, d: SPH.d.s3 }, rho: { p: sphRho("p", po), d: sphRho("d", dov) },
        pv: pv, dv: dv, size: { p: [po.clientWidth, po.clientHeight], d: [dov.clientWidth, dov.clientHeight] }, par: par, done: { p: pc.dataset.done, d: dc.dataset.done } })); },
      scr: function (k, z) { return k === "p" ? pScr(z) : dScr(z); },
      pick: function (k, x, y) { var P = sphPane(k); return sphChart(k, P.v, P.cv, x, y); },
      setView: function (k, v) { var P = sphPane(k); P.v.cx = v.cx; P.v.cy = v.cy; P.v.r = v.r; P.redraw(false); },
      setRot: function (k, R) { SPH[k].R = rotNorm(R); sphPane(k).redraw(false); },
      set3D: function (k, on) { sphSet3D(k, on); }
    } };
})();
