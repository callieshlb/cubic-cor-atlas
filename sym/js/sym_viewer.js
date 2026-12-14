/* Symmetric-curve viewer (S1, S2, S3): genus-0 parameter line | splitter | dynamical plane.
   One shared script; the page sets window.SYM_ID and loads data/<id>_data.js (window.SYM_DATA).
   Maps are iterated in homogeneous coordinates (X : Y), normalised each step, so infinity is an
   ordinary point. Fates: "esc" = converges to the attracting fixed point oo; "cyc p" = the orbit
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
  function fate(start, p, N, delta, infAtt) {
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
  var ATT = [[235, 120, 95], [95, 150, 235]];   // E1, E2: basins of +1 (warm) and -1 (cool), banded by arrival time
  var CYC = [[230, 75, 60], [60, 140, 230], [70, 175, 90], [190, 90, 200], [240, 170, 40], [40, 180, 180], [160, 110, 70], [120, 120, 210]];
  function colourOf(f, out) {
    if (f.k === "esc") { var t = Math.log(f.n + 1) * 1.3; var v = 0.5 + 0.5 * Math.cos(t); out[0] = 205 + 40 * v; out[1] = 200 + 38 * v; out[2] = 175 + 55 * v; return; }
    if (f.k === "att") { var b = 0.72 + 0.28 * Math.cos(Math.log(f.n + 1) * 2.2), A0 = ATT[f.a]; out[0] = A0[0] * b; out[1] = A0[1] * b; out[2] = A0[2] * b; return; }
    if (f.k === "cyc") { var c = CYC[(f.p - 1) % CYC.length]; out[0] = c[0]; out[1] = c[1]; out[2] = c[2]; return; }
    out[0] = 22; out[1] = 22; out[2] = 26;
  }

  /* ---------- state ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var par = D.start.slice();                     // current parameter
  var pv = { cx: D.window[0], cy: D.window[1], r: D.window[2] };   // param view: centre, half-height
  var dv = { cx: 0, cy: 0, r: 2 };
  var P = { N: 300, delta: 1e-4 }, Dn = { N: 200, delta: 1e-4 };
  var pc = $("pc"), po = $("po"), dc = $("dc"), dov = $("do");
  var showW = true, showP = true, showOrb = true, selW = -1;
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function sizeCanvas(cv) { var r = cv.parentNode.getBoundingClientRect(); var w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height)); cv.style.width = w + "px"; cv.style.height = h + "px"; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); return [w, h]; }
  function toPlane(v, cv, x, y) { var w = cv.clientWidth, h = cv.clientHeight, sc = v.r / (h / 2); return [v.cx + (x - w / 2) * sc, v.cy - (y - h / 2) * sc]; }
  function toScreen(v, cv, z) { var w = cv.clientWidth, h = cv.clientHeight, sc = (h / 2) / v.r; return [w / 2 + (z[0] - v.cx) * sc, h / 2 - (z[1] - v.cy) * sc]; }

  // progressive renderer: coarse (step 4) then full, in time slices
  function makeRenderer(cv, viewObj, pixFate) {
    var token = 0;
    return function () {
      var my = ++token, ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
      var img = ctx.createImageData(W, H), dat = img.data, col = [0, 0, 0];
      var passes = [6, 1], pi = 0, row = 0;
      function slice() {
        if (my !== token) return;
        var t0 = performance.now(), stp = passes[pi];
        while (row < H && performance.now() - t0 < 24) {
          for (var x = 0; x < W; x += stp) {
            var z = toPlane(viewObj, cv, (x + stp / 2) / dpr, (row + stp / 2) / dpr);
            colourOf(pixFate(z), col);
            for (var yy = row; yy < Math.min(row + stp, H); yy++) for (var xx = x; xx < Math.min(x + stp, W); xx++) {
              var o = (yy * W + xx) * 4; dat[o] = col[0]; dat[o + 1] = col[1]; dat[o + 2] = col[2]; dat[o + 3] = 255;
            }
          }
          row += stp;
        }
        ctx.putImageData(img, 0, 0);
        if (row >= H) { if (++pi >= passes.length) { cv.dataset.done = "1"; return; } row = 0; }
        requestAnimationFrame(slice);
      }
      cv.dataset.done = "0";
      requestAnimationFrame(slice);
    };
  }
  var renderP = makeRenderer(pc, pv, function (z) {
    if (Math.hypot(z[0], z[1]) < 1e-12) return { k: "none" };
    var keep = cSel; cSel = null;
    try {
      var c0 = F.freeCrit(z)[0], r = fate(hz(c0), z, P.N, P.delta, F.infAttracting(z));
      if (r.k === "att") r.a = 0;   // which of +-1 receives q depends on the branch of q (-q goes to the other): gauge, one colour
      return r;
    } finally { cSel = keep; }
  });
  var renderD = makeRenderer(dc, dv, function (z) { return fate(hz(z), par, Dn.N, Dn.delta, F.infAttracting(par)); });

  /* ---------- overlays ---------- */
  function lenOf(w) { return w.minL; }
  var LCOL = { 1: "#ffffff", 2: "#ffd23c", 3: "#ff6ad5", 4: "#3cf0ff" };
  function drawPO() {
    var ctx = po.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, po.width, po.height);
    if (showP) D.punctures.forEach(function (q) {
      var s = toScreen(pv, po, q.at); ctx.beginPath(); ctx.arc(s[0], s[1], 5, 0, 7); ctx.fillStyle = q.kind === "special" ? "#ff9f0a" : "#e0262b"; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#fff"; ctx.stroke();
    });
    if (showW) D.witnesses.forEach(function (w, i) {
      var s = toScreen(pv, po, w.coord); ctx.beginPath(); ctx.arc(s[0], s[1], i === selW ? 5.5 : 3.6, 0, 7);
      ctx.fillStyle = LCOL[lenOf(w)] || "#fff"; ctx.fill(); ctx.lineWidth = i === selW ? 2 : 1; ctx.strokeStyle = "#000"; ctx.stroke();
    });
    var s = toScreen(pv, po, par); ctx.strokeStyle = "#000"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s[0] - 7, s[1]); ctx.lineTo(s[0] + 7, s[1]); ctx.moveTo(s[0], s[1] - 7); ctx.lineTo(s[0], s[1] + 7); ctx.stroke();
    ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.stroke();
  }
  var CC = ["#ff3b30", "#34c759", "#0a84ff"];
  function orbitPts(z0, n) {
    if (F.cOf) F._c = F.cOf(par);
    var s = hz(z0), out = [z0];
    for (var i = 0; i < n; i++) { F.step(s, par); if (s[0] !== s[0]) break; out.push(toZ(s)); }
    return out;
  }
  function drawDO() {
    var ctx = dov.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, dov.width, dov.height);
    var fc = F.freeCrit(par);
    fc.forEach(function (c, i) {
      if (showOrb) {
        var pts = orbitPts(c, 60); ctx.strokeStyle = CC[i]; ctx.globalAlpha = 0.5; ctx.lineWidth = 1; ctx.beginPath();
        var first = true; pts.forEach(function (z) { if (!z) { first = true; return; } var s = toScreen(dv, dov, z); if (first) ctx.moveTo(s[0], s[1]); else ctx.lineTo(s[0], s[1]); first = false; }); ctx.stroke();
        ctx.globalAlpha = 1; pts.forEach(function (z, k) { if (!z || k === 0) return; var s = toScreen(dv, dov, z); ctx.fillStyle = CC[i]; ctx.fillRect(s[0] - 1.5, s[1] - 1.5, 3, 3); });
      }
      var s = toScreen(dv, dov, c); ctx.beginPath(); ctx.arc(s[0], s[1], 5, 0, 7); ctx.fillStyle = CC[i]; ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "12px system-ui, sans-serif"; ctx.fillText(F.critNames[i], s[0] + 7, s[1] - 6);
    });
    F.otherCrit(par).forEach(function (o) {
      if (o.inf) return; var s = toScreen(dv, dov, o.z); ctx.beginPath(); ctx.arc(s[0], s[1], 4, 0, 7); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.fillText(o.name + (ID === "S2" ? " (→∞)" : ""), s[0] + 7, s[1] + 14);
    });
  }
  function fmt(x) { return (x >= 0 ? " " : "") + x.toPrecision(10); }
  function fmtc(z) { return fmt(z[0]) + (z[1] < 0 ? " - " : " + ") + Math.abs(z[1]).toPrecision(10) + "i"; }
  function setStatus() {
    var fc = F.freeCrit(par), ia = F.infAttracting(par), lines = [];
    lines.push(F.coord + " = " + fmtc(par));
    if (F.cOf) { var cc = F.cOf(par); lines.push("c = " + fmtc(cc) + (ID === "E2" ? "  (\u03c1 = multiplier of the 2-cycle {0,\u221e})" : "  (\u03c3 = f\u2032(0) + multiplier at \u221e)")); }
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
    L.push((w.other.indexOf("\n") >= 0 ? "other critical points: " : "other critical point: ") + w.other);
    if (w.extra) w.extra.forEach(function (x) { L.push(x); });
    L.push("");
    L.push("portrait (postcritical vertices v_j; f: v -> f(v); " + F.sigmaName.split("  ")[0] + "):");
    w.verts.forEach(function (v, j) {
      var tags = [];
      w.critv.forEach(function (cv) { if (cv.v === j) tags.push(cv.name); });
      L.push("  v" + j + " = " + (v === "oo" ? "∞" : fmtc(v)) + "  -> v" + w.edges[j] + (tags.length ? "   [" + tags.join(", ") + "]" : ""));
    });
    L.push("sigma on vertices: " + cyclesOf(w.sigma));
    L.push("");
    L.push("source: " + D.source);
    return L.join("\n");
  }
  function selectWitness(i) {
    selW = i; var w = D.witnesses[i]; par = w.coord.slice(); cSel = w.cpar ? w.cpar.slice() : null;
    openCard(D.short + " witness #" + (i + 1) + "  " + w.label, witnessCard(i));
    afterParam();
  }
  function punctureCard(q) { openCard((q.kind === "special" ? "Special point " : "Puncture ") + F.coord + " = " + q.name, q.text); }

  /* ---------- interaction ---------- */
  function afterParam() { drawPO(); setStatus(); drawDO(); renderD(); }
  function attachPanZoom(cv, viewObj, redraw, onClick) {
    var drag = null;
    cv.addEventListener("pointerdown", function (e) { cv.setPointerCapture(e.pointerId); drag = { x: e.offsetX, y: e.offsetY, cx: viewObj.cx, cy: viewObj.cy, moved: false }; });
    cv.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = e.offsetX - drag.x, dy = e.offsetY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      if (drag.moved) { var sc = viewObj.r / (cv.clientHeight / 2); viewObj.cx = drag.cx - dx * sc; viewObj.cy = drag.cy + dy * sc; redraw(true); }
    });
    cv.addEventListener("pointerup", function (e) { if (drag && !drag.moved) onClick(e.offsetX, e.offsetY); else if (drag) redraw(false); drag = null; });
    cv.addEventListener("wheel", function (e) {
      e.preventDefault(); var z = toPlane(viewObj, cv, e.offsetX, e.offsetY), f = Math.exp(e.deltaY * 0.0015);
      viewObj.r *= f; viewObj.cx = z[0] + (viewObj.cx - z[0]) * f; viewObj.cy = z[1] + (viewObj.cy - z[1]) * f; redraw(false);
    }, { passive: false });
  }
  var pTimer = null;
  function redrawP(fast) { drawPO(); clearTimeout(pTimer); pTimer = setTimeout(renderP, fast ? 120 : 0); }
  var dTimer = null;
  function redrawD(fast) { drawDO(); clearTimeout(dTimer); dTimer = setTimeout(renderD, fast ? 120 : 0); }
  attachPanZoom(po, pv, redrawP, function (x, y) {
    if (showW) { var best = -1, bd = 9; D.witnesses.forEach(function (w, i) { var s = toScreen(pv, po, w.coord), d = Math.hypot(s[0] - x, s[1] - y); if (d < bd) { bd = d; best = i; } }); if (best >= 0) { selectWitness(best); return; } }
    if (showP) { for (var k = 0; k < D.punctures.length; k++) { var s = toScreen(pv, po, D.punctures[k].at); if (Math.hypot(s[0] - x, s[1] - y) < 9) { punctureCard(D.punctures[k]); return; } } }
    par = toPlane(pv, po, x, y); selW = -1; cSel = null; afterParam();
  });
  attachPanZoom(dov, dv, redrawD, function (x, y) {
    var z = toPlane(dv, dov, x, y), f = fate(hz(z), par, 2000, 1e-9, F.infAttracting(par));
    $("d-cursor").textContent = "z = " + fmtc(z) + "  fate: " + (f.k === "esc" ? "→ ∞ (" + f.n + ")" : f.k === "att" ? "→ " + (f.a ? "−1" : "+1") + " (" + f.n + ")" : f.k === "cyc" ? "attracting cycle, period " + f.p : "undetermined");
  });
  // the parameter pane's own canvas sits under the overlay; events go to the overlay
  po.style.pointerEvents = "auto";

  $("cardx").onclick = function () { $("card").style.display = "none"; };
  $("cardm").onclick = function () { $("card").classList.toggle("min"); };
  $("p-fold").onclick = function () { $("side").classList.toggle("folded"); };
  $("p-close").onclick = function () { $("side").style.display = "none"; $("p-open").style.display = "block"; };
  $("p-open").onclick = function () { $("side").style.display = ""; $("p-open").style.display = "none"; };
  $("d-fold").onclick = function () { $("d-panel").classList.toggle("folded"); };
  $("wd").onchange = function () { showW = this.checked; drawPO(); };
  $("pu").onchange = function () { showP = this.checked; drawPO(); };
  $("d-orbit").onchange = function () { showOrb = this.checked; drawDO(); };
  $("pit").oninput = function () { P.N = +this.value; $("pitv").textContent = this.value; redrawP(true); };
  $("dit").oninput = function () { Dn.N = +this.value; $("ditv").textContent = this.value; redrawD(true); };
  $("home").onclick = function () { pv.cx = D.window[0]; pv.cy = D.window[1]; pv.r = D.window[2]; redrawP(false); };
  $("d-fit").onclick = function () { dv.cx = 0; dv.cy = 0; dv.r = D.dwindow; redrawD(false); };

  // witness list
  (function () {
    var box = $("wlist"), h = [];
    D.witnesses.forEach(function (w, i) { h.push('<div data-i="' + i + '"><span class="dot" style="background:' + (LCOL[w.minL] || "#fff") + '"></span>#' + (i + 1) + " " + w.label + "</div>"); });
    box.innerHTML = h.join("");
    box.onclick = function (e) { var t = e.target.closest("div[data-i]"); if (t) selectWitness(+t.dataset.i); };
    var cnt = {}; D.witnesses.forEach(function (w) { cnt[w.minL] = (cnt[w.minL] || 0) + 1; });
    var lg = [];
    [1, 2, 3, 4].forEach(function (L) { if (cnt[L]) lg.push('<span class="sw" style="background:' + LCOL[L] + ';border:1px solid #000"></span><span>PCF witness, shortest free orbit length ' + L + " (" + cnt[L] + ")</span>"); });
    lg.push('<span class="sw" style="background:#e0262b"></span><span>puncture (the map degenerates)</span>');
    if (D.punctures.some(function (q) { return q.kind === "special"; })) lg.push('<span class="sw" style="background:#ff9f0a"></span><span>special point (click for its card)</span>');
    if (F.attractors) {
      lg.push('<span class="sw" style="background:rgb(235,120,95)"></span><span>parameter plane: the free pair ±q is captured by the fixed points ±1 (one goes to +1, the other to −1); dynamical plane: basin of +1. Bands: arrival time</span>');
      lg.push('<span class="sw" style="background:rgb(95,150,235)"></span><span>dynamical plane only: basin of −1</span>');
    }
    lg.push('<span class="sw" style="background:rgb(230,225,200)"></span><span>free critical orbit → ∞' + (ID === "E2" ? " (E2: the 2-cycle {0,∞} shows as a cycle of period 2)" : "") + ' (bands: escape time)</span>');
    CYC.slice(0, 4).forEach(function (c, i) { lg.push('<span class="sw" style="background:rgb(' + c.join(",") + ')"></span><span>free critical orbit → attracting cycle of period ' + (i + 1) + (i === 3 ? " (further periods: further colours)" : "") + "</span>"); });
    lg.push('<span class="sw" style="background:rgb(22,22,26)"></span><span>undetermined within the iterates</span>');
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
    if (window.innerWidth < 900 && !resize.done) { $("side").classList.add("folded"); }
    resize.done = true;
    drawPO(); drawDO(); renderP(); renderD();
  }
  var rT = null; window.addEventListener("resize", function () { clearTimeout(rT); rT = setTimeout(resize, 150); });
  dv.r = D.dwindow;
  $("pitv").textContent = P.N; $("ditv").textContent = Dn.N;
  resize(); setStatus();
  $("load").style.display = "none";
  window.__sym = { fate: fate, F: F, D: D, selectWitness: selectWitness, state: function () { return { par: par, selW: selW }; } };
})();
