/* 校验 88 条风格数据：语法、字段完整性、取值合法性 */
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "js");
const FONTS = [
  "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  "'Inter', system-ui, sans-serif",
  "'Space Grotesk', 'IBM Plex Sans', sans-serif",
  "'JetBrains Mono', Consolas, monospace",
  "'Playfair Display', Georgia, 'Times New Roman', serif",
  "'Press Start 2P', 'Courier New', monospace",
];
const CATS = ["general", "mobile", "bi", "landing", "platform"];
const STATUS = ["active", "supplemental", "deprecated"];
const VARS_KEYS = [
  "--bg", "--bg2", "--card", "--fg", "--muted", "--border", "--accent", "--accent-fg",
  "--accent2", "--radius", "--radius-lg", "--font", "--font-display", "--shadow", "--shadow-lg",
];

global.window = {};
for (const f of ["data-p1.js", "data-p2.js", "data-p3.js"]) {
  const p = path.join(DIR, f);
  if (!fs.existsSync(p)) { console.error(`MISSING FILE: ${f}`); process.exit(1); }
  // eslint-disable-next-line no-eval
  (0, eval)(fs.readFileSync(p, "utf8"));
}

const all = [
  ...(global.window.STYLES_P1 || []),
  ...(global.window.STYLES_P2 || []),
  ...(global.window.STYLES_P3 || []),
];
console.log(`total entries: ${all.length}`);

const errors = [];
const seenId = new Set();
const seenNo = new Set();

for (const s of all) {
  const tag = `#${s.no ?? "?"} ${s.name ?? "?"}`;
  for (const k of ["id", "name", "zh", "cat", "status", "desc", "keywords", "colors", "era", "bestFor", "avoid", "vars"]) {
    if (s[k] === undefined || s[k] === null || s[k] === "") errors.push(`${tag}: missing "${k}"`);
  }
  if (!CATS.includes(s.cat)) errors.push(`${tag}: bad cat "${s.cat}"`);
  if (!STATUS.includes(s.status)) errors.push(`${tag}: bad status "${s.status}"`);
  if (seenId.has(s.id)) errors.push(`${tag}: duplicate id "${s.id}"`);
  if (seenNo.has(s.no)) errors.push(`${tag}: duplicate no "${s.no}"`);
  seenId.add(s.id); seenNo.add(s.no);
  if (Array.isArray(s.desc) === false && typeof s.desc === "string") {
    const zhLen = s.desc.replace(/[^\u4e00-\u9fff]/g, "").length;
    if (zhLen < 18) errors.push(`${tag}: desc too short (${zhLen} 汉字): ${s.desc}`);
  }
  if (!Array.isArray(s.keywords) || s.keywords.length < 3) errors.push(`${tag}: keywords < 3`);
  if (!Array.isArray(s.colors) || s.colors.length < 3) errors.push(`${tag}: colors < 3`);
  for (const c of s.colors || []) {
    if (!/^#[0-9a-fA-F]{6}$/.test(c)) errors.push(`${tag}: bad color "${c}"`);
  }
  if (!s.vars || typeof s.vars !== "object") { errors.push(`${tag}: vars not object`); continue; }
  for (const k of VARS_KEYS) {
    if (typeof s.vars[k] !== "string" || !s.vars[k].trim()) errors.push(`${tag}: vars missing "${k}"`);
  }
  for (const k of ["--font", "--font-display"]) {
    if (s.vars[k] && !FONTS.includes(s.vars[k])) errors.push(`${tag}: ${k} not in whitelist: ${s.vars[k]}`);
  }
  for (const k of ["--bg", "--bg2", "--card", "--fg", "--muted", "--border", "--accent", "--accent-fg", "--accent2"]) {
    const v = s.vars[k];
    if (v && !/^#[0-9a-fA-F]{3,8}$/.test(v.trim()) && !/^rgba?\(/.test(v.trim())) {
      errors.push(`${tag}: vars.${k} not a color: ${v}`);
    }
  }
  if (s.css && (s.css.includes("`") || s.css.includes("${"))) errors.push(`${tag}: css contains backtick/\${`);
}

const byCat = {};
all.forEach((s) => { byCat[s.cat] = (byCat[s.cat] || 0) + 1; });
console.log("by cat:", JSON.stringify(byCat));
const byStatus = {};
all.forEach((s) => { byStatus[s.status] = (byStatus[s.status] || 0) + 1; });
console.log("by status:", JSON.stringify(byStatus));

const nos = all.map((s) => s.no).sort((a, b) => a - b);
const missing = [];
for (let i = 1; i <= 89; i++) { if (i !== 54 && !nos.includes(i)) missing.push(i); }
if (missing.length) errors.push(`missing style numbers: ${missing.join(", ")}`);

if (errors.length) {
  console.error(`\n${errors.length} PROBLEM(S):`);
  for (const e of errors.slice(0, 80)) console.error(" - " + e);
  process.exit(1);
} else {
  console.log("\nALL CHECKS PASSED ✔");
}
