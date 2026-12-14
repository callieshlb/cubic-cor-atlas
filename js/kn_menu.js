/* k/n grids of the cubic PCF COR atlas: for poly3 and BiCrit3, the preperiod k and period n of one
 * marked critical point. Shared by the top-strip menus of every page and by the gallery's own tables
 * (js/portraits.js calls KnMenu.table).
 * Needs window.CUBIC_DATA (data/portraits_data.js) and PortraitCore; window.CUBIC_CURVES
 * (data/curves_data.js) for the viewer links (without it no cell has a viewer).
 * Browser: window.KnMenu (and the menus are added to #top). Node: module.exports (pure part only).
 * The strip's poly3 menu is a fixed table of its own (POLY3 below): all 21 curves with k + n <= 6, each cell linked only
 * when the curve has a universal-cover viewer (POLY3.uc: the t-sphere for genus 0, the plane for genus 1, the disc for genus >= 2); the
 * canonical-coordinate walk pages (poly3_walk.html) are not linked from this menu (owner, 2026-12-12).
 * The strip's link to the rat2 site (the Per_n(0) atlas) becomes a third menu: that site's own k/n grid,
 * each cell a link to its page there (RAT2 below).
 *
 * A cell (k, n) lists the portraits (canonical lengths, up to TABLE_N per arrow) whose marked point has
 * preperiod k and period n, by M. It links straight to the curve viewer when one of its portraits is a
 * member of a curve in CUBIC_CURVES (the first such portrait in the list); otherwise it opens the
 * gallery card of its first portrait. */
