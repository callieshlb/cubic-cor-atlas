/* Curve browser of the cubic atlas. Reads data/census.json and nothing else; a row added there appears here.
 * Address: browser.html?fam=A1,B2&p=4,5&g=0-3&st=viewer,genus&ser=poly3&red=1&q=1,1,2,1#A1-t018 (or #A1-p0041, #A1-t018/2 = its second map). */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var esc = window.PortraitSVG.esc, draw = window.PortraitSVG.svgOf;
  var FAM = { A1: "three simple points marked, a simple one free", A2: "a double and a simple point marked, a simple one free",
              B1: "two simple points marked, a double one free", B2: "a double point marked, a double one free" };
  var ST = { viewer: ["viewer", "Viewer"], held: ["viewer held", "Viewer held"], genus: ["genus only", "Genus only"], unknown: ["unknown", "Unknown"] };
  var SER = { poly3: "poly₃", bicrit3: "BiCrit₃" };
  var rows = [], byId = {}, byHref = {}, cur = null, curMap = null, opener = null;
  var F = { fam: [], p: [], st: [], ser: [], red: [], g0: "", g1: "", q: "" };

  var stKey = function (r) { for (var k in ST) if (ST[k][0] === r.status) return k; return "unknown"; };
  var genusText = function (r) { return r.genus ? "genus " + r.genus.join(" + ") : "genus not known"; };
  var tierText = function (r) { return r.tier === "verified" ? "✓ verified" : r.tier ? "RAW" + (r.tier === "one route" ? ", one route" : "") : ""; };
  var len = function (m) { return "(" + m.lengths.join(",") + ")"; };
  var pic = function (p, o) { o = o || {}; o.fixedSize = true; try { return draw(p, p.lengths, o); } catch (e) { return "<span>no drawing</span>"; } };
  var under = function (r) { return (r.flags || []).indexOf("under check") >= 0; };

  /* readable names (js/names.js); without that script the catalog numbers stand alone, as before */
  var NM = window.CurveNames, nameOf = function (r) { var e = NM && NM.entry(r.id); return e ? e.name : ""; };

  var twoOf = function (r) { return r.components && r.components.geometric > 1 ? r.components.geometric : 0; };
  /* a puncture entry may split its count: honest degenerations and points of good reduction (FORMAT.md) */
  var punct = function (p) { return p.honest == null ? p.count + " punctures" : p.honest + " honest punctures" + (p.good_reduction ? ", " + p.good_reduction + " points of good reduction" : ""); };

  /* ---- filters ---- */
  function matchText(r, q) {
    q = q.trim().toLowerCase();
    if (!q) return true;
    if (/^[\s(]*\d+([\s,]+\d+)*[\s,)]*$/.test(q)) {            /* arrow lengths, from the first arrow on */
      var w = q.match(/\d+/g).join(",") + ",";
      return r.members.some(function (m) { return (m.lengths.join(",") + ",").indexOf(w) === 0; });
    }
    return r.id.toLowerCase().indexOf(q) >= 0 || (NM && NM.matches(r, q)) ||
      r.members.some(function (m) { return m.census.toLowerCase().indexOf(q) >= 0 || m.shape.toLowerCase() === q; });
  }
  function match(r) {
    if (F.fam.length && F.fam.indexOf(r.family) < 0) return false;
    if (F.p.length && F.p.indexOf(String(r.P)) < 0) return false;
    if (F.st.length && F.st.indexOf(stKey(r)) < 0) return false;
    if (F.ser.length && !F.ser.some(function (k) { return r[k]; })) return false;
    if (F.red.length && !twoOf(r)) return false;
    if (F.g0 !== "" || F.g1 !== "") {
      var a = F.g0 === "" ? 0 : +F.g0, b = F.g1 === "" ? Infinity : +F.g1;
      if (!r.genus || !r.genus.some(function (g) { return g >= a && g <= b; })) return false;
    }
    return matchText(r, F.q);
  }
  function chips(box, name, list) {
    list.forEach(function (x) {
      var l = document.createElement("label");
      l.innerHTML = '<input type="checkbox" id="c-' + esc(name + "-" + x[0]) + '" data-k="' + name + '" value="' + esc(x[0]) + '"><span>' + esc(x[1]) + "</span>";
      if (x[2]) l.title = x[2];
      $(box).appendChild(l);
    });
  }
  function readForm() {
    ["fam", "p", "st", "ser", "red"].forEach(function (k) {
      F[k] = [].slice.call(document.querySelectorAll('input[data-k="' + k + '"]:checked')).map(function (i) { return i.value; });
    });
    F.g0 = $("g0").value; F.g1 = $("g1").value; F.q = $("q").value;
  }
  function writeForm() {
    document.querySelectorAll("input[data-k]").forEach(function (i) { i.checked = F[i.dataset.k].indexOf(i.value) >= 0; });
    $("g0").value = F.g0; $("g1").value = F.g1; $("q").value = F.q;
  }
  function query() {
    var p = [];
    ["fam", "p", "st", "ser", "red"].forEach(function (k) { if (F[k].length) p.push(k + "=" + F[k].map(encodeURIComponent).join(",")); });
    if (F.g0 !== "" || F.g1 !== "") p.push("g=" + F.g0 + "-" + F.g1);
    if (F.q.trim()) p.push("q=" + encodeURIComponent(F.q.trim()).replace(/%2C/g, ","));
    return p.length ? "?" + p.join("&") : "";
  }
  function readUrl() {
    var u = new URLSearchParams(location.search), g = /^(\d*)-(\d*)$/.exec(u.get("g") || "");
    ["fam", "p", "st", "ser", "red"].forEach(function (k) { F[k] = (u.get(k) || "").split(",").filter(Boolean); });
    F.g0 = g ? g[1] : ""; F.g1 = g ? g[2] : ""; F.q = u.get("q") || "";
  }
  function address(push) {
    var a = location.pathname + query() + (cur ? "#" + hashOf() : "");
    if (a !== location.pathname + location.search + location.hash) history[push ? "pushState" : "replaceState"](null, "", a);
  }

  /* ---- the panel ---- */
  function cellHtml(r) {
    var k = stKey(r), words = { viewer: "▶ viewer", held: "viewer held", genus: "genus only", unknown: under(r) ? "under check" : "unknown" }[k];
    var label = [nameOf(r), r.id, len(r.portrait), genusText(r), twoOf(r) ? "reducible, " + twoOf(r) + " components" : "", tierText(r), r.status, under(r) ? "under check" : ""].filter(Boolean).join(", ");
    return '<button type="button" tabindex="-1" class="cell ' + k + '" data-id="' + esc(r.id) + '" aria-label="' + esc(label) + '" title="' + esc(label) + '"' +
      (r === cur ? ' aria-current="true"' : "") + ">" + pic(r.portrait, { grey: k === "unknown" }) + "<b>" + esc(r.genus ? genusText(r) : "genus ?") + "</b>" +
      (twoOf(r) ? '<span class="red">' + twoOf(r) + " components</span>" : "") + '<span class="nm">' + esc(nameOf(r)).replace(/ (\| .*)$/, " <span>$1</span>") + '</span><span class="id">' + esc(r.id) + (r.tier ? "<br>" + esc(tierText(r)) : "<br>&nbsp;") + '</span><span class="st">' + esc(words) + "</span></button>";
  }
  function render() {
    var groups = [], last = null, n = 0;
    rows.forEach(function (r) {
      if (!match(r)) return;
      n++;
      var g = r.P + "|" + r.family;
      if (g !== last) { groups.push({ P: r.P, f: r.family, h: [] }); last = g; }
      groups[groups.length - 1].h.push(cellHtml(r));
    });
    $("cells").innerHTML = groups.map(function (g) {
      return '<section class="grp"><h2>|P| = ' + esc(g.P) + ", " + esc(g.f) + " <small>" + esc(FAM[g.f] || "") + "; " + g.h.length + (g.h.length === 1 ? " curve" : " curves") +
        '</small></h2><div class="grid">' + g.h.join("") + "</div></section>";
    }).join("") || '<p class="msg">No curve matches these filters.</p>';
    rove($("cells").querySelector("[aria-current]") || $("cells").querySelector(".cell"));
    $("count").textContent = n + " of " + rows.length + " curves";
  }
  /* the whole grid is one tab stop; the arrow keys move inside it */
  function rove(c) {
    if (!c) return;
    $("cells").querySelectorAll('.cell[tabindex="0"]').forEach(function (x) { x.tabIndex = -1; });
    c.tabIndex = 0;
  }
  function openPanel() {
    opener = document.activeElement;
    $("panel").hidden = false; $("open").setAttribute("aria-expanded", "true");
    $("close").hidden = !cur;                             /* before a curve is chosen there is nothing to go back to */
    var c = $("cells").querySelector("[aria-current]");
    if (c) { c.scrollIntoView({ block: "center" }); c.focus({ preventScroll: true }); } else if (matchMedia("(min-width:761px)").matches) $("q").focus();
  }
  function closePanel() {
    if (!cur) return;                                     /* nothing under the panel yet */
    var inside = $("panel").contains(document.activeElement);
    $("panel").hidden = true; $("open").setAttribute("aria-expanded", "false");
    if (inside) $("open").focus();
  }
  function gridKeys(e) {
    var c = e.target.closest && e.target.closest(".cell");
    if (!c || ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].indexOf(e.key) < 0) return;
    var all = [].slice.call($("cells").querySelectorAll(".cell")), i = all.indexOf(c), t = null;
    if (e.key === "ArrowLeft") t = all[i - 1];
    else if (e.key === "ArrowRight") t = all[i + 1];
    else if (e.key === "Home") t = all[0];
    else if (e.key === "End") t = all[all.length - 1];
    else {
      var d = e.key === "ArrowDown" ? 1 : -1, b = c.getBoundingClientRect(), y = null, best = 1e9;
      for (var j = i + d; j >= 0 && j < all.length; j += d) {
        var q = all[j].getBoundingClientRect();
        if (Math.abs(q.top - b.top) < 4) continue;
        if (y === null) y = q.top; else if (Math.abs(q.top - y) > 4) break;
        if (Math.abs(q.left - b.left) < best) { best = Math.abs(q.left - b.left); t = all[j]; }
      }
    }
    if (t) { t.focus(); e.preventDefault(); }
  }

  /* ---- one curve ---- */
  function mapsOf(r) { return r.viewer ? r.viewer.maps.concat(r.poly3_href ? [{ href: r.poly3_href, census: r.rep, held: false, page: "poly3 page" }] : []) : []; }
  function hashOf() { var i = curMap ? mapsOf(cur).indexOf(curMap) : -1; return cur.id + (i > 0 ? "/" + (i + 1) : ""); }
  function frameSrc(h) { return /^curve\.html#/.test(h) ? h.replace("curve.html#", "curve.html?embed=1#") : h; }
  function srcHtml(L) {
    return (L || []).map(function (s) { return '<span class="src">' + esc(s.branch + " @ " + s.commit + ": " + s.path + (s.where ? " (" + s.where + ")" : "")) + "</span>"; }).join("<br>");
  }
  function factsHtml(r) {
    var s = r.sources || {}, e = NM && NM.entry(r.id), h = "<h2>" + (e ? esc(e.name) + ' <small title="catalog number">' + esc(r.id) + "</small>" : esc(r.id)) + "</h2>" + (e ? '<p class="long">' + esc(e.long) + (e.provisional ? ". The genus, and with it the last part of the name, is still to come" : "") + ".</p>" : ""), d = [];
    if (r.status === "viewer") h += '<div class="pic">' + pic(r.portrait, { vertexLabels: true }) + "</div>";
    if (under(r)) h += '<p class="flag">Under check: two records of this curve disagree. No genus is shown.</p>';
    (r.flags || []).forEach(function (f) { if (f !== "under check") h += '<p class="flag">' + esc(f) + (r.genus_not_counted ? ": genus " + esc(r.genus_not_counted.genus.join(" + ")) + " (" + esc(r.genus_not_counted.reason || r.genus_not_counted.tier) + ")" : "") + "</p>"; });
    d.push(["Status", r.status]);
    if (r.blocked_by) d.push(["Blocked by", r.blocked_by]);
    if (r.colour_risk) d.push(["Colour risk", r.colour_risk]);
    d.push(["Genus", r.genus ? r.genus.join(" + ") + (r.genus.length > 1 ? " (one number per component)" : "") : "not known"]);
    if (r.genus) d.push(["Tier", tierText(r) + (r.tier_note ? "; " + r.tier_note : "")]);
    d.push(["Components", !r.components ? "not determined" : r.components.geometric + (twoOf(r) ? r.components.over_Q === 1 ? ", exchanged by complex conjugation (1 over Q)" : ", each defined over Q" : "")]);
    if (r.why_reducible) d.push(["Why", r.why_reducible.reason + (r.why_reducible.status ? " [" + r.why_reducible.status + "]" : "")]);
    if (r.why_reducible && r.why_reducible.exactly_two) d.push(["Exactly two", r.why_reducible.exactly_two]);
    if (r.punctures) d.push(["Punctures", r.punctures.map(function (p) { return (p.honest == null ? p.count : punct(p)) + (r.punctures.length > 1 ? " on " + p.of : ""); }).join("; ") + " (labelled curve, " + (r.punctures[0].tier === "verified" ? "verified" : "RAW") + ")"]);
    d.push(["Family", r.family + ": " + (FAM[r.family] || "")]);
    d.push(["Points", "|P| = " + r.P + ", " + r.M + " marked"]);
    Object.keys(SER).forEach(function (k) { if (r[k]) d.push([SER[k], "(k, n) = (" + r[k].join(", ") + ")"]); });
    h += "<dl>" + d.map(function (x) { return "<dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd>"; }).join("") + "</dl>";
    if (r.note) h += "<p>" + esc(r.note) + ".</p>";
    var maps = mapsOf(r);
    h += "<h3>" + (r.members.length === 1 ? "Portrait" : r.members.length + " portraits on this curve") + "</h3><ul>" + r.members.map(function (m) {
      return "<li>" + (NM && NM.portraitName(m.census) ? "<b>" + esc(NM.portraitName(m.census)) + "</b>" + (e && r.members.length > 1 && e.portrait === m.census ? " (names the curve)" : "") + "<br>" : "") + esc(m.census) + ", shape " + esc(m.shape) + ", lengths " + esc(len(m)) + "<br>" + maps.map(function (v, i) {
        if (v.census !== m.census) return "";
        if (v.held) return '<span class="src">viewer held' + (v.held_reason ? ": " + esc(v.held_reason) : "") + "</span> ";
        return '<button type="button" data-map="' + i + '"' + (v === curMap ? ' aria-current="true"' : "") + ">Open " + esc(v.page || (v["class"] ? "map " + v["class"] + "/" + v.map : r.viewer.kind + " viewer")) + "</button>";
      }).join("") + "</li>";
    }).join("") + "</ul>";
    h += "<h3>Equations</h3>" + (r.equations ? "<ul>" + r.equations.map(function (e) {
      return "<li>" + esc(e.kind) + (e.field && e.field !== "Q" ? ", over " + esc(e.field) : "") + (e.text ? "<pre>" + esc(e.text) + "</pre>" : "<br>" + (e.length ? esc(e.length) + " characters, in the file:" : "In the file:") + "<br>") + srcHtml([e.source]) + "</li>";
    }).join("") + "</ul>" : "<p>None on file.</p>");
    h += "<h3>Sources</h3><ul>" + Object.keys(s).map(function (k) { return "<li>" + esc(k) + "<br>" + srcHtml(s[k]) + "</li>"; }).join("") + "</ul>";
    return h;
  }
  function setFacts(on) { document.body.classList.toggle("nofacts", !on); $("ftog").setAttribute("aria-expanded", String(on)); }
  function show(r, map, push) {
    var fresh = r !== cur;
    cur = r;
    curMap = map && !map.held ? map : mapsOf(r).filter(function (m) { return !m.held; })[0] || null;
    var fr = $("frame");
    if (curMap) {
      var src = frameSrc(curMap.href);
      if (!fr || fr.dataset.src !== src) {
        if (fr) fr.remove();                              /* a new frame: no extra entry in the history, no state left over */
        fr = document.createElement("iframe");
        fr.id = "frame"; fr.title = "viewer of " + r.id; fr.dataset.src = src; fr.src = src;
        fr.addEventListener("load", frameLoaded);
        $("left").appendChild(fr);
      }
      $("big").innerHTML = "";
    } else {
      if (fr) fr.remove();
      $("big").innerHTML = pic(r.portrait, { vertexLabels: true, arrowLabels: true });
    }
    $("facts").innerHTML = factsHtml(r);
    if (fresh) { $("facts").scrollTop = 0; setFacts(!(curMap && (r.viewer.kind === "surface" || matchMedia("(max-width:760px)").matches)));   /* a surface page needs the full width */  }
    $("ftog").hidden = false;
    $("open").textContent = (nameOf(r) || r.id) + " ▾";
    $("kind").textContent = [genusText(r), tierText(r), r.punctures && r.punctures.length === 1 ? punct(r.punctures[0]) + (r.punctures[0].tier === "verified" ? "" : " (RAW)") : "", under(r) ? "under check" : ""].filter(Boolean).join(" · ");
    $("status").textContent = (nameOf(r) ? nameOf(r) + "  " : "") + r.id + "  " + r.family + "  |P| = " + r.P + "  M = " + r.M + "  shape " + r.portrait.shape + "  lengths " + len(r.portrait) + "\n" +
      genusText(r) + (r.tier ? "  " + tierText(r) : "") + "  status: " + r.status + (curMap ? "  shown: " + curMap.census + "  " + curMap.href : "");
    document.title = (nameOf(r) ? nameOf(r) + " (" + r.id + ")" : r.id) + ": Cubic PCF COR atlas";
    document.querySelectorAll(".cell[aria-current]").forEach(function (c) { c.removeAttribute("aria-current"); });
    var c = document.querySelector('.cell[data-id="' + r.id + '"]');
    if (c) { c.setAttribute("aria-current", "true"); rove(c); }
    closePanel();
    address(push);
  }
  /* inside the frame: drop the page's own links to the site; a link to a curve on file opens here, any other link in the whole window */
  function frameLoaded() {
    var d;
    try { d = this.contentDocument; if (!d || !d.head) return; } catch (e) { return; }
    var st = d.createElement("style");
    st.textContent = "#top a.tab{display:none!important}";
    d.head.appendChild(st);
    d.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.hasAttribute("download") || /^#/.test(a.getAttribute("href"))) return;
      var u = new URL(a.href), base = new URL(".", location.href);
      if (u.origin !== base.origin || u.pathname.indexOf(base.pathname) !== 0) return;
      e.preventDefault();
      var hit = byHref[u.pathname.slice(base.pathname.length) + u.search + u.hash];
      if (hit) show(hit[0], hit[1], true); else location.href = a.href;
    }, true);
    d.addEventListener("keydown", keys);
  }
  function fromHash() {
    var m = /^([AB][12]-[pt]\d+)(?:\/(\d+))?$/.exec(decodeURIComponent(location.hash.slice(1)));
    var r = m && byId[m[1]];
    if (!r) return false;
    var maps = mapsOf(r);
    show(r, m[2] ? maps[+m[2] - 1] : maps.filter(function (x) { return x.census === m[1] && !x.held; })[0], false);
    return true;
  }
  function keys(e) {
    if (e.key === "Escape" && !$("panel").hidden) { closePanel(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.ownerDocument !== document) return;
    if (e.key === "b") { if ($("panel").hidden) openPanel(); else closePanel(); e.preventDefault(); }
    else if (e.key === "f" && cur && $("panel").hidden) { setFacts(document.body.classList.contains("nofacts")); }
  }
  function splitter() {
    var s = $("split"), m = $("main"), stack = function () { return matchMedia("(max-width:760px)").matches; };
    function set(px) {
      var full = stack() ? m.clientHeight : m.clientWidth;
      document.documentElement.style.setProperty(stack() ? "--fh" : "--fw", Math.max(120, Math.min(full - 160, px)) + "px");
    }
    s.addEventListener("pointerdown", function (e) { s.setPointerCapture(e.pointerId); document.body.classList.add("drag"); e.preventDefault(); });
    s.addEventListener("pointermove", function (e) {
      if (!s.hasPointerCapture(e.pointerId)) return;
      var b = m.getBoundingClientRect(); set(stack() ? b.bottom - e.clientY : b.right - e.clientX);
    });
    ["pointerup", "pointercancel"].forEach(function (t) { s.addEventListener(t, function () { document.body.classList.remove("drag"); }); });
    s.addEventListener("keydown", function (e) {
      var d = { ArrowLeft: 1, ArrowUp: 1, ArrowRight: -1, ArrowDown: -1 }[e.key];
      if (d) { set((stack() ? $("facts").offsetHeight : $("facts").offsetWidth) + 24 * d); e.preventDefault(); }
    });
  }

  function start(data) {
    rows = data.rows;
    rows.forEach(function (r) {
      byId[r.id] = r;
      r.members.forEach(function (m) { byId[m.census] = r; });
      mapsOf(r).forEach(function (m) { if (!m.held) byHref[m.href] = [r, m]; });
    });
    var uniq = function (k) { return rows.map(function (r) { return r[k]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(); };
    chips("f-fam", "fam", uniq("family").map(function (x) { return [x, x, FAM[x]]; }));
    chips("f-p", "p", uniq("P").map(function (x) { return [String(x), String(x)]; }));
    chips("f-st", "st", Object.keys(ST).map(function (k) { return [k, ST[k][1]]; }));
    chips("f-ser", "ser", Object.keys(SER).map(function (k) { return [k, SER[k]]; }));
    chips("f-red", "red", [["1", "Reducible", "curves known to have more than one component"]]);
    readUrl(); writeForm(); render();
    $("filters").addEventListener("input", function () { readForm(); render(); $("cells").scrollTop = 0; address(false); });
    $("filters").addEventListener("submit", function (e) { e.preventDefault(); });
    $("clear").addEventListener("click", function () { F = { fam: [], p: [], st: [], ser: [], red: [], g0: "", g1: "", q: "" }; writeForm(); render(); address(false); });
    $("close").addEventListener("click", closePanel);
    $("cells").addEventListener("click", function (e) { var c = e.target.closest(".cell"); if (c) show(byId[c.dataset.id], null, true); });
    $("cells").addEventListener("keydown", gridKeys);
    $("cells").addEventListener("focusin", function (e) { rove(e.target.closest(".cell")); });
    $("facts").addEventListener("click", function (e) { var b = e.target.closest("button[data-map]"); if (b) show(cur, mapsOf(cur)[+b.dataset.map], true); });
    window.addEventListener("popstate", function () { readUrl(); writeForm(); render(); if (!fromHash()) openPanel(); });
    if (!fromHash()) {
      openPanel();
      $("status").textContent = (location.hash.length > 1 ? "No curve " + decodeURIComponent(location.hash.slice(1)) + " in census.json. " : "") + "Choose a curve.";
    }
    document.documentElement.dataset.ready = "1";
  }
  $("open").addEventListener("click", function () { if ($("panel").hidden) openPanel(); else closePanel(); });
  $("ftog").addEventListener("click", function () { setFacts(document.body.classList.contains("nofacts")); });
  document.addEventListener("keydown", keys);
  splitter();
  fetch("data/census.json").then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(start).catch(function (e) {
    $("panel").hidden = false;
    $("cells").innerHTML = '<p class="msg">census.json could not be read (' + esc(e.message) + ").</p>";
  });
})();
