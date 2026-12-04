/* ============================================================
 * detail.js — 风格详情页：?id=<styleId> 全屏演示 + 信息侧栏
 * ============================================================ */
(function () {
  "use strict";

  /* ---------- 常量（与图鉴保持一致） ---------- */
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
  var STATUS_ZH = { active: "活跃", supplemental: "补充", deprecated: "已弃用" };

  /* ---------- 数据装配（排序规则与图鉴一致，保证 prev/next 顺序相同） ---------- */
  var raw = [].concat(window.STYLES_P1 || [], window.STYLES_P2 || [], window.STYLES_P3 || []);
  var ALL = raw.slice().sort(function (a, b) {
    var d = CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat);
    return d !== 0 ? d : a.no - b.no;
  });
  var byId = {};
  ALL.forEach(function (s) { byId[s.id] = s; });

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
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function fontLabel(stack) {
    if (!stack) return "—";
    var first = String(stack).split(",")[0].replace(/['"]/g, "").trim();
    return first;
  }

  /* ---------- DOM ---------- */
  var dNo = document.getElementById("dNo");
  var dName = document.getElementById("dName");
  var dZh = document.getElementById("dZh");
  var dStatus = document.getElementById("dStatus");
  var dPos = document.getElementById("dPos");
  var dDesc = document.getElementById("dDesc");
  var dPalette = document.getElementById("dPalette");
  var dMeta = document.getElementById("dMeta");
  var dTags = document.getElementById("dTags");
  var dFonts = document.getElementById("dFonts");
  var dFrame = document.getElementById("dFrame");
  var dMissing = document.getElementById("dMissing");
  var dPrev = document.getElementById("dPrev");
  var dNext = document.getElementById("dNext");
  var dOpen = document.getElementById("dOpen");
  var segFull = document.getElementById("segFull");
  var segPhone = document.getElementById("segPhone");

  /* ---------- toast ---------- */
  var toastEl = null;
  var toastTimer = null;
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

  /* ---------- 解析当前风格 ---------- */
  var id = new URLSearchParams(location.search).get("id") || "";
  var s = byId[id];
  var idx = ALL.indexOf(s);

  if (!s) {
    dMissing.hidden = false;
    document.querySelector(".detail-main").hidden = true;
    dName.textContent = "未找到风格";
    dPrev.disabled = true;
    dNext.disabled = true;
    dOpen.disabled = true;
    return;
  }

  document.title = (s.zh || s.name) + " · " + s.name + " · 设计风格图鉴";

  /* ---------- 头部 ---------- */
  dNo.textContent = "#" + pad2(s.no);
  dName.textContent = s.name;
  dZh.textContent = (s.zh && s.zh !== s.name ? s.zh + " · " : "") +
    (CAT_LABEL[s.cat] || s.cat) + " · " + (s.era || "");
  dStatus.hidden = false;
  dStatus.textContent = STATUS_LABEL[s.status] + " · " + STATUS_ZH[s.status];
  dStatus.className = "badge " + STATUS_CLS[s.status];
  dPos.textContent = pad2(idx + 1) + " / " + pad2(ALL.length);

  /* ---------- 侧栏 ---------- */
  dDesc.textContent = s.desc;

  var colors = (s.colors || []).map(normColor).filter(Boolean);
  dPalette.innerHTML = colors.map(function (c) {
    return '<button class="swatch" data-hex="' + esc(c) + '" title="点击复制 ' + esc(c) + '">' +
      "<i style=\"background:" + esc(c) + '"></i><code>' + esc(c) + "</code></button>";
  }).join("");

  dMeta.innerHTML =
    "<div><dt>类别</dt><dd>" + esc(CAT_LABEL[s.cat] || s.cat) + "</dd></div>" +
    "<div><dt>时代</dt><dd>" + esc(s.era || "—") + "</dd></div>" +
    '<div><dt>适合</dt><dd class="best-text">' + esc(s.bestFor || "—") + "</dd></div>" +
    '<div><dt>慎用</dt><dd class="warn-text">' + esc(s.avoid || "—") + "</dd></div>";

  dTags.innerHTML = (s.keywords || []).map(function (k) {
    return "<span>" + esc(k) + "</span>";
  }).join("");

  dFonts.innerHTML =
    '<div class="font-row"><code>' + esc(fontLabel(s.vars && s.vars["--font-display"])) + "</code><span>标题字体</span></div>" +
    '<div class="font-row"><code>' + esc(fontLabel(s.vars && s.vars["--font"])) + "</code><span>正文字体</span></div>";

  /* ---------- 演示 iframe ---------- */
  function setSeg(mode) {
    segFull.classList.toggle("on", mode === "full");
    segPhone.classList.toggle("on", mode === "phone");
    dFrame.classList.toggle("w-phone", mode === "phone");
  }
  setSeg(s.cat === "mobile" ? "phone" : "full");

  dFrame.innerHTML = '<div class="demo-loading"><i></i>RENDERING DEMO…</div>';
  var ifr = document.createElement("iframe");
  ifr.title = (s.zh || s.name) + " 风格实时演示";
  ifr.srcdoc = window.buildDemoHTML(s);
  ifr.addEventListener("load", function () {
    var loading = dFrame.querySelector(".demo-loading");
    if (loading) loading.remove();
  });
  dFrame.appendChild(ifr);

  /* ---------- 翻页 ---------- */
  function go(dir) {
    if (idx < 0 || !ALL.length) return;
    var next = ALL[(idx + dir + ALL.length) % ALL.length];
    location.href = "style.html?id=" + encodeURIComponent(next.id);
  }
  dPrev.addEventListener("click", function () { go(-1); });
  dNext.addEventListener("click", function () { go(1); });

  document.addEventListener("keydown", function (e) {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "ArrowRight") go(1);
  });

  /* ---------- 视口切换 ---------- */
  segFull.addEventListener("click", function () { setSeg("full"); });
  segPhone.addEventListener("click", function () { setSeg("phone"); });

  /* ---------- 新标签页打开纯 Demo ---------- */
  dOpen.addEventListener("click", function () {
    try {
      var blob = new Blob([window.buildDemoHTML(s)], { type: "text/html" });
      var url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    } catch (err) {
      toast("打开失败，请允许弹出窗口");
    }
  });

  /* ---------- 复制配色 ---------- */
  dPalette.addEventListener("click", function (e) {
    var btn = e.target.closest(".swatch");
    if (!btn) return;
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
})();
