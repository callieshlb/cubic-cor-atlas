/* poly_3 page of the cubic PCF COR atlas (draft).
 *
 * Grid mode (poly3.html, poly3.html#cell-k-n): the k/n grid of the curves X(k,n), the legend of the tier
 * tags and the detail panel of one cell. Everything shown is read from window.POLY3_ATLAS
 * (data/poly3_data.js, written by site_build/build_poly3.py); nothing is computed here.
 *
 * Viewer mode (poly3.html?view#p3-k-n/<member>[/t=..]): the six parametrised families in the existing
 * viewer. The viewer script js/cubic_view.js and its core js/cubic_core.js are used unchanged. The viewer
 * script reads window.CUBIC_CURVES once, when it loads; this file points that name at window.POLY3_CURVES
 * (data/poly3_curves_data.js) while the script loads and puts the site's own list back afterwards, so the
 * top-strip menus keep their links. The viewer writes "genus g (RAW)" and "E83 class" for every curve;
 * those two lines are replaced here by the tier and the ids of the poly_3 source.
 *
 * Node: module.exports gives the pure helpers (for site_build tests).
 */
(function (root) {
  "use strict";
  var SHORT = { V: "V", P: "P", T: "2", O: "1", note: "n" };
  var QUANT = [   // key, label in the detail table, label in a grid cell (null: detail only)
    { key: "degF", label: "degree of F", cell: "deg F" },
    { key: "bidegF", label: "degree of F in A, in B", cell: null },
    { key: "irrQ", label: "F over Q", cell: null },
    { key: "genusX", label: "genus of X", cell: "genus X" },
    { key: "genusS", label: "genus of S", cell: "genus S" },
    { key: "endsX", label: "ends of X (places over A = ∞)", cell: "ends" },
    { key: "zeroX", label: "points of X over A = 0", cell: "over A=0" },
    { key: "endsS", label: "ends of S (places over a = ∞)", cell: null },
    { key: "chiS", label: "Euler characteristic of the compactified S", cell: null }
  ];
  var NOT_IN_CELL = { genusX: "genus of X", genusS: "genus of S", endsX: "ends", zeroX: "points over A = 0" };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtVal(v) {                       // numbers with a true minus sign; pairs as "a, b"
    if (Array.isArray(v)) return v.map(fmtVal).join(", ");
    if (typeof v === "number") return v < 0 ? "−" + (-v) : String(v);
    return String(v);
  }
  function minus(s) { return String(s).replace(/-/g, "−"); }
  function viewMode(search) { return /(^|[?&])view($|[&=])/.test(String(search || "").replace(/^\?/, "")); }
  function cellName(c) { return "X(" + c.k + "," + c.n + ")"; }
  function tierLabel(ATLAS, t) { return (ATLAS.tiers[t] || ATLAS.tags[t]).label; }
  function badge(ATLAS, t) {
    return '<abbr class="tier t' + esc(t) + '" title="' + esc(tierLabel(ATLAS, t)) + '">' + SHORT[t] + "</abbr>";
  }
  function valueText(ATLAS, rec) {           // plain text, for aria-labels and tests
    if (!rec || rec.status === "none") return ATLAS.tags.none.label;
    if (rec.status === "disagree") return ATLAS.tags.disagree.label;
    return fmtVal(rec.v) + " (" + tierLabel(ATLAS, rec.tier) + ")";
  }
  function cellSummary(ATLAS, c) {           // the aria-label of a grid cell
    var parts = [cellName(c)];
    QUANT.forEach(function (q) {
      if (q.cell && (q.key in c.values || q.key in NOT_IN_CELL)) parts.push(q.label + " " + valueText(ATLAS, c.values[q.key]));
    });
    if (c.family) parts.push("parametrised, with a viewer");
    return parts.join("; ") + ". Open the details.";
  }
  var api = { SHORT: SHORT, QUANT: QUANT, fmtVal: fmtVal, viewMode: viewMode, valueText: valueText, cellSummary: cellSummary, cellName: cellName };
  if (typeof module === "object" && module.exports) { module.exports = api; return; }
  root.Poly3Page = api;

  /* ------------------------------------------------------------------------------------------------ */
  var doc = root.document, ATLAS = root.POLY3_ATLAS;
  var $ = function (id) { return doc.getElementById(id); };
  function fatal(msg) { var el = $("errbox"); if (el) { el.hidden = false; el.textContent = msg; } }
  if (!ATLAS || !ATLAS.cells) { fatal("The data file data/poly3_data.js did not load."); return; }
  var SRC = ATLAS.meta.sources, cellById = {}, cellByFam = {};
  ATLAS.cells.forEach(function (c) { cellById[c.id] = c; if (c.family) cellByFam[c.family.id] = c; });

  function srcLine(s, withValue) {           // "branch X, commit abc1234, file F: where"
    var S = SRC[s.s], h = "branch <b>" + esc(S.branch) + "</b>, commit " + esc(S.commit.slice(0, 7)) + ", <code>" + esc(s.file) + "</code>";
    if (s.where) h += ": " + esc(s.where);
    if (withValue && s.v !== undefined) h += " · value " + esc(fmtVal(s.v));
    return h;
  }
  function srcList(list, withValue) {
    return '<ul class="srcl">' + list.map(function (s) { return "<li>" + srcLine(s, withValue) + "</li>"; }).join("") + "</ul>";
  }
  function valueCells(rec) {                 // three <td>: value, tier, sources
    if (!rec || rec.status === "none")
      return '<td class="v"><span class="nc">' + esc(ATLAS.tags.none.label) + '</span></td><td class="t"></td><td class="s">no source gives this value</td>';
    if (rec.status === "disagree")
      return '<td class="v"><span class="dis">' + esc(ATLAS.tags.disagree.label) + '</span></td><td class="t"></td><td class="s">the value is withheld; raw values: ' +
        rec.raw.map(function (r) { return esc(r.who + " " + fmtVal(r.v) + " (" + r.file + ")"); }).join("; ") + "</td>";
    var h = '<td class="v">' + esc(fmtVal(rec.v)) + '</td><td class="t">' + badge(ATLAS, rec.tier) + " " + esc(tierLabel(ATLAS, rec.tier)) + '</td><td class="s">';
    var all = [];
    rec.src.forEach(function (s) {
      if (s.cite) h += '<div class="cite">In print: ' + esc(s.cite) + ".</div>";
      all.push(s);
      (s.more || []).forEach(function (m) { all.push(m); });
    });
    var n = rec.src.length;
    h += "<details><summary>" + (n === 1 ? "1 source" : n + " sources, equal values") + "</summary>" + srcList(all, true) + "</details></td>";
    return h;
  }

  /* ---------------------------------- grid ---------------------------------- */
  function cellHTML(c) {
    var h = '<button type="button" class="cellbtn" id="cell-' + c.id + '" data-id="' + c.id + '" aria-controls="detail" aria-label="' +
      esc(cellSummary(ATLAS, c)) + '"><span class="cname">' + esc(cellName(c)) + "</span>";
    var missing = [];
    QUANT.forEach(function (q) {
      if (!q.cell) return;
      var rec = c.values[q.key];
      if (!rec || rec.status === "none") { missing.push(NOT_IN_CELL[q.key] || q.label); return; }
      h += '<span class="row"><span class="ql">' + esc(q.cell) + "</span> ";
      if (rec.status === "disagree") h += '<span class="dis">' + esc(ATLAS.tags.disagree.label) + "</span>";
      else h += '<span class="qv">' + esc(fmtVal(rec.v)) + "</span> " + badge(ATLAS, rec.tier);
      if (q.key === "genusS" && c.S_components) h += ' <span class="dag" title="S(' + c.k + "," + c.n + ') is not connected: see the details of this cell">†</span>';
      h += "</span>";
    });
    if (missing.length) h += '<span class="nc">' + esc(missing.join(", ")) + ": " + esc(ATLAS.tags.none.label) + "</span>";
    h += "</button>";
    if (c.family) h += '<a class="vlink" href="' + esc(c.family.href) + '" aria-label="viewer for ' + esc(cellName(c)) + '">viewer ▸</a>';
    if (c.k === 0 && c.n === 4) h += '<a class="vlink" href="x04/index.html" aria-label="conformal surface model of X(0,4)">conformal surface ▸</a>';
    if (c.k === 3 && c.n === 1) h += '<a class="vlink" href="x31/index.html" aria-label="conformal surface model of X(3,1)">conformal surface ▸</a>';
    if (c.k === 2 && c.n === 2) h += '<a class="vlink" href="x22/index.html" aria-label="torus model of X(2,2)">conformal surface ▸</a>';
    if (c.k === 1 && c.n === 4) h += '<a class="vlink" href="a2-p0088/index.html" aria-label="conformal surface model of X(1,4)">conformal surface ▸</a>';
    if (c.k === 3 && c.n === 2) h += '<a class="vlink" href="a2-p0090/index.html" aria-label="conformal surface model of X(3,2)">conformal surface ▸</a>';
    return h;
  }
  function renderGrid() {
    var h = '<table class="p3grid"><caption>k \\ n: one cell for each curve X(k,n)</caption><tr><th scope="col">k \\ n</th>';
    for (var n = 1; n <= 6; n++) h += '<th scope="col">n = ' + n + "</th>";
    h += "</tr>";
    for (var k = 0; k <= 5; k++) {
      h += '<tr><th scope="row" class="rowh">k = ' + k + "</th>";
      for (n = 1; n <= 6; n++) {
        var c = cellById[k + "-" + n];
        h += c ? '<td class="cell' + (c.family ? " fam" : "") + '" id="td-' + c.id + '">' + cellHTML(c) + "</td>"
               : '<td class="off" aria-hidden="true"></td>';
      }
      h += "</tr>";
    }
    h += "</table>";
    var dag = ATLAS.cells.filter(function (x) { return x.S_components; });
    if (dag.length) h += '<p class="small" id="dagnote">† ' + dag.map(function (x) { return "S(" + x.k + "," + x.n + ")"; }).join(", ") +
      " is not connected (two components over Q(i)); the number shown is the one the source returns. See the details of the cell.</p>";
    $("gridwrap").innerHTML = h;
    Array.prototype.forEach.call($("gridwrap").querySelectorAll(".cellbtn"), function (b) {
      b.addEventListener("click", function () { openCell(b.getAttribute("data-id"), true); });
      b.addEventListener("keydown", function (ev) {
        var d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[ev.key];
        if (!d) return;
        var kn = b.getAttribute("data-id").split("-"), t = $("cell-" + (+kn[0] + d[0]) + "-" + (+kn[1] + d[1]));
        if (t) { ev.preventDefault(); t.focus(); }
      });
    });
  }
  function renderLegend() {
    var h = "";
    ATLAS.tier_order.forEach(function (t) {
      h += "<li>" + badge(ATLAS, t) + "<b>" + esc(ATLAS.tiers[t].label) + ".</b> " + esc(ATLAS.tiers[t].means) + "</li>";
    });
    h += "<li>" + badge(ATLAS, "note") + "<b>" + esc(ATLAS.tags.note.label) + ".</b> " + esc(ATLAS.tags.note.means) + "</li>";
    h += '<li><span class="nc" style="margin-right:6px">' + esc(ATLAS.tags.none.label) + "</span> " + esc(ATLAS.tags.none.means) + "</li>";
    $("tierlegend").innerHTML = h;
  }
  function renderSources() {
    var h = "<tr><th>branch</th><th>commit</th><th>what it holds</th></tr>";
    Object.keys(SRC).forEach(function (k) {
      h += "<tr><td><b>" + esc(SRC[k].branch) + "</b></td><td><code>" + esc(SRC[k].commit) + "</code></td><td>" + esc(SRC[k].what) + "</td></tr>";
    });
    $("srctable").innerHTML = h;
    $("buildinfo").textContent = "Data built " + ATLAS.meta.built + " by " + ATLAS.meta.builder + "; " + ATLAS.cells.length + " cells.";
  }

  /* ---------------------------------- detail panel ---------------------------------- */
  function placesTable(c, fibre) {
    var P = c.places, form = P.form, rows = P.orbits.filter(function (o) { return o.fibre === fibre; });
    if (!rows.length) return '<p class="small">No place is listed over this value.</p>';
    var geo = rows.reduce(function (s, o) { return s + o.f; }, 0);
    var h = '<p class="small">' + rows.length + (rows.length === 1 ? " place" : " places") + " over Q, " + geo +
      (geo === 1 ? " point" : " points") + " over the complex numbers.</p>";
    h += '<div class="scroll"><table class="ends' + (form === "punct" ? "" : " short") + '"><tr><th title="ramification index over the A-line">ramification e</th>' +
      '<th title="degree of the residue field over Q: the number of conjugate points in this place">residue-field degree f</th><th>field</th>';
    if (form !== "rh") h += "<th>centre</th>";
    if (form === "punct") h += "<th>limit of c</th><th>A, in the local parameter</th><th>c = B − 2A, first terms</th>";
    if (form !== "rh") h += "<th>ramified in S</th><th>places of S above each point</th>";
    h += "</tr>";
    rows.forEach(function (o) {
      h += '<tr><td class="n">' + esc(o.e) + '</td><td class="n">' + esc(o.f) + '</td><td class="w">' + esc(o.field) +
        (o.gen ? " (root " + esc(o.gen) + ")" : "") + "</td>";
      if (form !== "rh") h += '<td class="w">' + esc(o.centre) + "</td>";
      if (form === "punct") h += '<td class="w">' + esc(o.c_limit) + '</td><td class="w">' + esc(o.A_of_t) + '</td><td class="w">' + esc(o.c_of_t) + "</td>";
      if (form !== "rh") h += "<td>" + (o.ramified_in_S ? "yes" : "no") + '</td><td class="n">' + esc(o.S_places_above_each) + "</td>";
      h += "</tr>";
    });
    return h + "</table></div>";
  }
  function placesNote(c) {                   // what the two lists are, with their tags and sources
    var P = c.places, h = '<p class="small">', srcs = [P.src];
    if (P.form === "punct") {
      h += badge(ATLAS, P.tier) + " These lists are copied as the source file gives them; the local parameter is called t in the file " +
        "and is not the parameter of a viewer chart. B = c + 2A.";
      if (P.ef_tier) {
        h += " " + badge(ATLAS, P.ef_tier) + " The columns e and f: a second session lists the same places with the same e and f.";
        srcs.push(P.ef_src);
      }
    } else if (P.form === "k6") {
      h += badge(ATLAS, P.tier) + " These lists are copied from the one source file that has them; that file gives the first terms " +
        "of each place in another form, and they are not copied here.";
    } else {
      h += badge(ATLAS, P.tier) + " These lists are copied as the source file gives them; for this cell the source has no file with centres and first terms.";
    }
    h += " The numbers of ends and of points over A = 0 carry their own tags in the table above.";
    h += " These tables list the ends and the points over A = 0 only; interior punctures (A finite and nonzero, where two marked points collide) may exist and are not listed here.";   // Amendment W (W-c)
    if (c.family && c.family.punct_complete) h += " For this cell the complete list is in the block “Parametrisation and viewer” above.";
    h += "</p>";
    return h + '<details class="small"><summary>' + (srcs.length === 1 ? "source" : "sources") + "</summary>" + srcList(srcs, false) + "</details>";
  }
  function familyHTML(c) {
    var f = c.family, h = "<h3>Parametrisation and viewer</h3><ul class=\"factlist\">";
    h += '<li><span class="m" style="white-space:normal">A = ' + esc(minus(f.A)) + '</span> ' + badge(ATLAS, f.tier) + "</li>";
    h += '<li><span class="m" style="white-space:normal">B = ' + esc(minus(f.B)) + '</span> ' + badge(ATLAS, f.tier) + "</li>";
    h += '<li>inverse on the curve: <span class="m" style="white-space:normal">' + esc(minus(f.inverse)) + "</span> " + badge(ATLAS, f.tier) +
      (/G_/.test(f.inverse) ? ' <span class="small">(G<sub>m</sub> is the m-th image of +1 under g)</span>' : "") + "</li>";
    h += '<li><a href="' + esc(f.href) + '"><b>Open the viewer</b></a> for this family (pictures follow the free critical point −1)</li>';
    h += "<li>|P| = " + esc(f.N) + " (size of the postcritical set, from the portrait census) " + badge(ATLAS, "note") +
      " · marked points in the viewer: " + esc(f.M) + " " + badge(ATLAS, "note") + "</li>";
    h += '<li>portrait: <a href="portraits.html#poly3/' + esc(f.shape) + "/" + esc(f.lengths.join(",")) + '">in the gallery</a> (lengths ' +
      esc(f.lengths.join(", ")) + ")</li>";
    h += '<li>the degree of the map drops where <span class="m" style="white-space:normal">' + esc(minus(f.drops_poly.replace(/\*\*/g, "^").replace(/\*/g, " "))) +
      " = 0</span>, that is at the roots of " + esc(minus(f.radical)) + " (" + f.drops_roots.length + (f.drops_roots.length === 1 ? " value" : " values") + " of t) " + badge(ATLAS, f.tier) + "</li>";
    if (f.drops_res) h += '<li>homogeneous resultant <span class="m" style="white-space:normal">Res<sub>z</sub>(N, D) = ' + esc(minus(f.drops_res.replace(/\*\*/g, "^").replace(/\*/g, " "))) +
      "</span> (the form in which the other cells give their drop polynomial); its finite roots are the " + f.drops_roots.length +
      " values above; the degree also drops at t = ∞ (A → ∞, order 12 = 72 − 60) " + badge(ATLAS, f.tier) + "</li>";   // Amendment W-e2′
    h += "<li>" + esc(f.tinf.text) + " " + badge(ATLAS, f.tinf.tag || "note") + "</li>";
    f.collisions.forEach(function (x) {
      h += "<li>at " + esc(minus(x.t)) + ": " + esc(minus(x.what)) + " " + badge(ATLAS, x.tag || "note") + "</li>";
    });
    if (f.same) h += '<li>same portrait, other normal form: <a href="' + esc(f.same.href) + '">curve ' + esc(f.same.cls) + ", map " + esc(f.same.n) + "</a></li>";
    h += "</ul><details class=\"small\"><summary>sources of this block</summary>" + srcList(f.param_src.concat(f.NM_src, f.drops_src, [f.tinf.src]), false) + "</details>";
    return h;
  }
  function detailHTML(c) {
    var h = '<div class="dhead"><h2>' + esc(cellName(c)) + '</h2><span class="small">the marked critical point +1 has preperiod ' + c.k +
      " and period " + c.n + '</span><button type="button" class="close" id="dclose">close</button></div>';
    h += '<div class="scroll"><table class="vals"><tr><th>quantity</th><th>value</th><th>tier</th><th>where it comes from</th></tr>';
    QUANT.forEach(function (q) {
      if (!(q.key in c.values) && !(q.key in NOT_IN_CELL)) return;
      h += '<tr><td class="q">' + esc(q.label) + "</td>" + valueCells(c.values[q.key]) + "</tr>";
    });
    h += "</table></div>";
    if (c.S_components) {
      var S = c.S_components;
      h += "<h3>S(" + c.k + "," + c.n + ") has two components over Q(i) " + badge(ATLAS, S.tier) + '</h3><ul class="factlist">';
      S.lines.forEach(function (l) { h += "<li>" + esc(minus(l)) + "</li>"; });
      h += "<li>" + esc(minus(S.genus_note)) + "</li></ul>";
      h += '<div class="cite">Also in print: ' + esc(S.also_print.cite) + ".</div>";
      h += '<details class="small"><summary>sources</summary>' + srcList(S.src.concat(S.also_print.src), false) + "</details>";
    }
    h += "<h3>Equation</h3>";
    if (c.equation) {
      var e = c.equation;
      h += '<p><a href="' + esc(e.file) + '" download>F(' + c.k + "," + c.n + ")" +
        (e.vars === "Ac" ? " in the variables (A, c), c = B − 2A, as a text file" : "(A, B) as a text file") + "</a> (" + e.terms + " terms, " +
        (e.bytes < 2048 ? e.bytes + " bytes" : Math.round(e.bytes / 1024) + " kB") + ") " + badge(ATLAS, e.tier) + "</p>";
      if (e.vars === "Ac") h += '<p class="small">The source gives this equation in (A, c) only: degree ' + e.degs_Ac.deg_A + " in A, " +
        e.degs_Ac.deg_c + " in c. The curve X(" + c.k + "," + c.n + ") is F(A, B − 2A) = 0.</p>";
      if (e.text) h += "<details><summary>show the equation</summary><pre class=\"eq\">" + esc(e.text) + " = 0</pre></details>";
      h += '<details class="small"><summary>sources</summary>' + srcList(e.src, false) + "</details>";
    } else {
      h += '<p><span class="nc">No equation is posted for this cell.</span></p>';
    }
    if (c.family) h += familyHTML(c);
    if (c.k === 0 && c.n === 4) h += '<h3>Conformal surface</h3><ul class="factlist"><li><a href="x04/index.html"><b>Open the conformal surface</b></a> of X(0,4) (genus 6; numerical model, independently verified with notes; check C(x) accepted post hoc, see the page)</li></ul>';
    if (c.k === 3 && c.n === 1) h += '<h3>Conformal surface</h3><ul class="factlist"><li><a href="x31/index.html"><b>Open the conformal surface</b></a> of X(3,1) (genus 3; numerical model, not a theorem; verifier: CONFIRMED WITH NOTES, atlas-verify-x31 9c975695; see the page)</li></ul>';
    if (c.k === 2 && c.n === 2) h += '<h3>Conformal surface</h3><ul class="factlist"><li><a href="x22/index.html"><b>Open the conformal surface</b></a> of X(2,2) (genus 1: the torus C/Λ; numerical model, checked by one independent verifier; some points are wrongly shown as undecided, see the page)</li></ul>';
    if (c.k === 1 && c.n === 4) h += '<h3>Conformal surface</h3><ul class="factlist"><li><a href="a2-p0088/index.html"><b>Open the conformal surface</b></a> of X(1,4) (genus 6; RAW: numerical model, not checked independently; the page is filed under its census name A2-p0088 and states what it has not been tested for)</li></ul>';
    if (c.k === 3 && c.n === 2) h += '<h3>Conformal surface</h3><ul class="factlist"><li><a href="a2-p0090/index.html"><b>Open the conformal surface</b></a> of X(3,2) (genus 11; RAW: numerical model, not checked independently; the page is filed under its census name A2-p0090 and states what it has not been tested for)</li></ul>';
    if (c.param_raw) {
      var pr = c.param_raw;
      h += "<h3>Parametrisation</h3><ul class=\"factlist\">";
      h += '<li><span class="m" style="white-space:normal">A = ' + esc(minus(pr.A)) + "</span> " + badge(ATLAS, pr.tier) + "</li>";
      h += '<li><span class="m" style="white-space:normal">B = ' + esc(minus(pr.B)) + "</span> " + badge(ATLAS, pr.tier) + "</li>";
      h += '<li>inverse on the curve: <span class="m" style="white-space:normal">t = ' + esc(minus(pr.inverse)) + "</span> " + badge(ATLAS, pr.tier) + "</li>";
      h += "<li>No viewer for this cell: no source has viewer data for it.</li></ul>";
      h += '<details class="small"><summary>source</summary>' + srcList(pr.src, false) + "</details>";
    }
    h += "<h3>Ends of X: places over A = ∞</h3>";
    if (c.places && c.places.status === "disagree") {
      h += '<p><span class="dis">' + esc(ATLAS.tags.disagree.label) + '</span> <span class="small">the lists are withheld</span></p><h3>Points over A = 0</h3><p><span class="dis">' +
        esc(ATLAS.tags.disagree.label) + "</span></p>";
    } else if (c.places) {
      h += placesTable(c, "A = oo");
      h += "<h3>Points over A = 0</h3>" + placesTable(c, "A = 0");
      h += placesNote(c);
    } else {
      h += '<p><span class="nc">' + esc(ATLAS.tags.none.label) + '</span></p><h3>Points over A = 0</h3><p><span class="nc">' + esc(ATLAS.tags.none.label) + "</span></p>";
    }
    return h;
  }
  var current = null;
  function openCell(id, focus) {
    var c = cellById[id];
    if (!c) return;
    if (current && $("td-" + current)) $("td-" + current).classList.remove("sel");
    current = id;
    $("td-" + id).classList.add("sel");
    $("detail").innerHTML = detailHTML(c);
    $("dclose").onclick = function () { closeCell(true); };
    try { root.history.replaceState(null, "", "#cell-" + id); } catch (e) { /* file: URLs in some browsers */ }
    if (focus) { $("detail").focus(); $("detail").scrollIntoView({ block: "nearest" }); }
  }
  function closeCell(focus) {
    var id = current;
    if (id && $("td-" + id)) $("td-" + id).classList.remove("sel");
    current = null;
    $("detail").innerHTML = '<p class="hint">No cell chosen yet. Choose a cell of the grid to see its equation, its ends and where each number comes from.</p>';
    try { root.history.replaceState(null, "", root.location.pathname + root.location.search); } catch (e) { /* as above */ }
    if (focus && id && $("cell-" + id)) $("cell-" + id).focus();
  }
  function fromHash(focus) {
    var m = /^#cell-(\d+-\d+)$/.exec(root.location.hash || "");
    if (m && cellById[m[1]]) { if (m[1] !== current) openCell(m[1], focus); }
  }
  function startGrid() {
    doc.body.classList.add("mode-grid");
    renderGrid(); renderLegend(); renderSources();
    fromHash(false);
    root.addEventListener("hashchange", function () { fromHash(true); });
  }

  /* ---------------------------------- viewer mode ---------------------------------- */
  function factsHTML(c) {
    var f = c.family, gx = c.values.genusX, h = "<h2>" + esc(cellName(c)) + " in the poly<sub>3</sub> normal form</h2><ul class=\"facts\">";
    h += '<li><span class="m" style="white-space:normal">g(w) = A(w³ − 3w) + B</span> with <span class="m" style="white-space:normal">A = ' +
      esc(minus(f.A)) + '</span>, <span class="m" style="white-space:normal">B = ' + esc(minus(f.B)) + "</span> " + badge(ATLAS, f.tier) + "</li>";
    h += "<li>genus of X: " + esc(valueText(ATLAS, gx)) + (gx.status === "ok" ? " " + badge(ATLAS, gx.tier) : "") + "</li>";
    h += "<li>|P| = " + esc(f.N) + " (size of the postcritical set) " + badge(ATLAS, "note") + " · marked points drawn: " + esc(f.M) + " " + badge(ATLAS, "note") + "</li>";
    h += "<li>" + (f.punct_complete ? "punctures of this chart, complete for this cell (ends, points over A = 0 and interior punctures; one session, not yet verified): "
                                    : "places over A = ∞ and A = 0 in this chart (ends and points over A = 0 only; interior punctures may exist): ") +
      "the roots of " + esc(minus(f.punct_radical || f.radical)) + " " + badge(ATLAS, f.tier) + ", and t = ∞ " + badge(ATLAS, f.tinf.tag || "note") + "</li>";   // Amendment W (W-c, W-d)
    f.collisions.forEach(function (x) {
      h += "<li>at " + esc(minus(x.t)) + ": " + esc(minus(x.what)) + " " + badge(ATLAS, x.tag || "note") + "</li>";
    });
    if (f.same) h += '<li>same portrait, other normal form: <a href="' + esc(f.same.href) + '">curve ' + esc(f.same.cls) + ", map " + esc(f.same.n) + "</a></li>";
    h += '<li><a href="poly3.html#cell-' + c.id + '">all numbers and sources for ' + esc(cellName(c)) + "</a></li></ul>";
    h += '<p class="small">Tags: ';
    h += ATLAS.tier_order.concat(["note"]).map(function (t) { return badge(ATLAS, t) + " " + esc(tierLabel(ATLAS, t)); }).join(" · ") + ".</p>";
    return h;
  }
  function startViewer() {
    doc.body.classList.add("mode-view");
    $("gridmode").hidden = true;
    $("viewmode").hidden = false;
    if (!root.POLY3_CURVES || !root.POLY3_CURVES.classes) { fatal("The data file data/poly3_curves_data.js did not load."); return; }
    var info = $("info"), obs = null;
    function classId() {
      var sel = $("clsel"), id = sel && sel.value;
      if (!cellByFam[id]) id = decodeURIComponent((root.location.hash || "").replace(/^#/, "")).split("/")[0];
      return cellByFam[id] ? id : root.POLY3_CURVES.classes[0].id;
    }
    function fix() {                           // runs after the viewer has rewritten #info
      var c = cellByFam[classId()], f = c.family, gx = c.values.genusX;
      if (obs) obs.disconnect();
      Array.prototype.forEach.call(info.querySelectorAll("ul.facts li"), function (li) {
        var t = li.textContent;
        if (/^genus .*\(RAW\)$/.test(t)) li.innerHTML = "genus of X: " + esc(valueText(ATLAS, gx)) + (gx.status === "ok" ? " " + badge(ATLAS, gx.tier) : "");
        else if (/^\|P\| = /.test(t)) li.innerHTML = "|P| = " + esc(f.N) + " · marked points: " + esc(f.M);
      });
      var p = info.querySelector("p.srcids");
      if (p) p.textContent = "source ids: family " + f.id + " · map " + f.member + " · reduced portrait " + f.shape + " · census " + f.census;
      Array.prototype.forEach.call($("clsel").options, function (o) {   // "X(0,3) = Per_3" instead of the portrait's list number
        var k = cellByFam[o.value];
        if (k) o.textContent = cellName(k) + (k.k === 0 ? " = Per_" + k.n + " (+1 periodic, period " + k.n + ")" : " (preperiod " + k.k + ", period " + k.n + ")");
      });
      $("p3facts").innerHTML = factsHTML(c);
      $("backgrid").setAttribute("href", "poly3.html#cell-" + c.id);
      if (obs) obs.observe(info, { childList: true });
    }
    var site = root.CUBIC_CURVES, s = doc.createElement("script");
    root.CUBIC_CURVES = root.POLY3_CURVES;     // read once by js/cubic_view.js when it loads
    function restore() { root.CUBIC_CURVES = site; }
    s.src = "js/cubic_view.js";
    s.onload = function () {
      restore();
      if (root.MutationObserver) { obs = new root.MutationObserver(fix); }
      fix();
      $("clsel").addEventListener("change", function () { root.setTimeout(fix, 0); });
    };
    s.onerror = function () { restore(); fatal("js/cubic_view.js did not load."); };
    doc.body.appendChild(s);
  }

  function start() { if (viewMode(root.location.search)) startViewer(); else startGrid(); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", start);
  else start();
})(typeof self !== "undefined" ? self : this);
