/* Reduced portraits of the symmetric curves (data/symmetry_data.js). cv.tailDeg: local degree written on the tails (default 2). Needs PortraitLayout and PortraitSVG for the finite part.
 * Browser: window.SymmetryPortrait.
 *
 * A free critical point has an infinite orbit, drawn as a tail: the critical point (filled), the next points (open circles, as in the
 * merge portraits), a dotted continuation. Tails that the symmetry carries onto each other have one colour and carry the relation in
 * writing, c2 = -c1; colour is never the only sign. In a twisted case the relation changes along the orbit, and it is written at every
 * step until it repeats. Unrelated classes of tails get different colours. */
(function () {
  "use strict";
  var W = window, INK = "#2b2b2b", ACCENT = "#1f4fa3";
  var COLOURS = ["#d55e00", "#0072b2", "#cc79a7"];   // checked for colour vision deficiency (runs/2026-12-21-symmetry-tab/logs/palette.txt)
  var OPS = { "id": ["", ""], "-": ["−", ""], "1/": ["1/", ""], "-1/": ["−1/", ""], "w": ["ω", ""], "w2": ["ω²", ""] };
  var ON_Z = { "id": "z", "-": "−z", "1/": "1/z", "-1/": "−1/z", "w": "ωz", "w2": "ω²z" };
  var SUB = "₀₁₂₃₄", SUP = ["", "", "²", "³", "⁴"];
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };

  /* the operation relating f^n of a point to f^n of the first point of its class */
  function opAt(cv, op, n) { for (var k = 0; k < n; k++) op = op === "id" ? "id" : cv.phi[op]; return op; }
  /* steps until every relation repeats: 1 when f commutes with the symmetry */
  function period(cv) {
    var ops = cv.tails.reduce(function (a, t) { return a.concat(t); }, []);
    for (var n = 1; n < 13; n++) if (ops.every(function (o) { return opAt(cv, o, n) === o; })) return n;
    return null;
  }
  function point(n, c) { return n === 0 ? c : "f" + SUP[n] + "(" + c + ")"; }
  /* all tails with their labels: [{colour, ops, name, labels}]; labels[n] is written at the n-th point ("" = nothing) */
  function tails(cv) {
    var p = period(cv), out = [], i = 0;
    cv.tails.forEach(function (cls, k) {
      var first = "c" + SUB[i + 1];
      cls.forEach(function (op) {
        var name = "c" + SUB[++i], labels = [];
        for (var n = 0; n <= (p > 1 ? p : 1); n++) {
          var v = OPS[opAt(cv, op, n)][0] + point(n, first);
          labels.push(n === 0 ? (op === "id" ? name : name + " = " + v) : p > 1 ? v : "");
        }
        out.push({ colour: COLOURS[k % COLOURS.length], op: op, cls: k, name: name, labels: labels });
      });
    });
    return out;
  }

  function text(x, y, s, size, o) {
    o = o || {};
    return '<text class="' + (o.cls || "sl") + '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + size + '" text-anchor="' + (o.anchor || "middle") +
      '" dominant-baseline="central" fill="' + (o.fill || INK) + '"' + (o.bold ? ' font-weight="700"' : "") + ">" + esc(s) + "</text>";
  }
  function head(x, y, col) { return '<polygon points="' + x + "," + y + " " + (x - 7) + "," + (y - 3.4) + " " + (x - 7) + "," + (y + 3.4) + '" fill="' + col + '"/>'; }
  /* one tail from (0, y); returns {svg, w} */
  function tail(t, y, step, o) {
    var n = t.labels.length - 1, s = "", x;
    for (var k = 0; k < n; k++) {
      var a = k * step + (k ? 6.5 : 7), b = (k + 1) * step - 6.7;
      s += '<path d="M' + a + " " + y + " L" + (b - 5) + " " + y + '" stroke="' + t.colour + '" stroke-width="1.8" fill="none"/>' + head(b, y, t.colour);
    }
    if (o.labels) s += text(step / 2, y + 9, String(o.deg || 2), 10, { fill: ACCENT, bold: true, cls: "dg" });
    s += '<circle class="vx" cx="0" cy="' + y + '" r="6" fill="' + t.colour + '"/>';
    for (k = 1; k <= n; k++) s += '<circle class="vx" cx="' + k * step + '" cy="' + y + '" r="5" fill="#fff" stroke="' + t.colour + '" stroke-width="1.8"/>';
    x = n * step + 9;
    s += '<path d="M' + x + " " + y + " L" + (x + 24) + " " + y + '" stroke="' + t.colour + '" stroke-width="2" stroke-dasharray="0.5 4.5" stroke-linecap="round" fill="none"/>';
    if (o.labels) t.labels.forEach(function (l, k) { if (l) s += text(k * step, y - 16, l, 13); });
    return { svg: s, w: x + 26 };
  }
  /* the finite part, drawn by the gallery's own code; the names c1, j1 are replaced by the points themselves */
  function finite(f, labels) {
    if (!f) return null;
    var shape = { weights: f.weights, next: f.next, r: f.next.length }, s = W.PortraitSVG.svgOf(shape, null, { degrees: "crit", vertexLabels: labels, aria: "finite part" });
    var nc = f.weights.filter(function (w) { return w > 1; }).length;
    if (labels) s = s.replace(/>([cj])<tspan[^>]*>(\d+)<\/tspan><\/text>/g, function (m, a, d) { return ' class="sl">' + esc(f.labels[a === "c" ? d - 1 : nc + (+d) - 1]) + "</text>"; });
    var m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)" width="[^"]*" height="[^"]*" role="img" aria-label="[^"]*"/.exec(s);
    return { w: +m[3], h: +m[4], at: function (x, y) { return s.replace(m[0], m[0].replace(/ role="img" aria-label="[^"]*"/, "").replace(/width="[^"]*" height="[^"]*"/, 'x="' + x + '" y="' + y + '" width="' + m[3] + '" height="' + m[4] + '"')); } };
  }
  /* finite part and tails side by side, or one above the other when the finite part is wide */
  function compose(fin, rows, o) {
    var step = o.step, gap = o.labels ? 44 : 22, top = o.labels ? 27 : 9, left = o.labels ? 40 : 9;
    var body = "", w = 0, h = top + gap * (rows.length - 1) + (o.labels ? 18 : 9);
    rows.forEach(function (t, i) { var r = tail(t, top + gap * i, step, o); body += r.svg; w = Math.max(w, r.w); });
    if (o.under) { body += text(-6, h + 6, o.under, 12.5, { anchor: "start" }); h += 18; w = Math.max(w, o.under.length * 6.6 - 6); }
    var below = fin && fin.w > 170, fw = fin ? fin.w : 0, fh = fin ? fin.h : 0, TW, TH, fx = 0, fy = 0, tx = left, ty = 0;
    if (!fin) { TW = left + w; TH = h; }
    else if (below) { TW = Math.max(fw, left + w); TH = fh + 4 + h; fx = (TW - fw) / 2; tx = (TW - w - left) / 2 + left; ty = fh + 4; }
    else { TW = fw + 8 + left + w; TH = Math.max(fh, h); fy = (TH - fh) / 2; tx = fw + 8 + left; ty = (TH - h) / 2; }
    TW = Math.ceil(TW + 2); TH = Math.ceil(TH + 2);
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + TW + " " + TH + '"' + (o.fixed ? "" : ' width="' + TW + '" height="' + TH + '"') +
      ' role="img" aria-label="' + esc(o.aria) + '" style="font-family:-apple-system,system-ui,sans-serif">' + (fin ? fin.at(fx.toFixed(1), fy.toFixed(1)) : "") +
      '<g transform="translate(' + tx.toFixed(1) + " " + ty.toFixed(1) + ')">' + body + "</g></svg>";
  }
  function relationText(cv) { return tails(cv).filter(function (t) { return t.op !== "id"; }).map(function (t) { return t.labels[0]; }).join(", "); }

  /* mode: "full" (colours and labels), "small" (no text, for lists), "folded" (one tail per class), "quotient" */
  function svgOf(cv, mode) {
    var ts = tails(cv), p = period(cv);
    if (mode === "small") {
      ts.forEach(function (t) { t.labels = ["", ""]; });
      return compose(finite(cv.finite, false), ts, { step: 34, labels: false, fixed: true, aria: "reduced portrait of " + cv.id + ": " + relationText(cv) });
    }
    if (mode === "folded") {
      var reps = cv.tails.map(function (cls, k) { var t = ts.filter(function (x) { return x.cls === k; })[0]; return { colour: t.colour, labels: [t.name, ""] }; });
      var under = cv.tails.map(function (cls) { return "stands for " + cls.length + ": " + cls.map(function (o) { return ON_Z[o].replace("z", cv.id === "S1" ? "w" : "z"); }).join(", "); }).join("; ");
      return compose(finite(cv.fold, true), reps, { step: 56, labels: true, deg: cv.tailDeg, under: under, aria: "folded portrait of " + cv.id });
    }
    if (mode === "quotient") {
      return compose(finite(cv.quotient, false), [{ colour: COLOURS[0], labels: ["π(c₁)", ""] }], { step: 56, labels: true, deg: cv.tailDeg, aria: "portrait " + cv.quotient.census + " of the quotient map" });
    }
    return compose(finite(cv.finite, true), ts, { step: p > 1 ? 80 : 62, labels: true, deg: cv.tailDeg,
      aria: "reduced portrait of " + cv.id + ": " + ts.length + " free critical points, " + relationText(cv) });
  }

  /* the figure with its text, for the curve's page, symmetric.html and portraits.html; base = "" or "../" */
  function figureHTML(cv, base) {
    var p = period(cv), q = cv.quotient, n = cv.tails[0].length;
    return '<div class="symfig" data-sym="' + cv.id + '"><div class="sympic">' + svgOf(cv, "full") + "</div>" +
      "<p>" + (cv.tails.length === 1 ? "The " + ["", "", "two", "three", "four"][n] + " free critical points are related, so their tails share a colour" : "Tails of one colour are related") +
      ". " + esc(cv.rule) + (p > 1 ? ": the relation changes at each step and repeats after " + p + " steps." : ": the same relation holds at every step.") + " Here " + esc(cv.c1) + ".</p>" +
      '<details class="symfold"><summary>Folded by the symmetry</summary><div class="sympic">' + svgOf(cv, "folded") + "</div>" +
      "<p>With π = " + esc(q.pi) + ", π(f) = g(π) for a cubic map g with one free critical point, π(c₁). The finite part of g has portrait " +
      '<a href="' + base + q.href + '">' + q.census + "</a>:</p>" + '<div class="sympic">' + svgOf(cv, "quotient") + "</div></details></div>";
  }
  var CSS = ".symfig { font-size:12.5px; } .symfig p { margin:4px 0 6px; } .symfig .sympic { background:#fff; border:1px solid #d9d9d9; border-radius:4px; padding:6px; margin:4px 0; }" +
    " .symfig .sympic svg { display:block; max-width:100%; height:auto; margin:0 auto; } .symfig summary { cursor:pointer; } .symfig summary, .symfig a { color:#1f4fa3; }";
  function css() { if (document.getElementById("symfig-css")) return; var st = document.createElement("style"); st.id = "symfig-css"; st.textContent = CSS; document.head.appendChild(st); }
  /* fills every element with data-symfig="S1" ... on the page; unfolded: with the folded version open */
  function fill(base, unfolded) {
    css();
    Array.prototype.forEach.call(document.querySelectorAll("[data-symfig]"), function (el) {
      var cv = W.SYMMETRY_DATA.curves.filter(function (c) { return c.id === el.getAttribute("data-symfig"); })[0];
      if (cv) el.innerHTML = figureHTML(cv, base);
      if (cv && unfolded) el.querySelector("details").open = true;
    });
  }
  W.SymmetryPortrait = { svgOf: svgOf, figureHTML: figureHTML, fill: fill, css: css, tails: tails, period: period, relationText: relationText, COLOURS: COLOURS };
})();
