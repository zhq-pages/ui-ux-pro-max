/* ============================================================
 * charts.js — 图表选型页：25 类数据场景 → SVG 示意图 + 选型要点
 * ============================================================ */
(function () {
  "use strict";

  var ALL = (window.CHART_TYPES || []).map(function (c) {
    var zh = (window.CHART_ZH || {})[c.no];
    if (!zh) return c;
    return Object.assign({}, c, zh, { bestEn: c.best });
  });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function riskOf(c) {
    var m = /risk\s*:\s*(\w+)/i.exec(String(c || ""));
    return m ? m[1].toLowerCase() : "unknown";
  }
  function riskLabel(r) {
    return { low: "低风险", medium: "中风险", high: "高风险", conditional: "条件性", unknown: "未标注" }[r] || r;
  }

  /* ---------- SVG 示意图绘制器 ---------- */
  var C1 = "#22c55e", C2 = "#38bdf8", C3 = "#818cf8", CW = "rgba(226,232,240,.85)";
  var CG = "rgba(148,163,184,.35)", CF = "rgba(148,163,184,.18)";

  function lineSVG(area) {
    var pts = "10,72 44,50 78,58 112,32 146,40 180,18 210,28";
    var fill = pts + " 210,92 10,92";
    return (area
      ? '<polygon points="' + fill + '" fill="' + C1 + '" opacity=".18"/>' : "") +
      '<polyline points="' + pts + '" fill="none" stroke="' + C1 + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
      pts.split(" ").map(function (p) {
        var xy = p.split(",");
        return '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="3" fill="' + C1 + '"/>';
      }).join("");
  }
  function barSVG() {
    var hs = [34, 58, 22, 70, 46];
    return hs.map(function (h, i) {
      var x = 18 + i * 42;
      return '<rect x="' + x + '" y="' + (92 - h) + '" width="26" height="' + h + '" rx="3" fill="' + (i === 3 ? C1 : C2) + '" opacity="' + (i === 3 ? 1 : .75) + '"/>';
    }).join("") + '<line x1="10" y1="92.5" x2="230" y2="92.5" stroke="' + CG + '"/>';
  }
  function pieSVG(donut) {
    var cx = 60, cy = 55, r = 38;
    function arc(a0, a1, fill) {
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var large = a1 - a0 > Math.PI ? 1 : 0;
      return '<path d="M' + cx + "," + cy + " L" + x0 + "," + y0 + " A" + r + "," + r + " 0 " + large + " 1 " + x1 + "," + y1 + ' Z" fill="' + fill + '"/>';
    }
    var svg = arc(-Math.PI / 2, Math.PI * 0.28, C1) + arc(Math.PI * 0.28, Math.PI * 0.85, C2) +
      arc(Math.PI * 0.28 + Math.PI * 0.22 - Math.PI * 2 + Math.PI * 2, Math.PI * 1.5, C3);
    if (donut) svg = '<g transform="translate(60,55) scale(.62) translate(-60,-55)">' + svg + "</g>";
    return svg + '<rect x="118" y="26" width="10" height="10" rx="2" fill="' + C1 + '"/><rect x="118" y="48" width="10" height="10" rx="2" fill="' + C2 + '"/><rect x="118" y="70" width="10" height="10" rx="2" fill="' + C3 + '"/>';
  }
  function scatterSVG() {
    var pts = [[26, 70], [48, 55], [66, 62], [84, 40], [104, 48], [122, 30], [142, 38], [162, 22], [178, 34], [196, 18]];
    return pts.map(function (p, i) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 6 : 4) + '" fill="' + (i % 2 ? C2 : C1) + '" opacity=".85"/>';
    }).join("") + '<line x1="12" y1="88" x2="220" y2="88" stroke="' + CG + '"/><line x1="12" y1="88" x2="12" y2="12" stroke="' + CG + '"/>';
  }
  function heatSVG() {
    var lv = ["rgba(34,197,94,.25)", "rgba(34,197,94,.5)", "rgba(34,197,94,.75)", "#22c55e"];
    var out = "";
    for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) {
      out += '<rect x="' + (16 + c * 30) + '" y="' + (20 + r * 26) + '" width="24" height="20" rx="3" fill="' + lv[(r * 2 + c) % 4] + '"/>';
    }
    return out;
  }
  function funnelSVG() {
    var ws = [150, 116, 84, 54];
    return ws.map(function (w, i) {
      var y = 14 + i * 23;
      return '<rect x="' + (120 - w / 2) + '" y="' + y + '" width="' + w + '" height="17" rx="3" fill="' + [C1, C2, C3, CF][i] + '" opacity="' + (1 - i * 0.12) + '"/>';
    }).join("");
  }
  function gaugeSVG() {
    return '<path d="M35 78 A52 52 0 0 1 205 78" fill="none" stroke="' + CF + '" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M35 78 A70 70 0 0 1 150 24" fill="none" stroke="' + C1 + '" stroke-width="14" stroke-linecap="round"/>' +
      '<text x="120" y="72" text-anchor="middle" fill="' + CW + '" font-size="20" font-weight="800" font-family="monospace">72%</text>';
  }
  function treemapSVG() {
    return '<rect x="14" y="16" width="120" height="76" rx="4" fill="' + C1 + '" opacity=".9"/>' +
      '<rect x="140" y="16" width="90" height="44" rx="4" fill="' + C2 + '" opacity=".85"/>' +
      '<rect x="140" y="66" width="90" height="26" rx="4" fill="' + C3 + '" opacity=".8"/>' +
      '<rect x="14" y="98" width="216" height="0" fill="none"/>';
  }
  function stackedSVG() {
    var segs = [[C1, 24], [C2, 16], [C3, 10]];
    return [40, 64, 30, 74, 52].map(function (total, i) {
      var y = 92, out = "";
      segs2(total).forEach(function (h, j) {
        y -= h;
        out += '<rect x="' + (20 + i * 42) + '" y="' + y + '" width="26" height="' + h + '" fill="' + segs[j] + '" rx="2"/>';
      });
      return out;
    }).join("");
    function segs2(t) { return [t * 0.45, t * 0.32, t * 0.23]; }
  }
  function radarSVG() {
    var cx = 70, cy = 52, r = 36, n = 5;
    function pt(i, rr) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return (cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1);
    }
    var poly = [0.9, 0.55, 0.75, 0.4, 0.65].map(function (v, i) { return pt(i, r * v); }).join(" ");
    var ring = [0.33, 0.66, 1].map(function (f) {
      return '<polygon points="' + [0, 1, 2, 3, 4].map(function (i) { return pt(i, r * f); }).join(" ") + '" fill="none" stroke="' + CG + '"/>';
    }).join("");
    return ring + '<polygon points="' + poly + '" fill="' + C1 + '" opacity=".3" stroke="' + C1 + '" stroke-width="2"/>';
  }
  function waffleSVG() {
    var out = "";
    for (var r = 0; r < 5; r++) for (var c = 0; c < 10; c++) {
      var n = r * 10 + c;
      out += '<rect x="' + (24 + c * 19) + '" y="' + (18 + r * 17) + '" width="13" height="11" rx="2" fill="' + (n < 38 ? C1 : CF) + '"/>';
    }
    return out;
  }
  function kpiSVG() {
    return '<text x="120" y="58" text-anchor="middle" fill="' + CW + '" font-size="34" font-weight="900" font-family="monospace">48.2k</text>' +
      '<text x="120" y="80" text-anchor="middle" fill="' + C1 + '" font-size="12" font-weight="700" font-family="monospace">▲ +12.4%</text>';
  }
  function tableSVG() {
    var rows = [24, 44, 64, 84];
    return '<rect x="16" y="14" width="208" height="80" rx="4" fill="none" stroke="' + CG + '"/>' +
      '<line x1="16" y1="34" x2="224" y2="34" stroke="' + CG + '"/>' +
      rows.map(function (y, i) {
        return '<line x1="24" y1="' + y + '" x2="' + (60 + i * 22) + '" y2="' + y + '" stroke="' + CG + '" stroke-width="4" stroke-linecap="round"/>' +
          '<rect x="' + (150 + (i % 2) * 18) + '" y="' + (y - 6) + '" width="40" height="12" rx="6" fill="' + (i % 2 ? CF : "rgba(34,197,94,.4)") + '"/>';
      }).join("");
  }
  function waterfallSVG() {
    var bars = [[30, 40, 30], [60, 22, 38], [90, 52, 20], [120, 30, 42], [150, 16, 56]];
    return bars.map(function (b) {
      return '<rect x="' + b[0] + '" y="' + b[1] + '" width="24" height="' + b[2] + '" fill="' + (b[1] > 40 ? C2 : C1) + '" opacity=".85"/>';
    }).join("") + '<line x1="20" y1="72" x2="220" y2="72" stroke="' + CG + '"/>';
  }
  function ganttSVG() {
    var bars = [[26, 60, C1], [70, 84, C2], [96, 40, C3], [140, 70, C1]];
    return bars.map(function (b, i) {
      return '<rect x="' + b[0] + '" y="' + (18 + i * 20) + '" width="' + b[1] + '" height="12" rx="6" fill="' + b[2] + '" opacity=".9"/>';
    }).join("") + [22, 42, 62, 82].map(function (y) {
      return '<line x1="18" y1="' + y + '" x2="224" y2="' + y + '" stroke="' + CF + '"/>';
    }).join("");
  }
  function bubbleSVG() {
    return [[50, 60, 16, C1], [95, 42, 22, C2], [140, 66, 12, C3], [180, 36, 17, C1], [115, 78, 9, C2]]
      .map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + p[3] + '" opacity=".75"/>'; }).join("");
  }
  function candleSVG() {
    var d = [[30, 40, 58, 34, 64], [62, 34, 50, 28, 56], [94, 50, 66, 44, 72], [126, 46, 38, 40, 52], [158, 38, 52, 32, 58], [190, 52, 60, 46, 66]];
    return d.map(function (k) {
      var up = k[2] < k[3];
      var col = up ? C1 : "#f87171";
      return '<line x1="' + (k[0] + 8) + '" y1="' + k[3] + '" x2="' + (k[0] + 8) + '" y2="' + k[4] + '" stroke="' + col + '"/>' +
        '<rect x="' + k[0] + '" y="' + Math.min(k[1], k[2]) + '" width="16" height="' + Math.abs(k[2] - k[1] || 4) + '" fill="' + col + '"/>';
    }).join("");
  }
  function progressSVG() {
    return [78, 46, 90].map(function (v, i) {
      return '<text x="14" y="' + (26 + i * 28) + '" fill="' + CG + '" font-size="9" font-family="monospace">Q' + (i + 1) + "</text>" +
        '<rect x="40" y="' + (18 + i * 28) + '" width="160" height="12" rx="6" fill="' + CF + '"/>' +
        '<rect x="40" y="' + (18 + i * 28) + '" width="' + (160 * v / 100) + '" height="12" rx="6" fill="' + [C1, C2, C3][i] + '"/>';
    }).join("");
  }
  function mixSVG() {
    var hs = [30, 48, 22, 58, 40];
    var bars = hs.map(function (h, i) {
      return '<rect x="' + (20 + i * 40) + '" y="' + (90 - h) + '" width="22" height="' + h + '" rx="3" fill="' + C2 + '" opacity=".6"/>';
    }).join("");
    return bars + '<polyline points="30,66 70,52 110,58 150,34 190,42" fill="none" stroke="' + C1 + '" stroke-width="2.5"/>';
  }

  function chartSVG(best) {
    var b = String(best || "").toLowerCase();
    var inner;
    if (b.indexOf("line") >= 0 && b.indexOf("time") < 0 && b.indexOf("timeline") >= 0) inner = ganttSVG();
    else if (b.indexOf("area") >= 0) inner = lineSVG(true);
    else if (b.indexOf("line") >= 0) inner = lineSVG(false);
    else if (b.indexOf("donut") >= 0 || b.indexOf("doughnut") >= 0) inner = pieSVG(true);
    else if (b.indexOf("pie") >= 0) inner = pieSVG(false);
    else if (b.indexOf("gauge") >= 0 || b.indexOf("speed") >= 0 || b.indexOf("radial") >= 0) inner = gaugeSVG();
    else if (b.indexOf("scatter") >= 0 || b.indexOf("dot") >= 0) inner = scatterSVG();
    else if (b.indexOf("heat") >= 0 || b.indexOf("calendar") >= 0) inner = heatSVG();
    else if (b.indexOf("funnel") >= 0) inner = funnelSVG();
    else if (b.indexOf("tree") >= 0) inner = treemapSVG();
    else if (b.indexOf("stack") >= 0) inner = stackedSVG();
    else if (b.indexOf("radar") >= 0 || b.indexOf("spider") >= 0) inner = radarSVG();
    else if (b.indexOf("waffle") >= 0) inner = waffleSVG();
    else if (b.indexOf("kpi") >= 0 || b.indexOf("stat") >= 0 || b.indexOf("big number") >= 0 || b.indexOf("number card") >= 0) inner = kpiSVG();
    else if (b.indexOf("table") >= 0) inner = tableSVG();
    else if (b.indexOf("waterfall") >= 0) inner = waterfallSVG();
    else if (b.indexOf("gantt") >= 0 || b.indexOf("timeline") >= 0) inner = ganttSVG();
    else if (b.indexOf("bubble") >= 0) inner = bubbleSVG();
    else if (b.indexOf("candle") >= 0 || b.indexOf("ohlc") >= 0) inner = candleSVG();
    else if (b.indexOf("progress") >= 0 || b.indexOf("bullet") >= 0) inner = progressSVG();
    else if (b.indexOf("bar") >= 0 || b.indexOf("column") >= 0 || b.indexOf("histogram") >= 0 || b.indexOf("pareto") >= 0) inner = barSVG();
    else inner = mixSVG();
    return '<svg class="chart-svg" viewBox="0 0 240 104" role="img" aria-hidden="true">' + inner + "</svg>";
  }

  /* ---------- DOM ---------- */
  var grid = document.getElementById("grid");
  var riskChips = document.getElementById("riskChips");
  var countLabel = document.getElementById("countLabel");
  var emptyTip = document.getElementById("emptyTip");
  var searchInput = document.getElementById("searchInput");
  var heroMeta = document.getElementById("heroMeta");

  var state = { risk: "all", q: "" };

  /* ---------- 统计 ---------- */
  (function buildHeroMeta() {
    var counts = { low: 0, medium: 0, high: 0, conditional: 0, unknown: 0 };
    ALL.forEach(function (c) { counts[riskOf(c.risk)]++; });
    var parts = [["low", "低风险"], ["medium", "中风险"], ["high", "高风险"], ["conditional", "条件性"]]
      .filter(function (p) { return counts[p[0]]; })
      .map(function (p) { return "<span>" + p[1] + " <b>" + counts[p[0]] + "</b></span>"; });
    document.getElementById("heroMeta").innerHTML = parts.join("");
  })();

  function buildChips() {
    var opts = [["all", "全部风险"], ["low", "低风险"], ["medium", "中风险"], ["high", "高风险"]];
    riskChips.innerHTML = opts.map(function (p) {
      return '<button class="chip' + (state.risk === p[0] ? " on" : "") +
        '" role="tab" aria-selected="' + (state.risk === p[0]) +
        '" data-risk="' + p[0] + '">' + p[1] + "</button>";
    }).join("");
  }

  function applyFilter() {
    var q = state.q.trim().toLowerCase();
    var filtered = ALL.filter(function (c) {
      if (state.risk !== "all" && riskOf(c.risk) !== state.risk) return false;
      if (q) {
        var hay = (c.dataType + " " + c.keywords + " " + c.best + " " + c.secondary +
          " " + c.use + " " + c.libs).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    renderGrid(filtered);
    countLabel.textContent = "共 " + filtered.length + " / " + ALL.length + " 类";
  }

  function pillRow(title, text, cls) {
    if (!text) return "";
    return '<p class="chart-line"><b class="' + cls + '">' + title + "</b>" + esc(text) + "</p>";
  }

  function cardHTML(c) {
    var risk = riskOf(c.risk);
    var libs = String(c.libs || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
    return (
      '<article class="style-card chart-card">' +
      '<div class="chart-visual">' + chartSVG(c.bestEn || c.best) +
      '<span class="risk-badge risk-' + risk + '">' + riskLabel(risk) + "</span>" +
      "</div>" +
      '<div class="card-meta">' +
      '<div class="card-titles"><h3>' + esc(c.dataType) + "</h3>" +
      '<span class="card-zh mono">#' + pad2(c.no) + "</span></div>" +
      '<p class="chart-best">' + esc(c.best) + "</p>" +
      (c.secondary ? '<p class="chart-alt">备选：' + esc(c.secondary) + "</p>" : "") +
      pillRow("✔ 适合：", c.use, "ok-text") +
      pillRow("✘ 不适合：", c.notUse, "warn-text") +
      (c.volume ? pillRow("数据量：", c.volume, "mono-lb") : "") +
      (c.colorGuidance ? pillRow("配色：", c.colorGuidance, "mono-lb") : "") +
      '<div class="card-chips">' +
      libs.map(function (l) { return '<span class="mini-chip">' + esc(l) + "</span>"; }).join("") +
      (c.interactive ? '<span class="mini-chip cat">' + esc(c.interactive) + "</span>" : "") +
      "</div>" +
      "</div></article>"
    );
  }

  function renderGrid(list) {
    grid.innerHTML = list.map(cardHTML).join("");
    emptyTip.hidden = list.length > 0;
  }

  /* ---------- 事件 ---------- */
  riskChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-risk]");
    if (!btn) return;
    state.risk = btn.dataset.risk;
    buildChips();
    applyFilter();
  });

  var searchTimer = null;
  searchInput.addEventListener("input", function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      state.q = searchInput.value;
      applyFilter();
    }, 120);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  /* ---------- 启动 ---------- */
  buildChips();
  applyFilter();
})();
