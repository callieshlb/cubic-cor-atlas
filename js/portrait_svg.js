/* SVG drawing of a portrait (shape + lengths), used by the portrait gallery (js/portraits.js) and the
 * curve pages. Needs window.PortraitLayout; window.PortraitCore only for o.fibres.
 * Browser: window.PortraitSVG.
 *
 * svgOf(shape, lengths, o): lengths null = the reduced drawing (every arrow one step). Options:
 *   arrowLabels   letters a, b, ... on the arrows
 *   vertexLabels  names c1, j1 of the essential points
 *   degrees       "all": on every step the local degree of the map at its source (1's lighter);
 *                 "crit": only the 2's and 3's
 *   fibres        true: at every point with an arrow into it, its fibre, e.g. (2*,1)
 *   grey, badVertex, highlightArrow, fixedSize, scale, aria
 * Labels are placed by PortraitLayout.annotate (no label on a vertex or on another label). */
(function () {
  "use strict";
  var Lay = window.PortraitLayout;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var INK = "#2b2b2b", GREY = "#9a9a9a", ACCENT = "#1f4fa3", BAD = "#b03a2e";

  function svgOf(s, lengths, o) {
    o = o || {};
    if (!Lay || !s) return "";
    var lay = Lay.layout(s, lengths || null);
    var fib = null;
    if (o.fibres && lengths && window.PortraitCore) {
      fib = {};
      window.PortraitCore.fibreProfile(s, lengths).byVertex.forEach(function (f, v) { if (f) fib[v] = f.text; });
    }
    var ann = Lay.annotate(lay, s, lengths || null, { letters: !!o.arrowLabels, vertexLabels: !!o.vertexLabels,
                                                       degrees: o.degrees || null, fibres: fib });
    var bb = ann.bbox, parts = [];
    var ink = o.grey ? GREY : INK;
    lay.curves.forEach(function (cv) {
      var d = "M" + cv.pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
      var hl = o.highlightArrow === cv.arrow, col = hl ? ACCENT : ink;
      parts.push('<path class="arr" data-arrow="' + cv.arrow + '" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' +
                 (hl ? 2.2 : 1.4) + '" stroke-linejoin="round" stroke-linecap="round"/>');
      cv.heads.forEach(function (h) {
        var c = Math.cos(h.angle), sn = Math.sin(h.angle), L = 7, W = 3.4;
        var bx = h.x - L * c, by = h.y - L * sn;
        parts.push('<polygon class="arh" data-arrow="' + cv.arrow + '" points="' + h.x.toFixed(1) + "," + h.y.toFixed(1) + " " +
          (bx - W * sn).toFixed(1) + "," + (by + W * c).toFixed(1) + " " +
          (bx + W * sn).toFixed(1) + "," + (by - W * c).toFixed(1) + '" fill="' + col + '"/>');
      });
    });
    lay.vertices.forEach(function (q) {
      var x = q.x.toFixed(1), y = q.y.toFixed(1);
      var bad = o.badVertex === q.v;
      var col = bad ? BAD : ink;
      if (q.kind === "plain") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + col + '"/>');
      } else if (q.kind === "join") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="#fff" stroke="' + col + '" stroke-width="1.5"/>');
      } else {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + col + '"/>');
        if (q.kind === "crit3") parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + (q.outer - 0.6) +
          '" fill="none" stroke="' + col + '" stroke-width="1.3"/>');
      }
      if (bad) parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + (q.outer + 4) +
        '" fill="none" stroke="' + BAD + '" stroke-width="1.5" stroke-dasharray="3 2"/>');
    });
    var badFibre = {};
    if (o.badVertex !== null && o.badVertex !== undefined) badFibre[o.badVertex] = true;
    ann.labels.forEach(function (l) {
      var x = l.x.toFixed(1), y = l.y.toFixed(1);
      var base = '<text x="' + x + '" y="' + y + '" font-size="' + l.size + '" text-anchor="middle" dominant-baseline="central"';
      if (l.kind === "letter") {
        parts.push(base + ' class="lt" data-arrow="' + l.arrow + '" font-style="italic" fill="' + (o.grey ? GREY : "#6b6b6b") + '">' +
          esc(l.text) + "</text>");
      } else if (l.kind === "vertex") {
        var bad = o.badVertex === l.v;
        parts.push(base + ' fill="' + (bad ? BAD : ink) + '">' + esc(l.text.charAt(0)) + '<tspan font-size="9" dy="3">' +
          esc(l.text.slice(1)) + "</tspan></text>");
      } else if (l.kind === "degree") {
        var strong = l.deg >= 2;
        parts.push(base + ' class="dg" data-arrow="' + l.arrow + '" font-weight="' + (strong ? 700 : 400) + '" fill="' +
          (o.grey ? GREY : strong ? ACCENT : "#a9a9a9") + '">' + l.deg + "</text>");
      } else if (l.kind === "fibre") {
        var light = l.text === "(1*,1,1)";
        parts.push(base + ' class="fb" fill="' + (badFibre[l.v] ? BAD : o.grey ? GREY : light ? "#a39b85" : "#6b4f00") + '">' +
          esc(l.text) + "</text>");
      }
    });
    var pad = 4, w = bb.x1 - bb.x0 + 2 * pad, h = bb.y1 - bb.y0 + 2 * pad, scale = o.scale || 1;
    var size = o.fixedSize ? "" : ' width="' + (w * scale).toFixed(0) + '" height="' + (h * scale).toFixed(0) + '"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (bb.x0 - pad).toFixed(1) + " " + (bb.y0 - pad).toFixed(1) +
      " " + w.toFixed(1) + " " + h.toFixed(1) + '"' + size + ' role="img" aria-label="' + esc(o.aria || "portrait drawing") + '"' +
      (o.grey ? ' opacity="0.75"' : "") + ">" + parts.join("") + "</svg>";
  }
  window.PortraitSVG = { svgOf: svgOf, esc: esc };
})();
