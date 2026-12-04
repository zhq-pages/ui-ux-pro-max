# AGENTS.md — 设计风格图鉴 · 维护手册

> 本文档面向**未来接手维护本项目的 AI 或开发者**。读完这份文档，你应当能够：
> 在 ui-ux-pro-max 技能更新后重新同步数据、保持中文内容、通过全部验证，并且不破坏既有交互约定。
> 最后更新：2025 · 由前一轮 AI 会话总结，事实均经过实拍验证。

---

## 1. 这是什么项目

一个**纯静态、零构建、file:// 直开**的设计知识图鉴网站，位于 `design-styles-gallery/`。
数据全部来自本地技能 **ui-ux-pro-max**（`C:\Users\avcit\.agents\skills\ui-ux-pro-max\data\*.csv`）。

四个板块（顶栏导航互链）+ 一个详情页：

| 页面 | 数据规模 | 数据来源 CSV | 生成数据文件 |
|---|---|---|---|
| `index.html` UI 风格 | 88 条（active 50 / supplemental 29 / deprecated 9） | styles.csv（但 Demo 数据为手写增强版，见 §3） | `js/data-p1.js` + `data-p2.js` + `data-p3.js` |
| `palettes.html` 配色方案 | 192 套 | colors.csv | `js/data-palettes.js` |
| `fonts.html` 字体搭配 | 74 组 | typography.csv | `js/data-fonts.js` |
| `charts.html` 图表类型 | 25 类 | charts.csv | `js/data-charts.js` |
| `style.html` 风格详情页 | 按 `?id=<styleId>` 加载 | 同风格数据 | 同上 |

各页逻辑：`js/gallery.js`（首页）、`js/palettes.js`、`js/fonts.js`、`js/charts.js`、`js/detail.js`（详情页）。
演示 HTML 生成器：`js/demo.js` 暴露 `window.buildDemoHTML(style)`，按分类三套模板（site / dash / mobi）。
共享样式：`css/gallery.css`（展示页自身的设计系统：深色 OLED 风，bg `#0b1120`、accent `#22c55e`、accent2 `#38bdf8`，CSS 变量前缀 `--g-*`）。

## 2. 铁律（改代码前先读）

1. **卡片点击 = 新标签打开**（`<a target="_blank" rel="noopener">`）。用户明确否决过弹窗方案（"弹窗太小"），也否决过当前页跳转。详情页内部 prev/next 仍是当前页跳转，这是有意的。
2. **说明文字全部中文**。三页的内容性字段（类型名、描述、理由、适用边界等）通过中文覆盖层实现（见 §3.2）。界面 chrome、toast、筛选 chips、hero 全是中文。**专有名词保留英文**：库名（Chart.js、D3.js）、字体名（Playfair Display）、色值、Tailwind 类名。
3. **排序规则在 gallery.js 与 detail.js 各维护一份，必须保持一致**：`CAT_ORDER = [general, mobile, bi, landing, platform]`，同级按 `no` 升序。详情页的 prev/next 顺序 = 图鉴顺序。
4. **演示 iframe 的 srcdoc 由 buildDemoHTML 现场生成**，字体只允许白名单 6 个栈（IBM Plex Sans / Inter / Space Grotesk / JetBrains Mono / Playfair Display / Press Start 2P），`tools/validate.cjs` 会校验。
5. **重新生成会覆盖**：`js/data-palettes.js`、`js/data-fonts.js`、`js/data-charts.js` 由工具生成，文件头有"勿手改"标记。要改内容 → 改生成器或改覆盖层，不要直接改生成产物。

## 3. 数据管道（核心，更新必读）

### 3.1 英文数据：自动生成

```
node tools/csv-to-js.cjs
```

- 读取技能目录 CSV（环境变量 `UXPM_DATA_DIR` 可覆盖路径），解析（自写 CSV 状态机，处理引号/转义/多行），输出：
  - colors.csv → `js/data-palettes.js`（`window.PALETTES`，19 列语义色板）
  - typography.csv → `js/data-fonts.js`（`window.FONT_PAIRS`，含 Google Fonts URL）
  - charts.csv → `js/data-charts.js`（`window.CHART_TYPES`）
- 字段命名是缩写的（如 `p`=Primary、`op`=On Primary、`a`=Accent、`bg`/`fg`…），映射关系在生成器里。
- **技能更新后第一件事就是跑它**，然后跑验证（§5）。

### 3.2 中文覆盖层：半自动（生成后需人工补翻译）

三个覆盖文件，键为条目 `no`：

- `js/data-zh-palettes.js` → `window.PALETTE_ZH = { no: { type, notes } }`
- `js/data-zh-fonts.js` → `window.FONT_ZH = { no: { name, category, keywords, bestFor, notes } }`
- `js/data-zh-charts.js` → `window.CHART_ZH = { no: { dataType, best, secondary, use, notUse, volume, colorGuidance, notes, fallback, interactive } }`

