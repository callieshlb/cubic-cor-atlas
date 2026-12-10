/* Embedded mode of a page of the atlas: used by curve.html when draw.html shows it in a frame.
 * A page opened with ?embed=1 in its address gets the class "embed" on <html> (its own style sheet then
 * hides the site strip and whatever else is marked "noembed"), opens its links in the whole window
 * instead of the frame, and tells the page around it how tall it is, with the message
 * { atlasEmbedHeight: <pixels> }, so that the frame can be made as tall as the page.
 * Without ?embed=1 this script does nothing. */
(function () {
  "use strict";
  var q = (window.location && window.location.search) || "";
  if (!/[?&]embed=1(&|$)/.test(q) || !document.documentElement || !document.createElement) return;
  var root = document.documentElement;
  root.className = (root.className ? root.className + " " : "") + "embed";
  var base = document.createElement("base");
  base.target = "_top";
  (document.head || root).appendChild(base);
  if (!window.parent || window.parent === window) return;
  var last = 0;
  function report() {
    if (!document.body) return;
    var h = Math.ceil(document.body.getBoundingClientRect().height);
    if (h > 0 && h !== last) { last = h; window.parent.postMessage({ atlasEmbedHeight: h }, "*"); }
  }
  window.addEventListener("load", report);
  window.addEventListener("resize", report);
  document.addEventListener("DOMContentLoaded", function () {
    report();
    if (window.ResizeObserver) new window.ResizeObserver(report).observe(document.body);
  });
})();
