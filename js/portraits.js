/* Portraits page of the cubic COR atlas. Needs window.CUBIC_DATA, PortraitCore, PortraitLayout, PortraitSVG.
 *
 * The gallery shows one card per reduced portrait. A click on a card opens it in place (it spans the
 * row); inside it the reader varies the arrow lengths and sees the portrait, its local degree data,
 * totals, constraints, curves on file and source ids. One card is open at a time.
 * URL hash (unchanged format): #A1, #poly3, #B2 (a family or view), #A1-s12/1,1,2,1 (open card with
 * lengths), #poly3/A2-s02/1,2. Internal ids (A1-s12) appear only in hashes and the source-ids line. */
(function () {
  "use strict";
  var D = window.CUBIC_DATA, Core = window.PortraitCore, Lay = window.PortraitLayout, SVG = window.PortraitSVG;
  var MV = window.MergeView || null;   /* merge portraits (js/merge_view.js, data/merge_data.js), 2026-12-15 */
  if (!D || !Core || !Lay || !SVG) return;

  var MAXLEN = 12, TABLE_N = 8;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var subs = function (s) { return esc(s).replace(/(rat|poly|BiCrit|Per)(\d)/g, "$1<sub>$2</sub>"); };
  var letter = Core.arrowLetter;
  var vec = function (L) { return "(" + L.join(",") + ")"; };
  var svgOf = SVG.svgOf;

  /* ---------- indexes ---------- */
  var shapeById = {};
  D.shapes.forEach(function (s) { shapeById[s.id] = s; });
  var censusByKey = {};
  D.census.forEach(function (c) { censusByKey[c[0] + "|" + c[1].join(",")] = c[2]; });
  var e83ByKey = {};
  D.e83.forEach(function (e) {
    var k = e.shape + "|" + e.lengths.join(",");
    (e83ByKey[k] = e83ByKey[k] || []).push(e);
  });
  var keyOf = function (s, L) { return s.id + "|" + L.join(","); };
  /* curve viewer index (data/curves_data.js may be absent): E83 number -> class id */
  var curveOfE83 = {};
  if (window.CUBIC_CURVES && window.CUBIC_CURVES.classes) {
    window.CUBIC_CURVES.classes.forEach(function (c) {
      (c.members || []).forEach(function (m) { if (!m.held) curveOfE83[m.n] = c.id; });   /* held maps: no viewer link */
    });
  }
  /* curves added 2026-12-11 (batch "m4"; site_m4/): census id -> viewers, and the portraits of positive genus
   * of that range without a viewer (CUBIC_CURVES.pending); also by reduced portrait|lengths for the tags */
  var m4OfCensus = {}, m4ByKey = {}, pendingOfCensus = {};
  if (window.CUBIC_CURVES && window.CUBIC_CURVES.classes) {
    window.CUBIC_CURVES.classes.forEach(function (c) {
      if (c.batch !== "m4" && c.batch !== "p5" && c.batch !== "raw") return;     /* "p5": the genus-0 curves of the |P| <= 5 batches (site_p5/) */
      (c.members || []).forEach(function (m) {
        var v = { cls: c.id, n: m.n, genus: c.genus, e: c.e || null, tier: c.tier_short, note: c.curve_note || null,
                  held: !!m.held, held_reason: m.held_reason || null };   /* held map (p5 fix phase, site_p5/held_p5.json): the card says so and has no viewer link */
        (m4OfCensus[m.census] = m4OfCensus[m.census] || []).push(v);
        (m4ByKey[m.shape + "|" + m.lengths.join(",")] = m4ByKey[m.shape + "|" + m.lengths.join(",")] || []).push(v);
        /* another component of the same curve without a viewer (its genus), for the tag */
        (c.other_genus || []).forEach(function (g) { m4ByKey[m.shape + "|" + m.lengths.join(",")].push({ genus: g, pending: true }); });
      });
    });
    (window.CUBIC_CURVES.pending || []).forEach(function (p) {
      pendingOfCensus[p.census] = p;
      (m4ByKey[p.shape + "|" + p.lengths.join(",")] = m4ByKey[p.shape + "|" + p.lengths.join(",")] || []).push({ genus: p.genus, pending: true });
    });
  }
  var famById = {};
  D.families.forEach(function (f) { famById[f.id] = f; });

  /* views: the four families plus poly3 (a view of A2) */
  var POLY3_SHAPES = ["A2-s02", "A2-s05"];
  var EXTRA_DESC = { B2: " These are the bicritical cubics, BiCrit3." };
  var VIEWS = [
    { key: "all", stratum: null, title: "All families",
      desc: "Every reduced portrait of the four families together. poly3 is a view inside the family marked 3,2 · free 2, " +
        "so its portraits are counted there and not again." },
    { key: "A1", stratum: "A1" },
    { key: "A2", stratum: "A2" },
    { key: "poly3", stratum: "A2", shapes: POLY3_SHAPES, title: "poly3",
      desc: "Cubic polynomials: inside the family marked 3,2 · free 2, the critical point of local degree 3 is fixed." },
    { key: "B1", stratum: "B1" },
    { key: "B2", stratum: "B2" }
  ];
  VIEWS.forEach(function (v) {
    if (v.key === "all") { v.shapeList = D.shapes.slice(); return; }
    var f = famById[v.stratum];
    if (!v.title) { v.title = Core.familyName(f.types); v.desc = f.desc + (EXTRA_DESC[v.key] || ""); }
    v.shapeList = v.shapes ? v.shapes.map(function (id) { return shapeById[id]; })
                           : D.shapes.filter(function (s) { return s.stratum === v.stratum; });
  });
  var viewByKey = {};
  VIEWS.forEach(function (v) { viewByKey[v.key] = v; });

  /* ---------- grades (added 2026-12-12): hyperbolic, then subhyperbolic, then merge, then symmetry (2026-12-15) ----------
   * hyperbolic: every cycle of the portrait contains a marked critical point; subhyperbolic: some cycle does not.
   * Decided on the reduced portrait (its cycles and their critical vertices are those of every expansion);
   * renderStatic re-checks this against the expanded portrait of every census entry. Merge portraits (an infinite
   * orbit shared by two or more critical points) are not in the census of 2026-12-09. */
  var GRADES = [
    { key: "hyperbolic", title: "Hyperbolic", desc: "every cycle of the portrait contains a marked critical point" },
    { key: "subhyperbolic", title: "Subhyperbolic",
      desc: "some cycle contains no marked critical point: a marked critical point is strictly preperiodic and lands on it" },
    { key: "merge", title: "Merge", notYet: !MV,
      desc: "the orbits of two or more critical points meet, f<sup>a</sup>(c<sub>i</sub>) = f<sup>b</sup>(c<sub>j</sub>), " +
        "and the orbit they share is infinite" },
    { key: "symmetry", title: "Symmetry", notYet: true,
      desc: "a Möbius map σ that commutes with f, or only with an iterate of f (a twisted symmetry), carries one critical " +
        "orbit onto another, σ(f<sup>n</sup>(c<sub>i</sub>)) = f<sup>n</sup>(c<sub>j</sub>) or a twisted version; neither orbit " +
        "has to be finite and they never have to meet" }
  ];
  var gradeByKey = {};
  GRADES.forEach(function (g) { gradeByKey[g.key] = g; });
  function cyclesOf(next) {
    var seen = next.map(function () { return 0; }), out = [];
    for (var v = 0; v < next.length; v++) {
      var at = {}, seq = [], x = v;
      while (at[x] === undefined && !seen[x]) { at[x] = seq.length; seq.push(x); x = next[x]; }
      if (!seen[x] && at[x] !== undefined) out.push(seq.slice(at[x]));
      seq.forEach(function (y) { seen[y] = 1; });
    }
    return out;
  }
  function isHyperbolic(next, m) {
    return cyclesOf(next).every(function (c) { return c.some(function (v) { return v < m; }); });
  }
  var gradeOf = {};
  D.shapes.forEach(function (s) { gradeOf[s.id] = isHyperbolic(s.next, Core.nCritical(s)) ? "hyperbolic" : "subhyperbolic"; });
  var inGrade = function (s) { return state.grade === "all" || gradeOf[s.id] === state.grade; };
  var no = function (s) { return Core.shapeName(s); };          // "no. 12"
  var handle = function (s) { return Core.shapeHandle(s); };    // "2,2,2 | 2 · no. 12"

  /* the arrow pinned to length 1 in the poly3 view: the loop at the vertex of weight 3 */
  function poly3Pin(s) {
    for (var i = 0; i < s.weights.length; i++) if (s.weights[i] === 3 && s.next[i] === i) return i;
    return null;
  }

  /* where the points mapping to a vertex have local degrees adding to more than 3, in words */
  function overflowWords(s, v, weight) {
    return "the points mapping to " + (v < s.weights.length ? Core.vertexLabel(s, v) : "a point on an arrow") +
      " would have local degrees adding to " + weight + " (at most 3 allowed)";
  }

  function evalVec(s, L) {
    var a = Core.isAllowed(s, L);
    var canon = Core.canonicalLengths(s, L);
    var out = { allowed: a.ok, canon: canon, isCanon: canon.join(",") === L.join(","), M: Core.sum(L) };
    if (!a.ok) {
      out.badVertex = a.vertex; out.badWeight = a.weight;
      out.badWords = overflowWords(s, a.vertex, a.weight);
    }
    var od = Core.orbitData(a.portrait);
    out.P = od.P; out.crit = od.crit;
    var k = keyOf(s, canon);
    out.census = a.ok ? censusByKey[k] || null : null;
    out.e83 = a.ok ? e83ByKey[k] || [] : [];
    out.prof = Core.fibreProfile(s, L);
    return out;
  }
  /* short tag for tables and chips: a curve is on file, with its genus */
  function curveTag(list) {
    if (!list || !list.length) return "";
    return list.map(function (e) { return "curve g" + (e.genus === null ? " ?" : e.genus); }).join("; ");
  }
  /* the tag of a portrait: the curves added 2026-12-11 where there are any (one tag per genus), else the E83 list */
  function curveTagOf(key) {
    var L = m4ByKey[key];
    if (!L || !L.length) return curveTag(e83ByKey[key]);
    var seen = {};
    return L.filter(function (v) { if (seen[v.genus]) return false; seen[v.genus] = true; return true; })
      .map(function (v) { return "curve g" + v.genus; }).join("; ");
  }
  function e83Source(e) { return "E83 #" + e.n + " (class " + e.cls + ")"; }

  /* ---------- constraints in words ---------- */
  function constraintsText(s) {
    var mf = Core.minimalForbidden(s);
    if (!mf.length) return "any lengths";
    return mf.map(function (S) {
      var ls = S.map(letter);
      if (S.length === 1) return ls[0] + " ≥ 2";
      if (S.length === 2) return ls.join(", ") + " not both 1";
      return ls.join(", ") + " not all 1";
    }).join("; ");
  }

  /* ---------- state ---------- */
  var state = { view: "A1", grade: "all", shape: null, lengths: null, listM: 6 };

  function pinOf() {
    if (state.view !== "poly3" || !state.shape) return null;
    return poly3Pin(shapeById[state.shape]);
  }

  function defaultLengths(s, pin) {
    for (var M = s.weights.length; M <= 3 * MAXLEN; M++) {
      var list = Core.enumerate(s, M).filter(function (L) { return pin === null || L[pin] === 1; });
      if (list.length) return list[0];
    }
    return s.weights.map(function () { return 2; });
  }

  function writeHash() {
    var h = "#" + (state.view === "poly3" && state.shape ? "poly3/" : "");
    if (state.shape) h += state.shape + "/" + state.lengths.join(",");
    else h += state.view + (state.grade !== "all" ? "/" + state.grade : "");
    lastHash = h;
    try { history.replaceState(null, "", h); } catch (e) { location.hash = h; }
  }
  var lastHash = null;

  function readHash() {
    var h = decodeURIComponent((location.hash || "").replace(/^#/, ""));
    if (!h) return false;
    var parts = h.split("/"), view = null;
    /* #A1/hyperbolic, #poly3/subhyperbolic: a family or view with a grade (no open card) */
    var gradeIn = function (x) { return gradeByKey[x] ? x : "all"; };
    if (parts[0] === "poly3") { view = "poly3"; parts.shift(); }
    else if (viewByKey[parts[0]]) { state.view = parts[0]; state.grade = gradeIn(parts[1]); state.shape = null; return true; }
    if (!parts.length || !parts[0] || gradeByKey[parts[0]]) {
      if (view) { state.view = view; state.grade = gradeIn(parts[0]); state.shape = null; return true; }
      return false;
    }
    var s = shapeById[parts[0]];
    if (!s) return false;
    if (view === "poly3" && POLY3_SHAPES.indexOf(s.id) < 0) view = null;
    state.view = view || s.stratum;
    if (state.grade !== "all" && state.grade !== gradeOf[s.id]) state.grade = "all";
    state.shape = s.id;
    var L = null;
    if (parts[1]) {
      L = parts[1].split(",").map(function (x) { return parseInt(x, 10); });
      var ok = L.length === s.weights.length && L.every(function (a) { return a >= 1 && a <= MAXLEN; });
      if (!ok) L = null;
    }
    var pin = view === "poly3" ? poly3Pin(s) : null;
    if (L && pin !== null) L[pin] = 1;
    state.lengths = L || defaultLengths(s, pin);
    return true;
  }

  /* ---------- family selector and summary ---------- */
  function renderSelector() {
    $("famsel").innerHTML = VIEWS.map(function (v) {
      return '<button type="button" role="tab" data-view="' + v.key + '" class="' + (v.key === state.view ? "on" : "") +
        '" aria-selected="' + (v.key === state.view) + '">' + subs(v.title) + "</button>";
    }).join("");
    Array.prototype.forEach.call($("famsel").querySelectorAll("button"), function (b) {
      b.onclick = function () { selectView(b.getAttribute("data-view")); };
    });
    /* grade row: counts are reduced portraits of this family or view */
    var v = viewByKey[state.view], n = { all: v.shapeList.length, hyperbolic: 0, subhyperbolic: 0, merge: MV ? MV.listFor(v.key).length : null, symmetry: "5 curves" };
    v.shapeList.forEach(function (s) { n[gradeOf[s.id]]++; });
    var opts = [{ key: "all", title: "All grades" }].concat(GRADES);
    $("gradesel").innerHTML = '<span class="glabel">Grade:</span>' + opts.map(function (g) {
      var on = g.key === state.grade;
      return '<button type="button" role="tab" data-grade="' + g.key + '" class="' + (on ? "on" : "") + '" aria-selected="' + on +
        '" title="' + (g.desc ? esc(g.title + ": " + g.desc.replace(/<[^>]+>/g, "")) : "all reduced portraits of this family") + '">' +
        esc(g.title) + ' <span class="gn">' + (n[g.key] === null ? "not yet" : n[g.key]) + "</span></button>";
    }).join("");
    Array.prototype.forEach.call($("gradesel").querySelectorAll("button"), function (b) {
      b.onclick = function () { selectGrade(b.getAttribute("data-grade")); };
    });
  }

  function renderSummary() {
    var v = viewByKey[state.view], counts = { hyperbolic: [], subhyperbolic: [], all: [] }, note = "";
    for (var M = 1; M <= 10; M++) { counts.hyperbolic.push(0); counts.subhyperbolic.push(0); counts.all.push(0); }
    var add = function (s, M, c) { counts[gradeOf[s.id]][M - 1] += c; counts.all[M - 1] += c; };
    if (v.key === "poly3") {
      v.shapeList.forEach(function (s) {
        var pin = poly3Pin(s);
        Core.enumerate(s, 10).forEach(function (L) { if (L[pin] === 1) add(s, Core.sum(L), 1); });
      });
      note = '<p class="small">Counted in this page from ' + v.shapeList.map(no).join(" and ") + " of the family " +
        esc(Core.familyName(famById.A2.types)) + ", with the loop at c1 of length 1.</p>";
    } else {
      v.shapeList.forEach(function (s) { for (var M = 1; M <= 10; M++) add(s, M, s.byM[String(M)]); });
    }
    var html = '<p class="famdesc"><b>' + subs(v.title) + ".</b> " + subs(v.desc) + "</p>";
    html += '<div class="scroll"><table class="counts"><caption class="small" style="caption-side:top;text-align:left">' +
      "portraits by number of marked points M and by grade</caption><tr><th>M</th>";
    for (M = 1; M <= 10; M++) html += "<th>" + M + "</th>";
    html += "</tr>";
    [["hyperbolic", "hyperbolic"], ["subhyperbolic", "subhyperbolic"], ["all", "all"]].forEach(function (row) {
      var dim = state.grade !== "all" && state.grade !== row[0];
      html += "<tr" + (row[0] === "all" ? ' class="tot"' : "") + (dim ? ' class="dim"' : "") + "><th>" + row[1] + "</th>";
      counts[row[0]].forEach(function (c) { html += "<td>" + c + "</td>"; });
      html += "</tr>";
    });
    var mc = MV ? MV.countsFor(v.key) : null;
    if (mc) {
      html += "<tr" + (state.grade !== "all" && state.grade !== "merge" ? ' class="dim"' : "") + '><th title="' +
        esc(MV.data.meta.tier) + '">merge (verified)</th>';
      for (M = 1; M <= 10; M++) html += "<td>" + (M <= mc.length ? mc[M - 1] : "–") + "</td>";
      html += "</tr>";
    } else {
      html += '<tr class="dim"><th>merge</th><td colspan="10" style="text-align:left">not yet enumerated</td></tr>';
    }
    html += '<tr class="dim"><th>symmetry</th><td colspan="10" style="text-align:left">not yet enumerated as portraits (five example curves, list potentially incomplete: ' +
      '<a href="symmetric.html">symmetric curves</a>)</td></tr>';
    html += "</table></div>";
    html += '<p class="small">' + v.shapeList.length + " reduced portrait" + (v.shapeList.length === 1 ? "" : "s") + ".</p>" + note;
    $("famsummary").innerHTML = html;
  }

  /* ---------- k/n tables (poly3, BiCrit3): cells from js/kn_menu.js (the same as the top-strip menus) ---------- */
  function renderKN() {
    var KM = window.KnMenu;
    if (!KM || !KM.CONFIG[state.view]) { $("kn").innerHTML = ""; return; }
    var T = KM.table(state.view), cfg = T.cfg;
    var html = '<h3>Preperiod k and period n of ' + esc(cfg.who) + "</h3>";
    html += '<div class="scroll"><table class="grid"><tr><th>k \\ n</th>';
    for (var n = 1; n <= cfg.nmax; n++) html += "<th>" + n + "</th>";
    html += "</tr>";
    for (var k = 0; k <= cfg.kmax; k++) {
      html += "<tr><th>" + k + "</th>";
      for (n = 1; n <= cfg.nmax; n++) {
        var cell = T.cells[k + "," + n];
        if (!cell) { html += '<td class="none">none</td>'; continue; }
        var c = cell.viewerItem || cell.first, s = shapeById[c.shape];
        var sel = state.shape === c.shape && state.lengths && state.lengths.join(",") === c.lengths.join(",");
        var more = cell.list.length > 1 ? " +" + (cell.list.length - 1) : "";
        if (cell.viewer) {
          html += '<td class="ok viewer' + (sel ? " sel" : "") + '"><a href="' + cell.viewerHref + '" title="' +
            esc(Core.portraitName(s, c.lengths, true) + ", M = " + c.M + ", |P| = " + c.P + ": open the curve viewer (genus " +
              (cell.viewer.tier || "RAW") + ")") +
            '">' + esc(no(s)) + "<br>" + vec(c.lengths) + more + '<span class="tag">g ' + esc(cell.viewer.genus) + "</span></a></td>";
        } else {
          var pc = state.view === "poly3" ? KM.poly3Cell(k, n) : null;   // the curve has a viewer, though none that starts from this portrait
          html += '<td class="ok noview' + (pc ? " walk" : "") + (sel ? " sel" : "") + '"><button type="button" data-shape="' + c.shape + '" data-len="' +
            c.lengths.join(",") + '" title="' + esc(Core.portraitName(s, c.lengths, true) + ", M = " + c.M + ", |P| = " + c.P +
            (pc ? "" : ": no viewer yet") + "; opens its card below") + '">' + esc(no(s)) + "<br>" + vec(c.lengths) + more +
            (pc ? "" : '<span class="tag">no viewer yet</span>') + "</button>" +
            (pc ? '<a href="' + pc.href + '" title="' + esc(pc.name) + ': open the viewer">viewer, g ' + pc.genus + "</a>" : "") + "</td>";
        }
      }
      html += "</tr>";
    }
    html += "</table></div>";
    html += '<p class="small">A cell shows the portrait with the smallest M (lengths searched up to ' + KM.TABLE_N +
      " per arrow" + (state.view === "poly3" ? ", loop at c1 of length 1" : "") + "); a cell with a curve viewer " +
      "links straight to the viewer (it shows the first portrait of the cell that has one). Grades: the row k = 0 is " +
      "hyperbolic (the marked critical point is periodic); the rows k ≥ 1 are subhyperbolic (it lands on a cycle that " +
      "contains no marked critical point). " + esc(KM.FOOT) + "</p>";
    if (T.unexpected.length) {
      html = '<div class="warn"><b>Self-check failed.</b> The table differs from the expected pattern at: ' +
        esc(T.unexpected.join("; ")) + ".</div>" + html;
    }
    $("kn").innerHTML = html;
    Array.prototype.forEach.call($("kn").querySelectorAll("button[data-shape]"), function (b) {
      b.onclick = function () {
        openCard(b.getAttribute("data-shape"), b.getAttribute("data-len").split(",").map(Number), true);
      };
    });
  }

  /* ---------- gallery ---------- */
  function renderGallery() {
    var v = viewByKey[state.view];
    var html = "<h2>Reduced portraits</h2>";
    html += '<p class="small">The number of a reduced portrait (no. 1, no. 2, …) is its position in a list within its family, ' +
      "ordered by number of arrows; it has no further meaning. Click a card to vary the lengths of its arrows.</p>";
    if (v.key === "poly3") html += '<p class="small">The loop at c1 (the critical point of local degree 3) has length 1 in this view.</p>';
    /* one section per grade, in the order hyperbolic, subhyperbolic, merge, symmetry; inside it, groups by number of arrows */
    GRADES.forEach(function (g) {
      if (state.grade !== "all" && state.grade !== g.key) return;
      var list = g.key === "merge" && MV ? MV.listFor(v.key) : v.shapeList.filter(function (s) { return gradeOf[s.id] === g.key; });
      html += '<section class="gsec" id="g-' + g.key + '"><h2 class="gh">' + esc(g.title) +
        ' <span class="gn">' + (g.key === "symmetry" ? "5 example curves, list potentially incomplete" :
          g.notYet ? "not yet enumerated" : list.length + " reduced portrait" + (list.length === 1 ? "" : "s") +
          (g.key === "merge" ? " (verified, combinatorial)" : "")) +
        '</span></h2><p class="gdef">' + g.desc + ".</p>";
      if (g.key === "merge" && MV) {
        html += '<div class="status"><b>Verified 2026-12-17, combinatorially.</b> An independent verifier re-derived the shape lists and every count shown here (M &le; 9) by routes of its own (three for M &le; 8, two at M = 9), and they agree. Reduced merge portraits: the free critical ' +
          "point's infinite orbit is shared with one or more marked critical points. The shared orbit is drawn from the root: " +
          "its next point as an open circle, then a dotted line. In these cards every critical point is drawn, the free one " +
          "included. Two independent enumerations agree on the list of shapes, and the list is complete: every " +
          "shape has a portrait with M at most 8. M counts the points on finite arrows (the sum of the finite arrow lengths), " +
          "as M = a<sub>1</sub> + … + a<sub>r</sub> in the census. Grade chips grade the finite part (hyperbolic, " +
          "subhyperbolic, or no finite part). " + esc(MV.data.meta.overlap.charAt(0).toUpperCase() + MV.data.meta.overlap.slice(1)) +
          ". <b>Split by equal times:</b> two critical points that reach the root after the same number of steps " +
          "(f<sup>k</sup>(c1) = f<sup>k</sup>(c2)) count as a different portrait from two that reach it at different times. " +
          "Each card lists its splits; a = sign joins critical points with equal times. This view has " +
          (MV.data.splitCounts ? MV.data.splitCounts[v.key] : "?") + " reduced portraits after the split. The finite part of the " +
          "portrait is ignored in the split, a rule that may be revised. These are abstract portraits: whether a cubic map realises each one is not decided here. Cards are not " +
          "interactive yet.</div>";
        var mby = {};
        list.forEach(function (s) { (mby[s.r] = mby[s.r] || []).push(s); });
        Object.keys(mby).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
          html += '<div class="rgroup"><h3>' + r + " vertices" + '</h3><div class="cards">';
          mby[r].forEach(function (s) { html += MV.cardHTML(s, v.key === "all"); });
          html += "</div></div>";
        });
      } else if (g.key === "merge") {
        html += '<div class="status"><b>Not yet in this atlas.</b> Merge portraits have not been enumerated for the cubic ' +
          "families yet.</div>";
      } else if (g.key === "symmetry") {
        html += '<div class="status"><b>Potentially incomplete.</b> Symmetry portraits have not been enumerated yet. Below are ' +
          "the five example curves that have viewers, with the type of symmetry each one has, and the types of finite-order " +
          "symmetry found so far for cubic maps. That classification is RAW: two independent routes agree on every row, but " +
          "no verifier has checked it yet, and some cases are still open (the sub-loci with larger symmetry groups, and two " +
          "possible exceptional kinds: families of Lattès-like maps, and maps commuting with an iterate that do not come from " +
          "f itself).</div>";
        html += '<div class="scroll"><table class="counts symtab"><caption class="small" style="caption-side:top;' +
          'text-align:left">example curves (curves and their counts of postcritically finite maps independently checked; ' +
          "symmetry type RAW)</caption><tr><th>curve</th><th>what it is</th><th>symmetry type</th><th>σ on the critical points</th></tr>" +
          [["S1", "sym/s1.html", "odd cubic polynomials", "C2-I (σ = τ, f fixes the two fixed points of σ); degenerate polynomial stratum", "order 2"],
           ["S2", "sym/s2.html", "a rotation of order 3", "C3-aut (σ = τ)", "fixes one, permutes the other three in a 3-cycle"],
           ["S3", "sym/s3.html", "a twisted symmetry, commuting only with the second iterate", "C3-twist (τ = σ<sup>−1</sup>, period 2)",
            "fixes one, permutes the other three in a 3-cycle"],
           ["E1", "sym/e1.html", "odd maps", "C2-I", "two 2-cycles"],
           ["E2", "sym/e2.html", "odd maps", "C2-II (σ = τ, f swaps the two fixed points of σ)", "two 2-cycles"]].map(function (r) {
            return '<tr><th><a href="' + r[1] + '">' + r[0] + "</a></th><td>" + r[2] + "</td><td>" + r[3] + "</td><td>" + r[4] + "</td></tr>";
          }).join("") + "</table></div>";
        html += '<div class="scroll"><table class="counts symtab"><caption class="small" style="caption-side:top;' +
          'text-align:left">types of finite-order symmetry f ∘ σ = τ ∘ f of cubic maps found so far (RAW), with the dimension of ' +
          "the locus in the moduli space of cubic maps (dimension 4)</caption><tr><th>type</th><th>dimension</th><th>σ on the " +
          "critical points</th><th>gives a relation between critical orbits</th></tr>" +
          [["C2-I: τ = σ of order 2, f fixes the fixed points of σ", "2", "two 2-cycles", "yes (period 1)"],
           ["C2-II: τ = σ of order 2, f swaps the fixed points of σ", "2", "two 2-cycles", "yes (period 1)"],
           ["C3-aut: τ = σ of order 3", "1", "one fixed, a 3-cycle", "yes (period 1)"],
           ["C3-twist: τ = σ<sup>−1</sup> of order 3", "1", "one fixed, a 3-cycle", "yes (period 2)"],
           ["order 2 or 3, τ sharing one fixed point with σ", "3 (order 2), 2 (order 3)", "", "no"],
           ["order 2 or 3, τ and σ with disjoint fixed points", "4 (order 2), 3 (order 3)", "", "no (every cubic map has three such pairs of order 2)"],
           ["maps α ∘ z<sup>3</sup> ∘ β (family B2)", "0 to 2", "", "any order; nothing else has order 4 or more"]].map(function (r) {
            return "<tr><td>" + r[0] + "</td><td>" + r[1] + "</td><td>" + r[2] + "</td><td>" + r[3] + "</td></tr>";
          }).join("") + "</table></div>";
        html += '<p class="small">Viewers for the example curves: <a href="symmetric.html">symmetric curves</a>.</p>';
      } else if (!list.length) {
        html += '<p class="small">none in this ' + (v.key === "poly3" ? "view" : v.key === "all" ? "list" : "family") + ".</p>";
      } else {
        var byR = {};
        list.forEach(function (s) { (byR[s.r] = byR[s.r] || []).push(s); });
        Object.keys(byR).map(Number).sort(function (a, b) { return a - b; }).forEach(function (r) {
          html += '<div class="rgroup"><h3>' + r + " arrow" + (r === 1 ? "" : "s") + '</h3><div class="cards">';
          byR[r].forEach(function (s) { html += '<div class="card" data-shape="' + s.id + '"></div>'; });
          html += "</div></div>";
        });
      }
      html += "</section>";
    });
    $("gallery").innerHTML = html;
    Array.prototype.forEach.call($("gallery").querySelectorAll(".card:not(.mcard)"), renderCard);
  }

  function cardEl(id) {
    var list = $("gallery").querySelectorAll(".card");
    for (var i = 0; i < list.length; i++) if (list[i].getAttribute("data-shape") === id) return list[i];
    return null;
  }

  function renderCard(el) {
    var s = shapeById[el.getAttribute("data-shape")];
    if (state.shape === s.id) { renderOpenCard(el, s); return; }
    el.className = "card";
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-expanded", "false");
    el.setAttribute("aria-label", "reduced portrait " + no(s) + ": open to vary the lengths");
    el.innerHTML = svgOf(s, null, { fixedSize: true, arrowLabels: true, degrees: "crit", aria: "reduced portrait " + no(s) }) +
      '<div class="id">' + esc(no(s)) + ' <span class="gchip g-' + gradeOf[s.id] + '">' + gradeOf[s.id] + "</span></div>" +
      '<div class="line">' + esc(constraintsText(s)) + "</div>" +
      '<div class="line">smallest: M = ' + s.leastM + ", |P| = " + s.leastP + "</div>" +
      (s.aut > 1 ? '<div class="line">symmetries: ' + s.aut + "</div>" : "");
  }

  /* ---------- the open card ---------- */
  function renderOpenCard(el, s) {
    var L = state.lengths, r = s.weights.length, pin = pinOf();
    var ev = evalVec(s, L), v = viewByKey[state.view];
    el.className = "card open";
    el.removeAttribute("role");
    el.removeAttribute("tabindex");
    el.setAttribute("aria-expanded", "true");
    el.removeAttribute("aria-label");

    var html = '<div class="chead" title="click to close">' +
      '<span class="id">' + esc(Core.portraitName(s, L, false)) + "</span>" +
      '<span class="small">' + esc(handle(s)) + " · " + subs(v.key === "all" ? Core.familyName(famById[s.stratum].types) : v.title) + "</span>" +
      '<button type="button" class="close" aria-label="close this card">×</button></div>';

    html += '<div class="cgrid"><div class="cpic">';
    if (!ev.allowed) {
      html += '<div class="msg bad">Not allowed: ' + esc(ev.badWords) + ".</div>";
    } else if (!ev.isCanon) {
      html += '<div class="msg">The same portrait as lengths <button type="button" class="linkbtn" data-tocanon="1">' +
        vec(ev.canon) + "</button> (by a symmetry).</div>";
    }
    html += '<div class="pic">' + svgOf(s, L, { arrowLabels: true, vertexLabels: true, degrees: "all", fibres: true,
      grey: !ev.allowed, badVertex: ev.allowed ? null : ev.badVertex,
      aria: "portrait " + Core.portraitName(s, L, true) }) + "</div>";

    // one stepper per arrow, labelled by the arrow's letter
    html += '<div class="steppers" aria-label="arrow lengths">';
    var why = [];
    for (var i = 0; i < r; i++) {
      var pinned = i === pin, downOk = !pinned && L[i] > 1, upOk = !pinned && L[i] < MAXLEN, downWhy = "";
      if (downOk) {
        var NL = L.slice(); NL[i]--;
        var a = Core.isAllowed(s, NL);
        if (!a.ok && ev.allowed) {
          downOk = false;
          downWhy = letter(i) + " = " + NL[i] + " not allowed: " + overflowWords(s, a.vertex, a.weight);
          why.push(downWhy);
        }
      }
      html += '<span class="stepper' + (pinned ? " pinned" : "") + '" data-arrow="' + i + '"><b>' + letter(i) + "</b>" +
        '<button type="button" data-i="' + i + '" data-d="-1" aria-label="shorten arrow ' + letter(i) + '"' +
        (downWhy ? ' title="' + esc(downWhy) + '"' : "") + (downOk ? "" : " disabled") + ">−</button>" +
        '<span class="val">' + L[i] + "</span>" +
        '<button type="button" data-i="' + i + '" data-d="1" aria-label="lengthen arrow ' + letter(i) + '"' +
        (L[i] >= MAXLEN ? ' title="' + MAXLEN + ' is the largest length offered here"' : "") + (upOk ? "" : " disabled") + ">+</button>" +
        (pinned ? '<span class="small">fixed at 1 in this view</span>' : "") + "</span>";
    }
    html += "</div>";
    if (why.length) html += '<ul class="why">' + why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>";
    html += '<p class="small">Numbers on the arrows: the local degree of the map at the point each step starts from ' +
      "(2 or 3 at a marked critical point, 1 elsewhere). Labels such as (2*,1) at a point: its fibre (see right).</p>";
    html += '<p class="small"><a class="drawlink" href="draw.html#' + s.id + "/" + L.join(",") + '">edit as a drawing</a></p>';
    html += "</div>";

    // facts
    html += '<div class="cinfo"><ul class="facts">';
    html += "<li>marked points M = " + ev.M + "; postcritical set |P| = " + (ev.allowed ? ev.P : "–") + "</li>";
    html += "<li>grade: " + gradeOf[s.id] + " (" + gradeByKey[gradeOf[s.id]].desc + ")</li>";
    if (ev.allowed) ev.crit.forEach(function (kn, c) {
      html += "<li>c" + (c + 1) + ": preperiod " + kn[0] + ", period " + kn[1] + "</li>";
    });
    html += "</ul>";
    if (ev.allowed) {
      html += '<div class="fib"><div><b>fibres:</b> ' + esc(ev.prof.fibres) + "</div><div><b>class:</b> " + esc(ev.prof.cls) + "</div></div>" +
        '<p class="small">A fibre lists the local degrees of the marked points mapping to a point, each starred, then ' +
        "unstarred 1's up to 3; the free critical value has fibre " + esc(ev.prof.free) + ". The class drops every (1*,1,1) " +
        "and writes (2*,1*), (2*,1) as (2,1), (3*) as (3), (1*,1*,1*) as (1*,1*,1).<br>Computed in this page from the " +
        "portrait; the grouping into classes has not been independently checked.</p>";
    } else {
      html += '<div class="fib"><div><b>fibres:</b> –</div><div><b>class:</b> –</div></div>';
    }
    html += '<ul class="facts"><li>lengths allowed: ' + esc(constraintsText(s)) + "</li>" +
      (s.aut > 1 ? "<li>symmetries of the reduced portrait: " + s.aut + "</li>" : "");
    if (ev.allowed) {
      var m4c = ev.census ? (m4OfCensus[ev.census] || []) : [], pend = ev.census ? (pendingOfCensus[ev.census] || null) : null;
      if (ev.e83.length) ev.e83.forEach(function (e) {
        var cv = Object.prototype.hasOwnProperty.call(curveOfE83, e.n) ? curveOfE83[e.n] : null;
        html += "<li>curve on file: " + (e.genus === null ? "genus not computed" : "genus " + e.genus + " (RAW)") +
          (cv ? ' · <a href="curve.html#' + encodeURIComponent(cv) + "/" + e.n + '">open the curve viewer</a>' : "") + "</li>";
      });
      m4c.forEach(function (v) {
        html += "<li>curve" + (v.e ? ", component " + v.e + " of 2" : "") + " (added 2026-12-11): genus " + v.genus + " (" + esc(v.tier) + ")" +
          (v.note ? " · " + esc(v.note) : "") +
          (v.held ? " · viewer held: " + esc(v.held_reason || "double-precision rendering is not reliable for this map") + "</li>" :
          ' · <a href="curve.html#' + encodeURIComponent(v.cls) + "/" + v.n + '">open the curve viewer</a></li>');
      });
      if (pend) html += "<li>curve: genus " + pend.genus + " (" + esc(pend.tier_short) + ") · " +
        (pend.viewer ? '<a href="' + esc(pend.viewer) + '">' + esc(pend.portrait_note || pend.note) + "</a>" : esc(pend.portrait_note || pend.note)) +
        "</li>";   /* pend.viewer: a page of its own; portrait_note: the note without census ids (a twist-mate's page) */
      if (!ev.e83.length && !m4c.length && !pend) html += "<li>no curve on file</li>";
    }
    html += "</ul>";
    var src = ["reduced portrait " + s.id];
    if (ev.census) src.push("census " + ev.census);
    if (ev.census && pendingOfCensus[ev.census] && pendingOfCensus[ev.census].same_as) src.push("same curve as census " + pendingOfCensus[ev.census].same_as);
    if (ev.census && m4OfCensus[ev.census]) m4OfCensus[ev.census].forEach(function (v) { src.push("curve " + v.cls); });
    ev.e83.forEach(function (e) {
      var cv = Object.prototype.hasOwnProperty.call(curveOfE83, e.n) ? curveOfE83[e.n] : null;
      src.push(e83Source(e) + (cv ? ", curve " + cv : ""));
    });
    html += '<p class="srcids">source ids: ' + esc(src.join(" · ")) + "</p>";
    html += "</div></div>";

    // list of all portraits of this reduced portrait
    html += '<h3>All portraits of ' + esc(no(s)) + ' with M ≤ ';
    [6, 7, 8, 9].forEach(function (M) {
      html += '<button type="button" class="mbtn' + (state.listM === M ? " on" : "") + '" data-m="' + M + '">' + M + "</button> ";
    });
    html += "</h3>";
    var list = Core.enumerate(s, state.listM).filter(function (V) { return pin === null || V[pin] === 1; });
    var canonNow = ev.allowed ? ev.canon.join(",") : null;
    if (pin !== null) html += '<p class="small">Only lengths with ' + letter(pin) + " = 1 (this view).</p>";
    html += '<div class="chips">';
    if (!list.length) html += '<span class="small">none</span>';
    list.forEach(function (V) {
      var od = Core.orbitData(Core.expand(s, V)), tag = curveTagOf(keyOf(s, V));
      html += '<button type="button" class="chip' + (V.join(",") === canonNow ? " sel" : "") + '" data-len="' + V.join(",") +
        '">' + vec(V) + " <span class=\"small\">M " + Core.sum(V) + ", |P| " + od.P + "</span>" +
        (tag ? ' <span class="tg">' + esc(tag) + "</span>" : "") + "</button>";
    });
    html += "</div>";
    if (list.length) html += '<p class="small">Tags: a curve is on file, with its genus (RAW; g ? = not computed; for the curves ' +
      "added 2026-12-11, at most 4 marked points: checked by one independent verifier).</p>";

    if (r <= 2) html += lengthTable(s, pin);
    el.innerHTML = html;
  }

  function lengthTable(s, pin) {
    var r = s.weights.length;
    var cur = state.lengths.join(",");
    var cell = function (V) {
      var off = pin !== null && V[pin] !== 1;
      var a = Core.isAllowed(s, V).ok, c = Core.canonicalLengths(s, V);
      var isC = c.join(",") === V.join(",");
      var sel = V.join(",") === cur ? " sel" : "";
      if (off) return '<td class="off' + sel + '" title="outside this view">·</td>';
      if (!a) return '<td class="na' + sel + '" title="' + vec(V) + ': not allowed"><button type="button" data-len="' +
        V.join(",") + '">×</button></td>';
      var tag = curveTagOf(keyOf(s, c));
      var M = Core.sum(V);
      if (!isC) return '<td class="dup' + sel + '" title="' + vec(V) + ": same portrait as " + vec(c) + '"><button type="button" data-len="' +
        V.join(",") + '">=' + vec(c) + "</button></td>";
      return '<td class="ok' + sel + '" title="' + esc(vec(V) + ", M = " + M + (tag ? "; " + tag + (m4ByKey[keyOf(s, c)] ? " (checked by one independent verifier)" : " (RAW)") : "")) +
        '"><button type="button" data-len="' + V.join(",") + '">M ' + M +
        (tag ? '<span class="tag">' + esc(tag) + "</span>" : "") + "</button></td>";
    };
    var html = "<h3>Lengths table</h3>";
    var legend = '<p class="small">Hatched ×: not allowed. Grey “=”: same portrait as another cell by a symmetry. ' +
      "Tags: a curve is on file, with its genus (RAW; g ? = not computed).</p>";
    if (r === 1) {
      html += '<div class="scroll"><table class="grid"><tr><th>' + letter(0) + "</th>";
      for (var a = 1; a <= TABLE_N; a++) html += "<th>" + a + "</th>";
      html += "</tr><tr><th></th>";
      for (a = 1; a <= TABLE_N; a++) html += cell([a]);
      html += "</tr></table></div>";
      return html + legend;
    }
    html += '<div class="scroll"><table class="grid"><tr><th>' + letter(0) + " \\ " + letter(1) + "</th>";
    for (var b = 1; b <= TABLE_N; b++) html += "<th>" + b + "</th>";
    html += "</tr>";
    for (a = 1; a <= TABLE_N; a++) {
      html += "<tr><th>" + a + "</th>";
      for (b = 1; b <= TABLE_N; b++) html += cell([a, b]);
      html += "</tr>";
    }
    html += "</table></div>";
    return html + legend;
  }

  /* gallery events (delegated: cards are re-rendered in place) */
  function onGalleryClick(ev) {
    var t = ev.target, el = t.closest ? t.closest(".card") : null;
    if (!el || el.classList.contains("mcard")) return;
    var id = el.getAttribute("data-shape");
    if (state.shape !== id) { openCard(id, null, false); return; }
    var btn = t.closest("button");
    if (t.closest(".chead") && (!btn || btn.classList.contains("close"))) { closeCard(); return; }
    if (!btn || btn.disabled) return;
    if (btn.hasAttribute("data-i")) {
      var i = +btn.getAttribute("data-i"), d = +btn.getAttribute("data-d");
      var NL = state.lengths.slice();
      NL[i] = Math.max(1, Math.min(MAXLEN, NL[i] + d));
      setLengths(NL, '[data-i="' + i + '"][data-d="' + d + '"]');
    } else if (btn.hasAttribute("data-tocanon")) {
      setLengths(Core.canonicalLengths(shapeById[id], state.lengths), null);
    } else if (btn.hasAttribute("data-m")) {
      state.listM = +btn.getAttribute("data-m");
      refreshOpen('[data-m="' + state.listM + '"]');
    } else if (btn.hasAttribute("data-len")) {
      setLengths(btn.getAttribute("data-len").split(",").map(Number), null);
    }
  }
  function onGalleryKey(ev) {
    var el = ev.target;
    if (!el.classList || !el.classList.contains("card") || el.classList.contains("open") || el.classList.contains("mcard")) return;
    if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); openCard(el.getAttribute("data-shape"), null, false); }
  }
  /* hovering a stepper highlights its arrow (path, heads, letter, degrees) in the drawing */
  function setHighlight(target) {
    var st = target && target.closest ? target.closest(".card.open .stepper") : null;
    var i = st ? st.getAttribute("data-arrow") : null;
    Array.prototype.forEach.call($("gallery").querySelectorAll(".card.open .pic [data-arrow]"), function (p) {
      p.classList.toggle("hl", i !== null && p.getAttribute("data-arrow") === i);
    });
  }

  /* ---------- legend, status, footer ---------- */
  function renderStatic() {
    var m = D.meta, scope = m.scope.charAt(0).toUpperCase() + m.scope.slice(1);
    $("status-text").textContent = "Combinatorial census of " + m.date + ": " + m.status + ". " + scope +
      ". These are abstract portraits: whether a cubic map realises a given portrait, and what its curve looks like, " +
      "is not decided here. Genus values are taken from earlier computations and are marked RAW (not independently checked). " +
      "The fibres and classes shown in an open card are computed in this page and have not been independently checked.";
    var sym = function (inner) { return '<svg viewBox="-11 -11 22 22">' + inner + "</svg>"; };
    $("legend").innerHTML =
      "<span>" + sym('<circle r="6" fill="#2b2b2b"/>') + "filled: marked critical point</span>" +
      "<span>" + sym('<circle r="6" fill="#2b2b2b"/><circle r="8.9" fill="none" stroke="#2b2b2b" stroke-width="1.3"/>') +
      "ring: local degree 3</span>" +
      "<span>" + sym('<circle r="5.5" fill="#fff" stroke="#2b2b2b" stroke-width="1.5"/>') + "open: point where orbits join</span>" +
      "<span>" + sym('<circle r="2.6" fill="#2b2b2b"/>') + "small dot: other marked point</span>" +
      "<span>" + sym('<text x="0" y="0" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central" fill="#1f4fa3">2</text>') +
      "number on an arrow: local degree where it starts (1's lighter; closed cards show only 2 and 3)</span>" +
      "<span>the free critical point is not drawn</span>";
    // self-check: enumerate counts against byM, M <= 9
    var mism = 0;
    D.shapes.forEach(function (s) {
      var list = Core.enumerate(s, 9), c = {};
      list.forEach(function (L) { var M = Core.sum(L); c[M] = (c[M] || 0) + 1; });
      for (var M = 1; M <= 9; M++) if ((c[M] || 0) !== s.byM[String(M)]) mism++;
    });
    // self-check: the grade of every census portrait, from its expanded portrait, against the grade of its reduced portrait
    var gmism = 0, gn = { hyperbolic: 0, subhyperbolic: 0 };
    D.census.forEach(function (c) {
      var p = Core.expand(shapeById[c[0]], c[1]), g = isHyperbolic(p.tau, p.m) ? "hyperbolic" : "subhyperbolic";
      gn[g]++;
      if (g !== gradeOf[c[0]]) gmism++;
    });
    $("footer").innerHTML = "Source: enumeration of " + esc(m.date) + ". Self-check on load: " + D.shapes.length +
      " reduced portraits; counts for M ≤ 9 recomputed in the browser: " + mism + " mismatches. Grades of the " +
      D.census.length + " census portraits (" + gn.hyperbolic + " hyperbolic, " + gn.subhyperbolic + " subhyperbolic), " +
      "recomputed from each expanded portrait: " + gmism + " differ from the grade of the reduced portrait." +
      (mism ? ' <b style="color:#9b2c1f">Mismatch: the drawings and lists on this page do not agree with the data file.</b>' : "") +
      (gmism ? ' <b style="color:#9b2c1f">Grade mismatch: the grades on this page are not reliable.</b>' : "") +
      ' Home: <a href="index.html">Cubic PCF COR atlas</a>.';
  }

  /* ---------- actions ---------- */
  function scrollToCard(id, block) {
    var el = cardEl(id);
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: block || "start" });
  }
  function selectView(key) {
    state.view = key;
    if (state.shape) {
      var s = shapeById[state.shape];
      var keep = viewByKey[key].shapeList.indexOf(s) >= 0;
      if (!keep) { state.shape = null; state.lengths = null; }
      else if (key === "poly3") { var p = poly3Pin(s); if (state.lengths[p] !== 1) state.lengths = defaultLengths(s, p); }
    }
    update(true);
  }
  function selectGrade(key) {
    state.grade = key;
    if (state.shape && !inGrade(shapeById[state.shape])) { state.shape = null; state.lengths = null; }
    update(true);
  }
  /* open the card of shape id (lengths null: the smallest allowed lengths); switches family (and grade) if needed */
  function openCard(id, lengths, scroll) {
    var s = shapeById[id], prev = state.shape;
    var switching = viewByKey[state.view].shapeList.indexOf(s) < 0 || !inGrade(s);
    if (!inGrade(s)) state.grade = "all";
    if (viewByKey[state.view].shapeList.indexOf(s) < 0) state.view = s.stratum;
    state.shape = id;
    state.lengths = lengths || defaultLengths(s, pinOf());
    if (switching) update(true);
    else {
      writeHash();
      if (prev && prev !== id) { var old = cardEl(prev); if (old) renderCard(old); }
      var el = cardEl(id);
      if (el) renderCard(el);
      renderKN();
    }
    var e2 = cardEl(id);
    if (scroll) scrollToCard(id, "start");
    else if (e2 && e2.scrollIntoView) e2.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function closeCard() {
    var id = state.shape;
    state.shape = null; state.lengths = null;
    writeHash();
    var el = cardEl(id);
    if (el) { renderCard(el); el.focus(); }
    renderKN();
  }
  function setLengths(L, focusSel) {
    state.lengths = L;
    refreshOpen(focusSel);
    renderKN();
  }
  /* re-render the open card, keeping keyboard focus on the control that was used */
  function refreshOpen(focusSel) {
    writeHash();
    var el = cardEl(state.shape);
    if (!el) return;
    renderCard(el);
    if (focusSel) {
      var b = el.querySelector(focusSel);
      if (b && !b.disabled) b.focus();
      else { var c = el.querySelector(".close"); if (c) c.focus(); }
    }
  }
  function update(all) {
    writeHash();
    if (all) { renderSelector(); renderSummary(); renderGallery(); }
    renderKN();
  }

  window.addEventListener("hashchange", function () {
    if (location.hash === lastHash) return;
    if (readHash()) { update(true); if (state.shape) scrollToCard(state.shape, "start"); }
  });
  $("gallery").addEventListener("click", onGalleryClick);
  $("gallery").addEventListener("keydown", onGalleryKey);
  $("gallery").addEventListener("mouseover", function (ev) { setHighlight(ev.target); });
  $("gallery").addEventListener("mouseout", function (ev) { setHighlight(ev.relatedTarget); });
  $("gallery").addEventListener("focusin", function (ev) { setHighlight(ev.target); });

  renderStatic();
  readHash();
  update(true);
  if (state.shape) {
    var go = function () { scrollToCard(state.shape, "start"); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
  }
  window.PortraitsPage = { state: state, openCard: openCard, closeCard: closeCard, setLengths: setLengths, selectGrade: selectGrade,
                           gradeOf: gradeOf };
})();