装配时合并（各页 JS 开头）：

```js
var ALL = (window.CHART_TYPES || []).map(function (c) {
  var zh = (window.CHART_ZH || {})[c.no];
  return zh ? Object.assign({}, c, zh, { bestEn: c.best }) : c;  // 注意顺序：zh 在后覆盖英文
});
```

**⚠ 历史坑**：合并顺序曾写反（`Object.assign({}, zh, c)`）导致英文覆盖中文，截图才暴露。合并必须让 zh 放最后。

**⚠ charts 特有**：`js/charts.js` 的 `chartSVG()` 靠**英文** `best` 字段关键词匹配绘制示意图形（line/bar/pie/…约 20 种绘制器）。合并时必须保留 `bestEn` 原值，卡片展示用中文 `best`，画图用 `c.bestEn`。给 chartSVG 新增类型时，关键词匹配写在 `chartSVG(best)` 内。

**新增条目时**：跑完 csv-to-js 后，diff 数据文件，给新增的 `no` 补中文覆盖。没覆盖的条目会**自动回退显示英文**（不会报错），所以要主动检查 `countLabel`/hero 统计是否对得上，再抽查卡片。

**翻译风格约定**：短语式（不是整句翻译腔）；括号补注保留原始 hex；`[Accent adjusted from #F97316]` → `[强调色由 #F97316 调整]`。

### 3.3 风格数据（88 条）：手写，不走 csv-to-js

`data-p1.js`(47) + `data-p2.js`(12) + `data-p3.js`(29)。每条 14 个字段 + 15 个 CSS 变量（`--bg --bg2 --card --fg --muted --border --accent --accent-fg --accent2 --radius --radius-lg --font --font-display --shadow --shadow-lg`）。
若技能的 styles.csv 更新，**不要**直接用 csv-to-js 覆盖这仨文件（它们包含大量手写演示 CSS，是风格 Demo 的核心价值）。正确做法：对照新 CSV diff 出**新增/变更的风格**，手工同步，跑 `node tools/validate.cjs` 校验。

### 3.4 字体样例的双语方案（用户确认过的设计）

背景：74 组搭配里除 #25（Noto Sans SC）外全是纯拉丁字体，**字体文件里没有汉字字形**，浏览器对汉字逐字符回退系统字体——这是字体文件内容的物理限制，任何 font-family 都无法让缺失字形显示出来。

当前方案（用户在三个选项中确认 + 后续升级为气质映射）：
- 样例区四行：`Aa Bb Cc Rr`（heading 字体真实字形）→ 英文全字母句（body 字体）→ **中文对照行**「永东国爱 · 中文界面搭配预览 0123」→ 搭配笔记。
- **中文对照行不是系统字体回退**：`fonts.js` 的 `zhFamilyFor()` 按英文字体气质映射真实存在的 Google Fonts 中文字体——衬线系→思源宋体（Noto Serif SC）、手写系→马善政毛笔体（Ma Shan Zheng）、俏皮圆体系→站酷快乐体、展示/重标题系→站酷黄油体、其余→思源黑体（Noto Sans SC）。即"该搭配做中文站时推荐配的中文字体"。
- 中文字体随卡片进入视口一并懒加载（`data-zh-font-url`，共 5 个候选 URL，去重）。
- 卡片 meta 说明行：#25 →「✔ 中文：随搭配字体真实渲染」；其余 →「⇄ 中文预览：<映射字体>（按搭配气质匹配）」。
- 除非用户改主意，不要动这个结构；给 `zhFamilyFor` 新增映射时保持正则按英文家族名匹配。

## 4. 页面交互约定（新板块/改动请复用这些模式）

- **搜索**：`/` 键聚焦；120ms 防抖；匹配中文覆盖后的字段（所以搜"趋势""电商"都能命中）+ 保留的英文 keywords。
- **筛选 chips**：全部/分类 chips 带计数 `<span class="n">`；配色页按**主色色相**分 10 桶（`hueOf()`，HSL 饱和度 <0.14 → 中性，亮度 <0.16 → 深色）——因为 192 套配色每套类型都唯一，按类型筛选无意义（踩过坑）。
- **图表 SVG 示意图**：`chartSVG(bestEn)` 程序化绘制，颜色 `C1=#22c55e C2=#38bdf8 C3=#818cf8`，viewBox `0 0 240 104`，未匹配类型走 `mixSVG()` 兜底。
- **配色页微型 UI 预览**：用每套色板的语义变量内联渲染 mini UI（导航/按钮/徽章/卡片），`pal-preview` 区。
- **字体懒加载**：IntersectionObserver（rootMargin 400px）按卡片 `data-font-url` 插 `<link>`，去重 Set，`.font-loaded` 移除占位。
- **复制**：色块点击复制 hex + toast（`.toast.show` 1.6s）。
- **详情页**：`style.html?id=`；`go(dir)` 用 `location.href` 翻页；键盘 ←/→；`dOpen` 按钮 Blob URL 新标签开纯 Demo（60s 后 revoke）；mobile 分类默认 `w-phone`（392px）；找不到 id 显示 `#dMissing` 并禁用导航。
- **首页预览卡**：懒加载 iframe（IntersectionObserver rootMargin 600px + ResizeObserver），`srcdoc` + `transform: scale()`，`.demo-loading` 不透明占位（`#f8fafc`，load 后移除）。

