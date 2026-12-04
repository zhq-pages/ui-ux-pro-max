/* ============================================================
 * gallery.js — 图鉴交互：数据装配 / 筛选搜索 / 懒加载预览 / 卡片链接
 * 卡片点击跳转 style.html?id=<styleId> 全屏演示页
 * ============================================================ */
(function () {
  "use strict";

  /* ---------- 常量 ---------- */
  var CAT_ORDER = ["general", "mobile", "bi", "landing", "platform"];
  var CAT_LABEL = {
    general: "通用风格",
    mobile: "移动端风格",
    bi: "数据仪表盘",
    landing: "落地页布局",
    platform: "平台设计系统"
  };
  var STATUS_LABEL = { active: "ACTIVE", supplemental: "SUPP", deprecated: "DEPRECATED" };
  var STATUS_CLS = { active: "ok", supplemental: "sup", deprecated: "dep" };

  /* ---------- 数据装配 ---------- */
  var raw = [].concat(window.STYLES_P1 || [], window.STYLES_P2 || [], window.STYLES_P3 || []);
  var ALL = raw.slice().sort(function (a, b) {
    var d = CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat);
    return d !== 0 ? d : a.no - b.no;
  });
  var byId = {};
  ALL.forEach(function (s) { byId[s.id] = s; });

  var srcdocCache = {};
  function demoSrc(style) {
    if (!srcdocCache[style.id]) srcdocCache[style.id] = window.buildDemoHTML(style);
    return srcdocCache[style.id];
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normColor(c) {
    c = String(c || "").trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) return c.toUpperCase();
    if (/^#[0-9a-fA-F]{3}$/.test(c)) {
      return ("#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]).toUpperCase();
    }
    return "";
  }

  /* ---------- DOM 引用 ---------- */
  var grid = document.getElementById("grid");
  var catChips = document.getElementById("catChips");
  var statusChips = document.getElementById("statusChips");
  var countLabel = document.getElementById("countLabel");
  var emptyTip = document.getElementById("emptyTip");
  var searchInput = document.getElementById("searchInput");
  var heroMeta = document.getElementById("heroMeta");

  var state = { cat: "all", status: "all", q: "" };
  var filtered = [];

  /* ---------- 首屏统计 ---------- */
  function buildHeroMeta() {
    var catCounts = {};
    var statusCounts = { active: 0, supplemental: 0, deprecated: 0 };
    ALL.forEach(function (s) {
      catCounts[s.cat] = (catCounts[s.cat] || 0) + 1;
      if (statusCounts[s.status] != null) statusCounts[s.status]++;
    });
    var parts = CAT_ORDER.filter(function (c) { return catCounts[c]; }).map(function (c) {
      return "<span>" + CAT_LABEL[c] + " <b>" + catCounts[c] + "</b></span>";
    });
    parts.push("<span>活跃 <b>" + statusCounts.active + "</b></span>");
    parts.push("<span>补充 <b>" + statusCounts.supplemental + "</b></span>");
    parts.push("<span>已弃用 <b>" + statusCounts.deprecated + "</b></span>");
    heroMeta.innerHTML = parts.join("");
  }

  /* ---------- 筛选 chips ---------- */
  function buildChips() {
    var catCounts = { all: ALL.length };
    ALL.forEach(function (s) { catCounts[s.cat] = (catCounts[s.cat] || 0) + 1; });

    function catChip(key, label, n, on) {
      return '<button class="chip' + (on ? " on" : "") + '" role="tab" aria-selected="' + on +
        '" data-cat="' + key + '">' + esc(label) + '<span class="n">' + n + "</span></button>";
    }
    var html = catChip("all", "全部", catCounts.all, state.cat === "all");
    CAT_ORDER.forEach(function (c) {
      if (catCounts[c]) html += catChip(c, CAT_LABEL[c], catCounts[c], state.cat === c);
    });
    catChips.innerHTML = html;

    var st = [
      ["all", "全部状态"],
      ["active", "活跃"],
      ["supplemental", "补充"],
      ["deprecated", "已弃用"]
    ];
    statusChips.innerHTML = st.map(function (p) {
      return '<button class="chip' + (state.status === p[0] ? " on" : "") +
        '" role="tab" aria-selected="' + (state.status === p[0]) +
        '" data-status="' + p[0] + '">' + p[1] + "</button>";
    }).join("");
  }

  /* ---------- 过滤 ---------- */
  function applyFilter() {
    var q = state.q.trim().toLowerCase();
    filtered = ALL.filter(function (s) {
      if (state.cat !== "all" && s.cat !== state.cat) return false;
      if (state.status !== "all" && s.status !== state.status) return false;
      if (q) {
        var hay = (s.name + " " + (s.zh || "") + " " + (s.keywords || []).join(" ") +
          " " + s.id + " " + (s.desc || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    renderGrid();
    countLabel.textContent = "共 " + filtered.length + " / " + ALL.length + " 种";
  }

  /* ---------- 卡片渲染 + 懒加载 ---------- */
  var shotRO = new ResizeObserver(function (entries) {
    entries.forEach(function (en) {
      var ifr = en.target.querySelector("iframe");
      if (ifr) fitShot(en.target, ifr);
    });
  });
  var shotIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      shotIO.unobserve(en.target);
      mountShot(en.target);
    });
  }, { rootMargin: "600px 0px" });

  function cardHTML(s) {
    var colors = (s.colors || []).map(normColor).filter(Boolean);
    var c0 = colors[0] || "#1e293b";
    var c1 = colors[1] || "#334155";
    var c2 = colors[2] || c0;
    var zhName = s.zh || s.name;
    return (
      '<a class="style-card" href="style.html?id=' + encodeURIComponent(s.id) +
      '" target="_blank" rel="noopener"' +
      ' aria-label="在新标签打开 ' + esc(zhName) + ' 的全屏交互演示">' +
      '<div class="shot" data-id="' + esc(s.id) + '">' +
      '<div class="shot-bg" style="background:linear-gradient(135deg,' + esc(c0) + ' 0%,' + esc(c1) + ' 58%,' + esc(c2) + ' 100%)">' +
      '<span class="ph-name">' + esc(zhName) + "</span></div>" +
      '<span class="status-badge ' + STATUS_CLS[s.status] + '">' + STATUS_LABEL[s.status] + "</span>" +
      "</div>" +
      '<div class="card-meta">' +
      '<div class="card-titles"><h3>' + esc(s.name) + "</h3>" +
      (s.zh && s.zh !== s.name ? '<span class="card-zh">' + esc(s.zh) + "</span>" : "") +
      "</div>" +
      '<p class="card-desc">' + esc(s.desc) + "</p>" +
      '<div class="card-chips"><span class="mini-chip">' + esc(CAT_LABEL[s.cat] || s.cat) + "</span>" +
      '<span class="mini-chip">' + esc(s.era || "") + "</span></div>" +
      "</div></a>"
    );
  }

  function renderGrid() {
    shotIO.disconnect();
    grid.innerHTML = filtered.map(cardHTML).join("");
    emptyTip.hidden = filtered.length > 0;
    Array.prototype.forEach.call(grid.querySelectorAll(".shot"), function (el) {
      shotIO.observe(el);
    });
  }

  function fitShot(shotEl, ifr) {
    var w = shotEl.clientWidth || 320;
    ifr.style.transform = "scale(" + (w / 1280) + ")";
  }

  function mountShot(shotEl) {
    if (shotEl.dataset.mounted) return;
    shotEl.dataset.mounted = "1";
    var style = byId[shotEl.getAttribute("data-id")];
    if (!style) return;
    var bg = shotEl.querySelector(".shot-bg");
    var ifr = document.createElement("iframe");
    ifr.title = (style.zh || style.name) + " 风格演示截图";
    ifr.setAttribute("scrolling", "no");
    ifr.srcdoc = demoSrc(style);
    ifr.addEventListener("load", function () {
      fitShot(shotEl, ifr);
      ifr.classList.add("ready");
      if (bg) setTimeout(function () { bg.style.opacity = "0"; }, 120);
    });
    shotEl.appendChild(ifr);
    shotRO.observe(shotEl);
    fitShot(shotEl, ifr);
  }

  /* ---------- 事件绑定 ---------- */
  catChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    buildChips();
    applyFilter();
  });

  statusChips.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-status]");
    if (!btn) return;
    state.status = btn.dataset.status;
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
    /* “/” 聚焦搜索 */
    if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  /* ---------- 启动 ---------- */
  buildHeroMeta();
  buildChips();
  applyFilter();
})();
