/* Interactive visualizations, worked example, and chart tooltips for Neural Dual Bounds. */
(function () {
  "use strict";

  var NDBViz = (function () {
    var esc = function (s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };
    var r1 = function (v) {
      return Math.round(v * 10) / 10;
    };
    var MINUS = "\u2212";
    var TIMES = "\u00d7";
    var sup = function (n) {
      return String(n)
        .replace(/-/g, "\u207b")
        .replace(/\d/g, function (d) {
          return "\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079"[+d];
        });
    };
    var thousands = function (n) {
      var p = String(n).split(".");
      p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      return p.join(".");
    };
    function sig2(v) {
      if (v === 0) return "0";
      var p = Math.pow(10, 1 - Math.floor(Math.log10(Math.abs(v))));
      return thousands(Math.round(v * p) / p);
    }
    function gap(v) {
      if (v === 0) return "0";
      var a = Math.abs(v);
      var s = v < 0 ? MINUS : "";
      if (a >= 100) return s + thousands(Math.round(a));
      if (a >= 10) return s + a.toFixed(1);
      if (a >= 1) return s + a.toFixed(2);
      if (a >= 0.001) return s + a.toFixed(3);
      var e = Math.floor(Math.log10(a));
      var m = a / Math.pow(10, e);
      return s + m.toFixed(1) + TIMES + "10" + sup(e);
    }
    function factor(d) {
      var f = Math.pow(10, Math.abs(d));
      var dir = d > 0 ? " tighter" : " looser";
      if (f < 1.005) return "no difference";
      if (f < 1.095) return Math.round((f - 1) * 100) + "%" + dir;
      return (f < 10 ? f.toFixed(1) : f < 100 ? String(Math.round(f)) : sig2(f)) + TIMES + dir;
    }
    function signed(v, dp) {
      return (v < 0 || Object.is(v, -0) ? MINUS : "+") + Math.abs(v).toFixed(dp);
    }
    var FAM = {
      bn: "Bayesian networks",
      seg: "Image segmentation",
      grid: "Grid Markov random fields",
    };

    var H_LO = 11;
    var H_HI = 44;
    var H_OPT = 17;

    function hist(st, W) {
      W = Math.max(280, Math.round(W || 440));
      var H = 244;
      var L = 30;
      var R = 10;
      var T = 30;
      var B = 44;
      var pw = W - L - R;
      var ph = H - T - B;
      var nb = H_HI - H_LO + 1;
      var bw = pw / nb;
      var barW = Math.max(3, Math.min(24, bw - 3));
      var x = function (v) {
        return L + (v - H_LO + 0.5) * bw;
      };
      var maxC = 0;
      var i;
      for (i = 0; i < st.counts.length; i++) {
        if (st.counts[i] > maxC) maxC = st.counts[i];
      }
      var top = maxC <= 8 ? 8 : maxC <= 20 ? 20 : maxC <= 40 ? 40 : Math.ceil(maxC / 50) * 50;
      var y = function (c) {
        return T + ph - (c / top) * ph;
      };
      var wallX = L + (H_OPT - H_LO) * bw;
      var o = [];
      o.push(
        '<svg class="ndb-viz ndb-proof-plot' +
          (st.live ? " live" : "") +
          '" viewBox="0 0 ' +
          W +
          " " +
          H +
          '" width="' +
          W +
          '" height="' +
          H +
          '" role="img" aria-label="Histogram of ' +
          st.n +
          " bounds on the worked example. " +
          st.below +
          ' fall below the optimum of 17.">'
      );
      o.push('<rect class="ndb-zone" x="' + L + '" y="' + T + '" width="' + r1(wallX - L) + '" height="' + ph + '"/>');
      [0.5, 1].forEach(function (f) {
        o.push('<line class="ndb-gridline" x1="' + r1(wallX) + '" x2="' + (W - R) + '" y1="' + r1(y(top * f)) + '" y2="' + r1(y(top * f)) + '"/>');
        o.push('<text class="ndb-tick" x="' + (W - R) + '" y="' + r1(y(top * f) - 5) + '" text-anchor="end">' + Math.round(top * f) + "</text>");
      });
      for (i = 0; i < nb; i++) {
        var c = st.counts[i];
        if (!c) continue;
        var h = Math.max(2, (c / top) * ph);
        var bx = x(H_LO + i) - barW / 2;
        var by = T + ph - h;
        var rr = Math.min(4, barW / 2, h);
        o.push(
          '<path class="ndb-bar-ours" style="--i:' +
            i +
            '" d="M' +
            r1(bx) +
            " " +
            r1(T + ph) +
            "V" +
            r1(by + rr) +
            "Q" +
            r1(bx) +
            " " +
            r1(by) +
            " " +
            r1(bx + rr) +
            " " +
            r1(by) +
            "H" +
            r1(bx + barW - rr) +
            "Q" +
            r1(bx + barW) +
            " " +
            r1(by) +
            " " +
            r1(bx + barW) +
            " " +
            r1(by + rr) +
            "V" +
            r1(T + ph) +
            'Z"/>'
        );
      }
      o.push('<line class="ndb-axis" x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '"/>');
      o.push('<line class="ndb-wall" x1="' + r1(wallX) + '" x2="' + r1(wallX) + '" y1="' + (T - 14) + '" y2="' + (T + ph + 5) + '"/>');
      o.push('<text class="ndb-strong" x="' + r1(wallX + 7) + '" y="' + (T - 6) + '">true optimum, 17</text>');
      if (wallX - L >= 62) {
        o.push(
          '<text class="ndb-lab" x="' +
            r1((L + wallX) / 2) +
            '" y="' +
            r1(T + ph / 2 - 4) +
            '" text-anchor="middle"><tspan x="' +
            r1((L + wallX) / 2) +
            '">no output</tspan><tspan x="' +
            r1((L + wallX) / 2) +
            '" dy="15">lands here</tspan></text>'
        );
      }
      [17, 20, 25, 30, 35, 40].forEach(function (v) {
        o.push('<text class="ndb-tick" x="' + r1(x(v)) + '" y="' + (T + ph + 18) + '" text-anchor="middle">' + v + "</text>");
      });
      o.push('<text class="ndb-tick" x="' + r1(x(H_HI)) + '" y="' + (T + ph + 18) + '" text-anchor="middle">' + H_HI + "+</text>");
      o.push('<text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end">value of the bound</text>');
      if (st.cur != null) {
        var cx = x(Math.max(H_LO, Math.min(H_HI, Math.round(st.cur))));
        o.push('<path class="ndb-cur" d="M' + r1(cx) + " " + (T + ph + 24) + 'l5 8h-10z"/>');
        o.push('<text class="ndb-strong" x="' + r1(Math.min(W - R - 92, cx + 9)) + '" y="' + (H - 6) + '">current m: ' + st.cur + "</text>");
      }
      o.push("</svg>");
      return o.join("");
    }

    function niceTicks(lo, hi, n) {
      var span = hi - lo;
      var raw = span / n;
      var mag = Math.pow(10, Math.floor(Math.log10(raw)));
      var e = raw / mag;
      var step = (e > 5 ? 10 : e > 2 ? 5 : e > 1 ? 2 : 1) * mag;
      var out = [];
      var v = Math.ceil(lo / step) * step;
      for (; v <= hi + 1e-9; v += step) out.push(Math.round(v / step) * step);
      return { ticks: out, step: step };
    }

    function conv(p, W) {
      W = Math.max(260, Math.round(W || 340));
      var H = 232;
      var L = 54;
      var R = 14;
      var T = 12;
      var B = 34;
      var pw = W - L - R;
      var ph = H - T - B;
      var n = p.zero.length - 1;
      var lo = Math.min(p.zero[n], p.neural[n]);
      var hi = p.zero[0];
      var pad = (hi - lo) * 0.06;
      lo -= pad;
      hi += pad;
      var x = function (t) {
        return L + (t / n) * pw;
      };
      var y = function (v) {
        return T + ((hi - v) / (hi - lo)) * ph;
      };
      var tk = niceTicks(lo, hi, 5);
      var dp = tk.step >= 1 ? 0 : tk.step >= 0.1 ? 1 : 2;
      var o = [];
      var path = function (a) {
        var s = "";
        var t;
        for (t = 0; t <= n; t++) s += (t ? "L" : "M") + r1(x(t)) + " " + r1(y(a[t]));
        return s;
      };
      o.push(
        '<svg class="ndb-viz" viewBox="0 0 ' +
          W +
          " " +
          H +
          '" width="' +
          W +
          '" height="' +
          H +
          '" role="img" aria-label="' +
          esc(p.name) +
          ": bound over 200 JGLP iterations. Zero initialization starts at " +
          p.zero[0].toFixed(2) +
          ", the warm start at " +
          p.neural[0].toFixed(2) +
          '.">'
      );
      tk.ticks.forEach(function (v) {
        o.push(
          '<line class="ndb-gridline" x1="' +
            L +
            '" x2="' +
            (W - R) +
            '" y1="' +
            r1(y(v)) +
            '" y2="' +
            r1(y(v)) +
            '"/><text class="ndb-tick" x="' +
            (L - 8) +
            '" y="' +
            r1(y(v) + 4) +
            '" text-anchor="end">' +
            (v < 0 ? MINUS : "") +
            thousands(Math.abs(v).toFixed(dp)) +
            "</text>"
        );
      });
      o.push('<line class="ndb-axis" x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '"/>');
      [0, 50, 100, 150, 200].forEach(function (t) {
        o.push(
          '<text class="ndb-tick" x="' +
            r1(x(t)) +
            '" y="' +
            (T + ph + 18) +
            '" text-anchor="' +
            (t === 0 ? "start" : t === 200 ? "end" : "middle") +
            '">' +
            t +
            "</text>"
        );
      });
      o.push('<path class="ndb-line ndb-ctx" d="' + path(p.zero) + '"/><path class="ndb-line ndb-ours" d="' + path(p.neural) + '"/>');
      o.push('<circle class="ndb-dot-ours" cx="' + r1(x(0)) + '" cy="' + r1(y(p.neural[0])) + '" r="5"/>');
      var k = 0;
      while (k < n && p.zero[k] > p.neural[0]) k++;
      var ly = y(p.neural[0]);
      var lx = x(Math.min(k + 9, 110));
      o.push('<line class="ndb-cross" x1="' + r1(x(0) + 8) + '" x2="' + r1(lx - 5) + '" y1="' + r1(ly) + '" y2="' + r1(ly) + '"/>');
      o.push('<text class="ndb-lab" x="' + r1(lx) + '" y="' + r1(ly + 4) + '">forward pass alone</text>');
      o.push(
        '<g class="ndb-hover" visibility="hidden"><line class="ndb-cross" y1="' +
          T +
          '" y2="' +
          (T + ph) +
          '"/><circle class="ndb-dot-ctx-fill" r="4.5"/><circle class="ndb-dot-ours" r="4.5"/></g>'
      );
      o.push(
        '<rect class="ndb-hit" x="' +
          L +
          '" y="' +
          T +
          '" width="' +
          pw +
          '" height="' +
          ph +
          '" data-l="' +
          L +
          '" data-pw="' +
          pw +
          '" data-t="' +
          T +
          '" data-ph="' +
          ph +
          '" data-lo="' +
          lo +
          '" data-hi="' +
          hi +
          '"/>'
      );
      o.push("</svg>");
      return o.join("");
    }

    function grouped(rows) {
      var out = [];
      var last = null;
      rows.forEach(function (r) {
        if (r.dup) return;
        if (r.fam !== last) {
          out.push({ head: FAM[r.fam] });
          last = r.fam;
        }
        out.push(r);
      });
      return out;
    }

    function rowLayout(list, W, narrow, T, B, side) {
      var y = T;
      var items = list.map(function (r) {
        var h = r.head ? (narrow ? 30 : 27) : narrow ? 44 : 27;
        var it = { r: r, top: y, h: h };
        y += h;
        return it;
      });
      return {
        items: items,
        H: y + B,
        L: narrow ? 8 : 128,
        R: narrow ? 8 : side,
        labelX: narrow ? 8 : 10,
        halo: narrow ? " ndb-halo" : "",
        text: function (it) {
          return narrow ? it.top + 17 : it.top + it.h / 2 + 4;
        },
        mark: function (it) {
          return narrow ? it.top + 31 : it.top + it.h / 2;
        },
      };
    }

    function rowOpen(o, it, W) {
      o.push(
        '<g class="ndb-row" data-k="' +
          esc(it.r.k) +
          '"><rect class="ndb-rowband" x="0" y="' +
          r1(it.top + 1) +
          '" width="' +
          W +
          '" height="' +
          (it.h - 2) +
          '" rx="6"/>'
      );
    }

    function rowClose(o, it, W) {
      o.push('<rect class="ndb-hit" x="0" y="' + it.top + '" width="' + W + '" height="' + it.h + '"/></g>');
    }

    var FOREST = [
      {
        dom: [-0.62, 0.62],
        ticks: [
          [-0.4771, "3" + TIMES],
          [-0.301, "2" + TIMES],
          [0, "equal"],
          [0.301, "2" + TIMES],
          [0.4771, "3" + TIMES],
        ],
        few: [
          [-0.301, "2" + TIMES],
          [0, "equal"],
          [0.301, "2" + TIMES],
        ],
      },
      {
        dom: [-0.36, 1.2],
        ticks: [
          [-0.301, "2" + TIMES],
          [0, "equal"],
          [0.301, "2" + TIMES],
          [0.699, "5" + TIMES],
          [1, "10" + TIMES],
        ],
        few: [
          [0, "equal"],
          [0.301, "2" + TIMES],
          [0.699, "5" + TIMES],
          [1, "10" + TIMES],
        ],
      },
      {
        dom: [-4.6, 3.1],
        ticks: [
          [-4, "10,000" + TIMES],
          [-3, "1,000" + TIMES],
          [-2, "100" + TIMES],
          [-1, "10" + TIMES],
          [0, "equal"],
          [1, "10" + TIMES],
          [2, "100" + TIMES],
          [3, "1,000" + TIMES],
        ],
        few: [
          [-4, "10\u2074" + TIMES],
          [-2, "100" + TIMES],
          [0, "equal"],
          [2, "100" + TIMES],
        ],
      },
    ];

    function forest(rows, ci, W) {
      W = Math.max(280, Math.round(W || 900));
      var narrow = W < 620;
      var cfg = FOREST[ci];
      var WW = narrow ? 0 : 76;
      var lay = rowLayout(grouped(rows), W, narrow, 34, 34, 118 + 76 + 8);
      var L = lay.L;
      var pw = W - L - lay.R;
      var H = lay.H;
      var o = [];
      var x = function (v) {
        return L + ((v - cfg.dom[0]) / (cfg.dom[1] - cfg.dom[0])) * pw;
      };
      var x0 = x(0);
      o.push(
        '<svg class="ndb-viz" viewBox="0 0 ' +
          W +
          " " +
          H +
          '" width="' +
          W +
          '" height="' +
          H +
          '" role="img" aria-label="Paired comparison of zero-initialized and warm-started JGLP per model. The table view below lists every value.">'
      );
      o.push(
        '<text x="' +
          r1(x0 - 10) +
          '" y="14" text-anchor="end">' +
          (x0 - L < 118 ? "zero init" : "zero init tighter") +
          '</text><text class="ndb-strong" x="' +
          r1(x0 + 10) +
          '" y="14">warm start tighter</text>'
      );
      if (!narrow) {
        o.push('<text x="' + (W - WW - 8) + '" y="14" text-anchor="end">median effect</text>');
        o.push('<text x="' + W + '" y="14" text-anchor="end">won or tied</text>');
      }
      (narrow ? cfg.few : cfg.ticks).forEach(function (t) {
        var tx = x(t[0]);
        o.push(
          '<line class="' +
            (t[0] === 0 ? "ndb-zero" : "ndb-gridline") +
            '" x1="' +
            r1(tx) +
            '" x2="' +
            r1(tx) +
            '" y1="22" y2="' +
            (H - 30) +
            '"/><text class="ndb-tick" x="' +
            r1(tx) +
            '" y="' +
            (H - 12) +
            '" text-anchor="middle">' +
            t[1] +
            "</text>"
        );
      });
      lay.items.forEach(function (it) {
        var r = it.r;
        var ty = lay.text(it);
        var cy = lay.mark(it);
        if (r.head) {
          o.push('<text class="ndb-strong" x="0" y="' + r1(it.top + it.h - 8) + '">' + esc(r.head) + "</text>");
          return;
        }
        var d = r.d[ci];
        var w = r.w[ci];
        var med = d[0];
        var lo = Math.max(cfg.dom[0], d[1]);
        var hi = Math.min(cfg.dom[1], d[2]);
        var sigf = d[3] === 1;
        var cls = !sigf || med === 0 ? "ndb-dot-ctx" : med > 0 ? "ndb-dot-ours" : "ndb-dot-ctx-fill";
        var stroke = sigf && med > 0 ? "ndb-ours" : "ndb-ctx";
        rowOpen(o, it, W);
        o.push('<text class="ndb-lab' + lay.halo + '" x="' + lay.labelX + '" y="' + r1(ty) + '">' + esc(r.name) + "</text>");
        o.push('<line class="ndb-whisk ' + stroke + '" x1="' + r1(x(lo)) + '" x2="' + r1(x(hi)) + '" y1="' + r1(cy) + '" y2="' + r1(cy) + '"/>');
        if (d[1] < cfg.dom[0]) {
          o.push(
            '<path class="ndb-whisk ' +
              stroke +
              '" fill="none" d="M' +
              r1(x(lo) + 6) +
              " " +
              r1(cy - 4) +
              "L" +
              r1(x(lo)) +
              " " +
              r1(cy) +
              "L" +
              r1(x(lo) + 6) +
              " " +
              r1(cy + 4) +
              '"/>'
          );
        }
        o.push('<circle class="' + cls + '" cx="' + r1(x(Math.max(cfg.dom[0], Math.min(cfg.dom[1], med)))) + '" cy="' + r1(cy) + '" r="5"/>');
        o.push(
          '<text class="' +
            (sigf && med > 0 ? "ndb-strong" : "ndb-lab") +
            " ndb-tick" +
            lay.halo +
            '" x="' +
            (W - WW - 8) +
            '" y="' +
            r1(ty) +
            '" text-anchor="end">' +
            factor(med) +
            "</text>"
        );
        if (WW) o.push('<text class="ndb-lab ndb-tick" x="' + W + '" y="' + r1(ty) + '" text-anchor="end">' + w[0] + "%</text>");
        rowClose(o, it, W);
      });
      o.push("</svg>");
      return o.join("");
    }

    function cmpe(rows, bi, W) {
      W = Math.max(280, Math.round(W || 900));
      var narrow = W < 620;
      var lay = rowLayout(grouped(rows), W, narrow, 24, 34, 132 + 8);
      var lo = Infinity;
      var hi = -Infinity;
      rows.forEach(function (r) {
        if (r.dup) return;
        [r.jglp, r.ws, r.tta].forEach(function (a) {
          var v = Math.log10(a[bi][0]);
          if (v < lo) lo = v;
          if (v > hi) hi = v;
        });
      });
      lo = Math.floor(lo - 0.15);
      hi = hi + 0.22;
      var L = lay.L;
      var pw = W - L - lay.R;
      var H = lay.H;
      var o = [];
      var e;
      var per = pw / (hi - lo);
      var step = per < 22 ? 3 : per < 44 ? 2 : 1;
      var x = function (v) {
        return L + ((Math.log10(v) - lo) / (hi - lo)) * pw;
      };
      o.push(
        '<svg class="ndb-viz" viewBox="0 0 ' +
          W +
          " " +
          H +
          '" width="' +
          W +
          '" height="' +
          H +
          '" role="img" aria-label="Mean dual gap per model for three ways of starting each inner solve. The table view below lists every value.">'
      );
      o.push('<text x="' + W + '" y="14" text-anchor="end">adapted network vs reuse</text>');
      for (e = lo; e <= Math.floor(hi); e += 1) {
        var tx = L + ((e - lo) / (hi - lo)) * pw;
        var lab = e >= -3 && e <= 3 ? (e >= 0 ? thousands(Math.pow(10, e)) : String(Math.pow(10, e).toFixed(-e))) : "10" + sup(e);
        o.push('<line class="ndb-gridline" x1="' + r1(tx) + '" x2="' + r1(tx) + '" y1="22" y2="' + (H - 30) + '"/>');
        if ((e - lo) % step === 0) {
          o.push('<text class="ndb-tick" x="' + r1(tx) + '" y="' + (H - 12) + '" text-anchor="middle">' + lab + "</text>");
        }
      }
      lay.items.forEach(function (it) {
        var r = it.r;
        var ty = lay.text(it);
        var cy = lay.mark(it);
        if (r.head) {
          o.push('<text class="ndb-strong" x="0" y="' + r1(it.top + it.h - 8) + '">' + esc(r.head) + "</text>");
          return;
        }
        var a = r.jglp[bi][0];
        var b = r.ws[bi][0];
        var c = r.tta[bi][0];
        var d = Math.log10(b / c);
        rowOpen(o, it, W);
        o.push('<text class="ndb-lab' + lay.halo + '" x="' + lay.labelX + '" y="' + r1(ty) + '">' + esc(r.name) + "</text>");
        o.push('<line class="ndb-axis" x1="' + r1(x(b)) + '" x2="' + r1(x(c)) + '" y1="' + r1(cy) + '" y2="' + r1(cy) + '" style="stroke-width:2"/>');
        o.push('<circle class="ndb-dot-ctx-fill" cx="' + r1(x(a)) + '" cy="' + r1(cy) + '" r="3.5"/>');
        o.push('<circle class="ndb-dot-ctx" cx="' + r1(x(b)) + '" cy="' + r1(cy) + '" r="5"/>');
        o.push('<circle class="ndb-dot-ours" cx="' + r1(x(c)) + '" cy="' + r1(cy) + '" r="5.5"/>');
        o.push(
          '<text class="' +
            (d > 0.3 ? "ndb-strong" : "ndb-lab") +
            " ndb-tick" +
            lay.halo +
            '" x="' +
            W +
            '" y="' +
            r1(ty) +
            '" text-anchor="end">' +
            factor(d) +
            "</text>"
        );
        rowClose(o, it, W);
      });
      o.push("</svg>");
      return o.join("");
    }

    return {
      hist: hist,
      conv: conv,
      forest: forest,
      cmpe: cmpe,
      gap: gap,
      factor: factor,
      signed: signed,
      FAM: FAM,
      H_LO: H_LO,
      H_HI: H_HI,
      esc: esc,
      thousands: thousands,
      MINUS: MINUS,
      TIMES: TIMES,
    };
  })();

  var NDBModel = (function () {
    var T = [
      [
        [2, 5],
        [1, 7],
      ],
      [
        [8, 1],
        [4, 6],
      ],
      [
        [3, 0],
        [2, 4],
      ],
    ];
    function tables(m) {
      var a = [m[0], m[1]];
      var b = [m[2], m[3]];
      var out = [
        [
          [0, 0],
          [0, 0],
        ],
        [
          [0, 0],
          [0, 0],
        ],
        [
          [0, 0],
          [0, 0],
        ],
      ];
      var i;
      var j;
      for (i = 0; i < 2; i++) {
        for (j = 0; j < 2; j++) {
          out[0][i][j] = T[0][i][j] - a[j];
          out[1][i][j] = T[1][i][j] + a[i] - b[j];
          out[2][i][j] = T[2][i][j] + b[i];
        }
      }
      return out;
    }
    function max2(t) {
      return Math.max(t[0][0], t[0][1], t[1][0], t[1][1]);
    }
    function evaluate(m) {
      var t = tables(m);
      var mx = [max2(t[0]), max2(t[1]), max2(t[2])];
      return { t: t, max: mx, D: mx[0] + mx[1] + mx[2] };
    }
    function score(t, x) {
      return t[0][x[0]][x[1]] + t[1][x[1]][x[2]] + t[2][x[2]][x[3]];
    }
    var MAP = (function () {
      var best = -Infinity;
      var arg = null;
      var k;
      for (k = 0; k < 16; k++) {
        var x = [(k >> 3) & 1, (k >> 2) & 1, (k >> 1) & 1, k & 1];
        var s = score(T, x);
        if (s > best) {
          best = s;
          arg = x;
        }
      }
      return { value: best, x: arg };
    })();
    function unchanged(t) {
      var n = 0;
      var k;
      for (k = 0; k < 16; k++) {
        var x = [(k >> 3) & 1, (k >> 2) & 1, (k >> 1) & 1, k & 1];
        if (Math.abs(score(t, x) - score(T, x)) < 1e-9) n++;
      }
      return n;
    }
    function rng(seed) {
      var s = seed >>> 0;
      return function () {
        s = (s + 0x6d2b79f5) >>> 0;
        var t = Math.imul(s ^ (s >>> 15), 1 | s);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    var RANGE = 6;
    var SEED = 30709;
    var FIRST = 300;
    var LO = 11;
    var HI = 44;
    function draw(rand) {
      var m = [0, 0, 0, 0];
      var i;
      for (i = 0; i < 4; i++) m[i] = Math.floor(rand() * (2 * RANGE + 1)) - RANGE;
      return m;
    }
    function fresh() {
      var counts = [];
      var i;
      for (i = LO; i <= HI; i++) counts.push(0);
      return { counts: counts, n: 0, below: 0, exact: 0, cur: null, live: false };
    }
    function record(st, D) {
      st.n++;
      if (D < MAP.value - 1e-9) st.below++;
      if (Math.abs(D - MAP.value) < 1e-9) st.exact++;
      st.counts[Math.max(LO, Math.min(HI, Math.round(D))) - LO]++;
    }
    function initial() {
      var st = fresh();
      var rand = rng(SEED);
      var i;
      for (i = 0; i < FIRST; i++) record(st, evaluate(draw(rand)).D);
      st.cur = evaluate([0, 0, 0, 0]).D;
      return { st: st, rand: rand };
    }
    return {
      T: T,
      MAP: MAP,
      PAPER_M: [-3, -2, -2, -3],
      RANGE: RANGE,
      tables: tables,
      evaluate: evaluate,
      score: score,
      unchanged: unchanged,
      rng: rng,
      draw: draw,
      fresh: fresh,
      record: record,
      initial: initial,
    };
  })();

  function initNeuralDualBounds() {
    var rootPage = document.querySelector(".ndb-page");
    var dataEl = document.getElementById("ndb-data");
    if (!rootPage || !dataEl) return;

    var V = NDBViz;
    var M = NDBModel;
    var $ = function (s, parent) {
      return (parent || rootPage).querySelector(s);
    };
    var $$ = function (s, parent) {
      return Array.prototype.slice.call((parent || rootPage).querySelectorAll(s));
    };
    var DATA = JSON.parse(dataEl.textContent);
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var txt = function (el, s) {
      if (el) el.textContent = s;
    };
    var el = function (tag, cls, s) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (s != null) n.textContent = s;
      return n;
    };

    function tipFor(plot) {
      var t = plot._tip;
      if (!t) {
        t = plot._tip = el("div", "ndb-tip");
        t.setAttribute("role", "status");
        t.hidden = true;
        plot.appendChild(t);
      }
      return t;
    }
    function tipRow(tip, key, label, value) {
      var r = el("div", "ndb-tr");
      var a = el("span");
      var k = el("i");
      if (key) {
        k.style.color = key;
        a.appendChild(k);
      }
      a.appendChild(document.createTextNode(label));
      r.appendChild(a);
      r.appendChild(el("strong", "", value));
      tip.appendChild(r);
    }
    function placeTip(plot, tip, clientX, clientY) {
      var b = plot.getBoundingClientRect();
      tip.hidden = false;
      var w = tip.offsetWidth;
      var h = tip.offsetHeight;
      var x = clientX - b.left + 14;
      var y = clientY - b.top - h - 12;
      if (x + w > b.width) x = clientX - b.left - w - 14;
      if (x < 0) x = 0;
      if (y < -8) y = clientY - b.top + 18;
      tip.style.transform = "translate(" + Math.round(x) + "px," + Math.round(y) + "px)";
    }
    var css = function (name) {
      return getComputedStyle(rootPage).getPropertyValue(name).trim();
    };

    var st = M.initial().st;
    var m = [0, 0, 0, 0];
    var rand = function () {
      return Math.random();
    };
    var histBox = $("#ndb-proof-plot");
    function drawHist() {
      if (histBox) histBox.innerHTML = V.hist(st, histBox.clientWidth || 440);
    }
    function readouts() {
      txt($("#ndb-pf-n"), V.thousands(st.n));
      txt($("#ndb-pf-bad"), String(st.below));
      txt($("#ndb-pf-exact"), V.thousands(st.exact));
    }
    var TOUCH = [
      [
        [0, "j", 0, -1],
        [1, "i", 0, 1],
      ],
      [
        [0, "j", 1, -1],
        [1, "i", 1, 1],
      ],
      [
        [1, "j", 0, -1],
        [2, "i", 0, 1],
      ],
      [
        [1, "j", 1, -1],
        [2, "i", 1, 1],
      ],
    ];
    var fmt = function (v) {
      return (v < 0 ? V.MINUS : "") + Math.abs(v);
    };
    function renderLab() {
      var r = M.evaluate(m);
      var c;
      var i;
      var j;
      for (c = 0; c < 3; c++) {
        for (i = 0; i < 2; i++) {
          for (j = 0; j < 2; j++) {
            var cell = $('[data-c="' + c + '"][data-i="' + i + '"][data-j="' + j + '"]');
            if (!cell) continue;
            txt($(".ndb-v", cell), fmt(r.t[c][i][j]));
            cell.classList.toggle("max", r.t[c][i][j] === r.max[c]);
          }
        }
      }
      for (c = 0; c < 3; c++) txt($("#ndb-cl-max-" + c), fmt(r.max[c]));
      $$("input[data-m]").forEach(function (inp) {
        var k = +inp.dataset.m;
        if (+inp.value !== m[k]) inp.value = m[k];
        txt($('output[data-mo="' + k + '"]'), fmt(m[k]));
        inp.setAttribute("aria-valuetext", String(m[k]));
      });
      var x = M.MAP.x;
      var o = [r.t[0][x[0]][x[1]], r.t[1][x[1]][x[2]], r.t[2][x[2]][x[3]]];
      var gapv = r.D - M.MAP.value;
      txt($("#ndb-v-sum"), fmt(r.max[0]) + " + " + fmt(r.max[1]) + " + " + fmt(r.max[2]) + " = " + fmt(r.D));
      txt($("#ndb-v-state"), gapv === 0 ? "exact" : "gap of " + gapv);
      txt(
        $("#ndb-v-opt"),
        o
          .map(function (v) {
            return v < 0 ? "(" + fmt(v) + ")" : fmt(v);
          })
          .join(" + ") +
          " = " +
          fmt(o[0] + o[1] + o[2])
      );
      txt($("#ndb-v-inv"), M.unchanged(r.t) + " of 16");
      st.cur = r.D;
      return r;
    }
    function setM(next, countIt) {
      m = next.slice();
      var r = renderLab();
      if (countIt) M.record(st, r.D);
      st.live = true;
      drawHist();
      readouts();
    }
    $$("input[data-m]").forEach(function (inp) {
      var k = +inp.dataset.m;
      inp.addEventListener("input", function () {
        var next = m.slice();
        next[k] = +inp.value;
        setM(next, false);
      });
      var active = false;
      var mark = function (on) {
        active = on;
        TOUCH[k].forEach(function (t) {
          $$('[data-c="' + t[0] + '"]').forEach(function (cell) {
            if (+cell.dataset[t[1]] !== t[2]) return;
            cell.classList.toggle("touch", on);
            var d = t[3] * m[k];
            txt($(".ndb-d", cell), on ? (d < 0 ? V.MINUS : "+") + Math.abs(d) : "");
          });
        });
      };
      inp.addEventListener("input", function () {
        if (active) mark(true);
      });
      inp.addEventListener("focus", function () {
        mark(true);
      });
      inp.addEventListener("blur", function () {
        mark(false);
      });
      inp.addEventListener("pointerenter", function () {
        mark(true);
      });
      inp.addEventListener("pointerleave", function () {
        if (document.activeElement !== inp) mark(false);
      });
    });

    var on = function (sel, fn) {
      var b = $(sel);
      if (b) b.addEventListener("click", fn);
    };
    on("#ndb-pf-one", function () {
      setM(M.draw(rand), true);
    });
    on("#ndb-lab-scramble", function () {
      setM(M.draw(rand), true);
    });
    on("#ndb-lab-zero", function () {
      setM([0, 0, 0, 0], false);
    });
    on("#ndb-lab-paper", function () {
      setM(M.PAPER_M, true);
    });
    on("#ndb-pf-many", function () {
      var btn = this;
      var left = 500;
      var last = m;
      var step = function () {
        var k = calm ? left : Math.min(left, 25);
        var i;
        for (i = 0; i < k; i++) {
          last = M.draw(rand);
          M.record(st, M.evaluate(last).D);
        }
        left -= k;
        st.live = true;
        drawHist();
        readouts();
        if (left > 0) requestAnimationFrame(step);
        else {
          btn.disabled = false;
          setM(last, false);
        }
      };
      btn.disabled = true;
      step();
    });
    renderLab();
    drawHist();
    readouts();

    function convHover(plot, p) {
      var svg = $("svg", plot);
      var hit = $(".ndb-hit", svg);
      var g = $(".ndb-hover", svg);
      if (!hit) return;
      var L = +hit.dataset.l;
      var pw = +hit.dataset.pw;
      var T = +hit.dataset.t;
      var ph = +hit.dataset.ph;
      var lo = +hit.dataset.lo;
      var hi = +hit.dataset.hi;
      var y = function (v) {
        return T + ((hi - v) / (hi - lo)) * ph;
      };
      var dp = Math.abs(p.zero[0]) > 1000 ? 1 : 2;
      var f = function (v) {
        return (v < 0 ? V.MINUS : "") + V.thousands(Math.abs(v).toFixed(dp));
      };
      var show = function (t, cx, cy) {
        t = Math.max(0, Math.min(200, t));
        var X = L + (t / 200) * pw;
        var line = $("line", g);
        var dots = $$("circle", g);
        line.setAttribute("x1", X);
        line.setAttribute("x2", X);
        dots[0].setAttribute("cx", X);
        dots[0].setAttribute("cy", y(p.zero[t]));
        dots[1].setAttribute("cx", X);
        dots[1].setAttribute("cy", y(p.neural[t]));
        g.setAttribute("visibility", "visible");
        var tip = tipFor(plot);
        tip.textContent = "";
        tip.appendChild(el("b", "", "Iteration " + t));
        tipRow(tip, css("--ndb-s-ctx"), "zero init", f(p.zero[t]));
        tipRow(tip, css("--ndb-s-ours"), "warm start", f(p.neural[t]));
        var k = -1;
        var i;
        for (i = 0; i <= 200; i++) {
          if (p.zero[i] <= p.neural[t] + 1e-9) {
            k = i;
            break;
          }
        }
        tip.appendChild(
          el(
            "div",
            "ndb-tn",
            k < 0
              ? "Zero init does not reach this level within 200 iterations."
              : k <= t
                ? "Zero init is at or below this level here."
                : "Zero init reaches this level at iteration " + k + "."
          )
        );
        placeTip(plot, tip, cx, cy);
      };
      var move = function (e) {
        var b = hit.getBoundingClientRect();
        show(Math.round(((e.clientX - b.left) / b.width) * 200), e.clientX, e.clientY);
      };
      var hide = function () {
        g.setAttribute("visibility", "hidden");
        if (plot._tip) plot._tip.hidden = true;
      };
      hit.addEventListener("pointermove", move);
      hit.addEventListener("pointerdown", move);
      hit.addEventListener("pointerleave", hide);
      svg.setAttribute("tabindex", "0");
      svg._t = svg._t == null ? 10 : svg._t;
      svg.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        svg._t = Math.max(0, Math.min(200, svg._t + d * (e.shiftKey ? 10 : 1)));
        var b = hit.getBoundingClientRect();
        show(svg._t, b.left + (svg._t / 200) * b.width, b.top + 30);
      });
      svg.addEventListener("blur", hide);
    }

    function rowHover(plot, fill) {
      $$(".ndb-row", plot).forEach(function (row) {
        var hit = $(".ndb-hit", row);
        var show = function (e) {
          $$(".ndb-row.on", plot).forEach(function (r) {
            r.classList.remove("on");
          });
          row.classList.add("on");
          var tip = tipFor(plot);
          tip.textContent = "";
          fill(tip, row.dataset.k);
          placeTip(plot, tip, e.clientX, e.clientY);
        };
        hit.addEventListener("pointermove", show);
        hit.addEventListener("pointerdown", show);
        hit.addEventListener("pointerleave", function () {
          row.classList.remove("on");
          if (plot._tip) plot._tip.hidden = true;
        });
      });
    }

    var byKey = function (rows, k) {
      for (var i = 0; i < rows.length; i++) if (rows[i].k === k) return rows[i];
      return null;
    };
    var sel = { forest: 1, cmpe: 0 };

    function forestTip(tip, k) {
      var r = byKey(DATA.map, k);
      if (!r) return;
      var ci = sel.forest;
      var d = r.d[ci];
      var w = r.w[ci];
      tip.appendChild(el("b", "", r.name + ", iteration " + DATA.iters[ci]));
      tipRow(tip, null, "median effect", V.factor(d[0]));
      tipRow(tip, null, "median log\u2081\u2080 ratio", V.signed(d[0], 3));
      tipRow(tip, null, "95% interval", V.signed(d[1], 3) + " to " + V.signed(d[2], 3));
      tipRow(tip, null, "seeds won or tied", w[0] + "% of " + r.n);
      tipRow(tip, css("--ndb-s-ctx"), "mean gap, zero init", V.gap(r.J[ci][0]));
      tipRow(tip, css("--ndb-s-ours"), "mean gap, warm start", V.gap(r.N[ci][0]));
      tip.appendChild(el("div", "ndb-tn", d[3] ? "Significant at 0.05 after Holm correction." : "Not significant after Holm correction."));
    }

    function cmpeTip(tip, k) {
      var r = byKey(DATA.cmpe, k);
      if (!r) return;
      var bi = sel.cmpe;
      var p = r.p[bi];
      var pm = function (a) {
        return V.gap(a[bi][0]) + " \u00b1 " + V.gap(a[bi][1]);
      };
      tip.appendChild(el("b", "", r.name + ", " + DATA.cmpeIters[bi] + " inner iterations"));
      tipRow(tip, css("--ndb-s-ours"), "NN+TTA", pm(r.tta));
      tipRow(tip, css("--ndb-s-ctx"), "JGLP+WS", pm(r.ws));
      tipRow(tip, css("--ndb-s-ctx"), "frozen NN", pm(r.nn));
      tipRow(tip, css("--ndb-s-ctx"), "zero init", pm(r.jglp));
      tip.appendChild(
        el(
          "div",
          "ndb-tn",
          "Paired per seed, NN+TTA " +
            (V.factor(p[0]) === "no difference" ? "shows no difference from" : "is " + V.factor(p[0]) + " than") +
            " JGLP+WS at the median" +
            (p[3] ? ", significant after Holm correction." : ", not significant.")
        )
      );
    }

    var charts = [];
    $$(".ndb-plot[data-chart]").forEach(function (plot) {
      var kind = plot.dataset.chart;
      var width = 0;
      var render = function (force) {
        var w = plot.clientWidth;
        if (!w || (!force && Math.abs(w - width) < 4)) return;
        width = w;
        var keep = plot._tip;
        if (keep) keep.remove();
        if (kind === "conv") {
          var p = DATA.fig1[+plot.dataset.i];
          plot.innerHTML = V.conv(p, w);
          convHover(plot, p);
        } else if (kind === "forest") {
          plot.innerHTML = V.forest(DATA.map, sel.forest, w);
          rowHover(plot, forestTip);
        } else if (kind === "cmpe") {
          plot.innerHTML = V.cmpe(DATA.cmpe, sel.cmpe, w);
          rowHover(plot, cmpeTip);
        }
        if (keep) {
          keep.hidden = true;
          plot.appendChild(keep);
        }
      };
      charts.push({ kind: kind, render: render });
      render(true);
    });

    $$("[data-seg]").forEach(function (group) {
      var kind = group.dataset.seg;
      $$("button", group).forEach(function (b) {
        b.addEventListener("click", function () {
          sel[kind] = +b.dataset.v;
          $$("button", group).forEach(function (o) {
            o.setAttribute("aria-pressed", o === b ? "true" : "false");
          });
          txt($("#ndb-" + kind + "-title"), b.dataset.title);
          txt($("#ndb-" + kind + "-note"), b.dataset.note);
          charts.forEach(function (c) {
            if (c.kind === kind) c.render(true);
          });
        });
      });
    });

    var redraw = function () {
      drawHist();
      charts.forEach(function (c) {
        c.render(false);
      });
    };
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () {
        requestAnimationFrame(redraw);
      });
      ro.observe(rootPage);
    } else {
      window.addEventListener("resize", redraw);
    }

    $$("[data-copy-from]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = document.getElementById(btn.dataset.copyFrom);
        if (!target) return;
        var text = target.textContent;
        var label = btn.dataset.label || (btn.dataset.label = btn.textContent);
        var done = function (ok) {
          btn.textContent = ok ? "Copied" : "Press Ctrl+C to copy";
          clearTimeout(btn._t);
          btn._t = setTimeout(function () {
            btn.textContent = label;
          }, 1800);
        };
        var legacy = function () {
          var ta = document.createElement("textarea");
          var ok = false;
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
          document.body.appendChild(ta);
          try {
            ta.select();
            ok = document.execCommand("copy");
          } catch (e) {
            ok = false;
          }
          ta.remove();
          if (!ok) {
            try {
              var r = document.createRange();
              r.selectNodeContents(target);
              var s = window.getSelection();
              s.removeAllRanges();
              s.addRange(r);
            } catch (e2) {
              /* selection unavailable */
            }
          }
          done(ok);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            done(true);
          }, legacy);
        } else {
          legacy();
        }
      });
    });

    var links = $$(".ndb-subbar-nav a");
    var targets = links.map(function (a) {
      var href = a.getAttribute("href");
      return href && href.charAt(0) === "#" ? document.getElementById(href.slice(1)) : null;
    });
    if (window.IntersectionObserver && targets.length && targets.every(Boolean)) {
      var seen = {};
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (e) {
            seen[e.target.id] = e.isIntersecting;
          });
          var cur = null;
          targets.forEach(function (t) {
            if (seen[t.id] && !cur) cur = t.id;
          });
          links.forEach(function (a) {
            if (cur && a.getAttribute("href") === "#" + cur) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        },
        { rootMargin: "-20% 0px -65% 0px" }
      );
      targets.forEach(function (t) {
        io.observe(t);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNeuralDualBounds);
  } else {
    initNeuralDualBounds();
  }
})();
