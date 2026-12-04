# 设计风格图鉴 · UI/UX PRO MAX

一份纯静态、零构建的设计知识图鉴：**88 种 UI 设计风格 · 192 套产品配色 · 74 组字体搭配 · 25 类图表选型**，全部以「可看、可比、可复制」的卡片形式呈现。

数据来自本地设计智能库 [ui-ux-pro-max](https://cnb.cool/EdgeOne-Makers/EdgeOne-Makers-Webhook)（skills 数据集），经自动管道转换为前端数据，并配全中文说明覆盖层。

## ✨ 四大板块

| 板块 | 内容 | 特色 |
|---|---|---|
| 🎨 [UI 风格](index.html) | 88 种设计风格（active 50） | 每张卡片内嵌**真实渲染的风格演示**（iframe 实时绘制，非截图）；点击新标签打开全屏详情页，含完整设计令牌、字体栈与前后翻页 |
| 🌈 [配色方案](palettes.html) | 192 套语义色板 | 按主色色相 10 桶筛选；每套配色**实时渲染微型 UI 预览**；点击色块复制 hex |
| ✍️ [字体搭配](fonts.html) | 74 组标题 × 正文搭配 | 真实 Google Fonts 懒加载渲染（英文样例 + 中文对照行按气质映射中文字体） |
| 📊 [图表类型](charts.html) | 25 类图表选型 | 每类配程序化 SVG 示意图、适合/不适合边界、数据量阈值、无障碍风险等级 |

另有 [风格详情页](style.html?id=neumorphism)（`style.html?id=<styleId>`）：设计变量一览 + 手机/平板/桌面三视口演示。

## 🖼 预览

| UI 风格 | 配色方案 |
|---|---|
| ![UI 风格图鉴](tools/out/shots/final-index.png) | ![配色方案](tools/out/shots/zh-palettes.png) |

| 字体搭配 | 图表选型 |
|---|---|
| ![字体搭配](tools/out/shots/zh-fonts-mapped.png) | ![图表选型](tools/out/shots/zh-charts.png) |

## 🚀 快速开始

零依赖、零构建，克隆即用：

```bash
git clone https://cnb.cool/zhonghq/ui-ux.git
# 直接双击 index.html，或用任意静态服务器：
npx serve ui-ux
```

字体与部分演示需要联网（Google Fonts / Google Fonts 中文分片按需懒加载）。

## 📁 目录结构

```
├── index.html / palettes.html / fonts.html / charts.html / style.html
├── css/gallery.css          # 展示页设计系统（深色 OLED，--g-* 变量）
├── js/
│   ├── data-p*.js           # 88 种风格数据（含手写演示 CSS，核心资产）
│   ├── data-palettes/fonts/charts.js   # 由 CSV 自动生成（勿手改）
│   ├── data-zh-*.js         # 中文覆盖层（翻译在此维护）
│   ├── gallery/palettes/fonts/charts.js # 各页逻辑
│   ├── detail.js / demo.js  # 详情页 & 风格演示 HTML 生成器
├── tools/
│   ├── csv-to-js.cjs        # 技能 CSV → 前端数据
│   ├── validate.cjs         # 数据校验（条数/字体白名单/格式）
│   ├── shot.cjs             # 零依赖 CDP 截图验证
│   └── gen-demos.cjs        # 风格演示静态导出
└── AGENTS.md                # ⚠ 维护手册：数据管道/覆盖层机制/更新演练，AI 接手必读
```

## 🔄 数据更新与部署

- **更新数据**：ui-ux-pro-max 技能 CSV 有更新时，运行 `node tools/csv-to-js.cjs` 同步，为新增条目补 `data-zh-*.js` 中文翻译，跑 `node tools/validate.cjs` + 截图验证。完整演练见 **[AGENTS.md](AGENTS.md)**。
- **自动部署**：仓库托管于 CNB，`.cnb.yml` 在每次 push `main` 时通过 Webhook 自动触发 **EdgeOne Pages** 部署——`git push` 即发布。

## 🧱 技术要点

- 纯原生 JS（ES5 风格）+ 单 CSS 文件，无框架、无打包、无运行时依赖
- 卡片内容懒加载：IntersectionObserver + rootMargin 预取
- 风格演示由 `buildDemoHTML()` 按设计令牌现场生成 `srcdoc`
- 全站中文界面与说明；库名、字体名等专有名词保留英文
