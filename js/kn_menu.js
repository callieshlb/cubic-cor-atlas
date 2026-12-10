/* k/n grids of the cubic PCF COR atlas: for poly3 and BiCrit3, the preperiod k and period n of one
 * marked critical point. Shared by the top-strip menus of every page and by the gallery's own tables
 * (js/portraits.js calls KnMenu.table).
 * Needs window.CUBIC_DATA (data/portraits_data.js) and PortraitCore; window.CUBIC_CURVES
 * (data/curves_data.js) for the viewer links (without it no cell has a viewer).
 * Browser: window.KnMenu (and the menus are added to #top). Node: module.exports (pure part only).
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
        var s = byId[m.shape];
        if (!s || !m.lengths || m.lengths.length !== s.weights.length) return;
        var k = s.id + "|" + Core.canonicalLengths(s, m.lengths).join(",");
        if (!idx[k]) idx[k] = { cls: c.id, n: m.n, genus: c.genus };
      });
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
        viewerHref: vi ? "curve.html#" + encodeURIComponent(vi.viewer.cls) + "/" + vi.viewer.n : null,
        galleryHash: cfg.hashPrefix + first.shape + "/" + first.lengths.join(","),
        galleryHref: "portraits.html#" + cfg.hashPrefix + first.shape + "/" + first.lengths.join(",")
      };
    }
    cache[key] = { D: D, cfg: cfg, cells: out, unexpected: unexpected };
    return cache[key];
  }

  var FOOT = "grey: no viewer yet. Genus is RAW (taken from an earlier computation, not independently checked).";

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
          h += '<td class="viewer"><a href="' + c.viewerHref + '" title="' +
            esc(Core.portraitName(byId[it.shape], it.lengths, true) + ": open the curve viewer") + '">g ' + esc(c.viewer.genus) + "</a></td>";
        } else {
          h += '<td class="noview"><a href="' + c.galleryHref + '" title="' +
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
    "#top .knpanel { position:absolute; left:0; top:calc(100% + 4px); z-index:50; background:#fff; border:1px solid #bbb; border-radius:6px; box-shadow:0 4px 14px rgba(0,0,0,.15); padding:8px 10px; width:max-content; max-width:calc(100vw - 24px); font-size:13px; line-height:1.4; }",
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
    "table.kngrid td.none { color:#b5b5b5; background:#f6f6f4; font-size:11px; }",
    ".knp-foot { color:#6b6b6b; font-size:12px; margin:6px 0 0; max-width:520px; white-space:normal; }"
  ].join("\n");

  function installMenus() {
    var doc = root.document, top = doc && doc.getElementById("top");
    if (!top || !root.CUBIC_DATA || !root.PortraitCore) return;
    var st = doc.createElement("style");
    st.textContent = CSS;
    doc.head.appendChild(st);
    var note = top.querySelector(".note");
    var open = null;
    function closeAll() {
      if (!open) return;
      open.panel.hidden = true; open.btn.setAttribute("aria-expanded", "false"); open = null;
    }
    KEYS.forEach(function (key) {
      var wrap = doc.createElement("span");
      wrap.className = "knm";
      var btn = doc.createElement("button");
      btn.type = "button"; btn.className = "tab knbtn";
      btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-haspopup", "true");
      btn.innerHTML = CONFIG[key].label + " k/n ▾";
      var panel = doc.createElement("div");
      panel.className = "knpanel"; panel.hidden = true;
      wrap.appendChild(btn); wrap.appendChild(panel);
      top.insertBefore(wrap, note || null);
      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var was = open && open.panel === panel;
        closeAll();
        if (was) return;
        if (!panel.innerHTML) panel.innerHTML = gridHTML(key);
        panel.hidden = false; btn.setAttribute("aria-expanded", "true");
        open = { panel: panel, btn: btn };
      });
      panel.addEventListener("click", function (ev) {
        ev.stopPropagation();
        if (ev.target.closest && ev.target.closest("a")) closeAll();
      });
    });
    doc.addEventListener("click", closeAll);
    doc.addEventListener("keydown", function (ev) { if (ev.key === "Escape") closeAll(); });
  }
  if (root.document) {
    if (root.document.readyState === "loading") root.document.addEventListener("DOMContentLoaded", installMenus);
    else installMenus();
  }

  return { CONFIG: CONFIG, KEYS: KEYS, table: table, viewerIndex: viewerIndex, gridHTML: gridHTML, FOOT: FOOT, TABLE_N: TABLE_N };
});
