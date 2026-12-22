/* The reduced portrait of the curve, always visible in the corner of the parameter plane (the panel with the full text starts folded).
 * Needs SYMMETRY_DATA and SymmetryPortrait. Usage: <script src="js/portrait_card.js" data-curve="S1"></script> */
(function () {
  "use strict";
  var id = document.currentScript.getAttribute("data-curve"), view = document.getElementById("view");
  var cv = window.SYMMETRY_DATA.curves.filter(function (c) { return c.id === id; })[0];
  if (!cv || !view) return;
  var st = document.createElement("style");
  st.textContent = "#pcard { position:absolute; right:8px; bottom:8px; z-index:5; background:rgba(255,255,255,.96); border:1px solid #bbb; border-radius:6px; padding:3px 8px 6px;" +
    " font-size:12px; color:#222; cursor:auto; box-shadow:0 2px 10px rgba(0,0,0,.25); max-width:min(300px, calc(100% - 16px)); box-sizing:border-box; }" +
    " #pcard .fhead { display:flex; justify-content:space-between; gap:10px; align-items:center; } #pcard svg { display:block; max-width:100%; height:auto; margin:4px auto 0; }" +
    " #pcard.folded { padding-bottom:3px; } #pcard.folded .fbody { display:none; }";
  document.head.appendChild(st);
  var box = document.createElement("div"); box.id = "pcard";
  box.innerHTML = '<div class="fhead"><b>Portrait of ' + id + '</b><button id="pcard-fold" title="show or hide the portrait">&ndash;</button></div><div class="fbody">' +
    window.SymmetryPortrait.svgOf(cv, "full") + "</div>";
  ["pointerdown", "mousedown", "click", "dblclick", "wheel", "touchstart"].forEach(function (e) { box.addEventListener(e, function (x) { x.stopPropagation(); }, { passive: true }); });
  if (id === "S2" || id === "S3") { box.style.right = box.style.bottom = "auto"; box.style.left = box.style.top = "8px"; }   // no PCF dot under the card there
  view.appendChild(box);
  var b = document.getElementById("pcard-fold");
  b.onclick = function () { b.textContent = box.classList.toggle("folded") ? "+" : "\u2013"; };
})();
