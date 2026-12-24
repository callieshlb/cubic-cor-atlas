window.DISPLAY = {"start": [0.781806357608774, 0], "kinds": {}, "text": {"honest": "puncture: the degree drops in every choice of coordinates", "good_reduction": "potential good reduction: the map keeps degree 3 in suitable coordinates"}, "names": []};
window.CF.markers.forEach(function (m) { var k = window.DISPLAY.kinds[m.label]; if (!k) return; m.reduction = k; m.lines = m.lines.map(function (l) { return l.indexOf("not yet decided whether") === 0 ? window.DISPLAY.text[k] : l; }); });
window.CF.markers.forEach(function (m) { m.lines = m.lines.map(function (l) { return l.indexOf("in the limit: ") === 0 ? window.DISPLAY.names.reduce(function (s, q) { return s.split(q[0]).join(q[1]); }, l) : l; }); });
window.CURVE.names = window.CURVE.names.map(function (n) { return n.split(" = ")[0]; });
