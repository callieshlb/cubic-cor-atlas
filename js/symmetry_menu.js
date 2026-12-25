/* The Symmetry tab of the top strip: a list of the symmetric curves, one row per entry of data/symmetry_data.js.
 * A page needs this one script; the data and the drawing code are loaded at the first opening if the page has not loaded them.
 * Place in the strip: instead of a link to symmetric.html if there is one, else after the Curves (or Browse all) tab. */
(function () {
  "use strict";
  var me = document.currentScript, BASE = me.getAttribute("src").replace(/js\/symmetry_menu\.js.*$/, "");
  var NEED = [["SYMMETRY_DATA", "data/symmetry_data.js"], ["PortraitLayout", "js/portraits_layout.js"], ["PortraitSVG", "js/portrait_svg.js"], ["SymmetryPortrait", "js/symmetry_portrait.js"],
    ["SYMMETRY_NAMES", "data/symmetry_names_data.js", "optional"]];   /* generated names (site_tools/symmetry_names.js); the list works without them */
  var CSS = [
    "#top .symm { position:relative; display:inline-block; }",
    "#top .symbtn { font:inherit; font-size:13px; line-height:1.5; padding:3px 9px; border:1px solid #bbb; background:#fff; border-radius:4px; color:#2b2b2b; cursor:pointer; white-space:nowrap; }",
    "#top .symbtn:hover, #top .symbtn[aria-expanded=true] { background:#eef3ff; }",
    "#top .symbtn.current { background:#2b2b2b; color:#fff; border-color:#2b2b2b; }",
    "#top .sympanel { position:absolute; left:0; top:calc(100% + 4px); z-index:60; width:430px; max-width:calc(100vw - 16px); box-sizing:border-box; overflow-y:auto; background:#fff;",
    "  border:1px solid #bbb; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,.15); padding:4px; font-size:13px; line-height:1.35; color:#2b2b2b; white-space:normal; }",
    "#top .sympanel[hidden] { display:none; }",
    "#top .sympanel ul { list-style:none; margin:0; padding:0; }",
    "#top .sympanel a { display:grid; grid-template-columns:104px minmax(0,1fr); gap:2px 10px; align-items:center; padding:5px 6px; border-radius:4px; color:#2b2b2b; text-decoration:none; }",
    "#top .sympanel li + li a { border-top:1px solid #ececec; }",
    "#top .sympanel a:hover, #top .sympanel a:focus { background:#eef3ff; outline:none; }",
    "#top .sympanel a:focus-visible { box-shadow:inset 0 0 0 2px #1f4fa3; }",
    "#top .sympanel a[aria-current] { background:#f0eee7; }",
    "#top .sympanel svg { display:block; width:104px; height:46px; }",
    "#top .sympanel .sf { font-family:ui-monospace, Menlo, monospace; font-size:12px; overflow-wrap:anywhere; }",
    "#top .sympanel .sr { color:#636363; font-size:12px; }",
    "#top .sympanel .sn { font-weight:600; }",
    "#top .sympanel .symhd { padding:4px 6px 6px; color:#6b6b6b; font-size:12px; }",
    "#top .sympanel a.about { display:block; padding:8px 6px; color:#1f4fa3; }",
    "#top .sympanel li.symgrp { border-top:1px solid #ececec; } #top .sympanel summary { cursor:pointer; padding:6px; color:#1f4fa3; font-size:12.5px; }",
    "#top .sympanel summary:focus-visible { outline:none; box-shadow:inset 0 0 0 2px #1f4fa3; } #top .sympanel details ul { padding-left:10px; }",
    "@media (max-width:700px) { #top { position:relative; } #top .symm { position:static; } #top .sympanel { left:8px; right:8px; top:100%; width:auto; max-width:none; } }"
  ].join("\n");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function load(i, done, fail) {
    while (i < NEED.length && window[NEED[i][0]]) i++;
    if (i >= NEED.length) { done(); return; }
    var s = document.createElement("script");
    s.src = BASE + NEED[i][1]; s.onload = function () { load(i + 1, done, fail); }; s.onerror = NEED[i][2] ? s.onload : fail;
    document.head.appendChild(s);
  }
  function here(href) { return location.pathname.slice(-href.length - 1) === "/" + href; }
  /* entries with a group (the curves of the odd surfaces) come after the others, one folded list per group, open on the group of the current page */
  function listHTML() {
    var SP = window.SymmetryPortrait, all = window.SYMMETRY_DATA.curves, groups = [], NM = window.SYMMETRY_NAMES ? window.SYMMETRY_NAMES.curves : {};
    function row(c) {
      var href = c.href || "symmetric.html#" + c.anchor;
      return '<li><a href="' + BASE + href + '"' + (c.href && here(c.href) ? ' aria-current="page"' : "") + "><span>" + SP.svgOf(c, "small") + "</span><span>" + (NM[c.id] ? '<span class="sn">' + esc(NM[c.id].name) + "</span><br>" : "") + "<b>" + c.id + "</b> " + esc(c.title) +
        (c.href ? "" : ' <span class="sr">(no viewer yet)</span>') + '<br><span class="sf">' + esc(c.formula) + '</span><br><span class="sr">' + esc(SP.relationText(c)) + "</span></span></a></li>";
    }
    all.forEach(function (c) { if (c.group && groups.indexOf(c.group) < 0) groups.push(c.group); });
    return '<div class="symhd">Symmetric curves known so far</div><ul>' + all.filter(function (c) { return !c.group; }).map(row).join("") +
      groups.map(function (g) {
        var cs = all.filter(function (c) { return c.group === g; }), cur = cs.some(function (c) { return c.href && here(c.href); });
        return '<li class="symgrp"><details' + (cur ? " open" : "") + "><summary>" + esc(g) + " (" + cs.length + ")</summary><ul>" + cs.map(row).join("") + "</ul></details></li>";
      }).join("") +
      '<li><a class="about" href="' + BASE + 'symmetric.html"' + (here("symmetric.html") ? ' aria-current="page"' : "") + ">About symmetric curves</a></li></ul>";
  }

  function install() {
    var top = document.getElementById("top");
    if (!top || top.querySelector(".symm")) return;
    var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
    var wrap = document.createElement("span"), btn = document.createElement("button"), panel = document.createElement("div");
    wrap.className = "symm"; btn.type = "button"; btn.className = "symbtn"; btn.innerHTML = "Symmetry ▾";
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "sympanel");
    panel.className = "sympanel"; panel.id = "sympanel"; panel.hidden = true;
    wrap.appendChild(btn); wrap.appendChild(panel);
    var links = Array.prototype.slice.call(top.querySelectorAll("a.tab")), old = null, after = null;
    links.forEach(function (a) {
      var h = a.getAttribute("href");
      if (/(^|\/)symmetric\.html$/.test(h)) old = a;
      if (/(^|\/)(curves|browser)\.html$/.test(h)) after = a;
    });
    if (!after) after = document.getElementById("open");      // browser.html: after its own Curves button
    if (old) { if (/\bcurrent\b/.test(old.className) || window.SYM_DATA) btn.classList.add("current"); old.parentNode.replaceChild(wrap, old); }
    else if (after) after.parentNode.insertBefore(wrap, after.nextSibling);
    else top.appendChild(wrap);

    function close(focus) {
      if (panel.hidden) return;
      panel.hidden = true; btn.setAttribute("aria-expanded", "false"); if (focus) btn.focus();
    }
    function fit() {
      panel.style.left = ""; panel.style.maxHeight = "";
      if (window.innerWidth > 700) {
        var over = panel.getBoundingClientRect().right - (document.documentElement.clientWidth - 8);
        if (over > 0) panel.style.left = -Math.ceil(over) + "px";
      }
      panel.style.maxHeight = Math.max(160, window.innerHeight - panel.getBoundingClientRect().top - 8) + "px";
    }
    function open(first) {
      panel.hidden = false; btn.setAttribute("aria-expanded", "true");
      if (!panel.firstChild) panel.textContent = "Loading …";
      load(0, function () {
        if (!panel.querySelector("ul")) panel.innerHTML = listHTML();
        fit();
        if (first && !panel.hidden) panel.querySelector("a").focus();
      }, function () { panel.innerHTML = '<ul><li><a class="about" href="' + BASE + 'symmetric.html">The list did not load. About symmetric curves</a></li></ul>'; fit(); });
    }
    btn.addEventListener("click", function () { if (panel.hidden) open(false); else close(false); });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown") { e.preventDefault(); if (panel.hidden) open(true); else { var a = panel.querySelector("a"); if (a) a.focus(); } } });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) close(false); });
    panel.addEventListener("keydown", function (e) {
      var as = Array.prototype.slice.call(panel.querySelectorAll("a, summary")).filter(function (a) { return a.offsetParent !== null; }), i = as.indexOf(document.activeElement), n = as.length;
      var to = e.key === "ArrowDown" ? (i + 1) % n : e.key === "ArrowUp" ? (i + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
      if (to >= 0 && n) { e.preventDefault(); e.stopPropagation(); as[to].focus(); }
    });
    /* capture phase: the k/n menus stop their clicks, and other panels of a page also listen for Escape */
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(false); }, true);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) { e.stopPropagation(); e.preventDefault(); close(true); } }, true);
    wrap.addEventListener("focusout", function (e) { if (e.relatedTarget && !wrap.contains(e.relatedTarget)) close(false); });
    window.addEventListener("resize", function () { if (!panel.hidden) fit(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install); else install();
})();