## 5. 验证（每次改动后全跑）

```bash
node --check js/gallery.js js/detail.js js/palettes.js js/fonts.js js/charts.js   # 逐个语法检查
node tools/validate.cjs        # 88 条风格数据：条数/状态分布/字体白名单/hex 格式/css 无反引号与 ${}
node tools/csv-to-js.cjs       # 仅当技能 CSV 有更新时
```

**视觉验证用 `tools/shot.cjs`**（零依赖 CDP 截图：Edge headless + remote-debugging-port + Node24 全局 WebSocket）：

```bash
node tools/shot.cjs <url|file:///...> <out.png> [宽] [高] [waitMs]
# 可选环境变量：
#   SHOT_EVAL=JS 表达式（截图前执行，支持 scrollIntoView 等调试）
#   SHOT_EVAL_WAIT=毫秒（执行后等待）
```

验证清单（历史截图在 `tools/out/shots/`）：四页顶部 + 各滚动一屏 + `style.html?id=neumorphism`（桌面）/`?id=bauhaus`（自动手机视口）+ SHOT_EVAL 断言（卡片 href、计数文本）。

**已知环境坑（勿重试）**：
- Tabbit 浏览器 CDP 损坏（`Target.createTarget: Task-scoped CDP command could not be dispatched`）。
- Edge `--screenshot` CLI 在本机会挂起。
- shot.cjs 输出 `PAGE-EXCEPTION` 说明页面有 JS 运行时错误，必须修。
- Google Fonts 加载需要网络；截图 waitMs 给 4000–6000 让字体/iframe 就绪。

## 6. 更新演练（技能有新版时照此执行）

1. `node tools/csv-to-js.cjs` → 看 stdout 的条数（基准：palettes 192 / fonts 74 / charts 25）。
2. `git diff`（或对比备份）三个生成文件，找出**新增/修改**的条目。
3. 给新条目补中文覆盖（§3.2）；被修改的条目检查中文译文是否还准确。
4. `node tools/validate.cjs` + 全部 `node --check`。
5. shot.cjs 截四页 + 详情页，肉眼核对：中文没有回退成英文、chips 计数正确、图表 SVG 没有走错绘制器。
6. 若 styles.csv 有新风格：手工补 data-pN.js + 中文 hero 文案（index.html 是手写文案），validate + 截图。

## 7. 常见任务配方

- **加一个新板块**（如 UX 指南 119 条）：复制 charts.html 的页面骨架 + charts.js 的结构（数据装配含 zh 合并 → hero 统计 → chips → 过滤 → 卡片渲染），在 csv-to-js.cjs 加一个 loader，顶栏 `site-nav` 四个页面都要加链接，gallery.css 复用 `.style-card` + 新增卡片专属段。
- **改展示页视觉**：全部样式集中在 `css/gallery.css`（约 500 行），CSS 变量前缀 `--g-*`，响应式断点 1100px（导航换行）/900px（网格与详情页堆叠）。
- **改文案语气**：hero/工具栏/页脚在各 html 内；卡片文案在各 js 的 cardHTML。

## 8. 自动部署（EdgeOne Pages · CNB Webhook）

- 仓库托管在 `cnb.cool/zhonghq/ui-ux`，本地路径即 `design-styles-gallery/`。
- 仓库根的 `.cnb.yml` 在每次 **push main** 时经 `cnbcool/webhook` 插件 POST 通知 EdgeOne Pages 自动部署；Webhook 地址 `https://api.edgeone.ai/eo/pages/hook/cnb` 是平台固定值，**不可修改**。
- 前置（一次性，人工操作）：需在 EdgeOne Makers（edgeone.ai）控制台用 CNB 账号登录，将本仓库关联为项目。本项目**纯静态零构建**：构建命令留空，输出目录 = 仓库根（`index.html` 在根部）。
- 参考模板：`https://cnb.cool/EdgeOne-Makers/EdgeOne-Makers-Webhook`。
- 因此推送约定简化为：本地改完 → `git add -A && git commit -m "..." && git push` → CNB 流水线自动通知 EdgeOne 重新部署；部署状态与线上地址在 EdgeOne 控制台查看。
