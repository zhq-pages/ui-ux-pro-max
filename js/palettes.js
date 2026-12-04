/* ============================================================
 * palettes.js — 配色方案页：192 套语义色板 + 微型 UI 预览 + 复制
 * ============================================================ */
(function () {
  "use strict";

  var ALL = (window.PALETTES || []).map(function (p) {
    var zh = (window.PALETTE_ZH || {})[p.no];
    return zh ? Object.assign({}, p, zh) : p;
  });
  var CAT_KEYS = ["type", "notes"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function norm(c) {
    c = String(c || "").trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) return c.toUpperCase();
    if (/^#[0-9a-fA-F]{3}$/.test(c)) return ("#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]).toUpperCase();
    return "";
  }
  function pad3(n) {
    return n < 10 ? "00" + n : n < 100 ? "0" + n : "" + n;
  }

  /* ---------- 色相分类（按 Primary 色相把 192 套分成 10 桶） ---------- */
  var HUE_KEYS = [
    ["blue", "蓝色系", "#38bdf8"], ["cyan", "青色系", "#22d3ee"], ["green", "绿色系", "#4ade80"],
    ["yellow", "黄色系", "#facc15"], ["orange", "橙色系", "#fb923c"], ["red", "红色系", "#f87171"],
    ["pink", "粉色系", "#f472b6"], ["purple", "紫色系", "#a78bfa"], ["neutral", "中性", "#94a3b8"],
    ["dark", "深色", "#475569"]
  ];
  function hueOf(hex) {
    var c = norm(hex);
    if (!c) return "neutral";
    var r = parseInt(c.slice(1, 3), 16) / 255;
    var g = parseInt(c.slice(3, 5), 16) / 255;
    var b = parseInt(c.slice(5, 7), 16) / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b);
    var d = max - min;
    var l = (max + min) / 2;
    var s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (s < 0.14) return "neutral";
    if (l < 0.16) return "dark";
    var h;
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
    if (h < 16 || h >= 345) return "red";
    if (h < 44) return "orange";
    if (h < 68) return "yellow";
    if (h < 165) return "green";
    if (h < 205) return "cyan";
    if (h < 262) return "blue";
    if (h < 305) return "purple";
    return "pink";
  }
  var hueCache = {};
  function hueOfPalette(p) {
    if (!hueCache[p.no]) hueCache[p.no] = hueOf(p.p);
    return hueCache[p.no];
  }

  /* ---------- DOM ---------- */
  var grid = document.getElementById("grid");
  var typeChips = document.getElementById("typeChips");
  var countLabel = document.getElementById("countLabel");
  var emptyTip = document.getElementById("emptyTip");
  var searchInput = document.getElementById("searchInput");
  var heroMeta = document.getElementById("heroMeta");

  var state = { type: "all", q: "" };

  /* ---------- toast ---------- */
  var toastEl = null, toastTimer = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 1600);
  }

  /* ---------- hero 统计：色相分布 ---------- */
  (function buildHeroMeta() {
    var counts = {};
    ALL.forEach(function (p) { counts[hueOfPalette(p)] = (counts[hueOfPalette(p)] || 0) + 1; });
    document.getElementById("heroMeta").innerHTML = HUE_KEYS.filter(function (k) {
      return counts[k[0]];
    }).map(function (k) {
      return '<span><i class="hue-dot" style="background:' + k[2] + '"></i>' + k[1] + " <b>" + counts[k[0]] + "</b></span>";
    }).join("");
  })();

  /* ---------- 色相 chips ---------- */
  function buildChips() {
    var counts = { all: ALL.length };
    ALL.forEach(function (p) {
      var h = hueOfPalette(p);
      counts[h] = (counts[h] || 0) + 1;
    });
    var html = '<button class="chip' + (state.type === "all" ? " on" : "") +
      '" role="tab" aria-selected="' + (state.type === "all") +
      '" data-type="all">全部<span class="n">' + counts.all + "</span></button>";
    HUE_KEYS.forEach(function (k) {
      if (!counts[k[0]]) return;
      html += '<button class="chip' + (state.type === k[0] ? " on" : "") +
        '" role="tab" aria-selected="' + (state.type === k[0]) +
        '" data-type="' + k[0] + '"><i class="hue-dot" style="background:' + k[2] + '"></i>' +
        k[1] + '<span class="n">' + counts[k[0]] + "</span></button>";
    });
    typeChips.innerHTML = html;
  }

  /* ---------- 过滤 ---------- */
  function applyFilter() {
    var q = state.q.trim().toLowerCase();
    var filtered = ALL.filter(function (p) {
      if (state.type !== "all" && hueOfPalette(p) !== state.type) return false;
      if (q) {
        var hay = CAT_KEYS.map(function (k) { return p[k] || ""; }).join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    renderGrid(filtered);
    countLabel.textContent = "共 " + filtered.length + " / " + ALL.length + " 套";
  }

  /* ---------- 卡片 ---------- */
  function swatchBtn(label, hex) {
    var c = norm(hex);
    if (!c) return "";
    return '<button class="swatch" data-hex="' + c + '" title="点击复制 ' + c + '">' +
      "<i style=\"background:" + c + '"></i><code>' + c + "</code></button>";
  }

  function cardHTML(p, idx) {
    var pv =
      "background:" + norm(p.bg) + ";color:" + norm(p.fg) + ";border-color:" + norm(p.border);
    var btn =
      "background:" + norm(p.p) + ";color:" + norm(p.op);
    var badge =
      "background:" + norm(p.a) + ";color:" + norm(p.oa);
    var inner =
      "background:" + norm(p.card) + ";color:" + norm(p.cardFg) + ";border-color:" + norm(p.border);
    var sub = "color:" + norm(p.mutedFg);
    var strip = [p.p, p.s, p.a, p.bg, p.card, p.border].map(norm).filter(Boolean);

    return (
      '<article class="style-card palette-card">' +
      '<div class="pal-strip">' +
      strip.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") +
      "</div>" +
      '<div class="pal-preview" style="' + pv + '">' +
      '<div class="pv-nav"><span class="pv-logo"></span><span class="pv-link"></span><span class="pv-link"></span><span class="pv-btn" style="' + btn + '">开始使用</span></div>' +
      '<div class="pv-card" style="' + inner + '">' +
      '<span class="pv-badge" style="' + badge + '">NEW</span>' +
      '<b class="pv-title">数据驱动增长</b>' +
      '<span class="pv-line" style="' + sub + '"></span>' +
      '<span class="pv-line short" style="' + sub + '"></span>' +
      '<div class="pv-row"><span class="pv-chip" style="' + btn + '"></span><span class="pv-chip ghost" style="border-color:' + norm(p.border) + '"></span></div>' +
      "</div></div>" +
      '<div class="card-meta">' +
      '<div class="card-titles"><h3>' + esc(p.type) + "</h3>" +
      '<span class="card-zh mono">#' + pad3(p.no) + "</span></div>" +
      '<div class="palette pal-swatches">' +
      swatchBtn("primary", p.p) + swatchBtn("secondary", p.s) +
      swatchBtn("accent", p.a) + swatchBtn("bg", p.bg) +
      swatchBtn("fg", p.fg) + swatchBtn("card", p.card) +
      swatchBtn("border", p.border) +
      "</div>" +
      (p.notes ? '<p class="card-desc">' + esc(p.notes) + "</p>" : "") +
      "</div></article>"
    );
  }

  function renderGrid(list) {
    grid.innerHTML = list.map(cardHTML).join("");
    emptyTip.hidden = list.length > 0;
  }

  /* ---------- 事件 ---------- */
  typeChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-type]");
    if (!btn) return;
    state.type = btn.dataset.type;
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

  grid.addEventListener("click", function (e) {
    var btn = e.target.closest(".swatch");
    if (!btn) return;
    e.preventDefault();
    var hex = btn.dataset.hex;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(hex).then(
        function () { toast("已复制 " + hex); },
        function () { toast(hex + "（请手动复制）"); }
      );
    } else {
      toast(hex + "（请手动复制）");
    }
  });

  /* ---------- 启动 ---------- */
  buildChips();
  applyFilter();
})();
