/* 在 Node 中加载 demo.js + 数据文件，导出代表性风格的演示 HTML 供截图验证 */
const fs = require("fs");
const path = require("path");

global.window = global;
const J = (p) => require(p);
J(path.join(__dirname, "..", "js", "demo.js"));
J(path.join(__dirname, "..", "js", "data-p1.js"));
J(path.join(__dirname, "..", "js", "data-p2.js"));
J(path.join(__dirname, "..", "js", "data-p3.js"));

const all = []
  .concat(window.STYLES_P1 || [])
  .concat(window.STYLES_P2 || [])
  .concat(window.STYLES_P3 || []);
const byId = {};
all.forEach((s) => (byId[s.id] = s));

const picks = [
  "neumorphism",
  "cyberpunk-ui",
  "bauhaus",
  "data-dense-dashboard",
  "dark-mode-oled",
  "vaporwave",
  "editorial-grid-magazine",
  "aurora-ui",
];
const outDir = path.join(__dirname, "out");
fs.mkdirSync(outDir, { recursive: true });

let wrote = 0;
for (const id of picks) {
  const s = byId[id];
  if (!s) { console.error("missing style:", id); continue; }
  const html = window.buildDemoHTML(s);
  fs.writeFileSync(path.join(outDir, "demo-" + id + ".html"), html, "utf8");
  wrote++;
}
console.log("generated demo files:", wrote);
