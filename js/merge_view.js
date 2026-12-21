/* Merge portraits on the portraits page (2026-12-15). Needs window.MERGE_DATA (data/merge_data.js), PortraitLayout and
 * PortraitSVG. Browser: window.MergeView.
 *
 * A merge shape has one root vertex rho with no finite arrow: its orbit continues as the infinite orbit (next[rho] = -1).
 * Drawing (the owner's ruling T2): rho, then one drawn point f(rho), then a dotted continuation. It reuses the gallery's
 * drawing: the shape gets one extra vertex t (weight 1) with rho -> t and a loop at t; the loop is then removed from the
 * picture and replaced by a dotted continuation, so t reads as the next point of an infinite orbit and not as a fixed point.
 * Vertex names as in the census text (shapes.md): critical vertices c1[d], c2[d], ... (d the local degree) and the other
 * essential vertices j1, j2, ..., in the order of the census. */
(function () {
  "use strict";
  var MD = window.MERGE_DATA, Lay = window.PortraitLayout, SVG = window.PortraitSVG;
  if (!MD || !Lay || !SVG) return;
  var esc = SVG.esc;

  function names(s) {
    var c = 0, j = 0;
    return s.weights.map(function (w) { return w > 1 ? "c" + (++c) + "[" + w + "]" : "j" + (++j); });
  }
  function arrowsText(s) {
    var nm = names(s), out = [];
    s.next.forEach(function (t, i) { if (t >= 0) out.push(nm[i] + " → " + nm[t]); });
    return (out.length ? out.join(", ") + "; " : "") + nm[s.rho] + " → infinite orbit";
  }
  function augmented(s) {
    var r = s.next.length, next = s.next.slice();
    next[s.rho] = r; next.push(r);
    return { id: "merge-" + s.name, stratum: s.family, weights: s.weights.concat([1]), next: next, r: r + 1 };
  }
  function svgOf(s, aria) {
    var aug = augmented(s), r = s.next.length;
    var svg = SVG.svgOf(aug, null, { fixedSize: true, degrees: "crit", aria: aria || "merge portrait" });
    var lay = Lay.layout(aug, null), P = {}, i;
    lay.vertices.forEach(function (q) { P[q.v] = q; });
    var a = P[s.rho], t = P[r];
    if (!a || !t) return svg;
    /* drop the loop at t (its path and arrow heads) */
    svg = svg.replace(new RegExp('<path class="arr" data-arrow="' + r + '"[^>]*/>', "g"), "")
             .replace(new RegExp('<polygon class="arh" data-arrow="' + r + '"[^>]*/>', "g"), "");
    /* dotted continuation from t, away from rho */
    var dx = t.x - a.x, dy = t.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= L; dy /= L;
    var x0 = t.x + dx * 6, y0 = t.y + dy * 6, x1 = t.x + dx * 26, y1 = t.y + dy * 26;
    var add = '<path class="tail" d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + " L" + x1.toFixed(1) + " " + y1.toFixed(1) +
      '" fill="none" stroke="#2b2b2b" stroke-width="1.4" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>';
    svg = svg.replace("</svg>", add + "</svg>");
    /* widen the viewBox to hold the continuation */
    var m = /viewBox="([-\d.]+) ([-\d.]+) ([-\d.]+) ([-\d.]+)"/.exec(svg);
    if (m) {
      var vx = +m[1], vy = +m[2], vw = +m[3], vh = +m[4], pad = 4;
      var nx0 = Math.min(vx, x1 - pad), ny0 = Math.min(vy, y1 - pad);
      var nx1 = Math.max(vx + vw, x1 + pad), ny1 = Math.max(vy + vh, y1 + pad);
      svg = svg.replace(m[0], 'viewBox="' + nx0.toFixed(1) + " " + ny0.toFixed(1) + " " + (nx1 - nx0).toFixed(1) + " " +
        (ny1 - ny0).toFixed(1) + '"');
    }
    return svg;
  }
  /* families shown in a view of the portraits page; "all" counts A1, A2 and B2 (every B1 merge portrait is also an A2 one,
   * and poly3 is a view inside A2) */
  function familiesOf(viewKey) { return viewKey === "all" ? ["A1", "A2", "B2"] : [viewKey]; }
  function listFor(viewKey) {
    var f = familiesOf(viewKey);
    return MD.shapes.filter(function (s) { return f.indexOf(s.family) >= 0; });
  }
  /* the split by equal times (2026-12-21): which marked and free critical points of the infinite orbit reach the root after
   * the same number of steps. s.splits = [[pattern, equal_time, leastMb, {M: portraits}]], data/merge_data.js */
  function splitsHTML(s) {
    var L = s.splits || [];
    if (!L.length) return "";
    var rows = L.map(function (q) {
      var ks = Object.keys(q[3]).map(Number).sort(function (a, b) { return a - b; });
      return "<li>" + esc(q[0].replace(/[{}]/g, "").replace(/,/g, " = ").replace(/\s*\|\s*/g, ", ")) + (q[1] ? "" : " (all times different)") +
        '<br><span class="small">smallest M = ' + q[2] +
        (ks.length ? "; by M: " + ks.map(function (k) { return k + ": " + q[3][String(k)]; }).join(", ") : "; not counted by M") + "</span></li>";
    });
    return '<details class="line splits"><summary>split by equal times: ' + L.length + "</summary><ul>" + rows.join("") + "</ul></details>";
  }
  function numberOf(s) { return +s.name.replace(/^.*-s0*/, ""); }
  function cardHTML(s, withFamily) {
    var g = s.grade === "none" ? "no finite part" : s.grade;
    var by = Object.keys(s.byMb).map(Number).sort(function (a, b) { return a - b; })
      .map(function (k) { return k + ": " + s.byMb[String(k)]; }).join(", ");
    return '<div class="card mcard" data-merge="' + esc(s.name) + '">' +
      svgOf(s, "merge portrait " + s.name) +
      '<div class="id">merge no. ' + numberOf(s) + ' <span class="gchip g-' + esc(s.grade) + '">' + esc(g) + "</span></div>" +
      (withFamily ? '<div class="line">family ' + esc(s.family) + "</div>" : "") +
      '<div class="line">' + esc(arrowsText(s)) + "</div>" +
      '<div class="line">infinite orbit: local degrees ' + esc(s.infw.join(", ")) + "</div>" +
      '<div class="line">smallest: M = ' + s.leastMb + "</div>" +
      '<div class="line">portraits by M: ' + esc(by) + "</div>" +
      splitsHTML(s) +
      (s.also && s.also.length ? '<div class="line">also listed as ' + esc(s.also.join(", ")) + "</div>" : "") +
      '<div class="line" style="font-size:11px">census name ' + esc(s.name) + "</div></div>";
  }
  window.MergeView = { data: MD, listFor: listFor, svgOf: svgOf, arrowsText: arrowsText, cardHTML: cardHTML,
                       countsFor: function (viewKey) { return MD.counts[viewKey] || null; } };
})();
