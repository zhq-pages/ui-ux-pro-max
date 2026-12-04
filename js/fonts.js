/* ============================================================
 * fonts.js — 字体搭配页：74 组搭配，真实 Google Fonts 懒加载渲染
 * ============================================================ */
(function () {
  "use strict";

  var ALL = (window.FONT_PAIRS || []).map(function (f) {
    var zh = (window.FONT_ZH || {})[f.no];
    return zh ? Object.assign({}, f, zh) : f;
  });

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- 中文气质映射 ----------
   * 拉丁字体本身没有汉字字形（浏览器只能逐字符回退系统字体）。
   * 为每条搭配按英文气质映射一个真实存在的 Google Fonts 中文字体，
   * 让中文预览行用真实中文字体渲染——即"这个搭配做中文站时推荐配的中文字体"。
   */
  var ZH_FONTS = {
    serifSC: { family: "Noto Serif SC", label: "思源宋体", url: "https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&display=swap" },
    sansSC: { family: "Noto Sans SC", label: "思源黑体", url: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap" },
    kuaiLe: { family: "ZCOOL KuaiLe", label: "站酷快乐体", url: "https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&display=swap" },
    huangYou: { family: "ZCOOL QingKe HuangYou", label: "站酷黄油体", url: "https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap" },
    maShan: { family: "Ma Shan Zheng", label: "马善政毛笔体", url: "https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&display=swap" }
  };

  function zhFamilyFor(name) {
    var n = String(name || "");
    if (/Serif|Garamond|Bodoni|Crimson|Playfair|Cormorant|Lora|Merriweather|Libre|Newsreader|Cinzel|Didone/i.test(n)) return ZH_FONTS.serifSC;
    if (/Caveat|Kalam|Patrick Hand|Great Vibes|Script|Handwritten|Hand/i.test(n)) return ZH_FONTS.maShan;
    if (/Quicksand|Baloo|Fredoka|Varela|Comic|Nunito|Calistoga/i.test(n)) return ZH_FONTS.kuaiLe;
    if (/Bebas|Anton|Righteous|Poiret|Press Start|Syncopate|Russo|Orbitron|Amatic|Syne|VT323|Lexend Mega/i.test(n)) return ZH_FONTS.huangYou;
    return ZH_FONTS.sansSC;
  }

  /* ---------- DOM ---------- */
  var grid = document.getElementById("grid");
  var catChips = document.getElementById("catChips");
  var countLabel = document.getElementById("countLabel");
  var emptyTip = document.getElementById("emptyTip");
  var searchInput = document.getElementById("searchInput");
  var heroMeta = document.getElementById("heroMeta");

  var state = { cat: "all", q: "" };

  /* ---------- hero 统计 ---------- */
  (function buildHeroMeta() {
    var counts = {};
    ALL.forEach(function (f) { counts[f.category] = (counts[f.category] || 0) + 1; });
    document.getElementById("heroMeta").innerHTML = Object.keys(counts)
      .sort(function (a, b) { return counts[b] - counts[a]; })
      .map(function (c) { return "<span>" + esc(c) + " <b>" + counts[c] + "</b></span>"; })
      .join("");
  })();

  /* ---------- 类别 chips ---------- */
  function buildChips() {
    var counts = { all: ALL.length };
    ALL.forEach(function (f) { counts[f.category] = (counts[f.category] || 0) + 1; });
    var keys = Object.keys(counts).filter(function (k) { return k !== "all"; })
      .sort(function (a, b) { return counts[b] - counts[a]; });
    var html = '<button class="chip' + (state.cat === "all" ? " on" : "") +
      '" role="tab" aria-selected="' + (state.cat === "all") +
      '" data-cat="all">全部<span class="n">' + counts.all + "</span></button>";
    keys.forEach(function (k) {
      html += '<button class="chip' + (state.cat === k ? " on" : "") +
        '" role="tab" aria-selected="' + (state.cat === k) +
        '" data-cat="' + esc(k) + '">' + esc(k) + '<span class="n">' + counts[k] + "</span></button>";
    });
    catChips.innerHTML = html;
  }

  /* ---------- 过滤 ---------- */
  function applyFilter() {
    var q = state.q.trim().toLowerCase();
    var filtered = ALL.filter(function (f) {
      if (state.cat !== "all" && f.category !== state.cat) return false;
      if (q) {
        var hay = (f.name + " " + f.category + " " + f.heading + " " + f.body +
          " " + f.keywords + " " + f.bestFor).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    renderGrid(filtered);
    countLabel.textContent = "共 " + filtered.length + " / " + ALL.length + " 组";
  }

  /* ---------- 字体懒加载 ---------- */
  var loadedUrls = {};
  function ensureFont(url) {
    if (!url || loadedUrls[url]) return;
    loadedUrls[url] = true;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    document.head.appendChild(link);
  }
  var fontIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      fontIO.unobserve(en.target);
      ensureFont(en.target.getAttribute("data-font-url"));
      var zhUrl = en.target.getAttribute("data-zh-font-url");
      if (zhUrl) ensureFont(zhUrl);
      en.target.classList.add("font-loaded");
    });
  }, { rootMargin: "400px 0px" });

  /* ---------- 卡片 ---------- */
  function cardHTML(f) {
    var kws = String(f.keywords || "").split(",").map(function (s) { return s.trim(); })
      .filter(Boolean).slice(0, 5);
    var hasCJK = String(f.heading + " " + f.body).indexOf("Noto Sans SC") >= 0;
    var zhFont = hasCJK
      ? { family: f.body, label: "思源黑体（随搭配真实渲染）", url: null }
      : zhFamilyFor(f.body);
    var cnStack = esc(f.body) + "', '" + esc(zhFont.family) + "', 'Microsoft YaHei', 'PingFang SC', sans-serif";
    return (
      '<article class="style-card font-card">' +
      '<div class="font-sample" data-font-url="' + esc(f.url) + '"' +
      (zhFont.url ? ' data-zh-font-url="' + esc(zhFont.url) + '"' : "") + ">" +
      '<span class="fp-h" style="font-family:\'' + esc(f.heading) + '\', Georgia, serif">Aa Bb Cc Rr</span>' +
      '<span class="fp-b" style="font-family:\'' + esc(f.body) + '\', Arial, sans-serif">The quick brown fox jumps over the lazy dog · 0123456789</span>' +
      '<span class="fp-cn" style="font-family:\'' + cnStack + '">永东国爱 · 中文界面搭配预览 0123</span>' +
      (f.notes ? '<span class="fp-zh" style="font-family:\'' + esc(f.body) + '\', Arial, sans-serif">' + esc(f.notes) + "</span>" : "") +
      "</div>" +
      '<div class="card-meta">' +
      '<div class="card-titles"><h3>' + esc(f.name) + "</h3>" +
      '<span class="card-zh mono">#' + pad2(f.no) + " · " + esc(f.category) + "</span></div>" +
      '<div class="font-pair-row">' +
      '<span class="fp-pill"><i class="dot"></i>' + esc(f.heading) + "</span>" +
      '<span class="fp-x">×</span>' +
      '<span class="fp-pill body"><i class="dot body"></i>' + esc(f.body) + "</span>" +
      "</div>" +
      '<p class="card-cjk-note"><b>' + (hasCJK
        ? "✔ 中文：随搭配字体真实渲染"
        : "⇄ 中文预览：" + esc(zhFont.label) + "（按搭配气质匹配）") + "</b></p>" +
      (f.bestFor ? '<p class="card-desc"><b class="fp-best">适合：</b>' + esc(f.bestFor) + "</p>" : "") +
      (kws.length ? '<div class="card-chips">' + kws.map(function (k) {
        return '<span class="mini-chip">' + esc(k) + "</span>";
      }).join("") + "</div>" : "") +
      "</div></article>"
    );
  }

  function renderGrid(list) {
    fontIO.disconnect();
    grid.innerHTML = list.map(cardHTML).join("");
    emptyTip.hidden = list.length > 0;
    Array.prototype.forEach.call(grid.querySelectorAll(".font-sample"), function (el) {
      fontIO.observe(el);
    });
  }

  /* ---------- 事件 ---------- */
  catChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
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
