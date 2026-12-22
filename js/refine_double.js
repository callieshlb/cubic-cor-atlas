/* Refinement in double precision (runs/2026-12-22-merge-pages, amendment 13). The graphics card draws at once in single precision; when the view has
 * been still for a moment, a few Web Workers compute the same view again with the page's own rule in double precision and lay the result over
 * the picture in strips. Any change of the view stops them and uncovers the picture of the graphics card.
 * The workers run the functions of the page's own core (window.CubicCore) for the coefficients, marked points, radii and colours; the inner loop below is
 * CubicCore.fate operation for operation, with one shortcut that cannot change a result: when the orbit returns to exactly the same double-precision point,
 * all later steps repeat, so whole rounds are skipped.
 * Where WebAssembly SIMD is available two points are computed at once by the same operations.
 * Use: RefineDouble.attach({wrap, before, core, onLabel}) -> {update(job, delayMs), stop(), end(), label(), state(), codes()}; job = null: off.
 * Without workers the plain picture stays. Off switch: window.REFINE_DOUBLE_OFF = true before the page loads, or job = null for one curve. */
(function (root) {
  "use strict";
  var MAX_WORKERS = 4, STRIP = 4;
  /* two marked points closer than this (chordal): degenerate. The core and the graphics card use 1e-7; in double precision 1e-10 is safe on the merge
   * curves (refine/LIMIT.md). null: the value of the core. */
  var LIMIT = 1e-10;

  /* the loop; names such as TCONV and captureEntry are those of the core in the worker's scope */
  function fateLoop(a, cp, np, P, th, Z, K, tolP, st) {
    var x1 = Z[0][0], y1 = Z[0][1], x2 = Z[1][0], y2 = Z[1][1], j, k, LN3 = Math.log(3);
    var nn = Math.sqrt(x1 * x1 + y1 * y1 + x2 * x2 + y2 * y2);
    if (!(nn > 0) || !isFinite(nn)) return { kind: "degenerate", k: 0 };
    if (Math.abs(nn - 1) > 1e-12) { x1 /= nn; y1 /= nn; x2 /= nn; y2 /= nn; }
    var px1 = 0, py1 = 0, px2 = 0, py2 = 0, tconv = -1;
    var s1 = NaN, s2 = 0, s3 = 0, s4 = 0, sk = 0, sconv = -1, next = 16, look = true;   // the remembered point, renewed at k = 16, 32, 64, ...
    var a0 = a[0], a1 = a[1], a2 = a[2], a3 = a[3], a4 = a[4], a5 = a[5], a6 = a[6], a7 = a[7], b0 = a[8], b1 = a[9], b2 = a[10], b3 = a[11], b4 = a[12], b5 = a[13], b6 = a[14], b7 = a[15];
    for (k = 0; k <= K; k++) {
      for (j = 0; j < np; j++) {
        if (!(th[j] > 0)) continue;
        var b = 4 * j;
        var re = (x1 * P[b + 2] - y1 * P[b + 3]) - (x2 * P[b] - y2 * P[b + 1]);
        var im = (x1 * P[b + 3] + y1 * P[b + 2]) - (x2 * P[b + 1] + y2 * P[b]);
        var d = Math.sqrt(re * re + im * im);
        if (d < th[j]) {
          var s = cp[j], q = Math.max(1, Math.log(Math.max(d, 1e-30)) / Math.log(th[j]));
          var ts = k - (s.e === 3 ? Math.log(q) / LN3 : Math.log2(q));
          return { kind: "cycle", k: k, ts: Math.max(ts, 0), entry: captureEntry(s, k).entry };
        }
      }
      if (k >= 2) {
        var cr = (x1 * px2 - y1 * py2) - (x2 * px1 - y2 * py1), ci = (x1 * py2 + y1 * px2) - (x2 * py1 + y2 * px1);
        var dc = Math.sqrt(cr * cr + ci * ci);
        if (tconv < 0 && dc < TCONV.inside) tconv = k - 1;
        if (tconv >= 0 && dc > TCONV.outside) tconv = -1;
      }
      if (look) {
        if (x1 === s1 && y1 === s2 && x2 === s3 && y2 === s4 && tconv === sconv) { k += (k - sk) * Math.floor((K - k) / (k - sk)); look = false; }
        else if (k === next) { s1 = x1; s2 = y1; s3 = x2; s4 = y2; sk = k; sconv = tconv; next *= 2; }
      }
      if (k < K) {
        px1 = x1; py1 = y1; px2 = x2; py2 = y2;   // stepScalar, written out for speed
        var s1r = x1 * x1 - y1 * y1, s1i = 2 * x1 * y1, s2r = x2 * x2 - y2 * y2, s2i = 2 * x2 * y2;
        var m0r = s2r * x2 - s2i * y2, m0i = s2r * y2 + s2i * x2, m1r = x1 * s2r - y1 * s2i, m1i = x1 * s2i + y1 * s2r;
        var m2r = s1r * x2 - s1i * y2, m2i = s1r * y2 + s1i * x2, m3r = s1r * x1 - s1i * y1, m3i = s1r * y1 + s1i * x1;
        var nr = a0 * m0r - a1 * m0i + a2 * m1r - a3 * m1i + a4 * m2r - a5 * m2i + a6 * m3r - a7 * m3i;
        var ni = a0 * m0i + a1 * m0r + a2 * m1i + a3 * m1r + a4 * m2i + a5 * m2r + a6 * m3i + a7 * m3r;
        var dr = b0 * m0r - b1 * m0i + b2 * m1r - b3 * m1i + b4 * m2r - b5 * m2i + b6 * m3r - b7 * m3i;
        var di = b0 * m0i + b1 * m0r + b2 * m1i + b3 * m1r + b4 * m2i + b5 * m2r + b6 * m3i + b7 * m3r;
        var n = Math.sqrt(nr * nr + ni * ni + dr * dr + di * di);
        if (!(n > 0) || n === Infinity) return { kind: "degenerate", k: k + 1 };
        x1 = nr / n; y1 = ni / n; x2 = dr / n; y2 = di / n;
      }
    }
    var w1 = x1, v1 = y1, w2 = x2, v2 = y2;
    for (var p = 1; p <= PERIOD_MAX; p++) {
      if (!stepScalar(a, w1, v1, w2, v2, st)) return { kind: "degenerate", k: K };
      w1 = st[0]; v1 = st[1]; w2 = st[2]; v2 = st[3];
      var er = (x1 * w2 - y1 * v2) - (x2 * w1 - y2 * v1), ei = (x1 * v2 + y1 * w2) - (x2 * v1 + y2 * w1);
      if (Math.sqrt(er * er + ei * ei) < tolP) return { kind: "other", k: K, period: p, tconv: p === 1 ? tconv : -1 };
    }
    return { kind: "none", k: K };
  }
  /* (z1 : z2) -> (N : D) normalised: CubicCore's stepScalar */
  function stepScalar(a, x1, y1, x2, y2, out) {
    var s1r = x1 * x1 - y1 * y1, s1i = 2 * x1 * y1, s2r = x2 * x2 - y2 * y2, s2i = 2 * x2 * y2;
    var m0r = s2r * x2 - s2i * y2, m0i = s2r * y2 + s2i * x2;
    var m1r = x1 * s2r - y1 * s2i, m1i = x1 * s2i + y1 * s2r;
    var m2r = s1r * x2 - s1i * y2, m2i = s1r * y2 + s1i * x2;
    var m3r = s1r * x1 - s1i * y1, m3i = s1r * y1 + s1i * x1;
    var nr = a[0] * m0r - a[1] * m0i + a[2] * m1r - a[3] * m1i + a[4] * m2r - a[5] * m2i + a[6] * m3r - a[7] * m3i;
    var ni = a[0] * m0i + a[1] * m0r + a[2] * m1i + a[3] * m1r + a[4] * m2i + a[5] * m2r + a[6] * m3i + a[7] * m3r;
    var dr = a[8] * m0r - a[9] * m0i + a[10] * m1r - a[11] * m1i + a[12] * m2r - a[13] * m2i + a[14] * m3r - a[15] * m3i;
    var di = a[8] * m0i + a[9] * m0r + a[10] * m1i + a[11] * m1r + a[12] * m2i + a[13] * m2r + a[14] * m3i + a[15] * m3r;
    var n = Math.sqrt(nr * nr + ni * ni + dr * dr + di * di);
    if (!(n > 0) || !isFinite(n)) return false;
    out[0] = nr / n; out[1] = ni / n; out[2] = dr / n; out[3] = di / n;
    return true;
  }
  /* the fate at the parameter t: CubicCore.paramFate. prepare: a fate when it is known at once, otherwise null with a, P, th, Z written into w */
  function prepare(job, t, w) {
    var pts = markedPoints(job.cls, t), i, q;
    if (minMarkedGap(pts) < PUNCT) return { kind: "degenerate", k: 0 };   // PUNCT = LIMIT in the worker
    var c = normalizeCoefs(coeffsAt(job.mem, t)), cm = 0, cp = job.struct, np = cp.length;
    for (q = 0; q < 8; q++) { w.a[2 * q] = c[q][0]; w.a[2 * q + 1] = c[q][1]; cm = Math.max(cm, Math.abs(c[q][0]), Math.abs(c[q][1])); }
    if (!(cm > 0)) return { kind: "degenerate", k: 0 };
    for (i = 0; i < np; i++) { var pt = cp[i].pt = pts[cp[i].i]; if (pt) { w.P[4 * i] = pt[0][0]; w.P[4 * i + 1] = pt[0][1]; w.P[4 * i + 2] = pt[1][0]; w.P[4 * i + 3] = pt[1][1]; } }
    w.th = thresholds(cp, job.delta, pts); w.Z = freeCritical(job.cls, t);
    return w.Z ? null : { kind: "degenerate", k: 0 };
  }
  function pointOf(job, t, w) { return prepare(job, t, w) || fateLoop(w.a, job.struct, job.struct.length, w.P, w.th, w.Z, job.K, job.tolP, w.st); }
  function space(job) { return { a: new Float64Array(16), P: new Float64Array(4 * Math.max(1, job.struct.length)), st: new Float64Array(4), th: null, Z: null }; }

  /* The same loop for two points at once: a small WebAssembly module (SIMD, 2 x 64 bit), written here instruction by instruction. The operations and their
   * order are those of fateLoop; WebAssembly's double arithmetic is IEEE like JavaScript's, so the results are equal bit for bit.
   * Memory in units of 16 bytes (one number per point): 0-15 a, 16-19 z, 20-23 the point before, 24 tconv, 25 live mask, 26 k (int), 32 + 5 j: P_j and th_j.
   * run() goes on from k and returns 0 when k = K is done, 1 before a capture of a live point at k, 2 when a step of a live point is degenerate. */
  function pairModule(np, K) {
    var u = function (n) { var o = []; do { var b = n & 127; n >>>= 7; o.push(n ? b | 128 : b); } while (n); return o; };
    var sl = function (n) { var o = []; for (;;) { var b = n & 127; n >>= 7; if ((n === 0 && !(b & 64)) || (n === -1 && (b & 64))) { o.push(b); return o; } o.push(b | 128); } };
    var f8 = function (x) { return Array.prototype.slice.call(new Uint8Array(new Float64Array([x]).buffer)); };
    var cat = function () { return Array.prototype.concat.apply([], arguments); }, V = 0xfd;
    var op = function (c) { return function () { return cat.apply(null, Array.prototype.slice.call(arguments).concat([[V], u(c)])); }; };
    var add = op(0xf0), sub = op(0xf1), mul = op(0xf2), div = op(0xf3), sqrt = op(0xef), lt = op(0x49), gt = op(0x4a), ge = op(0x4c), and = op(0x4e), andnot = op(0x4f), sel = op(0x52), any = op(0x53);
    var con = function (x) { return cat([V, 12], f8(x), f8(x)); }, get = function (i) { return cat([0x20], u(i)); }, set = function (i, e) { return cat(e, [0x21], u(i)); };
    var load = function (c) { return cat([0x41, 0, V, 0, 4], u(16 * c)); }, store = function (c, i) { return cat([0x41, 0], get(i), [V, 11, 4], u(16 * c)); };
    var i32 = function (n) { return cat([0x41], sl(n)); };
    // locals: 0 k (i32); 1-16 a; 17-20 z; 21-24 before; 25 tconv; 26 live; 27-46 scratch; then P_j, th_j
    var A = function (i) { return get(1 + i); }, k = get(0), x1 = get(17), y1 = get(18), x2 = get(19), y2 = get(20), px1 = get(21), py1 = get(22), px2 = get(23), py2 = get(24), tc = get(25), live = get(26), T = 27, base = 47, j;
    var S = []; ["s1r", "s1i", "s2r", "s2i", "m0r", "m0i", "m1r", "m1i", "m2r", "m2i", "m3r", "m3i", "nr", "ni", "dr", "di", "n", "dc", "kd"].forEach(function (n, i) { S[n] = T + i; });
    var g = function (n) { return get(S[n]); }, cmr = function (a, b, c, d) { return sub(mul(a, c), mul(b, d)); }, cmi = function (a, b, c, d) { return add(mul(a, d), mul(b, c)); };
    var body = set(0, [0x41, 0, 0x28, 2].concat(u(16 * 26))); for (j = 0; j < 26; j++) body = body.concat(set(1 + j, load(j))); for (j = 0; j < 5 * np; j++) body = body.concat(set(base + j, load(32 + j)));
    var leave = function (r) { var o = [0x41, 0].concat(k, [0x36, 2], u(16 * 26)); for (var q = 16; q < 25; q++) o = o.concat(store(q, 1 + q)); return o.concat(i32(r), [0x0f]); };
    var loop = [];
    for (j = 0; j < np; j++) { var p = function (q) { return get(base + 5 * j + q); };
      var re = sub(sub(mul(x1, p(2)), mul(y1, p(3))), sub(mul(x2, p(0)), mul(y2, p(1)))), im = sub(add(mul(x1, p(3)), mul(y1, p(2))), add(mul(x2, p(1)), mul(y2, p(0))));
      loop = loop.concat(set(S.nr, re), set(S.ni, im), any(and(lt(sqrt(add(mul(g("nr"), g("nr")), mul(g("ni"), g("ni")))), p(4)), live)), [0x04, 0x40], leave(1), [0x0b]); }
    var cr = sub(sub(mul(x1, px2), mul(y1, py2)), sub(mul(x2, px1), mul(y2, py1))), ci = sub(add(mul(x1, py2), mul(y1, px2)), add(mul(x2, py1), mul(y2, px1)));
    loop = loop.concat(k, i32(2), [0x4e, 0x04, 0x40], set(S.nr, cr), set(S.ni, ci), set(S.dc, sqrt(add(mul(g("nr"), g("nr")), mul(g("ni"), g("ni"))))), set(S.kd, cat(k, i32(1), [0x6b, 0xb7, V, 0x14])),
      set(25, sel(g("kd"), tc, and(lt(tc, con(0)), lt(g("dc"), con(TCONV.inside))))), set(25, sel(con(-1), tc, and(ge(tc, con(0)), gt(g("dc"), con(TCONV.outside))))), [0x0b]);
    loop = loop.concat(k, i32(K), [0x4e, 0x04, 0x40], leave(0), [0x0b]);
    var sq = function (a, b) { return sub(mul(a, a), mul(b, b)); }, tw = function (a, b) { return mul(mul(con(2), a), b); };
    loop = loop.concat(set(S.s1r, sq(x1, y1)), set(S.s1i, tw(x1, y1)), set(S.s2r, sq(x2, y2)), set(S.s2i, tw(x2, y2)),
      set(S.m0r, cmr(g("s2r"), g("s2i"), x2, y2)), set(S.m0i, cmi(g("s2r"), g("s2i"), x2, y2)), set(S.m1r, cmr(x1, y1, g("s2r"), g("s2i"))), set(S.m1i, cmi(x1, y1, g("s2r"), g("s2i"))),
      set(S.m2r, cmr(g("s1r"), g("s1i"), x2, y2)), set(S.m2i, cmi(g("s1r"), g("s1i"), x2, y2)), set(S.m3r, cmr(g("s1r"), g("s1i"), x1, y1)), set(S.m3i, cmi(g("s1r"), g("s1i"), x1, y1)));
    var row = function (o, im) { var e = null; for (var q = 0; q < 4; q++) { var r = g("m" + q + "r"), i = g("m" + q + "i"), c = A(o + 2 * q), d = A(o + 2 * q + 1);
      if (im) { e = e ? add(add(e, mul(c, i)), mul(d, r)) : add(mul(c, i), mul(d, r)); } else e = e ? sub(add(e, mul(c, r)), mul(d, i)) : sub(mul(c, r), mul(d, i)); } return e; };
    loop = loop.concat(set(S.nr, row(0, 0)), set(S.ni, row(0, 1)), set(S.dr, row(8, 0)), set(S.di, row(8, 1)),
      set(S.n, sqrt(add(add(add(mul(g("nr"), g("nr")), mul(g("ni"), g("ni"))), mul(g("dr"), g("dr"))), mul(g("di"), g("di"))))),
      any(andnot(live, and(gt(g("n"), con(0)), lt(g("n"), con(Infinity))))), [0x04, 0x40], leave(2), [0x0b],
      set(21, x1), set(22, y1), set(23, x2), set(24, y2), set(17, div(g("nr"), g("n"))), set(18, div(g("ni"), g("n"))), set(19, div(g("dr"), g("n"))), set(20, div(g("di"), g("n"))),
      set(0, cat(k, i32(1), [0x6a])), [0x0c, 0]);
    body = body.concat([0x03, 0x40], loop, [0x0b, 0x00, 0x0b]);
    var fn = cat([2, 1, 0x7f], u(46 + 5 * np), [0x7b], body), sec = function (id, c) { return cat([id], u(c.length), c); };
    return new Uint8Array(cat([0, 97, 115, 109, 1, 0, 0, 0], sec(1, [1, 0x60, 0, 1, 0x7f]), sec(3, [1, 0]), sec(5, [1, 0, 1]), sec(7, cat([2, 1, 109, 2, 0, 1, 114, 0, 0])), sec(10, cat([1], u(fn.length), fn))));
  }
  var PAIR = null, PAIR_KEY = null;
  function pair(job) {   // {run, mem} or null (no WebAssembly SIMD: the plain loop is used)
    var key = job.struct.length + " " + job.K;
    if (PAIR_KEY !== key) { PAIR_KEY = key; try { var I = new WebAssembly.Instance(new WebAssembly.Module(pairModule(job.struct.length, job.K))); PAIR = { run: I.exports.r, f: new Float64Array(I.exports.m.buffer), i: new Int32Array(I.exports.m.buffer), u: new BigUint64Array(I.exports.m.buffer) }; } catch (e) { PAIR = null; } }
    return PAIR;
  }
  /* two points with their spaces w[0], w[1]; both prepared without a result */
  function fatePair(M, job, w) {
    var F = M.f, cp = job.struct, np = cp.length, K = job.K, out = [null, null], l, j, q, LN3 = Math.log(3), gone = 0;
    for (l = 0; l < 2; l++) { var Z = w[l].Z, z = [Z[0][0], Z[0][1], Z[1][0], Z[1][1]], nn = Math.sqrt(z[0] * z[0] + z[1] * z[1] + z[2] * z[2] + z[3] * z[3]);
      if (Math.abs(nn - 1) > 1e-12) for (q = 0; q < 4; q++) z[q] /= nn;
      for (q = 0; q < 16; q++) F[2 * q + l] = w[l].a[q]; for (q = 0; q < 4; q++) { F[2 * (16 + q) + l] = z[q]; F[2 * (20 + q) + l] = 0; }
      F[48 + l] = -1; M.u[50 + l] = 0xffffffffffffffffn;
      for (j = 0; j < np; j++) { for (q = 0; q < 4; q++) F[2 * (32 + 5 * j + q) + l] = w[l].P[4 * j + q]; F[2 * (36 + 5 * j) + l] = w[l].th[j] > 0 ? w[l].th[j] : 0; } }
    M.i[104] = 0;
    while (gone < 2) {
      var r = M.run(), k = M.i[104];
      for (l = 0; l < 2; l++) { if (out[l]) continue;
        var x1 = F[32 + l], y1 = F[34 + l], x2 = F[36 + l], y2 = F[38 + l], st = w[l].st, a = w[l].a, P = w[l].P, th = w[l].th;
        if (r === 1) { for (j = 0; j < np && !out[l]; j++) { if (!(th[j] > 0)) continue;
            var b = 4 * j, re = (x1 * P[b + 2] - y1 * P[b + 3]) - (x2 * P[b] - y2 * P[b + 1]), im = (x1 * P[b + 3] + y1 * P[b + 2]) - (x2 * P[b + 1] + y2 * P[b]), d = Math.sqrt(re * re + im * im);
            if (d < th[j]) { var s = cp[j], g = Math.max(1, Math.log(Math.max(d, 1e-30)) / Math.log(th[j])), ts = k - (s.e === 3 ? Math.log(g) / LN3 : Math.log2(g)); out[l] = { kind: "cycle", k: k, ts: Math.max(ts, 0), entry: captureEntry(s, k).entry }; } }
        } else if (r === 2) { if (!stepScalar(a, x1, y1, x2, y2, st)) out[l] = { kind: "degenerate", k: k + 1 };
        } else { var w1 = x1, v1 = y1, w2 = x2, v2 = y2, tconv = F[48 + l]; out[l] = { kind: "none", k: K };
          for (var p = 1; p <= PERIOD_MAX; p++) {
            if (!stepScalar(a, w1, v1, w2, v2, st)) { out[l] = { kind: "degenerate", k: K }; break; }
            w1 = st[0]; v1 = st[1]; w2 = st[2]; v2 = st[3];
            var er = (x1 * w2 - y1 * v2) - (x2 * w1 - y2 * v1), ei = (x1 * v2 + y1 * w2) - (x2 * v1 + y2 * w1);
            if (Math.sqrt(er * er + ei * ei) < job.tolP) { out[l] = { kind: "other", k: K, period: p, tconv: p === 1 ? tconv : -1 }; break; }
          } }
        if (out[l]) { M.u[50 + l] = 0n; gone++; } }
    }
    return out;
  }
  /* rows y0 .. y1 - 1 (row 0 = top) */
  function strip(job, y0, y1) {
    var n = job.w * (y1 - y0), img = new Uint8ClampedArray(4 * n), code = new Uint8Array(n), o = 0, M = pair(job), w = [space(job), space(job)], held = -1, opt = { bands: job.bands, perCol: job.perCol, K: job.K };
    function put(o, f) { var c = f ? colourOf(f, opt) : [17, 17, 17]; code[o] = f ? fateCode(f) : 255; img[4 * o] = Math.round(c[0]); img[4 * o + 1] = Math.round(c[1]); img[4 * o + 2] = Math.round(c[2]); img[4 * o + 3] = 255; }
    for (var y = y0; y < y1; y++) for (var x = 0; x < job.w; x++, o++) {
      var t = null, f;
      if (job.sph) {
        var qx = (x + 0.5 - job.sph[0]) / job.sph[2], qy = (job.h - y - 0.5 - job.sph[1]) / job.sph[2], r2 = qx * qx + qy * qy;
        if (r2 <= 1) { var g = 1 + Math.sqrt(1 - r2); t = [qx / g, qy / g]; }
      } else t = [job.x0 + (x + 0.5) * job.dx, job.y0 + (job.h - y - 0.5) * job.dy];
      if (!t) { put(o, null); continue; }
      if (!M) { put(o, pointOf(job, t, w[0])); continue; }
      f = prepare(job, t, w[held < 0 ? 0 : 1]);
      if (f) put(o, f); else if (held < 0) held = o; else { f = fatePair(M, job, w); put(held, f[0]); put(o, f[1]); held = -1; }
    }
    if (held >= 0) put(held, fateLoop(w[0].a, job.struct, job.struct.length, w[0].P, w[0].th, w[0].Z, job.K, job.tolP, w[0].st));
    return { img: img, code: code };
  }
  function source(core) {
    var L = ['"use strict";'];
    Object.keys(core).forEach(function (n) { L.push("var " + n + " = " + (n === "PUNCT" && LIMIT !== null ? String(LIMIT) : typeof core[n] === "function" ? "(" + core[n].toString() + ")" : JSON.stringify(core[n])) + ";"); });
    L.push("var PAIR = null, PAIR_KEY = null;");
    [fateLoop, stepScalar, prepare, pointOf, space, pairModule, pair, fatePair, strip].forEach(function (f) { L.push(f.toString()); });
    return L.join("\n");
  }
  var SERVE = "\nvar JOB = null; onmessage = function (e) { var m = e.data; if (m.job) { JOB = m.job; return; } var r = strip(JOB, m.y0, m.y1);" +
    " postMessage({ gen: m.gen, y0: m.y0, y1: m.y1, img: r.img, code: r.code }, [r.img.buffer, r.code.buffer]); };";

  function attach(o) {
    var cv = document.createElement("canvas"), ctx = cv.getContext("2d"), W = [], failed = root.REFINE_DOUBLE_OFF ? "switched off" : null, key = null, gen = 0, timer = null, S = { phase: "off", ms: null }, codes = null, job = null, queue = [], left = 0, total = 1, last = null, t0 = 0, label = null;
    cv.style.cssText = "position:absolute;left:0;top:0;pointer-events:none"; cv.hidden = true; o.wrap.insertBefore(cv, o.before);
    function say(s) { if (s !== label) { label = s; if (o.onLabel) o.onLabel(s); } }
    function fail(why) { failed = why; stop(); kill(); S.phase = "failed"; S.why = why; }
    function kill() { W.forEach(function (w) { w.terminate(); }); W = []; }
    /* the workers are ended (another curve, a hidden tab); the next update starts new ones */
    function end() { stop(); kill(); }
    function make() {
      if (W.length || failed) return;
      try {
        var url = URL.createObjectURL(new Blob([source(o.core) + SERVE], { type: "text/javascript" })), n = Math.max(1, Math.min(MAX_WORKERS, (root.navigator.hardwareConcurrency || 2) - 1));   // one thread stays free for the page
        for (var i = 0; i < n; i++) { var w = new Worker(url); w.onmessage = got; w.onerror = function (e) { if (e.preventDefault) e.preventDefault(); fail("worker: " + (e.message || "could not start")); }; W.push(w); }
      } catch (e) { fail("no workers: " + e.message); }
    }
    function feed(w) { var y = queue.shift(); if (y !== undefined) w.postMessage({ gen: gen, y0: y, y1: Math.min(job.h, y + STRIP) }); }
    function got(e) {
      var m = e.data; if (m.gen !== gen || S.phase !== "running") return;
      ctx.putImageData(new ImageData(m.img, job.w, m.y1 - m.y0), 0, m.y0); codes.set(m.code, m.y0 * job.w);
      if (--left === 0) { S.phase = "done"; S.ms = performance.now() - t0; say("double precision"); } else { progress(); feed(e.target); }
    }
    function progress() { say("refining in double precision … " + 5 * Math.floor(20 * (total - left) / total) + " %"); }
    function start() {
      timer = null; make(); if (failed) return;
      cv.width = job.w; cv.height = job.h; cv.style.width = job.cssW + "px"; cv.style.height = job.cssH + "px"; cv.hidden = false; codes = new Uint8Array(job.w * job.h);
      queue = []; for (var y = 0; y < job.h; y += STRIP) queue.push(y);
      queue.sort(function (p, q) { return Math.abs(p - job.h / 2) - Math.abs(q - job.h / 2); });   // from the middle outwards
      left = total = queue.length; S.phase = "running"; S.ms = null; t0 = performance.now(); progress();
      W.forEach(function (w) { w.postMessage({ job: job }); feed(w); feed(w); });
    }
    function stop() { gen++; key = null; queue = []; if (timer) { clearTimeout(timer); timer = null; } cv.hidden = true; if (S.phase !== "failed") S.phase = "off"; say(null); }
    function update(j, delay) {
      last = j; if (!j || failed || root.document.hidden) { if (key) stop(); return; }
      var k = JSON.stringify(j); if (k === key) return;
      stop(); key = k; job = j; S.phase = "waiting"; timer = setTimeout(start, delay);
    }
    root.document.addEventListener("visibilitychange", function () { if (root.document.hidden) end(); else if (last) update(last, 300); });
    return { update: update, stop: stop, end: end, label: function () { return label; }, state: function () { return { phase: S.phase, ms: S.ms, why: S.why, workers: W.length, w: cv.width, h: cv.height }; },
      codes: function () { return S.phase === "done" ? { w: job.w, h: job.h, code: codes } : null; }, canvas: cv };
  }
  root.RefineDouble = { attach: attach, source: source };
  if (typeof module === "object" && module.exports) module.exports = root.RefineDouble;
})(typeof self !== "undefined" ? self : globalThis);
