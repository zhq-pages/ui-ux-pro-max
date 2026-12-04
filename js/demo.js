/* ============================================================
 * demo.js — 每种设计风格的"迷你演示页"生成器
 * buildDemoHTML(style) 返回一段完整 HTML 文档字符串，
 * 由 gallery.js 注入 <iframe srcdoc> 中渲染。
 * 模板分三类：site（通用/落地页/平台）、dash（BI 仪表盘）、mobi（手机 App）。
 * 所有颜色/圆角/字体/阴影均通过 style.vars 的 CSS 变量注入。
 * ============================================================ */
(function () {
  "use strict";

  var FONT_LINK =
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=Inter:wght@400;600;800;900&family=JetBrains+Mono:wght@400;500;700;800&family=Playfair+Display:wght@400;700;900&family=Space+Grotesk:wght@400;500;700&family=Press+Start+2P&display=swap" rel="stylesheet">';

  /* ---------- 基准样式（所有风格共享，按 vars 取值） ---------- */
  var BASE_CSS = [
    ':root{--bg:#ffffff;--bg2:#f5f5f4;--card:#ffffff;--fg:#111111;--muted:#777777;--border:#e5e5e5;',
    '--accent:#2563eb;--accent-fg:#ffffff;--accent2:#7c3aed;--radius:10px;--radius-lg:14px;',
    "--font:'IBM Plex Sans','Helvetica Neue',Arial,sans-serif;--font-display:'Inter',system-ui,sans-serif;",
    '--shadow:0 1px 2px rgba(0,0,0,.07);--shadow-lg:0 12px 28px rgba(0,0,0,.12);}',
    '*,*::before,*::after{box-sizing:border-box}',
    'html,body{height:100%}',
    'body.demo{margin:0;background:var(--bg);color:var(--fg);font-family:var(--font);font-size:15px;line-height:1.55;-webkit-font-smoothing:antialiased}',
    'body.demo a{color:inherit;text-decoration:none}',
    'body.demo button{font-family:inherit}',

    /* ---- 顶栏 ---- */
    '.top{display:flex;align-items:center;gap:26px;padding:16px 40px;border-bottom:1px solid var(--border)}',
    '.logo{width:24px;height:24px;border-radius:7px;background:linear-gradient(135deg,var(--accent),var(--accent2));flex:none}',
    '.brand{display:flex;align-items:center;gap:10px;font-family:var(--font-display);font-weight:800;font-size:16px;letter-spacing:-.01em}',
    '.nav{display:flex;gap:22px;font-size:13.5px;color:var(--muted)}',
    '.nav a{cursor:pointer;transition:color .18s}',
    '.nav a:hover{color:var(--fg)}',
    '.top .btn{margin-left:auto}',

    /* ---- 按钮 ---- */
    '.btn{appearance:none;border:1px solid transparent;background:var(--accent);color:var(--accent-fg);',
    'padding:11px 22px;border-radius:var(--radius);font-weight:600;font-size:14px;cursor:pointer;box-shadow:var(--shadow);',
    'transition:transform .18s ease,box-shadow .18s ease,filter .18s ease}',
    '.btn:hover{transform:translateY(-1px);box-shadow:var(--shadow-lg);filter:brightness(1.06)}',
    '.btn.ghost{background:transparent;color:var(--fg);border-color:var(--border);box-shadow:none}',
    '.btn.ghost:hover{filter:none;background:var(--bg2)}',

    /* ---- Hero ---- */
    '.hero{max-width:1060px;margin:0 auto;padding:78px 40px 44px;text-align:center;position:relative}',
    '.kicker{display:inline-flex;align-items:center;gap:8px;font-family:var(--font-display);font-size:11.5px;font-weight:700;letter-spacing:.18em;color:var(--accent);text-transform:uppercase}',
    '.kicker::before{content:"";width:18px;height:2px;background:var(--accent)}',
    '.display{font-family:var(--font-display);font-size:54px;line-height:1.07;letter-spacing:-.025em;font-weight:800;margin:18px 0 0}',
    '.lead{color:var(--muted);font-size:16.5px;line-height:1.65;max-width:600px;margin:18px auto 0}',
    '.cta{display:flex;gap:14px;justify-content:center;margin-top:30px}',

    /* ---- 统计 ---- */
    '.stats{display:flex;justify-content:center;gap:54px;margin-top:52px;flex-wrap:wrap}',
    '.stat b{display:block;font-family:var(--font-display);font-size:30px;font-weight:800;letter-spacing:-.02em}',
    '.stat span{color:var(--muted);font-size:12px;letter-spacing:.05em}',

    /* ---- 卡片 ---- */
    '.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:1060px;margin:52px auto 70px;padding:0 40px}',
    '.card{background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:24px;box-shadow:var(--shadow);transition:transform .2s ease,box-shadow .2s ease}',
    '.card:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg)}',
    '.icon{width:40px;height:40px;border-radius:11px;background:linear-gradient(135deg,var(--accent),var(--accent2));position:relative;opacity:.94}',
    '.icon::after{content:"";position:absolute;inset:0;margin:auto;width:15px;height:15px;border:2px solid rgba(255,255,255,.92);border-radius:4px}',
    '.card h3{font-family:var(--font-display);font-size:16px;font-weight:700;margin:16px 0 6px}',
    '.card p{color:var(--muted);font-size:13.5px;line-height:1.65}',

    /* ---- 页脚 ---- */
    '.foot{border-top:1px solid var(--border);padding:22px 40px;display:flex;justify-content:space-between;gap:12px;color:var(--muted);font-size:12px}',
    '.mono{font-variant-numeric:tabular-nums}',

    /* ---- 仪表盘模板 ---- */
    'body.demo.dash{display:flex;min-height:100vh}',
    '.side{width:212px;flex:none;border-right:1px solid var(--border);padding:20px 14px;background:var(--bg2)}',
    '.side .brand{padding:4px 10px 18px}',
    '.menu{display:flex;flex-direction:column;gap:4px}',
    '.menu a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--radius);color:var(--muted);font-size:13.5px;cursor:pointer}',
    '.menu a::before{content:"";width:8px;height:8px;border-radius:2px;background:var(--accent2);opacity:.75}',
    '.menu a.on,.menu a:hover{background:var(--card);color:var(--fg);box-shadow:var(--shadow)}',
    '.dmain{flex:1;min-width:0;padding:24px 28px;display:flex;flex-direction:column;gap:18px}',
    '.dash-top{display:flex;align-items:center;gap:14px}',
    '.dash-top h1{font-family:var(--font-display);font-size:22px;font-weight:800;letter-spacing:-.01em;margin:0}',
    '.pill{margin-left:auto;font-size:11px;font-weight:700;letter-spacing:.08em;color:var(--accent);background:var(--card);border:1px solid var(--border);border-radius:999px;padding:4px 12px;display:inline-flex;align-items:center;gap:6px}',
    '.pill::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite}',
    '.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}',
    '.kpi{background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:16px;box-shadow:var(--shadow)}',
    '.kpi span{font-size:11.5px;color:var(--muted);letter-spacing:.04em}',
    '.kpi b{display:block;font-family:var(--font-display);font-size:23px;font-weight:800;margin-top:6px;letter-spacing:-.01em}',
    '.kpi i{font-style:normal;font-size:11.5px;font-weight:700;margin-left:6px}',
    '.kpi i.up{color:#16a34a}.kpi i.down{color:#ef4444}',
    '.panels{display:grid;grid-template-columns:1.45fr 1fr;gap:14px;align-items:stretch}',
    '.panel{background:var(--card);border:1px solid var(--border);border-radius:var(--radius-lg);padding:18px;box-shadow:var(--shadow)}',
    '.panel h4{margin:0;font-family:var(--font-display);font-size:13.5px;font-weight:700}',
    '.bars{display:flex;align-items:flex-end;gap:12px;height:168px;margin-top:18px}',
    '.bar{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:7px;height:100%}',
    '.bar i{display:block;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,var(--accent),var(--accent2));opacity:.88}',
    '.bar small{display:block;text-align:center;color:var(--muted);font-size:10px}',
    '.table{width:100%;border-collapse:collapse;margin-top:12px;font-size:12.5px}',
    '.table th{color:var(--muted);font-weight:600;text-align:left;padding:8px 6px;border-bottom:1px solid var(--border);font-size:11px;letter-spacing:.05em}',
    '.table td{padding:9px 6px;border-bottom:1px solid var(--border)}',
    '.tag{font-size:10.5px;font-weight:700;padding:2px 9px;border-radius:999px;border:1px solid var(--border);white-space:nowrap}',
    '.tag.ok{color:#16a34a}.tag.warn{color:#d97706}',

    /* ---- 手机模板 ---- */
    'body.demo.mobi{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg2);padding:30px}',
    '.phone{width:330px;height:676px;border-radius:46px;border:9px solid #0e0e12;overflow:hidden;position:relative;box-shadow:0 34px 64px rgba(0,0,0,.4);background:var(--bg)}',
    '.scr{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg);color:var(--fg)}',
    '.notch{position:absolute;top:9px;left:50%;transform:translateX(-50%);width:108px;height:23px;border-radius:13px;background:#0e0e12;z-index:6}',
    '.statusbar{display:flex;justify-content:space-between;padding:14px 24px 6px;font-size:12px;font-weight:700;letter-spacing:.02em}',
    '.appbar{display:flex;align-items:center;justify-content:space-between;padding:10px 20px 12px}',
    '.app-title{font-family:var(--font-display);font-weight:800;font-size:20px;letter-spacing:-.01em}',
    '.avatar{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2))}',
    '.mbody{flex:1;min-height:0;padding:2px 16px 12px;display:flex;flex-direction:column;gap:12px}',
    '.balance{background:linear-gradient(135deg,var(--accent),var(--accent2));color:#fff;border-radius:22px;padding:19px 20px;box-shadow:var(--shadow-lg)}',
    '.balance>span{font-size:12px;opacity:.88;letter-spacing:.03em}',
    '.balance b{display:block;font-family:var(--font-display);font-size:31px;letter-spacing:-.02em;margin-top:5px}',
    '.mini{display:flex;gap:4px;align-items:flex-end;height:32px;margin-top:14px}',
    '.mini i{flex:1;background:rgba(255,255,255,.5);border-radius:3px 3px 0 0}',
    '.quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}',
    '.q{background:var(--card);border:1px solid var(--border);border-radius:17px;padding:12px 4px 10px;text-align:center;box-shadow:var(--shadow)}',
    '.q i{display:block;width:26px;height:26px;margin:0 auto 6px;border-radius:9px;background:linear-gradient(135deg,var(--accent),var(--accent2));opacity:.9}',
    '.q small{font-size:10.5px;color:var(--muted)}',
    '.list{background:var(--card);border:1px solid var(--border);border-radius:19px;box-shadow:var(--shadow);overflow:hidden}',
    '.row{display:flex;align-items:center;gap:12px;padding:12px 14px}',
    '.row+.row{border-top:1px solid var(--border)}',
    '.row .ic{width:32px;height:32px;border-radius:10px;background:var(--bg2);border:1px solid var(--border);flex:none}',
    '.row .tt{font-weight:600;font-size:13px;line-height:1.3}',
    '.row small{display:block;color:var(--muted);font-size:11px;font-weight:400}',
    '.row b{margin-left:auto;font-size:12.5px;white-space:nowrap}',
    '.tabbar{display:flex;border-top:1px solid var(--border);background:var(--card);padding:9px 8px 13px}',
    '.tab{flex:1;text-align:center;font-size:10px;color:var(--muted)}',
    '.tab::before{content:"";display:block;width:19px;height:19px;margin:0 auto 4px;border-radius:7px;background:var(--border)}',
    '.tab.on{color:var(--accent);font-weight:700}',
    '.tab.on::before{background:linear-gradient(135deg,var(--accent),var(--accent2))}',

    /* ---- 响应式 ---- */
    '@media (max-width:880px){.display{font-size:38px}.nav{display:none}.hero{padding:52px 22px 30px}',
    '.cards{grid-template-columns:1fr;gap:14px;padding:0 22px;margin:36px auto 48px}.stats{gap:30px}}',
    '@media (max-width:920px){.panels{grid-template-columns:1fr}.kpis{grid-template-columns:repeat(2,1fr)}.side{display:none}}',
    '@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}'
  ].join("\n");

  /* ---------- 三类模板的 HTML ---------- */
  function siteHTML() {
    return [
      '<header class="top">',
      '  <div class="brand"><span class="logo"></span>Nimbus</div>',
      '  <nav class="nav"><a>产品</a><a>解决方案</a><a>定价</a><a>博客</a></nav>',
      '  <button class="btn">免费试用</button>',
      '</header>',
      '<main>',
      '  <section class="hero">',
      '    <div class="kicker">Nimbus Platform</div>',
      '    <h1 class="display">让团队协作，快人一步</h1>',
      '    <p class="lead">集项目、文档与数据分析于一体的一站式工作台，帮助团队把好想法更快变成好结果。</p>',
      '    <div class="cta"><button class="btn">立即开始</button><button class="btn ghost">观看演示</button></div>',
      '    <div class="stats">',
      '      <div class="stat"><b>12,400+</b><span>团队在用</span></div>',
      '      <div class="stat"><b>99.99%</b><span>可用性</span></div>',
      '      <div class="stat"><b>4.9</b><span>用户评分</span></div>',
      '    </div>',
      '  </section>',
      '  <section class="cards">',
      '    <div class="card"><div class="icon"></div><h3>实时协作</h3><p>多人同时编辑，更改即时同步，版本历史随时回溯。</p></div>',
      '    <div class="card"><div class="icon"></div><h3>智能洞察</h3><p>内置分析面板，自动识别关键趋势并推送提醒。</p></div>',
      '    <div class="card"><div class="icon"></div><h3>安全可靠</h3><p>企业级加密与权限体系，通过 SOC 2 Type II 认证。</p></div>',
      '  </section>',
      '</main>',
      '<footer class="foot"><span>© 2025 Nimbus Inc.</span><span>隐私 · 条款 · 联系我们</span></footer>'
    ].join("\n");
  }

  function dashHTML() {
    return [
      '<aside class="side">',
      '  <div class="brand"><span class="logo"></span>Nimbus</div>',
      '  <nav class="menu"><a class="on">总览</a><a>报表</a><a>用户</a><a>渠道</a><a>设置</a></nav>',
      '</aside>',
      '<main class="dmain">',
      '  <header class="dash-top"><h1>运营总览</h1><span class="pill">实时</span></header>',
      '  <section class="kpis">',
      '    <div class="kpi"><span>月活跃用户</span><b>48.2k</b><i class="up">+12.4%</i></div>',
      '    <div class="kpi"><span>转化率</span><b>3.86%</b><i class="up">+0.6%</i></div>',
      '    <div class="kpi"><span>客单价</span><b>¥286</b><i class="down">-1.2%</i></div>',
      '    <div class="kpi"><span>流失率</span><b>1.9%</b><i class="up">-0.4%</i></div>',
      '  </section>',
      '  <section class="panels">',
      '    <div class="panel"><h4>近 7 日营收趋势</h4><div class="bars">',
      '      <div class="bar"><i style="height:42%"></i><small>周一</small></div>',
      '      <div class="bar"><i style="height:58%"></i><small>周二</small></div>',
      '      <div class="bar"><i style="height:36%"></i><small>周三</small></div>',
      '      <div class="bar"><i style="height:74%"></i><small>周四</small></div>',
      '      <div class="bar"><i style="height:63%"></i><small>周五</small></div>',
      '      <div class="bar"><i style="height:88%"></i><small>周六</small></div>',
      '      <div class="bar"><i style="height:70%"></i><small>周日</small></div>',
      '    </div></div>',
      '    <div class="panel"><h4>最新订单</h4><table class="table">',
      '      <thead><tr><th>客户</th><th>金额</th><th>状态</th></tr></thead>',
      '      <tbody>',
      '        <tr><td>陈晓</td><td class="mono">¥1,280</td><td><span class="tag ok">已支付</span></td></tr>',
      '        <tr><td>李慕白</td><td class="mono">¥866</td><td><span class="tag warn">待发货</span></td></tr>',
      '        <tr><td>王小舟</td><td class="mono">¥2,048</td><td><span class="tag ok">已支付</span></td></tr>',
      '        <tr><td>赵青禾</td><td class="mono">¥432</td><td><span class="tag">退款中</span></td></tr>',
      '      </tbody>',
      '    </table></div>',
      '  </section>',
      '</main>'
    ].join("\n");
  }

  function mobiHTML() {
    return [
      '<div class="phone"><div class="scr">',
      '  <div class="notch"></div>',
      '  <div class="statusbar"><span>9:41</span><span>●●●</span></div>',
      '  <header class="appbar"><div class="app-title">你好，晨晓</div><div class="avatar"></div></header>',
      '  <div class="mbody">',
      '    <div class="balance"><span>资产总览（USD）</span><b>$12,480.55</b>',
      '      <div class="mini"><i style="height:40%"></i><i style="height:65%"></i><i style="height:52%"></i><i style="height:80%"></i><i style="height:62%"></i><i style="height:95%"></i><i style="height:74%"></i></div>',
      '    </div>',
      '    <div class="quick">',
      '      <div class="q"><i></i><small>转账</small></div>',
      '      <div class="q"><i></i><small>账单</small></div>',
      '      <div class="q"><i></i><small>存入</small></div>',
      '      <div class="q"><i></i><small>更多</small></div>',
      '    </div>',
      '    <div class="list">',
      '      <div class="row"><div class="ic"></div><div class="tt">星巴克<small>今天 08:12</small></div><b>- ¥38.00</b></div>',
      '      <div class="row"><div class="ic"></div><div class="tt">工资入账<small>昨天 18:00</small></div><b>+¥18,600</b></div>',
      '    </div>',
      '  </div>',
      '  <nav class="tabbar"><div class="tab on">首页</div><div class="tab">理财</div><div class="tab">统计</div><div class="tab">我的</div></nav>',
      '</div></div>'
    ].join("\n");
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * 生成某个风格的完整演示文档 HTML。
   * @param {object} style 数据条目（含 vars / css / cat）
   * @returns {string} 完整 HTML 字符串（用于 iframe.srcdoc）
   */
  function buildDemoHTML(style) {
    var cat = style.cat;
    var tpl = (cat === "bi") ? "dash" : (cat === "mobile") ? "mobi" : "site";
    var body = (cat === "bi") ? dashHTML() : (cat === "mobile") ? mobiHTML() : siteHTML();

    var varsCSS = "";
    if (style.vars) {
      var lines = [];
      for (var k in style.vars) {
        if (Object.prototype.hasOwnProperty.call(style.vars, k)) {
          lines.push("  " + k + ": " + style.vars[k] + ";");
        }
      }
      varsCSS = ":root{\n" + lines.join("\n") + "\n}";
    }

    var extra = style.css ? "\n/* ---- 风格专属样式 ---- */\n" + style.css + "\n" : "";

    return "<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n" +
      '<meta charset="UTF-8">\n' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      "<title>" + esc(style.name || "Demo") + " · Live Demo</title>\n" +
      FONT_LINK + "\n" +
      "<style>\n" + BASE_CSS + "\n" + varsCSS + "\n" + extra + "</style>\n" +
      '</head>\n<body class="demo ' + tpl + '">\n' + body + "\n</body>\n</html>";
  }

  window.buildDemoHTML = buildDemoHTML;
})();