(function (root, factory) {
  var api = factory(root);
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.KnMenu = api;
})(typeof self !== "undefined" ? self : this, function (root) {
  "use strict";
  var TABLE_N = 8;
  var CONFIG = {
    poly3: { label: "poly<sub>3</sub>", shapes: ["A2-s02", "A2-s05"], kmax: 6, nmax: 7,
             who: "the simple marked critical point c2 (c1 of local degree 3 fixed)", hashPrefix: "poly3/",
             target: function (s) { return s.weights.indexOf(2); },
             pin: function (s) { for (var i = 0; i < s.weights.length; i++) if (s.weights[i] === 3 && s.next[i] === i) return i; return null; },
             expectEmpty: function () { return false; } },
    B2: { label: "BiCrit<sub>3</sub>", shapes: ["B2-s01", "B2-s02"], kmax: 6, nmax: 7,
          who: "the marked critical point c1", hashPrefix: "",
          target: function () { return 0; }, pin: function () { return null; },
          expectEmpty: function (k) { return k === 1; } }
  };
  var KEYS = ["poly3", "B2"];

  /* viewer index: shape|canonical lengths -> {cls, n, genus} */
  function viewerIndex(D, CURVES, Core) {
    var idx = {}, byId = {};
    D.shapes.forEach(function (s) { byId[s.id] = s; });
    if (!CURVES || !CURVES.classes) return idx;
    CURVES.classes.forEach(function (c) {
      (c.members || []).forEach(function (m) {
        if (m.held) return;   /* held maps (p5 fix phase): no viewer */
        var s = byId[m.shape];
        if (!s || !m.lengths || m.lengths.length !== s.weights.length) return;
        var k = s.id + "|" + Core.canonicalLengths(s, m.lengths).join(",");
        if (!idx[k]) idx[k] = { cls: c.id, n: m.n, genus: c.genus, tier: c.tier_short || null };   // tier: curves added 2026-12-11
      });
    });
    /* a pending curve with a page of its own (p.viewer; B2-p0007 genus 1, 2026-12-12): href is that page */
    (CURVES.pending || []).forEach(function (p) {
      var s = byId[p.shape];
      if (!p.viewer || !s || !p.lengths || p.lengths.length !== s.weights.length) return;
      var k = s.id + "|" + Core.canonicalLengths(s, p.lengths).join(",");
      if (!idx[k]) idx[k] = { cls: null, n: null, genus: p.genus, tier: p.tier_short || null, href: p.viewer };
    });
    return idx;
  }

  /* table(key) -> {cfg, cells: {"k,n": {list, first, viewer, viewerItem, viewerHref, galleryHref}}, unexpected} */
  var cache = {};
  function table(key, D, CURVES, Core) {
    D = D || root.CUBIC_DATA; CURVES = CURVES || root.CUBIC_CURVES; Core = Core || root.PortraitCore;
    if (cache[key] && cache[key].D === D) return cache[key];
    var cfg = CONFIG[key], byId = {}, cells = {};
    D.shapes.forEach(function (s) { byId[s.id] = s; });
    var vidx = viewerIndex(D, CURVES, Core);
    cfg.shapes.forEach(function (id) {
      var s = byId[id], r = s.weights.length, pin = cfg.pin(s), t = cfg.target(s), cur = [];
      (function rec(i) {
        if (i === r) {
          var L = cur.slice();
          if (!Core.isAllowed(s, L).ok) return;
          if (Core.canonicalLengths(s, L).join(",") !== L.join(",")) return;
          var od = Core.orbitData(Core.expand(s, L)), kn = od.crit[t];
          if (kn[0] > cfg.kmax || kn[1] > cfg.nmax) return;
          var ck = kn[0] + "," + kn[1];
          (cells[ck] = cells[ck] || []).push({ shape: id, lengths: L, M: Core.sum(L), P: od.P, viewer: vidx[id + "|" + L.join(",")] || null });
          return;
        }
        var hi = i === pin ? 1 : TABLE_N;
        for (var a = 1; a <= hi; a++) { cur[i] = a; rec(i + 1); }
      })(0);
    });
    var out = {}, unexpected = [];
    for (var k = 0; k <= cfg.kmax; k++) for (var n = 1; n <= cfg.nmax; n++) {
      var list = cells[k + "," + n] || null;
      if ((!list) !== cfg.expectEmpty(k, n)) unexpected.push("k=" + k + ", n=" + n + (list ? " has a portrait" : " has none"));
      if (!list) continue;
      list.sort(function (x, y) { return x.M - y.M; });
      var vi = null;
      for (var j = 0; j < list.length && !vi; j++) if (list[j].viewer) vi = list[j];
      var first = list[0];
      out[k + "," + n] = {
        list: list, first: first, viewerItem: vi, viewer: vi ? vi.viewer : null,
        viewerHref: vi ? (vi.viewer.href || "curve.html#" + encodeURIComponent(vi.viewer.cls) + "/" + vi.viewer.n) : null,
        galleryHash: cfg.hashPrefix + first.shape + "/" + first.lengths.join(","),
        galleryHref: "portraits.html#" + cfg.hashPrefix + first.shape + "/" + first.lengths.join(",")
      };
    }
    cache[key] = { D: D, cfg: cfg, cells: out, unexpected: unexpected };
    return cache[key];
  }

  /* ---------- rat2: the k/n grid of the other site, the Per_n(0) atlas ----------
   * A fixed list of the pages that exist there, copied from its models/manifest.json (its build 041c7d35,
   * read 2026-12-10): row k = 0 is Per_n(0), rows k >= 2 are PrePer_{k,n}; that site has no row k = 1.
   * The number is the genus as printed there. A cell links to RAT2.base + "#" + id (per<n> or pp<k><n>). */
  var RAT2 = {
    base: "https://callieshlb.github.io/per_n-viewer/", label: "rat<sub>2</sub>", rows: [0, 2, 3, 4, 5, 6], nmax: 9,
    genus: {
      "0,1": 0, "0,2": 0, "0,3": 0, "0,4": 0, "0,5": 1, "0,6": 6, "0,7": 24, "0,8": 69, "0,9": 188,
      "2,1": 0, "2,2": 0, "2,3": 0, "2,4": 2, "2,5": 11, "2,6": 28,
      "3,1": 0, "3,2": 0, "3,3": 1, "3,4": 5, "3,5": 29,
      "4,1": 0, "4,2": 0, "4,3": 3,
      "5,1": 4, "5,2": 1, "5,3": 16,
      "6,1": 14, "6,2": 9
    }
  };
  /* rat2Cell(k, n) -> {id, genus, href, name} for a page of the Per_n(0) atlas, or null */
  function rat2Cell(k, n) {
    var g = RAT2.genus[k + "," + n];
    if (g === undefined) return null;
    var id = k === 0 ? "per" + n : "pp" + k + n;
    return { id: id, genus: g, href: RAT2.base + "#" + id, name: k === 0 ? "Per_" + n + "(0)" : "PrePer_{" + k + "," + n + "}" };
  }
  var RAT2_FOOT = "Every cell opens a page of the Per<sub>n</sub>(0) atlas, which is another site. Row k = 0 is " +
    "Per<sub>n</sub>(0); rows k ≥ 2 are PrePer<sub>k,n</sub>. The number is the genus as printed there; it was not checked again here. " +
    "Empty cells: no page there yet.";
  function rat2GridHTML() {
    var h = '<div class="knp-title">' + RAT2.label + ": preperiod k and period n of the marked critical point</div>";
    h += '<table class="kngrid"><tr><th>k \\ n</th>';
    for (var n = 1; n <= RAT2.nmax; n++) h += "<th>" + n + "</th>";
    h += "</tr>";
    RAT2.rows.forEach(function (k) {
      h += "<tr><th>" + k + "</th>";
      for (var n = 1; n <= RAT2.nmax; n++) {
        var c = rat2Cell(k, n);
        if (!c) { h += '<td class="none"></td>'; continue; }
        h += '<td class="viewer"><a href="' + c.href + '" title="' + c.name + ": open it in the Per_n(0) atlas" + '">g ' + c.genus + "</a></td>";
      }
      h += "</tr>";
    });
    h += "</table>";
    h += '<p class="knp-foot">' + RAT2_FOOT + ' <a href="' + RAT2.base + '">Open its home page</a>.</p>';
    return h;
  }

  /* pages in a subfolder (x04/, x31/) set window.KN_MENU_PREFIX = "../" before loading this file (2026-12-12);
   * rel() prefixes the site-relative links of the menus; absolute links and anchors are left alone */
  function rel(h) { return /^([a-z]+:|#|\/)/i.test(h) ? h : ((root && root.KN_MENU_PREFIX) || "") + h; }
  /* the current curve, e.g. window.KN_MENU_CURRENT = "poly3:0,4": its cell is outlined */
  function isCur(key, k, n) { return !!(root && root.KN_MENU_CURRENT === key + ":" + k + "," + n); }

  /* ---------- poly3: the curves X(k,n) with k + n <= 6; a cell links only to a universal-cover viewer ----------
   * genus of X(k,n) and its tier, copied from data/poly3_data.js (site_build/draft_test_kn.js compares them):
   * V verifier-confirmed, P in print, T two sessions agree, O one session. */
  var POLY3 = {
    base: "poly3_walk.html#", kmax: 5, nmax: 6,
    /* universal-cover viewers: the family viewers of the genus-0 cells (the t-sphere; data/poly3_data.js family.href)
     * and the conformal surface of X(0,4) (the disc; x04/). X(1,3): family viewer added 2026-12-12 (tier O, not verified).
     * X(2,2): torus viewer x22/ added 2026-12-15 (verify-g1-x22 V1-V4 and V5-r2 CONFIRMED). */
    uc: {
      "0,1": "poly3.html?view#p3-0-1/109", "0,2": "poly3.html?view#p3-0-2/115", "0,3": "poly3.html?view#p3-0-3/137",
      "1,1": "poly3.html?view#p3-1-1/111", "1,2": "poly3.html?view#p3-1-2/119", "1,3": "poly3.html?view#p3-1-3/140",
      "2,1": "poly3.html?view#p3-2-1/120",
      "0,4": "x04/index.html",
      "3,1": "x31/index.html",
      "2,2": "x22/index.html"
    },
    genus: {
      "0,1": [0, "V"], "0,2": [0, "V"], "0,3": [0, "V"], "0,4": [6, "P"], "0,5": [42, "T"], "0,6": [188, "O"],
      "1,1": [0, "V"], "1,2": [0, "V"], "1,3": [0, "T"], "1,4": [6, "T"], "1,5": [45, "O"],
      "2,1": [0, "V"], "2,2": [1, "T"], "2,3": [20, "T"], "2,4": [97, "O"],
      "3,1": [3, "T"], "3,2": [11, "T"], "3,3": [94, "O"],
      "4,1": [24, "T"], "4,2": [64, "O"],
      "5,1": [114, "O"]
    }
  };
  var TIERS = { V: "verifier-confirmed", P: "in print", T: "computed, two sessions agree, not verified", O: "computed, one session, not verified" };
  /* poly3Cell(k, n) -> {genus, tier, href, uc, name} for a curve in the menu, or null; uc is its universal-cover viewer or null */
  function poly3Cell(k, n) {
    var g = POLY3.genus[k + "," + n];
    return g ? { genus: g[0], tier: g[1], href: POLY3.base + k + "," + n, uc: POLY3.uc[k + "," + n] || null,
                 name: k === 0 ? "Per_" + n : "PrePer_{" + k + "," + n + "}" } : null;
  }
  function poly3GridHTML() {
    var h = '<div class="knp-title">poly<sub>3</sub>: preperiod k and period n of the marked critical point</div><table class="kngrid"><tr><th>k \\ n</th>', k, n, c;
    for (n = 1; n <= POLY3.nmax; n++) h += "<th>" + n + "</th>";
    h += "</tr>";
    for (k = 0; k <= POLY3.kmax; k++) {
      h += "<tr><th>" + k + "</th>";
      for (n = 1; n <= POLY3.nmax; n++) {
        c = poly3Cell(k, n);
        if (!c) { h += '<td class="none"></td>'; continue; }
        h += c.uc ? '<td class="viewer' + (isCur("poly3", k, n) ? " cur" : "") + '"><a href="' + rel(c.uc) + '" title="' + c.name + ": open the viewer on its universal cover (" +
               (c.genus === 0 ? "the sphere" : c.genus === 1 ? "the plane" : "the disc") + "). Genus " + c.genus + ", " + TIERS[c.tier] + '">g ' + c.genus + "</a></td>"
             : '<td class="noview' + (isCur("poly3", k, n) ? " cur" : "") + '"><span title="' + c.name + ": no universal-cover viewer yet. Genus " + c.genus + ", " + TIERS[c.tier] + '">g ' + c.genus + "</span></td>";
      }
      h += "</tr>";
    }
    return h + '</table><p class="knp-foot">Blue cells open the curve on its universal cover: the sphere for genus 0, the plane for genus 1, the disc for genus ≥ 2. ' +
      'Grey cells have no such viewer yet. Row k = 0 is Per<sub>n</sub>; the other rows are PrePer<sub>k,n</sub>. ' +
      'The number is the genus of X(k,n); not all of them are verified (point at a cell to see). <a href="' + rel("poly3.html") + '">Table with equations, ends and sources</a>.</p>';
  }

  var FOOT = "grey: no viewer yet. Genus is RAW (taken from an earlier computation, not independently checked), except for the " +
    "curves with at most 4 marked points added 2026-12-11: checked by one independent verifier (point at a cell).";

  /* ---------- browser: menus in the top strip ---------- */
  var esc = function (x) {
    return String(x).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  function gridHTML(key) {
    var T = table(key), cfg = T.cfg, Core = root.PortraitCore, byId = {};
    root.CUBIC_DATA.shapes.forEach(function (s) { byId[s.id] = s; });
    var h = '<div class="knp-title">' + cfg.label + ": preperiod k and period n of " + cfg.who + "</div>";
    h += '<table class="kngrid"><tr><th>k \\ n</th>';
    for (var n = 1; n <= cfg.nmax; n++) h += "<th>" + n + "</th>";
    h += "</tr>";
    for (var k = 0; k <= cfg.kmax; k++) {
      h += "<tr><th>" + k + "</th>";
      for (n = 1; n <= cfg.nmax; n++) {
        var c = T.cells[k + "," + n];
        if (!c) { h += '<td class="none">none</td>'; continue; }
        if (c.viewer) {
          var it = c.viewerItem;
          h += '<td class="viewer' + (isCur(key, k, n) ? " cur" : "") + '"><a href="' + rel(c.viewerHref) + '" title="' +
            esc(Core.portraitName(byId[it.shape], it.lengths, true) + ": open the curve viewer" +
              (c.viewer.tier ? ". Genus " + c.viewer.genus + ", " + c.viewer.tier : "")) + '">g ' + esc(c.viewer.genus) + "</a></td>";
        } else {
          h += '<td class="noview' + (isCur(key, k, n) ? " cur" : "") + '"><a href="' + rel(c.galleryHref) + '" title="' +
            esc(Core.portraitName(byId[c.first.shape], c.first.lengths, true) + ": no viewer yet; open in the gallery") + '">no viewer yet</a></td>';
        }
      }
      h += "</tr>";
    }
    h += "</table>";
    h += '<p class="knp-foot">' + FOOT + "</p>";
    if (T.unexpected.length) h += '<p class="knp-foot" style="color:#9b2c1f">Self-check failed: ' + T.unexpected.join("; ") + "</p>";
    return h;
  }

  /* self-contained look (index.html does not load css/atlas.css) */
  var CSS = [
    "#top .knm { position:relative; display:inline-block; }",
    "#top .knbtn { font:inherit; font-size:13px; padding:3px 9px; border:1px solid #bbb; background:#fff; border-radius:4px; color:#2b2b2b; cursor:pointer; white-space:nowrap; line-height:1.5; }",
    "#top .knbtn:hover, #top .knbtn[aria-expanded=true] { background:#eef3ff; }",
    "#top .knpanel { position:absolute; left:0; top:calc(100% + 4px); z-index:50; background:#fff; border:1px solid #bbb; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,.15); padding:8px 10px; width:max-content; max-width:calc(100vw - 24px); font-size:13px; line-height:1.4; overflow-x:auto; box-sizing:border-box; }",
    /* narrow screens: the panel spans the screen under the strip and scrolls sideways if its table is wider */
    "@media (max-width:700px) { #top { position:relative; } #top .knm { position:static; } #top .knpanel { left:8px; right:8px; top:100%; width:auto; max-width:none; } }",
    "#top .knpanel[hidden] { display:none; }",
    ".knp-title { font-weight:600; margin:0 0 6px; white-space:normal; max-width:520px; }",
    "table.kngrid { border-collapse:collapse; font-size:12px; background:#fff; }",
    "table.kngrid th { background:#fafaf8; font-weight:600; border:1px solid #d9d9d9; padding:2px 6px; }",
    "table.kngrid td { border:1px solid #d9d9d9; padding:0; text-align:center; min-width:48px; height:30px; }",
    "table.kngrid td a { display:block; padding:5px 4px; text-decoration:none; }",
    "table.kngrid td.viewer { background:#e3ecff; }",
    "table.kngrid td.viewer a { color:#1f4fa3; font-weight:700; }",
    "table.kngrid td.viewer a:hover { background:#c9daff; }",
    "table.kngrid td.noview { background:#f1f0ec; }",
    "table.kngrid td.noview a { color:#8a8a8a; font-size:11px; }",
    "table.kngrid td.noview a:hover { background:#e4e3de; }",
    "table.kngrid td.noview span { display:block; padding:5px 4px; color:#8a8a8a; font-weight:600; cursor:default; }",
    "table.kngrid td.none { color:#b5b5b5; background:#f6f6f4; font-size:11px; }",
    ".knp-foot { color:#6b6b6b; font-size:12px; margin:6px 0 0; max-width:520px; white-space:normal; }",
    "table.kngrid td.cur { outline:2px solid #c0392b; outline-offset:-2px; }"
  ].join("\n");

  function installMenus() {
    var doc = root.document, top = doc && doc.getElementById("top");
    if (!top) return;
    var st = doc.createElement("style");
    st.textContent = CSS;
    doc.head.appendChild(st);
    var note = top.querySelector(".note");
    var open = null;
    function closeAll() {
      if (!open) return;
      open.panel.hidden = true; open.btn.setAttribute("aria-expanded", "false"); open = null;
    }
    /* a button with a panel under it; place(wrap) puts it into the strip; html() is called at the first opening */
    function addMenu(label, html, place) {
      var wrap = doc.createElement("span");
      wrap.className = "knm";
      var btn = doc.createElement("button");
      btn.type = "button"; btn.className = "tab knbtn";
      btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-haspopup", "true");
      btn.innerHTML = label + " k/n ▾";
      var panel = doc.createElement("div");
      panel.className = "knpanel"; panel.hidden = true;
      wrap.appendChild(btn); wrap.appendChild(panel);
      place(wrap);
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var was = open && open.panel === panel;
        closeAll();
        if (was) return;
        if (!panel.innerHTML) panel.innerHTML = html();
        panel.hidden = false; btn.setAttribute("aria-expanded", "true");
        if (panel.getBoundingClientRect && root.innerWidth > 700) {      // keep the panel inside the window
          panel.style.left = "0px";
          var over = panel.getBoundingClientRect().right - (doc.documentElement.clientWidth - 8);
          if (over > 0) panel.style.left = -Math.ceil(over) + "px";
        }
        open = { panel: panel, btn: btn };
      });
      panel.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (ev.target.closest && ev.target.closest("a")) closeAll();
      });
    }
    /* rat2: the plain link to the Per_n(0) atlas becomes a menu with its k/n grid (the link stays if this fails) */
    var links = top.querySelectorAll ? top.querySelectorAll("a.tab") : [], rat = null;
    for (var i = 0; i < links.length && !rat; i++) if (links[i].getAttribute("href") === RAT2.base) rat = links[i];
    if (rat && rat.parentNode && rat.parentNode.replaceChild) {
      addMenu(RAT2.label, rat2GridHTML, function (wrap) { rat.parentNode.replaceChild(wrap, rat); });
    }
    addMenu(CONFIG.poly3.label, poly3GridHTML, function (wrap) { top.insertBefore(wrap, note || null); });
    if (root.CUBIC_DATA && root.PortraitCore) {
      KEYS.forEach(function (key) {
        if (key !== "poly3") addMenu(CONFIG[key].label, function () { return gridHTML(key); }, function (wrap) { top.insertBefore(wrap, note || null); });
      });
    }
    doc.addEventListener("click", closeAll);
    doc.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });
  }
  if (root.document) {
    if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", installMenus);
    else installMenus();
  }

  return { CONFIG: CONFIG, KEYS: KEYS, table: table, viewerIndex: viewerIndex, gridHTML: gridHTML, FOOT: FOOT, TABLE_N: TABLE_N,
           RAT2: RAT2, rat2Cell: rat2Cell, rat2GridHTML: rat2GridHTML, POLY3: POLY3, poly3Cell: poly3Cell, poly3GridHTML: poly3GridHTML };
});
