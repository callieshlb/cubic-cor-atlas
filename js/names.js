/* Readable names of the curves, beside their catalog numbers. One script for every table page.
 * Data: data/names_data.js (window.CURVE_NAMES, written by site_tools/curve_names.py; names are generated, never typed here)
 * and, for the merge curves, data/merge_names_data.js (window.MERGE_NAMES, written by site_tools/merge_names.py);
 * for the symmetric curves, data/symmetry_names_data.js (window.SYMMETRY_NAMES, written by site_tools/symmetry_names.js).
 * A page loads the data file and this script; nothing else on the page changes. Where the data file is missing, or a code is
 * not in it, the page shows what it showed before.
 *   CurveNames.entry(code)   the entry of a curve; code is a curve id (A2-t018) or the code of one of its portraits (A2-p0038)
 *   CurveNames.html(code)    name, then the catalog number in small type (HTML)
 *   CurveNames.text(code)    "name, catalog number A2-t018"
 *   CurveNames.matches(row, q)  does the search text q (lower case) occur in a name of this census row?
 *   CurveNames.decorate()    add the names to the page (called by itself, again whenever the lists are redrawn) */
(function () {
  "use strict";
  var N = window.CURVE_NAMES || null, curves = N ? N.curves : {}, portraits = N ? N.portraits : {};
  var M = window.MERGE_NAMES ? window.MERGE_NAMES.curves : {};
  var SY = window.SYMMETRY_NAMES ? window.SYMMETRY_NAMES.curves : {}, ANY = !!(N || window.MERGE_NAMES || window.SYMMETRY_NAMES);
  var CODE = /^([AB][12]-(?:[pt]\d{3,4}|m\d{4}(?:\.\d)?))(.*)$/;
  var has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  function curveId(code) { return has(curves, code) ? code : has(portraits, code) ? portraits[code].curve : null; }
  function entry(code) { var id = curveId(code); return id ? curves[id] : has(M, code) ? M[code] : null; }
  function portraitName(code) { return has(portraits, code) ? portraits[code].name : null; }
  function tip(e) { return e.long + (e.provisional ? " (the genus, and with it the last part of the name, is still to come)" : ""); }
  /* the name, then the code as it was, in small type; rest = what followed the code in the old text, e.g. " (1 of 2)" */
  function html(code, rest) {
    var e = entry(code);
    if (!e) return esc(code + (rest || ""));
    return '<span class="cn"><span class="cn-name" title="' + esc(tip(e)) + '">' + esc(e.name) + '</span> <small class="cn-code" title="catalog number">' + esc(code + (rest || "")) + "</small></span>";
  }
  function text(code) { var e = entry(code); return e ? e.name + ", catalog number " + code : code; }
  function also(e) { return e.also.map(function (c) { return portraits[c].name.replace(/ \| [SD]$/, ""); }); }
  /* search: blanks, the bar and the dot do not matter, so "d(2,3) s(1,3)" and "D(2,3)S(1,3)|S·g1" both find the curve */
  var squash = function (s) { return s.toLowerCase().replace(/[\s|\u00b7]+/g, ""); };
  function matches(row, q) {
    var e = entry(row.id), w = squash(q);
    if (!e || !w || !/[sdg(]/.test(w)) return false;
    return squash(e.name).indexOf(w) >= 0 || row.members.some(function (m) { var p = portraitName(m.census); return p && squash(p).indexOf(w) >= 0; });
  }

  /* ---- the pages ---- */
  var CSS = ".cn-name{font-weight:600;white-space:nowrap}.cn-code{font-size:.82em;font-weight:400;color:#6b6b6b;white-space:nowrap}" +
    ".cn{white-space:normal}.cn-line{margin:0 0 3px;line-height:1.35}.cn-line .cn-name{font-size:1.05em}" +
    ".cn-head{margin:0 0 8px}.cn-head .cn-name{font-size:19px;white-space:normal}.cn-head p{margin:2px 0;font-size:13px;color:#6b6b6b;max-width:none}" +
    "a .cn-code{color:inherit;opacity:.75}";
  function viewerClass(id) {                               /* a class of data/curves_data.js -> the code of its first portrait */
    var D = window.CUBIC_CURVES, c = D && D.classes ? D.classes.filter(function (x) { return x.id === id; })[0] : null;
    return c || null;
  }
  function codeOfSource(t) {                               /* the line "source ids: curve c43 · census A2-p0001 · …" */
    var m = /\bcensus ([AB][12]-p\d{3,4})\b/.exec(t);
    if (m) return m[1];
    m = /\bcurve (\S+)/.exec(t);
    var c = m && viewerClass(m[1]);
    return c && c.members[0] ? c.members[0].census : null;
  }
  function line(tag, inner) { var d = document.createElement(tag); d.className = "cn-line"; d.innerHTML = inner; return d; }
  function decorate() {
    if (!ANY) return;
    var i, L;
    /* the cards of symmetric.html: "S1: odd cubic polynomials" keeps its heading and gets the name under it */
    L = document.querySelectorAll(".card[id] > h4:not([data-cn])");
    for (i = 0; i < L.length; i++) {
      var sid = (/^([A-Z]\d*[a-z]?): /.exec(L[i].textContent) || [])[1];
      if (!sid || !has(SY, sid)) continue;
      L[i].setAttribute("data-cn", "1");
      L[i].parentNode.insertBefore(line("div", '<span class="cn-name" title="' + esc(SY[sid].long) + '">' + esc(SY[sid].name) + '</span> <small class="cn-code" title="page id">' + esc(sid) + "</small>"), L[i].nextSibling);
    }
    /* links and list entries whose text is "curve A2-t018" or "A2-t018 (1 of 2)": home page, classification table */
    L = document.querySelectorAll("main a:not([data-cn]), #list li > span:first-child:not([data-cn])");
    for (i = 0; i < L.length; i++) {
      var a = L[i], t = a.textContent, lead = (/^(merge )?curve /.exec(t) || [""])[0], m = CODE.exec(t.slice(lead.length));
      if (!a.children.length && !lead && a.closest("#list") && has(SY, t)) {      /* a symmetry list entry that is a page id itself (S1, S2, S3) */
        a.setAttribute("data-cn", "1");
        a.innerHTML = '<span class="cn"><span class="cn-name" title="' + esc(SY[t].long) + '">' + esc(SY[t].name) + '</span> <small class="cn-code" title="page id">' + esc(t) + "</small></span>";
        continue;
      }
      if (a.children.length || !m || !entry(m[1]) || (!lead && !a.closest("#list"))) continue;
      a.setAttribute("data-cn", "1");
      /* a merge link "… CODE (genus 2)": the name already ends with that genus, so the words are not repeated */
      var gm = / \u00b7 g([\d+]+)(?: \(g([\d+?]+)\))?$/.exec(entry(m[1]).name), og = /^ \(genus (\d+)\)$/.exec(m[2]);
      a.innerHTML = lead + html(m[1], has(M, m[1]) && gm && og && (og[1] === gm[1] || og[1] === gm[2]) ? "" : m[2]);
    }
    /* rows and cards that end in a line of source ids: curves.html, the open card of portraits.html */
    L = document.querySelectorAll(".srcids");
    for (i = 0; i < L.length; i++) {
      var s = L[i], box = s.parentNode, code = codeOfSource(s.textContent), e = code && entry(code);
      if (!e || !box || box.id === "info" || (box.firstElementChild && box.firstElementChild.className === "cn-line")) continue;
      var own = /reduced portrait/.test(s.textContent) ? portraitName(code) : null;   /* a portrait card keeps the portrait's own name */
      box.insertBefore(line("div", own ?
        'portrait <span class="cn-name">' + esc(own) + '</span> <small class="cn-code" title="catalog number">' + esc(code) + "</small> · on the curve " + html(curveId(code)) :
        html(curveId(code))), box.firstChild);
    }
    /* the heading of curve.html: the class in the menu, the map among the buttons */
    var info = document.getElementById("info"), sel = document.getElementById("clsel");
    if (info && sel && info.firstElementChild && has(M, sel.value)) {           /* merge_curve.html: the class is the curve */
      var me = M[sel.value], was = info.firstElementChild.className === "cn-head" ? info.firstElementChild : null;
      if (was && was.getAttribute("data-key") !== sel.value) { info.removeChild(was); was = null; }
      if (!was) {
        var mh = document.createElement("div");
        mh.className = "cn-head"; mh.setAttribute("data-key", sel.value);
        mh.innerHTML = '<span class="cn-name">' + esc(me.name) + '</span> <small class="cn-code">catalog number ' + esc(sel.value) + "</small><p>" + esc(tip(me)) + ".</p>";
        info.insertBefore(mh, info.firstChild);
        if (!/[?&]embed=1/.test(location.search)) document.title = me.name + " (" + sel.value + "): Cubic PCF COR atlas";
      }
    } else if (info && sel && info.firstElementChild) {
      var c = viewerClass(sel.value), on = document.querySelector("#members .mbtn.on"), n = on ? on.getAttribute("data-n") : null;
      var mem = c ? c.members.filter(function (x) { return String(x.n) === n; })[0] || c.members[0] : null, ce = mem && entry(mem.census);
      var old = info.firstElementChild.className === "cn-head" ? info.firstElementChild : null, key = mem ? c.id + "/" + mem.n : "";
      if (old && (!ce || old.getAttribute("data-key") !== key)) { info.removeChild(old); old = null; }
      if (ce && !old) {
        var id = curveId(mem.census), h = document.createElement("div"), others = also(ce);
        h.className = "cn-head"; h.setAttribute("data-key", key);
        h.innerHTML = '<span class="cn-name">' + esc(ce.name) + '</span> <small class="cn-code">catalog number ' + esc(id) + "</small><p>" + esc(tip(ce)) + ".</p>" +
          (mem.census !== ce.portrait ? "<p>The map shown has the portrait " + esc(portraitName(mem.census)) + " (" + esc(mem.census) + "); the curve is named after its portrait " + esc(ce.portrait) + ".</p>" : "") +
          (others.length ? "<p>Also on this curve: " + esc(others.join("; ")) + ".</p>" : "");
        info.insertBefore(h, info.firstChild);
        if (!/[?&]embed=1/.test(location.search)) document.title = ce.name + " (" + id + "): Cubic PCF COR atlas";
      }
    }
  }
  function start() {
    var st = document.createElement("style"); st.id = "cn-style"; st.textContent = CSS; document.head.appendChild(st);
    decorate();
    if (!ANY || !window.MutationObserver) return;
    var due = false, ob = new MutationObserver(function () {
      if (due) return;
      due = true;
      setTimeout(function () { due = false; decorate(); }, 0);
    });
    ["info", "members", "list", "list-m4", "list-p5", "list-p6", "list-raw", "pending", "pending5", "pending6", "gallery"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) ob.observe(el, { childList: true, subtree: true });
    });
  }
  window.CurveNames = { data: N, entry: entry, curveId: curveId, portraitName: portraitName, html: html, text: text, also: also, matches: matches, decorate: decorate };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
