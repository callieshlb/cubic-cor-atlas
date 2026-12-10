/* SVG drawing of a portrait (shape + lengths) for the curve pages, the same drawing as the
 * portrait gallery (js/portraits.js, svgOf). Needs window.PortraitLayout. Browser: window.PortraitSVG. */
(function () {
  "use strict";
  var Lay = window.PortraitLayout;
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  function svgOf(s, lengths, o) {
    o = o || {};
    if (!Lay || !s) return "";
    var lay = Lay.layout(s, lengths || null);
    var bb = { x0: lay.bbox.x0, y0: lay.bbox.y0, x1: lay.bbox.x1, y1: lay.bbox.y1 };
    var parts = [], ink = "#2b2b2b";
    lay.curves.forEach(function (cv) {
      var d = "M" + cv.pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
      parts.push('<path d="' + d + '" fill="none" stroke="' + ink + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>');
      cv.heads.forEach(function (h) {
        var c = Math.cos(h.angle), sn = Math.sin(h.angle), L = 7, W = 3.4;
        var bx = h.x - L * c, by = h.y - L * sn;
        parts.push('<polygon points="' + h.x.toFixed(1) + "," + h.y.toFixed(1) + " " +
          (bx - W * sn).toFixed(1) + "," + (by + W * c).toFixed(1) + " " +
          (bx + W * sn).toFixed(1) + "," + (by - W * c).toFixed(1) + '" fill="' + ink + '"/>');
      });
    });
    lay.vertices.forEach(function (q) {
      var x = q.x.toFixed(1), y = q.y.toFixed(1);
      if (q.kind === "plain") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + ink + '"/>');
      } else if (q.kind === "join") {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="#fff" stroke="' + ink + '" stroke-width="1.5"/>');
      } else {
        parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + q.rad + '" fill="' + ink + '"/>');
        if (q.kind === "crit3") parts.push('<circle cx="' + x + '" cy="' + y + '" r="' + (q.outer - 0.6) +
          '" fill="none" stroke="' + ink + '" stroke-width="1.3"/>');
      }
      if (o.vertexLabels && q.kind !== "plain") {
        var lp = Lay.vertexLabelPos(lay, q);
        bb.x0 = Math.min(bb.x0, lp[0] - 10); bb.x1 = Math.max(bb.x1, lp[0] + 10);
        bb.y0 = Math.min(bb.y0, lp[1] - 9); bb.y1 = Math.max(bb.y1, lp[1] + 9);
        parts.push('<text x="' + lp[0].toFixed(1) + '" y="' + lp[1].toFixed(1) +
          '" font-size="12" text-anchor="middle" dominant-baseline="central" fill="' + ink + '">' +
          q.label[0] + '<tspan font-size="9" dy="3">' + q.label.slice(1) + "</tspan></text>");
      }
    });
    var pad = 4, w = bb.x1 - bb.x0 + 2 * pad, h = bb.y1 - bb.y0 + 2 * pad, scale = o.scale || 1;
    var size = o.fixedSize ? "" : ' width="' + (w * scale).toFixed(0) + '" height="' + (h * scale).toFixed(0) + '"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + (bb.x0 - pad).toFixed(1) + " " + (bb.y0 - pad).toFixed(1) +
      " " + w.toFixed(1) + " " + h.toFixed(1) + '"' + size + ' role="img" aria-label="' + esc(o.aria || "portrait drawing") + '">' +
      parts.join("") + "</svg>";
  }
  window.PortraitSVG = { svgOf: svgOf, esc: esc };
})();
