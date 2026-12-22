/* The symmetric curves: one entry per curve, read by js/symmetry_menu.js (the Symmetry tab), js/symmetry_portrait.js (the drawings),
 * symmetric.html and portraits.html. A new curve is one new entry here. Checked by runs/2026-12-21-symmetry-tab/check_relations.py.
 *   href      viewer page, relative to the site's folder, or null; anchor: its card on symmetric.html
 *   c1        what c1 is in the coordinate of the formula
 *   finite    the critical points with a finite orbit: weights (local degrees), next (arrows), labels (the points), as in the census
 *   tails     classes of free critical points related by the symmetry; tails[k] = the operations giving each point from the first
 *             one of its class. Operations: id, -, 1/, -1/, w, w2 (w = exp(2 pi i / 3))
 *   phi       f(s(z)) = phi(s)(f(z)) for every operation s; phi = identity: f commutes with the symmetry
 *   fold      the finite part up to the symmetry; quotient: the map g with pi(f(z)) = g(pi(z)) and its portrait in the census */
window.SYMMETRY_DATA = {
  meta: {
    date: "2026-12-21",
    status: "Nineteen symmetric curves are drawn here, out of the 39 with at most five marked points (this count is RAW); pages for the others follow. In all there are infinitely many: the odd cubic maps form two surfaces, and each contains infinitely many such curves (E1 and E2 are two of them). It is not proved that every kind of symmetric curve appears here.",
    tier: "The relations drawn are exact identities, checked by computer algebra and again to 60 digits at three random parameters per curve. RAW: no independent verifier yet."
  },
  curves: [
    { id: "S1", title: "odd cubic polynomials", formula: "A(w³ − 3w)", href: "sym/s1.html", anchor: "s1", c1: "c₁ = 1",
      sigma: "w ↦ −w", rule: "f(−w) = −f(w)",
      finite: { weights: [3], next: [0], labels: ["∞"] }, tails: [["id", "-"]], phi: { "-": "-" },
      fold: { weights: [3], next: [0], labels: ["∞"] },
      quotient: { pi: "w²", census: "A2-p0003", weights: [3, 2, 1], next: [0, 2, 2], href: "curve.html#c44/111" } },
    { id: "S2", title: "a rotation of order 3", formula: "λz + 1/z²", href: "sym/s2.html", anchor: "s2", c1: "c₁³ = 2/λ",
      sigma: "z ↦ ωz, ω³ = 1", rule: "f(ωz) = ω f(z)",
      finite: { weights: [2, 1], next: [1, 1], labels: ["0", "∞"] }, tails: [["id", "w", "w2"]], phi: { w: "w", w2: "w2" },
      fold: { weights: [2, 1], next: [1, 1], labels: ["0", "∞"] },
      quotient: { pi: "z³", census: "A2-p0004", weights: [3, 2, 1], next: [1, 2, 2], href: "curve.html#c45/112" } },
    { id: "S3", title: "a twisted rotation of order 3", formula: "z² + λ/z", href: "sym/s3.html", anchor: "s3", c1: "c₁³ = λ/2",
      sigma: "z ↦ ωz, ω³ = 1", rule: "f(ωz) = ω² f(z)",
      finite: { weights: [2], next: [0], labels: ["∞"] }, tails: [["id", "w", "w2"]], phi: { w: "w2", w2: "w" },
      fold: { weights: [2], next: [0], labels: ["∞"] },
      quotient: { pi: "z³", census: "A2-p0006", weights: [3, 2], next: [1, 1], lengths: [2, 1], href: "curve.html#c45/114" } },
    { id: "E1", title: "odd maps fixing 0 and ∞", formula: "z((c−1)z² + c + 3) / (2(cz² + 1))", href: "sym/e1.html", anchor: "e1",
      c1: "c₁² = (c+3)/(c(c−1))", sigma: "z ↦ −z", rule: "f(−z) = −f(z)",
      finite: { weights: [2, 2], next: [0, 1], labels: ["1", "−1"] }, tails: [["id", "-"]], phi: { "-": "-" },
      fold: { weights: [2], next: [0], labels: ["±1"] },
      quotient: { pi: "z²", census: "A1-p0016", weights: [2, 2, 2, 1, 1], next: [0, 3, 4, 3, 4], href: "curve.html#c04/15" } },
    { id: "E2", title: "odd maps swapping 0 and ∞", formula: "((3c+1)z² + 1 − c) / (2z(cz² + 1))", href: "sym/e2.html", anchor: "e2",
      c1: "c₁² = (1−c)/(c(3c+1))", sigma: "z ↦ −z", rule: "f(−z) = −f(z)",
      finite: { weights: [2, 2], next: [0, 1], labels: ["1", "−1"] }, tails: [["id", "-"]], phi: { "-": "-" },
      fold: { weights: [2], next: [0], labels: ["±1"] },
      quotient: { pi: "z²", census: "A1-p0017", weights: [2, 2, 2, 1, 1], next: [0, 3, 4, 4, 3], href: "curve.html#c04/16" } },
    { id: "V1", title: "four symmetries", formula: "z(z² + a) / (az² + 1)", href: "sym/v1.html", anchor: "v1", c1: "a(c₁⁴ + 1) = (a² − 3)c₁²",
      sigma: "z ↦ −z, 1/z, −1/z", rule: "f(−z) = −f(z), f(1/z) = 1/f(z)",
      finite: null, tails: [["id", "-", "1/", "-1/"]], phi: { "-": "-", "1/": "1/", "-1/": "-1/" }, fold: null,
      quotient: { pi: "(z² + z⁻²)/2", census: "A1-p0024", weights: [2, 2, 2, 1, 1, 1], next: [3, 4, 5, 3, 4, 5], href: "curve.html#c05/23" } },
    { id: "V1b", title: "four symmetries, the second kind", formula: "−1/h, h = z(z² + a) / (az² + 1)", href: "sym/v1b.html", anchor: "v1b",
      c1: "a(c₁⁴ + 1) = (a² − 3)c₁²", sigma: "z ↦ −z, 1/z, −1/z", rule: "f(−z) = −f(z), f(1/z) = 1/f(z)",
      finite: null, tails: [["id", "-", "1/", "-1/"]], phi: { "-": "-", "1/": "1/", "-1/": "-1/" }, fold: null,
      quotient: { pi: "(z² + z⁻²)/2", census: "A1-p0024", weights: [2, 2, 2, 1, 1, 1], next: [3, 4, 5, 3, 4, 5], href: "curve.html#c05/23" } },
    { id: "V2", title: "four symmetries, twisted with period 2", formula: "(h + 1)/(h − 1), h = z(z² + a) / (az² + 1)", href: "sym/v2.html", anchor: "v2",
      c1: "a(c₁⁴ + 1) = (a² − 3)c₁²", sigma: "z ↦ −z, 1/z, −1/z", rule: "f(−z) = 1/f(z), f(1/z) = −f(z), f(−1/z) = −1/f(z)",
      finite: null, tails: [["id", "-", "1/", "-1/"]], phi: { "-": "1/", "1/": "-", "-1/": "-1/" }, fold: null,
      quotient: { pi: "(z² + z⁻²)/2", census: "A1-p0025", weights: [2, 2, 2, 1, 1, 1], next: [3, 4, 5, 3, 5, 4], href: "curve.html#c05/24" } },
    { id: "V2b", title: "four symmetries, twisted with period 2, the second kind", formula: "−(h + 1)/(h − 1), h = z(z² + a) / (az² + 1)", href: "sym/v2b.html", anchor: "v2b",
      c1: "a(c₁⁴ + 1) = (a² − 3)c₁²", sigma: "z ↦ −z, 1/z, −1/z", rule: "f(−z) = 1/f(z), f(1/z) = −f(z), f(−1/z) = −1/f(z)",
      finite: null, tails: [["id", "-", "1/", "-1/"]], phi: { "-": "1/", "1/": "-", "-1/": "-1/" }, fold: null,
      quotient: { pi: "(z² + z⁻²)/2", census: "A1-p0025", weights: [2, 2, 2, 1, 1, 1], next: [3, 4, 5, 3, 5, 4], href: "curve.html#c05/24" } },
    { id: "V3", title: "four symmetries, twisted with period 3", formula: "i(h + 1)/(h − 1), h = z(z² + a) / (az² + 1)", href: "sym/v3.html", anchor: "v3",
      c1: "a(c₁⁴ + 1) = (a² − 3)c₁²", sigma: "z ↦ −z, 1/z, −1/z", rule: "f(−z) = −1/f(z), f(−1/z) = 1/f(z), f(1/z) = −f(z)",
      finite: null, tails: [["id", "-", "1/", "-1/"]], phi: { "-": "-1/", "-1/": "1/", "1/": "-" }, fold: null,
      quotient: { pi: "(z² + z⁻²)/2", census: "A1-p0026", weights: [2, 2, 2, 1, 1, 1], next: [3, 4, 5, 4, 5, 3], href: "curve.html#c05/25" } },
    {"id": "N1", "title": "odd maps with two double critical points, fixing 0 and ∞", "formula": "tz(z² + 3)/(3z² + 1)", "href": "sym/n1.html", "anchor": "n1", "group": "type I: f fixes 0 and ∞; double critical points", "c1": "c₁ = 1", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": null, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": null, "quotient": {"pi": "z²", "census": "B1-p0007", "weights": [2, 1, 2, 1], "next": [1, 1, 3, 3], "href": "curve.html#m4-B1-p0007/4014"}, "tailDeg": 3},
    {"id": "N2", "title": "odd maps with two double critical points, swapping 0 and ∞", "formula": "(3z² + 1)/(tz(z² + 3))", "href": "sym/n2.html", "anchor": "n2", "group": "type II: f swaps 0 and ∞; double critical points", "c1": "c₁ = 1", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": null, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": null, "quotient": {"pi": "z²", "census": "B1-p0008", "weights": [2, 1, 1, 2], "next": [1, 2, 1, 2], "href": "curve.html#m4-B1-p0008/4015"}, "tailDeg": 3},
    {"id": "N3", "title": "reciprocals of odd cubic polynomials: ∞ a double critical point, in a 2-cycle with 0", "formula": "− 2/(tz(z² − 3))", "href": "sym/n3.html", "anchor": "n3", "group": "type II: f swaps 0 and ∞; double critical points", "c1": "c₁ = 1", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [3, 1], "next": [1, 0], "labels": ["∞", "0"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [3, 1], "next": [1, 0], "labels": ["∞", "0"]}, "quotient": {"pi": "z²", "census": "A2-p0005", "weights": [2, 3, 1], "next": [1, 2, 1], "href": "curve.html#c44/113"}},
    {"id": "N4", "title": "odd maps fixing 0 and ∞, the critical points ±1 in a 2-cycle", "formula": "− z(tz² + t − z² + 3)/(2(tz² + 1))", "href": "sym/n4.html", "anchor": "n4", "group": "type I: f fixes 0 and ∞; critical points ±1 periodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2], "next": [1, 0], "labels": ["1", "−1"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2], "next": [0], "labels": ["±1"]}, "quotient": {"pi": "z²", "census": "A1-p0016", "weights": [2, 2, 1, 2, 1], "next": [0, 2, 2, 4, 4], "href": "curve.html#c04/15"}},
    {"id": "N5", "title": "odd maps swapping 0 and ∞, the critical points ±1 in a 2-cycle", "formula": "− 2(tz² + 1)/(z(tz² + t − z² + 3))", "href": "sym/n5.html", "anchor": "n5", "group": "type II: f swaps 0 and ∞; critical points ±1 periodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2], "next": [1, 0], "labels": ["1", "−1"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2], "next": [0], "labels": ["±1"]}, "quotient": {"pi": "z²", "census": "A1-p0017", "weights": [2, 2, 1, 1, 2], "next": [0, 2, 3, 2, 3], "href": "curve.html#c04/16"}},
    {"id": "N6", "title": "odd maps fixing 0 and ∞, f(1) a fixed point", "formula": "tz(2t + z² + 1)/(tz² + t + 2z²)", "href": "sym/n6.html", "anchor": "n6", "group": "type I: f fixes 0 and ∞; critical points ±1 preperiodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2, 1, 1], "next": [2, 3, 2, 3], "labels": ["1", "−1", "f(1)", "f(−1)"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2, 1], "next": [1, 1], "labels": ["±1", "±f(1)"]}, "quotient": {"pi": "z²", "census": "A1-p0024", "weights": [2, 1, 2, 1, 2, 1], "next": [1, 1, 3, 3, 5, 5], "href": "curve.html#c05/23"}},
    {"id": "N7", "title": "odd maps fixing 0 and ∞, f(1) and f(−1) a 2-cycle", "formula": "− tz(−2t + z² + 1)/(tz² + t − 2z²)", "href": "sym/n7.html", "anchor": "n7", "group": "type I: f fixes 0 and ∞; critical points ±1 preperiodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2, 1, 1], "next": [2, 3, 3, 2], "labels": ["1", "−1", "f(1)", "f²(1)"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2, 1], "next": [1, 1], "labels": ["±1", "±f(1)"]}, "quotient": {"pi": "z²", "census": "A1-p0024", "weights": [2, 1, 2, 1, 2, 1], "next": [1, 1, 3, 3, 5, 5], "href": "curve.html#c05/23"}},
    {"id": "N8", "title": "odd maps swapping 0 and ∞, f(1) a fixed point", "formula": "(2tz² + z² + 1)/(tz(tz² + t + 2))", "href": "sym/n8.html", "anchor": "n8", "group": "type II: f swaps 0 and ∞; critical points ±1 preperiodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2, 1, 1], "next": [2, 3, 2, 3], "labels": ["1", "−1", "f(1)", "f(−1)"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2, 1], "next": [1, 1], "labels": ["±1", "±f(1)"]}, "quotient": {"pi": "z²", "census": "A1-p0025", "weights": [2, 1, 2, 1, 1, 2], "next": [1, 1, 3, 4, 3, 4], "href": "curve.html#c05/24"}},
    {"id": "N9", "title": "odd maps swapping 0 and ∞, f(1) and f(−1) a 2-cycle", "formula": "(2tz² − z² − 1)/(tz(tz² + t − 2))", "href": "sym/n9.html", "anchor": "n9", "group": "type II: f swaps 0 and ∞; critical points ±1 preperiodic", "c1": "c₁² = (C+3)/(C(C−1))", "sigma": "z ↦ −z", "rule": "f(−z) = −f(z)", "finite": {"weights": [2, 2, 1, 1], "next": [2, 3, 3, 2], "labels": ["1", "−1", "f(1)", "f²(1)"], "points_at_t": "-15/31"}, "tails": [["id", "-"]], "phi": {"-": "-"}, "fold": {"weights": [2, 1], "next": [1, 1], "labels": ["±1", "±f(1)"]}, "quotient": {"pi": "z²", "census": "A1-p0025", "weights": [2, 1, 2, 1, 1, 2], "next": [1, 1, 3, 4, 3, 4], "href": "curve.html#c05/24"}}
  ]
};
