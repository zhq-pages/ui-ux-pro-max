/* 零依赖 CDP 截图工具：node shot.cjs <url> <out.png> [width] [height] [waitMs] */
const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const [, , url, outFile, wArg, hArg, waitArg] = process.argv;
const W = parseInt(wArg || "1440", 10);
const H = parseInt(hArg || "1000", 10);
const WAIT = parseInt(waitArg || "3500", 10);
if (!url || !outFile) {
  console.error("usage: node shot.cjs <url> <out.png> [w] [h] [waitMs]");
  process.exit(1);
}

const CANDIDATES = [
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
const exe = CANDIDATES.find((p) => fs.existsSync(p));
if (!exe) { console.error("no edge/chrome found"); process.exit(1); }

const port = 9330 + Math.floor(Math.random() * 200);
const prof = path.join(os.tmpdir(), "cdp-shot-prof-" + Date.now());
const proc = spawn(exe, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--user-data-dir=" + prof, "--remote-debugging-port=" + port,
  "--window-size=" + W + "," + H, "about:blank",
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getTargets() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch("http://127.0.0.1:" + port + "/json/list");
      if (res.ok) return await res.json();
    } catch (e) { /* retry */ }
    await sleep(250);
  }
  throw new Error("CDP not reachable");
}

async function main() {
  const targets = await getTargets();
  const target = targets.find((t) => t.type === "page");
  if (!target) throw new Error("no page target");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  let id = 0;
  const pending = {};
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending[msg.id]) { pending[msg.id](msg); }
  };
  const send = (method, params) => new Promise((res) => {
    const mid = ++id;
    pending[mid] = res;
    ws.send(JSON.stringify({ id: mid, method, params: params || {} }));
  });

  await send("Page.enable");
  await send("Runtime.enable");
  ws.onmessage = wrapHandler(ws.onmessage);
  function wrapHandler(orig) {
    return (ev) => {
      try {
        const msg = JSON.parse(ev.data);
        if (msg.method === "Runtime.exceptionThrown") {
          const d = msg.params.exceptionDetails;
          console.error("PAGE-EXCEPTION:", (d.exception && d.exception.description) || d.text);
        }
        if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
          console.error("PAGE-CONSOLE:", msg.params.args.map((a) => a.value || a.description).join(" "));
        }
      } catch (_) { /* ignore */ }
      orig(ev);
    };
  }
  await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url });
  await sleep(WAIT);
  if (process.env.SHOT_EVAL) {
    const ev = await send("Runtime.evaluate", { expression: process.env.SHOT_EVAL, returnByValue: true });
    console.log("EVAL:", JSON.stringify(ev.result.result && ev.result.result.value));
    await sleep(parseInt(process.env.SHOT_EVAL_WAIT || "1800", 10));
  }
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, Buffer.from(shot.result.data, "base64"));
  console.log("saved:", outFile);
  ws.close();
  proc.kill();
  process.exit(0);
}

main().catch((e) => {
  console.error("FAIL:", e.message);
  try { proc.kill(); } catch (_) { /* ignore */ }
  process.exit(1);
});
