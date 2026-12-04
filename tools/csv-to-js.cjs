/* 从 ui-ux-pro-max 技能数据目录转换 CSV → JS 数据文件
 * 生成: js/data-palettes.js / js/data-fonts.js / js/data-charts.js
 * 用法: node tools/csv-to-js.cjs
 */
const fs = require("fs");
const path = require("path");

const DATA_DIR = process.env.UXPM_DATA_DIR ||
  "C:\\Users\\avcit\\.agents\\skills\\ui-ux-pro-max\\data";
const OUT_DIR = path.join(__dirname, "..", "js");

/* ---------- CSV 解析（处理引号/转义/多行） ---------- */
function parseCSV(text) {
  const rows = [];
  let row = [], field = "", inQ = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQ = false;
      } else field += ch;
    } else if (ch === '"') {
      inQ = true;
    } else if (ch === ",") {
      row.push(field); field = "";
    } else if (ch === "\n") {
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else if (ch === "\r") {
      /* skip */
    } else {
      field += ch;
    }
  }
  row.push(field);
  if (row.length > 1 || row[0] !== "") rows.push(row);
  return rows;
}

function loadCSV(name) {
  const text = fs.readFileSync(path.join(DATA_DIR, name), "utf8");
  const rows = parseCSV(text);
  const header = rows[0];
  return rows.slice(1).map((r) => {
    const obj = {};
    header.forEach((h, i) => (obj[h.trim()] = (r[i] || "").trim()));
    return obj;
  });
}

/* ---------- 序列化 ---------- */
function jsVar(name, arr, comment) {
  return (
    "/* " + comment + " — 由 tools/csv-to-js.cjs 从 ui-ux-pro-max 数据生成，勿手改 */\n" +
    "window." + name + " = [\n" +
    arr.map((o) => "  " + JSON.stringify(o)).join(",\n") +
    "\n];\n"
  );
}

/* ---------- 1. 配色方案 colors.csv ---------- */
const palettes = loadCSV("colors.csv").map((r) => ({
  no: parseInt(r["No"], 10),
  type: r["Product Type"],
  p: r["Primary"], op: r["On Primary"],
  s: r["Secondary"], os: r["On Secondary"],
  a: r["Accent"], oa: r["On Accent"],
  bg: r["Background"], fg: r["Foreground"],
  card: r["Card"], cardFg: r["Card Foreground"],
  muted: r["Muted"], mutedFg: r["Muted Foreground"],
  border: r["Border"],
  destr: r["Destructive"],
  ring: r["Ring"],
  notes: r["Notes"],
}));

/* ---------- 2. 字体搭配 typography.csv ---------- */
const fonts = loadCSV("typography.csv").map((r) => ({
  no: parseInt(r["No"], 10),
  name: r["Font Pairing Name"],
  category: r["Category"],
  heading: r["Heading Font"],
  body: r["Body Font"],
  keywords: r["Mood/Style Keywords"],
  bestFor: r["Best For"],
  url: r["Google Fonts URL"],
  notes: r["Notes"],
}));

/* ---------- 3. 图表类型 charts.csv ---------- */
const charts = loadCSV("charts.csv").map((r) => ({
  no: parseInt(r["No"], 10),
  dataType: r["Data Type"],
  keywords: r["Keywords"],
  best: r["Best Chart Type"],
  secondary: r["Secondary Options"],
  use: r["When to Use"],
  notUse: r["When NOT to Use"],
  volume: r["Data Volume Threshold"],
  colorGuidance: r["Color Guidance"],
  risk: r["Accessibility Risk"],
  notes: r["Accessibility Notes"],
  fallback: r["A11y Fallback"],
  libs: r["Library Recommendation"],
  interactive: r["Interactive Level"],
}));

/* ---------- 写文件 ---------- */
fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "data-palettes.js"),
  jsVar("PALETTES", palettes, "192 种产品配色方案（colors.csv）"), "utf8");
fs.writeFileSync(path.join(OUT_DIR, "data-fonts.js"),
  jsVar("FONT_PAIRS", fonts, "74 组字体搭配（typography.csv）"), "utf8");
fs.writeFileSync(path.join(OUT_DIR, "data-charts.js"),
  jsVar("CHART_TYPES", charts, "25 类图表选型（charts.csv）"), "utf8");

console.log("palettes:", palettes.length, "fonts:", fonts.length, "charts:", charts.length);
